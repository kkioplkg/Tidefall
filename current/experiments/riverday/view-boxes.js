// Three's camera test normally uses one sphere for a complete mesh. That
// admits tall, thin walls far outside the frame. Keep their full geometry,
// and rule out only boxes wholly beyond one of the four sides of the view.
// The direct view also carries shadow casters for the near directional sun.
import * as T from 'three';

function outside(planes,b){
 for(let i=0;i<4;i++){
    const {normal:n,constant:c}=planes[i];
    const {min:l,max:h}=b;
    const d=n.x*(n.x<0?l.x:h.x)+n.y*(n.y<0?l.y:h.y)+n.z*(n.z<0?l.z:h.z)+c;
    if(d<-.24)return true
 }
 return false
}
export function viewBoxes(g){
 const {scene,key,engine,wall,glass,soil}=g;
 const staticParts=[],identity=new T.Matrix4();
 const matrix=new T.Matrix4(),view=new T.Frustum(),sun=new T.Frustum();
 const parked=[],sunless=[];
 for(const o of g.list){
    const geo=o.geometry,attr=geo.attributes.position;
    if(!attr||!geo.index||o.parent!==scene||o.children.length||o.isInstancedMesh||
       o.isSkinnedMesh||o.isBatchedMesh||geo.morphAttributes.position||
       attr.usage!==T.StaticDrawUsage||![wall,glass,soil].includes(o.material))continue;
    if(!geo.boundingBox)geo.computeBoundingBox();
    staticParts.push({o,geo,box:geo.boundingBox,attr,version:attr.version,mat:o.material})
 }
 const stats={enabled:true,source:staticParts.length,main:0,mirror:0,paint};
 function paint(cam){
    const direct=cam===g.camera;
    if(!stats.enabled||!scene.matrixWorld.equals(identity)||scene.overrideMaterial){
       engine.render(scene,cam);return
    }
    view.setFromProjectionMatrix(matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    const shade=direct&&engine.shadowMap.enabled&&(engine.shadowMap.needsUpdate||engine.shadowMap.autoUpdate);
    if(shade){
       key.updateWorldMatrix(true,false);
       key.target.updateWorldMatrix(true,false);
       key.shadow.updateMatrices(key);
       const sc=key.shadow.camera;
       sun.setFromProjectionMatrix(matrix.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse))
    }
    try{
       for(const {o,geo,box,attr,version,mat} of staticParts){
          if(!o.visible||!o.frustumCulled||o.parent!==scene||o.children.length||
             !o.layers.test(cam.layers)||o.material!==mat||o.geometry!==geo||
             geo.attributes.position!==attr||attr.version!==version)continue;
          const off=outside(view.planes,box);
          const casts=shade&&o.castShadow;
          // A visible object can still lie outside the shadow camera.
          // An offscreen object may still cast a visible shadow.
          if(!casts&&!off)continue;
          if(casts&&!outside(sun.planes,box))continue;
          if(o.matrixAutoUpdate)o.updateMatrix();
          if(!o.matrix.equals(identity)||!o.matrixWorldAutoUpdate)continue;
          if(off){parked.push(o);o.visible=false}
          else{sunless.push(o);o.castShadow=false}
       }
       stats[direct?'main':'mirror']=parked.length;
       engine.render(scene,cam)
    }finally{
       for(let o of parked)o.visible=true;
       for(let o of sunless)o.castShadow=true;
       parked.length=sunless.length=0
    }
 }
 return stats
}

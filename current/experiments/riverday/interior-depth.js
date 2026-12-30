// Early depth for rooms and the foot of Meridian. Re-use a subset of the existing
// opaque wall triangles. No extra surface or substitute silhouette. The
// colour pass still draws every object, including both sides of each window.
import * as T from 'three';
import {home,meridian} from './layout.js';

const reach=7,streetReach=103;
function podium(role,b){
 return (role==='gold'||role==='porticoes')&&b.min.y<48&&
    b.max.x>meridian.x-98&&b.min.x<meridian.x+98&&
    b.max.z>meridian.z-98&&b.min.z<meridian.z+98
}
const shells=new Set(['porticoes','arcade-trim','door','stairs','joinery','mansards',
 'emporiums','quay-flats','fronts','houses','inlay','street-willow','street-meridian']);

// Wide phase only. Keep unrelated city blocks out of the index scan.
const volumes=[
 [home.x-15,home.z-2,home.x+16,home.z+15,13],
 [meridian.x-28,meridian.door-22,meridian.x+28,meridian.door,19],
 [102,-72,121,-55,17]
];
function nearby(b){
 return volumes.some(([x,z,X,Z,y])=>b.min.x<X+reach&&b.max.x>x-reach&&b.min.z<Z+reach&&b.max.z>z-reach&&b.min.y<y+reach)
}
function interior(g,{x,y,z}){
 if(y<=0||y>=19)return false;
 return g.sealed&&z< -1080||g.sealed&&z>24&&x>76||
        y<7.45&&g.bookshop?.inside(x,z)||
        y<16.5&&x>102&&x<121&&z> -72&&z< -55
}

// Position buffers remain shared. Faces below a quarter square metre
// (hardware, sashes and small props) cost more than they save.
// From the street, only the lower storeys and the largest panels repay
// the extra draw. Keep whole triangles even when they straddle that cut.
function broadFaces(geo,street){
 const area=street?3.65:.255;
 const pos=geo.attributes.position;
 const index=geo.index;
 if(geo.groups.length||!index||!pos||pos.itemSize!==3||pos.normalized||pos.isInterleavedBufferAttribute||
    geo.drawRange.start||geo.drawRange.count!==Infinity)return;
 const ids=index.array,p=pos.array,keep=[];
 for(let i=0;i<ids.length;i+=3){
    const a=3*ids[i],b=3*ids[i+1],c=3*ids[i+2];
    if(street&&Math.min(p[a+1],p[b+1],p[c+1])>86)continue;
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const X=p[c]-p[a],Y=p[c+1]-p[a+1],Z=p[c+2]-p[a+2];
    const u=y*Z-z*Y,v=z*X-x*Z,w=x*Y-y*X;
    if(u*u+v*v+w*w>=4*area*area)keep.push(ids[i],ids[i+1],ids[i+2])
 }
 if(!keep.length)return;
 const g=new T.BufferGeometry();
 g.setIndex(keep);g.setAttribute('position',pos);
 g.boundingSphere=geo.boundingSphere;g.boundingBox=geo.boundingBox;
 if(street){
    // A shared position buffer still contains the 640 m crown. Bound only
    // the indexed subset, so facing away skips the entire street pass.
    const box=new T.Box3(),v=new T.Vector3();
    for(const i of keep)box.expandByPoint(v.fromBufferAttribute(pos,i));
    g.boundingBox=box
 }
 return g
}

// Keep evaluation order identical to surface.js. A different order of
// matrix multiplications can put the wall a few ULPs behind its own depth.
const project=`
 void main(){
    vec4 local=vec4(position,1.);
    vec4 worldPosition=modelMatrix*local;
    gl_Position=projectionMatrix*viewMatrix*worldPosition;
 }`;

export function interiorDepth(g){
 const {camera,scene,wall,engine}=g;
 const api={enabled:false,source:0,bytes:0,faces:0,count:0};
 if(!engine.capabilities.reversedDepthBuffer||engine.capabilities.logarithmicDepthBuffer||
    !wall.depthWrite||wall.transparent)return api;
 const material=new T.ShaderMaterial({
    side:wall.side,depthTest:true,depthWrite:true,colorWrite:false,
    vertexShader:project,fragmentShader:'void main(){gl_FragColor=vec4(0.);}'
 });
 const root=new T.Group(),identity=new T.Matrix4(),items=[];
 const view=new T.Frustum(),clip=new T.Matrix4(),rays=new T.Box3(),ray=new T.Vector3();
 root.name='Indoor depth';root.visible=false;
 function add(o,geo,street){
    const cells=broadFaces(geo,street);
    if(!cells)return;
    // Layer zero only, never the mirror, sun or wide shadow cameras.
    const copy=new T.Mesh(cells,material);
    copy.name='Depth / '+o.name;copy.renderOrder=-490;
    copy.matrixAutoUpdate=false;copy.layers.set(0);
    root.add(copy);items.push({o,b:cells.boundingBox,geo,copy,street});
    api.faces+=cells.index.count/3;api.bytes+=cells.index.array.byteLength
 }
 for(const o of g.list){
    const geo=o.geometry,b=geo.boundingBox,role=o.userData.role;
    if(o.parent!==scene||o.material!==wall||o.isInstancedMesh||o.isSkinnedMesh||o.isBatchedMesh||
       geo.morphAttributes.position||!b||!o.layers.isEnabled(0)||
       b.max.x-b.min.x>218||b.max.z-b.min.z>218)continue;
    if(shells.has(role)&&nearby(b))add(o,geo,false);
    if(podium(role,b))add(o,geo,true)
 }
 api.source=items.length;api.enabled=api.source>0;
 if(!api.enabled)return api;
 scene.add(root);
 g.ticks.push(()=>{
    api.count=0;
    const p=camera.position,indoor=interior(g,p);
    const court=!indoor&&p.y>0&&p.y<36&&Math.abs(p.x-meridian.x)<185&&Math.abs(p.z-meridian.z)<186;
    root.visible=api.enabled&&(indoor||court)&&wall.depthWrite&&!wall.transparent&&wall.visible&&
       !wall.wireframe&&wall.side===material.side&&!scene.overrideMaterial&&scene.matrixWorld.equals(identity);
    if(!root.visible)return;
    if(court){
       view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),
          camera.coordinateSystem,camera.reversedDepth);
       // Long facades can straddle several frustum planes even behind the
       // observer. Also test the world axes, including off-centre lenses.
       rays.makeEmpty().expandByPoint(p);
       for(let x=-1;x<=1;x+=2)for(let y=-1;y<=1;y+=2){
          ray.set(x,y,.5).applyMatrix4(camera.projectionMatrixInverse);
          ray.multiplyScalar(-camera.far/ray.z).applyMatrix4(camera.matrixWorld);
          rays.expandByPoint(ray)
       }
    }
    for(const {o,b,geo,copy,street} of items){
       copy.visible=false;
       if(street!==court||!o.visible||o.parent!==scene||o.material!==wall||o.geometry!==geo||!o.layers.isEnabled(0)||
          geo.drawRange.start||geo.drawRange.count!==Infinity||b.distanceToPoint(p)>(street?streetReach:reach))continue;
       if(street&&(!rays.intersectsBox(b)||!view.intersectsBox(b)))continue;
       if(o.matrixAutoUpdate)o.updateMatrix();
       if(!o.matrix.equals(identity))continue;
       copy.frustumCulled=o.frustumCulled;copy.visible=true;api.count++
    }
    root.visible=api.count>0
 });
 return api
}

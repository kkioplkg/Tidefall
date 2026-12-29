import * as T from 'three';
import {surface} from './surface.js';
const {min,max,abs,hypot}=Math;
import {reachStudy} from './wind/edition.js';
export function pool(context){
 const {scene,engine,io,camera}=context;
 const wall=surface(io),glass=surface(io,true),soil=reachStudy?surface(io,false,true):wall;
 const lod=[],list=[],ticks=[],cells=[],records=[],groups=[],totals={};
 function add(draw,{parent=scene,tag='',cut=Infinity,hide=0,panel=false,material=null,cast=true,layer=true,role='city',field=null}={}){
    const g=draw.isBufferGeometry?draw:draw.geometry();
    if(!g)return null;
    const mesh=new T.Mesh(g,material||(panel?glass:role==='land'?soil:wall));
    mesh.name=g.name||tag||role;mesh.castShadow=cast&&!panel;mesh.receiveShadow=!panel;
    mesh.userData.role=role;
    // Occlude the skyline early when walking under the inhabited podiums.
    if(role==='porticoes'||role==='arcade-trim')mesh.renderOrder=-298;
    parent.add(mesh);
    if(panel)mesh.renderOrder=4;
    if(layer)mesh.layers.enable(2);
    const count=(g.index?.count??g.attributes.position.count)/3;
    totals[role]=(totals[role]||0)+count;
    if(cut!==Infinity||hide>0){
       mesh.updateWorldMatrix(true,false);
       if(!g.boundingBox)g.computeBoundingBox();
       const b=g.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
       lod.push({o:mesh,b,cut,hide})
    }
    list.push(mesh);return mesh
 }
 function tick(q,t,quality){
    for(let {o,b,cut,hide}of lod){
       const d=b.distanceToPoint(camera.position);
       o.visible=d<cut&&d>=hide
    }
    for(let fn of ticks)fn(q,t,quality)
 }
 function group(name,parent=scene){
    const o=new T.Group();o.name=name;
    parent.add(o);groups.push(o);return o
 }
 return {...context,wall,glass,group,add,tick,ticks,totals,list,lod,records}
}
export function shadows(engine,key){
 const shadow=key.shadow,cam=shadow.camera;
 engine.shadowMap.enabled=true;engine.shadowMap.autoUpdate=false;
 engine.shadowMap.type=T.PCFSoftShadowMap;
 key.castShadow=true;shadow.mapSize.set(2048,2048);
 cam.near=.7;cam.far=1740;cam.left=-94;cam.right=94;cam.top=94;cam.bottom=-94;
 cam._reversedDepth=!!engine.capabilities.reversedDepthBuffer;
 cam.updateProjectionMatrix();shadow.bias=cam._reversedDepth?.000026:-.000026;shadow.normalBias=.054;
 const p=new T.Vector3(0,-1e5,0),v=new T.Vector3(0,0,0);
 let saved=-1,stamp=-1500;
 return function prepare(frame,l,q,t,quality){
    let b=frame.position;
    if(quality>=2||b.distanceToSquared(p)>46||l.dir.distanceToSquared(v)>.000048||stamp<0||t-stamp>(quality?1.01:1.99)||t<stamp){
       engine.shadowMap.needsUpdate=true;p.copy(b);v.copy(l.dir);stamp=t;
    }
    key.position.copy(p).addScaledVector(v,887);
    key.target.position.copy(p);
 }
}


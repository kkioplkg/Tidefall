import {streetScreens} from './north-visibility.js';
import * as T from 'three';

// A single bounding sphere for an entire street easily spans 3-4 blocks.
// Keep tight boxes for stationary batches, and use a smaller sub-frustum
// for each reflection. Never retain a hide state across passes.
export function occlusion(scene,hall=null){
 const screens=streetScreens(scene);
 const cache=[],hidden=[],vp=new T.Matrix4(),clip=new T.Matrix4(),f=new T.Frustum();
 let initial=false;
 function prep(){
  scene.updateMatrixWorld(true);
  scene.traverse(o=>{
   if(!o.isMesh||!o.frustumCulled||o.isSkinnedMesh)return;
   let a=o;
   while(a){
    if(a.name?.includes('Transit ·')||a.userData?.animated)return;
    a=a.parent;
   }
   const verts=(o.count||1)*(o.geometry?.index?.count||o.geometry?.attributes.position?.count||0);
   if(verts<196&&!o.isInstancedMesh)return;
   if(o.isInstancedMesh){if(!o.boundingBox)o.computeBoundingBox()}
   else if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   const b=(o.isInstancedMesh?o.boundingBox:o.geometry.boundingBox);
   if(!b||b.isEmpty())return;
   cache.push({o,b,base:b.clone().applyMatrix4(o.matrixWorld).expandByScalar(.47),matrix:o.matrixWorld.clone()})
  });
  initial=true;
 }
 function before(camera,rect,kind){
   if(!initial)prep();else if(kind!=='main')scene.updateMatrixWorld();
   camera.updateMatrixWorld();
   vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   if(rect){
    const {x,y,w,h}=rect;
    clip.set(1/w,0,0,(1-w-2*x)/w,0,1/h,0,(1-h-2*y)/h,0,0,1,0,0,0,0,1);
    vp.premultiply(clip);
   }
   f.setFromProjectionMatrix(vp);screens.focus(camera,f,kind);
   scene.userData.frameCrowd?.(camera,f,screens.behind);
   for(let {o,b,base,matrix} of cache){
    if(!o.visible)continue;
    if(!o.matrixWorld.equals(matrix)){
      base.copy(b).applyMatrix4(o.matrixWorld).expandByScalar(.7);matrix.copy(o.matrixWorld)
    }
    // The sea and street share the z=0 shoreline. A ray between
     // points strictly on one side cannot meet the other half-plane.
     if(!f.intersectsBox(base)||screens.behind(base)||(kind==='main'&&hall?.behind(base))||
        (kind==='north'&&(base.max.y<4.601||base.min.z> -120||base.max.x< -337||base.min.x>183))||
        (kind==='road'&&(base.max.y<0||(camera.position.z<-.12&&base.max.z<-.12)))||
        (kind==='sea'&&camera.position.z>.12&&base.min.z>.12)){
     hidden.push(o);o.visible=false
    }
   }
 }
 function after(){for(let o of hidden)o.visible=true;hidden.length=0}
 return {before,after}
}

// Clip the actual plane to the viewing pyramid in homogeneous coordinates.
// Return the area required in the *reflected* framebuffer, including a
// guard band for texture filtering, roughness, displacement and ripples.
const V=T.Vector4;
export function planeBounds(box,vp,padding){
 const {min,max}=box;
 let p=[new V(min.x,min.y,min.z,1),new V(max.x,max.y,min.z,1),new V(max.x,max.y,max.z,1),new V(min.x,min.y,max.z,1)];
 for(let a of p)a.applyMatrix4(vp);
 for(let axis of ['z','x','y']){
  for(let sign of [1,-1]){
   let out=[],a=p.at(-1);if(!a)return null;
   let d0=a.w+sign*a[axis];
   for(let b of p){
    let d1=b.w+sign*b[axis];
    if((d0>=0)!==(d1>=0))out.push(a.clone().lerp(b,d0/(d0-d1)));
    if(d1>=0)out.push(b);
    a=b;d0=d1
   }
   p=out;
  }
 }
 if(p.length<3)return null;
 let x0=1,x1=0,y0=1,y1=0;
 for(let q of p){
  let x=.5+.5*q.x/q.w,y=.5-.5*q.y/q.w;
  x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
 }
 let x=Math.max(0,x0-padding*.52),y=Math.max(0,y0-padding);
 return {x,y,w:Math.min(1,x1+padding*.52)-x,h:Math.min(1,y1+padding)-y};
}

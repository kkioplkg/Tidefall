import * as T from 'three';

// The river continues underneath the elevated streets. From the galleries
// the water can lie wholly inside the frustum and still be invisible.
// Ask WebGL about a *larger* volume enclosing the water, against opaque
// world depth. Do not read a pixel or wait for the GPU on a live frame.
export function shoreVisibility(scene){
 const box=new T.Mesh(new T.BoxGeometry(1402,1.69,512),new T.MeshBasicMaterial({
   colorWrite:false,depthWrite:false,depthTest:true
 }));
 box.name='Quay · river visibility';
 box.position.set(0,-3.174,-255);
 box.renderOrder=944;box.visible=false;
 box.userData.animated=true;
 scene.add(box);
 let frame=0,stamp=0,pending=null,last=null,context=null,active=false;
 const compare=(q,camera)=>{
   const p=camera.position;
   return q.stamp===stamp&&frame-q.frame<=11&&q.p.distanceToSquared(p)<4.6225&&
     Math.abs(q.aim.dot(camera.quaternion))>.99976&&
     Math.abs(q.shift-camera.projectionMatrix.elements[9])<.025&&q.fov===camera.fov&&q.aspect===camera.aspect
 };
 // The GPU can be several frames behind command submission. Never reuse
 // a pending query. Fall back to a complete pass when the ring is full.
 const ring=Array.from({length:9},()=>({p:new T.Vector3(),aim:new T.Quaternion(),busy:false,query:null}));
 box.onBeforeRender=(r,scene,camera)=>{
   const gl=r.getContext();
   if(!pending||pending.busy||!pending.query)return;
   pending.p.copy(camera.position);pending.aim.copy(camera.quaternion);
   pending.shift=camera.projectionMatrix.elements[9];pending.stamp=stamp;pending.frame=frame;
   pending.fov=camera.fov;pending.aspect=camera.aspect;
   gl.beginQuery(gl.ANY_SAMPLES_PASSED,pending.query);
   active=true
 };
 box.onAfterRender=r=>{
   if(!active)return;
   const gl=r.getContext();gl.endQuery(gl.ANY_SAMPLES_PASSED);
   pending.busy=true;active=false
 };
 const reset=()=>{last=null;stamp++;box.visible=false;pending=null};
 function due(r,camera,stream){
   box.visible=false;pending=null;
   const p=camera.position;
   if(!stream||p.z> -395.6||p.z< -542||p.y>21.2||p.y<4.68||p.x< -224||p.x> -50||camera.near>.12){
      reset();return true
   }
   const gl=r.getContext();
   if(context!==gl){
     context=gl;reset();
     for(const q of ring){q.query=gl.createQuery();q.busy=false}
   }
   frame++;
   for(const q of ring){
     if(!q.busy||!gl.getQueryParameter(q.query,gl.QUERY_RESULT_AVAILABLE))continue;
     q.busy=false;
     if(q.stamp!==stamp||last&&q.frame<=last.frame)continue;
     q.seen=!!gl.getQueryParameter(q.query,gl.QUERY_RESULT);
     last=q
   }
   pending=ring.find(q=>!q.busy&&q.query&&q!==last);
   return !pending||!last||last.seen||!compare(last,camera)
 }
 return {due,reset,begin(){box.visible=!!pending},end(){box.visible=false;pending=null}}
}

import * as T from 'three';
import {site} from './neighbour-cat-pose.js';
import {folded,tip} from './folded.js';
const {cos,sin,PI,atan2,hypot}=Math;
const ease=(v,a,b)=>T.MathUtils.smoothstep(v,a,b);
const V=()=>new T.Vector3();
const q=new T.Quaternion(),rot=new T.Euler(0,0,0,'YXZ');
const key='tidefall.airletter.1';
// Flight is measured against the actual banks. It is not parented to
// the camera or the skiff. All views, the mirror and stills share one pose.
// Distance beyond the quay, lateral offset, altitude, lead, bank.
const outgoing=[
 [-34,-12,1.8,28,.04],[-18,-10,7,22,-.5],[1,-7,20,15,-.71],
 [24,-5.7,27.85,12,-.2],[52,1.34,28.41,14,.29],[76,5.3,26.81,11,.68],
 [108,4.5,25.59,9.8,.31],[135,-.88,27.62,12,-.41],[169,-6.9,28.8,17,-.61],
 [200,-4.5,26.61,10.23,-.31],[221,-2.7,25.41,8.07,.24],
 [246,2.71,27.93,10.23,.76],[277,6.98,28.59,17,.45],
 [312,2,33,27,-.58],[354,-37,59,40,-.76],[392,-89,81,51,-.39]];
const incoming=[
 [-46,57,64,46,.54],[-7,18,43,28,.91],[17,4.7,30,19,.61],
 [44,3.8,26,11,.31],[82,-4.1,27.92,12,-.59],[113,-5.1,28.73,15,-.41],
 [134,-2.64,27.61,11.25,.08],[156,2.4,27.43,10,.57],[183,5.3,26.15,8.25,.38],
 [214,3.5,26.81,10,-.07],[242,-2.61,27.45,14,-.59],[268,-5.8,26.35,15,-.31],
 [300,1.52,24.79,17,.41],[319,9.54,16.84,14,.8],[339,10.21,2.06,11,.19],[363,5,2,7,0]];
const yaw=Math.atan2(88,398),C=cos(yaw),S=sin(yaw);
function glide(dir,d,t,out){
 const path=dir>0?outgoing:incoming;
 let i=1;
 while(i<path.length-1&&path[i][0]<d)i++;
 const a=path[i-1],b=path[i],p=path[Math.max(0,i-2)],n=path[Math.min(path.length-1,i+1)];
 const l=b[0]-a[0],u=T.MathUtils.clamp((d-a[0])/l,0,1),v=1-u;
 const curve=k=>a[k]+(b[k]-a[k])*u*u*(1+2*v)+l*u*v*(v*(b[k]-p[k])/(b[0]-p[0])-u*(n[k]-a[k])/(n[0]-a[0]));
 const across=curve(1),h=curve(2)+.19*sin(t*3.1+.021*d),reach=curve(3);
 const z=(dir>0?-9:-356)-d*dir;
 out.set((z+9)*88/398+dir*(C*across-S*reach),h,z-dir*(C*reach+S*across));
 return curve(4)+.083*sin(t*3.8+.063*d)
}
const ahead=V(),behind=V();
function pose(dir,d,t,out,quat){
 const bank=glide(dir,d,t,out);
 glide(dir,d+1.43,t+.04,ahead);
 glide(dir,d-1.43,t-.04,behind);
 ahead.sub(behind);
 quat.setFromEuler(rot.set(atan2(ahead.y,hypot(ahead.x,ahead.z))+.044,
   atan2(-ahead.x,-ahead.z),bank));
 return ease(d,-29,-.1)*(1-ease(d,dir>0?343:316,dir>0?386:340))
}
// The two pen strokes trace the world-space wingtips. Deterministic
// substeps keep them unchanged when entering photo mode or exporting P.
function slipstream(){
 const n=28,xyz=new Float32Array(n*2*2*3),data=[],ix=[];
 for(let side=0;side<2;side++)for(let i=0;i<n;i++){
   const j=(side*n+i)*2;
   data.push(-1,i/(n-1),1,i/(n-1));
   if(i>0)ix.push(j-2,j-1,j,j,j-1,j+1)
 }
 const g=new T.BufferGeometry(),position=new T.BufferAttribute(xyz,3);
 position.setUsage(T.DynamicDrawUsage);
 g.setAttribute('position',position);
 g.setAttribute('uv',new T.Float32BufferAttribute(data,2));
 g.setIndex(ix);
 const uniforms={col:{value:V()}};
 const m=new T.ShaderMaterial({
   side:T.DoubleSide,depthWrite:false,transparent:true,blending:T.AdditiveBlending,uniforms,
   vertexShader:`varying vec2 along;
    void main(){along=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 along;uniform vec3 col;
    void main(){
      float w=exp(-5.*along.x*along.x);
      gl_FragColor=vec4(col*w*pow(clamp(1.-along.y,0.,1.),2.9),1.);
    }`
 });
 const mesh=new T.Mesh(g,m);
 mesh.frustumCulled=false;mesh.visible=false;mesh.name='Wingtip · flecks of gold';
 const base=V(),a=V(),b=V(),p=V(),l=V(),r=V();
 const tips=[tip(-1),tip(1)];
 function draw(dir,d,t){
   uniforms.col.value.set(...(dir>0?[1.36,.51,.086]:[.114,.87,1.4]));
   for(let i=0;i<n;i++){
     const v=i/(n-1),s=pose(dir,d-v*12,t-v/3,base,q);
     l.copy(tips[0]).multiplyScalar(s).applyQuaternion(q).add(base);
     r.copy(tips[1]).multiplyScalar(s).applyQuaternion(q).add(base);
     for(let k=0;k<2;k++){
       // A diagonal in the local wing plane, lightly broadened at distance.
       a.set(.113,.117,0).applyQuaternion(q).multiplyScalar(s*(1+.75*v));
       b.copy(k?r:l);const j=(k*n+i)*2;
       p.copy(b).add(a);position.setXYZ(j,p.x,p.y,p.z);
       p.copy(b).sub(a);position.setXYZ(j+1,p.x,p.y,p.z)
     }
   }
   position.needsUpdate=true
 }
 return {mesh,draw}
}
export function courier(scene,shuttle){
 const {mesh,spots,reply}=folded(),wake=slipstream();
 // Leave a small facsimile on the aisle-side arm of the seventh seat.
 // The keel, right wing and nose define the resting plane on the velvet.
 const small=mesh.clone();
 small.name='Last Row · folded ticket';small.material=mesh.material.clone();
 small.material.uniforms.reply.value=0;
 const n=new T.Vector3(0,-.92,4.24).cross(new T.Vector3(2.22,.36,5.8)).normalize();
 small.quaternion.setFromUnitVectors(n,new T.Vector3(0,1,0));
 small.rotateOnWorldAxis(new T.Vector3(0,1,0),-.47);
 small.scale.setScalar(.048);
 const h=new T.Vector3(0,0,-2.78).applyQuaternion(small.quaternion).y*.048;
 small.position.set(site.x-.149,site.y+.702-h,site.z+.149);
 scene.add(mesh,wake.mesh,small);
 const p=V();
 let dir=0,arrived=0,saved=true;
 try{arrived=Number(localStorage.getItem(key))&3}catch{saved=false}
 function stop(){
    dir=0;mesh.visible=wake.mesh.visible=false
 }
 function toggle(){
    if(dir){stop();return '已告别纸飞机　·　原航线继续'}
    const v=shuttle.snapshot();
    if(v.phase==='land'||v.phase==='park')return '再次起飞后可邀纸飞机同行';
    const dest=opposite(v);
    if(dest<0)return '在南环或 Downtown 起飞后按 O 结伴过江';
    if(v.to!==dest)shuttle.key(dest===2?'Digit1':'Digit3');
    const go=shuttle.snapshot();
    if(go.to!==dest)return shuttle.message()||'请在起降坪上方开启';
    shuttle.message();
    dir=dest===2?1:-1;
    return dir>0?'去信　/　旧港上空见　·　R 快拍　I 定格':'回信　/　金塔上空见　·　R 快拍　I 定格'
 }
 function opposite(v){
   if(v.phase==='land'||v.phase==='park')return -1;
   if(v.id===0&&v.ship.z> -298&&(v.to===2||v.ship.z>105&&Math.abs(v.ship.x)<2))return 2;
   if(v.id===2&&v.ship.z< -38&&(v.to===0||v.ship.z< -389&&Math.abs(v.ship.x+88)<3))return 0;
   return -1
 }
 function tick(t,camera,playing){
   mesh.visible=wake.mesh.visible=false;
   small.visible=!!(arrived&1)&&playing&&!scene.userData.film&&camera.position.distanceTo(small.position)*(camera.userData.lodScale||1)<24;
   if(!dir||!playing||scene.userData.film)return;
   const ship=shuttle.position;
   const d=dir===1?-ship.z-9:ship.z+356;
   if(d< -29||d>(dir>0?386:340))return;
   const size=pose(dir,d,t,mesh.position,mesh.quaternion);
   if(size<.007)return;
   mesh.scale.setScalar(size);
   mesh.visible=true;reply.value=dir<0?1:0;
   wake.mesh.visible=true;wake.draw(dir,d,t)
 }
 // Test real, optically visible interior points. The depth texture
 // rejects photos of the aircraft cabin, occluding struts or masonry.
 function proof(camera,meter){
   if(!mesh.visible||mesh.scale.x<.22||!dir)return 0;
   let score=0;
   for(const s of spots){
      p.copy(s).applyMatrix4(mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      const depth=-p.z;
      if(depth<.15)continue;
      p.applyMatrix4(camera.projectionMatrix);
      if(Math.abs(p.x)>.978||Math.abs(p.y)>.978)continue;
      if(Math.abs(depth-meter(.5+p.x*.5,.5-p.y*.5))<.33&&++score===2)return dir>0?1:2
   }
   return 0
 }
 function keep(mark){
    if(mark!==1&&mark!==2)return;
    arrived|=mark;
    try{localStorage.setItem(key,String(arrived));saved=true}catch{saved=false}
 }
 function hint(v){
   if(!dir)return opposite(v)>=0?'<kbd>O</kbd> 和纸飞机过江':'';
   if(v.phase==='land')return '';
   const d=dir>0?-v.ship.z-9:v.ship.z+356;
   return d< -8?'纸飞机在江边等你':d>(dir>0?319:312)?'纸飞机已飞往'+(dir>0?'金塔':'旧港'):'<kbd>I</kbd> 定格　<kbd>R</kbd> 留影'
 }
 function state(){return {dir,arrived,saved,inFlight:mesh.visible,position:mesh.visible?mesh.position.toArray():null}}
 const api={tick,toggle,stop,state,keep,proof,hint,get active(){return !!dir},get arrived(){return arrived}};
 scene.userData.airLetter=api;
 return api
}

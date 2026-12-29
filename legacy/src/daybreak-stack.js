// The roof of Daybreak catches and condenses the water released by the ovens.
// The canopy follows a set of cut corners instead of bending the rafters.
import * as T from 'three';
import {metal,lit,light,iron,ink,tin,ivory,grate,brass,copper,either} from './north-engine.js';
import {supper,hoodLevels,hoodLegs} from './bank-yard-plan.js';
import {datum} from './north-plan.js';
const {sin,cos,hypot,PI}=Math;
const oxide=0x954537,rust=0xbb5235,lead=0x284855,green=0x418078,bronze=0xc88341,warm=0xffbf76;
function shaft(h,point,scale,low){
 const [u,v,_,top]=point,R=scale;
 const length=top-low,Y=(top+low)*.5;
 h.cylinder(u,Y,v,R,length,oxide,grate,12);
 for(let i=0;i<6;i++){
   const t=i*PI/3,x=u+.97*R*sin(t),z=v+.97*R*cos(t);
   h.trim([x,low,z],[x,top-.53,z],.141,bronze);
 }
 const n=Math.ceil((length-2)/3.27);
 for(let j=0;j<=n;j++){
    const y=low+.761+j*(length-2.088)/n;
    h.cylinder(u,y,v,R+.113,.218,lead,metal,12);
    if(j%2===1)h.cylinder(u,y+.142,v,R+.068,.128,brass,metal,12)
 }
 h.cylinder(u,top-.419,v,R+.077,.903,lead,grate,12);
 h.cylinder(u,top-.387,v,R+.094,.268,lit(warm,1.038),light,12);
 h.cylinder(u,top-.095,v,R+.272,.187,brass,metal,12);
 h.cylinder(u,top-.002,v,R-.128,.02,ink,metal,12);
 for(let i=0;i<6;i++){
   const t=i*PI/3,x=u+R*.914*sin(t),z=v+R*.914*cos(t);
   h.box(x,top-.413,z,.183,.739,.191,copper)
 }
}
// Tangible roof and fascia with a small return fold along the drip line.
export function heatCowl(h,L){
 const levels=hoodLevels(L),{chimney,shoulder}=supper;
 const point=([x,z],y)=>[x,y,z];
 for(let j=1;j<levels.length;j++){
   const {corners:A,y:low}=levels[j-1],{corners:B,y:top}=levels[j];
   for(let i=0;i<8;i++){
      const k=(i+1)%8;
      const c=[0,lead,i%2?copper:rust,i%2?0x813e37:oxide,bronze,lead][j];
      const a=point(A[i],low),b=point(A[k],low),r=point(B[i],top),s=point(B[k],top);
      h.q(a,b,s,r,c,metal);
      h.trim(a,r,j===1?.222:.147,j>=4?lead:brass);
      if(i%2===0&&(j===3||j===2)){
         const at=(a,b,t)=>a.map((p,m)=>p+(b[m]-p)*t);
         for(let t=1;t<=4;t++)h.trim(at(a,b,t*.2),at(r,s,t*.2),.094,copper)
      }
   }
 }
 const {corners:A,y:H}=levels[0];
 h.podium(A,H-.152,.231,lead,lead,metal,0x56332d);
 h.rim(A,H-.128,.121,.171,lit(warm,1.14),light);
 h.rim(levels[1].corners,H+.356,.171,.317,bronze);
 const {corners:C,y:head}=levels.at(-1);
 h.podium(C,head-.039,.186,copper,iron);
 h.rim(C,head-.41,.163,.139,lit(warm,1.239),light);
 for(const [x,z,s,e] of hoodLegs(L)){
   h.box(x,36.39,z,.347,H-33.213,.432,lead);
   h.box(x,34.193,z,.531,1.782,.615,green);
   h.trim([x,37.286,z],[x-s*1.737,H-.047,z],.195,brass);
   h.trim([x,37.01,z],[x,H-.078,z-e*2.341],.259,bronze);
   h.lamp(x,36.737,z+e*.23,.107,2.936,.083,warm,1.183)
 }
 // Two short open flues feed the crown. The lower chimney is supplied
 // from behind the kitchen, clear of the tea terrace and the dining room.
 for(const [i,flue] of supper.flues.entries())shaft(h,flue,i?.743:1.074,head+.085);
 shaft(h,chimney,1.058,chimney[2]);
 shaft(h,shoulder,.714,shoulder[2]);
 const [x,v]=chimney,[X,V]=shoulder;
 // The service riser is outside the bevel. A corbel returns the load
 // to the podium and a short elbow carries the water through the wall.
 h.box(x,10.491,v+.634,2.834,.427,4.161,lead);
 h.box(x,10.219,v+.634,2.572,.138,4.021,bronze);
 h.box(x,9.624,v+.921,1.423,1.356,1.438,copper);
 for(let s of either)h.trim([x+s*.879,10.297,v-.974],[x+s*.879,8.169,v+1.172],.277,lead);
 for(let y of [12.741,16.322,19.97,22.182]){
   h.box(x,y,v+.978,2.331,.391,2.27,lead);
   h.box(X+.39,y,V,1.735,.32,1.969,lead);
   h.box(x,y+.215,v-.25,2.329,.13,2.192,bronze);
 }
 // The header across the back wall follows the angle of the cut corner.
 for(let i=0;i<2;i++){
    const y=14.127+1.317*i;
    const pipe=[[X+1.083,y,V],[X-.549,y,V],[X-1.486,y,V-1],[X-1.486,y,v+1.576],[-11.5,y,v-.623],[x,y,v-.623],[x,y,v]];
    h.trim([X,y,V],[X+1.285,y,V],.528,lead);
    for(let k=1;k<pipe.length;k++)h.trim(pipe[k-1],pipe[k],.495,i?green:copper);
    for(let j=0;j<4;j++){
       h.box(-11.013+j*1.068,y,v-.633,.139,.628,.654,brass)
    }
 }
 h.box(-13.363,22.394,-6.258,1.662,.334,5.32,lead);
 h.box(-14.146,22.44,-6.258,.134,.221,5.263,copper);
 for(let k=0;k<5;k++){
    const z=-8.111+k*.946;
    h.trim([-13.946,22.28,z],[-12.884,20.471,z],.199,green)
 }
}

// One draw, billboarded in view space so a passenger, a pedestrian and a
// pilot all see the plume leaving the same three open ducts in world space.
export function ovenBreath(kit,position,stove){
 const vents=[...supper.flues,supper.chimney],N=13;
 const gain={value:0};
 const material=new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{heat:gain,time:kit.uniforms.time},
   vertexShader:`
   uniform float time,heat;
   varying float density,age;
   varying vec2 st;
   void main(){
      float id=float(gl_InstanceID);
      float col=floor(id/13.);
      float t=fract(time*(.163-col*.011)+id/13.+.6167*col);
      age=t;
      float size=mix(1.613,6.887,t)*(.876+.188*cos(3.8*id));
      vec3 p=instanceMatrix[3].xyz;
      p.y+=t*(7.121+heat*1.817);
      p.x+=t*(4.177*t+.718*sin(1.5*id+time*.725));
      p.z+=t*(1.216*t+.619*sin(3.38*id+time*.613));
      vec4 v=modelViewMatrix*vec4(p,1.);
      v.xy+=position.xy*vec2(size,size*1.279);
      st=uv-.5;
      density=smoothstep(0.,.098,t)*(1.-smoothstep(.111,1.,t))*(.142+.095*heat)*
        smoothstep(.71,4.,-v.z)*(1.-smoothstep(121.,238.,-v.z));
      gl_Position=projectionMatrix*v;
   }`,
   fragmentShader:`
   varying float density,age;
   varying vec2 st;
   void main(){
      float a=1.-smoothstep(.021,.5,length(st));
      vec3 c=mix(vec3(.741,.459,.216),vec3(.504,.579,.763),smoothstep(.025,.33,age));
      gl_FragColor=vec4(c,a*a*density);
   }`
 });
 const plume=new T.InstancedMesh(new T.PlaneGeometry(),material,N*vents.length);
 const transform=new T.Matrix4();
 vents.forEach(([u,v,_,h],i)=>{
    const [x,z]=position(u,v);
    for(let j=0;j<N;j++)plume.setMatrixAt(N*i+j,transform.makeTranslation(x,datum+h,z));
 });
 plume.computeBoundingSphere();
 plume.boundingSphere.radius+=15;
 plume.name='Daybreak · kitchen condensate';
 plume.userData.animated=true;
 kit.group.add(plume);
 kit.changes.push((t,p,camera)=>{
    const k=camera.userData.lodScale||1;
    plume.visible=plume.boundingSphere.distanceToPoint(p)*Math.min(k,1)<242;
    if(plume.visible)gain.value=stove.state().open?1:0
 });
 return plume
}

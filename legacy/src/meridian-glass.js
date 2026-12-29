// The public rail carries a second lens. The walker stays on their actual
// floor. For every bearing the camera sits just outside the elliptical rim,
// or on the crown's circular rail. The image is always a live scene.
import {galleryRing as ring,onOrbit,summit} from './waterfront-plan.js';
import {lineX,platformTop} from './north-plan.js';
const {PI,sin,cos,hypot,atan2,min,max}=Math;
const distance=(a,b)=>atan2(sin(b-a),cos(b-a));
const clamp=(v,l,h)=>max(l,min(h,v)),tau=2*PI;
const marks=[
 ['星见湖',-181.35,5,-751,56],
 ['晴棚',29,24,-693,44],
 ['旧港',-36,9,-36,42],
 ['铆湾',-322,22,-716,46],
 ['十二号线',lineX,platformTop+2.673,-708,15.742],
 ['两岸信号',-148.5,18,-694,64],
 ['奥洛斯',0,0,0,54]
];
const points=['北　星见湖','东北　高架线','东　晴棚','东南　晨弧','南　旧港','西南　西岬','西　船坞','西北　铆湾'];
// Tilt is tied to compass bearing on the automatic sweep only. Look
// into the lake, rise past the limb of the planet, then skim the old
// harbour. A periodic spline keeps pitch velocity continuous at north.
const arc=[-.817,-.451,-.088,-.049,-.187,-.323,-.314,-.322,
           -.341,-.315,-.231,-.177,-.252,-.445,-.652,-.798];
export function panoramaPitch(a,roof){
 const u=((-a/tau)%1+1)%1*arc.length,j=Math.floor(u),v=u-j;
 const k=i=>arc[(j+i+arc.length)%arc.length];
 const s=k(-1),p=k(0),q=k(1),r=k(2);
 return p+.5*v*(q-s+v*(2*s-5*p+4*q-r+v*(3*(p-q)+r-s)))-(roof?.061:0)
}
export function canPeer(p,level){
 return level==='crown'||level==='deck'&&onOrbit(p.x,p.z,ring.w+.24)
}
export function panorama(model,player,level,presetIndex=0){
 const roof=level==='crown';
 const x=roof?summit.clock[0]:ring.x,z=roof?-579.718:ring.z;
 const rx=roof?22.81:ring.a+ring.w+.534,rz=roof?49.715:ring.b+ring.w+.534;
 const y=roof?summit.y+3.756:model.scene.userData.observatory.halls.deck.y+1.781;
 // The neighbouring blue wing rises only eight metres below the optical
 // level. Wrap the western half around its crown. Both halves meet with
 // a common tangent at due north and due south.
 const radius=a=>1/hypot(sin(a)/(roof&&sin(a)>0?51.73:rx),cos(a)/rz);
 const rail=a=>({x:x-sin(a)*radius(a),y,z:z-cos(a)*radius(a)});
 const startA=roof&&player.z> -565?player.a:atan2(x-player.x,z-player.z);
 const dip=a=>panoramaPitch(a,roof);
 const start={a:startA,b:dip(startA)-(cos(startA)>.91?.063:0),fov:roof?67:63};
 const lens={...start,...rail(start.a),scope:true,listener:{x:player.x,z:player.z,y:player.y,a:player.a,b:player.b}};
 // Keep the carriage bearing separate from the optical axis. At the top
 // rail, aiming straight down from the east or west parapet put the 62nd
 // floor between the camera and the moving train. Pivot over the end of
 // the glass pier for the quay views and face east for the service.
 let spin=false,transition=null,index=0,velocity=0,delta=0,wide=0,carriage=start.a;
 // The two tall signal blades and the two stations fit one exposure.
 // A portrait window needs a wider vertical angle than the usual stops.
 const paired=()=>Math.min(137,360/PI*Math.atan(max(roof?.467:.572,(roof?.736:.959)/max(.1,model.camera.aspect))));
 const here=()=>points[(Math.round(-lens.a*4/PI)%8+8)%8];
 const aim=i=>{
   if(i===0)return start;
   if(i===7){
      const a=model.scene.userData.orbit.limbAt();
      // Profile the curve against the bay. While the planet is below
      // the local horizon the lens shows the place where it sets.
      const height=clamp(a.height*.463-.039,-.103,.412);
      return {a:-a.bearing,mount:-a.bearing,b:height,fov:56}
   }
   if(i===6)return {a:roof?-.134:-.175,b:roof?-1.142:-1.073,fov:paired()};
   const q=marks[i-1],u=q[1],v=i===5?model.scene.userData.atlasCity.shift.peek().z:q[3];
   // The two rails share the north-east sight line along the train.
   // Rotate in place while it travels, so the platform does not slide
   // through the frame whenever the car reverses direction.
   const mount=i===5?(roof?-.416:-.496):roof&&(i===4||i===2)?0:atan2(x-u,z-v);
   const p=rail(mount),a=atan2(p.x-u,p.z-v),b=atan2(q[2]-y,hypot(p.x-u,p.z-v));
   return {a,mount,b:b+(i===5?0:i===3?.074:i===1?.036:.101),fov:q[4]}
 };
 const stop=()=>{spin=false;transition=null;index=0;velocity=0;delta=0};
 function preset(i){
   if(i<0||i>marks.length)return;
   stop();index=i;wide=model.camera.aspect;
   const to=aim(i);
   transition={i,target:to.a,bearing:to.mount??to.a,start:{a:lens.a,b:lens.b,fov:lens.fov,carriage},u:0,period:.628+Math.abs(distance(lens.a,to.a))*.991}
 }
 function moving(){
   if(spin){stop();return}
   stop();spin=true;delta=lens.b-dip(lens.a)
 }
 function move(u,v){
   if(u===0&&v===0)return;
   stop();const f=Math.tan(lens.fov*PI/360)/.543;
   carriage+=u*f+distance(carriage,lens.a)*(1-Math.exp(-Math.abs(u*f)*1.61));
   lens.a+=u*f;lens.b=clamp(lens.b+v*f,-1.543,1.061)
 }
 function wheel(dir){if(transition)stop();spin=false;lens.fov=clamp(lens.fov*Math.exp(Math.sign(dir)*.137),6,max(82,index===6?paired():lens.fov))}
 function tick(dt){
   if(spin){
     velocity+=(1-velocity)*(1-Math.exp(-dt*2.221));
     const yaw=-velocity*dt*tau/86;
     carriage+=yaw+distance(carriage,lens.a)*(1-Math.exp(-dt*1.36));
     lens.a+=yaw;
     delta*=Math.exp(-dt*.568);
     lens.b=clamp(dip(lens.a)+delta,-1.543,1.061);
     lens.fov+=(61-lens.fov)*(1-Math.exp(-dt*.886))
   }
   if(transition){
     const t=transition,q=aim(t.i),from=t.start;
     t.u=min(1,t.u+dt/t.period);
     const f=t.u*t.u*(3-2*t.u),width=Math.abs(distance(from.a,t.target));
     carriage=from.carriage+(distance(from.carriage,t.bearing)+distance(t.bearing,q.mount??q.a))*f;
     lens.a=from.a+(distance(from.a,t.target)+distance(t.target,q.a))*f;
     lens.b=from.b+(q.b-from.b)*f;
     lens.fov=min(max(82,from.fov,q.fov),from.fov+(q.fov-from.fov)*f+sin(PI*f)*min(20,22*width));
     if(t.u===1)transition=null
   }else if(!spin&&index===6&&wide!==model.camera.aspect){
     wide=model.camera.aspect;lens.fov=paired()
   }else if(!spin&&(index===5||index===7)){
     const q=aim(index);carriage+=distance(carriage,q.mount);
     lens.a+=distance(lens.a,q.a);lens.b=q.b
   }
   Object.assign(lens,rail(carriage));lens.listener.a=lens.a;lens.listener.b=lens.b
 }
 // Remote binoculars are already trained on the other shore.
 if(presetIndex>0&&presetIndex<=marks.length){
    const q=aim(presetIndex);
    index=presetIndex;wide=model.camera.aspect;
    carriage=q.mount??q.a;Object.assign(lens,rail(carriage),{a:q.a,b:q.b,fov:q.fov});
    lens.listener.a=lens.a;lens.listener.b=lens.b
 }
 return {lens,labels:marks.map(q=>q[0]),tick,move,wheel,preset,moving,
   get title(){return index?marks[index-1][0]:here()},get index(){return index},
   get motion(){return !!transition||spin},get floor(){return roof?80:62},get spin(){return spin}}
}

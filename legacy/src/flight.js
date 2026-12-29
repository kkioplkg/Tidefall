import * as T from 'three';
import {padStep} from './north-plan.js';
import {inBerth} from './berth.js';
import {skiff} from './skiff.js';
import {lakeLane,smoothLane} from './air-lanes.js';
import {pads,nearestPad,padKeys,gateName} from './docks.js';
import {airspace,outOfBounds,ceiling} from './airspace.js';
import {orbitAt,orbitLength,flightLabel,liftTime,flightSeconds} from './gold-loop.js';
const clamp=(u,a=0,b=1)=>Math.min(b,Math.max(a,u));
const smooth=u=>(u=clamp(u),u*u*(3-2*u));
const lerp=(u,v,t)=>u+(v-u)*t;
const arc=(u,v,t)=>u+Math.atan2(Math.sin(v-u),Math.cos(v-u))*t;
const damp=(v,w,k,dt)=>lerp(v,w,1-Math.exp(-k*dt));
const spaceAbove=i=>i===0?61:i>=4||i===2?36:23;
const berth=i=>({...pads[i],y:pads[i].y+.55,b:0,roll:0});
const pilotKey=i=>padKeys.indexOf(i);
const pi=Math.PI;

// Sample the route in physical space, then apply a maximum climb slope
// in both directions so the pilot sees an obstacle *before* arriving at it.
export function route(air,q,id){
 const next=pads[id],way=[q];
 if(q.z>127){
   if(Math.abs(q.x)<16&&Math.hypot(q.x,q.y-60)<18)way.push({x:0,z:120});
   else way.push({x:q.x,z:108});
 }
 const p=way.at(-1);
 if(p.z>14&&Math.abs(p.x)<2&&id!==0)way.push({x:0,z:-9});
 const extended=Math.min(p.z,next.z)< -584;
 const toPort=id===0&&Math.abs(p.x)>2&&p.z<99;
 const mouth={x:0,z:-8};
 if(extended)way.push(...lakeLane(way.at(-1),toPort?mouth:next));
 if(toPort)way.push(mouth);
 way.push(next);
 const path=extended?smoothLane(way):[];
 if(!extended)for(let i=1;i<way.length;i++){
  const a=way[i-1],b=way[i],d=Math.hypot(a.x-b.x,a.z-b.z);
  const steps=Math.max(1,Math.ceil(d));
  for(let k=0;k<steps;k++)path.push({x:lerp(a.x,b.x,k/steps),z:lerp(a.z,b.z,k/steps)})
 }
 if(!extended)path.push({x:next.x,z:next.z});
 for(let v of path){
   const gate=v.z>=124&&v.z<160;
   const inside=gate&&Math.abs(v.x)<=15.6&&Math.hypot(q.x,q.y-60)<18;
   const h=air.floor(v.x,v.z,4.2);
   v.y=inside?61:Math.max(h+5.2,gate&&Math.abs(v.x)<51?109:v.z>0?33:26);
 }
 // No lateral legs through the ring. In that volume complete the
 // centreline approach first. Above it the full glide profile applies.
 if(q.z>127&&Math.hypot(q.x,q.y-60)<18){
   for(const v of path)if(v.z>122)v.y=61
 }
 const n=path.length-1;
 const slope=extended?.285:.57;
 path[n].y=Math.max(path[n].y,spaceAbove(id));
 for(let i=n-1;i>=0;i--)path[i].y=Math.max(path[i].y,path[i+1].y-slope);
 path[0].y=Math.max(path[0].y,Number.isFinite(q.y)?q.y:spaceAbove(pads.indexOf(q)));
 for(let i=1;i<=n;i++)path[i].y=Math.max(path[i].y,path[i-1].y-slope);
 // Over the park the tail camera can see the whole horizon. Round the
 // vertical path before the ship reaches each roof. Dilation by the filter
 // radius keeps every filtered sample at or above its clearance envelope.
 if(extended&&n>25){
   const r=Math.min(19,Math.floor(n/6));
   const env=new Float64Array(n+1),soft=new Float64Array(n+1);
   for(let i=0;i<=n;i++){
      for(let j=Math.max(0,i-r);j<=Math.min(n,i+r);j++)env[i]=Math.max(env[i],path[j].y)
   }
   const width=2*r+1;
   for(let i=0;i<=n;i++){
      let f=0;
      for(let j=-r;j<=r;j++)f+=env[clamp(i+j,0,n)]*(1+Math.cos(j*2*pi/width));
      soft[i]=f/width
   }
   for(let i=0;i<=n;i++)path[i].y=Math.max(path[i].y,soft[i])
 }
 const yaw=(i)=>{
   let a=path[clamp(i-10,0,n)],b=path[clamp(i+10,0,n)];
   return Math.atan2(a.x-b.x,a.z-b.z)
 };
 for(let j=0;j<=n;j++)path[j].a=n<2?q.a:yaw(j);
 function at(u){
   const x=clamp(u)*n,i=Math.min(n-1,Math.floor(x)),a=path[i],b=path[i+1],f=x-i;
   return {x:lerp(a.x,b.x,f),y:lerp(a.y,b.y,f),z:lerp(a.z,b.z,f),a:arc(a.a,b.a,f)}
 }
 return {path,at,n}
}

// Continuous camera clearance uses the very same two-metre roof samples
// as airspace.floor. Expand the boxes by the original 47 cm on every side.
// A grazing corner is still a hard stop, even between two discrete samples.
const reach=9.65,minimum=2.54;
function freeArm(air,x,y,z,dx,dy,dz){
 const x1=x+dx*reach,z1=z+dz*reach;
 const lowX=2*Math.floor((Math.min(x,x1)-4.8)/2)+1,highX=Math.max(x,x1)+5.8;
 const lowZ=2*Math.floor((Math.min(z,z1)-4.8)/2)+1,highZ=Math.max(z,z1)+5.8;
 const invX=1/(dx||1e-12),invZ=1/(dz||1e-12);
 let hard=reach,soft=reach;
 // A height map collapses the top of the NADIR frame onto the clear
 // passage beneath it. Account for the actual axis and 23.05 m inner rim.
 // The additional margin covers the lens, the shot near plane and ribs.
 const portal=highZ>134&&lowZ<154&&Math.abs(x)<33;
 if(y>203&&y<265&&z< -476){
   for(let d=minimum;d<reach;d+=.155){
      if(air.overpass(x+dx*d,y+1.06+dy*d,z+dz*d,.72)){
         hard=Math.min(hard,Math.max(minimum,d-.55));
         soft=Math.min(soft,Math.max(minimum,d-.95));break
      }
   }
 }
 if(portal){
   for(let i=0;i<=37;i++){
     const d=(.26+i*.02)*reach;
     const axial=Math.abs(z+dz*d-144)-9.56;
     const radial=21.72-Math.hypot(x+dx*d,y+1.05+dy*d-61);
     const gap=Math.max(axial,radial,Math.hypot(x+dx*d,y+1.05+dy*d-61)-32.92);
     const before=Math.max(minimum,d-.46);
     if(gap<=.11)hard=Math.min(hard,before);
     soft=Math.min(soft,before+Math.max(0,gap)*1.43)
   }
 }
 for(let u=lowX;u<=highX;u+=2)for(let v=lowZ;v<=highZ;v+=2){
   if(portal&&v>=135&&v<=153&&Math.abs(u)<=23&&y>37&&y<85)continue;
   const top=air.floor(u,v,0);
   if(top<=11)continue;
   const ox=x-u,oz=z-v,oy=y+1-(top-1.85);
   if(oy+Math.min(0,dy*reach)>6.9)continue;
   const tx0=(-1.47-ox)*invX,tx1=(1.47-ox)*invX;
   const tz0=(-1.47-oz)*invZ,tz1=(1.47-oz)*invZ;
   const enter=Math.max(minimum,Math.min(tx0,tx1),Math.min(tz0,tz1),dy<0?-oy/dy:0);
   const leave=Math.min(reach,Math.max(tx0,tx1),Math.max(tz0,tz1),dy>0?-oy/dy:Infinity);
   if(enter<=leave&&(dy||oy<=0))hard=Math.min(hard,Math.max(minimum,enter-.108*reach));
   // Fall off before crossing an edge and before descending onto a roof.
   // Sample only this soft pressure, never the safety bound itself.
   for(let i=0;i<=37;i++){
     const d=(.26+i*.02)*reach;
     const edge=Math.max(0,Math.abs(ox+d*dx)-1.47,Math.abs(oz+d*dz)-1.47);
     const clearance=Math.max(0,(edge-.17)*1.78,(oy+d*dy-.17)*1.08);
     const before=Math.max(minimum,d-.108*reach);
     soft=Math.min(soft,before+clearance);
     if(before>=soft)break
   }
 }
 return {hard,soft:Math.min(hard,soft)}
}

export function flight(scene){
 const hull=skiff(scene),pos=new T.Vector3(),ang=new T.Euler(0,0,0,'YXZ');
 let air,phase='park',id=0,mode='out',ship=berth(0),target=null,move=0,rise=0,turn=0;
 let viewYaw=0,viewPitch=0,time=0,last,limit='',status='',next=-1;
 let axis,bearing,boom,home,lens='out',easeLens;
 let booked=false,tilt=0,clearance,wide=0;
 function live(){return phase!=='park'}
 function reset(at=-1){if(pads[at])id=at;phase='park';ship=berth(id);move=rise=turn=viewYaw=viewPitch=0;last=boom=home=easeLens=null;lens='out';limit='';status='';next=-1;booked=false;tilt=wide=0}
 function notify(s){status=s}
 function render(t,camera,playing){
   const take=scene.userData.cinematicShip;
   if(take){
     hull.update(t,take,true,take.mode||'out',take.speed??0);
     hull.root.visible=true;
     return;
   }
   const active=live()&&playing;
   const current=active?ship:berth(scene.userData.film?0:id);
   const pose={...current,turn,rise,phase,y:current.y+(active?.013:.049)*Math.sin(t*2.67)};
   hull.update(t,pose,active,active?lens:'out',active?move:0);
   hull.root.visible=active||Math.hypot(current.x-camera.position.x,current.z-camera.position.z)<226;
 }
 function board(i){
   if(!air)air=airspace(scene);
   id=i;reset();mode='out';phase='ascent';time=0;
   notify('引擎启动　·　X 切换驾驶舱　6 铆湾　7 晴棚　8 北缝')
 }
 function beginLoop(){
   id=2;next=-1;booked=false;
   time=0;phase='orbit';move=rise=turn=0;
   center(.96);
   notify('金塔环游　·　拖动环视　X 换视角　B 自己驾驶')
 }
 function bookLoop(){
   if(phase==='park'||phase==='land')return;
   if(phase==='orbit'){center();return}
   if(clearance==null){
     clearance=true;
     for(let j=0;j<=orbitLength*20;j++){
       const {x,y,z}=orbitAt(j/20);
       if(!air.valid(x,y-2,z,4.7)){clearance=false;break}
     }
   }
   if(!clearance){notify('金塔环线暂时无法通行');return}
   if(phase==='ascent'&&id===2){
     next=2;booked=true;
     notify('已预约金塔环游　·　B 取消');return
   }
   choose(2,true)
 }
 function leaveLoop(){
   if(phase!=='orbit')return;
   viewPitch=clamp(viewPitch+tilt,-.59,.49);tilt=0;
   home=null;phase='free';move=rise=turn=0;time=0
 }
 function endFlight(altitude){
   time=0;move=rise=turn=0;phase='land';
   target={start:{...ship},end:berth(id),duration:Math.max(2.7,Math.abs(arc(ship.a,pads[id].a,1)-ship.a)*1.58,(altitude-berth(id).y)/9+.64)}
 }
 function orbit(dt){
   const pose=orbitAt(time);
   const {x,y,z,a}=pose;
   move=pose.speed;turn=pose.turn;rise=pose.rise;tilt=pose.tilt;
   Object.assign(ship,{x,y,z,a});
   // Bank the whole airframe gently to clear the instrument coaming on
   // the steep views. The pilot can still look around independently.
   ship.b=damp(ship.b,clamp(rise*.0037-move*.0011,-.064,.064)+Math.min(0,tilt)*.482,3.62,dt);
   ship.roll=damp(ship.roll,clamp(turn*.112,-.066,.066),3.85,dt);
   if(time>=orbitLength){
      const spill=time-orbitLength;
      tilt=0;endFlight(ship.y);time=spill
   }
 }
 function choose(i,loop=false){
   if(phase==='park'||phase==='land')return;
   if(phase==='ascent'){booked=loop;next=i;notify(loop?'已预约金塔环游　·　先飞往北岸':'起飞后航向　'+gateName(i));return}
   let r=route(air,ship,i);
   if(r.path.some(p=>!air.valid(p.x,p.y,p.z,2.86))){
     notify('当前航线被遮挡　·　移到河面上方再次选择目的地');return
   }
   leaveLoop();booked=loop;
   const swivel=Math.abs(arc(ship.a,r.path[0].a,1)-ship.a);
   target={...r,start:{...ship},id:i,align:Math.max(1.39,swivel*1.257,(r.path[0].y-ship.y)/9.3),duration:Math.max(.18,r.n/31)};
   time=0;phase='auto';center(1.12+Math.min(1.31,Math.abs(viewYaw)*.84));next=-1;
   notify(loop?'金塔环游　·　前往北岸起点　/　B 解除':'自动领航　·　'+gateName(i)+'　 /　 B 解除')
 }
 function key(k){
   if(!live())return;
   if(k==='KeyX'){mode=mode==='out'?'in':'out';center()}
   if(k==='Digit5')bookLoop();
   if(k==='KeyB'){
     booked=false;
     if(phase==='orbit'){leaveLoop();notify('已交还驾驶权　·　1 返回北岸起降坪')}
     else if(phase==='auto'||phase==='align'){phase='free';time=0;move*=.4;notify('已交还驾驶权')}
     else if(phase==='ascent'&&next>=0){next=-1;notify('航线已取消')}
     else if(phase==='free')choose(ship.z< -605?2:ship.z< -184?0:2)
   }
   if(k==='Space'||k==='KeyG')choose(nearestPad(ship.x,ship.z).id);
   if(/^Digit[1-46-8]$/.test(k))choose(pilotKey(+k.slice(-1)))
 }
 function manual(dt,down){
   const throttle=down('KeyW')-down('KeyS'),yaw=down('KeyA')-down('KeyD');
   const climb=down('KeyE')-down('KeyQ'),fast=down('ShiftLeft')||down('ShiftRight');
   turn=damp(turn,yaw*(fast?.91:1.18),5.6,dt);
   ship.a+=turn*dt;
   move=damp(move,throttle*(throttle<0?11:fast?48:24),throttle?1.86:3.1,dt);
   rise=damp(rise,climb*(fast?18:10),4.7,dt);
   let x=ship.x-Math.sin(ship.a)*move*dt,z=ship.z-Math.cos(ship.a)*move*dt;
   let y=clamp(ship.y+dt*rise,10.5,ceiling);
   if(!air.valid(ship.x,y,ship.z)){y=ship.y;rise=0;limit='高度保护'}
   if(air.valid(x,y,z)){
    ship.x=x;ship.z=z;
   }else{
    if(air.valid(x,y,ship.z))ship.x=x;
    else if(air.valid(ship.x,y,z))ship.z=z;
    move*=.66;limit=outOfBounds(x,z)?'空域边界':'前方有建筑　·　E 爬升'
   }
   ship.y=y;ship.roll=damp(ship.roll,turn*.152*clamp(move/15,-1,1),4,dt);
   ship.b=damp(ship.b,.0064*rise-.0022*move,3.21,dt)
 }
 function approach(dt){
   const {start,path,at,n,align,duration}=target;
   const end=path[n],u=clamp((time-align)/duration);
   if(time<align){
     ship.a=arc(start.a,path[0].a,smooth(time/align));ship.y=lerp(start.y,path[0].y,smooth(time/align));move=0;
   }else{
     // Trapezoidal velocity, no acceleration discontinuity at touchdown.
     const r=.138;
     const d=u<r?.5*u*u/r:u>1-r?1-r-.5*(1-u)*(1-u)/r:u-r*.5;
     const dest=at(d/(1-r));
     move=Math.hypot(dest.x-ship.x,dest.z-ship.z)/dt;
     ship.roll=damp(ship.roll,clamp(arc(ship.a,dest.a,1)-ship.a,-.09,.09)*1.38,3,dt);
     Object.assign(ship,dest);
   }
   ship.b=damp(ship.b,-.047*clamp(move/22),3.56,dt);
   if(time>=align+duration){
     id=target.id;
     if(booked){
       phase='align';time=0;move=rise=turn=0;
       target={start:{...ship},duration:Math.max(2.94,Math.abs(ship.y-spaceAbove(2))/8,Math.abs(arc(ship.a,pi,1)-ship.a)*.92)}
     }else endFlight(end.y)
   }
 }
 function center(seconds=.51){
   const duration=Math.max(seconds,Math.abs(viewYaw)*.43,Math.abs(viewPitch)*.77);
   home={yaw:viewYaw,pitch:viewPitch,t:0,duration}
 }
 function view(p,dt){
   const dx=last?p.a-last.a:0,dy=last?p.b-last.b:0;
   const pending=lens!==mode;
   // When looking backwards, pass the side window before cutting to the
   // seat. Never interpolate the camera position through the opaque hull.
   if(home&&(dx||dy)&&!pending)home=null;
   if(home){
     home.t+=dt;
     const amount=1-smooth(home.t/home.duration);
     viewYaw=home.yaw*amount;viewPitch=home.pitch*amount;
     if(!amount)home=null
   }
   const cut=pending&&(!last||!home||Math.abs(viewYaw)<.89&&Math.abs(viewPitch)<.27);
   if(cut)lens=mode;
   const inside=lens==='in';
   if(!pending||cut){
     viewYaw=clamp(viewYaw+dx,inside?-1.5:-pi,inside?1.5:pi);
     viewPitch=clamp(viewPitch+dy,-.59,inside?.77:.487)
   }
   // Smooth ship yaw and zoom, not the driver's own head motion. Keep yaw
   // unwrapped through north and let both modes use the same optical axis.
   const k=1-Math.exp(-(inside?38:22)*dt);
   axis=last?arc(axis,ship.a,k):ship.a;
   bearing=last?arc(bearing,axis,k):ship.a;
   const az=bearing+viewYaw;
   const look=clamp(viewPitch+tilt,-.59,inside?.77:.487);
   let b=inside?ship.b*.47-.026+look-Math.min(0,tilt)*.48:look;
   const roll=inside?ship.roll*.6:0;
   // Lift the outside eye over the tail for the big skyline turn. The
   // actual cockpit remains at the same instrument-height eye throughout.
   const riseFrame=phase==='orbit'?smooth(Math.min(time,orbitLength-time)/4.2):.625*smooth((-ship.z-490)/149)*smooth((ship.y-16)/28);
   wide=damp(wide,riseFrame,3.58,dt);
   const fov=inside?59:50.5+clamp(move/48)*1.35+wide*10.75;
   let shift=inside?-.081:-.255+.176*wide;
   if(inside){
     ang.set(ship.b,ship.a,ship.roll,'YXZ');
     pos.copy(hull.eye).applyEuler(ang);
     boom=null
   }else{
     const angle=clamp(.197-look+wide*(.035+look*.302),-.29,.87);
     ang.set(-angle,az,0,'YXZ');
     pos.set(0,0,1).applyEuler(ang);
     const {x,y,z}=ship;
     const cap=freeArm(air,x,y,z,pos.x,pos.y,pos.z);
     let goal=cap.soft;
     if(boom&&dt>0){
       const vx=(x-boom.x)/dt,vy=(y-boom.y)/dt,vz=(z-boom.z)/dt;
       const spin=clamp((az-boom.az)/dt,-3.6,3.6);
       const tilt=clamp((angle-boom.angle)/dt,-1.8,1.8);
       // Predict the same slide as the vehicle. A raw velocity projection
       // would assume a pilot could continue through a wall, then snap the
       // camera back just as the craft came to a stop.
       let fx=x,fy=y,fz=z;
       for(let h=1;h<=11;h++){
         const lead=h*.03;
         const a=az+spin*lead,q=angle+tilt*lead,c=Math.cos(q);
         const u=fx+vx*.03,w=fz+vz*.03;
         if(phase!=='free'){fx=u;fy+=vy*.03;fz=w}
         else{
           if(air.valid(fx,fy+vy*.03,fz))fy+=vy*.03;
           if(air.valid(u,fy,w)){fx=u;fz=w}
           else if(air.valid(u,fy,fz))fx=u;
           else if(air.valid(fx,fy,w))fz=w
         }
         if(h===2||h===4||h===7||h===11){
           const near=freeArm(air,fx,fy,fz,Math.sin(a)*c,Math.sin(q),Math.cos(a)*c);
           goal=Math.min(goal,near.soft+lead*5.4)
         }
       }
       goal=Math.min(cap.hard,boom.arm+dt*8.1,damp(boom.arm,goal,goal<boom.arm?17:4.8,dt))
     }
     // The pilot can legally skim a wall closer than the tail camera
     // radius. Fold the boom above the car instead of passing through it.
     const desired=smooth((6.77-goal)/(6.77-minimum))*Math.max(0,.63-angle);
     const safe=cap.hard<3.14?Math.max(0,Math.acos(cap.hard/3.14)-angle):0;
     const softened=boom?damp(boom.lift,desired,desired>boom.lift?12.6:8.4,dt):desired;
     const lift=Math.max(safe,softened);
     boom={x,y,z,arm:goal,az,angle,lift};
     ang.set(-angle-lift,az,0,'YXZ');
     pos.set(0,0,1).applyEuler(ang);
     // Tilting the boom up changes the horizontal sweep of a low lens.
     // Check its final direction as well, including on the way back out.
     if(lift>.00001)goal=Math.min(goal,freeArm(air,x,y,z,pos.x,pos.y,pos.z).hard);
     boom.arm=goal;
     pos.multiplyScalar(Math.max(3.14,goal));pos.y+=1.05+.673*wide*(1-smooth(-look/.407));
     // A shifted level lens reduces converging verticals without moving
     // the optical centre or turning the camera into the tail.
     b-=lift;
     const edit=clamp(b*(.61+.295*wide),-.191-.114*wide,.268+.071*wide),tan=Math.tan(fov*pi/360);
     b-=edit;
     shift=Math.tan(Math.atan(shift*tan)+edit)/tan
   }
   if(cut&&last)easeLens={...last,bias:last.b-b,t:0};
   if(easeLens){
     const s=smooth(easeLens.t/.33);
     p.fov=lerp(easeLens.fov,fov,s);
     p.shift=lerp(easeLens.shift,shift,s);
     p.roll=lerp(easeLens.roll,roll,s);
     p.b=b+easeLens.bias*(1-s);
     easeLens.t+=dt;
     if(s===1)easeLens=null
   }else{
     p.fov=last?damp(last.fov,fov,10,dt):fov;
     p.shift=shift;
     p.roll=last?damp(last.roll,roll,20,dt):roll;
     p.b=b
   }
   p.a=az;p.x=ship.x+pos.x;p.z=ship.z+pos.z;p.y=ship.y+pos.y;
   last={a:p.a,b:p.b,roll:p.roll,fov:p.fov,shift:p.shift}
 }
 function update(dt,p,down){
   time+=dt;limit='';
   if(phase==='ascent'){
     const u=time/(id===0?5.15:liftTime);
     ship.y=lerp(berth(id).y,spaceAbove(id),smooth(u));
     if(u>=1){
       if(booked&&id===2){
         const spill=time-liftTime;
         beginLoop();time=Math.max(0,spill);orbit(dt)
       }
       else{phase='free';time=0;if(next!==-1)choose(next,booked)}
     }
   }else if(phase==='free')manual(dt,down);
   else if(phase==='auto')approach(dt);
   else if(phase==='orbit')orbit(dt);
   else if(phase==='align'){
     const u=smooth(time/target.duration),p=target.start;
     ship.y=lerp(p.y,spaceAbove(2),u);
     ship.a=arc(p.a,pi,u);ship.roll=p.roll*(1-u);ship.b=p.b*(1-u);
     if(time>=target.duration)beginLoop()
   }
   else if(phase==='land'){
     let u=time/target.duration,s=smooth(u),{start,end}=target;
     ship.y=lerp(start.y,end.y,s);
     ship.a=arc(start.a,end.a,smooth(u*1.39));ship.b=lerp(start.b,0,s);ship.roll=lerp(start.roll,0,s);
     if(u>=1){
       reset();const d=id===0?-1:1;
       Object.assign(p,{x:ship.x+2.84,y:pads[id].y+1.93,z:ship.z+d*3.36,a:Math.atan2(2.84,d*3.36),b:-.11,roll:0,shift:0,upright:false,fov:60});
       if(pads[id].turn)Object.assign(p,{x:ship.x,z:ship.z+padStep,a:0,b:.089,fov:67});
       notify('已着陆　·　'+gateName(id)+(pads[id].turn?'　 /　 G 步行到'+pads[id].exit:'　 /　 '+pads[id].label));return
     }
   }
   const pan=down('ArrowLeft')-down('ArrowRight'),tilt=down('ArrowUp')-down('ArrowDown');
   p.a+=pan*dt*1.52;p.b+=tilt*dt*.87;
   if(!home&&!pan&&!tilt&&!down('KeyZ')&&(down('KeyA')||down('KeyD')||down('KeyW'))){
     viewPitch=damp(viewPitch,0,2.6,dt);
     viewYaw+=clamp(damp(viewYaw,0,2.6,dt)-viewYaw,-2.71*dt,2.71*dt)
   }
   view(p,dt)
 }
 // Rebuild the moving camera from a film time. All spring, pilot and
 // obstruction state comes from the same controls used in manual play.
 function tour(p,at=0){
   board(2);bookLoop();update(0,p,idle);
   const duration=clamp(at,0,flightSeconds);
   const n=Math.floor(duration*120);
   for(let i=0;i<n&&live();i++)update(1/120,p,idle);
   if(duration>n/120&&live())update(duration-n/120,p,idle);
   return duration
 }
 function idle(){return 0}
 function snapshot(){
   const to=phase==='auto'?target.id:phase==='ascent'?next:phase==='land'||phase==='align'||phase==='orbit'?id:-1;
   const leg=phase==='orbit'?flightLabel(time):'';
   return {phase,id,mode,lens,ship:{...ship},limit,move,to,booked,leg,orbit:leg?time:null,
     distance:to>=0?Math.hypot(ship.x-pads[to].x,ship.z-pads[to].z):0}
 }
 return {key,board,update,render,snapshot,reset,tour,
   parked(p){return !live()&&inBerth(pads[id],p.x,p.z)},
   get parkedAt(){return live()?-1:id},
   get active(){return live()},get position(){return ship},
   message(){let s=status;status='';return s}}
}

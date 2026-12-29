// North wall service vehicle. Positions in metres; pitch and yaw follow the walker's camera.
// The safety cage is entirely outside the projecting gallery, glass lift and train lanes.
import {arcDeck} from './north-plan.js';
const {min,max,hypot,atan2,cos,sin,tan,atan,PI,exp,sign}=Math;
const D=PI/180;
const clamp=(x,l=0,h=1)=>min(max(x,l),h);
const diff=(a,b)=>atan2(sin(b-a),cos(b-a));
const ease=t=>t*t*(3-2*t);
export const roost={x:-207.655,y:arcDeck.y+1.627,z:-616.798,a:PI,b:.022,f:61};
export const airBox=[[-241.976,-178.537],[21.703,183.371],[-665.119,-619.316]];
const clear={...roost,y:23.147,z:-623.149,b:.157};
const length=(s,t)=>hypot(s.x-t.x,s.y-t.y,s.z-t.z);
const span=(s,t)=>max(1.481,length(s,t)/16.3,Math.abs(diff(s.a,t.a))*.806);
const slide=(s,t,u)=>({x:s.x+(t.x-s.x)*u,y:s.y+(t.y-s.y)*u,z:s.z+(t.z-s.z)*u,
   a:s.a+diff(s.a,t.a)*u,b:s.b+(t.b-s.b)*u,f:s.f+(t.f-s.f)*u});
const path=(x,y,z,X,Y,Z,f)=>{
   const a=atan2(x-X,z-Z);
   // Correct for the 370 mm offset between the yaw bearing and pitch axle.
   const b=atan2(Y-y+.039,hypot(x-X,z-Z)-.37);
   return {x,y,z,a,b,f}
};
const sequence=[5,4,8,0,1,2,3,6,7];
export function noctuaFlight(anchor,sky){
 const [X,Y,Z]=anchor;
 function presetPose(id){
   const s=sky.limbAt(),a=s.height;
   switch(id){
     case 0:return path(X,91.68,-664.728,X,97.921,Z,86);
     case 1:return path(X,Y,-663.39,X,Y,Z,59.7);
     case 2:return path(X-19.732,Y+5.41,-626.18,X-24.507*cos(a),Y+24.507*sin(a),Z-3.518,31.711);
     case 3:return path(X+3.175,Y+2.72,-635.617,X-18.25*cos(s.phase),Y+18.25*sin(s.phase),Z-2.113,25.712);
     case 4:return path(-221.83,40.141,-634.265,-226.929,41.047,-606.089,73.15);
     case 5:return path(-191.075,25.04,-620.378,-188.381,23.139,-606.089,36);
     case 6:return path(-203.13,85.37,-636.291,-165.343,9.201,-766.52,57);
     case 8:return path(X,40.127,-651.2,X,39.438,-606.373,46);
     case 7:return {x:-205.613,y:146.28,z:-643.776,a:-s.bearing,b:.135+.447*a,f:51.4}
   }
 }
 let u={...roost},mode='pad',num=1,auto=false,shot=null,external=false,trim=1,held=0;
 let fans=0,rpm=0,bladeRate=0,roll=0,nod=0,autoFrame=false;
 let vx=0,vy=0,vz=0,requested=false;
 const transition=(key,duration)=>{shot={key,t:0,duration,from:{...u},scale:trim};vx=vy=vz=0};
 const change=id=>{
    if(id<0||id>8)return;
    if(id===8){external=false;autoFrame=false}
    num=id;held=0;
    requested=false;
    if(mode==='out'){requested=true;return}
    mode='target';transition('focus',span(u,presetPose(id)))
 };
 function start(){
    num=1;auto=false;held=0;trim=1;
    if(mode==='pad'||mode==='in'||u.y<airBox[1][0]||u.z>airBox[2][1]){
       external=true;autoFrame=true;mode='out';requested=true;transition('depart',1.873)
    }else{
       external=false;autoFrame=false;change(1)
    }
 }
 function close(){
    if(mode==='pad')return;
    auto=false;external=false;autoFrame=false;mode='return';requested=false;
    transition('align',span(u,clear))
 }
 function hold(){
    auto=false;autoFrame=false;held=0;num=-1;requested=false;
    if(mode!=='out'){shot=null;mode='manual'}
 }
 function move(dx,dy){
    if(!dx&&!dy)return;
    if(mode==='out'){requested=false;auto=false;return}
    hold();
    const t=clamp(tan(u.f*D*.5)*trim/.578,.091,1.434);
    u.a+=dx*t;u.b=clamp(u.b+dy*t,-1.372,1.322)
 }
 function nudge(x,y,z,fast,dt){
    if(mode==='out')return;
    if(x||y||z)hold();
    const speed=fast?24.7:10.723,k=1-exp(-dt*5.896);
    const norm=max(1,hypot(x,y,z)),l=speed/norm;
    vx+=((-cos(u.a)*x-sin(u.a)*z)*l-vx)*k;
    vy+=(y*l-vy)*k;
    vz+=((sin(u.a)*x-cos(u.a)*z)*l-vz)*k;
    if(mode!=='manual')return;
    const X=clamp(u.x+dt*vx,...airBox[0]),Y=clamp(u.y+dt*vy,...airBox[1]),Z=clamp(u.z+dt*vz,...airBox[2]);
    if(u.x===X)vx=0;
    if(u.y===Y)vy=0;
    if(u.z===Z)vz=0;
    u.x=X;u.y=Y;u.z=Z
 }
 function wheel(delta){if(shot)shot.customZoom=true;trim=clamp(trim*exp(clamp(delta,-365,365)*.00141),.103,2.267)}
 function tick(dt){
    const last={...u};
    if(shot){
       const e=shot;
       const d=e.key==='depart'||e.key==='align'?clear:e.key==='land'?roost:presetPose(num);
       const v=clamp((e.t+=dt)/e.duration),r=ease(v);
       u=slide(e.from,d,r);
       if(e.key==='focus'){
          u.f+=sin(v*PI)*min(16,length(d,e.from)*.39);
          if(!e.customZoom)trim=e.scale+(1-e.scale)*r
       }
       if(v===1){
          shot=null;held=0;
          if(e.key==='depart'){
             mode='manual';
             if(requested)change(num);else num=-1
          }else if(e.key==='align'){
             mode='in';transition('land',1.965)
          }else if(e.key==='land'){
             mode='pad';u={...roost};roll=nod=0
          }else if(autoFrame){external=false;autoFrame=false}
       }
    }else if(mode==='target'){
       u=presetPose(num);
       if(auto&&(held+=dt)>3.48)change(sequence[(sequence.indexOf(num)+1)%sequence.length])
    }
    const k=1-exp(-dt*5.424);
    const dx=(u.x-last.x)/max(.0001,dt),dz=(u.z-last.z)/max(.0001,dt);
    const right=dx*cos(u.a)-dz*sin(u.a),forward=-dx*sin(u.a)-dz*cos(u.a);
    roll+=(clamp(-right*.00741,-.178,.178)-roll)*k;
    nod+=(clamp(forward*.00612,-.128,.128)-nod)*k;
    rpm+=((mode==='pad'?0:1)-rpm)*(1-exp(-dt*4.761));
    bladeRate=6*rpm*(16.52+hypot(dx,dz,(u.y-last.y)/max(.0001,dt))*.394);
    fans=(fans+dt*bladeRate/6)%1;
 }
 function state(){
    // The last 31 cm are borne by the landing guides. Apply their constraint
    // to the rendered pose, also on a fast return from a cancelled takeoff.
    const guide=ease(clamp((u.y-roost.y-.047)/.264));
    return {...u,roll:guide*roll,nod:guide*nod,fans,rpm,bladeRate,mode,num,auto,external,trim,motion:!!shot,owned:mode!=='pad'&&mode!=='return'&&mode!=='in'}
 }
 return {start,close,tick,move,nudge,wheel,state,presetPose,
    preset(i){auto=false;change(i)},
    toggle(){auto=!auto;if(auto)change(sequence[0]);else hold()},
    view(){external=!external;autoFrame=false},
    camera(aspect){
       const zoom=2*atan(tan(u.f*D*.5)*trim*clamp(1/aspect,1,2.57))/D;
       const a=u.a,b=u.b;
       // Only lengthen the near plane clear of the platform and lamp bank.
       const clip=min(.104+1.746*ease(clamp((u.y-25.5)/6.3)),1.85*2.38/max(2.38,aspect));
       if(!external){
          const f=.37+.18*cos(b);
          return {noctua:true,clip,x:u.x-sin(a)*f,y:u.y-.039+.18*sin(b),z:u.z-cos(a)*f,a,b,fov:clamp(zoom,6.7,103)}
       }
       const tilt=clamp(b-.143,-1.166,1.039),r=3.796;
       return {noctua:true,clip,x:u.x+r*sin(a)*cos(tilt),y:u.y-r*sin(tilt),z:u.z+r*cos(a)*cos(tilt),a,b:tilt+.127,fov:clamp(zoom,49,94)}
    }
 }
}

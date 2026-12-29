// Distances are integrated on the two offset rails of a capsule. The inner
// pedestrian travels a shorter path on turns and takes fewer steps. There are
// no warps at either end, even if the sky clock is paused or wound backwards.
import {X,Z,N,S} from './floor.js';
import {ground} from './plan.js';
const {hypot,abs,min,max,PI,cos,sin,floor,atan2}=Math;
const clamp=x=>max(0,min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
const wrap=(t,d)=>t-floor(t/d)*d;
const easeStop=x=>x*x*x*(1-x*.5);
function stride(t,period,pause,ramp,l){
 const dt=t-pause,T=period-pause,rate=l/(T-ramp);
 if(dt<0)return [0,0];
 if(dt<ramp)return [rate*ramp*easeStop(dt/ramp),rate*smooth(dt/ramp)];
 if(T-dt<ramp)return [l-rate*ramp*easeStop(max(0,(T-dt)/ramp)),rate*smooth((T-dt)/ramp)];
 return [(dt-ramp*.5)*rate,rate]
}
export function stadium(r,a){
 const line=2*a,turn=PI*r,half=turn+line,len=2*half;
 function route(distance,offset=0){
    const laps=floor(distance/len),v=distance-laps*len,q=v>=half?-1:1;
    const f=v-(q<0?half:0),bend=f>line,angle=bend?(f-line)/r:0,sinA=sin(angle),cosA=cos(angle);
    const yaw=-(q<0?PI:0)-angle;
    const radius=r+offset;
    const x=X+q*radius*cosA,z=Z+q*(bend?a+radius*sinA:f-a);
    const steps=distance+offset*(laps*2*PI-yaw);
    return {x,z,yaw,distance:steps,ratio:bend?radius/r:1}
 }
 return {r,a,route,len,line,half}
}
export const circuit=stadium(2.794,14.13);
export const reading=stadium(1.166,13.326);
const {a,len,half,route}=circuit;
const visits=[a+7.64,half+a-7.64,half+a+7.64,len+a-7.64,len+a+7.64];
function wardrobe(t,person){
 const k=person==='child'?1:-1;
 const offset=.433*k,age=t+3.117,index=floor(wrap(age,128)/32),step=wrap(age,32);
 const span=visits[index+1]-visits[index],pause=index%2===0?12.571:14.722;
 const [u,speed]=stride(step,32,pause,1.226,span);
 const s=visits[index]+len*floor(age/128)+u,period=32;
 const p=route(s,offset);
 const begin=route(visits[0],offset);
 const gaze=1-smooth((step-pause+1.03)/1.882)+smooth((step-29.781)/2.219);
 // Look along the same display, then turn back to one another.
 const watch=(1-smooth((step-pause+.824)/1.172))+smooth((step-30.547)/1.453);
 const exchange=smooth((step-6.886)/.862)*(1-smooth((step-8.681)/.75));
 const look=(person==='elder'?.761:.578)*gaze-exchange*(person==='child'?1.5:-.218)+.056*sin(age*.621);
 const heading=p.yaw+gaze*(person==='child'?1.107:.698)-exchange*(person==='child'?.989:-.195);
 return {person,x:p.x,y:ground+.015,z:p.z,yaw:heading,t:age,
    motion:{distance:p.distance-begin.distance,speed:speed*p.ratio,watch,look:max(-1,min(1,look))},index}
}
const study0=reading.half+reading.a-7.64;
function skimming(t){
 const age=t+18.484,period=80,phase=wrap(age,period),lap=floor(age/period);
 const [u,rate]=stride(phase,period,14.712,1.31,reading.len);
 const p=reading.route(study0-lap*reading.len-u),watch=(1-smooth((phase-12.625)/2.1))+smooth((phase-78.6)/1.4);
 return {person:'reader',x:p.x,y:ground+.015,z:p.z,yaw:p.yaw+PI-.468*watch,t:age,
   motion:{distance:lap*reading.len+u,speed:rate,look:-.164*watch+.134*sin(age*.756),watch}}
}
export const insideNames=['elder','child','reader'];
export const galleryGait=(t,person)=>person==='reader'?skimming(t):wardrobe(t,person);
export const galleryFrame=t=>insideNames.map(person=>galleryGait(t,person));

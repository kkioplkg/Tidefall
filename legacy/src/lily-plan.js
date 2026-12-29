// The cupped blades share a horizontal trunnion. Each nozzle is on the
// underside so a fold never passes through the last water it released.
import {canopy} from './rain-plan.js';
const {min,max,cos,sin,PI,sqrt}=Math;
export const lily={...canopy,n:8,pivot:.944,h:2.084,head:2.433,mouth:.136,bath:.427,g:9.81,twist:PI/8,travel:2.02,pitch:.083};
const {n,pivot,h,head,mouth,bath,travel,twist,pitch}=lily;
export const angleOf=i=>2*PI*i/n+twist;
export const duration=travel+pitch*6;
const ease=t=>(t=min(1,max(0,t)),t*t*t*(10+t*(6*t-15)));
export function lilyPose(t,closed,i=3){
   const wave=i<0?0:Math.abs((i+2)%n-4)*pitch;
   const u=ease((t-wave)/travel),q=closed?1-u:u;
   return {open:q,tilt:-1.104+.931*q}
}
export function lip(tilt){
   const a=cos(tilt),b=sin(tilt);
   return {r:pivot+head*a+mouth*b,y:h-head*b+mouth*a}
}
// The pump is dry before the leaves move. When the latch opens, water
// reaches the lip first, then the foot of each jet, then the rings spread.
export const impact=lip(-.173);
const dropSpeed=.674,drift=.464;
export const fall=(sqrt(dropSpeed*dropSpeed+2*lily.g*(impact.y-bath))-dropSpeed)/lily.g;
export const landing=impact.r+drift*fall;
export const flow=(age,closed,f=0)=>{
   const t=age-f*fall;
   return closed?1-ease(t/.191):ease((t-2.35)/.261)
};
export const jet=f=>{
   const t=f*fall;
   return [impact.r+t*drift,impact.y-t*dropSpeed-.5*lily.g*t*t]
};

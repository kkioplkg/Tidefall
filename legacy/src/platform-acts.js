// A dispatch sign and a receipt answer different questions. The rail clock
// continues on the empty return leg. A completed first trip frees the north
// board at the instant Meridian acknowledges the first six places.
import {crew,produce,other,unload,half,seconds} from './line-twelve.js';
import {platformX,platformTop,terminals} from './north-plan.js';
const {sin,cos,PI,min,max}=Math;
const unit=t=>max(0,min(1,t));
const ramp=(t,a,b)=>{const u=unit((t-a)/(b-a));return u*u*(3-2*u)};
function beat(t,a,b,c,d){return ramp(t,a,b)-ramp(t,c,d)}
export function stopBoard(s,n){
   if(!s.first)return 0;
   if(s.arrivals===2)return 3;
   const load=n?(s.arrivals===1?other(s.first):s.first):s.arrivals?s.first:'';
   return load===crew?1:load===produce?2:0
}
// Local offsets on the platform; x positive towards the outer railing,
// z positive towards the player alighting at the public approach.
export function post(n){
   const z=terminals[n];
   return {n,x:platformX+1.543,y:platformTop,z:z-.552,deskX:platformX+1.624,deskZ:z+.139}
}
export function platformCue(s,n){
   const board=stopBoard(s,n);
   const age=s.time;
   const leg=age>=seconds?1:0;
   const t=age-leg*seconds-(n?0:half);
   const value=s.first&&(leg===0||t<0?s.first:other(s.first));
   const queued=!!s.first&&age<2*seconds;
   const turn=queued?beat(t,n?2.01:-2.89,n?3.47:-.74,n?10.119:4.417,n?12.15:6.311):0;
   const at=n?t:t-(unload-half-1.125);
   const down=queued?beat(at,.875,1.125,1.321,1.685):0;
   const arm=queued?beat(at,.063,.842,1.74,2.562):0;
   const eye=queued?beat(at,-.15,.437,1.581,2.172):0;
   const pressed=queued&&at>=.94&&at<1.434;
   // The yard clock cannot change the order in which goods arrive.
   const rank=s.first===crew?1:2;
   const first=s.first?rank:0,second=first?3-rank:0;
   const between=age-unload;
   const initial=ramp(age,.104,.929)*first;
   const next=initial+(second-first)*ramp(between,0,.576);
   const index=s.first?next+(3-second)*ramp(between-seconds,0,.606):0;
   const since=s.arrivals?between-(s.arrivals-1)*seconds:-1;
   const bell=s.arrivals===1?.383:-.634;
   const hit=since<0?0:bell*(beat(since,0,.086,.086,.204)-.38*beat(since,.138,.218,.218,.317)+.129*beat(since,.303,.39,.39,.546));
   const left=s.first?ramp(between,.022,.734):0;
   const right=s.first?ramp(between-seconds,.022,.734):0;
   return {board,n,time:age,leg,t,value,turn,arm,eye,down,pressed,index,hit,left,right}
}
export function onDuty(p,d,s,time){
   const {n}=d;
   const q=platformCue(s,n);
   const t=time+(n?33.15:4.33),f=1-q.arm;
   p.act='idle';
   p.yaw=-.179-.802*q.turn+.035*cos(t*.57)*f;
   p.lookYaw=(-.263+.29*sin(.72*t))*f-.811*q.turn+.21*q.eye;
   p.lookPitch=.062+.104*sin(t*.629)*f+.47*q.eye-.118*q.turn;
   p.speed=0;p.stride=0;
   p.duty=Object.assign(p.duty||{},d,q,{angle:p.yaw})
}

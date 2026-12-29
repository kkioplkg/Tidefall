import {carAt,rail,deck,lap,moonAt} from './crosstown.js';
const mix=(a,b,f)=>a+(b-a)*f;
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>(x=clamp(x),x*x*(3-2*x));
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x));

// Two real sightlines from the standing area of JANUS. A northbound look
// traverses the empty vestibule, not the seats. The car and both stops keep
// time even when this trip was entered halfway through a screening.
export function cabin(ride,eye,offset){
 const remaining=ride.length-offset,first=ride.pose(offset/ride.length);
 const origin=lap+3.48-remaining,dir=ride.end< -150?-1:1;
 const pos=t=>carAt(t+(dir<0?lap:0)).x;
 const side=eye.x-pos(origin);
 // The shot over the tree was taken in the first fixed bay. Do not drift
 // through its mullion when returning the controls to the player.
 const garden=offset>0&&side>1.35&&side<1.95&&eye.z>rail+.3;
 let north=false,step=0,now=origin,zoom=0;
 function pose(u){
   const s=remaining*u,k=origin+s,dt=Math.max(0,k-now);
   now=k;
   const q=ride.pose((offset+s)/ride.length);
   const brake=1-ease((k-lap+2.12)/2.77);
   if(offset){
     const blend=1-ease(s/1.36);
     if(garden){
       q.x=mix(q.x,pos(k)+side,brake);
       q.z=mix(q.z,eye.z,brake);
       q.a=mix(q.a,-Math.PI-.034,brake);
       q.b=mix(q.b,mix(-.208,eye.b,blend),brake);
       q.y+=(eye.y-first.y)*blend
     }else{
       for(const name of ['x','y','z','b'])q[name]+=blend*(eye[name]-first[name]);
     }
     q.a+=blend*angle(eye.a-(garden?-Math.PI-.034:first.a));
     q.fov=mix(57,eye.fov,blend);
   }
   // Finish the last turn before the doors part; a quick second X simply
   // reverses the turn. Keep both derivatives small near the look stops.
   // Bound a late reversal and the arrival pan by the same rate.
   const available=Math.min(clamp((k-4.68)/2.25),clamp((lap+.63-k)/2.47));
   step=Math.min(available,clamp(step+(north?1:-1)*dt/2.16));
   const weight=ease(step);
   if(weight>0){
     // The moving planet crosses either the high or low half of the dial.
     // Ease towards its physical position without locking the passenger's head.
     const x=pos(k),moon=moonAt(ride.when+offset+s),d=x-moon.x;
     const yaw=1.034*Math.tanh(d/7.34);
     const tilt=.119+(.139+(moon.y-14.33)*.106)/(1+.019*d*d);
     q.x=mix(q.x,x+.48*Math.sin(yaw),weight);
     q.z=mix(q.z,rail-.971,weight);
     q.y=mix(q.y,deck+1.571,weight);
     q.a=mix(q.a,yaw,weight);q.b=mix(q.b,tilt,weight)
   }
   const field=q.fov??eye.fov??57;
   q.fov=Math.max(28,Math.min(82,mix(field,Math.max(74,field),weight)+zoom));
   return q
 }
 return {pose,remaining,
   get angle(){return north?'日蚀仪':'金柳池'},
   get available(){return now<lap-2.22},
   get stage(){return now<0?'候车':now<4.65?'登车':now<lap-1.92?'行驶中':'到站'},
   switch(){if(now>=lap-2.22)return false;north=!north;return true},
   zoom(delta){zoom+=delta}
 }
}

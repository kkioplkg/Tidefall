// Decommissioned three-way transfer plate behind North Seam. Local
// north is -Z. A positive deck yaw and a positive signal angle both
// point at the western Atlas dome when seen from the station.
import {railwayAxis} from './north-plan.js';
const {sin,cos,PI,hypot,max,min}=Math;
export const turnX=railwayAxis,turnZ=-897.271,radius=4.876,gauge=.791;
// Ride over the shallow steel rim without stepping through the moving
// boards. Keep this smooth and independent of the orientation of the rails.
export function yardRise(x,z){
 if(z>turnZ+6||z<turnZ-6||x>turnX+6||x<turnX-6)return 0;
 const t=min(1,max(0,(5.96-hypot(x-turnX,z-turnZ))/1.156));
 return .108*t*t*(3-2*t)
}
export const setting=[turnX,-906],crank=[turnX+1.994,-905.128];
export const signal=[turnX,9.023,-914.184];
export const reaches=[
  {id:'north',name:'旧总站',yaw:0,ink:0xb6caff,span:18.536,front:17.741},
  {id:'atlas',name:'星图书屋',yaw:PI/6,ink:0xffbe62,span:17.184,front:14.971},
  {id:'flick',name:'放映间',yaw:-PI/6,ink:0xff8569,span:17.184,front:14.971}
];
export function point(i,d,l=0){
 const a=reaches[i].yaw;
 return [turnX-d*sin(a)+l*cos(a),turnZ-d*cos(a)-l*sin(a)]
}
export const fan=reaches.map(({front,span},i)=>[point(i,-front),point(i,span)]);
export const arms=fan.flatMap(([south,north],i)=>[
 [point(i,radius+.452),north],[point(i,-radius-.452),south]
]);
export const yoke=[[-107.632,-914.942],[-89.368,-914.942]];
export function siding(lots){
 return [75,76].map((k,j)=>{
    const b=lots[k],s=j?1:-1,x=s===1?b.l:b.r;
    const [a,c]=s===1?[b.footprint[0][1],b.footprint[6][1]]:
       [b.footprint[2][1],b.footprint[3][1]];
    const face=s===1?b.footprint[7][1]:a;
    const width=Math.min(4.28,Math.abs(turnX-x)-7.968);
    const X=x-s*width;
    const lo=Math.max(-910.919,face+.317),hi=Math.min(-888.148,c-.432);
    return {k,s,x,X,width,lo,hi,side:[[x,lo],[X,lo],[X,hi],[x,hi]]}
 })
}
export function yardPlan(lots){
 return {hub:[turnX,turnZ],radius,crank,arms,signal,yoke,canopies:siding(lots)}
}
export function yardClock(){
 let prev=0,target=0,last=-1e6,count=0;
 const peek=t=>{
    // A jump back to a photo spot can seek the sky clock backwards.
    // Keep the selected track, without replaying or locking the mechanism.
    if(t<last)last=-1e6;
    const age=t-last,dt=target===0||prev===0?1.48:1.946;
    const u=min(1,max(0,age/dt)),k=u*u*u*(10-15*u+6*u*u);
    const angle=reaches[prev].yaw*(1-k)+reaches[target].yaw*k;
    return {prev,target,angle,age,period:dt,moving:u<1,next:(target+1)%3,count}
 };
 function pull(t){
   const q=peek(t);
   if(q.moving)return ['道岔还在转动　·　等扇臂落座'];
   prev=target;target=q.next;last=t;count++;
   return [[
     '中线　·　那年的末班车从这里开往金塔。如今向南出街，在大钟下乘 12 号线。',
     '西岔　·　测绘纸从这儿卸车。去西廊看 ATLAS 星图书屋的星盘。',
     '东岔　·　放映员把片盒挂在末节车厢。看东廊 FLICK 的双卷盘。'
   ][target],target]
 }
 return {peek,pull}
}

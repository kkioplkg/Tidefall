// The glass lift on the island goes from ground to the walking ring.
// Approach via the low valley along Line 12 and tangent to the lake.
// A craft always follows the same channel in the other direction.
import {pads} from './docks.js';
const {hypot,min,max,abs}=Math;
const crossing=[[-95,-456],[-110.1,-606],[-162,-743],[-267,-776]];
const nursery=[[-28,-491],[9,-675],[10,-768]];
const link=[[-198,-805],[-121,-797],[-80,-813]];
const distance=(p,q)=>hypot(p.x-q.x,p.z-q.z);
const blend=(a,b,q)=>({x:a.x+(b.x-a.x)*q,z:a.z+(b.z-a.z)*q});
export function lakeLane(from,to){
 const start=from.z<to.z?to:from,end=start===from?to:from;
 let guide;
 if(start.z< -695){
   if(end.z< -835&&start.x< -242)guide=link;
   else return []
 }else if(end.z< -695){
   if(end.x< -241){
     guide=start.x< -292&&start.z< -432?[[-308,-643],[-278,-760]]:crossing
   }else if(end.x>0)guide=nursery
 }
 if(!guide)return [];
 const points=guide.filter(([x,z])=>guide===link?x>start.x+26&&x<end.x-24:z<start.z-22&&z>end.z+12).map(([x,z])=>({x,z}));
 return start===from?points:points.reverse()
}
export function smoothLane(way){
 const chords=[way[0]];
 // Fillets cover up to 45% of either straight, never entering the
 // centreline of the south gate or cutting the last few metres short.
 for(let i=1;i<way.length-1;i++){
   const a=way[i-1],q=way[i],b=way[i+1],n=distance(a,q),m=distance(q,b);
   const r=min(n*.451,m*.451,87);
   if(r<.71||q.z>0){chords.push(q);continue}
   const left=blend(q,a,r/n),right=blend(q,b,r/m);
   for(let j=0;j<=48;j++){
      const t=j/48;
      chords.push(blend(blend(left,q,t),blend(q,right,t),t))
   }
 }
 chords.push(way.at(-1));
 // Re-sample by arc length. Otherwise 48 very short controls can make a
 // swept turn feel as though the pilot just applied the brakes.
 const spans=[0];for(let i=1;i<chords.length;i++)spans.push(spans.at(-1)+distance(chords[i-1],chords[i]));
 const length=spans.at(-1),steps=max(1,Math.ceil(length)),path=[];
 let span=1;
 for(let i=0;i<=steps;i++){
    const d=i*length/steps;
    while(span<spans.length-1&&spans[span]<d)span++;
    path.push(blend(chords[span-1],chords[span],(d-spans[span-1])/max(1e-10,spans[span]-spans[span-1])))
 }
 return path
}
// The route map uses this same set of controls as automatic flight.
export function corridor(a,b){
 const from=pads[a],to=pads[b],via=[];
 if(a===0||b===0)via.push({x:0,z:-8.5});
 const middle=lakeLane(from,to);
 return smoothLane([from,...(a===0?via:[]),...middle,...(b===0?via:[]),to])
}

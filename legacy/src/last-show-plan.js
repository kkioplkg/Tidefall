// Film leader over the walk between the archive window and the old east platform.
import {siding} from './turnout-plan.js';
const {abs,max,min,round,hypot,PI,cos}=Math;
export const leaderDepth=2.086;
export const leaderRate=2.63;
export function leaderPlan(lots){
 const b=lots[76],{hi}=siding(lots)[1];
 const [u,v,w]=b.footprint.slice(4,7);
 const centre=(u[0]+v[0])/2;
 const c=Math.SQRT2-1;
 const start=centre+min(5.426,(u[0]-v[0])*.5-.293);
 const end=max(hi+.067,w[1]-6.88);
 // Offsetting the three faces of the plinth by the same amount gives
 // exact diagonal mitres. The end rests under the old theatre canopy.
 const line=d=>[[start,v[1]+d],[v[0]-c*d,v[1]+d],[w[0]-d,w[1]+c*d],[w[0]-d,end]];
 const segments=[];
 const points=line(leaderDepth);
 let length=0;
 for(let i=0;i<3;i++){
    const [x,z]=points[i],[a,k]=points[i+1],dx=a-x,dz=k-z,L=hypot(dx,dz);
    const cells=max(1,round(L/1.576));
    const across=(s,d)=>{
       const a=i===0?0:c*d,b=i===2?0:c*d;
       return a+s*(L-a-b)/L
    };
    segments.push({x,z,L,offset:length,cells,across,yaw:-PI*i*.25});
    length+=L
 }
 return {centre,start,end,line,segments,length}
}
// An occasional travelling highlight crosses both rows of apertures.
// Fade to the continuous base illumination at the head and tail.
export function highlight(t,s,len){
 const loop=len+12.6;
 const x=((t*leaderRate%loop)+loop)%loop-5.4-s;
 return abs(x)>3.063?0:.5+.5*cos(x*PI/3.063)
}

// Return a metre height above the pavement, including the fins,
// underside struts, thickness of the sign and clearance for the camera.
export function flickCeiling(lots){
 const p=leaderPlan(lots);
 const strip=p.segments.map(({x,z,L,yaw})=>{
    const c=cos(yaw),s=Math.sin(yaw);
    return {x,z,L,c,s}
 });
 return (x,z)=>{
    if(x>p.start+.547||x<lots[76].l-leaderDepth-.698||z>lots[76].b+leaderDepth+.891||z<p.end-.52)return Infinity;
    let low=Infinity;
    for(const f of strip){
      const dx=x-f.x,dz=z-f.z;
      const along=-dx*f.c+dz*f.s,d=dx*f.s+dz*f.c+leaderDepth;
      if(along<-.479||along>f.L+.479||d<-.347||d>leaderDepth+.887)continue;
      low=min(low,d<1.021?3.149:3.334)
    }
    return low
 }
}

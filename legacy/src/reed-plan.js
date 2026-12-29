// The inlet between the two reed beds is deliberately unplanted. A walker
// can see the low amber islet from the bend, even as the wind changes.
import {shore} from './waterfront-plan.js';
const {PI,sin,cos,abs,min,hypot,ceil}=Math;
export const reeds=[
 // opening and closing station, centre offset at the tips,
 // drift towards the water, half width, crest, hue
 [4.742,10.873,.142,-.226,-2.071,2.369,1.443,0],
 [12.771,18.563,-.278,.322,-1.871,2.399,1.168,1],
 [6.144,10.019,1.118,2.872,.626,1.281,.724,1],
 [13.71,17.136,2.973,1.023,.578,1.361,.786,0]
];
export const width=(bed,t)=>{
 const [a,b,start,end,sag,w,H,tone]=bed;
 const wave=sin(t*PI);
 const base=wave**.74*(1+.092*cos(13*t)+.056*sin(t*9+tone));
 const mid=start+(end-start)*t+sag*wave+.348*sin(2*PI*t+tone)*wave;
 const r=base*w;
 return {i:a+(b-a)*t,p:mid,w:r,crest:H*base,tone}
};
export const stalk=(bed,t,v)=>{
 const L=width(bed,t),u=L.p+v*L.w;
 const [x,z]=shore(L.i,u);
 return {...L,u,x,z}
};
// Sweep short radius samples along each wet bank. They include the
// seed heads in full wind and the ends of both pointed shelves.
const shelves=reeds.slice(0,2).map(b=>{
 const n=ceil((b[1]-b[0])*5.466);
 return Array.from({length:n+1},(_,j)=>{
    const p=stalk(b,j/n,0);
    return [p.x,p.z,p.w+.398]
 })
});
export function reedDepth(x,z,depth=Infinity){
 if(x< -153||x> -112||z< -751||z> -680)return depth;
 for(const bed of shelves){
   for(const [u,v,r] of bed){
      if(abs(z-v)>depth+r)continue;
      const a=x-u,b=z-v;
      if(a*a+b*b<(r+depth)**2)depth=min(depth,hypot(a,b)-r)
   }
 }
 return depth
}

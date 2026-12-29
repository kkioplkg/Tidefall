// The rail, its six lamps and the low side of TURN 12 share one headroom
// profile. Keep it in metres above the quay. The generous margins protect
// the near plane, not the walking capsule, so neither path is narrowed.
import {lineX,datum,terminals,platformX,platformHalf} from './north-plan.js';
export const tableX=-98.882,tableZ=-750.821;
export const lamps=Array.from({length:6},(_,i)=>-691-22*i);
const {abs,min,max,round}=Math;
const mid=(terminals[0]+terminals[1])/2;
// Vertical clearance grows smoothly outside each physical outline. Use
// Chebyshev distance for a slight overestimate of the roof at its corners.
export function railLimit(x,z){
   const X=x-lineX,Z=z-mid;
   if(X< -5.6||X>6.7||abs(Z)>113)return Infinity;
   // The two platform ramps are on the other side of a supporting wall.
   if(x>=platformX-platformHalf-.21&&min(abs(z-terminals[0]),abs(z-terminals[1]))<32)return Infinity;
   const d=max(0,abs(X)-2.252,abs(Z)-110.01);
   let height=2.345+d*(.722+.672*d);
   if(abs(Z)<76){
      const i=round((Z-11)/22),u=abs(Z-11-22*i);
      // The underside of each triangular haunch and the wind break.
      const edge=max(0,u-.665,abs(X)-2.183);
      height=min(height,1.988+.943*edge);
   }
   const ix=round((-691-z)/22);
   if(ix>=0&&ix<lamps.length){
      const p=max(0,abs(x-lineX-2.06)-.48,abs(z-lamps[ix])-1.592);
      height=min(height,1.95+.915*p);
   }
   const t=max(0,abs(x-tableX+.639)-2.722,abs(z-tableZ)-3.048);
   // Signs on both sides, plus the pendant lamps. The two braces are
   // recessed against the posts, clear of a standing visitor.
   height=min(height,1.919+t*(.553+.448*t));
   return datum+height
}
export function railJump(x,z){
   return max(0,railLimit(x,z)-datum-1.802)
}

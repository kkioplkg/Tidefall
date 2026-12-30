// Sample the same five stone vaults for both the mesh and the camera.
// An arch ends before its cutwater. No clear route through a pier.
import {link as f} from './layout.js';
const {min,max,round}=Math;
export const cutwaters=[0,.177,.387,.613,.823,1].map(v=>f.len*v);
export const vaults=cutwaters.slice(1).map((b,j)=>{
 const a=cutwaters[j];
 const A=f.level(a),B=f.level(b),top=f.level((a+b)*.5);
 const lo=a+1.833,hi=b-1.833,span=hi-lo;
 const y0=min(1.12,(A-1.656)*.68),y1=min(1.12,(B-1.656)*.68);
 const xAt=t=>lo+span*t;
 const at=t=>{
    const arc=1.-(2*t-1)**2;
    return min(f.level(xAt(t))-1.461,y0+(y1-y0)*t+Math.pow(arc,.682)*(top-2.302-(y0+y1)*.5))
 };
 return {lo,hi,span,xAt,at,N:round(span/1.219)}
});
export function vaultClearance(s){
 for(const {lo,hi,span,N,at} of vaults){
    if(s<lo+.8||s>hi-.8)continue;
    // Evaluate the line segment between vertices, not the idealised curve
    // above it. Leave room for the camera and the iron trim at both ends.
    const height=x=>{
       const t=(x-lo)*N/span,k=Math.floor(t);
       return at(k/N)*(k+1-t)+at((k+1)/N)*(t-k)
    };
    return max(0,min(height(s-.56),height(s+.56))-.405)
 }
 return 0
}

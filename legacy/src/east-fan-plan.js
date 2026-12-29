// The station lane reaches the lake through a seam in the grass. One pin
// on the paving is the hinge of twelve planks. All pieces lie on grade.
import {shore} from './waterfront-plan.js';
const {sin,cos,PI,hypot}=Math;
export const hinge=shore(1.72,8.08);
export const lace=([x,z],r,a)=>[x+r*cos(a),z+r*sin(a)];
const angle=t=>PI*(t-.5);
export function fold(t,u=1){
 const a=angle(t),r=1.09+(3.526+.845*cos(a)-.463*sin(a)+.312*cos(4*a+.31))*u;
 return lace(hinge,r,a)
}
export const blades=Array.from({length:25},(_,i)=>fold(i/24));
export function toTable(t,s=0){
 const q=1-t,ax=hinge[0],az=hinge[1],bx=ax+4.967,bz=az-1.837,cx=-106.125,cz=-750.821;
 const point=(a,b,c,d)=>a*q*q*q+3*b*q*q*t+3*c*t*t*q+d*t*t*t;
 const delta=(a,b,c,d)=>(b-a)*q*q+2*(c-b)*t*q+(d-c)*t*t;
 const dx=delta(ax,bx,cx,-102.151),dz=delta(az,bz,cz,cz),m=s/hypot(dx,dz);
 return [point(ax,bx,cx,-102.151)-dz*m,point(az,bz,cz,cz)+dx*m]
}
export const tableWalk=Array.from({length:25},(_,i)=>toTable(i/24));
export const promenadePoint=(t,s=0)=>shore(1.72+t,8.08+s);
export function atFan(x,z){
 return x>=-116.6&&x<=-101.65&&z>=-752.721&&z<=-736.8
}

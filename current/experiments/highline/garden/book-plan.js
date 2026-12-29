// Measurements in the bookseller's local coordinates. u points left down the
// street (north), v points to the shopfront. Coordinates at the stone sill.
import {frame} from '../detail.js';
import {ground,greenhouse} from './plan.js';
const {abs,sin,cos,PI}=Math;
export const B=frame(greenhouse.x-5.207,-488.43,PI*.5);
export const depth=11.494,width=3.206,half=1.087;
export const alcoves=[-2.046,-4.078,-6.11,-8.142,-10.174];
export const display=[0,-3.729,1.537,2.107,0];
export const globeTable=[1.936,-9.608,1.148,1.436,.026];
export const chaise=[-1.667,-9.155,1.927,.803,.894];
export const coffee=[-.307,-9.198,.626,.626,0];
export const lamp=[-2.122,-10.517,.429,.429,0];
export const reader=()=>{
 const [u,v,w,d,a]=chaise;
 const [x,z]=B.at(u+sin(a)*.031,v+cos(a)*.031);
 return {site:'sonnet',place:'书店内室',label:'坐下　·　书店内室',x,z,y:ground+1.263,
    floor:ground+.024,chair:.464,high:true,yaw:B.a+a,a:B.a+PI+.58,b:-.034,fov:73,
    eyeCap:2.071,viewHill:true,span:.721,reach:1.672}
};
export const withinBook=(x,z,pad=0)=>x>B.x-depth-pad&&x<=B.x+pad&&abs(z-B.z)<width+pad;
export const inBook=(x,z)=>withinBook(x,z,.001);
export const active=(x,z)=>withinBook(x,z,.112)&&x<B.x-1.436;
export function bookBounds({box}){
 const put=(label,[u,v,w,d,a=0],pad=.31)=>box(label,...B.at(u,v),w,d,a+B.a,pad);
 for(let i of [-1,1]){
    put('shop window',[i*(half+width)*.5,-.283,width-half,.92]);
    put('casework',[i*(width-.195),-depth*.5,.444,depth]);
    put('porch',[i*(half+.076),-.268,.182,1.106]);
 }
 put('back wall',[0,-depth,width*2,.276]);
 for(let [k,q]of [['reading table',display],['atlas',globeTable],['chaise',chaise],['coffee',coffee],['lamp',lamp]])put(k,q)
}
export function bookCeiling(x,z){
 if(!withinBook(x,z,.51))return Infinity;
 return x<B.x-.538?ground+3.126:ground+2.448
}

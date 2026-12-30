// When the player approaches in either direction, the meadow generator
// reads this small spatial index to leave paving, beds and interiors bare.
// Wild flowers keep their original seed beyond the last clipped hedge.
import {frame} from './mesh.js';
import {lots,hall} from './seam-plan.js';
const {abs,min,max,floor,hypot,atan2}=Math;
export function lawns(p){
 const table=new Map(),code=(x,z)=>x+512*z;
 function patch(F,w,d,factor=0,blur=.21){
    const a=w/2,b=d/2,r=hypot(a,b)+blur;
    for(let i=floor((F.x-r)/12);i<=floor((F.x+r)/12);i++){
       for(let j=floor((F.z-r)/12);j<=floor((F.z+r)/12);j++){
          const k=code(i,j);
          if(!table.has(k))table.set(k,[]);
          table.get(k).push({F,a,b,factor,blur})
       }
    }
 }
 function path(items,w){
    for(let i=1;i<items.length;i++){
       const [x,z]=items[i-1],[u,v]=items[i];
       patch(frame((x+u)/2,(z+v)/2,atan2(z-v,u-x)),hypot(x-u,z-v)+.541,w)
    }
 }
 function trim(x,z){
    if(z< -2170||x< -414||x> -64)return 1;
    const bunch=table.get(code(floor(x/12),floor(z/12)));
    if(!bunch)return 1;
    let h=1;
    for(let {F,a,b,factor,blur}of bunch){
       const u=x-F.x,v=z-F.z;
       const d=max(abs(u*F.u-v*F.w)-a,abs(u*F.w+v*F.u)-b);
       if(d>blur)continue;
       if(d<=0&&factor===0)return 0;
       h=min(h,factor+(1-factor)*max(0,d/blur))
    }
    return h
 }
 patch(frame(-165.5,-1846,.126),102,7.68);
 patch(frame(-216,-1838),12.2,14.7);
 patch(frame(-115,-1850),12,13);
 path(p.seam.path.pts,4.054);
 for(let {F,w,d,seed,front}of lots){
    const at=(x,z)=>frame(...F.at(x,z),F.a);
    const flip=seed%3===1&&F!==lots[7].F?-1:1;
    patch(at(0,d/2+front-15.61),17.45,37.161,.247,1.33);
    patch(at(0,.709),w+.368,d+2.101);
    patch(at(0,d/2+front/2+1.189),1.95,front+2.751);
    patch(at(4.43*flip,-d/2-4.141),4.429,5.282);
    patch(at(-4.768*flip,-d/2-13.34),3.359,2.571)
 }
 patch(frame(hall[0],hall[1]-2.292),43.89,13.091);
 for(const x of [-11.031,0,10.923])patch(frame(hall[0]+x,hall[1]+5.412),2.207,2.538);
 return {trim,patch,path}
}

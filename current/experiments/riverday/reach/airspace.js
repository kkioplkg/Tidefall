// The camera can skim low along streets or rise over them. Use the actual
// storey profiles, avoiding sudden forced climbs near Meridian's setbacks.
import {meridian as M} from '../layout.js';
import {arch} from './water-flight.js';
import {towerClearance} from './tower-clearance.js';
import {rooftop} from '../meridian.js';
const {sin,cos,min,max,abs,hypot,floor,ceil}=Math,cell=79;
const bin=(a,b)=>a*8192+b;
export function cityAir(g){
 const tiles=new Map(),meridian=towerClearance(g.list,g.elm?.terraces);
 function cover(x,z,dx,dz,roof,contains){
    if(!(roof>0))return;
    const record={roof,contains};
    for(let i=floor((x-dx-4)/cell);i<=floor((x+dx+4)/cell);i++)
      for(let j=floor((z-dz-4)/cell);j<=floor((z+dz+4)/cell);j++){
        const k=bin(i,j);
        if(!tiles.has(k))tiles.set(k,[]);
        tiles.get(k).push(record)
      }
 }
 for(let block of g.blocks){
    if(!block.height||!block.w||!block.d)continue;
    const {x,z,a=0,height}=block,u=cos(a),v=sin(a),w=abs(block.w)*.5,h=abs(block.d)*.5;
    const R=hypot(w,h),apron=height>68?1.795:.876;
    cover(x,z,R,R,height+1.269,(i,j)=>abs(u*(i-x)-v*(j-z))<w+apron&&abs(v*(i-x)+u*(j-z))<h+apron)
 }
 for(let {P,height} of g.solids.concat({P:rooftop,height:M.roof})){
    const X=P.map(q=>q[0]),Z=P.map(q=>q[1]);
    const x=(min(...X)+max(...X))*.5,z=(min(...Z)+max(...Z))*.5;
    const sides=P.map(([u,v],n)=>{
       const [i,j]=P[(n+1)%P.length];
       const a=j-v,b=u-i,h=hypot(a,b)||1,k=(a*(x-u)+b*(z-v)>0?1:-1)/h;
       return [a*k,b*k,(a*u+b*v)*k]
    });
    cover(x,z,max(...X)-x,max(...Z)-z,height+2.1,(X,Z)=>{
       for(let [a,b,c] of sides)if(a*X+b*Z<c-1.71)return false;
       return true
    })
 }
 // The raised room and ribs on the north edge leave the south terrace
 // and both eastern and western overlooks open to a hovering camera.
 cover(M.x,M.z-16,28,13,M.y+1.7,(x,z)=>abs(x-M.x)<27&&abs(z-M.z+15)<13);
 for(const arr of tiles.values())arr.sort((a,b)=>b.roof-a.roof);
 function ceiling(x,z){
    const row=tiles.get(bin(floor(x/cell),floor(z/cell)));
    const height=meridian(x,z);
    if(row)for(let q of row)if(q.contains(x,z))return max(height,q.roof);
    return height
 }
 function move(p,X,Z){
    const dx=X-p.x,dz=Z-p.z,n=max(1,ceil(hypot(dx,dz)/1.43)),x=dx/n,z=dz/n;
    let bumped=false,bridge=false,roof=ceiling(p.x,p.z);
    for(let j=0;j<n;j++){
       const a=p.x+x,b=p.z+z;
       const can=(h,X,Z)=>{
          if(h>p.y&&!(roof>p.y&&h<=roof))return false;
          if(arch(X,Z,p.y)!==Infinity)return true;
          bridge=true;return false
       };
       const h=ceiling(a,b);
       if(can(h,a,b)){p.x=a;p.z=b;roof=h;continue}
       bumped=true;
       const h1=ceiling(a,p.z),h2=ceiling(p.x,b);
       const left=can(h1,a,p.z),front=can(h2,p.x,b);
       if(left&&(abs(x)>abs(z)||!front)){p.x=a;roof=h1}
       else if(front){p.z=b;roof=h2}
    }
    return {bumped,bridge,above:roof>p.y?0:roof}
 }
 return {ceiling,move}
}

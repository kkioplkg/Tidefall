import {route,chord,banks,link,road,iris,home} from './layout.js';
import {frame} from './mesh.js';
const {abs,min,max,hypot,sin,cos,PI,floor,ceil}=Math;
const ring=(x,z,w,d,t=0)=>{
   const F=frame(x,z,t);
   return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>F.at(i*w*.5,j*d*.5))
};
function axis(P){
 let xy=P.reduce((a,[x,z])=>[a[0]+x/P.length,a[1]+z/P.length],[0,0]);
 const [x,z]=xy,lines=[];
 let limit=0;
 for(let i=0;i<P.length;i++){
    const [a,b]=P[i],[c,d]=P[(i+1)%P.length];
    const l=hypot(c-a,d-b)||1,u=(d-b)/l,w=(a-c)/l;
    const values=P.map(([X,Z])=>X*u+Z*w);
    lines.push([u,w,min(...values),max(...values)]);
    limit=max(limit,hypot(a-x,b-z));
 }
 return {P,x,z,limit,lines}
}
function separate(A,B,gap){
 for(let [u,w,l,h] of A.lines){
    let m=1e6,n=-1e6;
    for(let j=0;j<B.P.length;j++){
       const a=B.P[j],f=a[0]*u+a[1]*w;
       if(f<m)m=f;if(f>n)n=f;
    }
    if(n+gap<l||m>h+gap)return true
 }
 return false
}
const apart=(a,b,r)=>abs(a.x-b.x)>a.limit+b.limit+r||abs(a.z-b.z)>a.limit+b.limit+r||separate(a,b,r)||separate(b,a,r);
export const paths=route.slice(1).map((p,i)=>chord(route[i],p));
export const lineDist=(x,z,f)=>{
 const t=max(0,min(f.len,(x-f.x)*f.u+(z-f.z)*f.w));
 return hypot(x-f.x-t*f.u,z-f.z-t*f.w)
};
export const nearWalk=(x,z,r=1.7)=>paths.some(seg=>lineDist(x,z,seg)<r);
function signedBank(x,z){
 const [l,r]=banks(z);
 return max(x-r,l-x)
}
export function fabric(g){
 const boxes=[],touched=new Map(),lanes=[];
 function add(P,label='parcel'){
    const b=axis(P);b.label=label;boxes.push(b);
    const x0=floor((b.x-b.limit-4)/54),x1=floor((b.x+b.limit+4)/54);
    const z0=floor((b.z-b.limit-4)/54),z1=floor((b.z+b.limit+4)/54);
    for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
       const k=i+j*2048;
       if(!touched.has(k))touched.set(k,[]);
       touched.get(k).push(b)
    }
    return b
 }
 function circle(x,z,r,pass=true,open=null){
    const b=signedBank(x,z);
    if(b<r+.27||lineDist(x,z,link)<r+10.4)return false;
    if(pass&&nearWalk(x,z,r+1.597))return false;
    let a=floor(x/54),w=floor(z/54),s=r<=4?0:ceil(r/54);
    for(let j=w-s;j<=w+s;j++)for(let i=a-s;i<=a+s;i++){
       const list=touched.get(i+2048*j);if(!list)continue;
       outer: for(let t of list){
          if(abs(x-t.x)>r+t.limit||abs(z-t.z)>r+t.limit||open?.has(t.label))continue;
          for(let [u,v,lo,hi] of t.lines){
             const n=u*x+v*z;
             if(n<lo-r||n>hi+r)continue outer
          }
          return false
       }
    }
    return true
 }
 function fits(x,z,w,d,a=0,r=1,pass=true){
    const q=axis(ring(x,z,w,d,a));
    for(let [u,v]of q.P)if(signedBank(u,v)<4+r)return false;
    if(pass&&nearWalk(x,z,q.limit+2))return false;
    return boxes.every(b=>apart(q,b,r))
 }
 function book(x,z,w,d,t,label){add(ring(x,z,w,d,t||0),label)}
 function keep(pts,halfW){
    for(let j=1;j<pts.length;j++){
       const f=chord(pts[j-1],pts[j]);
       if(f.len<.15)continue;
       book(...f.at(f.len*.5),f.len+.18,halfW*2,f.a,'right of way');
       lanes.push(f)
    }
 }
 for(let t of g.blocks)if(t.floor<=4)book(t.x,t.z,t.w,t.d,t.a,t.label);
 for(let t of g.solids)if(t.low<=4)add(t.P,t.id);
 book(iris.x-3.63,iris.z,28.19,40.58,0,'Iris');
 return {fits,add,circle,book,boxes,keep,lanes}
}
// Each row of neighbourhoods follows the same gentle drift. Corners stay
// on the shared street lines while plots within a block vary independently.
export const warp=(x,z)=>[x+31*sin(.00511*z+.27)+12*sin(.00481*x-.00382*z),z+32*sin(.00642*x-1.3)-9.3*cos(.00494*z+.00237*x)];
export const centre=(i,j)=>warp(i*94.61+34.14,j*92.34-31.784);
export function crossStreet(i,j){
 const [u,v]=centre(i-.48,j),[x,z]=centre(i+.48,j);return Math.atan2(v-z,x-u)
}


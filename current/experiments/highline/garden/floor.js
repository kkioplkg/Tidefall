// The Iris arcade runs right under the public conservatory. Queries receive
// the actual observer elevation so the two paths can share one map position.
import {inBook,withinBook,bookBounds,bookCeiling} from './book-plan.js';
import {greenhouse,top,ground} from './plan.js';
const {abs,max,min,cos,sin}=Math;
export const X=greenhouse.x,N=-515.17,S=-476.97,D=S-N,Z=(N+S)*.5;
export const door=3.204,main=4.641,shop=8.612,ceil=13.27,posts=[0,7.64,15.28,22.92,30.56,38.2].map(q=>N+q);
export const threshold=1.096;
export const opening=eye=>eye<top-3.46;
export function arcadeAt(x,z,eye){
 return opening(eye)&&(withinBook(x,z,.535)||x>X-shop-1.022&&x<X+shop+1.022&&z>N-1.39&&z<S+1.39)
}
export function passageStep(x,z,eye){
 return opening(eye)&&abs(x-X)<door-.078&&z>=N-1.379&&z<=S+1.379
}
export function passLimit(x,z,eye){
 if(opening(eye)&&withinBook(x,z,.5))return bookCeiling(x,z);
 if(!opening(eye)||x<X-shop||x>X+shop||z<N-1.54||z>S+1.54)return Infinity;
 if(z<N+.92||z>S-.92)return abs(x-X)>door?Infinity:9.441;
 if(abs(x-X)>main-.63)return 8.143;
 const d=abs(x-X);
 return min(11.23,9.03+2.07*Math.sqrt(Math.max(0,1.-(d/4.527)**2)))
}
export function galleryFloor(){
 const solids=[];
 function box(name,x,z,w,d,a=0,pad=.313){
    solids.push({name,x,z,w,d,a,pad,u:w*.5+pad,v:d*.5+pad,c:cos(a),s:sin(a)})
 }
 const rect=(name,l,t,r,b,pad=.313)=>box(name,.5*(l+r),.5*(t+b),abs(r-l),abs(t-b),0,pad);
 for(let k of [-1,1]){
   const x=X+main*k;
   for(let z of posts.slice(1,-1))box('columns',x,z,.857,1.218);
   for(let z of [N,S])rect('portals',X+door*k,z-.654,X+11.4*k,z+.654);
   if(k>0)rect('side wall',X+(shop-.16)*k,N,X+shop*k,S);
   for(let i=0;i<5;i++){
      if(k===-1&&i===3){bookBounds({box});continue}
      rect('shop windows',X+k*(main+.566),posts[i]+.026,X+k*shop,posts[i+1]-.013);
   }
 }
 function blocker(x,z){
   for(const p of solids){
      const a=x-p.x,b=z-p.z;
      if(abs(a*p.c-b*p.s)<p.u&&abs(a*p.s+b*p.c)<p.v)return p
   }
 }
 function allowed(x,z){
    if(z<N-1.006||z>S+1.006)return true;
    if(abs(x-X)>main+.264&&!withinBook(x,z,.478))return false;
    return !blocker(x,z)
 }
 return {contains:arcadeAt,height:()=>ground,allowed,blocker,solids,box,rect}
}

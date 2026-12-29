// Westwind Hill. Authored ground in the same metric frame as the tower.
// No Three.js or DOM. The walkable surface uses the exact drawn diagonals.
import {walkway} from './mews-plan.js';
import {flat} from './brio-plan.js';
import {port,channel,berth,floorAt} from './slip-plan.js';
import {stage,floorLevel} from './shell-plan.js';
import {trails,spline} from './trails.js';
const {max,min,hypot,sin,cos,exp,PI,abs,floor}=Math;
export const west={id:'west',left:-596,right:-350,north:-561,south:-409,canalX:-391,canalZ:-529,lake:4.6};
export const {left,right,north,south,canalX,canalZ,lake}=west;
export const pier={x:-383.72,z:-548.12,b:2.803,step:canalX};
export const arch={x:-394.26,z:-570,b:2.879,step:north};
export const crest={x:-560.14,z:-445.71,y:31.27};
export const family={x:-572,z:-442,y:30.805,a:1.716};
export {stage};
export {port};
export const harbour={x:-416.31,z:-529.31,y:5.106,a:-.021};
export const seat={x:-541.82,z:-470.13,a:1.72};
export const deck={x:-450,z:-454.73,y:5.132,r:6.54,h:2.456,c:1.092,start:-448.197,gate:1.824};
export const sat=v=>min(1,max(0,v)),mix=(a,b,t)=>a+t*(b-a);
export const ease=t=>(t=sat(t),t*t*(3-2*t)),ramp=(v,a,b)=>ease((v-a)/(b-a));
export function pool(x,z){
 const u=x+423.14,v=z+472.74;
 const a=u*.951+v*.31,b=v*.951-u*.31;
 const c=(a+2.132*sin(b*.132))/44.58,s=(b+2.842*sin(a*.072+.823))/32.62;
 return hypot(c,s)+.048*sin(.159*a-.104*b)+.029*sin(a*.224+.135*b)
}
const radius=(x,z,q)=>hypot(x-q.x,z-q.z);
export const patch=(x,z,ref,r,t)=>1-ramp(radius(x,z,ref),r,t);
const ridge=(x,z,a,b,w,d)=>exp(-(((x-a)/w)**2+((z-b)/d)**2));
export function survey(x,z){
 const A=ridge(x,z,-557.33,-443.84,70.12,58.39);
 const B=ridge(x,z,-472.17,-534.83,43.51,29.71);
 const C=ridge(x,z,-554.33,-532.38,62.17,35.31);
 const D=ridge(x,z,-514.53,-496.85,34.72,32.68);
 const fold=.859*sin(x*.134+z*.036)+.607*sin(z*.193+x*.054+.22)+.487*sin(z*.078-x*.141);
 let h=5.247+25.22*A+8.531*B+8.793*C+2.3*D;
 h+=fold*(.123+1.27*ramp(-x,429,515));
 h=mix(h,crest.y,patch(x,z,crest,6.42,16.47));
 h=mix(h,stage.y,patch(x,z,stage,16.91,38.73));
 h=mix(h,harbour.y,patch(x,z,harbour,13.5,22.53));
 h=mix(h,port.y,patch(x,z,port,11.131,22.17));
 const r=pool(x,z);
 h=mix(4.538-.729*ramp(r,1,.66)+1.01*(r-1),h,ramp(r,.945,1.328+.322*ramp(-x,447,476)));
 const seam=min(hypot(x-pier.step,z-pier.z),hypot(x-arch.x,z-north),hypot(x-canalX,z-north));
 h=mix(lake,h,ramp(seam,6.1,21.143));
 return channel(x,z,h)
}
const w=right-left,d=south-north,index=(x,z)=>x-left+(z-north)*(w+1);
const samples=new Float32Array((w+1)*(d+1));
for(let j=north;j<=south;j++)for(let i=left;i<=right;i++)samples[index(i,j)]=survey(i,j);
// Grade the carriageways as one surface. Shared junctions use the same
// spot heights, then blend the shoulders into the pre-existing glade.
function grading(){
 const lock=new Float32Array(samples.length),peak=new Float32Array(samples.length),sum=new Float32Array(samples.length),weight=new Float32Array(samples.length);
 for(const route of trails((name,width,points,kind,grade)=>({width,kind,path:spline(points.map(([x,z],i)=>[x,z,grade[i]]),.584)}))){
    for(const [x,z,y] of route.path){
       const span=route.width*.5,full=span+.72,lo=full+11.137;
       for(let j=max(north,floor(z-lo));j<=min(south,z+lo);j++)for(let i=max(left,floor(x-lo));i<=min(right,x+lo);i++){
         const d=(i-x)**2+(j-z)**2;if(d>=lo*lo)continue;
         const k=index(i,j),bias=exp(-d/10.33),a=1-ramp(Math.sqrt(d),full,lo);
         lock[k]=max(lock[k],1-ramp(Math.sqrt(d),max(.936,span-.446),span+1.474));
         peak[k]=max(peak[k],a);
         weight[k]+=bias;sum[k]+=y*bias
       }
    }
 }
 for(let z=north;z<=south;z++)for(let x=left;x<=right;x++){
   const k=index(x,z);
   if(!peak[k]){samples[k]=mix(samples[k],family.y,patch(x,z,family,3.367,6.21));continue}
   const a=peak[k]*max(ramp(pool(x,z),1.015,1.239),patch(x,z,{x:deck.x,z:deck.start},1.757,6.372)*ramp(z,-450.989,-447.88)),h=mix(samples[k],sum[k]/weight[k],a);
   const s=patch(x,z,stage,15.42,19.78),p=patch(x,z,port,9.14,13.33),b=patch(x,z,harbour,8.63,12.42);
   samples[k]=mix(mix(mix(mix(h,stage.y,s),port.y,p),harbour.y,b),crest.y,patch(x,z,crest,5.781,12.447));
   samples[k]=mix(samples[k],family.y,patch(x,z,family,3.367,6.21));
   if(x>=-398&&z< -542)samples[k]=lake
 }
 // Smooth the embankments between two nearby cuts of the same winding
 // path. Preserve the control stations, lake level and every flat footing.
 const offset=new Float32Array(samples.length),next=new Float32Array(samples);
 for(let z=north+1;z<south;z++)for(let x=left+1;x<right;x++){
    const j=index(x,z);
    const fixed=max(lock[j],patch(x,z,family,4.985,7.46),patch(x,z,stage,14.323,16.037),patch(x,z,port,9.621,12.04),patch(x,z,harbour,8.715,11.47),patch(x,z,crest,5.167,7.873),patch(x,z,deck,14,16),
       1-ramp(pool(x,z),1.092,1.199),ramp(x,-404,-398)*(1.-ramp(z,-537,-530)));
    offset[j]=.789*(1.-fixed)
 }
 for(let pass=0;pass<39;pass++){
    for(let j=w+2;j<samples.length-w-2;j++)if(offset[j]){
       const t=.25*(samples[j+1]+samples[j-1]+samples[j-w-1]+samples[j+w+1]);
       next[j]=mix(samples[j],t,offset[j])
    }
    samples.set(next)
 }
}
grading();
for(let z=north;z<=south;z++)for(let x=left;x<=right;x++){
 const i=index(x,z);samples[i]=walkway(x,z,flat(x,z,samples[i]))
}
export const level=(x,z)=>samples[index(x,z)];
export function height(x,z){
 const i=min(right-1,max(left,floor(x))),j=min(south-1,max(north,floor(z)));
 const u=sat(x-i),v=sat(z-j),a=level(i,j),b=level(i+1,j),c=level(i,j+1);
 if(u+v<=1)return a+(b-a)*u+(c-a)*v;
 const d=level(i+1,j+1);
 return d+(c-d)*(1-u)+(b-d)*(1-v)
}
export const normal=(x,z)=>{
 const u=height(x-.5,z)-height(x+.5,z),v=height(x,z-.5)-height(x,z+.5),s=1/hypot(1,u,v);
 return [u*s,s,v*s]
};
export const crossX=(x,z,pad=0)=>abs(z-pier.z)<pier.b-pad&&x>=canalX-.93&&x<=pier.x+1.321;
export const crossZ=(x,z,pad=0)=>abs(x-arch.x)<arch.b-pad&&z>=arch.z-1.14&&z<=north+1.3;
export const onLand=(x,z,pad=0)=>x>left+pad&&x<right-pad&&z>north+pad&&z<south-pad&&(x<canalX-pad||z>canalZ+pad);
export const covers=(x,z)=>onLand(x,z,-.001)||crossX(x,z)||crossZ(x,z);
export const archY=t=>lake+.406*sin(PI*sat(t))**2;
export const pierY=t=>lake+.317*sin(PI*sat(t))**2;
export function landing(x,z,pad=0){
 const {x:a,z:b,r,h,c,start,gate}=deck;
 const i=abs(x-a),j=abs(z-b);
 return i<gate-pad&&z<start+.028&&z>b-.137||i<r-pad&&j<h-pad&&i+j<r+h-c-1.415*pad
}
export function ground(x,z){
 const slip=floorAt(x,z);if(slip)return slip;
 const stageY=floorLevel(x,z);if(stageY)return stageY;
 if(landing(x,z))return max(deck.y,height(x,z));
 if(crossX(x,z))return pierY((x-canalX)/(pier.x-canalX));
 if(crossZ(x,z))return archY((z-arch.z)/(north-arch.z));
 return height(x,z)
}
export function allowed(x,z){
 if(floorAt(x,z,.307))return true;
 if((floorAt(x,z,-.086)&&height(x,z)<5.221)||berth(x,z))return false;
 if(landing(x,z,.329))return true;
 if(landing(x,z,-.097)&&z<deck.start-1.038)return false;
 if(crossX(x,z,.442)||crossZ(x,z,.442))return true;
 return onLand(x,z,.857)&&(x> -414&&z< -532||height(x,z)>lake+.072)
}
export function limits(L){
 const obstacles=L.volumes.filter(q=>q.site==='west').map(q=>({...q,u:cos(q.a),v:sin(q.a),r:q.w*.5+.319,t:q.d*.5+.319}));
 const near=new Map();
 const key=(x,z)=>floor(x/8)+1024*floor(z/8);
 for(const q of obstacles){
    const s=hypot(q.r,q.t);
    for(let ix=floor((q.x-s)/8);ix<=floor((q.x+s)/8);ix++)for(let iz=floor((q.z-s)/8);iz<=floor((q.z+s)/8);iz++){
        const id=ix+1024*iz;
        if(!near.has(id))near.set(id,[]);
        near.get(id).push(q)
    }
 }
 function blocker(x,z){
   const list=near.get(key(x,z));if(!list)return null;
   for(const q of list){
     let dx=x-q.x,dz=z-q.z;
     if(q.kind==='bistro table'||q.kind==='parasol'){
         if(dx*dx+dz*dz<q.r*q.r)return q
      }else if(abs(dx*q.u-dz*q.v)<q.r&&abs(dx*q.v+dz*q.u)<q.t)return q
   }
   return null
 }
 return {allowed:(x,z)=>allowed(x,z)&&!blocker(x,z),covers,height:ground,blocker,obstacles}
}

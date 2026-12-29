import * as T from 'three';
import {bevel,cuts} from './plan.js';
export const satin=0,glass=1,glow=2,bronze=3,slate=4,wood=5,plant=6,porous=7,cloth=8,water=9,porcelain=10,soil=11,print=12,pane=13,leaded=14,petal=15,shingle=16,brick=17,spray=18,cascade=19,signal=20,plume=21;
export const colors={bronze:0xaa7146,brass:0xdeaf78,bright:0xebd29b,carbon:0x212e3e,iron:0x354758,
 titanium:0x9b9da2,pearl:0xe2dccd,chalk:0xb9bbb5,sea:0x3c6666,oak:0x915632,bark:0x604237,lamp:0xffbb60,white:0xffe3b7,wire:0x68c5cf,lapis:0x244059};
const {hypot,cos,sin,abs,sqrt,PI}=Math;
const palette=new Map();
export function linear(c,k=1){
 if(Array.isArray(c))return k===1?c:c.map(x=>x*k);
 if(!palette.has(c))palette.set(c,new T.Color(c).toArray());
 const a=palette.get(c);return k===1?a:[a[0]*k,a[1]*k,a[2]*k]
}
export const interpolate=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t);
export const edge=(a,b)=>{
 const x=b[0]-a[0],z=b[1]-a[1],l=hypot(x,z),u=x/l,v=z/l;
 return {l,u,v,at:(s=0,t=0)=>[a[0]+s*u+t*v,a[1]+s*v-t*u],opposite:(s=0,t=0)=>[b[0]-s*u+t*v,b[1]-s*v-t*u]}
};
export function rng(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
// Static geometry in world coordinates. UVs measure physical metres. One
// auxiliary vector carries local panel data; export does not need GLSL.
export class Draw{
 constructor(label){
  this.label=label;this.p=[];this.n=[];this.c=[];this.b=[];this.t=[];this.i=[];this.key=0
 }
 polygon(corners,color,kind=satin,seed=0,uv){
  const [x,y,z]=corners[0],[u,v,w]=corners[1],[q,r,s]=corners[2];
  const nx=(v-y)*(s-z)-(w-z)*(r-y),ny=(w-z)*(q-x)-(u-x)*(s-z),nz=(u-x)*(r-y)-(v-y)*(q-x);
  const l=hypot(nx,ny,nz);if(l<1e-9)return;
  const k=1/l,count=this.p.length/3,base=linear(color);
  for(let j=0;j<corners.length;j++){
   const [a,b,d]=corners[j];
   this.p.push(a,b,d);this.n.push(nx*k,ny*k,nz*k);this.c.push(...base);
   this.t.push(kind,seed);
   if(uv)this.b.push(...uv[j]);else if(abs(ny*k)>.77)this.b.push(a,d);else this.b.push((a*nz-d*nx)*k,b);
   if(j>=2)this.i.push(count,count+j-1,count+j);
  }
 }
 face(a,b,h,H,col,kind=satin,seed=0,lo=0,top=H){
  const l=hypot(a[0]-b[0],a[1]-b[1]);
  this.polygon([[a[0],h,a[1]],[a[0],H,a[1]],[b[0],top,b[1]],[b[0],h,b[1]]],col,kind,seed,[[lo,h],[lo,H],[lo+l,top],[lo+l,h]])
 }
 cap(loop,y,col,k=satin,seed=0,bottom=false){
  const vs=loop.map(([x,z],i)=>[x,typeof y==='number'?y:y[i],z]);
  if(!bottom)vs.reverse();this.polygon(vs,col,k,seed)
 }
 body(loop,Y,H,col,k=satin,roof=col,seed=0){
   for(let i=0;i<loop.length;i++){
    const j=(i+1)%loop.length;
    this.face(loop[i],loop[j],Y,Array.isArray(H)?H[i]:H,col,k,seed+i*.6,0,Array.isArray(H)?H[j]:H)
   }
   this.cap(loop,H,roof,k===glass?satin:k,seed);this.cap(loop,Y,col,k===glass?satin:k,seed,true)
 }
 beam(a,b,y,t,d,c,k=satin,seed=0){
   const u=b[0]-a[0],v=b[1]-a[1],m=hypot(u,v);if(m<.0002||t<=.00001||d<=.00001)return;
   const z=u*.5*d/m,x=v*.5*d/m,l=y-t*.5,h=l+t;
   const A=[a[0]+x,a[1]-z],B=[b[0]+x,b[1]-z],C=[b[0]-x,b[1]+z],D=[a[0]-x,a[1]+z];
   this.face(A,B,l,h,c,k,seed);this.face(B,C,l,h,c,k,seed);this.face(C,D,l,h,c,k,seed);this.face(D,A,l,h,c,k,seed);
   const q=[A,B,C,D];this.cap(q,h,c,k,seed);this.cap(q,l,c,k,seed,true)
 }
 box(x,y,z,w,h,d,c,kind=satin,yaw=0,seed=0){
   const u=w*.5*cos(yaw),v=w*.5*sin(yaw);
   this.beam([x-u,z+v],[x+u,z-v],y,h,d,c,kind,seed)
 }
 rail(points,y,h,w,c,k=satin,close=true){
   for(let i=0;i<points.length-(close?0:1);i++)this.beam(points[i],points[(i+1)%points.length],y,h,w,c,k)
 }
 pin(a,b,r,c,kind=satin,n=8,R=r,closed=true){
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=hypot(x,y,z);
  if(l<.00001)return;
  const ux=x/l,uy=y/l,uz=z/l;
  let cx=uz,cy=0,cz=-ux;
  if(abs(uy)>.992){cx=0;cy=uz;cz=-uy}
  const k=1/hypot(cx,cy,cz);cx*=k;cy*=k;cz*=k;
  const dx=uy*cz-uz*cy,dy=uz*cx-ux*cz,dz=ux*cy-uy*cx;
  const low=[],high=[];
  for(let j=0;j<n;j++){
   const co=cos(2*PI*j/n),si=sin(2*PI*j/n),i=cx*co+dx*si,h=cy*co+dy*si,v=cz*co+dz*si;
   low.push([a[0]+r*i,a[1]+r*h,a[2]+r*v]);high.push([b[0]+R*i,b[1]+R*h,b[2]+R*v])
  }
  for(let j=0;j<n;j++){const J=(j+1)%n;this.polygon([low[j],low[J],high[J],high[j]],c,kind)}
  if(closed){this.polygon(low.reverse(),c,kind);this.polygon(high,c,kind)}
 }
 stick(x,y,z,h,r,c,k=satin,n=8,R=r){this.pin([x,y,z],[x,y+h,z],r,c,k,n,R)}
 truss(a,b,w,d,c,k=satin){
   const ax=new T.Vector3(...a),bx=new T.Vector3(...b),u=bx.clone().sub(ax).normalize();
   const v=new T.Vector3().crossVectors(u,Math.abs(u.y)>.999?new T.Vector3(0,0,1):new T.Vector3(0,1,0)).normalize();
   const n=new T.Vector3().crossVectors(u,v).normalize();
   const loop=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>p.clone().addScaledVector(v,w*i*.5).addScaledVector(n,d*j*.5).toArray());
   const p=loop(ax),q=loop(bx);
   for(let i=0;i<4;i++){const j=(i+1)%4;this.polygon([p[i],p[j],q[j],q[i]],c,k)}
   this.polygon(p.reverse(),c,k);this.polygon(q,c,k)
 }
 geometry(){
  if(!this.p.length)return;
  const g=new T.BufferGeometry();
  for(const [field,src,size] of [['position',this.p,3],['normal',this.n,3],['tint',this.c,3],['uv',this.b,2],['style',this.t,2]])g.setAttribute(field,new T.Float32BufferAttribute(src,size));
  g.setIndex(this.i);g.computeBoundingBox();g.computeBoundingSphere();g.name=this.label;
  this.p=this.n=this.c=this.b=this.t=this.i=null;return g
 }
}

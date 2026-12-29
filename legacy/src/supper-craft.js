import * as T from 'three';
import {Hull,rgb} from './vehicles-material.js';

export const pi=Math.PI,tau=2*pi,cs=Math.cos,sn=Math.sin,S=[-1,1];
export const clamp=u=>Math.min(1,Math.max(0,u));
export const ease=u=>{const t=clamp(u);return t*t*(3-2*t)};
export const mix=(a,b,u)=>a+(b-a)*u;
export const mul=(colour,n)=>rgb(colour).map(v=>v*n);
export const blend=(a,b,t)=>rgb(a).map((v,i)=>mix(v,rgb(b)[i],t));
export const dark=0x141828,ink=0x10151e,coal=0x252937,slate=0x435061,
 gunmetal=0x687283,chrome=0xb2c5cc,mirror=0xe4edf0,ivory=0xffe9b3,porcelain=0xfff3da,
 almond=0xe6ceb3,marble=0xe9daca,cream=0xffdb9a,sun=0xffb442,coral=0xfc5638,hot=0xff3f1f,
 ruby=0x962637,flame=0xd54832,wine=0x551d2c,teal=0x10505b,lagoon=0x1a8994,
 blue=0x0b3347,mint=0x92ffe8,ice=0x94ddee,sky=0x609fff,amber=0xd57725,brass=0xd8a358,
 bronze=0x9c643a,copper=0xc17450,walnut=0x613331,oak=0x975037,leaf=0x38644c,fern=0x649668;
export const matte=0,steel=1,glaze=2,lacquer=3,wood=4,vinyl=5,tiles=6,stone=7,
 wool=8,grain=9,weather=10,liquid=11,loaf=12,patty=13,produce=14,berry=15,
 frying=16,icecube=17,waffle=18,screen=19,dye=20,emit=24,tube=36;
export const v3=(x,y,z)=>new T.Vector3(x,y,z);
export const cycle=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(tau*i/n,i));
export const path=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
export const lerp3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));

/** A small shape vocabulary for SUNDOG and the facing concourse.
 * Positions are baked in each building frame. A booth or tray can be
 * constructed on its own axes before joining the room's opaque batch.
 */
export class Craft extends Hull{
 constructor(){
   super();this.transform=null;
 }
 at(x,y,z,yaw,build,scale=1,tilt=0,bank=0){
   const old=this.transform;
   const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(tilt,yaw,bank,'YXZ'));
   m.scale(typeof scale==='number'?v3(scale,scale,scale):v3(...scale));
   m.setPosition(x,y,z);
   this.transform=old?old.clone().multiply(m):m;
   try{build(this)}finally{this.transform=old}
 }
 flash(group,index,fn,frequency=1){
   const old=this.move;this.move=[group,index,frequency];
   try{fn(this)}finally{this.move=old}
 }
 point(v,c,m,u=0,t=0){
   const mat=this.transform;
   if(!mat)return super.point(v,c,m,u,t);
   const k=mat.elements,x=v[0],y=v[1],z=v[2];
   return super.point([
     k[0]*x+k[4]*y+k[8]*z+k[12],
     k[1]*x+k[5]*y+k[9]*z+k[13],
     k[2]*x+k[6]*y+k[10]*z+k[14]],c,m,u,t);
 }
 /** Exact indexed cap, hard edge at the rim; no fan of collapsed triangles. */
 lid(points,c,k=steel){
   const j=this.v.length/3;
   for(let n=0;n<points.length-1;n++){
     const i=this.point(points[n],c,k);
     if(n>1)this.f.push(j,i-1,i);
   }
 }
 cylinder(x,y,z,r,height,c,k=steel,n=16,axis='y',r2=r){
   const points=cycle(n,a=>S.map(s=>{
     const m=s<0?r:r2,d=s*height*.5;
     return this.axial(x,y,z,a,m,d,axis);
   }));
   this.skin(points,c,k);
   for(let j of [0,1])this.lid(points.map(row=>row[j]),c,k);
 }
 disk(x,y,z,r,d,c,k=steel,n=16){this.cylinder(x,y,z,r,d,c,k,n,'z')}
 axial(x,y,z,a,r,d,axis){
   if(axis==='z')return [x+r*cs(a),y+r*sn(a),z+d];
   if(axis==='x')return [x+d,y+r*sn(a),z+r*cs(a)];
   return [x+r*cs(a),y+d,z+r*sn(a)];
 }
 turn(x,y,z,profile,c,k=steel,n=18,axis='y',arc=0,span=tau){
   this.skin(cycle(n,a=>profile.map(([r,d])=>this.axial(x,y,z,arc+a*span/tau,r,d,axis))),c,k);
 }
 ring(x,y,z,r,b,c,k=steel,n=24,m=5,axis='y',start=0,span=tau){
   this.turn(x,y,z,cycle(m,t=>[r+b*cs(t),b*sn(t)]),c,k,n,axis,start,span);
 }
 orb(x,y,z,r,c,k=glaze,n=12,sy=1,sz=1){
   this.skin(cycle(n,a=>path(Math.max(5,Math.ceil(n*.5)),t=>{
     const b=pi*(t-.5),v=r*cs(b);
     return [x+v*cs(a),y+r*sy*sn(b),z+v*sn(a)*sz];
   })),c,k);
 }
 /** Rounded horizontal hollow rectangles and rounded panels have genuine
  * curved edges, end caps and a small bevel to catch strip-light reflections. */
 loop(x,z,w,d,r,n=4){
   r=Math.min(r,.5*w,.5*d);
   const p=[];
   for(let j=0;j<4;j++){
     const a=j*pi*.5,b=a+pi*.25,cx=x+Math.sign(cs(b))*(w*.5-r),cz=z+Math.sign(sn(b))*(d*.5-r);
     for(let i=0;i<=n;i++){
       const t=a+pi*.5*i/n;
       p.push([cx+cs(t)*r,cz+sn(t)*r]);
     }
   }
   p.push(p[0]);return p;
 }
 cushion(x,y,z,w,h,d,r,b,c,k=vinyl,n=4,axis='y'){
   const depth=axis==='y'?h:axis==='z'?d:w;
   const W=axis==='x'?d:w,H=axis==='y'?d:h;
   r=Math.min(r,W*.499,H*.499);b=Math.min(b,depth*.491,.95*r);
   const profile=b>0?[[b,-depth*.5],[0,-depth*.5+b],[0,depth*.5-b],[b,depth*.5]]:
    [[0,-depth*.5],[0,depth*.5]];
   const rows=profile.map(([off,s])=>this.loop(0,0,W-off*2,H-off*2,r-off,n).map(([a,l])=>
     axis==='y'?[x+a,y+s,z+l]:axis==='z'?[x+a,y+l,z+s]:[x+s,y+l,z+a]));
   this.skin(rows,c,k);
   this.lid(rows[0],c,k);this.lid(rows.at(-1),c,k);
 }
 trim(x,y,z,w,d,r,t,c,k=steel,n=4){
   this.skin(this.loop(x,z,w,d,r,n).map(([a,b])=>[[a,y-t*.5,b],[a,y+t*.5,b]]),c,k);
 }
 // Continuous tubing along a 3D polyline. Parallel-transported cross
 // sections keep the chrome rails smooth on curved counters and handles.
 tube(points,r,c,k=steel,n=6,close=false){
   const p=points.map(q=>v3(...q));
   if(close)p.push(p[0]);
   let h=null;
   const rows=p.map((a,i)=>{
     let u=p[Math.max(i-1,0)],v=p[Math.min(i+1,p.length-1)];
     if(close&&(i===0||i===p.length-1)){u=p[p.length-2];v=p[1]}
     const d=v.clone().sub(u).normalize();
     if(!h)h=Math.abs(d.y)>.91?v3(0,0,1):v3(0,1,0);
     const l=d.clone().cross(h).normalize();
     h=l.clone().cross(d).normalize();
     const width=typeof r==='number'?r:r(i/(p.length-1));
     return cycle(n,b=>a.clone().addScaledVector(h,width*cs(b)).addScaledVector(l,width*sn(b)).toArray());
   });
   this.skin(rows,c,k);
 }
 spline(points,r,c,k=steel,steps=14,n=6){
   const line=new T.CatmullRomCurve3(points.map(q=>v3(...q)));
   this.tube(line.getPoints(steps).map(v=>v.toArray()),r,c,k,n);
 }
 rib(a,b,w,d,c,k=steel,w2=w,axis='z'){
   const ux=b[0]-a[0],uy=b[1]-a[1],v=.5/Math.max(.00001,Math.hypot(ux,uy));
   const p=(m,q,f)=>{
     const i=m[0]+uy*v*q,j=m[1]-ux*v*q,l=m[2]+f*d*.5;
     return axis==='z'?[i,j,l]:axis==='x'?[l,j,i]:[i,l,j];
   };
   const corners=f=>[p(a,w,f),p(b,w2,f),p(b,-w2,f),p(a,-w,f)];
   const lo=corners(-1),hi=corners(1);
   this.q(...hi,c,k);this.q(...lo,c,k);
   for(let i=0;i<4;i++){
     const m=(i+1)%4;this.q(lo[i],hi[i],hi[m],lo[m],c,k);
   }
 }
 // Emit a four-sided panel with supplied atlas UVs; the surrounding trim
 // is always geometry, rather than baked into the image.
 stamp(corners,rect,c=0xffffff,k=dye){
   const [x,y,w,h,size=2048]=rect,j=this.v.length/3;
   for(const [i,p] of [[0,[0,0]],[1,[1,0]],[2,[1,1]],[3,[0,1]]]){
     this.point(corners[i],c,k,(x+1+p[0]*(w-2))/size,1-(y+1+(1-p[1])*(h-2))/size);
   }
   this.f.push(j,j+1,j+2,j,j+2,j+3);
 }
 label(x,y,z,w,h,rect,exposure=1,yaw=0,tilt=0){
   const q=(u,v)=>[x+u*w*cs(yaw)+v*h*sn(yaw)*sn(tilt),y+v*h*cs(tilt),
     z-u*w*sn(yaw)+v*h*cs(yaw)*sn(tilt)];
   this.stamp([q(-.5,-.5),q(.5,-.5),q(.5,.5),q(-.5,.5)],rect,[exposure,exposure,exposure]);
 }
}

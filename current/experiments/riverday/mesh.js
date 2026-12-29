import * as TH from 'three';
import {Draw,linear,rng,bronze,brick,wood,slate,porcelain,glow,plant,cloth,shingle,pane,glass,satin} from '../highline/kit.js';
import {frame,ring,tube,oval,band} from '../highline/detail.js';
import {colours as C,pave,skin,rect,block} from '../highline/garden/base.js';
import {chord} from './layout.js';
export {Draw,C,frame,linear,rng,ring,tube,oval,band,bronze,brick,wood,slate,porcelain,glow,plant,cloth,shingle,pane,glass,satin,pave,skin,rect,block,chord};
export const office=22,gold=23,street=24,lime=25,titan=26,timber=27,grass=28,beacon=29,silk=30,siding=31,shop=32,loft=33,gypsum=61;
const {PI,sin,cos,min,max,abs,hypot,atan2}=Math;
export function sides(P){
 return P.map((p,i)=>[p,P[(i+1)%P.length],i])
}
export function oct(x,z,w,d,r=min(w,d)*.15,a=0){
 let u=w*.5,v=d*.5;
 r=min(r,u*.983,v*.983);
 const loop=[[-u+r,-v],[u-r,-v],[u,-v+r],[u,v-r],[u-r,v],[-u+r,v],[-u,v-r],[-u,-v+r]];
 return loop.map(([i,j])=>[x+cos(a)*i+sin(a)*j,z-sin(a)*i+cos(a)*j])
}
export function dzFrame(a,b){
 const f=chord(a,b);
 return {...frame((a[0]+b[0])*.5,(a[1]+b[1])*.5,f.a+PI),len:f.len}
}
export const op=(C,p,r)=>[C[0]+(p[0]-C[0])*r,C[1]+(p[1]-C[1])*r];
export function expand(loop,r){
 const x=loop.reduce((n,p)=>n+p[0],0)/loop.length,z=loop.reduce((n,p)=>n+p[1],0)/loop.length;
 return loop.map(p=>op([x,z],p,r))
}
export function solid(g,loop,y,Y,c,k=0,top=c,seed=0){
    for(let [a,b,j] of sides(loop))g.face(a,b,y,Y,c,k,seed+j*.13309);
    g.cap(loop,Y,top);g.cap(loop,y,c,satin,0,true)
}
export function edgeLoop(g,loop,y,h,d,c,kind=0){
 for(let [a,b] of sides(loop))g.beam(a,b,y,h,d,c,kind)
}
export const mix=(a,b,t)=>linear(a).map((n,i)=>n+(linear(b)[i]-n)*t);
export function belt(g,A,B,y,Y,c,k=0,seed=0){
 for(let [a,b,i] of sides(A)){
    const p=B[i],q=B[(i+1)%B.length];
    g.polygon([[a[0],y,a[1]],[p[0],Y,p[1]],[q[0],Y,q[1]],[b[0],y,b[1]]],c,k,seed+i*.127)
 }
}
export function capsule(g,x,y,z,r,h,c,k=0,n=9,ex=.767){
 g.stick(x,y,z,h*.143,r*.71,c,k,n,r);g.stick(x,y+h*.143,z,h*.669,r,c,k,n,r*.973);
 g.stick(x,y+h*.812,z,h*.188,r*.973,c,k,n,r*ex)
}
export function capture(model,add){
 const groups=[];
 model.updateMatrixWorld(true);model.traverse(o=>{if(o.isMesh){const b=new TH.Box3().setFromObject(o,true);groups.push({name:o.name,b})}});
 return groups
}


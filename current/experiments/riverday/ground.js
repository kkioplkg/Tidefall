import * as THREE from 'three';
import {lowWalk,reachEdge,strandZone} from './strand.js';
import {bankHeight} from './reserve.js';
import {Draw,grass,street,brick,slate,wood,bronze,C,rect,pave,skin,solid,ring,linear} from './mesh.js';
import {paving} from './paved-streets.js';
import {road,gauge,banks,link,span,originWidth} from './layout.js';
const {sin,cos,abs,min,max,hypot,floor}=Math;
// On the west bank, replace one strip of the plain with an oxbow
// depression. Let the water renderer, not a blue patch, define its shore.
function floodplain(add,start,end){
 const W=224,H=Math.ceil((end-start)/2.4),xyz=[],idx=[],color=[],kind=[],uv=[];
 for(let j=0;j<=H;j++){
    const z=start+j*(end-start)/H;
    for(let i=0;i<=W;i++){
       const x=-770+558*i/W,y=bankHeight(x,z);
       const k=Math.min(1,Math.max(0,(2.36-y)/2.376));
       const hue=linear(0x8a9b64),sand=linear(0xbbae83);
       xyz.push(x,y,z);kind.push(grass,0);uv.push(x,z);
       color.push(...hue.map((w,i)=>w+(sand[i]-w)*k));
       const v=j*(W+1)+i;if(i&&j)idx.push(v-W-2,v-1,v-W-1,v-1,v,v-W-1)
    }
 }
 const field=new THREE.BufferGeometry();
 for(let [k,n,a]of [['position',3,xyz],['tint',3,color],['style',2,kind],['uv',2,uv]])
    field.setAttribute(k,new THREE.Float32BufferAttribute(a,n));
 field.setIndex(idx);field.computeVertexNormals();field.name='The oxbow';
 add(field,{role:'oxbow',cast:false,layer:false})
}
export function streets(p){
 const {add}=p;
 p.willowPaving=[];
 const all=gauge.filter(r=>r[0]>=-47&&r[0]<=468);
 const lo=all[0][0],hi=all.at(-1)[0];
 floodplain(add,-hi,-lo);
 const g=new Draw('Halcyon · stone and levees'),field=new Draw('Plain · base'),
 q=new Draw('Willow · footways');
 // The wide outer terrace is replaced by garden plots and streets further in.
 for(let i=1;i<gauge.length;i++){
    const [t,l,r]=gauge[i-1],[T,L,R]=gauge[i];
    const edge=(x,z)=>z< -1857?-1.2:road;
    const H=edge(l,-t),h=edge(L,-T);
    if(t>=-374&&t<1827){
       g.face([l,-t],[L,-T],-1,reachEdge(t),0x5b5455,brick,0,0,reachEdge(T));
       g.face([R,-T],[r,-t],-1,h,0x5b5558,brick,0,0,H);
       for(let [x,u] of [[l,L],[r,R]]){
          if(x===l&&strandZone((t+T)*.5)){
             g.truss([l,reachEdge(t)-.132,-t],[L,reachEdge(T)-.132,-T],.216,.215,0x8b7861,slate);
             continue
          }
          g.beam([x,-t],[u,-T],road-.157,.297,.482,0x998471,slate);
          g.beam([x,-t],[u,-T],1.357,.236,.357,0x514e49)
       }
    }
    for(let s of [-1,1]){
       let x=s<0?l:r,u=s<0?L:R;
       if(t>=-374&&t<1827){
          const w=12.39;
          const maxWalk=q=>s===1?q>300?94:q>-25?165:q>-439?196:q>-802?201:q>-1360?133:64:-41;
          // Behind Willow Quay the old stone landing narrows to a path
          // through the riverside garden instead of a square paved apron.
          const slope=(s,v,x)=>{
             const t=max(0,min(1,max((v-52)/71,(-v-1272)/239)));return s+(x+15.73-s)*t*t*(3-2*t)
          };
          const out=slope(maxWalk(-t),-t,x),next=slope(maxWalk(-T),-T,u);
          const u1=(s===1?Math.max(x+w,out):x+s*w),
           v1=(s===1?Math.max(u+w,next):u+s*w);
          if(s===1&&-t>=78&&-T<=250)p.willowPaving.push([-T,-t,v1,u1]);
          if(s<0&&strandZone((t+T)*.5))lowWalk(g,t,T,l,L);
          else pave(g,[[x,-t],[u,-T],[v1,-T],[u1,-t]],road,0x9b9086,street);
          if(s===-1&&t>=lo&&T<=hi){
             pave(g,[[u1,-t],[v1,-T],[-212,-T],[-212,-t]],road,0x8a9b64,grass);
             pave(g,rect(-span,-T,-770,-t),road,0x8a9b64,grass)
          }else pave(g,[[u1,-t],[v1,-T],[s*span,-T],[s*span,-t]],road,0x8a9b64,grass)
       }
    }
 }
 // A through-river under the threshold bridge. Both retaining walls
 // continue into the inhabited southern reach behind the viewer.
 const [l,r]=banks(0),w=originWidth,u=l-1.08,v=r+1.53;
 g.box((u+v)*.5,road-.514,w*.5,v-u,1.023,w,0x847262,slate);
 pave(g,rect(u,.01,v,w),road+.003,0xb59d86,paving.granite);
 for(let side of [0,w]){
    g.beam([u,side],[v,side],road-.111,.223,.524,0xa79580);
    g.beam([u,side],[v,side],road-.736,.436,.267,0x765b4a);
 }
 for(let i=0;i<=5;i++){
    const x=l+(r-l)*i/5;
    g.box(x,.671,w*.5,3.53,3.694,w+1.03,0x876f59,brick);
    for(let s of [-1,1]){
       g.stick(x,-1,w*.5+s*w*.5,2.875,2.134,0x63584c,slate,9,1.716);
       g.stick(x,1.86,w*.5+s*w*.5,.521,1.73,0xc2ae8d,slate,9,2.1)
    }
    if(i)for(let j=0;j<12;j++){
       const pos=t=>[x-(r-l)/5*(1-t),.537+1.43*sin(t*Math.PI)**.57];
       const [X,H]=pos(j/12),[Z,h]=pos((j+1)/12);
       for(let t of [0,w])g.polygon([[X,H,t],[Z,h,t],[Z,road-.772,t],[X,road-.772,t]],0x9e8b6e,brick);
       g.polygon([[X,H,0],[Z,h,0],[Z,h,w],[X,H,w]],0x665342,slate)
    }
 }
 add(g,{role:'quays'});
 // The pedestrian bridge is a smooth sin² crown with level landings.
 let n=96;
 for(let i=0;i<n;i++){
    const a=link.len*i/n,b=link.len*(i+1)/n;
    const p=(s,v,h=0)=>link.p(s,link.level(s)+h,v);
    const W=link.half;
    q.polygon([p(a,-W),p(a,W),p(b,W),p(b,-W)],0xad9e8d,street);
    q.polygon([p(a,-W,-1.27),p(b,-W,-1.27),p(b,W,-1.27),p(a,W,-1.27)],0x544e53);
    for(let sign of [-1,1]){
       q.polygon([p(a,W*sign),p(a,W*sign,-1.27),p(b,W*sign,-1.27),p(b,W*sign)],0x796457);
       q.truss(p(a,W*sign,-.44),p(b,W*sign,-.44),.286,.237,0x725545,0);
       q.truss(p(a,(W+.153)*sign,-.338),p(b,(W+.153)*sign,-.338),.07,.08,linear(0xffce82,.803),2)
    }
 }
 add(q,{role:'bridge'});
}


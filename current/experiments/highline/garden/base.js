// Geometry shared by the walk mesh, the local plan and the DCC scene.
import {X,N,S,door,ceil} from './floor.js';
import * as T from 'three';
import {Draw,bronze,glow,wood,slate,brick,plant,porcelain,linear} from '../kit.js';
import {cuts} from '../plan.js';
import {curve,market,grove,rail,well,road,court,apex,middle,top,middleY,ground,threshold,bridgeY} from './plan.js';
export const colours={
 limestone:0xe1c8a1,sand:0xcda379,stone:0xad8d74,sandstone:0xb98261,base:0x68585a,
 warm:0xce7945,ochre:0xc26f42,brick:0xa3553e,wine:0x843333,copper:0xac7448,brass:0xdaac6a,
 gunmetal:0x273839,verdi:0x33514b,green:0x3a645b,sea:0x5c8284,coal:0x273641,
 tile:0x305b59,pine:0x2d4e52,ocean:0x3f6d7a,porcelain:0xf3dec4,cast:0x223f42,roof:0x43595d,
 honey:linear(0xffcf80,1.547),shade:0x72534a,pebble:0xb29a86,halo:linear(0xffcc83,2.843)
};
const C=colours;
const {cos,sin,PI,hypot,min,max}=Math;
export const rect=(l,t,r,b)=>[[l,t],[r,t],[r,b],[l,b]];
export function pave(g,P,y,c,k=slate,tag=0,holes=[]){
 const vectors=loop=>loop.map(([x,z])=>new T.Vector2(x,z));
 const ix=T.ShapeUtils.triangulateShape(vectors(P),holes.map(vectors));
 if(holes.length)P=P.concat(...holes);
 for(const loop of ix){
    const vs=loop.map(j=>[P[j][0],typeof y==='function'?y(...P[j]):y,P[j][1]]);
    const [[x,a,z],[u,b,v],[s,d,w]]=vs;
    if((u-x)*(w-z)-(v-z)*(s-x)>0)vs.reverse();
    g.polygon(vs,c,k,tag)
 }
}
export function skin(g,P,y,Y,c,k=brick){
 for(const [a,b,i]of cuts(P))g.face(a,b,y,Y,c,k,i*.34771)
}
export const block=(g,P,y,Y,c,k=brick,t=c)=>{
 skin(g,P,y,Y,c,k);pave(g,P,Y,t,slate)
};
export function abutment(g){
 const {x,z,b}=market;
 const n=22;
 for(let j=0;j<n;j++){
    const a=z+j*(road.north-z)/n,h=z+(j+1)*(road.north-z)/n;
    const p=bridgeY(x,a),q=bridgeY(x,h);
    const point=(s,Z,Y)=>[x+s*b,Y,Z];
    g.polygon([point(-1,a,p),point(-1,h,q),point(1,h,q),point(1,a,p)],C.sand,slate);
    for(const s of [-1,1]){
      g.polygon([point(s,a,p-.351),point(s,a,p),point(s,h,q),point(s,h,q-.351)],C.cast);
      for(let u of [.19,.254])g.truss([x+s*(b-u),p+.002,a],[x+s*(b-u),q+.002,h],.041,.012,C.brass,bronze);
      g.truss([x+s*(b-.031),p-.027,a],[x+s*(b-.031),q-.027,h],.218,.21,C.limestone,slate);
      g.truss([x+s*(b-.047),p+1.082,a],[x+s*(b-.047),q+1.082,h],.076,.057,C.brass,bronze);
      g.truss([x+s*(b-.047),p+.226,a],[x+s*(b-.047),q+.226,h],.061,.044,C.cast);
      const j2=j%5===1;
      g.stick(x+s*(b-.047),p+.062,a,1.026,j2?.067:.021,C.cast,0,j2?8:5);
      if(j2)g.stick(x+s*(b-.047),p+.967,a,.166,.081,C.brass,bronze,8,.049);
    }
 }
}
export function foundations(add,L){
 const g=new Draw('Primrose · stonework'),r=new Draw('Primrose · west threshold');
 const e=-342,c=curve.map(([x,z])=>[max(x,e),z]);
 const trench=rect(well.l,well.t,well.r,well.b);
 pave(g,c.slice(0,-1),ground,C.pebble,slate,0,[trench]);
 pave(g,trench,well.y,C.coal);
 skin(g,trench.reverse(),well.y,ground,C.base);
 // Vertex corresponding to the south bevel falls on the clipping line.
 // Regenerate this side as one-metre strips with exact park seam samples.
 const X0=grove.x;
 const l=z=>z< -408.83?X0:X0+(z+408.83);
 const seams=[];
 for(let z=road.north;z<=-409;z++)seams.push(z);
 seams.push(-408.83,-408,-407,-406,-405,-404);
 for(let j=1;j<seams.length;j++){
   const z=seams[j-1],Z=seams[j];
   for(let x=X0;x<e;x++){
      const P=[[max(x,l(z)),z],[max(x+1,l(z)),z],[max(x+1,l(Z)),Z],[max(x,l(Z)),Z]];
      if(x+1<=l(z))continue;
      pave(r,P,threshold,C.pebble,slate)
   }
 }
 for(const [a,b,i]of cuts(curve)){
    if(i===curve.length-1)continue;
    const n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/1.6);
    const p=f=>[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])];
    for(let j=0;j<n;j++){
       const A=p(j/n),B=p((j+1)/n);
       g.face(A,B,-4.032,threshold(...A),C.base,brick,1,0,threshold(...B))
    }
 }
 abutment(g);
 // A broad drainage channel still separates the hall from the winter garden.
 g.box(-325,3.482,-531.455,69.91,.391,4.91,0x1c5155);
 g.cap(rect(-383.87,-533.91,-289,-529),3.833,0x164f5a,9,.27);
 for(const [a,b,j]of cuts(court)){
    if(j===0||j===6){
       const sign=j===0?-1:1,p=[X+sign*door,a[1]],q=[X-sign*door,a[1]];
       g.face(a,p,-2,top-.026,C.sandstone,brick,j*.46);
       g.face(q,b,-2,top-.026,C.sandstone,brick,j*.76);
       g.face(p,q,ceil,top-.026,C.sandstone,brick,j*.388)
    }else g.face(a,b,-2,top-.026,C.sandstone,brick,j*.321)
 }
 pave(g,court,top-.026,C.stone,slate);
 block(g,apex,-2,top,C.sandstone,brick,C.pebble);
 block(g,middle,-2,middleY,C.sandstone,brick,C.pebble);
 add(g,{solid:true,role:'city garden podium'});
 add(r,{solid:true,role:'lake apron'})
}

import {loftPlan} from './lofting-plan.js';
import {weighShell} from './weigh-shell.js';
import {streetBed} from './ward-streets.js';
import {seamRoofs} from './seam-roofs.js';
import {counterweightBlocks} from './counterweight-blocks.js';
import {sunfoldLots} from './sunfold-roofs.js';
import {blockMill} from './block-mill.js';
import {fallRail} from './upper-water-plan.js';
import {bellWorks} from './bellows.js';
import {rivetLots} from './iron-yard.js';
import {shopWindows} from './shop-windows.js';
import {opaque} from './north-visibility.js';
import {piers} from './waterfront-plan.js';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
const {sin,cos,max,min,abs,PI,hypot}=Math;
const palettes={
 core:[0x435770,0x76493f,0x445576,0x836657,0x51516e],
 rivet:[0x794639,0x533e44,0x5d3734,0x4c535b,0x745242],
 bloom:[0x345857,0x40636c,0x40606c,0x2f5450,0x416868],
 shift:[0x364a74,0x514f77,0x353b66,0x584269,0x485878]
};
// Repeat structural rules, not entire buildings. The same footprint is passed
// to the solid index before any of its upper setbacks are generated.
export function cityBlocks(kit){
 const fronts=shopWindows(kit);
 const batches=new Map(),wall=opaque(kit.scene);
 const screens=(loop,low,high)=>{
   for(let i=0;i<loop.length;i+=2)wall(loop[i],loop[i+1],low+.024,high-.024)
 };
 for(const b of kit.api.lots){
   const cell=Math.floor(b.i/3)+4*Math.floor(b.j/3);
   if(!batches.has(cell))batches.set(cell,[new Press(),new Press(),new Press()]);
   const [h,q,g]=batches.get(cell),z=b.z,x=b.x,s=b.ward.light;
   if(b.use==='atrium'){
     if(b.i===3){
       weighShell(kit)
     }
     continue
   }
   if(b.use!=='block')continue;
   if(b.id===71){bellWorks(kit,{b,h,q,g,screens,base:y+5.48,top:y+b.h,c:0x73423e,accent:0xff9859,trim:copper});continue}
   const loft=loftPlan(b);
   kit.polygon(loft?.core??b.footprint,.46,'building '+b.id);
   // Contact under the plinth is strongest on the shaded (east) foot.
   // Place it before the shop light pools so windows still cast light.
   for(let side=0;side<4;side++){
      const a=b.footprint[side*2],B=b.footprint[side*2+1];
      const length=hypot(B[1]-a[1],B[0]-a[0]);
      const wide=side===1?8.8:side===2?7.14:5.89;
      kit.shadow((a[0]+B[0])*.5,(a[1]+B[1])*.5,length*.863+1.37,wide,side*PI*.5,.68)
   }
   const seed=stream(b.key),family=palettes[b.zone];
   const c=family[Math.floor(seed()*family.length)],top=y+b.h;
   const base=y+5.48;
   const glass=b.zone==='bloom',crane=b.zone==='rivet',station=b.zone==='shift';
   const accent=crane?0xff9864:glass?0xabffd3:station?0xa1d7ff:0xffe2ac;
   const trim=crane?copper:glass?0x6faaa4:station?0x9a9bc1:brass;
   if(!fronts.base(b,h,q)){
     h.podium(b.footprint,y-.09,5.54,iron,slate,concrete);
     screens(b.footprint,y-.09,y+5.45)
   }
   h.rim(b.footprint,base-.34,.357,.43,trim);
   h.rim(loft?.core??b.footprint,y+.229,.462,.181,0x413e49,concrete);
   const mill=blockMill({b,h,q,g,screens,base,top,c,accent,trim});
   if(crane)rivetLots(mill);
   else if(glass)sunfoldLots(mill,kit);
   else if(station)seamRoofs(kit,mill);
   else counterweightBlocks(kit,mill);
   for(let side=0;side<4;side++){
     const a=loft&&side===2?loft.V:b.footprint[side*2],B=loft&&side===1?loft.L:b.footprint[side*2+1],m=(a[0]+B[0])/2,n=(a[1]+B[1])/2;
     const len=hypot(a[0]-B[0],a[1]-B[1]);
     const yaw=[Math.PI,Math.PI*.5,0,-Math.PI*.5][side];
     const c1=sin(yaw),c2=cos(yaw);
     const pt=(u,v)=>[m+u*c2+v*c1,n-u*c1+v*c2];
     const j=pt(0,.91);
     kit.pool(...j,side%2?accent:s,len*.47,7.3,.4);
     fronts(b,side,{h,q,a,B,m,n,len,yaw,pt,accent,s,trim})
   }
 }
 for(const [i,[h,q,g]]of batches){
   kit.add(h,'roof lots '+i);
   kit.add(q,'plinths '+i,166);
   kit.add(g,'Sunfold roofs '+i,492,true)
 }
}
export function groundWorks(kit){
 const h=new Press(),w=new Press(),detail=new Press();
 const {n,s,l,r}=bounds;
 // A lighted promenade around the full edge, with an opening for Clock Pass.
 const [L,R]=piers;
 streetBed(kit,h);
 for(const [a,b] of [[l,L],[R,r]]){
   h.box((a+b)/2,y+.339,s,b-a,.677,.184,slate,concrete);
   h.lamp((a+b)/2,y+.911,s,b-a,.055,.085,ivory,1.113)
 }
 for(const [start,end] of [[l,fallRail.c-fallRail.half],[fallRail.c+fallRail.half,r]]){
   h.box((end+start)*.5,y+.293,n,end-start,.584,.19,slate,grate);
   h.lamp((end+start)*.5,y+1.041,n,end-start,.094,.117,pearl,.944)
 }
 for(const X of [l,r]){
   h.box(X,y+.31,(n+s)/2,.177,.641,s-n,iron);
   h.lamp(X,y+1.086,(n+s)/2,.123,.047,s-n,ivory,.947)
 }
 for(let j=0;j<4;j++){
   const p=j===0?l:j===1?r:j===2?n:s,off=j<2?n:l,length=j<2?s-n:r-l;
   for(let i=0;i<=length;i+=4.04){
     const x=j<2?p:off+i,z=j<2?off+i:p;if(z===s&&x>=L&&x<=R||j===2&&abs(x-fallRail.c)<fallRail.half+.117)continue;
     detail.box(x,y+.684,z,.113,1.156,.113,brass)
   }
 }
 for(const ch of channels){
   const {x,z,w:width,d,bridges,tone}=ch;
   h.box(x,y+.046,z,width,.086,d,0x2c685a,water);
   for(const X of [x-width*.5,x+width*.5]){
      let first=z-d/2;
      // Stops are listed from the island towards the far bank. Lay the
      // rail in increasing world Z so no span closes a real bridge.
      for(const stop of [...bridges].sort((a,b)=>a-b).concat(z+d/2+bridgeHalf)){
        const last=stop-bridgeHalf;
        h.box(X,y+.248,(last+first)/2,.25,.47,last-first,slate);
        h.box(X,y+1.086,(last+first)/2,.097,.109,last-first,copper);
        h.lamp(X,y+.971,(last+first)/2,.087,.033,last-first,tone,1.12);
        for(let Z=first;Z<last+.03;Z+=2.715){
          detail.box(X,y+.655,Z,.117,1.07,.124,tin)
        }
        first=stop+bridgeHalf
      }
   }
   for(const Z of bridges){
     h.box(x,y+.097,Z,width+.23,.041,bridgeHalf*2,iron,grate);
     for(const a of either){
       h.box(x,y+.639,Z+a*bridgeHalf,width+.314,1.057,.168,iron,grate);
       h.lamp(x,y+1.195,Z+a*bridgeHalf,width+.29,.079,.174,tone,1.447);
       for(let j=-3;j<=3;j++)detail.box(x+width*.122*j,y+.101,Z+a*bridgeHalf*.62,.08,.067,2.188,brass)
     }
   }
   for(const a of either){
     h.box(x,y+.369,z+a*d/2,width,.733,.197,slate)
   }
 }
 // Ground-level tunnel through the central vault of the old line 11.
 for(let j=1;j<4;j++){
   const A=gatePoints[j-1],B=gatePoints[j];
   const p=(a,w)=>[a[0]+w,y-.019,a[1]];
   const thickness=gateHalf;
   if(j===1)h.q(p(A,-thickness),p(A,thickness),p(B,thickness),p(B,-thickness),slate,paving);
   for(const dir of either){
     const a=p(A,dir*thickness),b=p(B,dir*thickness);
     if(j>1)for(const [H,wd,ht,col,k] of [[.314,.196,.657,iron,grate],[1.073,.11,.076,brass,metal],[.88,.083,.037,lit(ivory,1.424),light]]){
       const pt=v=>[v[0],y+H,v[2]];h.beam(pt(a),pt(b),ht,wd,col,k)
     }
     const a0=p(A,dir*1.566),b0=p(B,dir*1.566);
     for(const v of [a0,b0])v[1]+=.035;
     h.beam(a0,b0,.028,.071,lit(0x98daff,1.573),light)
   }
 }
 for(let z=-529.683;z> -557;z-=3.53){
    const X=passage(z);
    for(const a of either){
       h.box(X+a*2.311,y+2.144,z,.182,4.31,.181,brass);
       h.lamp(X+a*2.209,y+1.851,z,.054,2.972,.048,pearl,1.46);
       for(let k=0;k<4;k++)h.lamp(X+a*1.631,y+.014,z-k*.17,.347,.029,.067,ivory,1.291)
    }
    h.box(X,y+4.28,z,4.8,.196,.233,iron);
    h.lamp(X,y+4.155,z,2.62,.061,.136,ivory,1.201);
    kit.pool(X,z,pearl,3.53,4.27,.75)
 }
 kit.add(h,'clock passage and drainage');
 kit.add(detail,'balustrades',189)
}

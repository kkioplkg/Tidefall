import * as T from 'three';
import {eastFan} from './east-fan.js';
import {ternBeacon} from './tern-beacon.js';
import {parkPiers} from './park-piers.js';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
import {pavilion as soundShell} from './north-plan.js';
import {shore,lake,shoreline,isles,ternPier,lakePier,onLakePier,inWater} from './waterfront-plan.js';
import {meadow} from './shore-meadow.js';
const m=lake.n,willow=0x4e9169,green=0x276a56,teal=0x4ddbc1,salt=0xccdbcf,moss=0x306856,
 warm=0xffb561,coral=0xe57157,lawn=19,rock=0x51665e,wood=0x784537;
const {floor}=Math;
const vec=(p,h=0)=>[p[0],y+h,p[1]];
const cap=(h,a,b,r,p,c,t)=>h.q(vec(a,r),vec(b,r),vec(b,p),vec(a,p),c,t);
function patch(h,a,b,c,d,r,s,tint,kind){
  h.q(vec(a,r),vec(b,r),vec(c,s),vec(d,s),tint,kind)
}
import {blondeWater} from './shore-amber.js';
import {willowWalk,parkTree,deckFront} from './willow-walk.js';
import {tideGardens} from './tide-gardens.js';
import {moonCourt} from './moon-garden.js';
import {reserve} from './lake-islets.js';
import {tree} from './lake-grove.js';
export function seat(kit,h,d,x,z,a,shell=false){
 kit.api.benches.push({x,z,a,shell});
 const flat=(u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)];
 kit.polygon([flat(-1.496,-.38),flat(1.496,-.38),flat(1.496,.38),flat(-1.496,.38)],.364,'lakeside bench');
 h.place(x,y,z,a,()=>{
   for(let i=-1;i<=1;i++){
      h.box(0,.473,i*.192,3.012,.113,.163,0xb27a4f,timber);
      h.box(0,.72+i*.113,-.335,3.012,.092,.112,wood,timber)
   }
   for(let s of either){
      h.box(s*1.192,.215,0,.142,.432,.57,ink);
      h.box(s*1.192,.603,-.313,.13,.647,.111,brass)
   }
   h.lamp(0,.316,.154,2.493,.043,.056,ivory,.816)
 });
 kit.pool(x,z,warm,3.14,2.73,.672);
 if(!shell){
    kit.shadow(x,z,2.69,.917,-a,.841);
    kit.shadow(...flat(.11,-.179),2.021,1.461,-a,.566);
    for(const s of either)kit.shadow(...flat(s*1.192,0),.518,.743,-a,.983)
 }
}
function jetty(kit,h,d){
 const {x,foot,tip,w}=lakePier;
 const length=foot-tip;
 h.box(x,y-.129,foot-length*.5,2*w,.41,length+.081,0x6b453b,timber);
 h.box(x,y-.169,tip+3.099,11.586,.526,10.47,0x604843,timber);
 for(let k=0;k<149;k++){
    const z=foot-.133-k*.242,wide=z<tip+8.14;
    d.box(x,y+.075,z,wide?11.51:4.436,.049,.222,[0x664137,0x835140,0x694939,0x72473c][k%4],timber)
 }
 for(const a of either){
    const U=x+a*w;
    h.box(U,y+.162,tip+21.227,.169,.274,25.4,pine);
    h.lamp(U,y+.294,tip+21.227,.17,.039,25.4,ivory,1.091);
    for(let j=0;j<8;j++){
       const v=tip+8.224+j*3.6;
       if(a<0&&j===5)ternBeacon(kit,h,d,U,v,0);
       else{
       h.cylinder(U,y+.61,v,.144,1.323,0x49343a,metal,8);
       h.cylinder(U,y+1.153,v,.181,.198,lit(milk,1.827),light,8);
       h.cylinder(U,y+1.311,v,.195,.122,brass,metal,8);
       }
       if(j!==7)d.trim([U,y+.883,v],[U,y+.883,v+3.61],.054,brass)
    }
    for(let j=0;j<5;j++){
       if(a>0&&j===2)continue;
       const v=tip-1.985+j*2.618;
       h.box(x+a*5.683,y+.374,v,.259,1.457,.271,tin);
       h.lamp(x+a*5.683,y+1.016,v,.307,.214,.31,ivory,1.09)
    }
    if(a<0)h.box(x+5.683*a,y+.823,tip+3.24,.057,.061,10.363,brass);
    else for(let s of either)h.box(x+5.683*a,y+.823,-679.749+s*3.929,.057,.061,2.651,brass);
    h.box(x+4.036*a,y+.579,tip+8.216,3.57,1.008,.162,pine);
    h.lamp(x+4.036*a,y+1.106,tip+8.216,3.62,.054,.169,warm,.891);
    kit.pool(x+3.941*a,tip+1.287,ivory,4,6,.81)
 }
 h.box(x,y+.18,tip-2.076,11.614,.29,.177,wood,timber);
 h.lamp(x,y+.314,tip-2.076,11.617,.043,.183,0x91efff,1.381);
 for(let j=-5;j<=5;j++){
   h.box(x+j*.732,y+.132,tip-.783,.047,.069,j%5?.253:.51,brass)
 }
 kit.pool(x,foot-8,ivory,7.4,13.11,.841)
}
const milk=0xffe3b0,pine=0x2a594e;
function pavilion(kit,h,d,g){
 const {x,z}=soundShell;
 // An open music shell, with the shore-facing lower third left clear.
 const p=(r,a,H)=>[x+r*cos(a),y+H,z+r*sin(a)];
 for(let j=0;j<12;j++){
    const a=tau*j/12,b=tau*(j+1)/12;
    const c=p(10.71,a,6.48+1.288*sin(a)),A=p(10.71,b,6.48+1.288*sin(b)),B=p(2.58,b,8.61),C=p(2.58,a,8.61);
    h.trim(c,A,.34,copper);h.trim(c,C,.23,brass);
    h.trim(B,C,.247,lit(ivory,1.78),light);
    g.q(c,A,B,C,0x33896e,clear);
    const R=p(10.37,a,5.531+1.288*sin(a));
    h.trim(R,p(10.37,b,5.531+1.288*sin(b)),.077,lit(teal,1.823),light);
    h.trim(R,c,.118,brass);
    if(j===1||j===2||j===3||j===5||j===7||j===9||j===11)continue;
    const P=p(8.751,a,0),Q=p(8.751,a,3.6);
    h.trim(P,Q,.289,copper);
    h.trim(Q,c,.221,copper);
    h.trim(Q,p(6.221,a,7.58),.154,tin);
    kit.solid(P[0],P[2],.362,.362,.396,'wind harp')
 }
 for(let k=0;k<41;k++){
   const a=tau*k/41,pt=p(2.57,a,8.527),L=1.94+1.413*(.5+.5*cos(5*a));
   d.cylinder(pt[0],pt[1]-L*.5,pt[2],.049,L,brass,metal,7);
   d.cylinder(pt[0],pt[1]-L,pt[2],.067,.152,lit(milk,1.81),light,7)
 }
 for(let i=0;i<4;i++){
   const a=PI+.164+(i+.5)*PI*.219;
   seat(kit,h,d,x+6.213*cos(a),z+6.213*sin(a),-a-PI/2,true)
 }
 kit.pool(x,z,ivory,15,12,.89);
 sign(h,'reed',x,y+6.574,z+10.574,4.167,0,2.45)
}
export function lakeGarden(kit){
 kit.api.benches=[];
 const h=new Press(),g=new Press(),d=new Press();
 let chain=0;
 const roots=[],N=lake.n,hub=[lake.x,y+.001,lake.z],rng=stream(stamp(kit.api.seed,23,716));
 for(let i=0;i<N;i++){
    const pt=(n,t)=>shore(i+n,t),a=pt(0,0),b=pt(1,0);
    const k0=h.v.length/3;
    h.point(hub,0x236f73,water,58,-1);
    h.point(vec(a,.001),0x236f73,water,0,-1);
    h.point(vec(b,.001),0x236f73,water,0,-1);
    h.f.push(k0,k0+1,k0+2);
    // Keep the stone at the actual waterline. A level cap extending
    // inland would cut a dark stripe through the turf and the flower beds.
    patch(h,a,b,pt(1,.289),pt(0,.289),-.006,.007,rock,concrete);
    h.plane(vec(pt(0,.051),.014),vec(pt(1,.051),.014),vec(pt(1,5.781),.008),vec(pt(0,5.781),.008),green,lawn,
      [[i,5.73],[i+1,5.73],[i+1,0],[i,0]]);
    const A=pt(0,8.08),B=pt(1,8.08),end=chain+hypot(A[0]-B[0],A[1]-B[1]);
    h.plane(vec(pt(0,5.78),.017),vec(pt(1,5.78),.017),vec(pt(1,10.381),.017),vec(pt(0,10.381),.017),
           0x987963,41,[[chain,-2.3],[end,-2.3],[end,2.3],[chain,2.3]]);
    chain=end;
    h.plane(vec(pt(0,10.381),.01),vec(pt(1,10.381),.01),vec(pt(1,14.212),.002),vec(pt(0,14.212),.002),moss,lawn,
      [[i,0],[i+1,0],[i+1,3.83],[i,3.83]]);
    const inside=pt(0,5.827),outside=pt(0,10.331);
    h.strip(inside,pt(1,5.827),y+.028,.052,.106,brass);
    h.strip(outside,pt(1,10.331),y+.031,.055,.073,iron);
    if(i%2===0)d.strip(inside,pt(.464,5.827),y+.06,.024,.077,lit(ivory,1.02),light);
    if(i%4===0)kit.pool(inside[0],inside[1],i%16?ivory:teal,5.56,5.126,.5);
    if((i<89||i>117)&&i%7===0&&i!==154&&(i<139||i>150)&&abs(a[0]-lakePier.x)>6){
       const [u,v]=pt(0,5.131);
       h.box(u,y+.69,v,.119,1.338,.115,brass);
       h.lamp(u,y+1.324,v,.168,.206,.163,milk,2.448);
       h.box(u,y+1.512,v,.23,.207,.229,pine);
       kit.solid(u,v,.131,.131,.298,'path light')
    }
    if(i%4!==1&&(i<139||i>150)&&abs(a[0]-lakePier.x)>6&&abs(a[0]+177)>6){
       for(let j=0;j<4;j++){
          const di=.07+.26*j,off=.101+rng()*1.555;
          const [u,v]=pt(di,off);
          const sz=.475+rng()*.552;
          if(off+sz*.56>deckFront(i+di))continue;
          if(v< -812&&abs(u-ternPier.x)<2.796)continue;
          roots.push([i,u,v,sz,stamp(263,i,j),j===2])
       }
    }
    if(i%6===0&&(i<139||i>150)&&abs(a[0]-lakePier.x)>7){
       const u=pt(.284,-.352);
       h.sphere(u[0],y+.061,u[1],rng()*.683+.511,rock,concrete,7,.516,1.31)
    }
 }
 const stands=[];
 for(let j=0;j<2;j++){
   for(let i=j;i<N;i+=j?4:5){
     const pad=j?12.28:2.84,pt=shore(i+rng()*.741,pad),[u,v]=pt;
     if(abs(u-lakePier.x)<7.564||abs(u+177)<7.412||u> -111.94||u< -245||v< -856||abs(v+702)<4||abs(v+834)<4||hypot(u+129,v+855)<18||hypot(u+212,v+863)<12||inWater(u,v,.42))continue;
     const group=parkTree(i,j,rng());
     if(!group)continue;
     const sz=group.size;
     if(v< -822&&v> -849&&abs(u-ternPier.x)<3.94)continue;
     tree(kit,u,y+.021,v,sz,stamp(76813,j,i),group.red,group.willow,group.tone);
     kit.solid(u,v,sz*.112,sz*.106,.331,'park grove');stands.push({x:u,z:v,r:sz*.5});
     if(i%3===0)kit.pool(u,v,i%2?teal:warm,4.417,4.771,.575)
   }
 }
 eastFan(kit,h,d);blondeWater(kit);reserve(kit);willowWalk(kit);tideGardens(kit);moonCourt(kit);
 for(let i of [4,13,23,32,56,64,71,81,102,113,121,138,155,168,186]){
    const [u,v]=shore(i,i===168?12.471:11.91);
    if(i>89&&i<117||stands.some(o=>hypot(o.x-u,o.z-v)<2.412)||u> -112||v< -854)continue;
    seat(kit,h,d,u,v,Math.atan2(lake.x-u,lake.z-v))
 }
 // Keep timber, nail heads and all the pier rails in the same two
 // existing batches. Reserve the high bit for the two landings only.
 const layer=fn=>{
    const i=h.attr.length,j=d.attr.length;
    fn(kit,h,d);
    for(let k=i+3;k<h.attr.length;k+=4)h.attr[k]+=128;
    for(let k=j+3;k<d.attr.length;k+=4)d.attr[k]+=128
 };
 layer(jetty);pavilion(kit,h,d,g);layer(parkPiers);
 kit.api.lake={shoreline,trees:stands,length:chain};
 kit.add(h,'Starmere · embankment');kit.add(g,'Starmere · wind shell',367,true);
 meadow(kit,roots);
 kit.add(d,'Starmere · larch pier',137)
}

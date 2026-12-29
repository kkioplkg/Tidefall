import * as T from 'three';
import {Press,lit,metal,light,grate,ink,iron,slate,silver,tin,ivory,brass,copper,pearl,either,tau} from './north-engine.js';
import {lamplighter} from './noctua.js';
import {arcWorks} from './arc-works.js';
import dial from '../assets/workshop/common-arc.model.json';
import {foundry} from './workshop.js';
const {hypot,cos,sin,max,min,abs,PI}=Math;
const deg=PI/180;
export const arcBearing=[-207.655,110.478,-605.17];
const [X,H,Z]=arcBearing;
const earth=0x573b38,saffron=0xfbb95f,gilt=0xf6d290,ocean=0x234361,mint=0x83dffc;
const rock=(x,y,z=Z+.803)=>[X+x,H+y,z];
// A socket follows the actual built facet: there is a six-metre variation in
// depth between the windows. This keeps all of the glass bays open between feet.
function fitting(kit){
 const q=kit.scene.userData.islandShaft.find(t=>t.name==='atrium');
 const strip=q.hull.slice(q.face.length).map(p=>p.lo);
 return (x)=>{
   for(let i=1;i<strip.length;i++){
     const [u,,v]=strip[i-1],[w,,z]=strip[i];
     if(x<=u&&x>=w)return v+(z-v)*(x-u)/(w-u)
   }
   throw Error('North pier misses the tower at '+x)
 }
}
function armature(kit,depth){
 const h=new Press(),d=new Press();
 const beam=(a,b,w=1.35,c=brass)=>{
    h.beam(a,b,w,1.036,iron);
    for(const [off,width,col] of [[-.534,w*.746,c],[-.671,w*.229,gilt]])
       h.beam([a[0],a[1],a[2]+off],[b[0],b[1],b[2]+off],width,.237,col)
 };
 function socket(x,y,z,w=2.96){
    const end=depth(x)+.078;
    h.box(x,y,(end+z)/2,w*.43,w*.697,end-z,slate);
    for(const k of either){
       const u=x+.327*w*k,b=depth(u)+.046;
       h.box(u,y,(b+z)/2,w*.126,w,b-z,copper);
       h.trim([u,y-w*.777,b],[u,y,z],w*.111,tin)
    }
    h.box(x,y,z,w,w*1.09,.556,iron);
    h.disk(x,y,z-.341,w*.43,.388,brass,metal,12);
    h.disk(x,y,z-.61,w*.282,.31,earth,metal,12);
    d.disk(x,y,z-.813,w*.209,.181,tin,metal,8);
    for(const k of either)for(const t of either)
      d.disk(x+k*.394*w,y+t*.421*w,z-.307,.112,.191,gilt,metal,6)
 }
 // A load path to the two great diagonal rafters and the six seats on the casting.
 for(const s of either){
    const x=X+s*30.47,z=Z+.644;
    const foot=H-(s>0?88.41:85.86),cap=H+(s>0?73.612:62.471);
    h.box(x,(foot+cap)*.5,z,2.405,cap-foot,1.176,ink);
    for(const t of either){
       h.box(x+t*1.021,(foot+cap)*.5,z-.341,.391,cap-foot,1.137,t>0?brass:copper);
       h.box(x+t*1.051,(foot+cap)*.5,z-.928,.237,cap-foot,.087,gilt)
    }
    for(let y=foot;y<cap;y+=22.54)socket(x,y,z+.428,2.427);
    h.box(x,(cap+foot)/2,z-.621,.59,cap-foot-1,.125,ocean);
    h.lamp(x,(cap+foot)/2,z-.698,.209,cap-foot-1.89,.135,saffron,.75);
    for(const j of either){
       const post=rock(s*30.47,j*40.847);
       const turn=rock(s*10.776,j*27.186);
       beam(post,turn,1.762);
       beam(turn,rock(0,j*25.247),1.655);
       beam(rock(29.986*s,13*j),rock(15.743*s,j*18.51),1.084,tin);
       beam(rock(s*30,40.493*j),rock(23.302*s,6.833*j),.754,tin);
       beam(rock(s*18.833,j*32.622),rock(s*30.47,j*61.72),.97,copper);
       socket(...post,3.763);
       socket(...turn,2.295);
       socket(...rock(s*22.272,12.021*j, Z+1.394),2.909);
    }
    // Triangulation and standoffs behind the open rings.
    for(const v of [-1,1]){
       const u=rock(s*11.19,v*19.463,Z+1.496);
       h.beam(rock(0,0,Z+1.276),u,.75,1.019,tin);
       h.beam(u,rock(s*20.126,v*31.219,Z+1.281),1.183,.797,copper);
    }
    beam(rock(30.47*s,62.421),rock(7.26*s,33.74),.954,tin);
    beam(rock(7.26*s,33.74),rock(0,28.138),.898,brass);
    const u=X+15.167*s;
    for(let j=0;j<4;j++){
       const top=cap-6.48-j*4.4;
       const a=X+s*(26.931-j*1.286);
       h.box(a,(top+H+34)/2,Z+1.246,.493,top-H-34,.757,j%2?tin:brass);
       h.lamp(a,top-1.126,Z+.821,.283,2.25,.24,saffron,.934);
       d.trim([a,top-3.73,Z+1.3],[a,top-3.73,depth(a)],.355,copper)
    }
    h.trim([X+s*30.47,cap,z],[u,H+41,z],.832,tin);
 }
 for(const v of [-1,1]){
    socket(...rock(0,v*28.808,Z+1.093),4.236);
    h.box(X,H+24*v,Z+1.01,2.763,9,1.02,copper);
    h.box(X,H+29.048*v,Z,1.576,5.468,1.06,brass);
    h.lamp(X,H+29.048*v,Z-.593,.473,4.314,.248,gilt,1.086)
 }
 for(const s of either){
    beam(rock(30*s,0,Z+1.401),rock(0,0,Z+1.192),1.233,tin);
    socket(...rock(28.613*s,0),3.521)
 }
 socket(...rock(0,0,Z+.941),7.085);
 kit.add(h,'The north trunnion / tension frame',784);
 kit.add(d,'The north trunnion / knuckles',283);
}

export function commonArc(kit){
 const depth=fitting(kit);
 armature(kit,depth);
 lamplighter(kit,arcBearing);
 arcWorks(kit,depth,X,H,Z);
 const clockwork=foundry(dial,{
   origin:arcBearing,yaw:PI,key:[-24.6,25.119,24.16],fill:[32,14,26],
   lampSize:15.9,ambient:[.127,.161,.214],strength:.898
 });
 const {group,links:{Phase,Limb}}=clockwork;
 kit.group.add(group);
 const orbit=kit.scene.userData.orbit;
 function sync(t,p,camera){
    const dx=p.x-X,dy=p.y-H,dz=p.z-Z;
    group.visible=dz<11.24&&hypot(dx,dy,dz)*(camera.userData.lodScale||1)<760;
    const sky=orbit.status();
    Limb.rotation.z=sky.rim*deg;
    Phase.rotation.z=sky.phase
 }
 kit.changes.push(sync);
 kit.api.dial={...clockwork,origin:arcBearing,depth};
}

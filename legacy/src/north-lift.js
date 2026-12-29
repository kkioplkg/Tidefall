import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
import {glassLift,arcDeck} from './north-plan.js';
const clamp=v=>min(1,max(0,v));
const ease=v=>(v=clamp(v),v*v*(3-2*v));
const mix=(a,b,v)=>a+(b-a)*v;
export function backLift(kit){
 const {x,z,exit}=glassLift;
 const tower=kit.scene.userData.observatory;
 const deck=tower.halls.deck,upper=deck.y;
 const h=new Press(),g=new Press(),d=new Press(),c=new Press(),cg=new Press();
 const low=y,high=upper,distance=high-low;
 const lo=low+.016,hi=high+.016,mid=arcDeck.y;
 // The rail on the west side of the cage is open to both landings.
 kit.solid(x+.114,z,3.49,3.538,.405,'Meridian north lift');
 const passage=deck.gangway;
 deck.gangway=(u,v)=>passage(u,v)&&!(abs(u-x-.114)<2.16&&abs(v-z)<2.135);
 for(const a of either){
    const v=z+a*1.643;
    h.box(x+1.439,(lo+hi)/2+1.779,v,.55,distance+4.754,.429,slate);
    h.box(x+1.745,(lo+hi)/2+1.73,v,.146,distance+4.53,.291,brass);
    h.lamp(x+1.843,(lo+hi)/2+1.799,v,.069,distance+4.46,.151,ivory,1.913);
    h.box(x-1.515,(lo+hi)/2+1.767,v,.246,distance+4.657,.291,brass);
    h.lamp(x-1.693,(lo+hi)/2+1.735,v,.112,distance+4.632,.243,0xffc475,2.014);
    h.cylinder(x+.715,(lo+hi)/2+1.527,v,.053,distance+4.201,ink,metal,7);
    for(let k=1;k<30;k++){
      const yy=mix(lo,hi,k/30);
      h.box(x,yy,v,3.225,.169,.191,iron);
      h.box(x+1.52,yy,z,.321,.334,3.643,tin);
      h.trim([x+1.52,yy,v],[x+1.52,yy+distance/30,z-a*1.643],.211,copper);
      d.lamp(x-1.737,yy,v,.143,.313,.567,k%3?ivory:blue,2.143)
    }
 }
 for(const u of [lo,mid,hi]){
    // An open shaft at the intermediate stop allows the existing express
    // to run straight through. Nothing projects into the path of the car.
    const works=u===mid;
    if(works)h.box(x-1.754,u-.167,z,.374,.34,3.84,iron);
    else
    h.box(x,u-.32,z,3.768,.624,3.801,iron);
    h.box(x-1.643,u+2.923,z,.222,.771,3.598,ink);
    if(!works){
    h.box(x,u+3.947,z,3.999,.421,3.967,iron,grate);
    h.box(x,u+4.268,z,4.177,.246,4.329,brass);
    h.lamp(x,u+3.763,z,4.056,.059,4.122,ivory,1.448);
    }else{
       h.box(x-1.738,u+3.69,z,.483,.659,4.008,iron);
       h.lamp(x-1.948,u+3.485,z,.137,.278,3.918,ivory,1.373)
    }
    for(const a of either){
       h.box(x-1.746,u+1.857,z+a*1.48,.464,3.768,.398,iron,grate);
       h.lamp(x-1.996,u+1.774,z+a*1.528,.089,2.863,.121,pearl,1.927);
       h.box(x-1.993,u+1.296,z+a*1.291,.211,.784,.284,brass);
       h.lamp(x-2.112,u+1.362,z+a*1.293,.06,.262,.127,u===lo?ivory:blue,1.682);
       sign(h,works?'arcstop':u===lo?'window':'downdeck',x,u+2.936,z+a*1.916,3.844,a<0?PI:0,2.21);
       h.box(x,u+3.059,z+a*1.791,3.356,1.258,.215,slate)
    }
    sign(h,works?'arcstop':u===lo?'window':'downdeck',x-2.023,u+3.107,z,3.42,-PI/2,2.014);
    h.box(x-2.158,u+.002,z,.81,.036,2.662,copper);
    for(let i=0;i<3;i++)h.lamp(x-2.261-i*.26,u+.023,z,.059,.02,2.451,i?ivory:pearl,1.037)
 }
 // This back face has no door. From the east the public bypass goes
 // right, around the north side of the car, clear of the closed gallery.
 sign(h,'stairsback',x+2.101,lo+2.867,z,3.461,PI/2,1.947,ink,brass);
 for(const s of either){
    h.trim([x+2.055,lo+2.607,z+s*1.188],[x+2.055,lo+1.627,z+s*1.188],.13,copper);
    h.box(x+1.596,lo+1.732,z+s*1.188,1.053,.183,.151,slate)
 }
 h.box(x+2.051,lo+1.823,z,.167,1.254,3.087,ink,grate);
 for(let j=-1;j<=1;j++)for(const s of either){
    h.trim([x+2.171,lo+1.823+s*.317,z+j*.684+.203],[x+2.171,lo+1.823,z+j*.684-.249],.095,lit(ivory,2.172),light)
 }
 for(const a of either){
    g.face([x-1.56,z+a*1.661],[x+1.489,z+a*1.661],y,upper+4,0x4d6879,clear);
    c.box(0,1.139,a*1.377,2.759,.053,.092,brass);
    c.lamp(0,.171,a*1.364,2.686,.053,.117,ivory,1.25);
    cg.face([-1.384,a*1.414],[1.272,a*1.414],.091,3.118,0x556889,clear)
 }
 c.box(0,-.113,0,2.889,.258,2.838,slate,concrete);
 c.box(0,3.197,0,2.889,.243,2.85,brass);
 c.lamp(0,3.039,0,1.783,.085,1.96,ivory,1.822);
 c.box(1.318,1.514,0,.142,3.214,2.831,iron,grate);
 c.box(1.206,1.102,0,.112,.102,2.581,brass);
 c.lamp(1.183,2.853,0,.037,.058,2.736,ivory,1.186);
 sign(c,'window',1.148,2.031,0,2.355,-PI/2,1.878);
 kit.pool(x-.645,z,ivory,6.764,6.714,1);
 const car=new T.Group();kit.group.add(car);
 kit.add(c,'North express · cabin',Infinity,false,{moving:true,parent:car});
 kit.add(cg,'North express · windows',Infinity,true,{moving:true,parent:car});
 const doors=[];
 for(const v of [lo,mid,hi])for(const a of either){
    const gate=new Press();
    gate.box(0,1.287,0,.067,2.569,1.373,slate,grate);
    for(const b of either)gate.box(-.054,1.291,b*.653,.046,2.574,.041,brass);
    gate.box(-.044,1.426,0,.041,1.292,.921,0x23455a,metal);
    gate.lamp(-.043,.136,0,.061,.048,1.244,ivory,.908);
    const mesh=kit.add(gate,'North express · sliding gate',Infinity,false,{moving:true});
    mesh.position.set(x-1.65,v,z+a*.676);
    doors.push({mesh,v,a})
 }
 kit.add(h,'One lift · two shores');
 kit.add(g,'North express · glass shaft',291,true);
 kit.add(d,'Lift · landing markers',224);
 let open=0,cage=lo;
 function paint(){
    car.position.set(x,cage,z);
    for(const p of doors){
       const close=abs(cage-p.v)<.26?open:0;
       p.mesh.position.z=z+p.a*(.676+.651*close);
       p.mesh.scale.z=1-close*.89
    }
 }
 function reset(){
   open=0;cage=abs(cage-hi)>abs(cage-lo)?lo:hi;paint()
 }
 reset();
 const near=p=>hypot(p.x-exit,p.z-z)<1.898&&p.x<x-1.675;
 const floor=id=>id==='deck'?hi:id==='arcWorks'?mid:lo;
 function call(origin,target){
    const from=floor(origin),to=floor(target),last=cage;
    const up=to>from;
    const wait=abs(last-from)>.5?(abs(last-from)<20?2.26:5.33):0;
    const ride=abs(to-from)<20?3.488:11.9,enter=1.54,leave=1.56,close=.772;
   const length=wait+ride+enter+leave+4*close;
   const pose=v=>{
     const t=v*length-wait;
     const stepping=ease((t-close)/enter),start=enter+2*close;
     const progress=ease((t-start)/ride),home=start+ride,step=ease((t-home-close)/leave);
     open=ease(t/close)-ease((t-close-enter)/close)+ease((t-home)/close)-ease((t-home-leave-close)/close);
     cage=t<0?mix(last,from,ease(1+t/wait)):mix(from,to,progress);
     paint();
     const out=ease((t-home-.24)/2.1);
     return {x:exit+(x-.13-exit)*(stepping-step),z,y:mix(from,to,progress)+1.8,
       a:mix(-PI/2,0,ease((t-start+1.1)/1.936))+PI/2*out+(to===mid?.173:up?-PI*.5-.2:-1.792)*ease((step-.4)/.6),
       b:mix(-.028,to===mid?-.336:up?-.537:-.429,ease((t-start)/min(4,ride)))+.346*out}
   };
   return {length,pose,finish:()=>{cage=to;open=0;paint()}}
 }
 kit.api.lift={near,call,reset}
}

import * as T from 'three';
import {Part,iron,ink,night,slate,alloy,silver,bronze,copper,brass,cream,enamel,teak,
 peach,orange,gold,pearl,sky,mint,ice,metal,concrete,planet,light,grate,lamp,tau,PI,S,lerp,nudge} from './auric-kit.js';
import {slab} from './auric-plan.js';
import {moonAt,clockBody} from './crosstown.js';

// East-west transit is the gnomon. The lowest part of the rim and its
// drives belong to the *outer* apron, beyond the train envelope.
// The sky is visible between the chords, even viewed from behind.
const {x:X,y:Y,z:Z}=clockBody;
const {sin,cos,abs}=Math;
function petals(h,d){
 const pivot=(a,r,z)=>[X+r*cos(a),Y+r*sin(a),Z+z];
 // Radial depth follows five repeating bronze steps around the oculus.
 for(let j=0;j<60;j++){
    const a=j*tau/60,s=j%5===0,b=j%5===2||j%5===3;
    const R=s?11.857:b?10.766:11.32;
    const color=s?brass:bronze;
    const p=(a,r,z)=>pivot(a,r,z);
    const wedge=(A,B,r,R,z,v,col)=>{
       for(let i=0;i<2;i++){
          const l=A+i*(B-A)/2,k=A+(i+1)*(B-A)/2;
          for(const u of [z,v]){
             h.q(p(l,r,u),p(k,r,u),p(k,R,u),p(l,R,u),col)
          }
          for(const u of [r,R]){
             h.q(p(l,u,z),p(k,u,z),p(k,u,v),p(l,u,v),u===R?slate:color)
          }
       }
       for(const u of [A,B])h.q(p(u,r,z),p(u,R,z),p(u,R,v),p(u,r,v),iron)
    };
    wedge(a-.047,a+.047,9.411,R,-.8,-.188,s?copper:iron);
    h.trim(p(a,9.283,.19),p(a,R+.037,.19),s?.249:.133,color);
    h.trim(p(a,9.418,.319),p(a,R-.094,.319),s?.116:.061,lamp(s?pearl:gold,s?3.698:2.446),light);
    for(const e of S){
       const t=a+e*.038;
       d.trim(p(t,9.462,-.134),p(t,R-.04,-.134),.058,alloy)
    }
    if(!s)continue;
    h.disk(...p(a,10.25,.353),.321,.276,ink,metal,12);
    h.disk(...p(a,10.25,.501),.253,.054,brass,metal,12);
    d.disk(...p(a,10.25,.567),.09,.078,lamp(pearl,2.851),light,10);
    for(const s of S){
       const u=a+tau/12;
       h.trim(p(a,9.193,-.203),p(a+s*.197,7.399,-.293),.175,bronze);
       d.trim(p(a,9.171,-.102),p(a+s*.197,7.433,-.192),.044,lamp(orange,1.63),light)
    }
 }
}
function armature(h,d){
 const P=lamp(pearl,2.364),G=lamp(gold,2.613);
 const R=(r,w,z,c,k=metal)=>h.band(X,Y,Z+z,r-w/2,r+w/2,w*.84,c,k,96);
 for(let j=0;j<24;j++){
    const a=j*tau/24;
    const p=(u,r,z)=>[X+cos(u)*r,Y+sin(u)*r,Z+z];
    h.trim(p(a,9.476,-.394),p(a+.126,7.38,-.396),.241,slate);
    h.trim(p(a,9.476,-.394),p(a-.126,7.38,-.396),.239,slate);
    d.trim(p(a,9.285,-.224),p(a+.116,7.381,-.226),.038,brass)
 }
 R(11.554,.123,-.754,brass);
 R(10.972,.098,-.907,G,light);
 R(9.474,.283,.142,alloy);
 R(9.167,.161,.204,brass);
 R(9.042,.063,.181,P,light);
 R(8.744,.102,-.055,copper);
 R(7.37,.363,-.253,copper);
 R(7.21,.132,-.072,cream);
 R(7.083,.077,-.084,G,light);
 for(const s of S){
    const x=X+9.844*s,F=s<0?Z-3.866:Z;
    h.box(x,slab+1.116,F,3.291,2.232,3.579,ink,concrete);
    h.box(x,slab+2.095,F,3.488,.192,3.693,copper);
    h.led(x,slab+1.931,F,3.379,.076,3.573,gold,2.316);
    h.box(x,slab+4.022,F,2.412,3.821,2.863,slate,grate);
    for(let j=-2;j<=2;j++)h.box(x+j*.531,slab+4.012,F+1.378,.186,3.844,.298,bronze);
    const P=[x,slab+5.602,F-.304];
    h.beam(P,[X+11.204*s,20.021,Z-.301],1.236,1.283,iron);
    h.beam(P,[X+5.483*s,13.731,Z-.301],.926,1.253,slate);
    h.beam([x,slab+5.526,F+1.00],[X+11.358*s,20.111,Z+.694],.271,.306,brass);
    h.beam([x,slab+5.526,F+1.151],[X+11.358*s,20.111,Z+.843],.082,.074,G,light);
    h.disk(X+s*11.226,19.908,Z,.816,2.138,ink,metal,20);
    h.ring(X+s*11.226,19.908,Z+1.054,.699,.117,brass,metal,24,5);
    h.disk(X+s*11.226,19.908,Z+1.137,.327,.132,bronze,metal,12);
    h.disk(X+s*11.226,19.908,Z+1.209,.123,.078,G,light,12)
 }
}
// A live lenticular sun traced in fine metal ribs, in two colours of
// enamel. The dark satellite traverses its face once every four departures.
function corona(h){
  const warm=lamp(orange,1.293),edge=lamp(pearl,4.23);
  for(let j=0;j<72;j++){
     const a=j*tau/72,r=j%3===0?5.063:j%3===1?4.717:4.377;
     h.trim([3.87*cos(a),3.87*sin(a),-.139],[r*cos(a),r*sin(a),-.139],
      j%3?.053:.097,j%3?brass:warm,j%3?metal:light);
  }
  h.band(0,0,0,3.943,4.07,.287,bronze,metal,72);
  h.band(0,0,.182,3.816,3.935,.059,edge,light,72);
  h.band(0,0,0,5.474,5.533,.179,brass,metal,84);
  h.band(0,0,0,5.627,5.656,.053,warm,light,72);
  h.disk(0,0,-.291,3.931,.173,ink,metal,72);
  h.disk(0,0,-.162,3.899,.047,lamp(0xff8641,1.263),light,72);
  for(let i=-20;i<=20;i++){
     const y=i*.184,x=Math.sqrt(3.796**2-y*y);
     h.box(0,y,0,2*x,.082,.157,i>0?lamp(pearl,1.821):lamp(gold,1.539),light)
  }
}
function satellite(h){
  
  h.disk(0,0,.577,2.912,.242,night,metal,72);
  h.band(0,0,.672,2.887,2.937,.153,alloy,metal,72);
  h.band(0,0,.684,2.974,3.026,.173,lamp(gold,1.812),light,72);
  h.sphere(0,0,.694,2.843,0x182635,planet,72,1,1.45/2.843);
}
export function eclipse(work){
 const {add,bulb,kit}=work;
 const h=new Part(),d=new Part();
 armature(h,d);petals(h,d);
 // Offset cold studs behind the sun hold its brass axis.
 for(let i=0;i<3;i++){
    const a=.51+i*tau/3;
    h.trim([X,Y+1.691,Z-.532],[X+cos(a)*7.423,Y+sin(a)*7.423,Z-.512],.241,slate);
    h.trim([X,Y+1.691,Z-.393],[X+cos(a)*7.423,Y+sin(a)*7.423,Z-.363],.098,brass)
 }
 add(h,'Heliostat · main spar',256);add(d,'Heliostat · ratchet',151);
 const sun=new Part(),shadow=new Part();corona(sun);satellite(shadow);
 const moving=(part,name)=>add(part,'Heliostat · '+name,244,{moves:true,fixed:false});
 const arm=new Part();
 for(const s of S){
    for(const dz of [-.163,.163]){
       arm.trim([dz,0,.377],[dz,s*7.271,.377],.098,brass)
    }
    arm.disk(0,7.338*s,.125,.316,.736,ink,metal,16);
    arm.disk(0,7.338*s,.502,.217,.073,brass,metal,16);
    arm.disk(0,7.338*s,.558,.071,.063,lamp(ice,2.967),light,12)
 }
 arm.disk(0,0,.395,.388,.127,bronze,metal,18);
 arm.disk(0,0,.481,.158,.053,iron,metal,18);
 const hand=moving(arm,'azimuth');
 hand.position.set(X,Y,Z);
 const star=moving(sun,'sun'),moon=moving(shadow,'satellite');
 star.position.set(X,Y+1.686,Z);moon.position.copy(star.position);
 bulb(X,Y+1,Z+1,peach,2.586,16,15,12);
 for(const s of S)bulb(X+s*10.91,Y,Z,peach,1.304,7,11,7);
 return (t,camera)=>{
    const p=camera.position;
    hand.visible=star.visible=moon.visible=Math.hypot(p.x-X,p.y-Y,p.z-Z)*(camera.userData.lodScale||1)<261;
    if(!star.visible)return;
    const {a,x,y}=moonAt(t);
    star.rotation.z=.14*sin(a*.33);
    hand.rotation.z=-a;
    moon.position.x=x;
    moon.position.y=y;
    moon.rotation.z=-a*.317
 }
}

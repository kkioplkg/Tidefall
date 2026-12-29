import {platformFront} from './line-furniture.js';
import {switchbox} from './switchbox.js';
import {post,stopBoard} from './platform-acts.js';
import {beacons,pulse} from './north-beacons.js';
import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {orbitZ,galleryRing,linkX} from './waterfront-plan.js';
import {slot,seconds,crew,produce,rideZ} from './line-twelve.js';
import {cropRail} from './canal-sorter.js';
import {bin} from './seam-car.js';
import {bush} from './north-sunfold.js';
const mint=0x86f2bb,teal=0x226c65,slateBlue=0x455287,russet=0x914330,linen=0xe0cc9e;
const plum=0x562a41,white=0xb6cad6,lavender=0xb4bfff,night=0x1a2137;
function fasten(h,x,y,z,w,c=brass){
  h.disk(x,y,z,w,.023,c,metal,8);
  h.box(x,y,z+.013,w*1.31,w*.246,.012,iron)
}
function card(h,x,y,z,s,accent,n=6){
 h.box(x,y,z,s*.72,s,.027,linen,concrete);
 h.box(x,y+s*.332,z+.018,s*.627,s*.128,.009,accent);
 for(let k=0;k<n;k++){
    const v=y+s*(.209-k*.114);
    h.box(x-.074*s,v,z+.022,s*(k%2?.381:.449),s*.022,.008,slate);
    h.box(x+s*.232,v,z+.023,.065*s,.047*s,.011,accent)
 }
}
function clockFace(h,x,y,z,r,c=ivory){
 h.disk(x,y,z,r+.031,.088,iron,grate,24);
 h.disk(x,y,z+.053,r,.39*r,brass,metal,24);
 h.disk(x,y,z+.061+r*.195,r*.894,.019,night,metal,24);
 z+=r*.195+.092;
 for(let j=0;j<12;j++){
   const a=tau*j/12;h.box(x+r*.711*sin(a),y+r*.711*cos(a),z,.092*r,.097*r,.018,lit(j%3?c:pearl,1.47),light)
 }
 for(const [d,l,k]of [[53/60,.637,c],[4.883/12,.48,orange]]){
    h.trim([x,y,z+.013],[x+l*r*sin(tau*d),y+l*r*cos(tau*d),z+.013],r*.082,lit(k,1.267),light)
 }
 fasten(h,x,y,z+.04,.091*r)
}
function worktop(h,w,c,top,deep=1.12){
 const z=deep*.5;
 const loop=bevel(0,0,w,deep,.138);
 h.podium(loop,.879,.122,c,top,timber);
 h.podium(bevel(0,0,w-.143,deep-.129,.09),.176,.703,slate,c,metal);
 h.box(0,.079,-.092,w-.211,.136,deep*.83,ink);
 h.lamp(0,.838,z-.059,w-.568,.028,.049,ivory,.836);
 for(let a of either){
    h.box(a*(w*.5-.222),.534,z-.049,.198,.701,.113,c,grate);
    h.box(a*(w*.5-.222),.532,z+.012,.035,.621,.036,brass);
    h.box(a*w*.209,.517,z-.063,w*.36,.484,.046,iron,grate);
    h.box(a*w*.209,.661,z-.018,w*.156,.042,.047,silver)
 }
}
function desktop(kit,x,ground,z,a,label,build){
 const panel=new Press();
 panel.place(x,ground,z,a,()=>build(panel));
 return kit.add(panel,label,Infinity,false,{moving:true})
}
function punch(kit,x,z){
 const h=new Press(),d=new Press(),h0=1.048;
 const loc=(o,fn)=>o.place(x,y,z,PI,fn);
 kit.solid(x,z,3.174,1.307,.36,'Rivet · clocking desk');
 loc(h,()=>{
   worktop(h,3.011,russet,0xa36a42);
   h.box(-.216,1.476,-.264,1.194,.825,.441,slate);
   h.box(-.216,1.807,.063,1.016,.278,.823,russet);
   h.box(-.216,1.643,.062,.983,.066,.756,brass);
   h.box(-.216,1.186,.148,.998,.114,.668,brass);
   h.box(-.216,1.245,.18,.738,.061,.458,iron);
   h.lamp(-.216,1.829,.487,.623,.047,.023,ivory,1.271);
   for(let s of either){
      const u=-.216+s*.452;
      h.cylinder(u,1.394,.286,.036,.429,silver,metal,10);
      h.box(1.312*s,1.849,-.427,.149,1.911,.151,iron);
      h.lamp(1.312*s,1.879,-.337,.073,1.721,.036,orange,1.361);
      h.box(1.312*s,h0,-.436,.219,.198,.247,copper);
      h.trim([1.307*s,2.37,-.429],[1.305*s,2.819,.28],.082,brass)
   }
   h.box(.874,1.631,-.268,.793,1.326,.38,russet);
   h.box(.873,1.614,-.046,.691,1.179,.119,iron);
   sign(h,'evidence',0,2.489,-.107,2.419,0,1.94,iron,copper);
   h.box(0,2.849,.236,2.956,.086,.331,ink);
   h.lamp(0,2.788,.234,2.638,.046,.214,ivory,1.82)
 });
 loc(d,()=>{
   clockFace(d,.859,1.883,.015,.227,ivory);
   for(let j=0;j<6;j++){
      const v=1.253+(j>>1)*.124,u=.714+.291*(j%2);
      d.box(u,v,.021,.218,.099,.088,tin);
      d.box(u,v+.014,.073,.176,.052,.039,linen);
      d.box(u-.058,v+.013,.096,.03,.024,.021,russet)
   }
   d.box(-1.074,1.193,.087,.403,.367,.517,ink,grate);
   for(let j=0;j<4;j++){
      card(d,-1.073,1.456-j*.029,-.123+j*.114,.458,[russet,brass,teal,slateBlue][j],3)
   }
   for(let s of either){
      fasten(d,1.316*s,1.267,-.297,.057);
      fasten(d,1.319*s,2.073,-.297,.057)
   }
   d.trim([-.741,1.879,.219],[-1.177,2.034,.271],.06,tin);
   d.cylinder(-1.041,1.99,.261,.059,.368,0x8c362b,timber,10,'x')
 });
 const head=desktop(kit,x,y,z,PI,'Time press · die',d=>{
    d.cylinder(-.216,1.586,.156,.126,.223,iron,metal,14);
    d.box(-.216,1.478,.156,.616,.066,.416,brass)
 });
 const ticket=desktop(kit,x,y,z,PI,'Time press · stamped',d=>{
    card(d,-.218,1.321,.693,.45,teal,5);
    for(let i=0;i<6;i++)d.disk(-.326+.043*i,1.149,.746,.012,.034,russet,metal,8)
 });
 kit.pool(x,z,orange,5.473,4.876,.894);
 kit.add(h,'Rivet · time office',193);kit.add(d,'Rivet · card index',53);
 return (s,t)=>{
   ticket.visible=s.west;
   const f=max(0,min(1,(t-(kit.api.fieldHit??-120))/.92));
   head.position.y=-.157*sin(PI*f)**2;
   ticket.position.y=-.164*(1-f)
 }
}
function lightTable(kit,x,z){
 cropRail(kit);
 const h=new Press(),d=new Press(),p=new Press();
 kit.solid(x,z,3.861,1.337,.351,'Sunfold · lamp');
 h.place(x,y,z,PI,()=>{
   worktop(h,3.824,teal,0x58796d,1.3);
   h.box(0,1.579,-.269,2.106,1.244,.352,teal);
   h.box(0,1.584,-.060,1.931,1.117,.109,brass);
   h.lamp(0,1.587,.012,1.832,1.031,.047,mint,1.076);
   h.box(0,1.107,.216,2.246,.097,.313,iron,grate);
   for(let s of either){
     h.box(1.252*s,1.917,-.371,.091,1.824,.121,tin);
     h.lamp(1.252*s,1.652,-.298,.054,1.212,.048,blue,1.371);
     h.trim([1.252*s,2.328,-.373],[1.083*s,2.798,.394],.071,teal)
   }
   h.box(0,2.798,.433,2.663,.081,.289,tin);
   h.lamp(0,2.735,.436,2.412,.037,.17,ivory,1.33);
   sign(h,'receipt',0,2.417,-.185,2.21,0,1.732,iron,teal)
 });
 d.place(x,y,z,PI,()=>{
   card(d,-.504,1.594,.096,.786,0x277961);
   for(let j=0;j<11;j++){
     d.box((j-5)*.192,1.166,.324,.037,.072,.084,j===5?mint:brass)
   }
   for(let s of either){
      const u=1.587*s;
      d.cylinder(u,1.157,.143,.217,.292,tin,grate,11);
      d.cylinder(u,1.274,.143,.232,.074,ivory,metal,12);
      bush(d,u,1.308,.143,.592,s+7,9);
   }
 });
 bin(p,x+2.582,z,y+.012,4);
 kit.solid(x+2.582,z,1.101,1.117,.331,'First Crop · rack');
 kit.pool(x,z,mint,4.311,3.81,.928);
 kit.add(h,'Sunfold · light table',154);kit.add(d,'Sunfold · seed invoices',57);kit.add(p,'Sunfold · first crate',74);
 const page=desktop(kit,x,y,z,PI,'Bill of lading · carriage',u=>{
   card(u,.464,1.589,.172,.786,slateBlue);
   u.box(.464,1.207,.204,.142,.096,.159,teal);
   u.box(.464,1.152,.382,.131,.121,.251,brass);
   u.lamp(.464,1.172,.535,.119,.081,.042,mint,1.091)
 });
 return s=>{page.position.x=s.east?.301:0;page.position.y=s.east?0:.127}
}

const cyan=0x91cdea;
function clerk(kit,n){
 const h=new Press(),d=new Press(),r=new Press();
 const x=platformX+2.549,z=terminals[n]+rideZ,Y=platformTop;
 const bench=post(n);
 const X=bench.deskX,Z=bench.deskZ;
 kit.solid(X,Z,.764,.464,.348,'Shift · short writing return');
 h.box(X,Y+.965,Z,.764,.112,.464,brass,metal);
 h.box(X,Y+.883,Z,.68,.065,.384,slate,metal);
 h.box(X+.107,Y+.51,Z,.32,.88,.32,tin);
 h.box(X+.047,Y+.061,Z,.608,.122,.43,iron);
 const dispatch=switchbox(kit,bench);
 const ink=0x182636;
 kit.solid(x,z,1.186,3.559,.367,'Shift · station desk');
 const hand=platformFront(kit,h,d,n,x,Y,z);
 kit.pool(x,z,n?lavender:ivory,4.311,4.19,.68);
 kit.add(h,n?'Dispatcher · Linn':'Receiver · Felix',197);kit.add(d,'Folding seat controller',56);
 const lamps=[-1,1].map(j=>desktop(kit,x,Y,z,-PI/2,'Ticket reader',d=>{
   for(let k=0;k<6;k++)d.lamp(.947*j+.123*(k-2.5),1.293,.251,.066,.039,.021,j<0?ivory:mint,1.96);
   d.lamp(.947*j,1.231,.349,.523,.019,.126,j<0?orange:mint,1.286)
 }));
 const receipts=[0,1,2,3].map(k=>desktop(kit,platformX-1.737,Y,terminals[n]+rideZ,PI/2,'Stop order · '+k,d=>{
    sign(d,k===0?'vacant':k===1?'seats':k===2?'crates':'full',0,3.786,.233,3.181,0,1.957,ink,tin);
    sign(d,k===0?'vacant':k===1?'seats':k===2?'crates':'full',0,3.786,-.213,3.181,PI,1.83,ink,tin)
 }));
 for(let a of either)r.box(platformX-1.75,Y+4.769,terminals[n]+rideZ+a*1.382,.132,1.217,.144,tin);
 r.box(platformX-1.75,Y+4.223,terminals[n]+rideZ,.427,.119,3.517,iron);
 kit.add(r,'Departure board truss',191);
 const punched=desktop(kit,x,Y,z,-PI/2,'Receiver · stamped receipt',d=>{
   card(d,-.523,1.26,.488,.469,russet);
   d.box(-.531,1.156,.501,.213,.055,.039,teal)
 });
 return s=>{
   const board=stopBoard(s,n);dispatch(s);hand(s);
   lamps[0].visible=n?s.west:s.arrivals>0&&s.first===crew||s.arrivals>1;
   lamps[1].visible=n?s.east:s.arrivals>0&&s.first===produce||s.arrivals>1;
   punched.visible=n?!!s.first:!!s.arrivals;
   for(let i=0;i<4;i++)receipts[i].visible=board===i
 }
}
function listeningDesk(kit){
 const y=kit.scene.userData.observatory.halls.deck.y;
 const x=-175.797,z=orbitZ(x,-galleryRing.w),a=-.161;
 const h=new Press(),d=new Press();
 // The receiver sits over the INNER pane. The full width of the
 // skywalk and the sightline from the outer pane stay unobstructed.
 const angle=a+PI;
 h.place(x,y,z,angle,()=>{
   h.box(0,1.151,-.204,2.14,.117,.422,brass);
   h.box(0,1.553,-.247,2.058,.789,.368,iron);
   h.box(0,1.56,-.033,1.997,.686,.073,0x703729);
   h.lamp(0,1.193,-.113,1.927,.038,.237,ivory,1.386);
   for(let s of either){
      h.box(.856*s,.719,-.131,.144,1.437,.203,copper);
      h.box(.856*s,1.56,.02,.176,.616,.086,slate,grate)
   }
 });
 d.place(x,y,z,angle,()=>{
   for(let s of either)for(let j=0;j<7;j++)d.box(s*.856,1.553+(j-3)*.061,.074,.143,.015,.033,brass);
   for(let j=0;j<6;j++)d.box(.52-j*.215,1.839,.045,.137,.038,.061,j%2?copper:ivory);
   d.cylinder(-.626,1.303,.061,.067,.094,teal,metal,10);
   d.lamp(-.61,1.363,.061,.081,.031,.081,mint,.995);
   for(let j=0;j<6;j++){
      d.trim([-.412+j*.151,1.296,.049],[-.412+j*.151,1.296+(j===3?.146:.056),.049],.022,ivory)
   }
 });
 const lamps=['vacant','full'].map(id=>desktop(kit,x,y,z,angle,'North Window · '+id,k=>sign(k,id,0,1.581,.047,1.386,0,1.848,ink,brass)));
 kit.add(h,'North window · speaking tube',126);kit.add(d,'North window · tuning pins',52);
 const receipt=[crew,produce].map(which=>desktop(kit,x,y,z,angle,'North window · '+which,k=>{
    const west=which===crew;
    sign(k,west?'seats':'crates',0,1.022,.027,1.284,0,1.62,ink,brass)
 }));
 const due=[0,1,2].map(i=>desktop(kit,x,y,z,angle,'North window · signatures '+i,k=>{
    for(let j=0;j<2;j++)k.lamp((j-.5)*.565,.789,.029,.471,.043,.07,j<i?mint:orange,j<i?1.747:.55)
 }));
 return s=>{
    lamps[0].visible=!s.signed;lamps[1].visible=s.signed;
    receipt[0].visible=s.first===crew;receipt[1].visible=s.first===produce;
    for(let j=0;j<3;j++)due[j].visible=!!s.first&&s.arrivals===j
 }
}
// Six square lenses with a common sill. The west trestle stands clear
// of the regulator wheel and its exhaust stacks when seen from 62 or 80.
function relay(kit){
 const h=new Press(),litParts=[];
 for(const [i,{x,y:H,z,yaw,colour:c}] of beacons.entries()){
    const u=new Press(),length=i<2?11.43:9.173,w=length/6;
    if(i===0){
       for(const s of either){
         const X=-323.5+s*9.241,at=H-14.628;
         for(const k of either){
            const v=-692.029+k*1.52;
            h.trim([X,y+12.614,v],[X,at,v],.589,iron);
            h.trim([X,at,v],[x+s*1.139,H-1.716,z+k*1.24],.513,k>0?copper:iron);
            h.trim([X,y+15.619,v],[X,at-1.847,v-k*3.08],.281,brass)
         }
         h.trim([X,at,-693.548],[X,at,-690.51],.714,copper);
         h.trim([X,at,-691.07],[x-s*1.518,H-1.76,z],.265,tin)
       }
    }else if(i===1){
       for(const s of either){
          h.trim([x+s*6.32,y+10.151,-695.731],[x+s*.962,H-1.648,z],.338,tin);
          h.trim([x+s*2.12,y+12.637,-690.49],[x,H-1.637,z+s*.624],.288,teal)
       }
    }else if(i===2){
       for(const s of either)h.trim([x+s*5.037,y+34.313,z],[x+s*1.631,H-1.48,z],.281,slate)
    }else{
       for(const s of either)h.trim([x+.727,platformTop+10.817,z+s*4.174],[x,H-1.697,z],.319,brass)
    }
    h.place(x,H,z,yaw,()=>{
       h.box(0,-1.667,0,4.454,1.584,1.449,iron,grate);
       h.box(0,-1.013,0,length+.537,.763,2.454,slate,grate);
       for(const s of either){
          h.box(0,-.685,s*1.172,length+.733,.327,.116,brass);
          h.box(s*(length+.281)/2,-.211,0,.265,1.393,2.431,iron);
          h.trim([s*length*.428,-1.381,0],[s*1.281,-2.599,0],.308,brass)
       }
       for(let j=0;j<6;j++){
          const a=(j-2.5)*w;
          h.box(a,-.002,0,w-.109,1.173,2.119,0x1e3443,metal)
       }
    });
    u.place(x,H,z,yaw,()=>{
       for(let j=0;j<6;j++){
          const a=(j-2.5)*w;
          u.lamp(a,0,0,w-.147,1.262,2.209,c,4.861);
          u.lamp(a,.643,.01,w-.236,.113,1.183,c,7.38)
       }
    });
    const beam=kit.add(u,'Priority reply · '+i,Infinity,false,{moving:true});
    litParts.push(beam)
 }
 kit.add(h,'The third bell · signal receivers');
 kit.api.relays=beacons.map((q,i)=>({...q,beam:litParts[i]}));
 return (s,t)=>{for(let i=0;i<4;i++)litParts[i].visible=pulse(i,t,s)}
}
export function nightDesks(kit){
 const updates=[punch(kit,-323.5,-696.46),lightTable(kit,26.5,-696.46),clerk(kit,1),clerk(kit,0),listeningDesk(kit),relay(kit)];
 kit.changes.push((t)=>{
    const s=kit.api.shift.read();
    for(const change of updates)change(s,t)
 })
}

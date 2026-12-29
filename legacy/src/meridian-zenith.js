import * as T from 'three';
import {zenithWork} from './zenith-work.js';
import {stellarInstrument} from './aureole.js';
import {Press,optic,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
import {highPier} from './meridian-pier.js';
import {hall} from './observatory-layout.js';
import {summit,skyPier} from './waterfront-plan.js';
const clamp=t=>min(1,max(0,t)),ease=t=>(t=clamp(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t;
const bright=0xffd98c,navy=0x262842,cobalt=0x536798,oak=0x865437;
export function zenith(kit){
 const {y:H,outline:roof,x,z,entry,door,clock:[X,Z]}=summit;
 const obs=kit.scene.userData.observatory;
 const lower=obs.halls.deck.y,high=obs.halls.crown=hall(H,summit.floor);
 highPier(kit);
 const h=new Press(),g=new Press(),detail=new Press(),tube=new Press();
 h.podium(roof,H-.898,.894,navy,0x554755,40);
 h.rim(roof,H-.841,.184,.299,copper);h.rim(roof,H-.288,.153,.31,brass);
 const sides=[[roof[0],skyPier.edge[0]],[skyPier.edge.at(-1),roof[1]],...roof.slice(1).map((p,i)=>[p,roof[(i+2)%roof.length]])];
 for(const [a,b] of sides){
   const n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/2.804);
   h.strip(a,b,H+.044,.115,.312,iron);
   h.strip(a,b,H+.094,.037,.108,lit(ivory,.57),light);
   g.face(a,b,H+.045,H+1.178,0x44657b,optic);
   for(let i=0;i<n;i++){
      const u=mix(a[0],b[0],i/n),v=mix(a[1],b[1],i/n);
      h.box(u,H+.253,v,.088,.492,.086,brass);
      h.lamp(u,H+.439,v,.084,.067,.083,bright,.867)
   }
 }
 // A service floor above the original radiators, not a lid at the
 // highest point of every wing. Leave the red beacon and antenna intact.
 for(let [a,b] of [[-184.26,-540.661],[-184.22,-551.28],[-166.228,-541.428],[-168.354,-550.271],[-173.82,-543.242]]){
   h.box(a,H-3.321,b,1.342,5.478,1.37,iron,grate);
   for(let s of either)h.trim([a,H-3.636,b],[a+s*1.733,H-.79,b],.283,copper)
 }
 for(let a of either){
    for(let j=0;j<9;j++){
       const u=X+a*(2.97+.507*j);
       for(const t of either){
          const v=Z+t*7.085+.163*j;
          detail.box(u,H+.007,v,.037,.016,5.117,j%4?iron:brass)
       }
    }
 }
 // The brass graduation marks the existing maintenance keep-out. The
 // suspended rails sit above the same plinth. Do not enlarge the walk mask.
 const dial=stellarInstrument(kit);
 high.item(X,Z,4.41,4.41);
 for(let k=0;k<72;k++){
    const a=k*tau/72,r=k%9===0?2.442:2.285;
    const pt=t=>[X+cos(a)*t,Z+sin(a)*t];
    detail.strip(pt(r),pt(k%9?2.579:3.339),H+.018,.034,k%9?.044:.081,k%9?brass:lit(ivory,.911),k%9?metal:light);
    const q=pt(2.215);
    detail.lamp(q[0],H+.019,q[1],.046,.035,.049,k%4===0?ivory:blue,.911)
 }
 const glasses=zenithWork(kit,high,sides);
 // The short lift is on the north return, outside the original facade.
 // A second pair of fixed doors prevents a 70 m shaft from appearing
 // at either landing when the car is on the other floor.
 high.item(x,z,3.556,3.851);
 const size=1.746;
 for(const a of either){
    const v=z+a*size;
    for(const s of either){
       h.box(x+size*s,(lower+H)*.5+1.787,v,.217,H-lower+4.291,.211,brass);
       h.lamp(x+1.748*s,(lower+H)*.5+1.761,v+a*.116,.118,H-lower+4.145,.061,ivory,.98)
    }
    g.face([x-size,v],[x+size,v],lower,H+3.889,0x345363,clear);
    h.box(x+2.316,lower+1.029,v,1.305,.119,.116,brass);
    g.face([x+1.746,v],[x+2.965,v],lower,lower+1.014,0x566680,clear)
 }
 for(let i=0;i<13;i++){
    const v=lower+4.682+i*5.371;
    h.box(x-size,v,z,.208,.217,3.626,copper);
    for(let a of either)h.box(x,v,z+a*size,3.55,.218,.206,copper);
    h.box(x+size,v,z,.26,.249,3.611,iron)
 }
 h.box(x+size,(H+lower+3.873)/2,z,.166,H-lower-3.86,3.372,iron,grate);
 h.box(x-.021,lower-.376,z,3.839,.736,3.871,ink);
 h.box(x+2.396,lower-.266,z,1.475,.519,3.54,slate,paving);
 for(const L of [lower,H]){
    h.box(x,L+3.73,z,3.774,.387,3.91,navy,grate);
    h.box(x,L+3.965,z,3.888,.098,4.017,brass);
    h.lamp(x,L+3.526,z,3.847,.051,3.972,ivory,1.214);
    for(const a of either){
       const v=z+a*1.519;
       h.box(x+1.935,L+1.791,v,.446,3.629,.424,iron,grate);
       h.lamp(x+2.159,L+1.628,v,.049,2.792,.085,ivory,1.867);
       h.box(x+2.208,L+1.11,v,.114,.391,.22,brass);
       h.lamp(x+2.288,L+1.16,v,.055,.128,.106,L===lower?blue:orange,1.692)
    }
    sign(h,L===lower?'updeck':'backdeck',x+2.142,L+2.948,z,3.414,PI/2,1.922);
    for(let i=0;i<4;i++)detail.lamp(x+2.314+i*.21,L+.012,z,.032,.018,1.793-i*.242,ivory,.884)
 }
 tube.box(0,-.128,0,3.318,.291,3.33,slate,paving);
 tube.box(0,3.241,0,3.344,.241,3.258,iron);
 tube.lamp(0,3.083,0,1.334,.137,1.332,ivory,1.644);
 for(const a of either)tube.box(0,1.059,a*1.496,3.27,.077,.084,brass);
 tube.box(-1.553,1.081,0,.088,.076,3.26,brass);
 const cage=kit.add(tube,'Zenith · cage',Infinity,false,{moving:true});
 const gates=[];
 for(const v of [lower,H])for(const a of either){
    const plate=new Press();
    plate.box(0,1.278,0,.143,2.55,1.419,navy);
    plate.box(.086,1.31,0,.047,2.476,1.283,slate,grate);
    plate.lamp(.116,1.374,-a*.614,.031,2.337,.019,ivory,.744);
    plate.box(.119,1.383,0,.032,1.41,.747,copper);
    plate.box(.136,1.383,0,.021,1.354,.682,ink);
    const mesh=kit.add(plate,'Zenith · doors',Infinity,false,{moving:true});
    gates.push({mesh,v,a})
 }
 let at=lower;
 function paint(v=0){
   cage.position.set(x,at,z);
   for(const {mesh,a,v:L} of gates){
     const f=abs(at-L)<.001?v:0;
     mesh.scale.z=1-f*.891;mesh.position.set(x+1.798,L,z+a*(.711+f*.612))
   }
 }
 paint();
 const near=(p,deck)=>abs(p.z-z)<1.34&&p.x>x+1.96&&p.x<(deck?entry:door)+1.11;
 function call(up){
   const start=up?lower:H,end=up?H:lower,from=up?entry:door,to=up?door:entry,history=at;
   const fetch=abs(at-start)>.1?2.741:0,ride=6.519;
   const length=ride+fetch+5.874;
   function pose(u){
     const t=length*u-fetch,enter=ease((t-.65)/1.418),s=2.897,r=ease((t-s)/ride),last=t-ride-s;
     const leave=ease((last-.712)/1.53);
     at=t<0?mix(history,start,ease((t+fetch)/fetch)):mix(start,end,r);
     paint(ease(t/.65)-ease((t-2.12)/.69)+ease(last/.661)-ease((last-2.311)/.646));
     return {x:mix(mix(from,x,enter),to,leave),z,y:1.8+mix(start,end,r),
        a:PI*.5+PI*.5*ease((t-1.263)/1.529)-(PI+PI*.5)*ease((t-2.841)/2.745)+
          (up?-PI*.226:PI*.5)*ease((last-1.428)/1.284),
        b:.058-.343*ease((t-2.382)/2.18)+.266*ease(last/2.071)}
   }
   return {length,pose,finish(){at=end;paint()}}
 }
 kit.api.summit={near,call,dial,glasses,info:summit,reset(){at=at>H-33?H:lower;paint()}};
 kit.add(h,'Zenith · radio mast and top floor',762);kit.add(g,'Zenith · windshields',136,true);kit.add(detail,'Zenith · brass graduation',111)
}

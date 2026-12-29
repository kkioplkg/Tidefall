// A line diagram in brass beside the east door. The minute hand, platform
// bulbs and carriage share the railway ledger, including layovers.
import {Press,ink,slate,iron,tin,brass,copper,silver,ivory,light,timber,metal,grate,lit,tau,either as S} from './north-engine.js';
import {sign} from './north-type.js';
import {scales} from './weigh-plan.js';
import {terminals} from './north-plan.js';
import {seconds,dwell} from './line-twelve.js';
const X=-163.479,{floor:F,north:N}=scales;
const {sin,cos,PI,hypot}=Math;
const mint=0x85f5cd,apricot=0xffb569,roof=0x48242b,cyan=0x479888,pine=0x1f4951;
const rail=2.248,beam=1.186;
function fascia(h,d){
   h.box(0,1.942,.071,7.358,3.884,.198,pine,grate);
   h.box(0,1.883,.241,6.895,3.487,.278,0x182a36);
   for(let j of S){
      const u=j*3.323;
      h.box(u,1.951,.469,.308,3.913,.617,roof,timber);
      h.box(u,2.011,.768,.236,3.426,.119,copper);
      h.lamp(u,2.147,.844,.065,2.664,.045,mint,1.027);
      for(let i=0;i<3;i++)h.box(u,.672+i*1.391,.657,.432,.141,.526,brass);
      h.box(j*2.183,2.639,.38,1.827,1.52,.136,pine);
      for(let k=-2;k<=2;k++)h.box(j*2.191+.291*k,2.651,.482,.094,1.425-.153*k*j,.098,copper);
      h.disk(j*rail,beam,.527,.285,.309,iron,metal,24);
      h.ring(j*rail,beam,.709,.232,.039,brass,metal,21);
      h.lamp(j*rail,beam+.39,.516,.058,.367,.094,j<0?apricot:mint,.891);
      h.box(j*rail,.77,.617,1.274,.128,.293,brass);
      for(let k of S)d.disk(j*rail+.46*k,.78,.803,.039,.103,tin,metal,8)
   }
   h.box(0,.298,.552,6.754,.596,.847,iron,grate);
   h.box(0,.542,.717,6.799,.114,1.043,copper);
   h.box(0,.299,.986,6.323,.235,.122,slate);
   for(let j=-12;j<=12;j++)d.box(.239*j,.298,1.061,.015,.214,.088,brass);
   h.box(0,3.756,.533,7.14,.199,.691,copper);
   h.lamp(0,3.631,.831,6.41,.058,.143,apricot,.851);
   h.box(0,beam,.51,2*rail,.126,.156,slate);
   h.lamp(0,beam,.627,2*rail,.04,.027,ivory,.963);
   for(let i=-12;i<=12;i++)d.box(i*.159,beam-.172,.612,.024,.109,.051,copper);
   sign(h,'isleClock',-rail,2.353,.733,1.872,0,1.24);
   sign(h,'seamClock',rail,2.353,.733,1.872,0,1.34);
   // The two coloured sectors have exactly the duration of each stop.
   h.disk(0,2.597,.543,.963,.201,ink,metal,50);
   h.band(0,2.597,.693,.885,.98,.14,copper,metal,54);
   for(let j=0;j<2;j++){
      const a=PI*(.5-j);
      h.arc(0,2.597,.798,.923,.022,a-tau*dwell/seconds,a,lit(j?apricot:mint,1.531),light,21)
   }
   for(let i=0;i<60;i++){
      const a=i*tau/60,large=i%5===0;
      d.radial(0,2.597,.689,a,large?.648:.756,.839,large?.066:.022,.056,large?lit(ivory,1.117):brass,large?light:metal);
      if(large)d.disk(.576*cos(a),2.597+.576*sin(a),.682,.025,.031,brass,metal,6)
   }
   h.disk(0,2.597,.712,.301,.081,pine,metal,26);
   h.ring(0,2.597,.74,.277,.026,brass,metal,26);
   h.disk(0,2.597,.881,.097,.114,brass,metal,16)
}
function carriage(g){
   g.box(0,0,.0,.643,.209,.144,cyan);
   g.box(0,.132,.01,.52,.089,.123,slate);
   g.box(0,-.093,.019,.698,.047,.191,copper);
   for(let i=-2;i<=2;i++)g.lamp(i*.117,.024,.073,.081,.084,.026,ivory,1.447);
   for(let s of S){
      g.disk(s*.182,-.103,.029,.064,.123,ink,metal,10);
      g.disk(s*.182,-.103,.108,.029,.054,brass,metal,8)
   }
}
export function lineDial(kit){
   const h=new Press(),d=new Press();
   h.place(X,F,N,0,()=>d.place(X,F,N,0,()=>fascia(h,d)));
   kit.add(h,'Train time · east gable',118);kit.add(d,'Train time · divisions',56);
   kit.solid(X,N+.617,7.367,1.224,.357,'Train time · east gable');
   kit.pool(X,N+1.038,mint,4.77,2.649,.581);
   const part=(name,draw)=>{
      const g=new Press();draw(g);
      return kit.add(g,'Train time · '+name,Infinity,false,{moving:true})
   };
   const q=part('cursor',carriage),hand=part('sweep',g=>{
     g.segment([0,-.232],[0,.781],0,.074,.07,lit(apricot,1.203),light,.036);
     g.disk(0,-.206,.011,.094,.067,copper,metal,12)
   });
   hand.position.set(X,F+2.597,N+.791);
   const lights=S.map(j=>{
      const m=part('stop '+j,g=>g.disk(0,0,0,.195,.028,lit(j<0?apricot:mint,1.52),light,18));
      m.position.set(X+j*rail,F+beam,N+.705);return m
   });
   kit.changes.push((t,p,c)=>{
      const on=hypot(p.x-X,p.y-F,p.z-N)*(c.userData.lodScale||1)<88&&p.z>N&&p.y<10.276;
      q.visible=hand.visible=on;
      const train=kit.api.shift.peek();
      for(let i=0;i<2;i++)lights[i].visible=on&&train.terminal===i&&train.u<dwell;
      if(!on)return;
      const u=(train.z-terminals[0])/(terminals[1]-terminals[0]);
      q.position.set(X+rail*(u*2-1),F+beam,N+.916);
      hand.rotation.z=-tau*train.age/seconds
   })
}

import {metal,timber,concrete,light,lit,ink,slate,iron,ivory,orange,copper,brass,silver,blue,leaf,either,tau} from './north-engine.js';
import {crew,produce} from './line-twelve.js';
import {risingSteam} from './dawn-table-heat.js';
import {firstDelivery,bowlX,bowlV,bowlFloor} from './dawn-table-arrival.js';

const {sin,cos,PI}=Math;
const oak=0x8d4d32,porcelain=0xffedc7,jade=0x4ba99e,soup=0xe88728;
const mid=3.81,v=-3.414;
export const matTop=.797;
function tea(h,c){
 h.turn(0,0,0,[[0,0],[.031,0],[.039,.091],[.035,.091],[.031,.062],[0,.062]],c,metal,12,'y');
 h.cylinder(0,.082,0,.034,.003,0x68342b,metal,12);
 h.cylinder(0,.033,0,.036,.012,ivory,metal,12)
}
function bowl(h,x,y,z,r,c){
 h.turn(x,y,z,[[0,0],[r*.57,0],[r*.59,r*.08],[r*.84,r*.27],[r,.77*r],
    [.98*r,.85*r],[r*.917,.85*r],[r*.741,r*.37],[0,r*.22]],c,metal,18,'y');
 h.turn(x,y,z,[[r*.935,.59*r],[r*.986,.72*r]],porcelain,metal,18,'y');
 h.cylinder(x,y+.715*r,z,.907*r,.018*r,soup,metal,16);
 for(let i=0;i<9;i++){
   const u=i*2.391,b=(.17+i*.069)*r;
   h.sphere(x+b*cos(u),y+.722*r,z+b*sin(u),r*.117,[leaf,ivory,0xdb4131][i%3],concrete,6,.492)
 }
}
function lid(h,r){
 h.turn(0,0,0,[[0,0],[r,0],[r,.08*r],[.764*r,.337*r],[.282*r,.436*r],[0,.429*r]],porcelain,metal,20,'y');
 h.cylinder(0,.092*r,0,.998*r,.101*r,jade,metal,20);
 h.turn(0,0,0,[[.136*r,.398*r],[.201*r,.552*r],[.237*r,.628*r],[0,.637*r]],brass,metal,14,'y')
}

function perch(h,x,tone){
 h.box(x,-.028,.107,.443,.049,.216,iron);
 for(let i=0;i<5;i++)h.box(x+.085*(i-2),-.009,.112,.079,.042,.213,tone,timber);
 h.box(x,-.032,.218,.424,.024,.012,brass);
 for(const d of either){
   h.box(x+d*.178,-.039,.114,.031,.028,.194,brass);
   h.disk(x+d*.184,-.032,.226,.009,.005,ivory,metal,7)
 }
}
function diningBar(h,hostU,guestU,west){
 const tone=west?0xd07648:jade;
 // All moving parts fold into the existing display plinth. The rear toe
 // rail stays at cabinet height and out of the housing aisle.
 for(const u of [hostU,guestU]){
   h.box(u,.361,-3.569,.477,.392,.063,slate);
   h.box(u,.222,-3.514,.481,.137,.086,iron);
   h.box(u,.254,-3.453,.437,.029,.076,brass);
   h.box(u,.472,-3.556,.481,.117,.063,oak,timber);
   h.cylinder(u,.507,-3.528,.026,.509,brass,metal,9,'x');
   for(const e of either)h.box(u+.208*e,.509,-3.526,.049,.063,.049,iron)
 }
 h.place(hostU,.526,-3.519,0,()=>perch(h,0,tone));
 for(const d of either){
   const x=mid+d*.274;
   h.box(x,.661,-3.552,.039,.189,.078,iron);
   h.trim([x,.589,-3.524],[x,.748,-3.344],.032,brass)
 }
 h.box(mid,.753,-3.429,.632,.032,.235,oak,timber);
 h.box(mid,.779,-3.426,.641,.02,.237,west?0xcc8155:0xf9bc7e,timber);
 h.box(mid,.762,-3.309,.593,.013,.011,brass);
 h.box(mid,matTop-.004,v,.61,.008,.206,west?0x356766:0x9b4b34,timber);
 for(const d of either)h.box(mid+d*.249,matTop+.001,v,.019,.004,.202,ivory);

}
function ringOfHeat(h){
 for(let j=0;j<20;j++){
   const a=j*tau/20;
   h.turn(.33*cos(a),0,.33*sin(a),[[.015,0],[.021,.026],[.016,.051],[.002,.067+.016*sin(j*19)]],lit(j%3?0xff9c51:0xff6e32,1.329),light,6,'y')
 }
}
function looseClasp(h){
 for(let i=-3;i<=3;i++){
   h.box(.024*i,.011,0,.019,.023,.048,i%2?0xef8544:0xca5330);
   for(const d of either)h.box(.024*i,.009,.026*d,.022,.018,.009,brass)
 }
 h.box(.085,.012,0,.018,.014,.047,silver)
}

export function breakfastShelf(room){
 const {build,west,hostU,guestU,gesture,placeSettings}=room;
 const steam=risingSteam(room,matTop);
 const cup=build('tea',h=>tea(h,west?0x4e729b:0xf39c56));
 const band=west?build('clasp',looseClasp):null;
 build('shutter bar',h=>diningBar(h,hostU,guestU,west));
 const second=build('folding perch',h=>perch(h,0,west?0xd07648:jade));
 second.position.set(guestU,.526,-3.519);
 const bowls=build('two places',h=>{
   for(const d of either)bowl(h,d*.149,0,0,.088,d===1?jade:0xc45a3d)
 });
 const cursors=either.map(dir=>build('spoon',h=>{
   h.sphere(0,-.028,0,.031,silver,metal,10,.231,.734);
   h.trim([0,-.028,0],[-dir*.147,.017,-.033],.015,porcelain);
   h.trim([-dir*.113,.008,-.025],[-dir*.183,.023,-.041],.022,brass)
 }));
 const flame=west?null:build('simmer',ringOfHeat);
 if(flame)flame.position.set(mid,1.12,-3.874);
 return (t,q,distance)=>{
   steam(q,distance);
   const set=placeSettings(t,q,west);
   cup.position.set(set.teaU,set.teaY,set.teaV);
   if(band){
     band.visible=set.hold;
     band.position.set(set.bandU,set.bandY,v);
     band.rotation.y=PI*q.clear*.5;
     band.rotation.z=.396*set.study
   }
   second.rotation.x=(1-q.seat)*PI*.5;
   bowls.visible=q.served>0;
   bowls.position.set(mid,matTop,v-.057*(1-q.served));
   for(const [i,spoon] of cursors.entries()){
     const dir=either[i],lift=gesture(t,q,west,dir===-1);
     spoon.visible=bowls.visible;
     spoon.position.set(mid-dir*(.135+.042*lift),bowls.position.y+.093+.126*lift,bowls.position.z+.022)
   }
   if(flame){
     flame.visible=q.hot>0;
     flame.scale.y=q.hot*(.955+.169*cos(t*4.22)+.118*cos(t*8.1))
   }
 }
}

function basket(h){
 // A slatted delivery tub, with light showing through the hand holds.
 const tub=0x2f75ba;
 h.box(0,.018,0,.407,.035,.288,tub);
 for(const e of either){
   for(let i=-4;i<=4;i++)h.box(i*.044,.108,e*.136,.026,.188,.018,tub);
   h.box(0,.162,e*.137,.393,.029,.021,blue);
   h.box(0,.206,e*.137,.424,.028,.031,tub);
   h.box(e*.196,.111,0,.026,.201,.309,tub);
   for(const s of either)h.box(e*.151,.235,s*.065,.013,.108,.024,brass);
   h.box(e*.151,.296,0,.029,.028,.154,oak,timber)
 }
 for(let i=0;i<8;i++){
   const x=(i%3-1)*.112,y=.17+sin(i*2.1)*.057,z=.071*cos(i*3.107);
   h.sphere(x,y,z,.067,i%3===0?0xff6b3b:i%3===1?0xfcc54c:0x9bca89,concrete,8,1.14);
   h.trim([x,y+.047,z],[x+.016,y+.106,z+.011],.009,leaf)
 }
 for(let i=0;i<7;i++)h.sphere(.063+.068*sin(4*i),.265+.056*cos(i),.046*sin(i),.045,i%2?leaf:0x96b270,concrete,7,1.751,.621)
}
function watch(h){
 h.cylinder(0,.012,0,.076,.023,brass,metal,20);
 h.cylinder(0,.026,0,.063,.005,0x203a53,metal,20);
 for(let i=0;i<12;i++){
   const a=i*tau/12;
   h.box(.052*sin(a),.031,.052*cos(a),.007,.005,.007,ivory)
 }
 h.trim([0,.033,0],[.029,.033,-.031],.006,ivory);
 h.trim([0,.034,0],[-.027,.034,-.012],.007,orange);
 h.cylinder(0,.038,0,.006,.01,brass,metal,9)
}
function link(h){
 h.box(.093,.014,0,.178,.025,.082,0x703529,timber);
 for(let i=0;i<7;i++){
   h.box(.016+i*.026,.029,0,.021,.016,.075,i%2?0xe57439:0xca5330);
   for(const e of either)h.box(.016+i*.026,.018,.043*e,.021,.022,.009,brass)
 }
 h.box(.192,.018,0,.029,.022,.079,brass)
}

export function counterService(room){
 const {build,west}=room,arrival=firstDelivery(room,bowl,link);
 // The centre of the old bench still belongs to the wind-up key or the
 // soup pot. Nothing here is wired to that interaction.
 if(west){
   const mat=build('felt and dial',h=>{
     h.box(0,.008,0,.741,.016,.202,0x2a5554,timber);
     for(const e of either)h.box(.327*e,.018,0,.013,.004,.19,ivory);
     h.place(0,.016,0,0,()=>watch(h))
   });
   mat.position.set(-.329,1.006,-3.659);
   const straps=either.map(e=>build('strap',link));
   return (t,q)=>{
     arrival(q);
     mat.visible=q.watch>.132;
     for(const [i,m] of straps.entries()){
       const e=either[i];
       m.visible=mat.visible&&q.first!==crew;
       m.position.set(-.329+e*.066,1.023,-3.659);
       m.rotation.y=e>0?0:PI
     }
   }
 }
 const tub=build('blue tub',basket);
 const cup=build('covered portion',h=>{
   h.cylinder(0,.008,0,.169,.016,0x376f87,metal,20);
   bowl(h,0,.016,0,.143,jade)
 });
 const cover=build('warming lid',h=>{
   lid(h,.145);
   for(let j=0;j<11;j++){
      const a=j*2.378,r=.063+.018*(j%5);
      h.sphere(r*cos(a),.061-(r-.042)*.216-.022*Math.max(0,(r-.111)/.024),r*sin(a),
         j%3?.005:.009,0xbadfe9,metal,6,.844)
   }
 });
 cup.position.set(bowlX,bowlFloor,bowlV);
 return (t,q)=>{
   arrival(q);
   tub.visible=q.basket>0;
   tub.position.set(.959,1.006,-4.106-.092*(1-q.basket));
   cup.visible=cover.visible=q.first===produce&&q.stove>.298;
   cover.position.set(bowlX+.055*q.served,bowlFloor+.138+.0155*q.served,bowlV);
   cover.rotation.z=-.173*q.served
 }
}

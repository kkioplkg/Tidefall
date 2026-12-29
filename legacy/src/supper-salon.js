import {Craft,pi,tau,cs,sn,path,S,blend,steel,glaze,lacquer,matte,wood,vinyl,stone,wool,emit,
 tube,blue,teal,mint,lagoon,cream,coral,oak,ivory,porcelain,almond,wine,walnut,flame,ruby,
 chrome,brass,copper,gunmetal,sun,leaf,ink,coal,slate,mirror} from './supper-craft.js';
import {stool,bench,dinerTable,lightShade,surface,sauce} from './supper-booths.js';
import {travelCase} from './supper-terminal.js';
import {signs} from './supper-print.js';
import {mug} from './supper-kitchen.js';

// A thick white ceramic dish with a thin oxblood glaze at the rim.
function saucer(h,x,y,z,r=.103){
 const k=r/.103;
 h.turn(x,y,z,[[0,.001],[.058,.001],[.064,.008],[.098,.014],[.103,.018],
   [.103,.022],[.098,.024],[.067,.011],[0,.011]].map(([u,v])=>[u*k,v*k]),porcelain,glaze,20);
 h.ring(x,y+.022*k,z,.098*k,.0017*k,ruby,glaze,22,4);
}
function pastry(h,x,y,z,angle,creamTop){
 h.at(x,y,z,angle,()=>{
   const wedge=[[.049,0,-.043],[-.082,0,-.013],[.052,0,.04],[.063,0,.014],[.062,0,-.016],[.049,0,-.043]];
   let level=0;
   for(const [height,c] of [[.009,0x84361b],[.006,almond],[.015,0xb56c39],[.009,creamTop],
     [.011,0xb46837],[.009,porcelain],[.004,0xab221e]]){
     const points=wedge.map(([u,,v])=>[u,level+height,v]);
     h.skin(points.map(([u,,v])=>[[u,level,v],[u,level+height,v]]),c,c===0xab221e?glaze:stone);
     if(c===0xab221e)h.lid(points,c,glaze);
     level+=height;
   }
   for(let j=0;j<4;j++)h.orb(.026,.064,.014*j-.024,.011,porcelain,glaze,8,.83,1.13);
   h.orb(.015,.077,.006,.014,0xc52118,glaze,9,.868,1);
   h.rail([.014,.084,.005],[.023,.102,.012],.0015,leaf,matte,5);
 });
}
function sweets(h){
 // The two people sharing a slice brought their old boarding cards
 // and a photograph. Their cups face opposite ways on the same table.
 const x=13.91,z=-1.46,y=surface;
 for(const s of S){
   const u=x+s*.233,v=z+.185+s*.023;
   mug(h,u,y,v,s>0?-.661:2.648,s>0?teal:0xb63029,1.131);
   h.at(x+s*.231,y+.004,z-.013,s*.221,()=>{
     h.box(0,0,0,.079,.006,.166,almond,wool);
     h.box(.004,.004,-.012,.082,.004,.144,porcelain,wool);
     h.rail([.01,.012,-.103*s],[.01,.012,.047*s],.006,mirror,steel,6);
     h.orb(.01,.012,.064*s,.016,chrome,steel,9,.29,1.558);
   });
 }
 saucer(h,x,y,z+.056,.136);
 pastry(h,x,y+.016,z+.044,2.261,0xf1c88b);
 for(let j=0;j<5;j++)h.orb(x+.069+.013*sn(j*2.814),y+.024,z+.007+.021*j,.004,0xbd7436,stone,5);
 for(let j=0;j<2;j++){
   const u=17.692+.223*j,v=-5.098-3.304*j;
   h.at(u,y+.006,v,-.342+j*.731,()=>{
     h.box(0,0,0,.186,.009,.198,teal,vinyl);
     h.box(.003,.003,0,.187,.003,.194,porcelain,wool);
     h.label(.002,.007,0,.185,.19,j?signs.burger:signs.stack,.758,0,-pi*.5);
   });
   if(!j){
     mug(h,u+.293,y,v+.126,-1.036,porcelain);
     h.rail([u+.154,y+.011,v+.112],[u+.274,y+.011,v+.017],.005,teal,glaze,6);
   }
 }
}
function aloe(h,x,y,z,scale=1){
 h.at(x,y,z,0,()=>{
   h.turn(0,0,0,[[.087,.003],[.094,.006],[.119,.161],[.127,.163],[.128,.181],[.103,.182]],
     0xa25f40,stone,13);
   h.cylinder(0,.169,0,.111,.017,0x281515,matte,11);
   h.cylinder(0,.145,0,.119,.008,ivory,glaze,14);
   for(let j=0;j<16;j++){
     const angle=j*2.399,r=.207-.0091*j+.019*sn(j*1.714),height=.112+j*.017+.056*sn(j*6.253);
     const dx=cs(angle),dz=sn(angle),col=blend(leaf,0x88a959,.41+.37*sn(j*3.717));
     const rows=path(5,t=>{
       const w=(.047+.018*sn(j*4.32))*Math.pow(Math.max(0,sn(pi*t)),.849);
       const radius=.037+r*t*t,yp=.169+height*t-.067*t*t*t*t;
       return [-1,0,1].map(s=>[radius*dx+s*w*dz,yp+Math.abs(s)*.196*w,radius*dz-s*w*dx]);
     });
     h.skin(rows,col,glaze);
   }
 },scale);
}
function bar(h,d,map,solid){
 const x=3.973,z=-.649,y=1.067,w=6.827;
 h.cushion(x,y-.041,z,w,.082,.721,.119,.013,0xeac998,stone,5);
 h.trim(x,y-.049,z,w+.004,.726,.117,.058,chrome);
 h.trim(x,y-.043,z,w+.009,.729,.119,.011,coral,glaze);
 h.trim(x,y-.074,z,w+.011,.732,.119,.011,ivory,emit+.82);
 h.box(x,.585,-.479,w-.269,.811,.368,teal,lacquer);
 h.box(x,.199,-.479,w-.107,.283,.449,coal,vinyl);
 h.box(x,.321,-.721,w-.104,.036,.048,brass);
 h.box(x,.893,-.721,w-.104,.043,.048,cream,emit+.813);
 h.rail([.882,.289,-.964],[7.092,.289,-.964],.029,chrome,steel,9);
 for(let i=0;i<5;i++){
   const u=1.354+1.306*i,v=-1.375+(i%2?.012:-.067);
   h.box(u,.534,z,.139,.986,.141,gunmetal);
   h.rail([u,.289,z],[u,.289,-.964],.018,gunmetal,steel,6);
   stool(h,u,v,.746,0,i%2?0xb43331:0x9a2833);
   map.under(u,v,.386,.412,.783);
   if(i%2===0)lightShade(h,u,2.29,z,.233,i===2?flame:teal);
 }
 h.box(x,1.131,-.368,w-.117,.124,.043,chrome);
 map.solid(x,-.523,w-.146,.511);
 solid(.315,7.426,.164,1.652);
 for(const u of [2.098,5.717]){
   d.cushion(u,y+.02,-.542,.309,.035,.156,.024,.008,teal,lacquer,3);
   d.cushion(u-.059,y+.111,-.536,.122,.161,.066,.023,.006,chrome,steel,3,'z');
   d.box(u-.059,y+.147,-.579,.097,.094,.029,porcelain,wool);
   sauce(d,u+.054,y+.04,-.546,flame);sauce(d,u+.116,y+.04,-.522,sun);
 }
 mug(d,3.514,y,-.719,2.514,blue,1.256);
 saucer(d,3.999,y,-.728,.108);
 pastry(d,3.999,y+.011,-.729,-.721,0xffe6a3);
 d.at(4.312,y+.006,-.679,.083,()=>{
   d.box(0,0,0,.192,.009,.137,wine,vinyl);
   d.label(0,.006,0,.183,.116,signs.poster,.84,0,-pi*.5);
 });
 aloe(d,.817,y,-.577,1.123);aloe(d,7.119,y,-.607,.94);
 mug(d,6.769,y,-.864,-1.492,porcelain,1.14);
 d.at(6.361,y+.002,-.691,.422,()=>{
   d.box(0,0,0,.142,.004,.228,almond,wool);
   d.label(0,.0026,0,.141,.212,signs.docket,.763,0,-pi*.5);
 });
}
function jukebox(h,d,map,solid){
 // Side-entry 45 rpm changer from LOWTIDE. A motor turns the off-centre
 // label while the arm is seated; the sleeve and motor stay still.
 const z=-4.363,center=1.537;
 h.at(.567,0,z,pi*.5,()=>{
   h.cushion(0,.143,0,1.173,.204,.673,.103,.033,coal,lacquer,5);
   h.cushion(0,.261,0,1.149,.122,.652,.088,.024,chrome,steel,5);
   h.cushion(0,.977,0,1.078,1.481,.531,.226,.017,oak,wood,6,'z');
   h.disk(0,center,0,.542,.542,walnut,wood,33);
   h.disk(0,center,.237,.51,.126,gunmetal,steel,32);
   h.cushion(0,.734,.273,.94,.937,.113,.137,.027,walnut,wood,5,'z');
   h.cushion(0,.684,.32,.647,.704,.087,.149,.012,ink,wool,5,'z');
   h.disk(0,center,.302,.433,.051,blue,glaze,31);
   for(let [r,w,v,c,k] of [[.534,.059,.271,chrome,steel],[.491,.041,.313,coral,tube+1.392],
     [.442,.022,.325,brass,steel],[.416,.013,.34,cream,emit+1.232]]){
     h.ring(0,center,v,r,w,c,k,27,7,'z',0,pi);
     for(let s of S)h.rail([s*r,.303,v],[s*r,center+.006,v],w,c,k,7);
   }
   h.cushion(0,1.208,.357,1.158,.324,.149,.061,.019,lagoon,lacquer,4,'z');
   h.box(0,1.335,.44,1.037,.031,.031,chrome);
   h.box(0,1.082,.44,1.033,.038,.03,brass);
   h.cushion(0,1.201,.447,.967,.183,.054,.043,.013,ivory,emit+.767,4,'z');
   h.disk(0,.334,.337,.161,.104,brass,steel,19);
   h.label(0,.337,.393,.219,.219,signs.dog,1.476);
 });
 d.at(.567,0,z,pi*.5,()=>{
   d.disk(0,1.637,.344,.225,.037,chrome,steel,31);
   d.disk(0,1.637,.372,.216,.022,ink,wool,31);
   for(let i=0;i<6;i++)d.ring(0,1.637,.384,.082+i*.022,.003,slate,steel,27,4,'z');
   d.disk(0,1.637,.388,.073,.016,flame,lacquer,17);
   d.flash(7,1.637,()=>{
     d.disk(0,1.597,.403,.017,.009,cream,glaze,8);
     d.ring(0,1.637,.404,.177,.004,chrome,steel,6,4,'z',.113,.483);
   },z);
   d.disk(0,1.637,.407,.011,.024,brass,steel,9);
   d.tube([[.249,1.488,.392],[.256,1.571,.392],[.194,1.709,.411],[.134,1.723,.415]],.009,chrome);
   d.box(.131,1.721,.419,.071,.022,.021,ivory,glaze);
   d.disk(.248,1.487,.398,.039,.061,brass,steel,14);
   for(let t of S){
     d.disk(t*.346,1.467,.343,.036,.066,chrome,steel,11);
     d.disk(t*.346,1.467,.383,.022,.027,mint,emit+1.527,10);
     d.disk(t*.507,1.201,.441,.061,.071,chrome,steel,12);
     d.disk(t*.507,1.201,.483,.031,.019,ruby,lacquer,12);
     d.rail([t*.365,1.044,.347],[t*.365,.336,.347],.018,brass,steel,6);
     d.rail([t*.442,.658,.345],[t*.537,.659,.345],.013,chrome,steel,6);
   }
   for(let j=0;j<12;j++){
     const u=-.391+j*.071;
     d.box(u,1.194,.475,.061,.111,.032,j%3?ink:wine,vinyl);
     d.box(u,1.216,.497,.041,.014,.013,cream);
     d.flash(2,j/12,()=>d.box(u,1.167,.498,.038,.014,.014,j%2?mint:coral,emit+1.87),.467);
   }
   for(let i=0;i<12;i++){
     const u=-.269+i*.049;
     const dz=.036+.024*cs(i*.578);
     d.box(u,.704,.353+dz,.009,.593,.011,brass);
   }
   for(let i=0;i<8;i++){
     d.rib([-.318,.384+i*.072,.385],[0,.471+i*.072,.411],.017,.012,brass);
     d.rib([0,.471+i*.072,.411],[.319,.384+i*.072,.385],.017,.012,brass);
   }
 });
 map.under(.639,z,.654,.968);
 map.light(.819,z,1.32,1.889,'#ed5626',.453);
 solid(.1,1.139,3.704,5.053);
}
function lounge(h,d,map,solid){
 // Quiet train-facing booth, a forgotten travel case and a folded chart.
 const z=-8.725;
 for(let s of S){
   const x=2.152+s*1.024;
   bench(h,x,z,-pi*.5*s,2.261,s>0?teal:ruby);
   map.under(x,z,.549,1.226);
 }
 dinerTable(h,2.152,z,pi*.5,1.795,.911,0xe9dbbd);
 map.under(2.152,z,.681,1.187);
 lightShade(h,2.152,2.194,z,.296,flame);
 travelCase(d,1.022,.045,-6.786,.397,teal,.467,.656);
 map.under(1.024,-6.786,.47,.414);
 solid(.155,3.653,7.411,10.299);
 solid(.641,1.371,6.552,7.049);
 mug(d,2.407,surface,-8.182,.334,teal);
 d.at(1.94,surface+.004,-8.344,.469,()=>{
   d.box(0,0,0,.077,.008,.181,slate);
   d.label(0,.005,0,.072,.178,signs.flights,1.317,0,-pi*.5);
 });
 d.at(2.133,surface+.004,-8.872,.227,()=>{
   d.box(0,.002,0,.528,.006,.296,porcelain,wool);
   d.label(0,.007,0,.511,.273,signs.poster,.636,0,-pi*.5);
   d.rail([-.176,.013,-.147],[-.191,.012,.13],.005,almond,wool,5);
   d.rail([.176,.013,-.147],[.163,.012,.13],.005,almond,wool,5);
 });
 aloe(d,2.151,surface,-9.387,.762);
 h.cushion(.179,2.147,-8.123,.091,2.186,4.958,.113,.028,chrome,steel,4,'x');
 h.label(.232,2.151,-8.128,4.782,1.986,signs.mural,1.034,pi*.5);
 h.box(.255,3.219,-8.114,.116,.088,4.863,brass);
 h.box(.317,3.153,-8.114,.147,.063,4.742,ivory,emit+1.339);
 for(let i=0;i<2;i++){
   const x=1.323+i*1.868;
   h.cushion(x,2.174,-10.762,1.51,1.543,.097,.056,.013,brass,steel,4,'z');
   h.box(x,2.174,-10.696,1.436,1.47,.036,almond,wool);
   h.label(x,2.174,-10.671,1.391,1.412,i?signs.stack:signs.burger,.869);
   h.box(x,3.094,-10.637,1.35,.061,.198,gunmetal);
   h.box(x,3.061,-10.546,1.319,.031,.067,ivory,emit+1.588);
 }
 // Pilots' clipped postcards and postcards returned from elsewhere.
 const x=17.487;
 h.cushion(x,1.943,-10.771,2.377,1.254,.096,.081,.019,oak,wood,4,'z');
 h.box(x,1.946,-10.708,2.271,1.133,.043,0xb48362,wool);
 for(let j=0;j<8;j++){
   const u=x-.759+.519*(j%4),y=2.168-.472*Math.floor(j/4)+.049*sn(j*4.883);
   d.at(u,y,-10.656+.003*j,0,()=>{
     d.box(0,0,0,.449,.312,.013,porcelain,wool);
     d.label(0,.014,.009,.418,.251,[signs.ticket,signs.mural,signs.stack,signs.poster,signs.dog,signs.pass,signs.burger,signs.flights][j],.733);
     d.disk(0,.142,.018,.019,.03,j%2?coral:mint,glaze,8);
   },1,0,.143*sn(j*3.969));
 }
 h.box(x,2.704,-10.539,2.394,.071,.248,brass);
 h.box(x,2.658,-10.473,2.268,.039,.092,ivory,emit+1.294);
 // Heavy floor pots are confined to the shaded corners.
 for(const [u,dz,r] of [[.699,2.714,2.966],[.693,5.877,2.898],[16.219,10.191,2.938]]){
   aloe(h,u,.04,-dz,r);
   map.under(u,-dz,.579,.567);
   solid(u-.319,u+.319,dz-.312,dz+.309);
 }
}
export function salon(a,solid){
 const h=new Craft(),d=new Craft(),map=a.map;
 bar(h,d,map,solid);sweets(d);
 jukebox(h,d,map,solid);lounge(h,d,map,solid);runwayClock(h,d);
 a.batch(h,'Diner stools, booths and low lounge',41);
 a.batch(d,'Record changer, cups and memorabilia',16);
}
// The enamel runway clock is keyed to the same 02:07 shift as the
// paper receipt. No wall-clock time is read while exporting a fixed frame.
function runwayClock(h,d){
 const y=2.278,z=-1.891;
 h.at(.192,y,z,pi*.5,()=>{
   for(let s of S)for(let j=0;j<3;j++){
      const w=.613-j*.115;
      h.rib([s*.612,.084-.111*j,.081],[s*(.612+w),.139-.111*j,.081],.079,.061,j?chrome:brass,steel,.036);
   }
   h.disk(0,0,.071,.619,.137,gunmetal,steel,37);
   h.disk(0,0,.118,.577,.084,teal,glaze,37);
   h.ring(0,0,.164,.582,.024,chrome,steel,37,6,'z');
   h.ring(0,0,.161,.549,.011,mint,emit+1.187,41,5,'z');
   h.disk(0,0,.167,.508,.026,cream,emit+.589,42);
   h.ring(0,0,.181,.391,.004,copper,steel,48,4,'z');
   for(let i=0;i<60;i++){
     const a=i*tau/60,r=i%5===0?.389:.442;
     h.rib([r*cs(a),r*sn(a),.192],[.473*cs(a),.473*sn(a),.192],i%5?.01:.034,.011,i%5?oak:blue);
   }
   h.disk(0,0,.26,.032,.023,brass,steel,12);
   h.label(0,-.198,.184,.127,.127,signs.dog,.987);
 });
 d.at(.192,y,z,pi*.5,()=>{
   d.flash(10,y,()=>d.rib([0,-.077,.211],[0,.265,.211],.046,.012,blue,glaze,.026),z);
   d.flash(11,y,()=>d.rib([0,-.074,.225],[0,.386,.225],.037,.012,teal,glaze,.015),z);
   d.flash(12,y,()=>{
     d.rail([0,-.112,.243],[0,.448,.243],.007,flame,glaze,6);
     d.ring(0,-.116,.243,.033,.008,ruby,glaze,10,4,'z');
   },z);
 });
}

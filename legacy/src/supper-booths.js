import {Craft,pi,tau,S,cs,sn,blend,path,steel,glaze,lacquer,matte,wood,vinyl,stone,wool,emit,
 chrome,mirror,gunmetal,brass,almond,porcelain,ivory,cream,marble,wine,ruby,teal,blue,coral,
 ink,coal} from './supper-craft.js';
import {signs} from './supper-print.js';

const flameColour=0xb6422e;

export const surface=.762;
export function lightShade(h,x,y,z,r=.247,shell=teal){
 h.cylinder(x,(4.579+y)*.5,z,.008,4.579-y,gunmetal,steel,6);
 h.cylinder(x,4.408,z,.089,.099,teal,lacquer,11);
 h.cylinder(x,4.352,z,.069,.027,brass,steel,11);
 h.cylinder(x,y+r*.894,z,r*.173,r*.491,brass,steel,12);
 h.turn(x,y,z,[[.143,.734],[.306,.697],[.515,.538],[.607,.363],[.968,.141],[1,.027],[.981,-.079],[.919,-.089],[.694,.049]]
   .map(([a,b])=>[a*r,b*r]),shell,lacquer,21);
 h.ring(x,y-.048*r,z,r*.979,.011,mirror,steel,22,5);
 h.cylinder(x,y-.061*r,z,r*.951,.013,cream,emit+1.977,22);
 h.orb(x,y-.066*r,z,.419*r,ivory,emit+2.316,15,.411,1);
}
export function stool(h,x,z,y=.746,yaw=0,c=ruby){
 h.at(x,0,z,yaw,()=>{
   h.turn(0,0,0,[[.161,.043],[.173,.055],[.171,.079],[.111,.104],[.066,.126],[.046,.161],[.046,y-.181],[.124,y-.136]],
     chrome,steel,16);
   h.cylinder(0,.175,0,.053,.036,teal,lacquer,13);
   h.cylinder(0,y-.176,0,.061,.081,brass,steel,13);
   h.cylinder(0,y-.136,0,.187,.068,gunmetal,steel,18);
   h.ring(0,y-.098,0,.193,.014,mirror,steel,20,4);
   h.turn(0,y,0,[[.147,-.112],[.203,-.091],[.208,-.067],[.201,-.028],[.18,-.009],[.126,0],[0,.001]],c,vinyl,21);
   h.ring(0,y-.027,0,.195,.006,almond,glaze,20,4);
   h.ring(0,y*.392,0,.161,.013,chrome,steel,16,4);
   for(let s of S)h.rail([.03*s,y*.392,0],[.158*s,y*.392,0],.011,chrome,steel,5);
 });
}
export function bench(h,x,z,yaw,w,c=ruby){
 h.at(x,0,z,yaw,()=>{
   const max=w*.5;
   h.cushion(0,.124,-.027,w-.164,.162,.596,.067,.011,coal,matte,3);
   h.cushion(0,.278,-.024,w-.03,.233,.689,.099,.024,teal,lacquer,3);
   h.trim(0,.179,-.024,w-.018,.693,.107,.026,chrome,steel,3);
   h.trim(0,.361,-.024,w-.018,.701,.111,.035,mirror,steel,3);
   h.cushion(0,.443,.012,w,.137,.621,.108,.026,c,vinyl,4);
   h.trim(0,.452,.012,w+.005,.625,.104,.009,almond,glaze,4);
   h.at(0,.797,-.324,0,()=>{
     h.cushion(0,0,0,w+.029,.746,.171,.119,.029,teal,lacquer,4,'z');
     h.cushion(0,.046,.091,w-.065,.593,.078,.071,.021,ink,vinyl,4,'z');
     // Shallow channels between upholstered pleats, sharing a single
     // curved eyebrow. No flat printed button texture.
     const n=Math.max(5,Math.floor(w/.149)),dw=(w-.109)/n;
     for(let i=0;i<n;i++){
       const a=(i+.5-n*.5)*dw;
       h.skin(path(5,t=>{
         const u=a+(t-.5)*dw,cap=.011+.029*Math.pow(Math.abs(2*t-1),1.37);
         const edge=Math.abs(u/max),k=.021*edge*edge;
         const rr=.168-cap;
         return [[u,-.288,.087],[u,-.27,rr-.019],[u,-.211,rr],[u,.171,rr+.012],[u,.241-k,rr],[u,.261-k,.104]];
       }),c,vinyl);
     }
     h.cushion(0,.311,.081,w+.011,.133,.162,.063,.026,almond,vinyl,5,'z');
     h.box(0,.322,.17,w-.151,.018,.018,cream,glaze);
     h.box(0,.269,-.097,w-.256,.038,.037,chrome,steel);
     for(let s of S){
       const u=s*(max-.019);
       h.box(u,.032,.102,.033,.499,.043,chrome,steel);
       h.box(u,.031,-.091,.033,.511,.026,gunmetal,steel);
     }
   },1,-.087);
   h.cushion(0,.524,-.201,w-.073,.073,.138,.031,.019,blend(c,wine,.32),vinyl,3,'z');
 });
}
export function dinerTable(h,x,z,yaw,w,d,c=marble){
 h.at(x,0,z,yaw,()=>{
   h.turn(0,0,0,[[.209,.038],[.226,.047],[.218,.073],[.163,.094],[.104,.098],[.066,.153],[.061,.634],[.138,.67],[.171,.704]],
     gunmetal,steel,18);
   h.cylinder(0,.167,0,.068,.052,chrome,steel,16);
   h.cylinder(0,.628,0,.083,.085,chrome,steel,16);
   h.cushion(0,surface-.041,0,w-.005,.071,d-.005,.126,.012,blue,lacquer,5);
   h.trim(0,surface-.04,0,w,d,.126,.053,chrome,steel,5);
   h.trim(0,surface-.049,0,w+.004,d+.004,.126,.011,ivory,glaze,5);
   h.trim(0,surface-.031,0,w+.004,d+.004,.126,.009,coral,glaze,5);
   h.cushion(0,surface-.0085,0,w-.006,.017,d-.006,.124,.0054,c,stone,6);
 });
}
export function sauce(h,x,y,z,c=coral){
 h.turn(x,y,z,[[.017,0],[.022,.006],[.022,.09],[.019,.117],[.011,.13],[.011,.139]],c,lacquer,12);
 h.cylinder(x,y+.14,z,.013,.014,porcelain,glaze,12);
 h.cylinder(x,y+.158,z,.008,.026,c,glaze,10,'y',.002);
 h.cylinder(x,y+.061,z,.0225,.035,ivory,wool,12);
}
function setting(h,x,z,yaw=0,hero=false){
 h.at(x,surface,z,yaw,()=>{
   h.cushion(0,.009,0,.174,.018,.111,.013,.003,blue,lacquer,3);
   h.cushion(-.032,.064,-.006,.092,.103,.063,.018,.003,chrome,steel,3,'z');
   h.box(-.032,.072,.027,.073,.017,.003,ink);
   h.q([-.064,.071,.032],[-.001,.071,.032],[-.011,.126,.04],[-.049,.129,.037],porcelain,wool);
   h.q([-.059,.08,.03],[-.009,.08,.029],[-.019,.133,.022],[-.061,.131,.021],almond,wool);
   h.box(-.029,.028,.026,.059,.007,.003,brass);
   for(let s of S){
     const u=.046,v=s*.026;
     h.cylinder(u,.052,v,.021,.073,s>0?0xe4dcc4:0x574432,stone,11,'y',.017);
     h.cylinder(u,.091,v,.018,.018,mirror,steel,11);
     if(hero)for(let j=0;j<6;j++)h.cylinder(u+.011*cs(tau*j/6),.101,v+.011*sn(tau*j/6),.0018,.001,ink,matte,4);
   }
   if(hero){
     h.cushion(0,.011,-.098,.113,.022,.046,.009,.002,teal,lacquer,3);
     h.cushion(0,.135,-.098,.088,.1,.014,.021,.004,chrome,steel,3,'z');
     h.label(0,.135,-.09,.081,.081,signs.seat,1.27);
     h.cylinder(0,.059,-.098,.004,.073,brass);
   }
 });
}
function windowSeat(h,detail,map,solid,seat){
 const theta=seat.a-pi*.5,u=seat.z-95.3,v=9-seat.x;
 const x=u+sn(theta)*.676,z=v+cs(theta)*.676;
 // Booth 09 is turned towards the apron. Objects flanking the tray are
 // authored in guest coordinates to preserve a clear view of the aircraft.
 bench(h,u,v,theta,1.164,0xad2937);
 dinerTable(h,x,z,theta,1.258,.786,0xe2c394);
 h.at(x,0,z,theta+pi,()=>{
   setting(h,.474,-.172,.207,true);
   sauce(h,-.499,surface,-.183,0xd4321a);
   sauce(h,-.44,surface,-.201,0xe79820);
   h.cushion(-.463,surface+.008,-.187,.148,.016,.087,.025,.004,teal,lacquer,3);
   h.at(-.463,surface+.006,.01,.16,()=>{
     h.box(0,0,0,.151,.009,.208,teal,wood);
     h.box(.002,.001,0,.153,.006,.197,almond,wool);
     h.box(0,.007,0,.152,.003,.209,ruby,vinyl);
     h.label(0,.009,0,.135,.186,signs.burger,.887,0,-pi*.5);
     h.rail([-.074,.007,.105],[-.074,.007,-.105],.004,brass,steel,8);
   });
 });
 lightShade(h,17.536,2.473,-1.146,.273,0xd54031);
 map.under(x,z,.674,.458,.817);map.under(u,v,.714,.571);
 solid(16.627,18.686,.361,2.251);
 solid(16.047,16.657,.169,1.332);
}
function friends(h,detail,map,solid){
 const x=13.91,z=-1.47;
 for(let s of S){
   const u=x+s*.74;
   bench(h,u,z,-pi*s*.5,1.521,ruby);
   map.under(u,z,.532,.844);
 }
 dinerTable(h,x,z,pi*.5,1.334,.717);
 map.under(x,z,.571,.726,.769);
 setting(detail,x,z+.48,pi);
 lightShade(h,x,2.277,z+.05,.239,teal);
 solid(x-1.208,x+1.208,.471,2.262);
 // Fran's folded address, kept in Hugo's wallet for ten years.
 detail.at(x+.119,surface+.005,z-.221,.353,()=>{
   detail.box(0,0,0,.163,.004,.129,almond,wool);
   detail.label(0,.0026,0,.162,.128,signs.ground,1.137,pi,-pi*.5);
 });
 detail.at(x-.131,surface+.005,z-.23,pi-.247,()=>{
   detail.box(0,0,0,.173,.004,.077,almond,wool);
   detail.label(0,.0025,0,.172,.076,signs.ticket,.952,0,-pi*.5);
 });
 detail.at(x-.058,surface+.004,z-.41,-.411,()=>{
   detail.box(0,0,0,.171,.008,.116,porcelain);
   detail.label(0,.005,0,.157,.087,signs.poster,.925,pi,-pi*.5);
 });
}
export function booths(a,solid,seat){
 const h=new Craft(),detail=new Craft(),map=a.map;
 windowSeat(h,detail,map,solid,seat);friends(h,detail,map,solid);
 for(let j=0;j<2;j++){
   const x=17.947,z=-5.121-3.304*j;
   for(const s of S){
     bench(h,x,z+s*.784,s<0?0:pi,1.656,j?teal:ruby);
     map.under(x,z+s*.817,.87,.513);
   }
   dinerTable(h,x,z,0,1.476,.767);
   lightShade(h,x,2.287,z,.246,j?flameColour:teal);
   setting(detail,x+.536,z,pi*.5);
   map.under(x,z,.811,.431);
 }
 // Close the narrow strip between the final booth and the post board.
 solid(17.085,19.218,3.799,10.832);
 a.batch(h,'Window seating and counter stools',49);
 a.batch(detail,'Table settings and boarding cards',17);
}

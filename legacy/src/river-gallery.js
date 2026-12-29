import {DECK as Y,BRIDGE,FORUM,axis,frame} from './observatory-layout.js';
import {STEEL,BRASS,WOOD,MARBLE,LINEN,GRILLE,PRINT,navy,ink,bronze,brass,black,alloy,indigo,carbon,honey,pearl,ice,jade,wood,ruby,sides,point,TAU} from './observatory-material.js';
import {packetPose,berth,period,mooring} from './river-life-route.js';
import {label} from './civic-room.js';
const {sin,cos,PI}=Math;
const deep=0x154058,slate=0x2b4857,walnut=0x6a3830,patina=0x43716a;
const face=(o,f,y=Y)=>({
  p:(u,h,s)=>point(f.at(u,s),y+h),
  b:(u,h,s,w,d,t,c,m=STEEL,l=0)=>o.box(...point(f.at(u,s),y+h),w,d,t,c,l,m,f.angle),
  pin:(u,h,s,r,D,c,m=BRASS,l=0,k=12,r2=r)=>o.post(point(f.at(u,s),y+h),point(f.at(u,s+D),y+h),r,c,l,m,r2,k)
});
// A glazed case directly above the settee. Its back is split vertically so
// the bronze roof lamps can throw shadows over a ribbed dark velvet lining.
function casework(work,scene){
 const o=work.craft('South glass · The old port boatyard',Y,92);
 const f=frame([-189.78,-538.214],[0,-1]),{p,b,pin}=face(o,f);
 const lamp=(u,h,s,c,power,r)=>o.lamp(...p(u,h,s),c,power,r);
 lamp(0,3.243,.951,pearl,2.37,2.482);
 for(let s of sides){
    lamp(s*1.714,3.012,1.066,s>0?honey:ice,2.047,1.414);
    lamp(s*2.644,1.615,.814,ice,1.481,1.035);
    lamp(s*2.358,4.175,.861,0xf9bb74,1.069,1.509)
 }
 b(0,2.578,.238,5.991,2.712,.289,walnut,WOOD);
 b(0,2.584,.414,5.726,2.391,.091,deep,GRILLE);
 for(let j=-29;j<=29;j++){
   const u=j*.096;
   b(u,2.569,.466,.026,2.334,.03,j%5?slate:bronze,BRASS,j%5?.013:.063)
 }
 for(const s of sides){
   const h=s<0?1.351:3.754;
   b(0,h,.906,6.072,.167,1.492,ink,MARBLE);
   b(0,h,1.653,6.122,.061,.042,brass,BRASS,.119);
   b(0,h-s*.071,1.62,5.772,.029,.037,s>0?pearl:honey,STEEL,.52);
   if(s<0)for(const i of sides){
      b(i*2.857,2.544,.623,.136,2.429,.247,bronze,BRASS);
      b(i*2.884,2.562,1.563,.044,2.358,.059,brass,BRASS,.09);
      b(i*2.853,2.557,.864,.028,2.228,.039,pearl,STEEL,.533)
   }
   o.glass(f.at(s*2.879,.588),f.at(s*2.879,1.559),Y+1.395,Y+3.75,0xffcd85,.261);
   // Mooring rings on each end are solid turned brass.
   pin(s*2.576,2.571,.458,.212,.083,black);
   pin(s*2.576,2.571,.546,.119,.047,brass,BRASS,.142);
   o.hoop(...p(s*2.576,2.56,.573),.174,.024,bronze,.079,BRASS,[0,f.angle,0],22);
   b(s*1.196,1.516,1.038,.319,.163,.763,walnut,WOOD);
   b(s*1.196,1.641,1.038,.184,.186,.407,brass,BRASS);
   for(const k of sides)o.post(p(s*1.196,1.632,1.038),p(s*1.196,1.942,1.038+k*.351),.037,bronze,.05,BRASS,.057,8)
 }
 for(let j=-2;j<=2;j++){
   o.drum(...p(j*.991,3.637,1.251),.144,.091,bronze,.067,BRASS,18,.118);
   o.drum(...p(j*.991,3.587,1.251),.104,.018,pearl,1.24,BRASS,14)
 }
 o.glass(f.at(-2.878,1.561),f.at(2.878,1.561),Y+1.438,Y+3.665,0xaee2ff,.122);
 const starling=scene.userData.ferry.model();
 starling.scale.setScalar(.225);starling.position.set(...p(0,1.937,1.025));o.group.add(starling);
 label(o,f,'freedom',Y+4.359,3.433,.86,.671,.936);
 for(let j of sides){
   b(j*2.222,4.366,.429,.619,.68,.297,teal,STEEL);
   o.sign(f.at(j*2.222-.206,.591),f.at(j*2.222+.206,.591),Y+4.355,.423,j<0?'volume0':'volume3',.791,PRINT);
   for(let i=0;i<9;i++)b(j*(1.981+i*.081),4.951+i*.031,.368,.047,.319+i*.061,.128,brass,BRASS,.084)
 }
 o.finish()
}
const teal=0x245058;
// The pen follows the exact same time-distance curve and pauses at the
// same berth as the sailing packet. Neither waiting nor looking costs a trip.
function locator(work,plan){
 const f=frame([-165.98,-535.886],[0,1]),o=work.craft('South glass · Live harbour plot',Y,68);
 const {p,b,pin}=face(o,f),scale=.00997;
 const u=x=>(x-9)*scale,v=z=>2.196-(z+128.29)*scale;
 o.lamp(...p(.417,2.372,1.413),ice,1.416,1.73);
 o.lamp(...p(-.814,1.32,.821),pearl,2.042,1.222);
 b(0,2.242,.241,3.361,3.641,.306,wood,WOOD);
 b(0,2.253,.413,3.241,3.522,.082,bronze,BRASS);
 b(0,2.194,.465,3.074,3.211,.039,navy,GRILLE);
 b(0,2.187,.498,2.581,2.882,.051,deep,STEEL);
 for(let i=-7;i<=7;i++){
    b(0,2.19+i*.186,.53,2.45,.008,.013,steel,BRASS,.043);
    if(Math.abs(i)<7)b(i*.188,2.19,.531,.008,2.678,.011,steel,BRASS,.041);
    for(const s of sides)b(s*1.376,2.202+i*.186,.528,i%3?.106:.182,.018,.049,i%3?bronze:pearl,BRASS,i%3?.084:.44)
 }
 const pen=(s,depth)=>p(u(s.x),v(s.z),depth);
 let prev=packetPose(0);
 for(let i=1;i<=191;i++){
    const next=packetPose(period*i/191);
    o.post(pen(prev,.554),pen(next,.554),.0123,0x75bccc,.538,BRASS,.0123,5);
    if(i%5===0&&Math.hypot(next.x-berth.x,next.z-berth.z)>10)pin(u(next.x),v(next.z),.556,.022,.016,brass,BRASS,.843,8);
    prev=next
 }
 for(let i=0;i<2;i++)o.hoop(...pen(berth,.593),.102+i*.047,.0083,honey,.761,BRASS,[0,f.angle,0],24);
 const berthX=u(berth.x),berthH=v(berth.z);
 o.post(p(berthX-.094,berthH,.571),p(-.132,berthH,.571),.007,pearl,.786,BRASS,.007,4);
 b(-.677,berthH,.591,1.091,.489,.068,walnut,WOOD);
 o.sign(f.at(-1.177,.636),f.at(-.181,.636),Y+berthH,.433,'plaque2',.827,PRINT);
 label(o,f,'freedom',Y+4.232,3.462,.748,.458,.877);
 b(0,.592,.633,3.58,.114,.971,navy,MARBLE);
 b(0,.519,1.091,3.489,.041,.04,brass,BRASS,.081);
 b(0,.558,.249,3.306,.948,.391,walnut,WOOD);
 b(0,.344,.403,3.136,.026,.378,ice,STEEL,.604);
 for(let i=0;i<8;i++){
    const x=(i-3.5)*.401;
    b(x,.869,.987,.362,.429,.139,cocoa,LINEN);
    o.sign(f.at(x-.154,1.062),f.at(x+.154,1.062),Y+.87,.312,'volume'+i,.687,PRINT)
 }
 plan.deck.rect(f,0,.552,3.351,1.122);
 o.finish();
 const needle=work.craft('STARLING · live position',0,74);
 needle.orb(0,0,0,.043,.043,.043,pearl,2.922,BRASS,null,11);
 needle.hoop(0,0,0,.071,.009,honey,1.829,BRASS,[0,PI/2,0],27);
 needle.finish();
 const mark={},m=needle.group;
 return t=>{
   packetPose(t,mark);m.position.set(...pen(mark,.67));
   m.userData.moored=mooring(t).ready;m.userData.loc=[mark.x,mark.z]
 }
}
const cocoa=0x624639,steel=0x657486;
export function riverGallery(work,scene,plan){
 casework(work,scene);return locator(work,plan)
}

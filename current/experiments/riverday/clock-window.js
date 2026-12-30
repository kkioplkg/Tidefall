// Clock tower on the east edge of the Brass Garden. A deep case at
// pavement level; upper sashes retain the same address from either bank.
import {Draw,frame,wood,bronze,slate,shop,gypsum} from './mesh.js';
import {building,part,ink,brass,oak,paper} from './streetkit.js';
import {address,windowPlan} from './room-plan.js';
import {road} from './layout.js';
const {PI,sin,cos}=Math;
const tau=2*PI,outer=9.7805,rim=7.6415,bay=2.479;
const rail=0x31403d,green=0x2d5249,stone=0xc3ab88;
const hours=[15.8333,22.9167];
function timepiece(q,x,y,z,r,live=false,k=0){
 const disk=(Z,t,w,c,kind,n=24)=>q.line([x,y,Z],[x,y,Z+t],w,c,kind,n);
 disk(z-.123,.14,r*1.144,oak,wood);
 disk(z,.035,r*1.037,brass,bronze);
 disk(z+.029,.014,r*.938,paper,gypsum);
 for(let i=0;i<12;i++){
    const point=d=>[x+sin(i*PI/6)*r*d,y+cos(i*PI/6)*r*d,z+.048];
    q.line(point(i%3?.697:.597),point(.844),r*.027,ink,49,4)
 }
 if(live)return;
 for(let j=0;j<2;j++){
    const a=k*2.387+(j?.551:4.635),l=r*(j?.793:.516);
    q.line([x,y,z+.054],[x+l*sin(a),y+l*cos(a),z+.054],.009,ink,49,5)
 }
}
function shopClock(q){
 const p=q.p,centre=2.315;
 q.trim(0,1.897,-.707,.633,1.86,.196,0x4e3426,wood);
 for(const s of [-1,1]){
    q.trim(.324*s,1.917,-.559,.046,1.767,.161,brass,bronze);
    q.trim(.299*s,1.673,-.483,.032,1.241,.038,oak,wood)
 }
 q.trim(0,1.082,-.536,.772,.121,.388,0x694330,wood);
 q.trim(0,2.742,-.575,.777,.122,.427,0x7c4b2a,wood);
 q.trim(0,2.828,-.575,.857,.069,.481,brass,bronze);
 timepiece(q,0,centre,-.418,.319,true);
 const mount=p.group('The two minutes');
 mount.rotation.y=q.F.a;mount.position.set(...q.pt(0,centre,-.345));
 for(let j=0;j<3;j++){
    const g=new Draw(['Bridge minute hand','Bridge hour hand','Pendulum'][j]);
    if(j<2){
       const l=j?.183:.246;
       g.box(0,.5*l-.018,.013-.012*j,j?.019:.013,l+.042,.011,ink,49);
       g.pin([0,0,0],[0,0,.031],.021,brass,bronze,10)
    }else{
       g.pin([0,-.231,-.161],[0,-.944,-.161],.0095,brass,bronze);
       g.pin([0,-.936,-.177],[0,-.936,-.134],.117,brass,bronze,20);
       g.pin([0,-.936,-.136],[0,-.936,-.128],.083,0x8e5729,bronze,16)
    }
    const moving=p.add(g,{parent:mount,cut:45,role:'clockwork',cast:false,layer:false});
    p.ticks.push((c,t)=>{
       if(moving.visible)moving.rotation.z=j===2?.18*sin(PI*t):-tau*(c.m-2)/(j?720:60)
    })
 }
 q.trim(0,1.019,-.309,.585,.147,.033,ink,49);
 q.type(0,.985,-.286,'BRIDGE  TIME',.065,.492,{metal:true,color:paper});
 q.story(0,.516,'对一对橱窗里的钟',(k,say)=>{
    k.clockShop=!k.clockShop;
    say(k.clockShop?'它比楼上慢两分钟。黄铜牌上写着“按桥上的时间”。摆锤还在走。':
       '“修过三回，走得比我的表还准。那两分钟是客人请我留下的。” 纸条下面沾了一滴钟油。',6120)
 },2.295);
 p.bridgeClock={F:q.F,mount}
}
function repair(q,i){
 const u=q.sub(i*bay,0);
 u.trim(0,2.058,-1.283,bay,2.937,.114,i%2?0x83644b:green,wood);
 for(const s of [-1,1])u.trim(s*1.021,2.251,-.798,.134,3.389,1.106,oak,wood);
 for(let h of [.921,3.383]){
    u.trim(0,h,-.698,2.062,.109,1.114,oak,wood);
    u.trim(0,h,-.146,2.074,.041,.048,brass,bronze)
 }
 u.trim(0,3.071,-.815,2.051,.066,1.233,green,wood);
 u.bulb(0,2.974,-.387,.754,.032,.093,hours,0xffce77,u.detail,.386);
 u.light(0,2.801,-.478,i===0?7.6:4.873,2.082,0xffce86,hours,true);
 u.pane(0,.942,-.074,1.773,2.092,0x8aafa5);
 u.trim(0,3.29,-.229,2.061,.354,.099,ink,wood);
 u.type(0,3.219,-.167,['182','HOROLOGY','WREN','REPAIRS','504'][i+2],.156,1.428,{metal:true,color:paper});
 if(!i){shopClock(u);return}
 for(let s of [-1,1])u.bit(.263*s,2.01,-.053,.033,2.117,.039,brass,bronze);
 u.trim(0,1.748,-.714,1.873,.076,.847,oak,wood);
 for(let j=0;j<3;j++){
    const h=1.986+(j+1)*.052,x=(j-1)*.506;
    timepiece(u,x,h,-.701,.126+.009*j*j,false,i*7+j*3);
    u.trim(x,1.813,-.689,.342,.057,.277,0x74412b,wood)
 }
 for(let j=-2;j<=2;j++){
    const x=j*.303;
    u.trim(x,1.178,-.628,.292,.335,.554,j%2?0x60402c:0x986038,wood);
    for(let t of [1.063,1.187,1.293]){
       u.bit(x,t,-.342,.282,.103,.037,oak,wood);
       u.bit(x,t,-.306,.073,.024,.044,brass,bronze)
    }
 }
 timepiece(u,.367,2.639,-1.063,.235,false,i*17)
}
export function windowClock(p,F,base,g){
 const set=building(p,F,'clock case','old',road),stock=p.clockRooms=[];
 // Only the diagonal returns are solid from bottom to top. The centres
 // of the long faces are left open to the shop and the recessed rooms.
 for(let j=0;j<4;j++){
    const f=frame(F.x,F.z,F.a+PI*.5*j);
    const face=part({...set,F:f,shell:g},0,outer);
    const {box,trim,pt}=face;
    const a=f.at(rim,outer),b=f.at(outer,rim);
    g.face(b,a,road,road+39.98,0xae8e6d,slate);
    const block=address(f)+j*362;
    const wide=bay*2.5;
    for(let s of [-1,1]){
       box((wide+rim)*.5*s,19.99,-.537,rim-wide+.006,39.98,1.074,stone,slate);
       box(s*(wide-.203),19.99,-.194,.411,39.98,.389,stone,slate)
    }
    for(let n=0;n<10;n++){
       const low=n*4,win=n<2?1.707:1.407;
       const h=n===0?2.555:n<2?2.396:2.047,Y=n?.704:.928;
       const y=low+Y;
       box(0,low+Y*.5,-.328,wide*2,Y,.656,0xb49a79,slate);
       box(0,low+(4+Y+h)*.5,-.328,wide*2,4-Y-h,.656,0xb49a79,slate);
       for(let i=-2;i<=2;i++){
          const x=i*bay,yh=y+h/2,home=windowPlan(block,n,i+2);
          const live=j===3&&n===0;
          for(let s of [-1,1]){
             box(x+s*(bay+win)*.25,yh,-.347,(bay-win)*.5,h,.694,0xb49a79,slate);
             trim(x+s*(win*.5-.038),yh,-.123,.085,h,.147,rail,wood)
          }
          trim(x,y-.042,.013,win+.221,.126,.287,stone,slate);
          trim(x,y+h-.017,-.079,win+.016,.106,.133,rail,wood);
          trim(x,y+h*.762,-.103,win,.083,.102,rail,wood);
          if(live){repair(face,i);continue}
          stock.push({side:j,floor:n,column:i,hours:home.hours});
          const panel=(t,v)=>pt(x+(t-.5)*win,y+h*v,-.212);
          g.polygon([panel(0,0),panel(1,0),panel(1,1),panel(0,1)],0x42403e,shop,home.code,[[0,0],[1,0],[1,1],[0,1]]);
          trim(x,yh,-.148,.068,h,.082,rail,wood);
          if(n<2){
             for(const s of [-1,1])trim(x+s*(win*.5+.069),yh,.023,.119,h+.078,.089,stone,slate);
             trim(x,y+h+.088,.038,win+.332,.112,.176,stone,slate)
          }
       }
    }
 }
 g.cap(base,road+39.981,stone,slate);
 // The faces above share the tower mesh. Only these three local
 // batches depend on the distance from the glass.
 p.add(set.detail,{role:'clock joinery',cut:167,layer:false});
 p.add(set.glass,{role:'clock glass',panel:true,cut:83,cast:false,layer:false});
 p.add(set.tiny,{role:'clock display',cut:41,cast:false,layer:false})
}

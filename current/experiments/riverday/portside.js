// A repair co-op in the old Portside unit. Keep the door and self-service
// stand available after the staffed counter goes dark; leave the floor
// clear from the new cycle route to the shared air and umbrella rack.
import {road} from './layout.js';
import {wood,bronze,cloth,gypsum} from './mesh.js';
import {part,building,brass,oak,paper,ink,neighbour,within} from './streetkit.js';
import {bench,pot,lamp} from './belongings.js';
import {parked,pushBike,wheel} from './town-bike.js';
const {PI,sin,abs,min}=Math;
const blue=0x1f4a4a,green=0x2b665f,wine=0x9e5037,linen=0xf0dbac;
const hours=[7.66,20],porch=[6,23],counter=[8.5,18.67];
const paints=[0xb84931,0xe4b253,0x586777,green,0x943e3b,paper];

function lamplit(q,x,z,lit=hours){
 const t=q.sub(x,z);
 t.post(0,2.993,0,1.094,.013,ink);
 t.post(0,2.864,0,.161,.288,blue,49,16,.111);
 t.post(0,2.821,0,.047,.293,brass,bronze,16,.284);
 t.bulb(0,2.8,0,.379,.047,.381,lit,0xffdaa3,t.detail,1.427);
 t.light(0,2.724,0,4.848,4.093,0xffc280,lit,true)
}
function workshop(q,r){
 q.box(0,2.019,-6.929,2*r,4.106,.174,0xccbc9a,gypsum);
 q.box(0,3.984,-3.431,2*r,.173,8.263,0xe1c8a2,wood);
 q.box(0,-.057,-3.317,2*r,.109,7.081,0x997455,wood);
 q.box(0,-.041,.009,2*r,.076,2.201,0xc8baa3,67);
 for(let t of [-1,1]){
    q.box(t*(r-.173),2.036,-3.35,.344,4.123,7.186,0xc5b395,gypsum);
    q.stop(t*(r-.173),-3.35,.344,7.214,'车铺侧墙');
    q.trim(t*(r-.392),.541,-3.309,.109,1.084,6.788,green,27);
    q.trim(t*(r-.38),1.136,-3.297,.14,.087,6.798,oak,wood)
 }
 q.box(0,.561,-6.793,2*r-.55,1.145,.154,blue,27);
 q.trim(0,1.159,-6.688,2*r-.561,.064,.176,oak,wood);
 q.stop(0,-6.81,2*r,.228,'木墙');
 for(let j=-3;j<=3;j++){
    const x=3.094*j;
    q.trim(x,3.761,-3.414,.211,.191,7.186,blue,49);
    q.trim(x-.083,3.68,-3.442,.361,.068,6.831,green,49);
    if(j%2===0)lamplit(q,x,-4.192,j<0?counter:hours)
 }
 // The arcade provides a second, dry way along the street.
 for(let j of [-7.904,-1.734,1.734,7.904])lamplit(q,j,-.364,porch);
 q.box(0,3.561,-.057,r*2-.54,.918,.448,blue,49);
 for(let s of [-1,1]){
    q.trim(0,3.556+s*.387,.183,r*2-.457,.042,.04,brass,bronze);
    const u=s*7.423;
    q.type(u,3.526,.184,s>0?'REPAIRS':'RENTAL',.19,2.567,{metal:true,color:linen});
    // The display cases are behind the pillars, not in the cycle lane.
    const width=r-2.06,W=width/3;
    const center=s*(1.368+width*.5);
    q.box(center,.228,-1.284,width,.471,.262,blue,27);
    q.trim(center,.468,-1.242,width+.216,.062,.418,oak,wood);
    q.trim(center,2.603,-1.284,width,.135,.245,blue);
    q.trim(center,3.271,-1.284,width,.827,.196,green);
    q.stop(center,-1.284,width,.273,'自行车橱窗');
    for(let i=0;i<4;i++){
       const x=s*(1.368+W*i);
       q.box(x,1.786,-1.284,.157,3.624,.226,blue,49);
       q.trim(x,1.626,-1.151,.034,2.382,.024,brass,bronze);
       if(i===3)continue;
       const b=x+s*W*.5;
       q.pane(b,.473,-1.286,W-.083,2.318,0x99a8a8);
       for(let j=-1;j<=1;j++)q.trim(b+j*W*.27,2.735,-1.253,.04,.281,.063,paper,wood)
    }
    const cover=q.sub(center,0);
    const w=(width+.28)/31;
    for(let j=-15;j<=15;j++){
       const u=w*j,color=Math.abs(j)%5===2?linen:wine;
       cover.shell.truss(cover.pt(u,3.238,-1.31),cover.pt(u,2.678,.696),w+.004,.041,color,cloth);
       cover.trim(u,2.59,.706,w,.188,.047,color,cloth)
    }
    for(let u of [-width*.5,0,width*.5]){
       cover.line([u,2.287,-1.293],[u,2.633,.663],.022,ink,49);
       cover.line([u,2.098,-1.293],[u,2.435,-.521],.018,brass,bronze)
    }
    // An open vestibule with two narrow doors folded back against the reveals.
    const gate=q.sub(1.344*s,-1.254,PI*.496);
    gate.trim(.479,.205,0,1.047,.396,.071,blue);
    for(let j of [0,1])gate.trim(.986*j,1.299,0,.084,2.589,.087,blue,49);
    for(let y of [.428,1.113,2.551])gate.trim(.497,y,0,1.069,.078,.081,blue);
    gate.pane(.496,.371,0,.958,2.139);
    gate.post(.842,.827,-s*.077,.384,.022,brass,bronze,10);
    gate.stop(.497,0,1.046,.111,'门扇');
    // Fascia lights point back at the painted lettering.
    q.pictureLight(s*7.38,3.853,.256,2.373,porch)
 }
 q.type(0,3.444,.212,'PORTSIDE',.483,4.697,{metal:true,color:paper});
 q.pictureLight(0,3.912,.223,3.93,porch);
 q.trim(0,2.776,-1.281,2.76,.487,.272,blue);
 q.type(0,2.763,-1.133,'C Y C L E S',.177,1.988,{metal:true,color:linen});
 q.trim(0,.008,-1.269,2.736,.018,.307,brass,bronze);
 for(let i=-1;i<=1;i++)q.trim(0,.009,-1.861+i*.126,2.033,.022,.114,0x594130,cloth)
}

function benchTools(q){
 const {trim,bit}=q;
 // Hand tools hang in pairs on a thin board with the outlines rubbed
 // pale behind them. Nothing on this bench is a photographic panel.
 trim(0,1.933,0,3.419,1.581,.164,0x8d5c3e,27);
 for(let z of [-.674,.674])trim(0,1.936+z,.097,3.357,.048,.073,brass,bronze);
 for(let i=-5;i<6;i++){
    const u=i*.271,l=.338+.211*sin(i*4.82),y=2.338;
    q.line([u,y,.087],[u,y,.193],.019,ink,49);
    if(i%2){
       bit(u,y-.29,.222,.041,.583,.038,paper,bronze);
       bit(u,y-.063,.222,.178,.113,.045,ink,bronze);
       for(let s of [-1,1])bit(u+.071*s,y+.018,.222,.031,.076,.045,paper,bronze);
       bit(u,y-.468,.222,.065,.217,.057,paints[(i+5)>>1],cloth)
    }else{
       q.line([u,y,.221],[u,y-l-.193,.221],.021,brass,bronze);
       q.line([u-.1,y,.221],[u+.1,y,.221],.039,paints[(i+5)>>1],49);
       q.line([u-.069,y-.747,.228],[u+.069,y-.747,.228],.045,ink)
    }
 }
 q.box(0,.457,.434,3.772,.914,.862,blue,27);
 trim(0,.967,.418,3.884,.112,.929,oak,wood);
 for(let j=-1;j<=1;j++)for(let i=0;i<3;i++){
    trim(1.219*j,.214+.263*i,.88,1.196,.244,.057,green,wood);
    bit(1.219*j,.212+.263*i,.921,.258,.053,.066,brass,bronze)
 }
 q.stop(0,.462,3.871,.966,'工作台');
 for(let i=0;i<4;i++){
    const x=-1.365+.248*i;
    q.post(x,1.022,.42,.22,.071,paints[i],49,9);
    q.post(x,1.24,.42,.043,.044,brass,bronze);
    q.post(x,1.277,.42,.031,.057,ink)
 }
 lamp(q,1.376,1.01,.307,counter);
}
function service(q){
 const desk=q.sub(-3.784,-4.436);
 desk.box(0,.459,0,5.227,.909,.786,0x6d4635,wood);
 desk.box(0,.948,0,5.387,.081,.896,0xa76e47,wood);
 for(let j=-12;j<=12;j++)desk.trim(.202*j,.446,.418,.155,.913,.061,blue,27);
 desk.trim(0,.241,.464,5.267,.041,.068,brass,bronze);
 desk.trim(0,.636,.48,2.248,.444,.031,ink,49);
 desk.type(0,.626,.516,'SERVICE',.169,1.686,{color:linen,metal:true});
 desk.stop(0,0,5.377,.894,'修理台');
 lamp(desk,-1.962,.996,.164,counter,0xb07038,.63);
 const b=desk.sub(1.647,.131);
 b.post(0,.986,0,.069,.106,ink,49,12);
 b.post(0,1.054,0,.078,.095,brass,bronze,16,.046);
 b.post(0,1.125,0,.041,.018,ink);b.post(0,1.161,0,.011,.03,brass);
 for(let j=0;j<3;j++)desk.bit(.634,1.01+j*.017,.037,.337,.018,.268,j%2?green:linen,cloth,.081*j);
 const present=t=>within(t.m,counter);
 neighbour(q,-2.813,-5.457,.16,'reader',{present,focus:.14,fill:1.451});
 const board=desk.story(1.544,.572,'看看修理台上的纸条',(_,say)=>{
    say(q.p.cycleShop.staffed?'“有事就按铃。没事也可以来，工具在门边，想自己修也行。”':'“明早八点半见。窗下有打气筒，右边的架子夜里也可以用。”',5420)
 },1.944);board.zone='portside';
 const rack=q.sub(-4.225,0);
 rack.trim(0,2.824,-6.639,3.087,.452,.102,green,49);
 rack.type(0,2.816,-6.581,'08.30     /     18.40',.166,2.524,{metal:true});
 rack.trim(-.076,2.111,-6.728,2.909,.813,.116,0x744936,wood);
 // Paired tags on hooks, one stub for the owner who comes back later.
 for(let j=-5;j<6;j++){
    const x=.224*j,l=2.226;
    rack.line([x,l,-6.705],[x,l,-6.559],.019,brass,bronze);
    if(j===-3||j===2)continue;
    const t=rack.sub(x,-6.534,Math.sin(j*.65)*.137);
    t.line([0,l,.0],[.016,l-.119,.056],.011,linen,cloth);
    t.trim(.015,l-.207,.062,.138,.193,.029,j%3?paper:wine,cloth);
    t.bit(.015,l-.192,.08,.082,.021,.006,ink);
    t.bit(.015,l-.258,.08,.082,.012,.006,oak)
 }
 rack.trim(.076,1.51,-6.719,3.231,.085,.359,green,49);
 for(let i=0;i<7;i++){
    const t=rack.sub(-1.278+.257*i,-6.684);
    t.trim(0,1.667,0,.201,.221,.281,paints[i%6],wood);
    t.bit(0,1.683,.145,.114,.046,.009,linen)
 }
 pot(rack,1.05,1.55,-6.639,.182,wine);
 const tray=q.sub(-1.644,-6.661);
 for(let i=-1;i<=1;i++){
    const n=tray.sub(.0,.064*i,.044*i);
    n.trim(0,1.539+.333*i,.075,1.911,.061,.391,oak,wood);
    for(let j=0;j<8;j++){
       n.post(-.808+j*.228,1.566+.333*i,.082,.18,.071,paints[(j+2+i)%6],49,8);
       n.post(-.808+j*.228,1.743+.333*i,.082,.036,.041,brass,bronze,8)
    }
 }
 benchTools(q.sub(-7.457,-6.619));
 benchTools(q.sub(4.167,-6.619));
 for(let i=0;i<3;i++){
    const u=i*1.139-.223;
    const r=q.sub(u,-6.638,0,2.083-.404*(i%2));
    r.trim(0,.496,0,.066,1.03,.044,brass,bronze);
    wheel(r);
 }
 const pump=q.sub(-1.748,-1.733);
 pump.trim(0,.034,0,.362,.064,.226,ink);
 pump.post(0,.052,0,.484,.056,wine);
 pump.post(0,.51,0,.234,.022,brass);
 pump.line([-.187,.747,0],[.187,.747,0],.034,ink,49);
 for(let j=0;j<10;j++){
    const v=s=>[.068+.292*sin(s*PI),.557-s*.51,.021];
    pump.line(v(j/10),v((j+1)/10),.015,ink,49)
 }
 pump.stop(.134,0,.471,.277,'打气筒');
 pump.story(.284,-.324,'看看打气筒的木柄',(_,say)=>say('车铺借工具从来不问住址。木柄上刻了一串小字，“记得把气嘴推到底。”',4210),1.137).zone='portside';
}
function spin(q){
 const {p}=q;
 const stock=q.sub(3.466,-4.371,.078),bike=pushBike(p,0xe7aa39,false);
 const H=.754;
 bike.base.rotation.y=stock.F.a;
 bike.base.position.set(...stock.pt(0,H,0));p.scene.add(bike.base);
 stock.box(0,.038,0,2.616,.078,1.086,0x645044,wood);
 stock.trim(0,.103,0,2.56,.055,1.034,blue);
 stock.post(-.091,.117,-.294,.949,.052,ink);
 stock.line([-.084,1.012,-.32],[-.076,1.012,.133],.056,ink,49);
 stock.stop(0,0,2.661,1.113,'试车架');
 let start=0,now=0,seed=0,rolling=false;
 const service=p.cycleShop;
 service.spin=bike;
 // Angular velocity tapers to zero. Use elapsed real seconds so the
 // same click works when the user advances the weather clock by a day.
 const tick=(c,t)=>{
    now=t;service.staffed=within(c.m,counter);
    bike.base.visible=bike.base.position.distanceToSquared(p.camera.position)<93**2;
    if(rolling){
       const u=min(1,Math.max(0,(t-start)/7.34));
       bike.wheels[1].rotation.z=seed-2*PI*9.713*(1-(1-u)**3);
       if(u>=1)rolling=false
    }
 };
 p.ticks.push(tick);service.tick=tick;
 stock.story(.519,.468,'拨一下前轮，看看辐条',(_,say)=>{
    seed=bike.wheels[1].rotation.z;start=now;rolling=true;
    say('两枚小小的琥珀色反光片交替闪过。后轮没动。',3540)
 },2.095).zone='portside';
}

function windows(q){
 for(let side of [-1,1]){
    const f=q.sub(side*6.536,-2.023);
    f.box(0,.261,0,7.993,.522,1.291,green,27);
    f.trim(0,.537,0,8.028,.057,1.353,oak,wood);
    f.stop(0,0,8.029,1.351,'展台');
    for(let i of [-1,1]){
       const r=f.sub(i*2.29,.031,side<0?-.124:PI+.176,.56);
       parked(r,paints[(side+1)*2+(i+1)/2],i===side);
       f.bulb(i*2.267,2.857,0,1.93,.048,.087,porch,0xffce8a);
       f.light(i*2.267,2.711,.016,3.922,3.461,0xffc587,porch,true)
    }
    const pane=f.sub(0,0,0,.564);
    pane.trim(0,.653,0,1.437,1.31,.146,blue,49);
    pane.type(0,.814,.097,side>0?'ELM':'LINN',.239,1.116,{color:linen});
    pane.type(0,.477,.097,side>0?'CITY BIKE':' /  03  / ',.124,1.067);
    for(let j of [-1,1])pot(f,j*.941,.553,.14,.177,0x9d5139,true)
 }
 const rest=q.sub(9.822,-4.411,-PI/2);
 bench(rest,{c:oak,sit:'靠墙等车修好',length:2.111});
 const pin=q.sub(10.921,-4.148,-PI/2);
 pin.trim(0,1.976,0,2.949,1.557,.107,ink,49);
 pin.trim(0,1.976,.061,2.821,1.412,.052,0x98613b,wood);
 for(let i=-2;i<=2;i++)for(let j=0;j<=1;j++){
    if(i===1&&!j)continue;
    const x=i*.497+sin(i+j*1.34)*.067,h=1.983+(j-.5)*.578;
    pin.trim(x,h,.103,.396,.464,.019,(i+j)%3?paper:0x7d8b6f);
    pin.post(x,h+.146,.116,.045,.023,wine);
    for(let k=0;k<4;k++)pin.bit(x+.031*sin(k),h+.07-k*.057,.12,.268-.034*k,.012,.008,green)
 }
 const bin=q.sub(9.972,-2.995);
 bin.post(0,0,0,.622,.184,green,49,10,.221);
 for(let j=0;j<3;j++){
    const u=(j-1)*.112;
    bin.line([u,.202,0],[1.521*u,.916,0],.027,ink,49);
    bin.post(u,.614,0,.213,.063,j===1?linen:wine,cloth,8,.028)
 }
 bin.stop(0,0,.476,.386,'伞筒')
}
export function cycleShop(p){
 if(!p.cycleLot)return;
 const {F,w}=p.cycleLot,r=w/2;
 const set=building(p,F,'portside','city',road+.062),q=part(set);
 p.cycleShop={F,inside(x,z){
    const i=x-F.x,j=z-F.z;
    return abs(i*F.u-j*F.w)<r-.21&&i*F.w+j*F.u<.562&&i*F.w+j*F.u> -6.922
 }};
 workshop(q,r);service(q);windows(q);spin(q);
 set.finish(447)
}

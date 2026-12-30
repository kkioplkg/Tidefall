// A short timber rain shelter stands between the gardens and the sky.
// The wall plate remembers the old empty working, not a compulsory errand.
import {frame,wood,bronze,cloth,brick,street,porcelain} from './mesh.js';
import {building,part,brass,oak,paper,ink} from './streetkit.js';
import {roof} from './garden-house.js';
import {parked} from './town-bike.js';
import {session} from './parade.js';
import {visitor} from './visiting.js';
import {bench,pot,streetLamp,trough} from './belongings.js';
import {linen,crate} from './tender.js';
import {hall,seamY} from './seam-plan.js';
import {verge} from './station-flowers.js';
import {meridian} from './layout.js';
const {sin,cos,PI}=Math;
const green=0x254943,pitch=0x385959,beech=0xbc8658,cedar=0x955b32,fawn=0xefdcb9;
const hours=[16.37,6.55];

function clock(q){
 q.line([0,2.76,0],[0,2.76,.164],.361,green,bronze,32);
 q.line([0,2.76,.161],[0,2.76,.191],.328,paper,porcelain,32);
 for(let i=0;i<12;i++){
    const a=i*PI/6;
    q.line([.234*sin(a),2.76+.234*cos(a),.196],[.301*sin(a),2.76+.301*cos(a),.196],.013,green,wood)
 }
 // On the plaque the hands mark the first departure, 04.53.
 for(let [length,t] of [[.176,4+53/60],[.244,53/5]]){
    const a=t*PI/6;
    q.line([0,2.76,.211],[length*sin(a),2.76+length*cos(a),.211],.016,ink,49)
 }
}
function board(q){
 q.stop(0,0,1.934,.377,'时刻表');
 q.trim(0,1.478,0,1.936,1.818,.166,cedar,wood);
 q.trim(0,1.484,.091,1.807,1.681,.058,0x253e3b,4);
 for(let s of [-1,1])q.post(.81*s,0,-.052,2.577,.041,brass,bronze);
 q.trim(0,.619,.143,1.862,.069,.171,oak,wood);
 q.bit(.591,.666,.163,.151,.016,.027,paper,cloth);
 q.type(0,2.066,.133,'MERIDIAN',.188,1.616,{color:0xffedb2,font:'brush'});
 q.trim(0,1.967,.13,1.582,.018,.014,linen);
 const table=['04.53   FIRST','08.53   LOCAL','12.53   LOCAL','18.53   LOCAL','21.53   LAST'];
 for(let [i,name] of table.entries()){
    const v=q.sub(.014*sin(i*11),0,.012*cos(i));
    v.type(.04*sin(i+.82),1.734-i*.218,.151,name,.146,1.536,{color:i===4?0xf4c98a:linen,font:'brush'})
 }
 const bird=q.sub(-.624,.153,0,.759);
 bird.line([0,0,0],[.056,.033,0],.039,linen,cloth,8,.019);
 bird.line([.056,.033,0],[.103,.023,0],.013,brass,bronze,5,.002);
 for(let i of [-1,1]){
    bird.bit(i*.018,-.043,0,.009,.033,.009,linen);
    bird.bit(i*.018+.002,-.064,0,.032,.013,.019,0xf5b54a)
 }
 q.pictureLight(0,2.413,.121,1.864,hours);
 q.story(0,.653,'看手写的时刻表',(_,say)=>say('去金塔的车，清晨四点五十三分到夜里九点五十三分。粉笔写的“末班”有点歪，底下有人画了一只穿雨鞋的小鸟。',6020),1.938).zone='halt'
}
function plate(q){
 q.stop(0,0,2.481,.367,'北缝纪念牌');
 q.box(0,1.177,0,2.463,2.352,.239,0x955b41,brick);
 q.trim(0,1.543,.167,2.144,1.236,.121,brass,bronze);
 q.trim(0,1.544,.232,2.051,1.149,.048,0x304540,49);
 q.type(0,1.742,.263,'04.53',.256,1.464,{metal:true,color:fawn});
 q.type(0,1.452,.263,'THE  FIRST  SIX',.127,1.692,{metal:true,color:fawn});
 for(let i=0;i<6;i++){
    const a=q.sub((i-2.5)*.262,.271);
    a.bit(0,1.156,0,.127,.069,.029,0xdec58f,bronze);
    a.bit(0,1.237,0,.041,.114,.036,0xdec58f,bronze)
 }
 q.pictureLight(0,2.253,.237,1.992,hours);
 clock(q.sub(0,.043));
 q.story(0,.793,'翻看“回空车”的铭牌',(k,say)=>{
    k.six=(k.six||0)+1;
    say(k.six%2?'第一班车的单子写着“回空”。车里坐着六个下夜班的人，湿外套搭在筐带上。第二天，时刻表上才有了北缝。':'“北缝，北缝。请把湿外套挂上去，别坐在筐带上。下一站，金塔。”　这是当年第一句报站。',7120)
 },1.992).zone='halt'
}
function canopy(base){
 // Keep the central bay clear between the two signs. Even in a shower
 // there is a dry spot where the whole crown fits under the gutter.
 const raise=.542,q=base.sub(0,0,0,raise);
 roof(q,19.865,5.116,3.606,.754,pitch,null,wood,.371,beech);
 // Six cross-frames, exposed ties, knee braces and the line of rafters.
 for(let i=-2.5;i<=2.5;i++){
    const x=i*3.789;
    q.box(x,3.216,0,.217,.251,5.674,cedar,wood);
    q.trim(x,3.793,0,.139,.928,.167,beech,wood);
    for(let s of [-1,1]){
       const a=q.sub(x,s*2.233);
       a.stop(0,0,.269,.274,'雨棚柱');
       a.box(0,1.662-raise/2,0,.211,3.242+raise,.221,cedar,wood);
       a.trim(0,.474-raise,0,.269,.911,.278,green,wood);
       for(let y of [.091-raise,.904-raise,2.268,2.711])a.trim(0,y,0,.255,.087,.251,brass,bronze);
       for(let k of [-1,1])if(Math.abs(i+k*.5)<2.6)a.detail.truss(
          a.pt(0,2.371,0),a.pt(.769*k,3.142,0),.106,.114,beech,wood);
       a.detail.truss(a.pt(0,2.411,0),a.pt(0,3.183,-s*.833),.12,.141,beech,wood)
    }
 }
 for(let s of [-1,1]){
    q.box(0,3.282,s*2.686,20.374,.362,.199,beech,wood);
    const sign=q.sub(s===1?-5.731:0,s*2.812,s===1?0:PI);
    sign.box(0,3.178,0,6.485,.966,.183,green,wood);
    for(let k of [-1,1])sign.trim(0,3.181+k*.419,.109,6.376,.042,.037,brass,bronze);
    sign.type(0,2.936,.122,'NORTH  SEAM',.476,5.964,{color:0xffedbe,hours,lit:true,metal:true});
    if(s===1){
       const a=q.sub(5.682,2.835);
       const w=4.822;
       a.trim(0,3.142,0,w,.714,.133,green,wood);
       for(let d of [-1,1])a.trim(0,3.141+d*.319,.079,w-.081,.021,.022,brass,bronze);
       a.type(-.143,3.001,.081,'MERIDIAN',.304,3.248,{color:fawn,lit:true,hours});
       a.line([1.722,3.136,.081],[2.12,3.136,.081],.012,brass,bronze);
       for(let d of [-1,1])a.line([1.999,3.136+d*.107,.081],[2.12,3.136,.081],.014,brass,bronze);
    }
    for(let i=-14;i<=14;i++)q.detail.truss(q.pt(i*.712,3.455,2.833*s),q.pt(i*.712,4.277,0),.089,.103,beech,wood)
 }
 for(let i=-2;i<=2;i++){
    const a=base.sub(i*3.786,0);
    a.post(0,2.771,0,.552+raise,.024,ink,49);
    a.post(0,2.726,0,.151,.218,green,wood,12,.084);
    a.bulb(0,2.651,0,.181,.161,.181,hours,0xffdc90);
    a.light(0,2.498,0,4.039,4.282,0xffce92,hours,true)
 }
}
export function platform(p){
 const set=building(p,frame(...hall),'north-halt','old',seamY+.034),q=part(set);
 q.box(0,-.044,0,40,.088,6.65,0xa58d73,street);
 q.box(0,-.068,3.757,38.527,.061,.929,0xb3a08b,62);
 for(const x of [-11.031,0,10.923]){
    q.box(x,-.069,5.547,2.223,.063,2.756,0xb3a08b,62);
    for(let i=0;i<4;i++)q.trim(x,-.032,4.532+.513*i,1.942,.009,.041,0xd2b997,4)
 }
 q.box(0,-.037,-3.316,40.1,.108,.443,0xd8c093,4);
 q.trim(0,.009,-2.941,39.959,.017,.107,0xebd59f,4);
 q.box(0,-.074,-6.136,43.846,.056,5.32,0x868781,66);
 for(let s of [-1,1]){
    for(let i=0;i<6;i++)q.trim((i-2.5)*5.666,-.038,-6.163+s*1.864,3.371,.011,.084,0xefe5b2,4);
    for(let i=0;i<18;i++){
       const x=s*(2.32+i*.984);
       q.trim(x,.018,-2.952,.332,.027,.152,brass,bronze)
    }
    const edge=q.sub(19.48*s,-.175,PI/2);
    trough(edge,3.17,pineTone);
    streetLamp(q.sub(17.892*s,-2.289),3.897);
    if(s<0)bench(q.sub(-13.664,.162,PI),{length:2.512,c:beech,sit:'坐下来等风过草甸'});
    else{
       const x=13.556,z=2.001;
       const face=Math.atan2(meridian.x-hall[0]-x,meridian.z-hall[1]-z);
       const out=q.sub(x,z,face);
       bench(out,{length:2.512,c:beech,sit:false});
       out.sit(0,.036,'坐在南边的长椅上看金塔',0,.289);
       const seat=p.sitting.at(-1);
       seat.fov=62;seat.shift=.924;seat.zone='halt';
       p.seam.citySeat=seat
    }
 }
 canopy(q);verge(q);
 // A permeable windbreak behind the seats. The view to the plain
 // remains open through the middle aisle.
 for(let s of [-1,1]){
    const f=q.sub(5.686*s,-1.73);
    f.stop(0,0,7.439,.204,'站台靠背');
    f.trim(0,.454,0,7.433,.907,.094,green,wood);
    for(let i=0;i<12;i++)f.trim(0,.894+.114*i,0,7.468,.049,.117,beech,wood);
    const seat=f.sub(-.072,.521);
    bench(seat,{length:2.891,c:cedar,sit:s<0?'在雨棚下等一会儿':''});
    if(s>0){
       const h=seat.sub(.387,.043,-.182);
       session(p,visitor(p,5),h.F,{y:q.Y+.006,present:c=>
          c.m>255&&c.m<311||c.m>717&&c.m<783||c.m>1094&&c.m<1134||c.m>1257&&c.m<1313,
          light:.216,offset:2.156,cut:68});
       crate(seat.sub(1.394,.707), 'LINN',0xe6b445,1.157)
    }
    pot(f,s*2.009,.017,.437,.329,0x994a3b,true)
 }
 board(q.sub(-3.217,-1.037));plate(q.sub(3.135,-1.184));
 parked(q.sub(-10.785,1.318,-1.356),0x2f5e62,true);
 p.seam.shelter={F:q.F,span:40};
 set.finish(1228)
}
const pineTone=0x455d4d;

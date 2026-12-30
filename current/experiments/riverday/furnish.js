import {wood,cloth,bronze,slate,porcelain} from './mesh.js';
import {ink,paper,brass,oak,size,within} from './streetkit.js';
import {desk,lamp,pot,books} from './belongings.js';
import {visitor} from './visiting.js';
import {session,seat,umbrella} from './parade.js';
const {PI,sin,cos}=Math;
export function sofa(q,w=2.137,c=0x596f68,solid=true){
 const {trim:B,stop}=q;
 B(0,.165,0,w,.192,.803,0x432e27,wood);
 B(0,.55,-.333,w,.745,.157,c,cloth);
 for(let s of [-1,1]){
    B(s*(w*.5-.079),.457,0,.172,.546,.822,c,cloth);
    for(let z of [-.3,.3])B(s*(w*.5-.153),.079,z,.061,.158,.061,brass,bronze)
 }
 const n=Math.ceil((w-.46)/.773),pitch=(w-.345)/n;
 for(let j=0;j<n;j++){
    const x=(j-(n-1)*.5)*pitch;
    B(x,.358,.046,pitch-.019,.206,.718,c,cloth);
    B(x,.68,-.212,pitch-.015,.534,.174,c,cloth)
 }
 if(solid)stop(0,0,w,.828,'沙发')
}
export function counter(q,w=2.5,h=size('counter'),d=.768,solid=true){
 const {box,trim:B}=q;
 box(0,h*.485,0,w-.126,h*.97,d-.098,0x754c35,wood);
 const n=Math.round(w/.091);
 for(let i=1;i<n;i++)B((i-n*.5)*w/n,h*.476,d*.5-.041,.036,h*.786,.057,0x99714c,wood);
 B(0,h-.045,0,w,.09,d,0xe4dac6,slate);
 B(0,.083,.003,w-.088,.062,d-.051,brass,bronze);
 if(solid)q.stop(0,0,w,d,'柜台')
}
export function chair(q,c=0x996547,solid=false){
 const {trim:B,line}=q;
 for(const s of [-1,1]){
    for(const j of [-1,1])line([s*.211,.023,j*.202],[s*.153,.395,j*.171],.018,ink,49);
    B(s*.179,.616,-.182,.037,.497,.051,ink,49)
 }
 B(0,.418,0,.454,.071,.416,c,cloth);B(0,.788,-.185,.453,.188,.058,c,cloth);
 if(solid)q.stop(0,0,.485,.454,'椅子')
}
export function table(q,w=1.4,d=.861,h=size('table'),c=oak,solid=true){
 const {trim:B}=q;
 for(let s of [-1,1])for(let t of [-1,1])B(s*(w*.5-.11),h/2,t*(d*.5-.11),.057,h,.057,ink,49);
 B(0,h-.036,0,w,.072,d,c,wood);
 if(solid)q.stop(0,0,w,d,'桌子')
}
export function cafeTable(q,{parasole=false,guest=false,sit=true,party=null,c=0x426354,n=1,hours=[7,22]}={}){
 const {post,p,detail,tiny,F,stop}=q;
 post(0,.024,0,.054,.246,ink,49,12,.194);
 post(0,.071,0,.622,.045,ink,49,8,.063);
 post(0,.672,0,.072,.407,brass,bronze,20);
 post(0,.73,0,.024,.393,paper,porcelain,20);
 if(parasole){
    umbrella(detail,tiny,F.x,F.z,1.237,typeof parasole==='number'?parasole:0xa5382e,2.378);
    (p.rainCaps??=[]).push({x:F.x,z:F.z,r:1.22,y:q.Y+2.37})
 }
 for(const s of [-1,1]){
    const a=q.sub(0,s*.742,s===1?PI:0);
    seat(detail,tiny,a.F,c);
    if(party)party(a,s);
    else if(s===-1&&guest){
       session(p,visitor(p,Math.abs(Math.round(a.F.x*3.126+a.F.z*1.342))+n*3),a.F,{cut:39,y:a.Y,light:.155,offset:2.411*n,
          present:clock=>within(clock.m,hours)&&(parasole||clock.rain<.119)})
    }else{
       desk(a.sub(-.103,.569,.223,.757),'cup',0xf8e7ca);
       if(s===1&&sit)a.sit(0,0,'在小桌旁坐一会儿',0,-.31)
    }
    stop(0,s*.726,.464,.482,'餐椅')
 }
 if(n%2===1)desk(q.sub(-.212,0,-.084,.757),'flowers');
 else desk(q.sub(.177,-.067,-.452,.757),'book',0x99442c);
 stop(0,0,.793,.793,'咖啡桌')
}
export function cafeInterior(q,bay,w){
 const {box,trim:B,post,pt,light,bulb,type}=q,hours=bay.hours,d=bay.depth??3.827;
 box(0,1.914,-d,w,3.824,.127,0x916346,wood);
 box(0,.012,-d*.5,w,.067,d,0xb9a28d,slate);
 for(let s of [-1,1])box(s*(w*.5-.05),1.712,-d*.5,.111,3.424,d,0xb39b82,slate);
 const back=-d+.156;
 B(-.474,2.238,back,1.89,1.246,.094,0x233b39,slate);
 type(-.461,2.489,back+.058,'COFFEE',.164,1.438,{hours,font:'brush'});
 for(let [j,t] of ['DARK    ROAST','OAT    LATTE','FIG    TART'].entries())
    type(-.466,2.224-j*.189,back+.06,t,.09,1.467,{metal:true,color:paper,depth:0,g:q.tiny});
 for(let j=0;j<3;j++){
    B(1.26,1.394+.421*j,back+.103,1.159,.058,.296,oak,wood);
    for(let i=0;i<5;i++){
       const x=.837+i*.21;
       post(x,1.426+.421*j,back+.106,.243,.068,(i+j)%3?0xba8551:paper,porcelain,8);
       post(x,1.665+.421*j,back+.106,.023,.073,ink,49,8)
    }
 }
 counter(q.sub(0,-d+.96),w-.354,1.067,.753,false);
 const z=-d+1.017;
 B(.584,1.282,z,1.104,.414,.542,0x3b4748,49);
 B(.584,1.474,z+.039,1.174,.114,.561,brass,bronze);
 for(let x of [.324,.677,.951]){
    post(x,1.275,z+.276,.094,.055,brass,bronze,8);
    desk(q.sub(x,z-.07,0,1.531),'cup')
 }
 for(let i=0;i<2;i++)desk(q.sub(-.896+i*.24,z+.102,.74,1.07),'cup');
 for(let i of [-1,0,1]){
    const x=i*w*.286,z=-1.245;
    post(x,2.544,z,.846,.01,ink,49,6);
    post(x,2.31,z,.261,.194,0x9f6836,bronze,16,.076);
    bulb(x,2.314,z,.249,.077,.249,hours)
 }
 B(0,.903,-.441,w-.227,.087,.594,oak,wood);
 for(let i of [-1,1]){
    chair(q.sub(i*.849,-.939),0xa56341);
    desk(q.sub(i*.796,-.424,.832*i,.955),'cup')
 }
 lamp(q,-1.349,.956,-.442,hours);
 light(.1,2.117,-.284,3.331,4.66,0xffc078,hours);
 light(-.639,2.19,-2.763,2.51,3.772,0xffdb94,hours)
}
export function upperRoom(q,w,meeting=false,hours=[7,21],h=3.75){
 const {box,trim:B,post,pane,light,bulb}=q;
 const D=4.754;
 box(0,.039,-D/2,w,.117,D,0xb4997e,wood);
 box(0,h+.022,-D/2,w,.113,D,paper,slate);
 box(0,h/2,-D,w,h,.136,meeting?0x8c897c:0x85684e,wood);
 for(let s of [-1,1])box(s*w*.5,h/2,-D*.5,.138,h,D,0xbaa58a,slate);
 const bays=Math.ceil(w/2.32);
 for(let i=0;i<bays;i++){
    const x=(i-(bays-1)*.5)*w/bays;
    pane(x,.128,0,w/bays, h-.227);
    B(x-w/bays*.5,h*.5,.015,.079,h,.137,ink,49)
 }
 if(meeting){
    table(q.sub(0,-2.161),w*.637,1.112,.791,0x9a6237,false);
    for(let i of [-1,0,1])for(let s of [-1,1])chair(q.sub(i*w*.206,-2.175+.841*s,s===1?PI:0),0x465b5e);
    B(-.11,1.778,-D+.16,w*.543,1.66,.129,ink,49);
    B(-.11,1.778,-D+.235,w*.506,1.521,.055,0x527382,cloth);
    for(let i=-10;i<=10;i++)B(i*w*.022,1.757+.447*sin(i*.384),-D+.292,.128,.043,.056,paper);
    for(let s of [-1,1]){
       const a=w*.371*s;
       pot(q,a,.102,-.893,.349,0xbca585,false);
       B(s*w*.158,1.006,-2.119,.32,.417,.05,ink,49);
    }
 }else{
    books(q,-.426,.421,-D+.237,w*.68,6,4);
    sofa(q.sub(-.655,-2.418),w*.41,0x99634d,false);
    table(q.sub(.661,-1.224),w*.217,.747,.743,oak,false);
    lamp(q,1.16,.748,-1.248,hours,0xe7bd73,.768);
    for(let s of [-1,1])pot(q,w*.355*s,.11,-1.391,.384,0xaf7b54,false)
 }
 for(let s of [-1,1]){
    const x=s*w*.22;
    post(x,h-.717,-1.871,.72,.011,ink,49);
    B(x,h-.719,-1.871,w*.326,.084,.378,brass,bronze);
    bulb(x,h-.778,-1.871,w*.31,.047,.326,hours,meeting?0xffe9c6:0xffd493)
 }
 light(0,h-.912,-1.913,3.728,5.813,meeting?0xffe9ce:0xffd099,hours)
}

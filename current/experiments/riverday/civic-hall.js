// A continuous public walk runs from the bronze year dial through a
// three-door vestibule to the real car. The desk is to its right.
import {Draw,frame,linear,wood,bronze,slate,lime,cloth,porcelain,plant,rng,ring} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {building,part,brass,ink,paper,oak,neighbour} from './streetkit.js';
import {bench,desk,pot,books,lamp} from './belongings.js';
import {session} from './parade.js';
import {makeGuest} from '../../migration/People/CafeGuest.mjs';
import {eastWalk} from './east-walk.js';
import {origin,copperHall,podiumBase,southDoors,colonnade,roomShell} from './civic-base.js';
const {PI,sin,cos,sqrt,abs,atan2}=Math;
const green=0x244440,iron=0x2b393c,blue=0x344658,brushed=0xb38955,teak=0x75422c,ebony=0x493124;
const ivory=0xe4d6bd,stone=0xbda992,polish=0x785432,ruby=0x9f4933,late=[0,24],open=[5.5,23.5];
const TAU=2*PI;
function loop(q,x,y,z,r,t,c,m=bronze,n=32){
 let old=[x,y+r,z];
 for(let i=1;i<=n;i++){
    const p=[x+r*sin(TAU*i/n),y+r*cos(TAU*i/n),z];
    q.line(old,p,t,c,m,6);old=p
 }
}
function totem(q){
 // Two clock hands turn with local time. Both the dial and drive axle
 // are mounted above the public elevator, not inside the shaft.
 const {trim:B,box,post,light,type,bulb}=q;
 box(0,.02,-.18,4.638,4.573,.381,green,49);
 loop(q,0,0,.046,1.937,.085,brushed,bronze,42);
 loop(q,0,0,.084,1.776,.027,paper,bronze,42);
 for(let j=0;j<60;j++){
    const a=TAU*j/60,k=j%5===0,r=k?1.422:1.573;
    q.line([r*sin(a),r*cos(a),.113],[1.671*sin(a),1.671*cos(a),.113],k?.047:.018,k?ivory:brass,bronze,5)
 }
 type(0,-.794,.126,'LINN',.123,1.012,{space:29,color:paper});
 const hands=[];
 for(let [j,l] of [1.053,1.484].entries()){
    const d=new Draw('Dial hand');
    d.box(0,l*.39,0,j?.064:.086,l*1.232,.051,brass,bronze);
    d.box(0,l*.453,.031,.032,l*.995,.021,linear(0xffdf9b,.612),2);
    const m=q.p.add(d,{role:'hall-clock',cast:false,layer:false});
    m.position.set(...q.pt(0,0,.187+j*.071));hands.push(m)
 }
 q.p.ticks.push(t=>{
    hands[0].rotation.z=-TAU*t.m/720.;
    hands[1].rotation.z=-TAU*t.m/60.
 });
 ellipsoid(q.detail,...q.pt(0,0,.321),.166,.166,brass,bronze,14,8);
 for(let s of [-1,1]){
    q.trim(s*2.346,.067,.011,.112,4.912,.226,brass,bronze);
    q.light(s*1.328,1.717,1.716,2.346,4.149,0xffce88,late)
 }
}
function liftBank(q){
 // A solid jamb sits between each pair of 3.0 m openings. Leave the
 // centre free for the live sliding leaves at local v = 69.163.
 const a=q.sub(0,69.56);
 const {box,trim:B,stop}=a;
 box(0,7.827,-.28,23.98,9.014,.466,stone,lime);
 box(0,3.477,-.131,24.021,.504,.788,iron,49);
 box(0,4.082,-.192,23.943,.816,.602,green,49);
 box(0,4.665,.018,24.044,.333,.788,ivory,slate);
 B(0,4.847,.213,24.091,.054,.671,brass,bronze);
 for(let j=-1;j<=1;j++){
    const f=a.sub(j*5.276,0);
    if(j!==0){
       f.box(0,1.598,-.341,3.046,3.199,.178,0x977958,49);
       for(let i=-8;i<=8;i++)f.trim(i*.168,1.591,-.236,.039,2.947,.079,brushed,bronze);
       f.trim(0,1.617,-.187,.047,3.215,.042,0x352c28,49);
       for(let h of [.121,3.072])f.trim(0,h,-.207,3.011,.057,.142,brass,bronze)
    }
    for(let s of [-1,1]){
       f.box(1.589*s,1.607,-.083,.179,3.217,.568,ebony,wood);
       f.trim(1.633*s,1.64,.249,.079,3.291,.169,brass,bronze);
       f.trim(1.532*s,1.646,.184,.058,3.285,.157,paper,slate);
       f.bulb(1.709*s,1.746,.168,.041,3.06,.04,late,0xffda9e,f.detail,j===0?.746:.188)
    }
    f.box(0,3.258,.011,3.359,.116,.782,brushed,bronze);
    f.trim(0,3.433,.309,3.463,.208,.177,ebony,wood);
    f.bulb(0,3.343,.398,2.934,.034,.026,late,0xffd88c);
    f.type(0,j===0?3.893:3.934,.153,j===0?'148    SKY':j<0?'HOMES':'COUNCIL',
       j===0?.342:.229,3.961,{lit:true,space:26,color:0xffe4b8});
    f.light(0,2.769,.932,j===0?2.211:1.337,4.169,0xffd595,late)
 }
 for(const s of [-1,1]){
    for(const [x,w] of [[2.633,1.937],[9.423,5.208]]){
       a.box(x*s,1.647,-.056,w,3.36,.391,green,49);
       a.box(x*s,.294,.02,w,.598,.451,teak,wood);
       a.trim(x*s,.596,.223,w,.049,.132,brass,bronze)
    }
    const f=a.sub(s*2.656,.244);
    f.trim(0,1.287,0,.282,.663,.178,iron,49);
    f.trim(0,1.282,.09,.236,.587,.052,brass,bronze);
    for(const h of [1.17,1.393])f.bulb(0,h,.133,.094,.094,.013,late);
    for(let i=0;i<18;i++){
       const x=s*(2.854+i*.523),h=5.154+1.28*cos(i*.26+.44);
       B(x,8.316,.029,.154,h,.293,i%4===1?ebony:brushed,49);
       B(x,8.316-h*.5,.162,.191,.442,.172,ivory,slate);
       if(i%5===0)a.bulb(x,8.316,.207,.037,h*.869,.044,late,0xffc97b,q.detail,.267)
    }
 }
 // Stop the walking capsule on the public side. The lift cutscene
 // samples the actual opening in salon.js when it boards the cabin.
 a.stop(0,-3.74,24.047,7.896,'金塔电梯厅');
 totem(a.sub(0,.199,0,7.406))
}
function keel(q){
 const {trim:B,post,line,stop,light}=q;
 const steel=0x46595a,patina=0x5a7773;
 // The worn iron of the first tidal anchor lies in two oak saddles.
 B(0,.086,.011,3.127,.172,1.161,0x786653,slate);
 for(const s of [-1,1]){
    B(.669*s,.246,.004,.497,.197,.738,teak,wood);
    B(.669*s,.303,.01,.254,.327,.412,ebony,wood);
    for(const z of [-.292,.292])B(.679*s,.266,z,.538,.043,.087,brass,bronze)
 }
 post(0,.244,0,2.623,.127,steel,49,12,.095);
 post(0,2.57,0,.286,.148,patina,49,10);
 loop(q,0,3.078,0,.261,.073,steel,49,21);
 line([-.986,2.433,0],[.986,2.433,0],.102,steel,49,10);
 for(let i of [-1,1]){
    ellipsoid(q.detail,...q.pt(i*.984,2.433,0),.139,.139,patina,49,10,6);
    for(let t of [.117,.644,.841])line([i*t,2.433,0],[i*(t+.062),2.433,0],.116,brass,bronze,8);
    let last=[0,.343,0];
    for(let j=1;j<=12;j++){
       const a=1.22*j/12;
       const pt=[1.358*i*sin(a),.343+1.211*(1-cos(a)),0];
       line(last,pt,.136,steel,49,8,.135);last=pt
    }
    // Forged triangular flukes have a bevel and a back, visible from
    // the visitor bench as well as from the main entrance.
    const A=[i*.812,1.017,0],C=[i*1.412,1.754,0],D=[i*1.581,.873,0];
    for(let s of [-1,1]){
       const ridge=[i*1.276,1.147,.205*s];
       for(const [a,b] of [[A,C],[C,D],[D,A]])q.detail.polygon([q.pt(...a),q.pt(...b),q.pt(...ridge)],s===i?patina:steel,49)
    }
 }
 // On the central eye the first oval threads through the ring; the
 // remaining links lie in alternating planes and hang over the stock.
 for(let j=0;j<9;j++){
    const tilt=.58+(j%2)*PI/2;
    const z=j<2?.083+j*.067:.217;
    const a=q.sub(-.245-j*.012,z,tilt);
    const h=2.979-.193*j;
    let old=[0,h+.149,0];
    for(let k=1;k<=14;k++){
       const u=TAU*k/14,pt=[.087*sin(u),h+.149*cos(u),0];
       a.line(old,pt,.025,j%3===0?brushed:polish,bronze,5);old=pt
    }
 }
 // Repeated greased bands on the tapered shaft pick up the skylight.
 for(const y of [.467,.588,1.296,2.238,2.555])post(0,y,0,.044,.145,brushed,bronze,10);
 line([.073,.614,.073],[.063,2.399,.064],.017,0xb6ab81,bronze,6);
 q.trim(0,.432,.591,1.116,.302,.107,green,49);
 q.type(0,.373,.651,'KEEL    01',.107,.852,{metal:true,color:ivory});
 stop(0,0,3.117,1.164,'第一艘移民船的锚');
 light(-.778,.421,.751,2.48,3.381,0xffd590,late);
 light(1.113,3.782,1.043,3.944,4.138,0xffdda2,late,true);
 q.story(0,.942,'看看第一艘船的锚',(k,say)=>{
    k.anchor=true;
    say('锚爪上有两道平行的磨痕。第一艘船在旧港桥下靠岸的时候，那里还没有桥。',6890)
 },1.741).zone='meridian'
}
function stoneRecord(q){
 const {box,trim:B,light,type}=q;
 box(0,2.141,-.213,3.764,4.298,.451,0x685944,slate);
 B(0,2.237,.036,3.557,3.803,.146,0xd4be98,lime);
 B(0,.23,.019,3.974,.434,.869,green,49);
 for(let s of [-1,1]){
    B(1.573*s,2.243,.136,.026,3.497,.048,polish,bronze);
    B(0,2.239+s*1.754,.142,3.186,.033,.053,polish,bronze)
 }
 type(0,3.285,.149,'47   NIGHTS',.288,2.862,{metal:true,color:0x492f22,space:19});
 type(0,2.889,.155,'ONE   FLOOR   FOR   ALL',.128,2.79,{metal:true,color:0x503729,space:12});
 for(let j=0;j<47;j++){
    const x=(j%12-5.5)*.237,y=2.38-Math.floor(j/12)*.44;
    B(x,y,.132,.053,.291,.061,0x594331,49);
    B(x+.027,y-.007,.157,.017,.272,.019,brass,bronze)
 }
 B(0,4.226,.293,3.929,.126,.916,polish,bronze);
 q.bulb(0,4.137,.539,2.626,.049,.081,late);
 light(0,3.756,1.04,2.572,3.853,0xffe4ae,late,true);
 q.stop(0,-.059,3.882,.802,'四十七夜石刻');
 q.story(0,.894,'读四十七夜石刻',(k,say)=>{
    k.nights=true;
    say('“凡由众人出力建起的高处，须留一层给所有人。” 石上有四十七道凿痕，最后一行空着一格。',7390)
 },1.865).zone='meridian'
}

function reception(q){
 const {trim:B,type,post,story,light}=q;
 // A public writing desk with a lowered end and a solid rounded brass cap.
 q.box(.559,.493,0,5.761,.958,1.073,teak,wood);
 q.box(-2.906,.394,0,1.146,.782,1.082,green,49);
 q.box(-2.921,.791,0,1.16,.084,1.187,ivory,porcelain);
 q.box(.562,1.026,0,5.878,.119,1.17,ivory,porcelain);
 B(.57,.947,.55,5.841,.067,.09,brass,bronze);
 B(.57,.123,.56,5.773,.178,.074,ebony,wood);
 for(let j=0;j<56;j++)B(-2.22+j*.1,.554,.556,.034,.718,.051,j%3?0xa86b42:polish,wood);
 B(.317,.587,.604,2.383,.431,.098,green,49);
 type(.317,.499,.671,'WELCOME',.168,1.893,{color:paper,space:24});
 q.stop(0,0,7.018,1.117,'接待长台');
 const z=.332,x=-.861;
 post(x,1.089,z,.039,.112,ebony,wood,14);
 post(x,1.128,z,.067,.092,brass,bronze,16,.068);
 post(x,1.194,z,.027,.065,brass,bronze,14,.023);
 post(x,1.221,z,.024,.016,iron,49,9);
 post(x,1.245,z,.019,.034,brass,bronze,12);
 desk(q.sub(-1.651,.323,.102,1.093),'book',green);
 desk(q.sub(-1.076,.227,0,1.093),'glasses',ebony);
 desk(q.sub(-2.987,.093,-.1,.85),'news',paper);
 for(let j=0;j<3;j++)q.bit(1.28+j*.277,1.113+j*.012,.242,.268,.037,.369,[0x3d6760,0x765b39,0x856649][j],cloth,.076*j);
 lamp(q,.287,1.08,-.182,open,0x487662,.633);
 pot(q,2.674,1.088,.061,.246,0x315f58);
 for(const u of [-.268,1.731]){
    B(u,1.099,-.296,.245,.04,.175,iron,49);
    B(u,1.207,-.318,.047,.199,.054,brass,bronze);
    B(u,1.359,-.356,.51,.306,.048,green,49);
    q.bulb(u,1.36,-.386,.462,.271,.011,open,0x8bbcb5,q.tiny,.329)
 }
 for(let i=-1;i<=1;i++){
    const x=i*1.704+.166;
    post(x,3.664,0,8.336,.014,brass,bronze,6);
    post(x,3.518,0,.203,.147,brass,bronze,12,.078);
    post(x,3.221,0,.301,.381,green,49,16,.118);
    post(x,3.187,0,.051,.39,brass,bronze,16);
    q.bulb(x,3.161,0,.542,.04,.534,open,0xffda89,q.detail,.866);
    light(x,2.981,.144,2.584,3.966,0xffdb97,open,true)
 }
 neighbour(q,-.809,-1.083,.068,'reader',{hours:open,shelter:true,fill:2.764,offset:1.91});
 neighbour(q,1.532,-1.17,-.404,'neighbour',{hours:[9.5,18.5],shelter:true,fill:2.764,offset:5.123});
 story(-1.44,1.157,k=>k.guestbook?'翻看自己留下的那一行':'在金塔访客簿留一句话',(k,say)=>{
    if(k.guestbook){say('“今晚从柳岸步行来这里。回家时，想试试看能不能认出楼下的那几盏灯。”',6240);return}
    k.guestbook=true;
    say('你写下从柳岸走来的那条路。上一个人画了一扇小窗，窗台上睡着一只猫。',6760)
 },1.317).zone='meridian';
 story(1.339,1.157,'问问怎么去环景厅',(k,say)=>{
    say('“中间那樘，直达一百四十八层。不用买票。要去露天星台，在楼上换一次电梯。”',6320)
 },1.528).zone='meridian'
}
function directory(q){
 const {trim:B,type,story}=q;
 B(0,1.833,-.006,2.287,3.576,.217,ebony,wood);
 B(0,1.838,.111,2.177,3.462,.084,green,49);
 for(let i of [-1,1])B(i*1.116,1.83,.074,.051,3.634,.173,brass,bronze);
 const places=[['R','STARGAZING'],['148','SKY LOUNGE'],['112','GARDENS'],['86','RESIDENCES'],['32','TIDE COUNCIL'],['14','LINN  RESEARCH']];
 for(let [j,[floor,line]] of places.entries()){
    const y=2.87-j*.381;
    B(0,y-.094,.166,1.994,.019,.035,brass,bronze);
    type(-.811,y,.177,floor,.117,.321,{space:13,color:brass});
    type(.188,y,.186,line,.107,1.401,{space:16,color:paper})
 }
 B(0,3.481,.183,2.157,.111,.287,brass,bronze);
 q.bulb(0,3.424,.239,1.864,.027,.066,late);
 q.light(0,2.993,.843,2.291,3.716,0xffdfa6,late);
 q.stop(0,0,2.331,.291,'楼层牌');
 story(0,.671,'看金塔楼层牌',(k,say)=>{
    say('R 露天星台　·　148 环景厅　·　112 空中花园　·　86 住户层　·　32 潮议会　·　14 林恩河研究所。访客梯到 148 层再换乘。',8660)
 },1.754).zone='meridian'
}
function coats(q){
 const {box,trim:B,line}=q;
 box(0,1.821,-1.21,4.627,3.702,.168,ebony,wood);
 box(0,.529,.021,4.61,1.056,.718,green,49);
 box(0,1.086,.123,4.679,.108,.787,stone,slate);
 box(0,3.37,-.491,4.866,.497,1.708,green,49);
 line([-2.219,2.8,-.616],[2.219,2.8,-.616],.033,brass);
 for(let s of [-1,1])box(2.288*s,1.552,-.512,.242,3.173,1.593,brushed,bronze);
 for(let i=0;i<8;i++){
    const a=q.sub((i-3.5)*.506,-.557,.412+.119*sin(i*3));
    const c=[0x874b37,0x366066,0xb58541,0x5e6f6e,0x91462e][i%5];
    a.line([0,2.566,0],[0,2.8,0],.017,brass);
    a.post(0,1.279,0,1.115,.217,c,cloth,8,.179);
    a.post(0,2.376,0,.186,.194,c,cloth,8,.078);
    for(let s of [-1,1])a.line([s*.122,2.437,0],[s*.24,1.633,.077],.081,c,cloth,6,.068);
    a.trim(0,1.925,.183,.022,1.071,.027,paper,cloth)
 }
 q.type(0,3.276,.382,'COATS',.201,1.483,{space:31,lit:true});
 q.light(0,2.646,.169,2.816,4.241,0xffd59e,open);
 q.stop(0,-.36,4.679,1.831,'衣帽间')
}
function waiting(q){
 const a=q.sub(-4.441,77.698,-.396);
 bench(a,{length:1.753,sit:'在大厅里等一会儿',c:teak,occupied:true});
 q.p.sitting.at(-1).zone='meridian';
 session(q.p,makeGuest,a.sub(-.434,.019).F,{y:q.Y-.027,cut:49,offset:3.146,light:.189,present:t=>t.m>=388&&t.m<1338});
 const b=q.sub(-8.611,80.393,PI/2-.194);
 bench(b,{length:1.737,sit:'坐在室内树下',c:oak});
 q.p.sitting.at(-1).zone='meridian';
 const t=q.sub(-9.601,77.292);
 t.post(0,.051,0,.631,.729,0xa06445,porcelain,12,.867);
 t.post(0,.625,0,.091,.904,brushed,bronze,14);
 t.post(0,.696,0,.023,.824,0x423c2c,0,12);
 t.stop(0,0,1.723,1.726,'树池');
 const rand=rng(34747),bark=0x685039;
 t.line([0,.649,0],[.171,2.373,.013],.154,bark,wood,9,.104);
 for(let i=0;i<9;i++){
    const f=i*2.398,r=.569+rand()*.957,x=r*sin(f),z=r*cos(f),y=3.421+rand()*1.512;
    t.line([.171,2.33,0],[x,y,z],.074,bark,wood,7,.021);
    for(let j=0;j<9;j++){
       const u=x+rand()*.92-.437,v=z+rand()*.96-.42,h=y+rand()*.82-.11;
       t.line([x,y,z],[u,h,v],.025,bark,wood,4,.007);
       ellipsoid(t.detail,...t.pt(u,h,v),.217+.165*rand(),.16+.156*rand(),[0x48693d,0x475e38,0x526f3f,0x7c8847][j%4],plant,6,4)
    }
 }
 t.light(.649,1.089,.551,2.168,4.697,0xffdd89,late);
 neighbour(q,-3.248,74.889,2.291,'elder',{hours:[6,23],shelter:true,fill:2.764,offset:4.724});
 neighbour(q,4.073,71.257,-2.841,'neighbour',{hours:[8.5,20.25],shelter:true,fill:2.764,offset:1.479});
 neighbour(q,8.563,79.027,-2.231,'reader',{hours:[7.5,21],shelter:true,fill:2.764,offset:3.196})
}

function postRoom(q){
 const {box,trim:B,type,bit,light}=q;
 box(0,1.517,-.192,13.43,3.094,.453,green,49);
 box(0,3.164,.009,13.6,.158,.614,polish,bronze);
 box(0,.342,.042,13.632,.611,.498,ebony,wood);
 type(0,2.649,.114,'RESIDENTS    /    MAIL',.215,4.148,{lit:true,space:19});
 for(let panel=0;panel<5;panel++){
    const c=(panel-2)*2.564;
    B(c,1.568,.082,2.521,1.878,.109,ink,49);
    for(let i=0;i<80;i++){
       const idx=panel*80+i,x=c+(i%10-4.5)*.246,y=.811+.218*Math.floor(i/10);
       const col=[0xb38a4f,0xb38857,0x9a784d,0xb88853,0x937345][(i*73+panel)%5];
       B(x,y,.157,.234,.204,.058,col,bronze);
       bit(x,y+.049,.19,.181,.017,.022,ebony,wood);
       bit(x+.072,y-.045,.201,.024,.037,.023,iron,49);
       if(idx%41===21)bit(x,y+.095,.226,.149,.118,.062,ivory,cloth,.082)
    }
    B(c,2.419,.213,2.546,.062,.21,brass,bronze);
    q.bulb(c,2.406,.272,2.219,.024,.049,late,0xffdda1,q.detail,.537);
    light(c,2.29,.613,1.771,2.646,0xffc57c,late)
 }
 q.stop(0,0,13.657,.543,'住户信箱');
 q.story(1.403,.618,'看看还塞着报纸的信箱',(k,say)=>{
    k.postroom=true;
    say('露出的一角是今天的《林恩潮报》。本周的环景厅向旧港小学借了四十张画，题目都是“从我家看出去”。',6870)
 },1.642).zone='mailhall'
}

function years(q){
 // One flush bronze spine from the 72-year dial to the lift, with a
 // short return towards the public counter. A slightly raised lip covers
 // the joint where the plaza slabs meet the lobby stone.
 const a=69.927,b=101.775;
 const line=(x,z,w,d,y=.037,c=brass)=>q.trim(x,y,z,w,.017,d,c,bronze);
 line(0,(a+b)/2,.194,b-a,.036,green);
 line(0,(a+b)/2,.056,b-a,.049);
 for(let i=0;i<72;i++){
    const z=b-(b-78.059)*i/71;
    const k=i%12===0||i===71;
    const w=k?.416:.157;
    line(0,z,w*2,k?.056:.029,.063,k?ivory:brass)
 }
 for(let i=0;i<2;i++)line(1.918,78.054+i*.123,3.816,.038);
 ring(q.detail,...q.F.at(3.81,78.106),q.Y+.061,.32,.038,brass,bronze,28,.025);
 q.story(-.491,85.4,'看看脚下延伸进门的铜线',(k,say)=>{
    k.years=true;
    say('每过十二道细线，就有一道横贯鞋尖的长刻度。铜线从广场一直走进门内，拐向一本摊开的簿子。',6310)
 },1.129).zone='meridian'
}

export function civicHall(p){
 podiumBase(p);eastWalk(p);
 const set=building(p,origin,'meridian','city',copperHall);
 const q=part(set);
 roomShell(q);southDoors(q);colonnade(q);
 liftBank(q);
 years(q);
 keel(q.sub(-5.227,73.178,.252));
 stoneRecord(q.sub(8.091,71.47,-.636));
 reception(q.sub(5.739,76.287,-.149));
 directory(q.sub(-9.316,70.984,.294));
 coats(q.sub(-10.336,83.251,PI/2));
 waiting(q);postRoom(q.sub(19.571,73.917,PI));
 for(let [x,z,a,t,h] of [
    [-3.949,88.661,-.987,'neighbour',[7,22]],[-4.739,89.183,2.373,'reader',[7,22]],
    [5.919,88.292,-.321,'elder',[9,21]],[13.377,83.019,1.228,'neighbour',[8,19]],
    [17.199,72.861,.116,'reader',[14,20.5]]
 ])neighbour(q,x,z,a,t,{hours:h,offset:x+8.553,shelter:true,range:22,fill:1.317});
 set.finish(1640)
}

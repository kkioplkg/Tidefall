import {Draw,frame,wood,brick,cloth,slate,bronze,plant,porcelain} from './mesh.js';
import {visitor} from './visiting.js';
import {session} from './parade.js';
import {packingHouse} from './farm-glass.js';
import {road} from './layout.js';
import {building,part,ink,brass,paper,oak,neighbour} from './streetkit.js';
import {pot,bicycle,bench} from './belongings.js';
import {van} from './farm-delivery.js';
import {fields,hedgerow} from './farm-fields.js';
import {yard,cottage as home,shed,houses,gate,loam} from './farm-plan.js';
import {cottage,roof,clothesline,mailbox} from './garden-house.js';
import {pearMark,pear,berry,tomato,linen,frameGreen as green,crate,leaf,rosette} from './tender.js';
const {PI,cos,sin,abs,floor}=Math;
const beam=0x896242,white=0xeee8d5,rust=0x8e4732,iron=0x40505a;
const surface=road+.054;

// A farmhouse at the bend. Shutters in front, a shirt drying on the
// clothesline at the back. The orchard is reached around either end.
function homePlot(p){
 const set=building(p,frame(...home,PI),'sunnybank-house','old',surface),q=part(set);
 const {front,rear}=cottage(q,{w:11.38,d:9.52,tone:0,floors:2,num:'17',farm:true,dormers:true});
 const bench=front.sub(-2.199,.552,.068);
 const here=t=>t.m>=1050&&t.m<1255&&t.rain<.486;
 const person=session(p,visitor(p,7),bench.F,{y:front.Y-.01,present:here,offset:5.662,cut:33,light:.142});
 p.farm.porch=person.root;
 front.story(-2.453,1.748,'看看长椅边的茶杯',(_,say)=>{
    say(person.root.visible?'“桌上的梨要留到明天。今天嘛，先把茶喝完。”':'茶杯反扣在碟子上，杯底有一枝梨花。',4660)
 },1.357);
 const rest=front.sub(-2.812,.839);
 rest.post(0,.052,0,.408,.161,oak,wood,8,.189);
 rest.post(0,.457,0,.046,.222,oak,wood);
 rest.post(0,.504,0,.018,.108,linen,0,14);
 rest.post(0,.522,0,.097,.069,green,0,12,.047);
 rest.post(0,.621,0,.008,.037,linen,0,12);
 q.box(0,-.007,0,17.2,.026,24.3,0x8b9655,28);
 q.box(0,.011,7.11,2.356,.023,4.682,0xb6a079,loam);
 for(let i=0;i<6;i++)q.trim(.073*sin(i*6),.029,6.668+i*.587,1.46,.026,.522,0xb4a28c,slate);
 mailbox(q.sub(1.45,9.367),green,'17',true);
 bicycle(front.sub(4.593,1.069,.386),0x734536);
 clothesline(rear.sub(3.151,5.016,.191),4.371,0x969ec2);
 const t=rear.sub(-4.863,6.042);
 t.box(0,1.086,0,2,2.172,3,0xae815b,wood);
 t.trim(0,1.014,1.532,.926,1.998,.094,green,wood);
 roof(t.sub(0,0,PI*.5),3,2,2.171,.531,iron,0x906341,wood,.154);
 t.stop(0,0,2,3,'工具间');
 for(let s of [-1,1]){
    hedgerow(q.sub(s*4.936,9.686),6.05,.868,986+s);
    const b=front.sub(s*4.832,3.701);
    for(let j=-4;j<=4;j++){
       const i=.53*j;
       rosette(b,i,.015,.033,.389,j);
       b.post(i,.133,0,.419,.011,0x809348,plant,4);
       b.post(i,.532,0,.072,.066,j%2?0xd8ac4c:0xcc7152,cloth,5,.091)
    }
 }
 q.story(3.67,10.138,'读农舍门口的小木牌',(_,say)=>{
    say('“有梨子要摘。周六睡醒再来，几点算几点。”　末尾手写添了一句，“带个兜儿。”',5600)
 });
 q.trim(3.735,1.209,9.691,1.076,.462,.059,green,wood);
 q.post(3.739,.04,9.69,1.353,.057,oak,wood);
 q.type(3.735,1.141,9.733,'SATURDAY',.129,.924,{font:'narrow'});
 set.finish(1980)
}

function barn(p){
 const set=building(p,frame(...shed,PI),'sunnybank-barn','old',surface),q=part(set);
 p.blocks.push({x:shed[0],z:shed[1],a:PI,w:9,d:18,label:'谷仓',floor:road,height:surface+7.93});
 // The dark storage bay extends 1.7 m behind two sliding doors.
 q.box(0,2.238,-1.003,9,4.476,15.994,rust,wood);
 q.box(0,.296,0,9.147,.59,18.053,0x9a8168,brick);
 for(let s of [-1,1]){
    q.box(3.383*s,2.248,8.013,2.238,4.503,2.026,rust,wood);
    q.box(s*4.416,2.261,9.011,.182,4.591,.183,paper,wood);
    const t=q.sub(s*4.523,0,s*PI/2);
    for(let j=-8;j<=8;j++){
       t.trim(j,2.436,0,.058,3.834,.071,0xad5b3e,wood);
       if(j%3)continue;
       t.box(j,3.022,.026,1.422,1.39,.09,linen,wood);
       t.trim(j,3.022,.093,1.284,1.263,.084,0x48544d,1);
       for(let k of [-.21,.21])t.trim(j+k,3.022,.162,.044,1.291,.039,linen,wood);
       t.trim(j,3.022,.164,1.334,.049,.047,linen,wood)
    }
 }
 q.box(0,4.147,8.022,9,.712,1.94,rust,wood);
 roof(q.sub(0,0,PI/2),18,9,4.5,3.21,iron,rust,wood,.478);
 const f=q.sub(0,9.11);
 f.box(0,2.027,-1.776,4.666,3.61,.128,0x30281f,wood);
 f.trim(0,3.946,.058,8.5,.118,.161,iron,49);
 // Planks and bracing are separate from the sign and metal track.
 for(let s of [-1,1]){
    const a=f.sub(1.855*s,0);
    a.box(0,1.941,0,2.463,3.796,.13,0x803f2e,wood);
    for(let j=-5;j<=5;j++)a.trim(j*.206,1.939,.084,.181,3.552,.051,0x9e4730,wood);
    for(let y of [.197,3.728])a.trim(0,y,.144,2.458,.169,.087,linen,wood);
    for(let j of [-1,1]){
       a.trim(1.134*j,1.969,.131,.148,3.771,.101,linen,wood);
       a.detail.truss(a.pt(-1.081,1.978+1.721*j,.147),a.pt(1.081,1.978-1.721*j,.147),.089,.139,linen,wood);
       a.post(j,3.738,.174,.27,.034,iron,49,6)
    }
    a.post(-s*.921,.883,.224,.379,.03,ink,49,7);
    f.line([0,7.458,0],[s*4.19,4.496,0],.085,linen,wood,6)
 }
 for(let i=0;i<4;i++)crate(f.sub(0,-.576,0,.595+i*.262),i%2?'BRIO':'MARGOT');
 f.box(0,4.305,0,9.078,.18,.185,linen,wood);
 f.trim(0,5.134,-.031,4.147,.812,.128,green,wood);
 f.type(0,4.92,.055,'SUNNYBANK',.36,3.561,{metal:true});
 pearMark(f,0,6.152,.036,.728,linen);
 f.light(0,3.729,-.511,3.049,5.227,0xffbd76,[4.83,6.83],true);
 f.bulb(0,3.713,-.494,.592,.059,.227,[4.83,6.83]);
 const vane=q.sub(0,6.71,.19,7.713);
 vane.post(0,0,0,1.404,.034,ink,49,7);
 vane.line([-.812,1.11,0],[.714,1.11,0],.028,brass,bronze);
 vane.detail.polygon([[.392,.883],[.853,1.109],[.392,1.31]].map(([x,y])=>vane.pt(x,y,0)),brass,bronze);
 vane.trim(-.701,1.108,0,.262,.287,.041,brass,bronze);
 set.finish(1980)
}

// Each bay is two metres wide. White enamel above a deep plinth,
// louvres only at the ends and three propped vents along the ridge.
function glasshouse(p,group,site,index,far){
 const {x,z,a,w,d,open}=site;
 const q=part(group,x,z,a);
 const h=2.6,top=4.2;
 p.blocks.push({x:x-15,z,a,w,d,label:'玻璃棚 '+(index+1),height:yard+top,floor:open?yard+1:yard});
 q.box(0,-.058,-15,w,.116,d,0xc3ae8d,loam);
 q.box(0,.009,-15,1.178,.018,d,0xb7ac99,slate);
 const ends=[q,q.sub(0,-30,PI)];
 for(let [i,t] of ends.entries()){
    for(let s of [-1,1]){
       t.box(2.525*s,.237,0,2.947,.475,.186,green,wood);
       t.box(1.109*s,1.303,0,.096,h,.144,green,49);
       t.trim(s*2.54,1.524,.016,.045,2.147,.094,linen,49);
       t.pane(s*2.527,.47,0,2.956,2.092,0xc5ded4,13);
       t.trim(s*2.543,1.534,.019,3.073,.051,.104,white,49);
       if(open)t.stop(s*2.526,0,2.945,.198,'玻璃棚门框');
       // Two sliding leaves are parked outside the opening.
       const u=s*(open?1.713:.53);
       t.trim(u,.261,.133,1.061,.429,.065,green,wood);
       t.pane(u,.465,.148,.973,1.72,0x8ca39f,13);
       for(let v of [-.498,.498])t.trim(u+v,1.124,.142,.059,2.203,.061,green,49);
       for(let y of [.476,1.282,2.179])t.trim(u,y,.146,1.061,.068,.051,green,49);
       t.post(u-.426*s,.874,.212,.337,.022,brass,bronze,7)
    }
    t.box(0,2.404,.026,2.331,.371,.284,green,wood);
    t.type(0,2.322,.172,'GLASS   /   0'+(index+1),.139,1.969,{font:'narrow',color:linen});
    t.trim(0,2.192,.154,4.584,.046,.117,iron,49);
    if(!i&&open)t.pictureLight(0,2.547,.138,1.668,[5,20]);
    t.glass.polygon([t.pt(-4,h,0),t.pt(0,top,0),t.pt(4,h,0)],0xaec7be,13);
    t.trim(0,3.235,.024,1.447,.878,.091,green,wood);
    for(let j=-4;j<=4;j++)t.trim(0,3.232+.079*j,.085,1.319,.041,.082,white,49);
    for(let j of [-3,-2,-1,1,2,3])t.trim(j,h+.776-.2*abs(j),.02,.052,1.584-abs(j)*.394,.098,linen,49);
    far.polygon([[-4,.439],[-4,h],[0,top],[4,h],[4,.439]].map(([x,y])=>t.pt(x,y,0)),0x91aba1,1)
 }
 for(let s of [-1,1]){
    const side=q.sub(s*4,-15,s*PI/2);
    side.box(0,.207,0,30,.414,.171,0xab8860,brick);
    side.box(0,.453,0,30,.103,.188,green,49);
    side.box(0,h,.03,30.132,.125,.196,white,49);
    side.trim(0,1.488,.049,30,.052,.063,white,49);
    if(open)side.stop(0,0,30,.158,'温室花墙');
    for(let k of [-14.693,14.693])side.post(k,.013,.158,h,.049,green,49,8);
    side.pane(0,.442,0,30,2.139,0xb2c6b8,13);
    far.face(side.F.at(-15,0),side.F.at(15,0),yard+.432,yard+h,0x84998b,1);
    for(let k=0;k<=15;k++){
       const u=-2*k,major=k%3===0;
       const g=major?q.shell:q.detail,beam=major?.106:.067;
       if(major)q.box(s*4,h*.5,u,.111,h,.114,white,49);
       else q.trim(s*4,h*.5,u,.065,h,.061,white,49);
       g.truss(q.pt(0,top,u),q.pt(s*4.08,h-.023,u),beam,.093,white,49);
       if(k===15)continue;
       const vent=s===1&&k%5===2;
       const panel=(lo,hi,dx=0)=>{
          const cv=(l,z,r)=>q.pt(s*l,top-l*.4+r,z);
          const pts=[cv(lo,u,0),cv(lo,u-2,0),cv(hi,u-2,dx),cv(hi,u,dx)];
          q.glass.polygon(pts,0xb2cfca,13)
       };
       if(vent){
          panel(0,1.44,.65);panel(1.44,4);
          for(let v of [u,u-2]){
             q.detail.truss(q.pt(0,top,v),q.pt(1.44,top+.074,v),.057,.071,white,49);
             q.line([1.402,top-.554,v],[1.402,top+.072,v],.019,green,49,5)
          }
          q.trim(1.44,top+.077,u-1,.06,.085,2,white,49)
       }else panel(0,4)
    }
    for(let x of [1.435,2.829])q.trim(s*x,top-.4*x,-15,.068,.077,30,white,49);
    far.polygon([q.pt(0,top,0),q.pt(0,top,-30),q.pt(s*4,h,-30),q.pt(s*4,h,0)],0xb7cfcd,1)
 }
 q.box(0,top,-15,.165,.139,30.21,white,49);
 for(let i=0;i<=15;i+=3){
    q.trim(0,2.559,-i*2,8,.097,.124,linen,49);
    for(let s of [-1,1]){
       q.detail.truss(q.pt(s*3.941,1.933,-i*2),q.pt(s*3.227,2.592,-i*2),.069,.069,green,49);
       q.line([0,top,-2*i],[s*2.79,h,-2*i],.022,white,49,5)
    }
    q.trim(0,3.362,-2*i,.068,1.624,.068,white,49)
 }
 if(open){
    for(let z of [-4.3,-12.4,-19.2,-25.7]){
       q.trim(0,2.637,z,.578,.12,.207,green,49);
       q.bulb(0,2.568,z,.491,.046,.135,[4.79,20.74]);
       q.light(0,2.48,z,4.861,5.33,0xffdfaa,[4.79,20.74],true)
    }
    packingHouse(q)
 }else for(let i of [-3,-1,1,3]){
    q.trim(i,.39,-15,1.097,.71,28.66,0x916745,wood);
    for(let k=0;k<29;k++){
       const h=.713+.489*sin(k*1.77)**2;
       q.trim(i,h*.5+.664,-1.1-k,1.049,h,.959,[0x61763c,0x809047,0x527745][k%3],plant,.067*sin(k))
    }
 }
}

// Roadside honesty stand, facing the lane. The whole front width is
// open. A copper token and the small pear are choices, never a toll.
function stand(p){
 const set=building(p,frame(...gate),'sunnybank-stall','old',yard),q=part(set);
 p.blocks.push({x:gate[0],z:gate[1],a:0,w:5,d:3,label:'自取摊',floor:yard+1,height:yard+3.369});
 q.box(0,-.064,0,5,.128,3,0x976940,wood);
 roof(q,5,3,2.542,.786,0x914832,green,wood,.282,paper);
 q.box(0,1.218,-1.382,4.87,2.462,.152,green,wood);
 q.stop(0,-1.393,5,.181,'自取摊');
 for(let s of [-1,1]){
    q.box(s*2.36,1.25,1.373,.164,2.5,.163,green,wood);
    q.stop(s*2.36,1.376,.183,.179,'柱子');
    q.trim(s*2.36,.307,1.376,.274,.614,.272,0xb08c6d,slate);
    q.detail.truss(q.pt(s*2.39,1.66,1.388),q.pt(s*1.77,2.284,1.388),.089,.126,green,wood);
    q.trim(s*2.385,1.479,-.342,.067,.139,1.928,green,wood);
    q.box(s*2.387,.47,-.414,.131,.891,1.956,green,wood);
    q.stop(s*2.38,-.414,.137,1.979,'摊位边墙');
    for(let j=0;j<4;j++)q.bit(s*2.36,.737+j*.074,1.377,.186,.031,.186,brass,bronze);
    pot(q,s*1.911,.017,-.711,.308,rust)
 }
 q.trim(0,2.487,1.912,3.702,.458,.138,green,wood);
 q.pictureLight(0,2.696,2.009,3.126,[4.833,21.55]);
 q.type(.147,2.384,1.99,'SUNNYBANK',.209,2.77,{font:'narrow',color:linen});
 pearMark(q,-1.378,2.477,1.994,.25,paper);
 for(let j=-11;j<=11;j++){
    const C=j%2?green:linen,x=j*.211;
    q.detail.truss(q.pt(x,2.191,1.755),q.pt(x,2.118,1.94),.211,.039,C,cloth);
    q.trim(x,2.052,1.938,.211,.147,.033,C,cloth);
    q.detail.polygon(Array.from({length:9},(_,k)=>q.pt(x+.106*cos(PI*k/8),1.989-.089*sin(PI*k/8),1.951)),C,cloth)
 }
 // The copper token jar has an open lip and a few separate coins.
 const r=q.sub(0,-.147,0,.942);
 q.stop(0,-.239,4.347,.837,'自取摊木桌');
 q.trim(0,.887,-.239,4.362,.11,.863,0xb68454,wood);
 q.trim(0,.417,-.571,4.188,.841,.053,0x9e6a3b,wood);
 for(let u of [-2.019,0,2.018])for(let s of [-.581,.07])q.trim(u,.442,s,.078,.881,.077,green,wood);
 for(let j of [-1,0,1]){
    const x=-.73+j*.841;
    crate(r.sub(x,.016,.041*j),j<0?'SUN':j?'VINES':'PEARS',[berry,pear,tomato][j+1],1.112);
    crate(q.sub(x,-.106,.065,.044),'',0,1.12)
 }
 r.post(1.793,0,0,.263,.127,0xc6844e,bronze,16,.164);
 r.post(1.793,.263,0,.043,.181,0xac7746,bronze,16);
 r.post(1.793,.307,0,.007,.139,ink,49,16);
 r.post(1.69,.222,.022,.022,.134,brass,bronze,12);
 for(let j=0;j<6;j++){
    r.post(1.604-.084*(j%3),.001+.008*floor(j/3),.173+.056*sin(j*4.24),.009,.041,0xd39652,bronze,10)
 }
 q.trim(1.726,.68,.132,.767,.212,.039,green,wood);
 q.type(1.726,.627,.157,'TOKENS',.097,.671,{g:q.tiny,color:paper});
 r.post(.998,.002,-.16,.247,.114,linen,porcelain,11,.154);
 for(let i=0;i<5;i++){
    const a=i*2.4,X=.997+.158*sin(a),z=-.154+.148*cos(a),H=.673+.136*sin(i*7.713);
    r.line([.998,.097,-.16],[X,H,z],.009,0x61824d,plant,4);
    for(let k=0;k<7;k++)leaf(r,X,H,z,k*.8976,.083,.037,.04,i%2?0xeacd60:linen);
    r.post(X,H,z,.038,.035,0xa35823,cloth,8,.021)
 }
 // Chalkboard, picking list, tied-up bunches of herbs and a paper bag.
 const t=q.sub(0,-1.216);
 t.trim(0,1.63,0,2.29,1.271,.062,beam,wood);
 t.trim(0,1.631,.036,2.201,1.183,.024,0x203838,cloth);
 for(let [y,msg,h]of [[1.917,'TODAY',.172],[1.669,'PEARS   AND   BERRIES',.113],[1.467,'BASIL   HONEY',.116],[1.224,'HELP  YOURSELF',.11]])
    t.type(0,y,.052,msg,h,1.981,{font:'narrow',color:y===1.917?0xf0ce7f:paper});
 for(let s of [-1,1])for(let i=0;i<3;i++){
    const u=s*(1.436+.296*i);
    t.line([u,2.312,.123],[u,1.861,.184],.012,oak,wood,4);
    for(let j=0;j<7;j++)leaf(t,u,1.909,.191,j*.898,.159,.047,-.409+.085*sin(j*1.42),0x839144);
 }
 for(let s of [-1,1]){
    q.trim(1.419*s,2.49,.171,.027,.789,.027,ink,49);
    q.post(1.419*s,2.054,.171,.162,.196,green,49,11,.081);
    q.bulb(1.419*s,2.022,.171,.146,.073,.148,[4.65,21.49]);
    q.light(1.419*s,2.041,.218,4.612,3.21,0xffca85,[4.65,21.49],true)
 }
 q.story(-.686,.228,k=>k.farmPear?'再看这筐歪梨':'挑一只形状奇怪的梨',(k,say)=>{
    say(k.farmPear?'有一只像小鸟，下一只像没穿好的靴子。果筐里留给明天的那几只都没被动过。':'挑了一只像飞船的梨。筐底压着一张小纸条，“要是去旧港，劳驾带给画画的朋友。”',6370);
    k.farmPear=true
 },1.686).zone='stall';
 q.story(1.654,.222,k=>k.farmToken?'读铜罐上的字':'往罐里放一枚铜筹',(k,say)=>{
    say(k.farmToken?'“忘带也行。等自家结了果子，带两颗过来。”':'铜筹掉进去，响了一声。罐底已经有好几枚，上面都刻着一只小小的歪梨。',5520);
    k.farmToken=true
 },1.62).zone='stall';
 // A bench beside the stand leaves a sightline back to the glass roofs.
 bench(q.sub(-4.994,.672,-.16),{length:2.398,c:green,sit:'在路边歇一会儿'});
 bicycle(q.sub(3.076,.038,1.15),0x993b27);
 neighbour(q,3.381,.986,-.29,'neighbour',{hours:[7.5,14.5],offset:1.824});
 set.finish(822)
}

export function sunnybank(p){
 fields(p);
 homePlot(p);barn(p);stand(p);van(p);
 const set=building(p,frame(0,0),'sunnybank','old',yard),far=new Draw('Sunnybank · glass from across the lake');
 for(let [i,t] of houses.entries())glasshouse(p,set,t,i,far);
 p.add(far,{layer:false,role:'sunnybank',cast:false,hide:125,cut:2330});
 set.finish(2070)
}

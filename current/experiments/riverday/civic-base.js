// Meridian is measured out from the tower axis. V grows south, towards
// the river. The public floor of the podium stops at the 12-metre datum.
import {frame,wood,bronze,slate,lime,cloth,porcelain,linear} from './mesh.js';
import {meridian as M,road} from './layout.js';
import {podium} from './meridian.js';
import {building,part,brass,ink,paper,oak,neighbour} from './streetkit.js';
import {northPassage,northWindows} from './north-passage.js';
import {gardenBays,hasGarden} from './west-garden.js';
import {southFrieze} from './civic-frieze.js';
import {doorway} from './frontage.js';
const {cos,sin,PI,atan2,hypot,max,round}=Math;
const limestone=0xcab799,pearl=0xe4d6bc,brushed=0xb58b56,iron=0x47433e;
const green=0x273f3d,dark=0x302e30,chestnut=0x78472b,day=[0,24];
export const origin=frame(M.x,M.z);
export const copperHall=road+.074;

// Lower floors carry deep stone reveals. Upper floors keep their existing
// plan, glass modules, rails, lift track and roof gardens.
export function podiumBase(p){
 const set=building(p,origin,'plinth','city',copperHall);
 const q=part(set);
 // This stonework already belongs to the tower parcel. As street
 // furniture its bounding circles would re-seed roadside trees and lamps.
 const edges=p.podiumEdges=[],garden=[];
 for(let [i,[ax,az]] of podium.entries()){
    const [bx,bz]=podium[(i+1)%8];
    const u=bx-ax,v=bz-az,w=hypot(u,v),n=max(1,round(w/6.21)),pitch=w/n;
    const f=q.sub((ax+bx)*.5-M.x,(az+bz)*.5-M.z,atan2(v,-u));
    const {box,trim:B}=f;
    const stop=(u,v,w,d,label)=>{
       const [x,z]=f.F.at(u,v);
       edges.push({x,z,a:f.F.a,w,d,label})
    };
    // A thin, dark return under the old glass is visible from above.
    box(0,11.878,-.068,w+.241,.289,1.724,iron,49);
    box(0,11.292,-.071,w+.411,1.146,.882,limestone,lime);
    box(0,10.938,.29,w+.446,.221,.774,brushed,49);
    box(0,10.592,-.073,w+.36,.579,.856,iron,49);
    box(0,10.293,.022,w+.357,.148,1.342,pearl,slate);
    box(0,10.152,-.068,w+.348,.16,.978,brass,bronze);
    box(0,5.91,-.09,w+.331,.697,.769,pearl,lime);
    box(0,5.584,.189,w+.313,.155,.686,brushed,bronze);
    box(0,5.398,-.012,w+.317,.276,.788,iron,49);
    for(let j=0;j<n;j++){
       const x=(j-(n-1)/2)*pitch,post=x-pitch/2;
       const upper=f.sub(x,0);
       upper.box(0,8.131,-.253,pitch,4.179,.23,0x65757c,45);
       upper.trim(0,7.034,.021,pitch,.12,.269,brass,bronze);
       upper.trim(0,9.598,.041,pitch,.125,.171,iron,49);
       for(let k=-2;k<=2;k++)upper.trim(k*pitch/5,8.166,-.031,.089,3.948,.254,k===0?brushed:iron,49);
       box(post,8.19,-.04,.767,4.043,.944,limestone,lime);
       B(post,8.22,.441,.141,4.061,.099,brass,bronze);
       for(let k=0;k<8;k++)upper.trim((k-3.5)*pitch*.125,10.612,.408,.111,.536,.169,brushed,49);
       if(i>=1&&i<=3)continue; // East arcade cuts in below the original belt.
       // Service doors, vents, and archive windows face the quieter streets.
       const blind=i===0&&j%5===1;
       const height=5.43;
       const greenBay=hasGarden(i,j);
       const showcase=greenBay||(i===0&&northWindows.includes(j));
       if(greenBay)garden.push({F:upper.F,i,j,pitch});
       if(!showcase)upper.box(0,2.648,-.19,pitch,5.616,.155,blind?iron:green,49);
       upper.box(0,.454,.009,pitch,1.011,.398,limestone,lime);
       upper.trim(0,.931,.123,pitch,.105,.417,brushed,49);
       if(blind){
          upper.box(0,1.831,.261,pitch-.964,3.655,.122,iron,49);
          for(let k=1;k<25;k++)upper.trim(0,k*.142,.347,pitch-1.134,.07,.095,0x736c61,49)
       }else if(!showcase){
          upper.box(0,2.884,.01,pitch-.762,3.747,.16,0x63635b,45);
          for(let k=-2;k<=2;k++)upper.trim(k*(pitch-.736)/5,2.837,.112,.081,3.635,.149,brushed,bronze);
          upper.trim(0,3.644,.131,pitch-.771,.105,.151,iron,49)
       }
       box(post,2.609,.08,.747,height,.713,limestone,lime);
       box(post,.42,.171,.912,.917,.853,0x83776b,slate);
       B(post,2.913,.478,.147,4.216,.142,brushed,bronze);
       // The solid podium ends at the wall line. Trace the projecting
       // feet and sills on the north and west walks, including the bevels.
       // The public south entrance and east arcade own their thresholds.
       if(i===0||i>=5){
          stop(post,.171,.912,.853,'裙楼柱脚');
          const depth=blind ? .347+.095/2 : .123+.417/2;
          stop(x,depth/2,pitch,depth,blind?'设备百叶':'石窗槛')
       }
    }
 }
 // Keep the room backs and lit facade in the masonry batch, including
 // at a distance. Small contents retain each street's own cutoff.
 gardenBays(p,garden,set.shell);
 northPassage(p,set.shell);
 set.finish(1160)
}

export function stonePost(q,h,large=false){
 const W=large?.915:.529;
 const {box,trim:B}=q;
 box(0,h*.5,0,W,h,W,limestone,lime);
 box(0,.298,0,W+.157,.596,W+.162,0x726254,slate);
 box(0,h-.208,0,W+.202,.417,W+.212,pearl,lime);
 for(let y of [.59,.656,h-.406,h-.56])B(0,y,0,W+.126,.046,W+.13,brass,bronze);
 for(let j=-1;j<=1;j++)B(W*.235*j,h*.5+.076,W*.505,.044,h-1.259,.064,j===0?iron:brass,bronze);
 q.stop(0,0,W+.116,W+.115,'门廊石柱')
}
export function throughDoor(q,w=1.853,h=2.4){
 doorway(q,{double:true,open:true,w,h,c:green,mat:false});
 // Hold both leaves open. Handles and collision sit against the jambs.
 for(const s of [-1,1]){
    const a=q.sub(s*(w/2+.007),-.424,PI*.5);
    a.pane(0,.211,0,w/2-.086,h-.363);
    for(const x of [-1,1])a.trim(x*(w*.25-.031),h*.5,0,.062,h,.072,brushed,49);
    for(const y of [.131,1.041,h-.079])a.trim(0,y,0,w*.5,y<.24?.216:.074,.088,brushed,bronze);
    a.trim(.293,1.013,-s*.089,.034,.411,.036,brass,bronze);
    a.stop(0,0,w*.5,.091,'打开的门扇')
 }
}
function glazedFan(q,w,h,bar){
 q.pane(0,.091,-.115,w,h-.117);
 for(let i=-2;i<=2;i++)q.trim(i*w/5,h/2,-.02,.053,h,.146,brushed,bronze);
 for(const y of [.119,bar,h-.143])q.trim(0,y,-.024,w,.099,.182,iron,49)
}
function lantern(q,y){
 q.trim(0,y,.084,.184,.903,.189,green,49);
 q.trim(0,y,.184,.157,1.119,.097,brass,bronze);
 q.bulb(0,y,.284,.143,.697,.178,day,0xffd599,q.detail,.644);
 for(let s of [-1,1])q.trim(0,y+s*.372,.28,.227,.052,.233,brass,bronze);
 q.light(0,y,.481,1.269,2.994,0xffc078,day)
}
export function southDoors(q){
 // Three pedestrian double doors are set into the larger civic opening.
 // The compass pavement and the true lift share the central sightline.
 southFrieze(q);
 const open=q.sub(0,87.135);
 for(let i of [-1,0,1]){
    const a=open.sub(i*3,0);
    throughDoor(a,1.812);
    for(let s of [-1,1]){
       const x=s*1.233;
       a.box(x,.198,-.013,.482,.397,.179,green,49);
       a.pane(x,.374,-.029,.47,2.086);
       a.trim(x,1.125,.032,.481,.058,.091,brass,bronze);
       a.stop(x,0,.496,.193,'门边玻璃');
    }
    a.box(0,2.468,.013,3.046,.167,.273,green,49);
    a.trim(0,2.543,.14,3.052,.046,.082,brass,bronze);
    glazedFan(a.sub(0,0,0,2.54),2.966,2.112,1.436);
    a.trim(-1.478,2.355,0,.113,4.71,.281,brass,bronze);
    a.trim(1.478,2.355,0,.113,4.71,.281,brass,bronze)
 }
 open.box(0,5.224,.051,9.416,1.163,.487,green,49);
 open.trim(0,5.224,.283,8.951,.964,.086,brushed,bronze);
 open.trim(0,5.224,.342,8.878,.899,.081,0x3e3834,49);
 open.type(0,5.033,.403,'SOUTH  HALL',.35,5.56,{space:58,lit:true,color:0xffe0ae});
 for(let s of [-1,1]){
    open.trim(3.28*s,5.203,.406,1.452,.028,.038,brass,bronze);
    open.trim(3.28*s,5.306,.406,1.016,.024,.037,brass,bronze);
    const a=open.sub(4.947*s,.036);
    stonePost(a,7.053,true);lantern(a.sub(0,.444),2.176)
 }
 glazedFan(open.sub(0,-.037,0,5.787),9.049,1.201,.44);
 // The 18 m high marker is only over the central entry. The lateral
 // cornices end lower, allowing the building behind to remain visible.
 open.box(0,7.326,-.033,11.398,.701,1.165,limestone,slate);
 open.box(0,7.027,.421,11.619,.148,.623,brushed,bronze);
 for(let i=-4;i<=4;i++){
    const a=open.sub(i*1.846,-.432,0,7.624);
    glazedFan(a,1.875,3.775,2.071);
    a.box(.894,1.955,.097,.17,4.191,.367,brushed,49)
 }
 for(let j of [-1,1]){
    const a=open.sub(7.123*j,0);
    a.box(0,6.432,-.136,3.444,2.211,.811,limestone,lime);
    a.box(j*1.492,8.71,-.154,.772,6.93,1.149,pearl,lime);
    for(let m=-4;m<=4;m++)a.trim(m*.319,6.522,.313,.084,1.86,.14,brushed,bronze);
    const w=open.sub(10.531*j,0);
    w.box(0,9.019,-.228,3.314,6.384,.757,limestone,lime);
    for(let m=-2;m<=2;m++)w.trim(m*.494,9.093,.209,.163,5.386,.203,brushed,49);
    const pier=open.sub(j*7.97,3.917);
    stonePost(pier,11.668,true);
    pier.trim(0,7.244,0,1.243,.19,1.201,brass,bronze);
    pier.light(0,7.365,.854,1.023,3.657,0xffce83,day)
 }
 open.box(0,11.971,1.623,18.1,.883,6.486,0x7c613d,49);
 open.box(0,12.464,1.634,18.423,.143,6.574,pearl,slate);
 open.box(0,11.502,1.657,18.147,.162,6.325,chestnut,wood);
 for(const h of [11.61,12.29])open.trim(0,h,4.879,18.054,.046,.134,brass,bronze);
 for(let i=-21;i<=21;i++){
    const x=i*.416;
    open.trim(x,11.363,1.714,.163,.13,6.175,brushed,wood);
    if(i%4===0)open.bulb(x,11.264,2.113,.102,.071,2.04,day,0xffd591,open.detail,.746)
 }
 // A human-height inner weather roof between the clerestory and doors.
 open.box(0,6.09,1.349,10.786,.223,3.394,0x816642,49);
 open.box(0,6.227,1.355,10.984,.077,3.481,brushed,bronze);
 open.trim(0,5.938,3.01,10.842,.095,.161,brass,bronze);
 for(let j=-16;j<=16;j++){
    open.trim(j*.311,5.952,1.618,.12,.137,2.621,chestnut,wood);
    if(j%4===0)open.bulb(j*.311,5.853,2.086,.129,.047,.131,day)
 }
 for(let x of [-3.181,0,3.181])open.light(x,4.457,1.839,2.351,5.111,0xffda9d,day,true)
}

export function colonnade(q){
 for(let side of [-1,1]){
    const f=q.sub(side*18.074,87.125);
    const {box,trim:B}=f;
    box(0,5.721,-1.742,18.616,.643,11.589,limestone,lime);
    box(0,5.47,-1.718,18.877,.144,11.847,chestnut,wood);
    box(0,5.798,4.147,18.691,.571,.333,green,49);
    B(0,6.083,4.167,18.87,.094,.572,brass,bronze);
    B(0,5.508,4.272,18.861,.061,.155,pearl,slate);
    for(let j=0;j<4;j++){
       const x=(j-1.5)*6;
       const a=f.sub(x,3.247);
       stonePost(a,5.402);
       if(j===1||j===2)lantern(a.sub(0,.269),2.633);
       if(j===3)continue;
       for(let k=0;k<14;k++)B(x+.236+k*.427,5.335,-1.51,.172,.124,11.213,0x98653d,wood);
       for(let z of [-4.421,1.026]){
          B(x+3.01,5.284,z,1.079,.112,1.062,brushed,bronze);
          f.bulb(x+3.01,5.211,z,.936,.036,.903,day,0xffdda5,f.detail,.364);
          f.light(x+3.01,5.093,z,2.352,5.667,0xffc987,day,true)
       }
    }
    const inner=q.sub(8.742*side,87.093);
    const w=6.375;
    inner.box(0,.351,0,w,.708,.42,limestone,slate);
    inner.box(0,5.149,0,w,.581,.413,brushed,49);
    glazedFan(inner.sub(0,0,0,.674),w,4.295,2.548);
    for(let k of [-1,0,1])inner.trim(k*2.086,2.736,.05,.154,4.292,.313,brushed,49);
    inner.stop(0,0,w,.413,'金塔南窗');
    // A glazed waiting wing with a covered passage on its inner edge.
    const outer=q.sub(19.589*side,79.731);
    outer.box(0,2.705,-.117,15.337,5.413,.417,0x867565,45);
    outer.box(0,.293,.123,15.536,.647,.695,limestone,lime);
    for(let i=-3;i<=3;i++)outer.trim(i*2.142,2.814,.126,.112,5.206,.384,brushed,49);
    outer.stop(0,0,15.296,.543,'前庭侧翼');
    for(let r of [-1,1]){
       const rear=q.sub(19.616*side,76.931+r*2.643,r===-1?0:PI);
       rear.box(0,2.633,-.128,15.036,5.413,.393,limestone,lime);
       for(let i=-2;i<=2;i++){
          const u=i*2.776;
          rear.trim(u,2.346,.088,2.418,3.411,.07,0x887253,49);
          rear.trim(u,2.346,.174,2.246,3.237,.132,green,49);
          for(let k=-3;k<=3;k++)rear.trim(u+k*.267,2.311,.261,.091,2.963,.073,brass,bronze)
       }
    }
    const cap=q.sub(19.493*side,73.574);
    // The covered, paved route to the east lies between the hall return
    // and the postroom. Leave the west side for the coat check.
    cap.box(0,5.613,-1.438,15.147,.586,15.754,0x886e51,slate);
    cap.box(0,5.299,-1.447,15.131,.104,15.743,chestnut,wood);
    cap.box(0,2.539,-9.62,15.171,5.313,.436,green,49);
    cap.stop(0,-9.62,15.118,.479,'设备间');
    for(let x of [-5.879,-2.809,0,2.809,5.879]){
       cap.bulb(x,5.226,-.991,.15,.061,3.734,day,0xffdb9b,cap.detail,.449);
       if(x===0||Math.abs(x)>4)cap.light(x,4.17,-.426,5.649,5.932,0xffcc95,day,true)
    }
    cap.stop(0,.521,15.146,.44,'廊内隔墙');
    const end=q.sub(side*27.118,76.987,side*PI/2);
    end.box(0,2.724,0,5.468,5.469,.28,green,49);
    end.box(0,.56,.176,5.498,1.109,.313,limestone,lime);
    end.box(0,5.135,.214,5.471,.317,.497,limestone,lime);
    for(let j=-2;j<=2;j++){
       end.trim(j*1.077,3.011,.144,1.043,3.832,.127,0x473d37,49);
       for(let k=-2;k<=2;k++)end.trim(j*1.077+k*.186,3.051,.286,.057,3.879,.124,brushed,bronze)
    }
    end.stop(0,.05,5.822,.501,'廊端格栅');
    if(side<0){
       // Dry return at the west end, with three recessed service doors.
       for(const x of [-5,0,5]){
          const a=cap.sub(x,-9.275);
          a.trim(0,1.429,0,3.131,2.858,.198,brushed,bronze);
          for(let sign of [-1,1]){
             a.trim(sign*.709,1.309,.116,1.398,2.623,.15,iron,49);
             a.trim(sign*.126,1.273,.229,.04,.652,.072,brass,bronze)
          }
          a.type(0,2.121,.224,'STAFF',.155,.998,{color:pearl,metal:true});
          a.bulb(0,2.87,.157,2.122,.041,.237,day,0xffd18a)
       }
    }
 }
}

export function roomShell(q){
 const {box,trim:B,light,bulb,stop}=q;
 // An 18 m deep lobby. The ceiling stops at the lift wall, well in
 // front of the vertical cabin. A narrower lobby would lose the view.
 box(0,-.079,77.917,54.406,.157,29.726,0xbfae97,slate);
 box(0,12.169,78.151,24.489,.451,18.245,0x8c755c,slate);
 for(let j=-2;j<=2;j++){
    for(let k=0;k<4;k++){
       const u=j*4.624,z=71.622+4.321*k;
       B(u,11.891,z,4.493,.149,4.091,oak,wood);
       B(u,11.792,z,4.164,.107,3.881,ink,49);
       B(u,11.707,z,4.031,.096,3.768,pearl,slate);
       for(let s of [-1,1])bulb(u+1.854*s,11.61,z,.057,.042,3.574,day,0xffedc8,q.detail,.628)
    }
    box(uAt(j),11.537,78.31,.229,.771,18.021,chestnut,wood);
    B(uAt(j),11.121,78.31,.298,.083,18.021,brass,bronze)
 }
 function uAt(i){return (i+.5)*4.624}
 box(-11.56,11.537,78.31,.229,.771,18.021,chestnut,wood);
 for(let s of [-1,1]){
    const wall=q.sub(s*12,78.218,-s*PI/2);
    // Door centre on the east face aligns with the long sheltered lane.
    const station=(72.196-78.218)*s;
    const split=s===1?[[-9.089,station-1.631],[station+1.631,9.097]]:[[-9.086,9.049]];
    for(const [x0,x1] of split){
       const x=(x0+x1)*.5,w=x1-x0;
       wall.box(x,3.027,.001,w,6.246,.471,limestone,lime);
       wall.box(x,.749,.174,w,1.552,.391,green,49);
       wall.trim(x,1.497,.369,w,.066,.135,brass,bronze);
       wall.trim(x,.18,.371,w,.262,.151,brushed,bronze);
       wall.stop(x,.038,w,.564,'门厅石墙')
    }
    if(s===1){
       const exit=wall.sub(station,0);
       throughDoor(exit,2.807,2.411);
       for(let k of [-1,1])exit.box(k*1.553,1.333,0,.299,2.701,.511,iron,49);
       exit.box(0,4.287,.019,3.423,3.626,.578,limestone,lime);
       exit.box(0,2.946,.323,3.497,.781,.217,green,49);
       exit.type(0,2.823,.445,'EAST   /   POST',.243,2.876,{lit:true});
       exit.light(0,3.168,.706,2.348,4.056,0xffdcaf,day)
    }
    wall.box(0,6.041,-.019,18.573,.396,.978,brushed,49);
    wall.box(0,11.478,-.013,18.517,1.134,.717,limestone,lime);
    for(let j=-2;j<=2;j++){
       const x=j*3.636;
       glazedFan(wall.sub(x,0,0,6.202),3.636,4.776,3.221);
       wall.box(x+1.761,8.446,.039,.291,5.276,.512,brushed,49);
       wall.trim(x,5.772,.254,3.618,.197,.323,paper,lime)
    }
    for(let x of [-3.92,.807,5.011,8.618])wall.trim(x,3.072,.337,.233,5.899,.297,brushed,bronze);
    // Clerestory lamps are broad, not point sprites in the player's eye.
    for(let z of [72.814,78.339,83.991])light(6.701*s,6.487,z,5.996,7.115,0xffe1b2,day)
 }
 for(let z of [71.774,77.984,83.763])light(0,6.81,z,5.973,7.468,0xffdbac,day);
 // Inlaid joints and a narrow carpet either side of the public axis.
 for(let k=-5;k<=5;k++)B(k*2.226,.009,78.327,.031,.014,17.611,0x71655a,slate);
 for(let k=-4;k<=4;k++)B(0,.012,78.117+k*2.096,23.991,.011,.033,0x76634f,slate);
 for(let s of [-1,1]){
    B(1.737*s,.018,80.71,.065,.011,21.786,brass,bronze);
    B(1.856*s,.013,80.71,.144,.011,21.786,green,slate)
 }
}

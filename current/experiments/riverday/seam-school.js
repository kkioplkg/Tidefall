// A school and a terrace share a green, just past the last lift blocks.
// The upper buildings do not share a single emissive facade.
import {frame,wood,brick,gypsum,bronze,street,grass,chord,plant} from './mesh.js';
import {road} from './layout.js';
import {hedgerow} from './farm-fields.js';
import {seamY,court,close,schoolWay} from './seam-plan.js';
import {building,part,brass,ink,paper,oak,neighbour} from './streetkit.js';
import {sash,entry,openings,roof,paintBox} from './garden-house.js';
import {bench,streetLamp,pot,trough} from './belongings.js';
import {parked} from './town-bike.js';
import {apple,fence} from './seam-gardens.js';
import {linen} from './tender.js';
import {basketball} from './school-ball.js';
import {studios,schoolWalls,classroom} from './school-rooms.js';
import {session} from './parade.js';
import {visitor} from './visiting.js';
const {PI,cos,sin,floor}=Math;
const claret=0x974a39,stone=0xdec8a6,pine=0x3c5449;
const streetLine=chord([-231.56,-1747.85],close);
function shell(q,w,d,h,label,solid=true){
 const {p,F,Y}=q;
 p.blocks.push({x:F.x,z:F.z,a:F.a,w,d,label,floor:Y,height:Y+h});
 // The existing map and flight probes see the same footprint.
 p.parcels.push({x:F.x,z:F.z,a:F.a,w,d,height:Y+h,modern:false});
 if(solid)q.box(0,h*.5,0,w-.82,h,d-.82,0x7e6653,wood)
}
function shade(q,len,depth=1.476,c=pine){
 q.box(0,2.623,depth*.454,len,.123,depth,c,wood);
 for(let s of [-1,1]){
    const x=s*(len*.5-.197);
    q.trim(x,2.372,.048,.079,.538,.078,oak,wood);
    q.line([x,2.198,.072],[x,2.618,depth*.664],.037,ink,49);
 }
 q.bulb(0,2.539,.466,.414,.061,.179,[17,22.7],0xffd398);
 q.light(0,2.398,.558,2.702,3.417,0xffd08b,[17,22.7],true)
}
function apartment(q,w,d,floors,id){
 const h=floors*3.258,face=[0xcca07a,0xc8b795,0xc69580][id],sill=id===1?paper:pine;
 shell(q,w,d,h,'学校街公寓');
 for(let k=0;k<4;k++){
    const width=k%2?d:w,depth=k%2?w:d;
    const t=q.sub(0,0,k*PI/2).sub(0,depth/2);
    const n=floor(width/3.5),b=width/n;
    for(let f=0;f<floors;f++){
       const y=f*3.258;
       const a=t.sub(0,0,0,y);
       a.box(0,1.626,-.308,width,3.27,.304,face,id===2?brick:gypsum);
       a.box(0,.186,.02,width+.219,.31,.486,stone,4);
       for(let j=0;j<n;j++){
          const x=(j+.5)*b-width/2,m=j+17*f+k*11+id;
          if(!f&&j===floor(n/2)&&k%2===0){
             entry(a.sub(x,0),1.566,pine,''+(12+id*2+k/2));
             shade(a.sub(x,0),2.449);continue
          }
          a.box(x,1.639,-.042,b*.553,1.98,.256,sill,wood);
          const on=m%7===1||m%7===4||m%11===0;
          a.box(x,1.641,.084,b*.474,1.763,.041,0x375059,1);
          if(on)a.bulb(x+.051,1.646,.108,b*.432,1.731,.017,
              [17.243+(m%7)*.362,20.733+(m%4)*.773],0xffca80,q.shell,.181+.067*(m%4));
          a.trim(x,1.669,.133,.056,1.926,.062,stone,wood);
          a.trim(x,2.013,.138,b*.503,.068,.051,sill,wood);
          a.trim(x,.643,.087,b*.617,.116,.351,stone,4);
          if(f&&j%3===1&&k%2===0){
             a.box(x,.214,.591,b*.907,.212,1.436,stone,4);
             a.trim(x,1.221,1.259,b*.912,.061,.048,ink,49);
             for(let i=-7;i<=7;i++)a.trim(x+i*b*.0629,.758,1.264,.024,.895,.021,ink,49);
             for(let s of [-1,1])a.trim(x+s*b*.447,.769,.653,.049,.899,1.286,ink,49);
             if(m%3===1)a.trim(x-.421,.516,.923,b*.417,.372,.448,0x48552d,plant)
          }
       }
    }
    t.box(0,h+.126,0,width+.216,.413,.646,0x756e62,4)
 }
 q.box(0,h-.123,0,w,.281,d,0x62594b,4);
 if(id===2)roof(q,w,d,h,.788,0x665552,face);
 else{
    q.box(0,h+.649,0,w*.224,1.295,d*.307,0x968779,4);
    for(let i=0;i<6;i++){
       q.trim(.191*w,h+.157,(i-2.5)*1.129,3.186,.157,.978,0x324652,49)
    }
 }
 q.box(0,-.003,0,w+5.079,.021,d+5.08,0x928a7b,street)
}
function terrace(q,num,tint){
 const w=6.793,d=9.671,h=3.124;
 const [wall,tile,rim,door,boot]=paintBox[tint];
 shell(q,w,d,h*3,'学校街联排');
 for(let k of [0,1,2,3]){
    const f=q.sub(0,0,k*PI/2).sub(0,k%2?w*.5:d*.5);
    if(k%2){
       f.box(0,h*1.5,-.174,d,h*3,.344,boot,brick);continue
    }
    for(let j=0;j<3;j++){
       const s=num+11*j+3*k,items=[];
       for(let side of [-1,1]){
          const x=side*1.516;
          if(!j&&side===(num%2?1:-1)){
             items.push([x,1.222,0,2.319,b=>{
                entry(b,1.222,door,String(num));shade(b,1.93,1.117,door)
             }]);
             continue
          }
          const pane=j?1.488:2.253;
          items.push([x,pane,.754,2.539,b=>sash(b,pane,1.785,rim,
             (s+side)%5===1?null:[16.67+(s%4)*.919,20.867+(s%3)*.887],s+side)])
       }
       const row=f.sub(0,0,0,j*h);
       openings(row,w,h,items,j?wall:boot,j&&num%3?gypsum:brick);
       row.trim(0,h-.065,.032,w,.189,.212,stone,4)
    }
    for(let side of [-1,1])f.trim(side*(w/2-.083),4.61,.061,.091,9.3,.138,door,49);
 }
 const front=q.sub(0,d*.5);
 roof(q,w-.084,d,h*3,1.875,tile,wall,brick,.123,paper);
 q.box(-3.121,10.792,0,.532,2.06,1.051,boot,brick);
 q.box(-3.121,11.832,0,.594,.113,1.107,stone,4);
 for(let j of [-1,1])q.post(-3.121,11.87,.238*j,.54,.151,0x9d543a,brick,9,.118);
 const s=num%2?1:-1;
 front.box(0,-.003,1.942,w,.031,3.88,0x768049,grass);
 front.trim(s*1.52,.018,2.293,1.516,.061,4.79,0xb8a78e,4);
 fence(front.sub(-s*1.141,3.799),4.387,.669,rim);
 trough(front.sub(-s*1.313,.698),1.932,0x905842);
 front.trim(s*2.92,.452,3.777,.878,.811,.264,boot,brick);
 front.stop(s*2.92,3.777,.878,.24,'矮墙');
 if(num%2)pot(front,-.636,.029,3.313,.241,claret)
}
function school(q){
 shell(q,43.6,14.3,7.468,'河湾学校',false);
 schoolWalls(q);
 q.box(0,7.441,0,44.56,.37,15.78,0xe3cba9,4);
 q.box(0,7.754,0,42.96,.36,13.88,0x565649,4);
 for(let s of [-1,1]){
    const a=q.sub(0,0,s<0?PI:0).sub(0,7.188);
    for(let j=-5;j<=5;j++)for(let f=0;f<2;f++){
       const b=a.sub(j*3.934,0,0,f*3.59);
       if(!j&&!f){
          b.trim(0,1.294,0,3.226,2.634,.216,pine);
          for(let k of [-1,1]){
             b.trim(k*.71,1.711,.112,1.132,1.298,.033,0x66817c,1);
             b.post(k*.183,.811,.161,.44,.029,brass,bronze)
          }
          shade(b,4.916,2.251);
          b.trim(0,3.176,.047,5.196,.956,.189,pine);
          b.trim(0,2.864,2.118,4.931,.581,.134,pine,wood);
          for(let y of [2.602,3.124])b.trim(0,y,2.198,4.944,.031,.06,brass,bronze);
          b.type(0,2.672,2.199,'ELM SCHOOL',.379,4.266,{color:paper,metal:true});
          continue
       }
       if(s>0&&!f&&studios.includes(j))classroom(b,j);
       else{
          b.box(0,1.787,.027,3.47,2.579,.232,stone,4);
          b.box(0,1.787,.143,3.193,2.326,.077,0x456062,1);
          if(j< -2||j===3)b.bulb(0,1.703,.184,3.129,2.054,.04,[6.8,18.197],0xffd9a1,q.shell,.162);
          const down=.213+.306*(1+sin(43*j+3*s+f));
          b.trim(0,2.922-down/2,.212,3.199,down,.036,(j+f)%3===0?0xbfa78b:0xcdc0a0,wood);
          b.trim(0,2.91-down,.242,3.222,.027,.049,pine,wood)
       }
       for(let i=-2;i<=2;i++)b.trim(i*.808,1.713,.212,.064,2.352,.171,pine,wood);
       b.trim(0,2.187,.195,3.426,.067,.162,pine,wood);
       b.trim(0,3.133,.331,3.764,.123,.938,linen,wood);
       b.trim(1.919,1.818,.231,.16,3.678,.646,0xb9956c,wood)
    }
    a.box(0,3.674,.107,43.89,.164,.712,stone,4)
 }
 for(let j of [-1,1])q.box(j*14,7.907,0,10.167,.187,4.7,0x2f464e,49);
 const board=q.sub(4.282,9.178,-.21);
 board.stop(0,0,1.411,.564,'学校黑板');
 board.trim(0,1.121,0,1.426,.993,.091,oak,wood);
 board.trim(0,1.134,.049,1.351,.914,.036,pine,wood);
 board.type(0,1.29,.076,'JAM  CLUB',.168,1.218,{font:'brush',color:linen});
 board.type(0,.933,.076,'08    /    15.30',.147,1.137,{font:'brush',color:0xffdb87});
 for(let k of [-1,1])board.trim(k*.597,.614,0,.071,1.223,.079,oak,wood);
 board.story(0,.471,'读一读放学后的约定',(k,say)=>say(k.northJar===3?'黑板上又添了一行小字。谢谢把面包带回来的那位邻居。':'周三下午三点半，到花园路 8 号学做果酱。别忘了带罐子。要是想一起吃面包，晚一点来也可以。',6230),1.627)
}

function schoolyard(q){
 basketball(q);
 // A slatted backstop catches the ball. Keep the long sides open to the
 // lane so the green can also be used as a cut-through on the way home.
 for(let s of [-1,1]){
    const f=q.sub(0,16.4*s);
    f.stop(0,0,17.511,.139,'球场围网');
    for(let i=-4;i<=4;i++)f.post(2.187*i,0,0,3.428,.058,pine,49);
    // The old 12 mm wires dropped below one pixel at the foul line.
    // Tension the two backstops only, keeping both side paths open.
    for(let h of [.178,1.725,3.352])f.trim(0,h,0,17.518,.058,.07,pine,49);
    for(let j=0;j<15;j++)f.trim(0,.301+.209*j,0,17.496,.032,.027,pine,49);
    for(let j=-39;j<=39;j++)f.trim(.221*j,1.754,-.019*s,.029,3.171,.032,pine,49);
    for(let end of [-1,1])f.line([end*8.748,.184,0],[end*6.561,3.354,0],.035,pine,49)
    for(let i of [-1,1])streetLamp(f.sub(i*9.72,0),4.132)
 }
 for(let i=-1;i<=1;i++){
    const a=q.sub(-10.533,i*5.362,PI/2);
    bench(a,{length:2.424,sit:i?'坐在球场边':'',c:pine});
    if(!i)for(let s of [-1,1]){
       const present=c=>c.rain<.036&&c.m>=921&&c.m<=1121;
       session(q.p,visitor(q.p,s===1?9:1),a.sub(.491*s,0,-.148*s).F,
          {y:q.Y+.009,light:.153,present,cut:52,offset:3.441+1.881*s})
    }
 }
 const hop=q.sub(15.116,1.8,.077);
 hop.box(0,.018,0,7.361,.044,25.192,0xb9a88e,street);
 for(let i=0;i<9;i++){
    const x=i%3===2?0:i%3===1?.364:-.364,z=3.578-.688*i;
    for(let s of [-1,1]){
       hop.trim(x,.049,z+s*.322,.666,.011,.031,lineTone(i),4);
       hop.trim(x+s*.331,.049,z,.031,.011,.676,lineTone(i),4);
    }
    const g=hop.detail;
    g.rail(Array.from({length:i+3},(_,j)=>hop.F.at(x+.123*sin(2*PI*j/(i+3)),z+.114*cos(2*PI*j/(i+3)))),hop.Y+.049,.007,.02,0xf5dda7,4)
 }
 function lineTone(i){return [0xefe2b0,0x82462f,0x486966][i%3]}
 neighbour(hop,-1.236,-.214,1.359,'child',{hours:[16.5,17.97],range:18,offset:3.118});
 neighbour(hop,1.621,.786,-1.92,'neighbour',{hours:[15.36,17.97],range:21,offset:1.265});
 parked(hop.sub(-2.839,6.957,1.492),0x438776)
}
// Most children come from the bend. Small things start before the first
// front door: a line of limes, the bike roof, then a shorter step across.
function approach(p){
 const f=chord(schoolWay[3],schoolWay[4]);
 const set=building(p,frame(f.x,f.z,f.a),'elm-school-arrival','old',road+.072);
 const q=part(set);
 for(let s of [-1,1]){
    const a=q.sub(48.276,s*5.328);
    a.box(0,-.032,0,87.54,.093,3.292,0xb4a38c,street);
    a.box(0,-.016,-s*1.625,87.526,.083,.157,stone,4);
    a.box(0,-.013,s*1.552,87.526,.044,.142,stone,4);
    for(let i=0;i<7;i++){
       const k=12.81+i*11.989+s*.987;
       const [x,z]=q.F.at(k,s*(7.914+.233*cos(i)));
       p.elm.add(x,z,.619+.113*sin(47*i),s===1?1:0,road,1.026,.867);
       if(i%2===(s>0?1:0))streetLamp(q.sub(k+3.39,3.951*s),3.564)
    }
    // No barrier cuts the two north-south pavements.
    for(let i of [21.516,44.082,69.668]){
       const b=q.sub(i,s*8.113,s>0?PI:0);
       hedgerow(b.sub(-3.171,.081),2.691,.713,i*139|0);
       bench(b,{length:2.153,c:pine,sit:'在学校街的树下歇一会儿'});
       trough(b.sub(1.995,.047),1.356,0xb76f45)
    }
 }
 for(let x of [35.611,81.227]){
    for(let i=-4;i<=4;i++)q.trim(x,.025,.664*i,3.371,.012,.343,0xdfcfac,4)
 }
 const at=q.sub(56.839,12.258,PI);
 at.box(0,-.022,0,17.792,.094,5.703,0x9e8d7c,street);
 roof(at,14.212,4.237,2.839,.724,0x465b54,null,wood,.348,paper);
 for(let k of [-1,1]){
    for(let j of [-1,0,1]){
       const b=at.sub(j*6.845,k*1.949);
       b.post(0,0,0,2.767,.111,pine,wood,8);
       b.stop(0,0,.226,.226,'车棚立柱');
       for(let i of [-1,1])b.line([0,2.111,0],[.657*i,2.694,0],.051,oak,wood)
    }
    const f=at.sub(3.454*k,0);
    f.box(0,2.693,0,6.835,.161,4.173,pine,wood);
    f.bulb(0,2.601,.364,1.447,.047,.139,[17,21],0xffe2a5);
    f.light(0,2.544,.395,2.942,3.684,0xffd384,[17,21],true)
 }
 at.box(0,2.456,1.937,5.221,.534,.163,pine,wood);
 at.type(0,2.337,2.047,'ELM  /  BIKES',.224,4.147,{color:paper});
 at.box(0,1.082,-1.932,13.811,2.182,.167,0x976140,wood);
 at.stop(0,-1.932,13.811,.164,'车棚背板');
 for(let j=-6;j<=6;j++){
    const x=.993*j;
    const f=at.sub(x,-.277,PI/2+.038*sin(j*7),.03);
    f.post(.735,0,0,.725,.021,pine,49);
    f.post(-.364,0,0,.725,.021,pine,49);
    f.line([-.364,.719,0],[.731,.719,0],.031,pine,49);
    f.stop(.215,0,1.142,.084,'停车架');
    if([-5,-4,-1,2,4].includes(j))
       parked(f.sub(-.219,.262,.118*cos(7*j)),[0x9a4931,0x26636c,0xda9b23][(j+6)%3],j===-1)
 }
 for(let x of [57,76]){
    const [u,v]=q.F.at(x,-13.08);
    p.elm.add(u,v,.562,0,road,1.06,.971)
 }
 set.finish(643)
}
export function schoolStreet(p){
 approach(p);
 const set=building(p,frame(0,0),'school','old',seamY);
 const garden=part(set,-295.7,-1694.28,.196);
 garden.box(0,-.027,0,75,.069,66,0x7a9149,grass);
 apartment(garden.sub(-10.38,20.808),31.838,14.627,6,0);
 apartment(garden.sub(26.877,4.127,PI/2),36.143,14.713,5,1);
 apartment(garden.sub(-4.923,-21.839,PI),45.127,12.402,3,2);
 for(let i=-2;i<=2;i++){
    const [x,z]=garden.F.at(-10+10*i,1.1+4.236*cos(i*4));
    p.elm.add(x,z,.734+.088*sin(i),0)
 }
 const at=(s,v)=>part(set,...streetLine.at(s,v),streetLine.a);
 at(45.152,-6.289).box(0,-.016,0,93.258,.079,4.884,0xb9a893,street);
 at(46.452,-13.031).box(0,-.021,0,90.851,.039,14.359,0x68833a,grass);
 for(let j=0;j<9;j++){
    const s=11.979+j*6.835+(j>=5?9.654:0);
    terrace(at(s,-16.112),23+j,[0,4,4,4,0,1,2,3,1][j]);
    if(j%2===0){
       const a=at(s,-4.917);
       p.elm.add(a.F.x,a.F.z,.486+.017*j,0,seamY,1.021,.793)
    }
    if(j%3===1)streetLamp(at(s,-4.407),3.56)
 }
 const pass=at(47.43,-26.05);
 pass.box(0,.023,0,5.164,.028,41.897,0xa69c85,4);
 pass.trim(0,.051,0,4.644,.038,41.416,0xb4a084,street);
 const entrance=part(set,-294.729,-1755.353,PI+.026);
 school(entrance);
 entrance.box(-.671,.006,9.463,45.72,.048,4.513,0xb39878,4);
 entrance.box(-.714,.003,-9.388,45.92,.042,4.437,0xb6a386,4);
 for(let j of [-2,-1,1,2]){
    const b=entrance.sub(8.249*j,10.713);
    bench(b,{length:2.471,sit:'在学校门口歇一歇',c:pine});
    trough(b.sub(-2.113,.105),1.419,pine)
 }
 for(let i=0;i<4;i++){
    const spot=at(17.88+i*6.838,16.189);
    terrace(spot.sub(0,0,PI),48+i,[5,3,1,4][i]);
 }
 at(45.371,5.822).box(0,.002,0,90.311,.038,4.556,0xb3a58f,street);
 const park=part(set,-195.437,-1817.426,.148);
 park.box(0,-.012,0,31.387,.036,33.614,0x768e59,grass);
 for(let j of [-1,1]){
    park.box(.616,.018,j*10.336,28.68,.038,2.313,0xbeab82,62);
    park.box(10.28*j,.019,-2.174,2.351,.041,41.047,0xbeab82,62);
    for(let k of [-1,1]){
       const f=park.sub(j*6.812,k*5.691);
       p.elm.add(f.F.x,f.F.z,.771+.067*k,j===1?2:0);
       bench(park.sub(j*4.211,k*8.38,k<0?PI:0),{sit:'坐在小公园的树下',c:0x915538})
    }
    streetLamp(park.sub(j*12.16,-12.263),3.53)
 }
 for(let i=0;i<7;i++){
    const a=at(8.773+i*12.573,4.421);
    p.elm.add(a.F.x,a.F.z,.477+.094*cos(i),0,seamY,1.062,.761)
 }
 schoolyard(part(set,...court,.037));
 for(let j=0;j<9;j++){
    const [x,z]=[-321.641-.969*sin(j*1.87),-1746.31-9.918*j];
    p.elm.add(x,z,.717+.126*sin(j),j%3===0?2:0)
 }
 for(let i=-2;i<=2;i++)apple(part(set,-293.183+i*6.437,-1813.7+cos(i*.759)),212+i);
 const path=part(set,-317.692,-1780.849);
 path.box(0,-.011,0,4.478,.062,102.36,0xbdaf98,4);
 path.box(30.367,.009,42.076,63.142,.036,3.453,0x948870,street);
 path.box(51.182,.012,-52.221,103.349,.047,4.709,0xa29276,4);
 path.box(60.239,.005,-4.618,4.049,.03,93.861,0xb3a183,4);
 set.finish(1180)
}

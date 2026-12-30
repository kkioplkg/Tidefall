// A low pedestrian route from the mailroom to the east street. The tall
// administrative windows are still part of civic-base. Below them the
// elevations are cut around doors and display cases, not applied as decals.
import {wood,bronze,lime,slate,gypsum,cloth} from './mesh.js';
import {building,part,passer,neighbour,brass,ink,oak,paper} from './streetkit.js';
import {blade,doorway} from './frontage.js';
import {bench,trough,bicycle,fitting,treeGrate,streetLamp} from './belongings.js';
import {origin,stonePost,throughDoor,copperHall} from './civic-base.js';
import {bayWidth as W,face,eastBays,endShops,lining,eastHours} from './east-plan.js';
import {eastReturn} from './east-return.js';
import {tenancy} from './east-life.js';
import {waitAlong} from './east-visitors.js';
const {PI,sin,cos,hypot,atan2}=Math;
const stone=0xc5b195,teak=0x845b3a,verde=0x304945,coal=0x323234,day=[0,24];
function beam(q,w,post=true,doorLight=false,link=false){
 const {box,trim:B,light,bulb}=q;
 const extra=link?0:.14;
 box(0,-.047,2.511,w+.006,.092,5.229,0xaa9888,slate);
 for(let x of [-1,1])B(x*(w/2-.068),.002,2.511,.039,.014,5.165,0x59483c,bronze);
 for(let z of [.774,4.111,4.196])B(0,.005,z,w,.014,.043,z===4.196?brass:0x816952,bronze);
 // The stone parapet has a copper drip mould and a slatted oak soffit.
 box(0,5.692,2.473,w+extra,.555,5.468,stone,lime);
 box(0,5.366,2.435,w+.024,.119,5.296,teak,wood);
 box(0,5.712,5.095,w+.023,.508,.299,verde,49);
 B(0,5.977,5.09,w+.043,.116,.421,brass,bronze);
 B(0,5.496,5.23,w+.037,.068,.155,paper,slate);
 B(0,5.14,4.69,w+.017,.421,.406,coal,49);
 for(let j=0;j<14;j++)B((j-6.5)*w/14,5.269,2.451,.094,.087,4.862,0xa07953,wood);
 for(let s of [-1,1]){
    B(s*(w/2-.103),5.123,2.478,.224,.407,4.879,teak,wood);
    B(s*(w/2-.103),4.933,2.479,.237,.052,4.882,brass,bronze)
 }
 if(post){
    const a=q.sub(-w/2,4.664);
    stonePost(a,5.4);
    for(const s of [-1,1])a.line([0,3.82,0],[1.116*s,4.987,0],.082,brass,bronze,5,.098)
 }
 // Spaced, shielded sources keep the way home open when shops go dark.
 const ends=doorLight?day:eastHours;
 B(0,5.203,2.833,.413,.107,1.863,coal,49);
 bulb(0,5.141,2.833,.284,.026,1.732,ends,0xffdfab,q.detail,doorLight?.614:.418);
 light(0,5.061,2.786,doorLight?4.618:2.474,5.793,0xffd792,ends,true)
}
function windowSide(q,x,w,paint,canPass=false){
 if(w<.02)return;
 const a=q.sub(x,0);
 const {box,trim:B}=a;
 box(0,.279,0,w,.561,.295,stone,lime);
 box(0,.613,.049,w,.11,.368,brass,bronze);
 box(0,3.011,0,w,.169,.279,paint,49);
 const n=Math.max(1,Math.ceil(w/1.532));
 for(let j=0;j<n;j++){
    const u=-w/2+(j+.5)*w/n;
    a.pane(u,.65,-.037,w/n-.051,2.302);
    B(u,2.493,.057,w/n,.061,.091,brass,bronze);
    B(u-w/n*.5,1.821,.032,.067,2.336,.129,paint,49)
 }
 B(w*.5,1.817,.031,.067,2.339,.129,paint,49);
 if(canPass)a.stop(0,0,w,.301,'橱窗')
}
function bay(q,bay,w=W){
 const {open,name,hours,paint,use}=bay;
 const {box,trim:B,type,stop,light,bulb}=q;
 const half=w/2;
 const reach=open?lining:2.777;
 const dw=open?1.837:1.223;
 // A clockwise walk always encounters the door to the left first.
 const x=-half+dw/2+.635;
 box(0,2.614,-reach,w,5.427,.138,use==='clinic'?0xb4c8c2:0xc4b89d,gypsum);
 box(0,.61,-reach+.066,w,1.234,.084,paint,49);
 B(0,1.261,-reach+.136,w,.074,.166,brass,bronze);
 box(0,3.223,-reach*.5,w,.204,reach,0xddceaf,gypsum);
 box(0,-.042,-reach*.5,w,.091,reach,0x785544,wood);
 for(let side of [-1,1]){
    const edge=half*side;
    box(edge,2.614,-reach*.5,.147,5.405,reach,0xb8a78d,gypsum);
    box(edge,2.598,0,.566,5.32,.693,stone,lime);
    for(let h of [.348,2.862,4.991])B(edge,h,.051,.609,.136,.733,brass,bronze);
    B(edge,1.642,.382,.179,2.34,.051,paint,49);
    if(open)stop(edge,-reach*.5,.19,reach,'铺间墙')
 }
 if(open)stop(0,-reach,w,.207,'东廊墙面');
 const entry=q.sub(x,.015);
 if(open)throughDoor(entry,dw,2.423);
 else doorway(entry,{w:dw,h:2.339,c:paint,light:false});
 const cap=open?2.499:2.41;
 box(x,(3.094+cap)/2,0,dw+.2,3.094-cap,.186,paint,49);
 type(x,cap+.166,.107,name==='VALE'?'FLOWERS':name==='Opal'?'COFFEE':open?'EAST':'MERIDIAN',.109,dw-.131,{metal:true,color:paper});
 const left=x+dw/2+.079;
 box(-half+.387,1.577,.0,.384,3.086,.269,paint,49);
 windowSide(q,(left+half-.224)/2,half-.224-left,paint,open);
 // Shop lettering has an unlit enamel back and narrow external hood.
 box(0,3.595,0,w-.437,1.047,.29,paint,49);
 for(let h of [3.154,3.995])B(0,h,.133,w-.472,.054,.113,brass,bronze);
 const wide=name.length>11?4.163:Math.min(w-.98,.522*name.length+.23);
 type(0,3.362,.168,name,name.length>11?.318:.404,wide,
    {font:name==='Opal'?'brush':use==='press'||use==='music'?'arcade':'narrow',color:0xf6dbaf,lit:true,hours});
 box(0,4.699,-.117,w-.279,1.258,.316,coal,49);
 for(let j=-5;j<=5;j++){
    B(j*(w-.69)/11,4.612,.091,(w-.886)/11,.833,.085,j%4?teak:paint,wood);
    B((j+.5)*(w-.69)/11,4.622,.151,.036,.91,.049,brass,bronze)
 }
 bulb(.542,3.061,-1.291,2.471,.047,.164,hours,0xffddaa,q.detail,.863);
 light(.607,2.931,-1.086,4.379,4.187,use==='clinic'?0xe3f3fd:0xffd793,hours,true);
 if(open)light(-1.809,2.671,-1.636,2.636,3.246,0xffcc8f,hours,true);
 tenancy(q,bay)
}

// Beyond the opaque back of the east suites, the podium completely
// hides the arcade from some points. Project each batch's AABB onto
// a rectangle INSIDE the solid plinth. If even one of the eight corners
// peeks around a chamfer or over the roof, render the whole batch.
function streetBehind(p,start){
 const plane=origin.x+68;
 const fixed=p.lod.slice(start).filter(({o,b})=>b.min.x>plane&&o.parent===p.scene);
 function screened(c,b){
    for(let edge of [b.min,b.max]){
       const t=(plane-c.x)/(edge.x-c.x);
       const v=c.z-origin.z;
       if(v+(b.min.z-c.z)*t< -56.9||v+(b.max.z-c.z)*t>56.9)return false;
       if(c.y+(b.min.y-c.y)*t<2.995||c.y+(b.max.y-c.y)*t>38.1)return false
    }
    return true
 }
 p.ticks.push(()=>{
    const c=p.camera.position;
    if(c.x>=plane)return;
    // pool.tick has already restored distance visibility for this frame.
    for(const {o,b} of fixed)if(o.visible&&screened(c,b))o.visible=false
 })
}

function faceWalk(p){
 // Half the street on each batch. Small objects disappear at 54 m.
 for(let span=0;span<2;span++){
    const set=building(p,origin,'east-'+span,'city',copperHall);
    const axis=part(set,face,0,PI/2);
    for(const plan of eastBays.slice(span*8,(span+1)*8)){
       const q=axis.sub(plan.s,0);
       beam(q,W,true,plan.i%3===1);
       bay(q,plan);
       const i=plan.i;
       const motif={1:'O',3:'V',5:'08',7:'T',10:'+',13:'06',15:'N'}[i];
       if(motif)blade(q.sub(2.645,.216),motif,plan.paint,plan.hours,2.624);
       // The 2.05 m lane next to the columns stays clear of displays.
       if(i===1||i===7||i===13)fitting(q.sub(-W*.5,4.136),'papers',i===13?'MAIL':'PRESS');
       if(i===4||i===8||i===12)trough(q.sub(.533,4.732),1.364,plan.paint);
       if(i===0||i===6||i===10||i===15){
          const a=q.sub(.161,4.597,PI);
          bench(a,{sit:i===10?'在诊所外等人':'坐在东廊看街景',c:teak,occupied:waitAlong(a,i)})
       }
       if(i===6||i===13)bicycle(q.sub(.673,.748),plan.paint)
    }
    const centre=span===0?-24.866:24.866;
    // Leave the lane alongside the benches free of passing shoulders.
    passer(axis,centre-22,centre+19.523,2.283,'reader',span*29+15.472,1.08,span?[8,18.5]:eastHours,true);
    passer(axis,centre-16.48,centre+15.151,3.041,'neighbour',span*29+13.81,1.155,[8,18.5],true);
    set.finish(221)
 }
}
function corner(p,south){
 const s=south?1:-1;
 const set=building(p,origin,'east-corner','city',copperHall);
 const q=part(set,70.337,55.672*s,south?PI/4:3*PI/4);
 const w=5.962;
 for(let j=0;j<2;j++){
    const a=q.sub((j-.5)*w,0);
    const shop=endShops[(south?0:2)+j];
    // The diagonal from the mailroom enters across the two southern
    // post positions. Transfer their roof load to raking bronze stays.
    beam(a,w,!south,j===0);
    if(south){
       const t=a.sub(-w*.5,0);
       t.line([0,3.526,.114],[0,4.918,4.701],.092,brass,bronze,6,.065);
       t.line([0,5.103,.114],[0,4.931,4.715],.094,ink,49,5);
       t.line([0,4.119,2.094],[0,5.197,2.133],.066,brass,bronze,5)
    }
    bay(a,shop,w)
 }
 // Stone corner pieces and roofs fill the transition from diagonal to
 // straight. The two outside lines meet 2.1 m beyond the original corner.
 const L=11.926/Math.SQRT2;
 for(let side of [-1,1]){
    const middle=(w+L)/2,fill=L-w;
    q.box(side*middle,2.611,0,fill+.137,5.41,.449,stone,lime);
    for(let a of [-1,0,1])q.trim(side*middle+a*.424,2.884,.264,.164,4.79,.16,brass,bronze);
    const extend=side===s?1.997:0;
    const U=side*(middle+extend/2);
    q.box(U,5.69,2.446,fill+extend+.077,.574,5.517,stone,lime);
    q.box(U,5.369,2.446,fill+extend+.077,.128,5.257,teak,wood);
    q.box(U,5.723,5.098,fill+extend+.036,.48,.308,verde,49);
    q.trim(U,5.967,5.074,fill+extend+.137,.093,.41,brass,bronze)
 }
 stonePost(q.sub(w,4.664),5.4);
 const cross=part(set,face,0,PI/2);
 const E=cross.sub(s*(-8*W-1.07),0);
 E.box(0,5.719,2.584,2.217,.612,5.226,stone,lime);
 E.trim(0,5.44,2.617,2.215,.133,5.218,teak,wood);
 E.box(0,5.728,5.154,2.187,.492,.28,verde,49);
 if(!south)stonePost(cross.sub(8*W,4.664),5.4);
 // Both approaches should show the name of the public route.
 const sign=q.sub(0,4.422);
 sign.line([0,4.357,0],[0,5.243,0],.057,brass);
 sign.trim(0,3.919,0,4.136,.876,.152,verde,49);
 for(let turn of [0,PI]){
    const face=sign.sub(0,0,turn);
    for(let t of [3.517,4.32])face.trim(0,t,.07,4.144,.052,.08,brass,bronze);
    const title=turn?(south?'SOUTH  HALL':'EAST  WALK'):(south?'EAST  WALK':'NORTH  WALK');
    face.type(0,3.806,.092,title,.242,3.23,{lit:!turn,hours:day,color:turn?paper:0xffe2b4})
 }
 sign.light(0,3.337,.117,1.794,4.117,0xffcf88,day,true);
 neighbour(q,1.966,1.472,2.556,'reader',{hours:eastHours,shelter:true});
 set.finish(228)
}
function mailPassage(p){
 const set=building(p,origin,'east-passage','city',copperHall);
 const a=part(set,27.012,72.185);
 const L=(60.114-27.012)/6;
 for(let i=0;i<6;i++){
    const q=a.sub((i+.5)*L,-2.5);
    beam(q,L,i!==0,i%2===0,true);
    if(i>0)stonePost(q.sub(-L/2,.276),5.4);
    const w=L-.752;
    q.box(0,.427,.229,w,.846,.509,stone,lime);
    q.trim(0,.862,.242,w+.047,.065,.521,brass,bronze);
    q.stop(0,.229,w,.509,'连廊矮墙');
    q.pane(0,.898,.151,w,3.732);
    for(let j=-1;j<=1;j++)q.trim(j*1.148,2.719,.154,.057,3.653,.147,verde,49);
    for(let h of [1.353,4.387,4.638])q.trim(0,h,.161,w,.067,.165,brass,bronze);
    if(i===1||i===4)bench(q.sub(0,.882),{sit:'在连廊等雨停',c:oak});
    if(i===2||i===5)trough(q.sub(.023,.824),2.451,verde)
 }
 const x=59.881,z=72.018,x1=72.148,z1=59.751;
 const b=part(set,x,z,PI/4),w=hypot(x1-x,z1-z)/3;
 for(let i=0;i<3;i++)beam(b.sub(w*(i+.5),-2.492),w,i!==0,i===1,true);
 a.box(32.269,5.702,-.022,4.264,.546,5.45,stone,lime);
 a.trim(32.269,5.369,-.019,4.288,.126,5.351,teak,wood);
 const sign=a.sub(16.323,-.954,-PI/2);
 sign.box(0,3.823,0,2.969,.663,.143,verde,49);
 sign.type(0,3.721,.081,'EAST   WALK',.209,2.321,{lit:true,hours:day});
 const back=sign.sub(0,-.069,PI);
 back.type(0,3.722,.03,'148    /    SKY',.207,2.411,{lit:true,hours:day});
 for(let x of [-1.072,1.072])sign.line([x,4.121,0],[x,5.381,0],.023,brass);
 passer(a,.729,30.014,.557,'reader',.726,1.091,eastHours,true);
 set.finish(214)
}
// Offset benches and small hornbeams make the service pavement legible.
// Keep the 2 m route next to the shop doors and the crosswalk clear.
export function eastGarden(p){
 eastReturn(p);
 const set=building(p,origin,'east-trees','city',copperHall);
 const q=part(set,face,0,PI/2);
 for(const [i,[s,z]] of [[-42.6,10.8],[-29.7,10.7],[-20.429,9.93],[-7.873,9.74],[5.669,9.57],[17.06,9.101],[27.336,8.947],[39.31,8.725]].entries()){
    const a=q.sub(s,z,PI);
    const {x,z:v}=a.F;
    treeGrate(a,.907);
    p.elm.add(x,v,.59+.079*sin(i*13.38),i%3===1?0:2,copperHall,.978,.849);
    a.light(.512,.388,.338,.846,2.787,0xffca79,[17.4,23.5]);
    if(i%3===0)bench(a.sub(-2.118,0),{length:1.811,c:teak,sit:'坐到树下看东廊'});
    else trough(a.sub(.066,.964),1.697,verde);
    if(i%2===0)streetLamp(a.sub(2.501,-.018),4.138,verde);
    else{
       const m=a.sub(1.562,0);
       m.post(0,.032,0,.782,.123,ink,49,8);
       m.bulb(0,.819,0,.174,.16,.183,day,0xffda8f);
       m.post(0,.923,0,.064,.167,brass,bronze,9);
       m.stop(0,0,.263,.263,'矮灯');
       m.light(0,.894,.033,1.63,3.587,0xffba7a)
    }
 }
 passer(q,-39.767,30.54,6.288,'reader',26.653,1.127,eastHours);
 passer(q,-30.223,38.167,7.092,'neighbour',74.081,.934,[8,20]);
 set.finish(219)
}
export function eastWalk(p){
 const start=p.lod.length;
 faceWalk(p);
 streetBehind(p,start);
 for(const south of [true,false])corner(p,south);
 mailPassage(p)
}

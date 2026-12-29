import {Part,footprint,tau,PI,S,lamp,lerp,nudge,iron,ink,night,slate,alloy,silver,bronze,copper,brass,stone,teak,cream,enamel,maroon,indigo,
 orange,gold,peach,pearl,sky,mint,rose,ice,metal,timber,concrete,cloth,tile,glazing,light,grate,glass,lampGlass,leaf} from './auric-kit.js';
import {slab as Y} from './auric-plan.js';
import {bed} from './auric-street.js';
const {sin,cos,abs}=Math;
// Either flank has a precise local frame that faces the landing mat. The
// actual centre remains free for the ship, its orbit camera and the pilot.
export function apron(work,x,z,s){
 const {add,block,bulb}=work;
 const h=new Part(),g=new Part(),d=new Part();
 const world=(u,v)=>[x+s*v,z-s*u];
 function solid(u,v,w,t){
   const [X,Z]=world(u,v);block(X-t*.5,X+t*.5,Z-w*.5,Z+w*.5)
 }
 function glow(u,y,v,c,p,a,b,e){
   const [X,Z]=world(u,v);bulb(X,Y+y,Z,c,p,e,b,a)
 }
 function draw(part,name,range,glass){
   // Use the original arrays until the three layers are complete.
   for(let i=0;i<part.v.length;i+=3){
      const j=part.v,a=j[i],b=j[i+2];j[i]=x+s*b;j[i+1]+=Y;j[i+2]=z-s*a
   }
   add(part,'Flyer · '+name,range,{glass})
 }
 return {h,g,d,glow,solid,world,finish(name){
   draw(h,name,211,false);draw(d,name+' interior',82,false);draw(g,name+' windows',131,true)
 }}
}
function shelter(A){
 const {h,d,g,glow,solid}=A;
 const station=[[ -6.296,3.53,2.342],[-4.492,3.688,3.513],[-1.771,4.104,3.789],
       [1.224,4.781,4.223],[4.318,5.469,4.921],[6.342,6.381,5.124]];
 const point=(k,v,y=0)=>{
    const [x,H,z]=station[k];
    return [x,H+v*.707-.214*(x+4.527)*v+y,z-(z+3.611)*v]
 };
 const C=lamp(pearl,1.849);
 // Tapered wing, meeting a single low eave at the glazing. The two
 // narrow clerestories allow views into the concourse from the lift.
 for(let j=0;j<station.length-1;j++){
    const a=j,b=j+1;
    for(const [u,v,k]of [[0,.227,0],[.227,.446,1],[.446,.821,0],[.821,1,0]]){
       const Q=point(a,u),R=point(b,u),P=point(b,v),W=point(a,v);
       if(k)g.q(Q,R,P,W,sky,glass);
       else{
          h.q(Q,R,P,W,(j%2?0x4e6676:0x384859));
          h.q(point(a,u,-.167),point(b,u,-.167),point(b,v,-.167),point(a,v,-.167),v===1?ink:teak,v===1?metal:timber);
          const n=u===0?5:8;
          for(let i=1;i<n;i++){
             const t=i/n;
             d.trim(nudge(lerp(Q,R,t),0,-.19,0),nudge(lerp(W,P,t),0,-.19,0),.061,bronze)
          }
       }
       h.trim(Q,R,.162,k?alloy:bronze);
       h.trim(point(a,u,k?-.091:-.177),point(b,u,k?-.091:-.177),.081,k?C:bronze,k?light:metal);
    }
    h.trim(point(a,0,-.179),point(b,0,-.179),.181,ink);
    h.trim(point(a,0,-.298),point(b,0,-.298),.096,lamp(sky,2.823),light);
    h.trim(point(a,1),point(b,1),.214,iron)
 }
 for(let i=0;i<station.length;i++){
    const u=station[i][0];
    h.trim(point(i,0),point(i,1),.236,bronze);
    h.trim(point(i,0,-.185),point(i,1,-.185),.14,iron);
    h.trim(point(i,.036,-.273),point(i,.929,-.273),.054,C,light);
    if(i===0||i===station.length-1){
       h.trim(point(i,0),point(i,1),.383,iron);
       h.trim(point(i,0,.245),point(i,1,.245),.071,lamp(sky,1.653),light)
    }
    if(i===1||i===4){
       solid(u,-.024,.573,.536);
       h.box(u,1.061,0,.507,2.121,.487,alloy);
       h.box(u,.518,0,.723,1.039,.691,slate,concrete);
       h.led(u,1.089,0,.636,.087,.643,pearl,1.163);
       for(let k of [0,.432,1]){
          const a=[u,1.932,0],b=point(i,k,-.099);
          h.trim(a,b,.208,bronze);
          d.trim(nudge(a,.11,0,0),nudge(b,.11,0,0),.057,brass)
       }
       h.led(u,1.56,.256,.159,.731,.037,sky,1.52)
    }
 }
 // Rear partition, screens, and an outward-facing row of low seats.
 const W=11.783;
 h.box(0,.73,-2.933,W,1.46,.413,ink,tile);
 h.led(0,.869,-2.684,W,.081,.07,sky,1.622);
 h.box(0,1.411,-2.934,W+.126,.126,.646,brass);
 solid(0,-2.867,W,.577);
 for(let j=-4;j<=4;j++){
    const u=j*1.419,H=3.363+.043*u;
    h.box(u,H/2,-2.963,.134,H,.157,bronze);
    h.trim([u,H-.218,-2.947],[u,3.74,-3.381],.124,alloy);
    if(j===4)break;
    g.q([u,1.413,-2.941],[u+1.41,1.413,-2.941],[u+1.41,H,-2.941],[u,H,-2.941],mint,glass);
    d.box(u+.705,2.586,-2.9,1.416,.051,.086,alloy)
 }
 for(let a of S){
    const U=3.434*a,v=-1.986;
    h.box(U,.228,v,3.317,.441,.537,iron);
    h.box(U,.272,v+.291,3.013,.121,.109,brass);
    h.led(U,.151,v+.28,3.188,.035,.081,sky,.842);
    solid(U,v,3.412,.795);
    for(let j=-2;j<=2;j++){
       const u=U+j*.663;
       h.box(u,.469,v,.621,.162,.595,0x216373,cloth);
       h.box(u,.846,v-.237,.627,.738,.126,0x215260,cloth);
       h.led(u,1.115,v-.162,.437,.018,.037,pearl,.876);
       d.box(u,.672,v+.238,.094,.037,.092,brass)
    }
    for(let j of [-1,0,1])h.box(U+1.674*j,.531,v,.076,.564,.66,bronze);
    const b=a>0?5.943:-5.843;
    solid(b,.963,.66,2.773);
    h.box(b,.318,.963,.586,.636,2.729,stone,concrete);
    h.box(b,.66,.963,.603,.066,2.761,brass);
    bed(d,b,.687,.963,.474,2.555,18,126+a);
    glow(b,1.194,1.143,a>0?sky:gold,.57,2.714,2.677,4.812)
 }
 h.box(0,1.559,-2.359,2.574,3.118,.476,ink);
 h.box(0,1.818,-2.113,2.523,1.343,.048,brass);
 h.labelRect(27,0,1.817,-2.082,2.46,1.27,1.539);
 solid(0,-2.341,2.652,.562);
 for(let j=-6;j<=6;j++)d.box(j*.162,.536,-2.083,.076,.711,.118,bronze);
 // The boarding call is readable from the pavement and the air.
 const U=5.923;
 h.box(U,4.716,1.111,.219,1.787,4.632,iron);
 h.labelRect(27,U+.121,4.716,1.111,4.562,1.666,1.683,PI/2);
 h.labelRect(26,U-.121,4.716,1.111,4.562,1.666,1.513,-PI/2);
 for(let s of S)h.box(U,5.587,1.111+s*1.83,.112,1.711,.109,alloy);
 glow(1.733,3.414,1.013,pearl,1.227,6.131,5.737,6.726);
 glow(-3.44,2.953,1.327,sky,1.111,4.142,4.876,5.208);
 glow(.117,1.47,-1.19,sky,.64,5.411,3.012,3.068);
 A.finish('canopy')
}
export function lounge(work){
 const A=apron(work,-102.076,-405.516,1);
 shelter(A);
 for(const [i,u]of [2.783,-4.095].entries()){
    const [x,z]=A.world(u,-2.01);
    work.api.people.push({name:'Departure · '+i,x,y:Y+.014,z,chair:.513,yaw:PI*.5,style:3+i,apron:true})
 }
}

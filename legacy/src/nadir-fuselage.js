import {Air,night,blue,black,slate,steel,alum,lake,patina,tan,brass,cider,peach,bone,ice,gold,pearl,green} from './nadir-room.js';
import {S,tau,PI,lamp,light,metal,wood} from './nursery-base.js';
const {sin,cos}=Math;
export const jet=64,port=65,hull=66,paint=67,beacon=68,lens=69;
const china=0xb4c5ce,midnight=0x253650,umber=0x593745;
// Closed bevelled spars and fairings. Each loft segment follows its own
// end profiles so the three flight surfaces meet at hard, straight chines.
function sheet(h,pts,c,k=hull){
 for(let i=1;i<pts.length-1;i++)h.tri(pts[0],pts[i],pts[i+1],c,k)
}
function fair(h,profile,c,k=hull,ends=true){
 for(let j=1;j<profile.length;j++){
    const A=profile[j-1],B=profile[j];
    for(let i=0;i<A.length;i++){
      const n=(i+1)%A.length;
      h.q(A[i],A[n],B[n],B[i],c,k)
    }
 }
 if(ends){sheet(h,profile[0],c,k);sheet(h,profile.at(-1),c,k)}
}
function loop([z,x,y,w,h]){
 return [[-.58,-1],[.58,-1],[1,-.49],[1,.17],[.863,.682],[.486,1],[-.486,1],[-.863,.682],[-1,.17],[-1,-.49]].map(([u,v])=>[x+w*u,y+v*h,z])
}
const wing=(s,q)=>q.map(([x,y,z,d,h])=>[
 [s*x,y-.047,z-.5*d],[s*x,y+.66*h,z-.431*d],[s*x,y+h,z-.217*d],
 [s*x,y+.659*h,z+.333*d],[s*x,y,z+.5*d],[s*x,y-.532*h,z+.257*d],[s*x,y-.56*h,z-.394*d]
]);
const fin=(s,q)=>q.map(([x,y,z,w,d])=>[[s*(x+w),y,z-d],[s*(x-w),y,z-d],[s*(x-w),y,z+d],[s*(x+w),y,z+d]]);
function rib(h,A,B,w,d,c,k=hull){h.beam(A,B,w,d,c,k)}
export function vessel(){
 const m=new Air(),d=new Air();
 const contour=[
   [-9.26,0,.001,.356,.184],[-8.53,0,.125,1.245,.521],[-6.364,0,.302,2.025,1.11],
   [-4.258,0,.447,2.279,1.424],[-1.55,0,.458,2.439,1.493],[2.032,0,.399,2.437,1.493],
   [4.332,0,.336,2.161,1.341],[6.911,0,.138,1.648,.983],[8.022,0,.24,1.287,.721]];
 const fus=contour.map(loop);
 // An ivory pressure hull above a dark keel. Route stripes are set in
 // the hull itself, not painted over a box or billboard.
 for(let j=1;j<fus.length;j++)for(let i=0;i<10;i++){
    const q=(i+1)%10,A=fus[j-1],B=fus[j];
    const lower=i<2||i===9,coat=i===2||i===8,metallic=i===5&&j>4;
    const tone=lower?midnight:coat?slate:metallic?steel:china;
    m.q(A[i],A[q],B[q],B[i],tone,coat?paint:lower?metal:hull);
 }
 sheet(m,fus[0],night,metal);sheet(m,fus.at(-1),slate,metal);
 fair(m,[[-8.013,0,.734,.303,.197],[-6.151,0,1.017,1.426,.903],[-4.261,0,1.21,1.682,1.021],[-3.16,0,1.252,1.626,.701]].map(loop),midnight,lens);
 fair(m,[[-4.61,0,1.864,1.072,.431],[-2.955,0,1.838,1.641,.407],[1.736,0,1.706,1.361,.41],[6.352,0,1.104,.738,.397]].map(loop),china,hull);
 for(const s of S){
   rib(m,[s*.092,.949,-7.828],[s*.164,2.253,-4.265],.12,.088,alum);
   rib(m,[s*1.248,1.654,-6.274],[s*1.665,1.203,-4.131],.137,.092,steel);
   rib(m,[s*.238,.061,-9.276],[s*1.205,.354,-8.58],.116,.045,lamp(pearl,2.195),light);
   for(let j=0;j<6;j++){
      const z=-2.899+j*1.063,x=(j===0?2.336:2.411)*s,y=.865;
      m.box(x,y,z,.209,.636,.893,night,metal);
      m.box(x+s*.113,y+.003,z,.084,.494,.681,j%3===0?ice:pearl,port);
      m.box(x+s*.149,y-.198,z,.039,.039,.713,brass,metal);
      d.box(x+s*.165,y+.089,z-.009,.021,.038,.624,slate);
      d.box(x+s*.165,y,z-.138,.02,.489,.033,slate);
      d.box(x+s*.124,y+.349,z,.048,.052,.771,lamp(ice,.921),light);
   }
   for(let i=0;i<6;i++){
     const z=-1.866+i*1.104;
     rib(d,[s*.55,2.251-z*.034,z],[s*1.345,2.137-z*.042,z],.031,.037,slate);
     d.box(.47*s,2.282-z*.034,z,.094,.036,.411,brass);
   }
   // Cantilevered composite wing and route-coloured swept winglet.
   fair(m,wing(s,[[1.767,.201,.771,9.173,.66],[4.411,.163,.384,5.931,.446],[6.62,.508,.666,4.373,.364],
    [8.748,.533,1.728,3.423,.277],[10.039,.954,2.496,1.852,.193],[11.311,2.001,3.329,.665,.157]]),china);
   fair(m,wing(s,[[8.301,.644,2.234,1.217,.144],[10.093,1.098,2.8,.996,.16],[11.374,2.138,3.389,.498,.167]]),steel,paint);
   rib(m,[8.591*s,.632,.043],[10.063*s,1.033,1.647],.106,.126,lamp(ice,1.285),light);
   rib(m,[10.063*s,1.033,1.647],[11.364*s,2.121,3.058],.078,.091,steel);
   m.sphere(11.315*s,2.066,3.127,.121,lamp(s<0?peach:green,3.648),light,9);
   rib(m,[2.007*s,.507,-3.562],[5.871*s,.622,-2.055],.183,.134,slate);
   rib(m,[2.07*s,.489,-3.664],[5.862*s,.632,-2.136],.062,.075,lamp(pearl,1.197),light);
   rib(m,[1.956*s,.672,4.911],[6.26*s,.864,2.884],.18,.161,steel);
   rib(m,[2.368*s,.748,4.736],[6.329*s,.896,2.965],.073,.052,lamp(cider,1.108),light);
   // Mechanical gimbal pins carry the two vectoring ducted fans.
   m.cylinder(6.824*s,.431,.136,.743,4.355,slate,metal,16,'x');
   for(const v of [5.373,5.662,8.071,8.341]){
     m.cylinder(v*s,.431,.136,.779,.124,steel,metal,16,'x');
     m.cylinder((v+.09)*s,.431,.136,.774,.053,lamp(ice,1.391),light,16,'x');
   }
   // Split high tail. Cutbacks make both fins visible from the windows.
   fair(m,fin(s,[[1.194,.132,5.572,.314,2.173],[1.793,1.653,6.117,.267,1.713],
    [2.98,4.783,8.128,.161,1.233],[3.041,4.977,8.251,.143,1.141]]),steel,paint);
   fair(m,fin(s,[[2.869,4.533,7.926,.215,1.246],[3.037,4.962,8.252,.188,1.188],[3.041,5.151,8.436,.148,.993]]),china);
   rib(m,[1.951*s,1.973,8.066],[3.06*s,4.959,9.472],.101,.124,lamp(ice,1.521),light);
   rib(m,[1.971*s,2.018,4.769],[3.05*s,5.033,7.276],.131,.155,steel);
   m.sphere(3.041*s,5.153,9.017,.124,lamp(peach,3.118),beacon,10);
   fair(m,wing(s,[[1.623,.484,5.912,3.671,.351],[4.028,.681,6.293,2.522,.217],[5.976,1.081,7.432,1.309,.177]]),slate);
   rib(m,[1.332*s,.841,7.821],[5.974*s,1.116,8.102],.113,.092,steel);
   rib(m,[2.982*s,.959,7.991],[5.872*s,1.117,8.141],.039,.081,lamp(peach,1.638),light);
   for(let i=0;i<5;i++){
     const x=(2.461+.441*i)*s;
     d.box(x,.919+.061*i,6.811,.284,.069,.472,night);
   }
 }
 m.turn(0,.282,8.112,[[.746,-.681],[.918,-.517],[.913,.014],[.743,.337],[.709,.561],[.589,.629],[.568,.19]],slate,metal,30);
 m.ring(0,.282,8.603,.704,.083,brass,metal,32);
 m.ring(0,.282,8.764,.617,.049,lamp(ice,1.45),light,32);
 m.disk(0,.282,8.583,.633,.033,ice,jet,32);
 for(let i=0;i<18;i++)d.radial(0,.282,8.601,i*tau/18,.18,.613,.03,.126,slate);
 m.sphere(0,.282,8.728,.203,steel,metal,15,1,1.293);
 for(let j=0;j<8;j++){
    const z=-1.707+j*.784;
    m.box(0,2.332-Math.max(0,z-1.74)*.132,z,.59,.114,.374,night);
    m.box(0,2.391-Math.max(0,z-1.74)*.132,z,.477,.027,.163,j===1?lamp(peach,1.934):steel,j===1?beacon:metal);
 }
 m.cylinder(0,2.451,-2.613,.063,.506,steel,metal,10);
 m.sphere(0,2.73,-2.613,.101,lamp(peach,3.42),beacon,11);
 return {m,d}
}
export function nacelle(){
 const h=new Air(),rotor=new Air();
 h.turn(0,0,0,[[.91,-2.39],[1.201,-2.48],[1.38,-2.237],[1.446,-1.86],[1.445,1.19],
   [1.307,1.812],[1.171,2.095],[1.026,2.189],[.974,1.877]],china,hull,32);
 for(let i=0;i<12;i++){
    const a=i*tau/12;
    h.radial(0,0,.047,a,1.428,1.476,.077,2.371,slate,metal);
    h.radial(0,0,1.946,a,1.174,1.262,.239,.311,steel,metal);
    rotor.radial(0,0,-2.26,a,.253,1.153,.186,.058,steel,metal,.098);
 }
 for(const z of [-1.36,-1.211,1.107])h.ring(0,0,z,1.459,.072,steel,paint,32,6);
 h.ring(0,0,-2.311,1.249,.105,brass,metal,32);
 h.ring(0,0,-2.497,1.128,.046,lamp(ice,1.362),light,32);
 h.disk(0,0,-2.051,1.264,.074,black,metal,24);
 h.sphere(0,0,-2.247,.336,steel,metal,16,1,1.241);
 h.disk(0,0,2.011,1.135,.121,ice,jet,28);
 h.ring(0,0,2.061,1.173,.096,slate,metal,32);
 h.ring(0,0,2.211,1.036,.066,ice,jet,32);
 return {h,rotor}
}
export function skids(){
 const h=new Air();
 for(const [x,z] of [[0,-5.1],[2.685,2.427],[-2.685,2.427]]){
   h.cylinder(x,-1.179,z,.163,1.029,steel,metal,11);
   h.cylinder(x,-1.041,z,.224,.801,midnight,metal,12);
   for(const s of S){
     h.rail([x,-.826,z],[x,-1.706,z+.806*s],.084,steel,metal,7);
     h.cylinder(x+.232*s,-1.607,z,.323,.222,night,metal,15,'x');
     h.cylinder(x+.348*s,-1.607,z,.196,.058,steel,metal,12,'x');
   }
 }
 return h
}

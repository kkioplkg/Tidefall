import {random} from './sky.js';
import {tenant} from './auric-elevation.js';
import {Part,footprint,tau,PI,S,lamp,lerp,nudge,iron,ink,night,slate,alloy,silver,bronze,copper,brass,stone,teak,cream,enamel,maroon,indigo,
 orange,gold,peach,pearl,sky,mint,rose,metal,timber,concrete,cloth,tile,glazing,light,grate,glass,lampGlass,leaf} from './auric-kit.js';
const {sin,cos,abs}=Math;

// Four open counters share one butterfly roof. The rain falls into the
// central gutter. Leave the transverse alley clear, even between the pylons.
function cover(A){
 const {h,d,g,solid,spill}=A;
 const Z=-3.334,L=10.434;
 const peak=u=>6.163+.467*cos(u*.612)+.079*abs(u);
 for(let s of S){
    for(let j=-4;j<4;j++){
       const x=L*j/4,X=L*(j+1)/4;
       const p=(u,v,dy=0)=>[u,4.92+v*(peak(u)-4.92)+dy,Z+s*v*5.768];
       const a=p(x,0),b=p(X,0),c=p(X,1),e=p(x,1);
       const hue=(s===1?[0x742949,0x90404e]:[0x125357,0x175568])[j&1];
       h.tri(a,b,e,hue,cloth);h.tri(b,c,e,hue,cloth);
       h.trim(a,e,.181,bronze);
       h.trim(e,c,.203,ink);
       h.trim(p(x,1,-.125),p(X,1,-.125),.064,lamp(s===1?peach:mint,1.84),light);
       h.trim(b,e,.103,copper);
       for(let k=1;k<6;k++){
          const t=k/6;
          d.trim(lerp(a,b,t),lerp(e,b,t),.041,ink);
          d.trim(lerp(e,b,t),lerp(e,c,t),.044,ink);
       }
       if(j===3)h.trim(b,c,.181,bronze)
    }
    for(let j of [-3,-1,1,3]){
       const x=j*L/4,z=Z+2.977*s;
       solid(x,z,.414,.437);
       h.box(x,2.868,z,.237,5.728,.217,bronze);
       h.box(x,.533,z,.449,1.066,.443,iron,concrete);
       h.led(x,1.086,z,.391,.067,.394,peach,1.241);
       h.trim([x,3.739,z],[x,peak(x)-.062,Z+5.665*s],.162,brass);
       h.trim([x,3.479,z],[x,4.859,Z+s*.032],.149,alloy);
       h.trim([x,3.976,z],[x,5.201,Z+s*1.157],.091,bronze);
       h.box(x,3.061,z,.324,.516,.326,ink);
       h.box(x,3.281,z,.367,.059,.361,brass);
       for(let k=-1;k<=1;k++)d.led(x+.064*k,3.054,z+.164*s,.032,.32,.031,peach,1.376)
    }
    for(let j=-4;j<=4;j++){
       const a=j*L/4,y=peak(a),p=[a,y-.237,Z+s*5.337];
       const v=y-1.043-.421*(.5+.5*sin(a)),r=j%2?.172:.222;
       h.rail(p,[a,v,p[2]],.021,ink,metal,5);
       h.turn(a,v,p[2],[[.62*r,-.423],[r,-.276],[r,.263],[.64*r,.396]],lamp(s===1?j%2?peach:rose:j%2?mint:pearl,1.439),lampGlass,10,'y');
       for(let f of S)d.cylinder(a,v+.393*f,p[2],r*.773,.102,bronze,metal,10);
       for(let k=-2;k<=2;k++)d.ring(a,v+k*.117,p[2],r,.013,maroon,metal,10,3,'y');
       spill(a,v,p[2],s===1?peach:mint,.814,3.81,5.23,3.281)
    }
 }
 h.box(0,4.882,Z,2*L,.311,.381,ink);
 for(let s of S){
    const a=s*L;
    h.box(a,2.371,Z,.284,4.871,.254,iron);
    h.box(a,.529,Z,.479,1.061,.473,bronze);
    solid(a,Z,.481,.478);
    for(let k of S){
       h.trim([a,2.96,Z],[a,peak(a),Z+k*5.715],.166,bronze);
       h.trim([a,3.44,Z],[a,6.738,Z+k*3.854],.101,brass);
    }
    h.box(a,4.478,Z,.312,1.646,4.385,ink);
    h.labelRect(14,a+s*.166,4.487,Z,4.239,1.501,1.53,s*PI/2)
 }
}
const tones=[peach,mint,rose,sky];
function bar(A,x,z,rot,id,shop){
 const {h,d,g,solid,spill,resident}=A,c=tones[shop],s=rot?-1:1;
 const wall=[0x563333,0x17585b,0x623144,0x303858][shop];
 h.place(x,0,z,rot,k=>{
    k.box(0,1.589,-2.096,4.887,3.174,.143,wall,tile);
    k.box(0,.484,-.13,4.771,.959,.749,wall,timber);
    k.box(0,.197,-.069,4.796,.231,.742,ink);
    k.box(0,.989,-.138,4.985,.111,.901,teak,timber);
    k.led(0,.881,.263,4.698,.059,.031,c,1.344);
    k.box(0,.504,-1.807,4.762,.998,.457,enamel);
    k.box(0,1.041,-1.794,4.856,.096,.497,cream);
    for(const a of S){
       for(const b of [-1.967,.032]){
         k.box(a*2.395,1.902,b,.157,3.833,.168,bronze);
         k.led(a*2.402,1.863,b+.092,.041,3.396,.038,c,1.381)
       }
       k.box(a*2.395,.44,-.909,.124,.879,2.216,wall,tile)
    }
    k.box(0,3.859,-.988,5.344,.225,2.891,iron);
    k.led(0,3.723,-.411,4.652,.072,.114,pearl,3.043);
    k.box(0,3.426,.131,5.304,.728,.334,ink,grate);
    k.led(0,3.059,.278,5.13,.051,.063,c,1.465);
    k.box(0,3.424,.323,3.049,1.054,.099,brass);
    k.labelRect(id,0,3.424,.383,2.993,.987,1.542);
    for(let j=-3;j<4;j++){
       k.box(j*.659,3.755,-1.942,.482,.182,.284,bronze);
       k.led(j*.659,3.648,-1.949,.291,.055,.273,c,2.771)
    }
    for(let j=0;j<3;j++){
       k.box(0,1.509+.639*j,-1.832,4.348,.069,.391,brass);
       k.led(0,1.478+j*.639,-1.733,4.303,.029,.104,pearl,1.552)
    }
 });
 // Cut-glass bottles, printed jackets, pastries and a small flower seller.
 d.place(x,0,z,rot,k=>{
    const dice=random(1948+id*37);
    const tone=[0xc9794e,0x96934c,0x559883,0xdb8365,0xdcb276,0x84566e];
    for(let j=-12;j<=12;j++)k.box(j*.182,.517,.257,.071,.594,.062,j%4===0?bronze:teak,timber);
    for(let m=0;m<2;m++){
       for(let j=-6;j<=6;j++){
          const H=.162+dice()*.213,clr=tone[~~(dice()*6)],y=1.553+.639*m,u=.307*j;
          if(shop===1||shop===3){
            k.box(u,y+H*.5,-1.843,.196,H,.241,clr,cloth);
            k.box(u,y+H*.57,-1.709,.178,.04,.025,cream)
          }else{
            k.turn(u,y,-1.822,[[.091,0],[.086,H*.68],[.053,H*.81],[.053,H]],clr,metal,6,'y');
            k.cylinder(u,y+.105,-1.822,.092,.073,cream,tile,6)
          }
       }
    }
    for(let j=-2;j<=2;j++){
       const u=.826*j;
       k.box(u,1.082,-.082,.724,.076,.559,bronze);
       const c=tone[(j+2+shop)%6];
       if(shop===0){
          for(let t=0;t<5;t++)k.sphere(u+.279*cos(1.257*t),1.181,-.077+.167*sin(1.257*t),.118,t%2?0xffb363:0xcb7b39,cloth,6,.58,.831)
       }else if(shop===1){
          k.box(u,1.22,-.099,.716,.268,.49,teak,timber);
          for(let t=-2;t<=2;t++){
             k.box(u+t*.132,1.322,-.051,.112,.317+.077*cos(t+u),.31,tone[(j+7+t)%6],cloth);
             k.box(u+t*.132,1.386,.107,.092,.041,.022,brass)
          }
       }else if(shop===2){
          k.turn(u,1.107,-.093,[[.161,0],[.191,.283],[.147,.417]],enamel,metal,9,'y');
          for(let t=0;t<9;t++){
             const r=.29*dice(),A=2.39996*t;
             const Q=[u+r*cos(A),1.77+.267*dice(),-.099+r*sin(A)];
             k.rail([u,1.316,-.093],Q,.015,0x356338,leaf,4);
             k.sphere(...Q,.087,t%3?c:0xf6d38d,lampGlass,5)
          }
       }else{
          for(let t=0;t<4;t++){
             k.box(u,1.151+.075*t,-.105,.443-.019*t,.066,.344,tone[(j+4+t)%6],metal);
             k.box(u,1.152+.075*t,.073,.226,.034,.016,cream)
          }
          k.box(u,1.394,-.188,.32,.545,.104,alloy);
          k.box(u,1.42,-.131,.273,.438,.026,ink);
          k.led(u,1.437,-.105,.194,.05,.034,sky,1.72)
       }
    }
    for(const a of S)k.box(a*2.092,3.499,.321,.267,.413,.108,bronze)
 });
 solid(x,z-.959*s,4.966,2.665);
 spill(x,2.725,z-.617*s,pearl,1.612,4.002,3.717,2.51);
 spill(x,1.12,z+.37*s,c,.684,4.732,3.38,2.809);
 resident(['Morning · oven','Font · inkwell','Vale · wrapping','Last call · forecasts'][shop],(shop+3)%8,x+.172*s,z-1.035*s,rot)
}
export function crescent(work){
 const A=tenant(work,[-180.692,-477.745],[-180.692,-456.877],0);
 const {h,d,solid,spill,finish}=A;
 cover(A);
 for(let side of S){
    const x=side*5.219;
    bar(A,x,-1.146,0,side<0?18:15,side<0?0:1);
    bar(A,x,-5.526,PI,side<0?19:23,side<0?2:3)
 }
 // Suspended shop mark at the return of the alley, with a luminous
 // crescent in a closed bronze ring over each of the two busier aisles.
 for(let a of S){
    const z=-3.334+a*5.041;
    h.box(0,5.26,z,4.283,1.512,.286,bronze);
    h.labelRect(14,0,5.268,z+.15*a,4.213,1.409,1.76,a===1?0:PI);
    for(let s of S)h.box(s*1.821,5.706,z,.139,1.963,.122,ink);
    spill(0,4.176,z,a===1?mint:pearl,1.848,5.84,5.619,5.27)
 }
 finish('Crescent Market',74)
}

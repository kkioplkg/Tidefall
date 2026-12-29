import * as T from 'three';
import {Part,footprint,tau,PI,S,lamp,lerp,nudge,iron,ink,night,slate,alloy,silver,bronze,copper,brass,stone,teak,cream,enamel,maroon,indigo,
 orange,gold,peach,pearl,sky,mint,rose,ice,metal,timber,concrete,cloth,tile,glazing,light,grate,glass,lampGlass,leaf} from './auric-kit.js';
import {apron} from './auric-landing.js';
import {slab as Y} from './auric-plan.js';
import {pads} from './docks.js';
const {sin,cos,abs}=Math;
// Heliport N. Cantilever over the drop desk rather than the approach.
// The call light is a moving actual reflector in a glass housing.
function post(A){
 const {h,g,d,glow,solid}=A;
 const P=lamp(gold,2.17),B=lamp(sky,2.004),C=lamp(pearl,2.18);
 const core=footprint(0,0,4.822,3.273,.663);
 solid(0,0,5.279,3.637);
 h.podium(footprint(0,0,5.196,3.61,.741),0,.392,slate,concrete);
 h.podium(footprint(0,0,5.13,3.56,.73),.391,.113,bronze);
 h.podium(core,.463,2.631,iron);
 h.podium(footprint(0,0,4.952,3.531,.721),3.036,.157,brass);
 h.podium(footprint(0,0,6.328,4.233,1.192),3.197,.171,ink);
 h.podium(footprint(0,0,6.152,4.197,1.193),3.369,.074,P,P,light,P);
 h.podium(footprint(0,0,6.326,4.14,1.166),3.441,.217,copper);
 for(const s of S){
   const U=2.344*s;
   for(let j=-2;j<=2;j++)h.box(s*2.435,1.687,j*.295,.105,2.411,.098,bronze);
   h.box(U,1.93,0,.368,1.291,2.212,brass);
   h.labelRect(s===1?29:27,U+.197*s,1.93,0,2.136,1.182,1.29,s*PI/2);
   h.box(1.567*s,1.758,1.656,.159,2.431,.208,bronze);
   h.led(1.586*s,1.706,1.768,.048,1.861,.018,sky,1.859);
   h.box(0,1.969,1.641*s,2.822,1.442,.148,slate);
   h.labelRect(s>0?26:27,0,1.969,s*1.722,2.698,1.344,1.677,s>0?0:PI);
   h.box(0,1.024,1.582*s,3.261,.155,.426,teak,timber);
   for(let j=-9;j<=9;j++)d.box(.147*j,.753,1.688*s,.075,.443,.126,alloy);
   const z=s*.729;
   // Converging pairs of straight spars support the illuminated letter N.
   for(const r of S){
      h.trim([r*1.931,3.64,z],[r*.936,8.574,z*.459],.281,bronze);
      h.trim([r*1.671,3.683,z],[r*.716,8.564,z*.459],.087,P,light);
      h.trim([r*1.86,3.611,z],[r*1.54,5.149,z*1.167],.189,iron);
      d.trim([r*1.842,4.116,z],[r*.411,5.948,z],.096,brass)
   }
   h.trim([-1.563,5.291,s*.65],[-.982,8.407,s*.35],.115,alloy);
   h.box(0,6.341,s*.722,2.656,3.496,.137,slate,grate);
   h.box(-.82*s,6.34,.846*s,.271,2.375,.143,brass);
   h.box(.82*s,6.34,.846*s,.271,2.375,.143,brass);
   h.led(-.822*s,6.34,.938*s,.143,2.323,.048,pearl,2.473);
   h.led(.822*s,6.34,.938*s,.143,2.323,.048,pearl,2.473);
   h.trim([-.82*s,7.46,.882*s],[.82*s,5.226,.882*s],.266,copper);
   h.trim([-.82*s,7.46,.959*s],[.82*s,5.226,.959*s],.144,C,light);
   h.box(0,4.568,.714*s,2.971,.184,.429,bronze);
   h.led(0,4.424,.726*s,2.89,.074,.372,sky,1.617);
 }
 h.cylinder(0,8.566,0,1.283,.246,ink,metal,10);
 h.cylinder(0,8.741,0,1.191,.106,brass,metal,12);
 h.cylinder(0,8.857,0,.896,.136,B,light,18);
 h.cylinder(0,9.013,0,.827,.201,iron,metal,12);
 h.cylinder(0,9.435,0,.228,.677,C,light,12);
 g.turn(0,9.464,0,[[.879,-.446],[.879,.374]],peach,glass,18,'y');
 h.cylinder(0,9.899,0,.916,.179,bronze,metal,18);
 h.turn(0,10.034,0,[[.892,-.067],[.691,.133],[.082,.314]],ink,metal,12,'y');
 h.cylinder(0,10.598,0,.047,.701,brass,metal,8);h.cylinder(0,10.974,0,.101,.17,P,light,8);
 for(let i=0;i<8;i++){
   const x=.896*cos(i*tau/8),z=.896*sin(i*tau/8);
   d.box(x,9.419,z,.071,.841,.068,bronze)
 }
 glow(0,2.014,1.722,sky,1.623,5.682,3.593,5.615);
 glow(.096,6.351,1.825,pearl,1.592,4.246,7.171,4.214);
 glow(-.157,9.657,.741,gold,1.762,4.411,4.907,4.277);
 // Luggage dollies parked under the north end, with canisters and panniers.
 const U=-4.537;
 solid(U,-.016,2.294,1.784);
 h.box(U,.347,0,2.279,.216,1.684,iron);
 for(let s of S){
    for(let a of S){
       const u=U+1.014*s,v=.661*a;
       h.disk(u,.174,v,.159,.154,ink,metal,10);d.disk(u,.174,v+a*.083,.069,.027,alloy,metal,8)
    }
    h.led(U,.36,s*.852,2.069,.049,.043,gold,1.97);
    h.rail([U+1.036*s,.369,-.72],[U+1.036*s,1.763,-.72],.052,bronze,metal,6);
    h.box(U+.542*s,.754,-.112,.941,.578,1.279,enamel);
    h.box(U+.542*s,1.003,-.112,.962,.133,1.304,brass);
    d.box(U+.542*s,.759,.533,.397,.151,.031,cream);
    for(const q of S)d.box(U+.542*s+q*.298,.767,.541,.062,.464,.036,ink)
 }
 h.rail([U-1.053,1.763,-.72],[U+1.053,1.763,-.72],.051,copper,metal,7);
 for(let j=-1;j<=1;j++){
    const x=U+j*.564;
    d.box(x,1.386,-.168,.509,.647,.741,[maroon,teak,slate][j+1]);
    d.box(x,1.563,-.161,.52,.052,.755,alloy);
    d.box(x,1.748,-.168,.202,.091,.127,ink)
 }
 A.finish('north signal')
}
function piano(work){
 const {add,bulb}=work,h=new Part();
 const {x,z}=pads[2];
 // Inlaid apron markers meet the old pad edge and continue to the lounge.
 for(let s of S){
    for(let j=-5;j<=5;j++){
       const a=s*1.572+j*.123;
       const edge=r=>[x+r*sin(a),z+r*cos(a)];
       const i=j===0||abs(j)===5;
       h.strip(edge(5.74),edge(i?6.331:6.074),Y+.016,.026,i?.111:.054,i?lamp(s<0?sky:peach,1.147):brass,i?light:metal)
    }
    for(let j=0;j<15;j++){
       const u=(j-7)*.736;
       h.box(x+s*7.15,Y+.012,z+u,.081,.024,.403,j%2?bronze:alloy);
    }
    for(let dz of S){
       const X=x+s*6.564,Z=z+dz*4.096;
       for(let t=0;t<3;t++)for(let u of S){
         const a=X+s*(.466+t*.423);
         h.trim([a,Y+.022,Z+u*.326],[a-.219*s,Y+.022,Z],.047,lamp(s<0?sky:gold,.916),light)
       }
    }
    bulb(x+5.12*s,Y+.151,z,gold,.528,4.184,1.463,6.418)
 }
 add(h,'apron markers',102)
}
export function runway(work){
 const x=-74.436,z=-405.863;
 post(apron(work,x,z,-1));
 piano(work);
 const o=new Part();
 for(let s of S){
    o.box(0,0,.578*s,.988,.593,.137,bronze);
    o.led(0,0,.658*s,.716,.383,.098,pearl,4.461)
 }
 const m=work.add(o,'N · rotary beacon',150,{moves:true,fixed:false});
 m.position.set(x,Y+9.473,z);
 return (t,camera)=>{
    const p=camera.position;
    m.visible=Math.hypot(p.x-x,p.y-Y-9.47,p.z-z)*(camera.userData.lodScale||1)<194;
    m.rotation.y=t*1.564
 }
}

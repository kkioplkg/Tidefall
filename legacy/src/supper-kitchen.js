import * as T from 'three';
import {Craft,pi,S,cs,sn,mul,cycle,steel,glaze,lacquer,matte,wood,stone,wool,grain,liquid,emit,
 tube,chrome,mirror,gunmetal,brass,copper,almond,porcelain,ivory,cream,marble,ruby,flame,teal,
 blue,lagoon,mint,ice,coral,hot,sun,amber,walnut,leaf,dark,ink,coal,slate} from './supper-craft.js';
import {sauce,stool,lightShade} from './supper-booths.js';
import {signs} from './supper-print.js';

const steelBlue=0x63708a;

const counterY=1.018;
export function mug(h,x,y,z,yaw=0,c=porcelain,b=1){
 h.at(x,y,z,yaw,()=>{
   h.cylinder(0,.007,0,.069,.012,almond,glaze,13);
   h.cylinder(0,.059,0,.043,.093,c,glaze,14,'y',.048);
   h.cylinder(0,.106,0,.044,.003,0x45211a,liquid,15);
   h.ring(0,.106,0,.043,.0026,0xd9a368,glaze,14,4);
   h.ring(.047,.065,0,.025,.006,c,glaze,12,5,'z');
   if(c!==porcelain)h.label(0,.063,.046,.039,.039,signs.brand,1.122);
 },b);
}
function bottle(h,x,y,z,colour,cap=brass,label=null,scale=1){
 h.at(x,y,z,0,()=>{
   h.turn(0,0,0,[[.032,0],[.043,.011],[.044,.117],[.043,.168],[.022,.206],[.018,.224],[.018,.267]],colour,liquid,9);
   h.cylinder(0,.267,0,.021,.019,cap,steel,9);
   h.cylinder(0,.097,0,.0445,.079,almond,wool,9);
   if(label)h.label(0,.097,.045,.067,.072,signs[label],1.059);
 },scale);
}
function saucers(h,x,y,z,n,r=.103,c=porcelain){
 const d=r*.124;
 for(let i=0;i<n;i++){
   h.cylinder(x,y+d*(i+.491),z,r,d*.7,c,glaze,12,'y',r*1.082);
 }
 h.cylinder(x,y+n*d,z,r,.004,almond,glaze,14);
}
function napkinBox(h,x,y,z){
 h.cushion(x,y+.101,z,.162,.202,.096,.026,.007,chrome,steel,3,'z');
 h.box(x,y+.117,z+.051,.111,.028,.009,ink);
 h.cushion(x,y+.142,z+.069,.103,.092,.017,.014,.003,porcelain,wool,2,'z');
 h.box(x,y+.078,z+.051,.114,.009,.005,teal);
}
function island(h,detail,map,solid){
 const x=9.925,z=-5.872,w=10.892,d=1.197;
 const cover=(y,t,W,D,r,b,c,k=steel)=>h.cushion(x,y,z,W,t,D,r,b,c,k,6);
 cover(.167,.26,w-.373,d-.259,.281,.011,ink,matte);
 cover(.558,.704,w-.084,d-.098,.359,.041,teal,lacquer);
 cover(.882,.121,w-.028,d-.029,.384,.007,chrome);
 cover(.949,.052,w+.009,d+.013,.401,.006,blue,lacquer);
 cover(.991,.054,w+.036,d+.06,.415,.012,0xe3ccb3,stone);
 for(const [y,t,v,c,k] of [
   [.189,.046,.116,ivory,emit+.9],[.233,.046,.071,chrome,steel],
   [.318,.02,.046,lagoon,glaze],[.351,.023,.046,mint,emit+.616],
   [.742,.017,.041,brass,steel],[.787,.047,.024,coral,glaze],[.829,.03,.016,chrome,steel],
   [.862,.012,.011,ivory,emit+1.016],[.923,.029,-.007,mirror,steel]]){
   h.trim(x,y,z,w-v,d-v,.364,t,c,k,5);
 }
 // Four sections of vertically fluted enamel and polished copper ribs.
 for(let j=0;j<93;j++){
   const u=x-4.927+j*.107;
   if(Math.abs(u-10.422)<.991)continue;
   h.box(u,.542,-5.311,.021,.35,.027,lagoon,lacquer);
 }
 h.cushion(10.42,.549,-5.281,2.016,.33,.052,.146,.013,blue,lacquer,6,'z');
 h.disk(10.42,.55,-5.247,.162,.044,chrome,steel,24);
 h.label(10.42,.55,-5.221,.266,.266,signs.dog,1.467);
 for(const s of S)for(let k=0;k<3;k++){
   const u=10.42+s*(.59-.061*k);
   h.cushion(u,.603-.053*k,-5.247,.764-k*.149,.026,.034,.012,.005,k===1?brass:chrome,steel,3,'z');
 }
 for(let j=0;j<=8;j++){
   const u=5.12+j*1.213;
   h.box(u,.554,-5.287,.047,.338,.048,chrome);
   for(let y of [.416,.694])detail.disk(u,y,-5.259,.014,.008,brass,steel,7);
 }
 h.tube([[4.876,.254,-5.539],[4.954,.254,-5.236],[5.139,.254,-5.103],
  [9.083,.254,-5.103],[9.336,.254,-5.139],[9.432,.254,-5.369]],.026,chrome,steel,7);
 for(let j=0;j<4;j++){
   const u=5.234+j*1.328;
   h.rail([u,.247,-5.322],[u,.247,-5.117],.018,chrome,steel,7);
 }
 solid(4.558,15.373,5.274,10.956);
 map.solid(9.917,-5.895,10.523,1.131,.943);
 for(const u of [5.586,6.914,8.204]){
   stool(h,u,-4.769,.694,pi,0xb33136);
   map.under(u,-4.769,.319,.32,.721);
   solid(u-.192,u+.192,4.579,5.274);
 }
 // Curved stiles turn the service counter back towards the tiled wall.
 for(let s of S){
   const x=9.921+s*5.146;
   h.box(x,.531,-8.614,.562,.957,4.651,teal,lacquer);
   h.box(x,.977,-8.687,.62,.079,4.411,marble,stone);
   h.box(x,.859,-8.689,.624,.041,4.39,chrome);
   h.box(x,.151,-8.619,.617,.076,4.561,chrome);
   for(let j=0;j<5;j++){
     const v=-6.889-.761*j;
     h.box(x+s*.294,.511,v,.048,.579,.693,blue,lacquer);
     h.box(x+s*.332,.71,v,.034,.022,.253,brass);
   }
 }
}
function coldCase(h,detail,glass){
 const x=5.902,z=-9.987;
 h.cushion(x,1.445,z,2.124,2.839,1.298,.133,.087,gunmetal,steel,4,'z');
 h.cushion(x,1.474,z+.673,2.091,2.717,.071,.112,.026,chrome,steel,4,'z');
 h.box(x,1.519,z+.731,1.944,2.104,.077,dark);
 h.cushion(x,2.69,z+.726,1.728,.226,.059,.077,.019,teal,lacquer,3,'z');
 h.cushion(x,2.689,z+.763,1.574,.128,.025,.061,.008,gunmetal,steel,4,'z');
 h.cushion(x,2.689,z+.78,1.484,.061,.022,.026,.004,ice,emit+.916,3,'z');
 h.disk(x,2.688,z+.799,.137,.091,chrome,steel,19);
 h.disk(x,2.688,z+.846,.108,.024,blue,glaze,18);
 for(let i=0;i<3;i++){
   const a=pi*i/3;
   h.rail([x-.079*cs(a),2.689-.079*sn(a),z+.871],[x+.079*cs(a),2.689+.079*sn(a),z+.871],.008,ice,emit+1.57,5);
 }
 for(let j=-4;j<=4;j++)h.box(x,.269+.027*j,z+.717,1.76,.013,.027,ink);
 for(const s of S){
   const u=x+s*.471;
   h.box(u,1.501,z+.813,.869,2.011,.118,0x194054,glaze);
   for(let t of S){
     h.box(u+t*.438,1.51,z+.98,.031,2.027,.29,gunmetal);
     h.box(u+t*.411,1.508,z+1.052,.012,1.978,.044,ice,emit+1.836);
     h.box(u,1.52+t*.991,z+1.012,.859,.052,.359,chrome);
   }
   for(let k=0;k<5;k++){
     const v=.588+k*.389;
     h.box(u,v,z+.999,.837,.036,.248,steelBlue,steel);
     h.box(u,v-.02,z+1.071,.794,.023,.024,ice,emit+.791);
     for(let i=0;i<6;i++){
       if((k*5+i+(s>0?3:2))%13===0)continue;
       const c=[teal,coral,0xa87726,0x91553f,0x205a37][(k+(s>0?1:0))%5];
       bottle(detail,u-.31+.122*i,v+.023,z+.977,c,k%2?brass:chrome,
         ['soda','fizz','dark','roast','pickle'][k],1.012);
     }
   }
   glass.q([u-.428,.536,z+1.129],[u+.428,.536,z+1.129],
     [u+.428,2.512,z+1.129],[u-.428,2.512,z+1.129],0xc4edf6);
   h.rail([u-s*.356,1.08,z+1.179],[u-s*.356,1.664,z+1.179],.021,chrome,steel,6);
   for(let y of [1.104,1.649])h.rail([u-s*.356,y,z+1.057],[u-s*.356,y,z+1.181],.019,chrome,steel,5);
 }
}
function staffDoor(h){
 const x=14.123;
 h.cushion(x,1.416,-10.713,1.604,2.801,.194,.179,.019,chrome,steel,5,'z');
 h.cushion(x,1.413,-10.581,1.473,2.761,.115,.131,.023,teal,lacquer,5,'z');
 h.box(x,.344,-10.516,1.413,.583,.034,gunmetal);
 h.box(x+.501,1.068,-10.493,.112,.579,.044,chrome);
 h.disk(x,1.859,-10.484,.314,.082,chrome,steel,31);
 h.disk(x,1.859,-10.435,.278,.031,blue,lacquer,31);
 h.ring(x,1.859,-10.416,.269,.008,ice,emit+.743,30,5,'z');
 h.box(x,1.859,-10.404,.482,.022,.021,steelBlue);
 h.box(x,1.859,-10.404,.02,.488,.021,steelBlue);
 h.label(x,2.521,-10.501,.713,.179,signs.galley,1.378);
}
function backsplash(h,d){
 h.box(9.837,2.279,-10.813,10.983,4.467,.121,0x235458,grain);
 for(let y of [1.153,1.239,2.779,3.425]){
   h.box(9.883,y,-10.746,10.776,.043,.028,y>2.4?brass:almond,steel);
 }
 h.box(10.066,.514,-10.216,6.218,.961,1.016,gunmetal,steel);
 h.box(10.084,.987,-10.214,6.263,.089,1.088,chrome);
 for(let j=0;j<8;j++){
   const x=7.433+j*.758;
   h.box(x,.469,-9.691,.719,.761,.079,steelBlue,steel);
   h.box(x,.774,-9.633,.291,.033,.05,chrome);
 }
 for(let y of [2.04,2.661]){
   h.box(10.106,y,-10.484,5.929,.067,.478,steelBlue,steel);
   h.box(10.111,y-.032,-10.257,5.939,.029,.049,brass);
   h.box(10.132,y-.059,-10.318,5.872,.023,.059,ivory,emit+1.995);
 }
 for(let j=0;j<=5;j++){
   const x=7.244+j*1.151;
   h.box(x,2.293,-10.608,.049,1.639,.23,chrome);
   for(let y of [2.04,2.66])h.rail([x,y-.302,-10.701],[x,y-.037,-10.321],.016,chrome,steel,5);
 }
 for(let k=0;k<14;k++){
   const x=7.398+k*.418,y=2.074;
   if(k<5){
     saucers(d,x,y,-10.487,5+(k%3)*3,.141,almond);
   }else if(k<10){
     for(let j of [-1,1])bottle(d,x+.091*j,y,-10.417,k%2?coral:leaf,chrome,k%2?'hot':'pickle',1.37);
   }else{
     d.cylinder(x,y+.174,-10.454,.116,.351,slate,steel,11);
     d.cylinder(x,y+.361,-10.454,.128,.031,chrome,steel,11);
     d.label(x,y+.161,-10.337,.136,.133,signs.roast,1.18);
   }
   if(k%3===1){
     d.box(x,2.873,-10.454,.321,.361,.311,amber,wood);
     d.box(x,2.926,-10.283,.317,.046,.033,teal,glaze);
   }else{
     d.turn(x,2.694,-10.484,[[.073,0],[.098,.031],[.12,.193],[.098,.227],[.072,.238]],k%2?chrome:copper,steel,12);
     d.cylinder(x,2.946,-10.484,.114,.031,chrome,steel,11);
   }
 }
 // Cook's combi oven: inset doors, oven racks, heat strips and dials.
 for(const x of [8.307,9.234]){
   h.cushion(x,1.402,-10.033,.879,.758,.791,.077,.018,slate,steel,4,'z');
   h.cushion(x,1.361,-9.621,.839,.51,.086,.055,.014,dark,lacquer,4,'z');
   for(let j=0;j<3;j++){
     const y=1.224+j*.127;
     d.box(x,y,-9.573,.718,.012,.022,mirror);
     d.box(x,y+.019,-9.576,.639,.014,.021,amber,emit+.772);
   }
   d.rail([x-.324,1.641,-9.526],[x+.321,1.641,-9.526],.024,chrome,steel,7);
   for(let k of [-1,0,1])d.disk(x+.182*k,1.728,-9.628,.04,.048,chrome,steel,11);
 }
 // A tap and wash bowl at the other end of the pass.
 h.box(12.281,1.028,-10.18,1.209,.051,.707,chrome);
 h.cushion(12.277,1.056,-10.194,1.057,.012,.589,.091,.003,ink,lacquer,4);
 d.tube([[12.271,1.037,-10.547],[12.271,1.382,-10.547],[12.271,1.48,-10.463],
    [12.271,1.484,-10.302],[12.271,1.412,-10.237]],.023,mirror,steel,7);
 for(let x of [12.097,12.476])d.cylinder(x,1.114,-10.463,.039,.122,chrome,steel,10);
 for(let i=0;i<4;i++)sauce(d,10.771+i*.194,1.046,-9.948,[hot,sun,ivory,teal][i]);
}
function canopy(a,h,d){
 const x=10.561,z=-7.061;
 // Grease canopy with folded seams and two double-walled exhaust stacks.
 h.cushion(x,2.912,z,4.919,.501,2.198,.157,.052,steelBlue,steel,4);
 h.cushion(x,2.657,z,5.041,.167,2.296,.167,.033,chrome,steel,4);
 h.trim(x,2.653,z,5.042,2.303,.165,.055,brass);
 h.cushion(x,3.231,z,4.362,.173,1.677,.179,.051,gunmetal,steel,3);
 for(let u of [-1,1]){
   const q=x+u*1.159;
   h.cylinder(q,3.91,z,.424,1.294,slate,steel,17);
   for(let k=0;k<4;k++)h.cylinder(q,3.39+k*.351,z,.443,.044,chrome,steel,16);
   h.box(q,2.566,z+.396,1.812,.04,.121,ivory,emit+2.39);
   h.box(q,2.568,z-.377,1.933,.041,.681,dark);
   for(let k=0;k<16;k++)d.box(q-.871+k*.114,2.53,z-.371,.045,.047,.66,chrome);
 }
 h.box(x,2.935,-5.939,2.843,.389,.094,teal,lacquer);
 h.label(x,2.938,-5.888,2.316,.333,signs.speed,1.603);
 for(let u of [-1,1]){
   for(let i=0;i<4;i++)h.box(x+1.917*u,2.819+i*.069,-5.96,.648,.031,.06,dark);
 }
 for(let q of [9.956,11.538])lightShade(h,q,2.148,-5.776,.179,copper);
 // Small suspended ticket rail behind the cook.
 h.rail([8.787,2.032,-8.331],[12.697,2.032,-8.331],.027,brass,steel,8);
 for(let q of [8.867,12.581])h.rail([q,2.036,-8.333],[q,2.877,-8.054],.02,chrome,steel,6);
 for(let k=0;k<7;k++){
   const u=9.482+k*.314;
   d.at(u,2.001,-8.296,0,()=>{
     d.box(0,-.108,0,.148,.212,.006,ivory);
     d.label(0,-.108,.005,.141,.211,signs.docket,.814);
     d.box(0,.016,0,.031,.043,.011,chrome);
   },1,.039*(k%2),.069*sn(k*4.27));
 }
}
function griddle(h,d){
 const x=10.842,z=-5.972;
 h.cushion(x,counterY+.052,z,2.103,.104,.896,.047,.011,steelBlue,steel,3);
 h.box(x,1.128,z,2.031,.029,.802,ink,lacquer);
 for(let s of S){
   h.box(x+1.028*s,1.171,z,.032,.103,.861,chrome);
   h.box(x,1.16,z+s*.414,2.073,.081,.042,chrome);
 }
 for(let j=0;j<7;j++){
   const u=x-.84+j*.279;
   d.disk(u,1.074,-5.509,.033,.068,gunmetal,steel,9);
   d.disk(u,1.073,-5.467,.015,.019,j%3?hot:mint,emit+1.541,7);
 }
 for(let j=0;j<11;j++){
   d.box(11.293,1.151,-6.247+j*.056,.754,.022,.014,slate,steel);
   if(j<10)d.flash(6,.711*j,()=>d.box(11.293,1.144,-6.219+j*.056,.719,.004,.019,hot,emit+.447));
 }
 // Two carbon steel skillets and a spatula.
 for(let j of [0,1]){
   const q=x-.698+j*.472;
   d.ring(q,1.155,z,.131,.009,hot,emit+.746,19,5);
   d.turn(q,1.161,z,[[0,0],[.138,.002],[.16,.019],[.179,.039],[.177,.046],[.169,.047],[.153,.034],[.139,.018],[0,.016]],gunmetal,steel,21);
   d.ring(q,1.204,z,.175,.005,chrome,steel,21,4);
   d.rail([q+.036,1.199,z-.15],[q+.139,1.26,z-.386],.018,walnut,wood,7);
   d.skin(cycle(27,t=>{
     const r=.108+.009*cs(5*t-j)+.004*sn(9*t+j+.419);
     return [[q,1.194,z],[q+r*cs(t),1.186,z+r*sn(t)],[q+r*1.04*cs(t),1.18,z+r*1.04*sn(t)]];
   }),porcelain,glaze);
   d.orb(q+.017*cs(j*2),1.199,z,.045,sun,glaze,14,.561,1);
   d.orb(q+.015*cs(j*2),1.222,z+.016,.008,ivory,glaze,7,.223,1.37);
   for(let k=0;k<17;k++){
     const t=k*2.399,r=.073+.014*cs(k*1.739);
     d.cylinder(q+r*cs(t),1.19,z+r*sn(t),.0028,.002,k%3?leaf:walnut,matte,4);
   }
 }
 for(let j=0;j<5;j++){
   const u=11.084+(j%3)*.212,v=-5.853-.194*Math.floor(j/3);
   d.skin(cycle(17,t=>{
     const r=.082+.004*cs(5*t+j)+.003*sn(8*t-j);
     return [[r*.91,1.161],[r,1.169],[r*1.027,1.196],[r*.933,1.213],[0,1.215]]
       .map(([w,y])=>[u+w*cs(t),y+.00131*sn(13*t),v+w*sn(t)]);
   }),j%2?0x8b401f:0xb76534,stone);
   for(let k=-2;k<=2;k++)d.box(u,1.215,v+k*.024,.144-.017*Math.abs(k),.006,.005,0x371810);
 }
 d.at(11.559,1.173,-6.074,.561,()=>{
   d.box(0,0,0,.093,.009,.152,chrome);
   d.rail([0,0,-.06],[0,.095,-.204],.009,chrome,steel,6);
   d.rail([0,.095,-.204],[0,.148,-.304],.017,walnut,wood,7);
 });
 for(const x of [9.371,9.61]){
   h.cushion(x,1.113,-5.981,.207,.191,.329,.024,.011,chrome,steel,2);
   h.box(x,1.21,-5.978,.173,.012,.293,ink);
   for(let j=0;j<5;j++){
     const c=x<9.5?0x6b9b32:0xd94d27;
     d.orb(x+.044*sn(j*2.26),1.218,-6.082+j*.051,.043,mul(c,.661+.113*j),glaze,8,.737,1);
   }
 }
}
// Soft, advected steam strands. They are short and local to the cooktop
// and cups; the lights around the pad remain visible through them.
export function steam(a,points){
 const h=new Craft();
 for(const [x,y,z,w,height,seed] of points){
   const start=h.v.length/3;
   for(let k=0;k<=8;k++)for(let u of S){
     const t=k/8,q=w*(.456+.883*t);
     const i=h.point([x+u*q,y+height*t,z],[seed,height,w],0,.5+.5*u,t);
     if(k>0&&u===1)h.f.push(i-3,i-2,i,i-3,i,i-1);
   }
 }
 const material=new T.ShaderMaterial({uniforms:a.uniform,side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,
 vertexShader:`
  uniform float clock;
  attribute vec4 tintSlot;varying vec2 st;varying float seed;
  void main(){
    vec3 p=position;
    seed=tintSlot.x;st=uv;
    p.x+=tintSlot.z*uv.y*(.38*sin(clock*1.54+seed)+.51*cos(7.*uv.y-clock*2.41+seed));
    p.z+=tintSlot.z*uv.y*.61*sin(seed+clock*1.71+uv.y*4.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
 `,
 fragmentShader:`
  uniform float clock;uniform sampler2D grainMap;varying vec2 st;varying float seed;
  void main(){
    vec2 q=st+vec2(seed,seed-clock*.464);
    float haze=texture2D(grainMap,q*vec2(.009,.023)).r;
    float fleck=texture2D(grainMap,q*vec2(.031,.053)).b;
    float a=1.-smoothstep(.052,.47,abs(st.x-.5+.172*haze-.056));
    float b=smoothstep(.0,.146,st.y)*(1.-smoothstep(.19,.994,st.y));
    gl_FragColor=vec4(vec3(.859,.696,.505),a*b*(.036+.119*haze+.052*fleck));
  }
 `});
 a.batch(h,'Kitchen steam',15.69,material,1.371);
}

function register(h,d){
 const x=12.417,z=-5.776;
 h.cushion(x,1.078,z,.613,.117,.41,.032,.017,blue,lacquer,3);
 h.box(x,1.067,z+.211,.517,.064,.023,chrome);
 h.box(x,1.071,z+.229,.116,.019,.028,gunmetal);
 h.cylinder(x,1.207,z,.031,.185,chrome,steel,10);
 h.at(x,1.397,z,.149,()=>{
   h.cushion(0,0,0,.583,.359,.067,.039,.014,coal,lacquer,4,'z');
   h.label(0,.017,.035,.531,.292,signs.pass,1.098);
   h.box(0,-.147,.036,.493,.009,.009,mint,emit+.936);
   h.box(0,0,-.043,.157,.158,.037,gunmetal);
 },1,-.157);
 h.cushion(x+.471,1.107,z,.229,.181,.252,.034,.011,teal,lacquer,4);
 h.box(x+.471,1.202,z,.147,.017,.048,ink);
 d.label(x+.471,1.165,z-.048,.136,.217,signs.docket,.877,0,-.673);
 h.label(x+.465,1.107,z+.131,.143,.105,signs.desk,1.223);
 for(let j=0;j<3;j++)bottle(d,x-.326+j*.194,counterY+.001,z-.488,j%2?amber:0x803524,chrome,j%2?'fizz':'roast',.992);
}
function espresso(h,d){
 const x=14.373,z=-5.845,y=counterY;
 h.cushion(x,y+.081,z,1.103,.139,.691,.103,.014,mirror,steel,5);
 h.cushion(x,y+.324,z-.211,.931,.566,.303,.088,.021,blue,lacquer,4);
 h.cushion(x,y+.538,z,1.099,.234,.702,.116,.033,flame,lacquer,5);
 h.trim(x,y+.477,z,1.112,.715,.108,.044,chrome);
 h.trim(x,y+.613,z,1.111,.713,.108,.027,almond);
 h.box(x,y+.151,z+.133,.954,.015,.331,coal);
 for(let k=0;k<21;k++)d.box(x-.448+k*.045,y+.163,z+.121,.013,.009,.318,chrome,steel);
 h.label(x,y+.552,z+.354,.182,.101,signs.cafe,1.059);
 for(let j of S){
   const q=x+j*.247;
   d.cylinder(q,y+.402,z+.114,.067,.091,chrome,steel,11);
   d.cylinder(q,y+.353,z+.117,.081,.021,gunmetal,steel,11);
   d.rail([q,y+.351,z+.152],[q+j*.131,y+.363,z+.341],.015,ink,matte,6);
   d.rail([q,y+.331,z+.112],[q,y+.296,z+.112],.011,steelBlue,steel,5);
   h.disk(q,y+.554,z+.361,.047,.031,chrome,steel,12);
   h.disk(q,y+.554,z+.379,.036,.013,almond,glaze,12);
   d.rib([q-.017,y+.543,z+.388],[q+.019,y+.573,z+.388],.005,.003,ruby);
   for(let k=0;k<3;k++)h.disk(q+j*(.094+k*.046),y+.557,z+.36,.012,.011,k===1?mint:ivory,emit+1.668,8);
   mug(d,q,y+.171,z+.119,.119,porcelain,.852);
 }
 for(let i=0;i<6;i++){
   const u=x-.378+i*.149;
   d.cylinder(u,y+.691,z,.043,.071,almond,glaze,10);
   d.ring(u+.044,y+.689,z,.017,.004,almond,glaze,9,4,'z');
 }
 // Bean hopper and dosing chute.
 h.cushion(x-1.002,y+.191,z,.308,.37,.372,.041,.011,teal,lacquer,3);
 h.cylinder(x-1.002,y+.404,z,.127,.064,chrome,steel,15);
 h.cylinder(x-1.002,y+.521,z,.073,.184,0x58301f,stone,14,'y',.122);
 h.cylinder(x-1.002,y+.634,z,.125,.057,gunmetal,steel,14);
 d.disk(x-1.002,y+.279,z+.188,.038,.076,chrome,steel,12);
 d.box(x-1.002,y+.207,z+.217,.103,.044,.072,gunmetal);
}
function pastryCase(h,d,glass){
 const x=7.246,y=counterY,z=-5.979;
 // A bent-glass refrigerated counter. The opaque sides have only a lower
 // tray, rear stile and chrome mullions; the cakes are visible obliquely.
 const profile=[[.393,.097],[.398,.417],[.331,.601],[.219,.722],[.064,.754],[-.344,.754]];
 const point=(u,[v,w])=>[x+u,y+w,z+v];
 glass.skin(S.map(s=>profile.map(p=>point(s*1.128,p))),mirror);
 h.cushion(x,y+.057,z,2.286,.114,.798,.055,.017,teal,lacquer,3);
 h.trim(x,y+.091,z,2.3,.806,.055,.032,chrome);
 for(let u of [-1.128,0,1.128]){
   h.tube(profile.map(p=>point(u,p)),.018,chrome,steel,6);
   h.box(x+u,y+.428,z-.321,.041,.691,.045,gunmetal);
   if(u){
     const edge=[x+u,y+.121,z-.309];
     for(let i=1;i<profile.length;i++)glass.tri(edge,point(u,profile[i-1]),point(u,profile[i]),mirror,matte);
   }
 }
 h.rail([x-1.109,y+.72,z+.12],[x+1.109,y+.72,z+.12],.013,ivory,emit+1.821);
 h.rail([x-1.109,y+.395,z+.269],[x+1.109,y+.395,z+.269],.013,ivory,emit+1.271);
 h.box(x,y+.402,z-.029,2.242,.032,.662,gunmetal);
 h.box(x,y+.418,z-.035,2.234,.008,.646,chrome);
 for(let j=0;j<9;j++){
   const u=x-.977+j*.241,v=z+.069;
   const variant=j%3;
   for(let k=0;k<2;k++){
     const q=y+(k?.427:.119);
     if((k===1&&j===4)||(k===0&&j===2))continue;
     d.cylinder(u,q+.009,v,.101,.014,porcelain,glaze,12);
     const size=.073+(j%2)*.011,t=.151-.01*j;
     if(k===0){
       d.cylinder(u,q+t*.5,v,size,t,variant?0xc77e31:0x773825,stone,12);
       d.cylinder(u,q+t*.688,v,size+.002,.019,variant?cream:0xb8352d,glaze,12);
       d.cylinder(u,q+t,v,size,.026,variant?0xffe7c8:0xbd2e20,glaze,12);
       d.orb(u,q+t+.032,v,.033,variant?hot:porcelain,glaze,8,.919,1);
     }else{
       d.ring(u,q+.038,v,.052,.028,0xb06827,stone,11,6);
       d.ring(u,q+.05,v,.054,.026,[coral,ivory,0x603023][variant],glaze,11,6);
       d.ring(u,q+.104,v,.053,.026,0xb26528,stone,11,6);
       d.ring(u,q+.118,v,.053,.024,[porcelain,0x7d421d,coral][variant],glaze,11,6);
     }
   }
 }
 for(let j=0;j<6;j++){
   const u=x-.882+.354*j;
   d.box(u,1.191,z+.356,.136,.062,.019,coal);
   d.label(u,1.191,z+.369,.133,.059,signs.cakes[j],1.151);
 }
}
export function kitchen(a,solid){
 const h=new Craft(),d=new Craft(),g=new Craft();
 island(h,d,a.map,solid);
 coldCase(h,d,g);staffDoor(h);backsplash(h,d);
 canopy(a,h,d);griddle(h,d);
 register(h,d);espresso(h,d);
 pastryCase(h,d,g);
 napkinBox(d,5.425,counterY,-5.571);
 for(let j=0;j<3;j++)sauce(d,5.604+.091*j,counterY,-5.591,[ruby,sun,cream][j]);
 for(let j of [0,1]){
   const x=8.66+j*.401;
   saucers(d,x,counterY,-6.093,5+3*j,.127);
   mug(d,x,counterY,-5.63,-.2,j?teal:porcelain,1.34);
 }
 for(let x of [5.732,8.548,13.443])lightShade(h,x,2.336,-5.166,.214,0xce5330);
 for(let i=0;i<8;i++){
   const u=9.301+i*.214;
   h.rail([u,1.986,-10.118],[u,1.72,-10.118],.008,chrome,steel,5);
   if(i%2)d.orb(u,1.647,-10.108,.057,i%3?chrome:copper,steel,10,1.458,.481);
   else d.box(u,1.666,-10.116,.094,.146,.016,chrome);
 }
 a.batch(h,'Open kitchen and chilled cases',45);
 a.batch(d,'Counter equipment and mise en place',18.3,a.finish,-.031);
 a.batch(g,'Refrigerated glass',23,a.pane,1.034);
 steam(a,[[10.142,1.209,-5.944,.087,.611,1.877],[10.589,1.204,-5.941,.091,.429,3.947],
   [11.197,1.22,-5.934,.116,.639,8.388],[11.429,1.204,-6.017,.106,.571,.624],
   [8.668,1.153,-5.63,.041,.267,6.421],[9.054,1.151,-5.624,.048,.31,3.149],
   [13.677,.882,-1.298,.058,.29,4.122],[14.143,.882,-1.252,.047,.32,2.241],
   [3.514,1.196,-.719,.056,.334,6.927]]);
}

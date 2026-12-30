import * as T from 'three';
import {number27} from './house-life.js';
import {makeWillow} from '../../migration/Homes/Willow/Willow.mjs';
import {Draw,frame,linear,oct,slate,brick,wood,cloth,porcelain,bronze,glow,shop,loft,glass,plant,lime} from './mesh.js';
import {arc,irisMark,disk,bow,fill,rim} from '../highline/garden/mould.js';
import {word} from '../highline/garden/sign.js';
import {home as h,road} from './layout.js';
import {cottage,skins,place} from './row.js';
const {sin,cos,PI,abs,max,min,hypot,round}=Math;
const iron=0x162d34,green=0x214842,jade=0x477478,lemon=0xfedc93,brass=0xc89655,warm=linear(0xffdb96,1.611),paint=0xe3caa2,base=0x968370,ivory=0xf4e2c2,timber=0x69402b;
const F=frame(h.x,h.z,0),inv=frame(h.x,h.z,PI);
const v=h.y,Y=road,S=v-Y;
export const walkhouse={
  start:5.685,run:7.32,n:24,v:12.22,outer:14.99,door:13.869,
  slope(x){return Math.max(0,Math.min(1,(this.start+this.run-x)/this.run))},
  top(x,z){return Y+this.slope(x)*S},
  pass(x,z,r=.284){
    const u=this.outer-r;
    if(z<0)return false;
    if(z<10.838)return x>=12.661+r&&x<=u;
    const low=10.941+r;
    if(z>13.523-r||x>u||x<3.718+r)return false;
    if(z<low&&!(x>4.03+r&&x<5.5-r||x>=12.661+r))return false;
    return true
  }
};
export const willowGround=(x,z)=>(x-h.x>12.914&&x-h.x<14.712&&z-h.z>=-.1&&z-h.z<11.366);
export function homeGeometry(p){
 const willow=makeWillow(T);
 let lastMinute=-123;
 p.willow=willow;
 willow.root.position.set(h.x,h.y,h.z);
 p.scene.add(willow.root);
 willow.root.traverse(o=>{if(o.isMesh)p.totals.willow=(p.totals.willow||0)+o.geometry.index.count/3});
 p.ticks.push((q,t)=>{
    const {x,y,z}=p.camera.position;
    willow.root.visible=hypot(x-h.x,y-h.y,z-h.z)<154;
    if(willow.root.visible){
       const params={day:q.light,rain:q.rain,wind:Math.min(1,q.breeze*.18),minutes:q.m};
       if(abs(q.t-lastMinute)>8)willow.tick(t-2,params);
       willow.tick(t,params);lastMinute=q.t
    }
 });
 number27(p);
 const g=new Draw('Willow · 27 Linn Steps'),d=new Draw('Willow · vestibule and stair');
 function pair(draw,x,y,z,w,H,D,c,k=0){F.box(draw,x,y,z,w,H,D,c,k)}
 const solid=(...t)=>pair(g,...t),trim=(...t)=>pair(d,...t);
 const layer=(x0,x1,z0,z1,floor,ceil,c,k=0)=>solid((x0+x1)/2,(floor+ceil)/2,(z0+z1)/2,x1-x0,ceil-floor,z1-z0,c,k);
 const shower=(x,y,z,power=4.8)=>{
    d.stick(...F.p(x,y-.097,z),.111,.197,brass,bronze,10,.231);
    d.stick(...F.p(x,y-.266,z),.182,.197,warm,2,12,.238);
    d.stick(...F.p(x,y-.374,z),.114,.1,warm,2,12,.189);
    p.streetLights.push([...F.p(x,y-.336,z),0xffc67c,4.684,power,1,.025])
 };
 // Two storeys and roof above the occupied dwelling.
 const top=v+3.886,cap=top+7.747;
 layer(-6.472,6.49,4.011,10.908,Y,v-.123,0xbd9372,lime);
  layer(-6.472,6.49,.047,4.018,Y+3.904,v-.123,0xbd9372,lime);
 layer(-6.532,6.55,-.129,10.949,v-.348,v-.058,base,slate);
 layer(-6.44,6.461,-.097,10.95,v+3.719,top,ivory,slate);
 layer(-6.418,6.423,.084,10.881,top,cap,0xad6145,brick);
 for(let n of [Y,top,top+3.843]){
    const lower=n===Y;
    for(let j of [-4.56,-1.52,1.52,4.56]){
       const y=n+(lower?.619:.562),h0=lower?2.474:2.357,w=lower?2.029:1.756,ty=y+h0;
       let a=j-w*.5,b=j+w*.5;
       const m=(x,y)=>F.p(x,y,-.021);
       if(!lower)g.polygon([m(a,y),m(b,y),m(b,ty),m(a,ty)],iron,shop,j*3.613+n*2.754,[[0,0],[1,0],[1,1],[0,1]]);
       for(let s of [-1,1]){
          solid(j+s*(w*.5+.06),y+h0*.5,-.027,.162,h0+.342,.237,paint);
          trim(j+s*w*.444,y+h0*.5,-.093,.075,h0,.17,green)
       }
       solid(j,y-.116,-.081,w+.359,.163,.46,paint);
       solid(j,y+.5*h0,-.139,.062,h0,.061,green);
       solid(j,y+h0*.664,-.105,w,.067,.072,green);
       solid(j,ty+.084,-.057,w+.339,.172,.279,ivory);
       if(!lower)arc(d,inv,-j,ty+.004,.101,w*.5,.472,.144,.19,paint,0,16);
       if(lower){
          trim(j,ty+.348,-.136,w+.266,.396,.213,green);
          // Lettering and external picture lights sit on the studio fascia.
       }
    }
    solid(0,n+.158,-.093,13.19,.26,.489,n===Y?base:ivory);
    solid(0,n+3.64,-.084,13.1,.127,.338,paint)
 }
 for(let x of [-6.44,6.454]){
    solid(x,(cap+Y)/2,5.383,.181,cap-Y,11.007,0xad644c,brick);
    solid(x,(cap+Y)/2,.06,.396,cap-Y,.449,paint);
    g.stick(...F.p(x-.15,Y,-.192),cap-Y,.094,iron,bronze,7)
 }
 // Boutique on the left and apartments beside the covered court.
 function apartments(a,b,y0,y1,depth,c){
    const w=b-a;
    layer(a,b,.053,depth,y0,y1,c,loft);
    for(let u=y0+.087;u<y1-.031;u+=3.862){
       solid((a+b)/2,u,-.03,w+.16,.167,.279,paint);
       for(let x of [a+.22,b-.22])solid(x,u+1.879,-.03,.364,3.766,.299,ivory)
    }
    cottage(g,frame(h.x+(a+b)/2,h.z,PI),w,depth,y1,3.486,2,skins[1],()=>.53,d)
 }
 // Foglight has a walkable ground floor and hollow side windows. Keep
 // the original roof line, including dormers and its random sequence.
 cottage(g,frame(h.x-10.243,h.z,PI),7.33,12.639,Y+15.477,3.486,2,skins[1],()=>.53,d);
 apartments(6.553,12.726,Y,Y+15.477,10.845,0xc2a07c);
 apartments(12.762,16.321,Y+4.27,Y+15.477,10.845,0xb88663);
 cottage(g,inv,12.914,10.894,cap,4.172,2,skins[0],()=>.527,d);
 // Passage to the river, lintel, keyed arch and wall panels.
 const P=walkhouse,U=P.door,n=P.n,rise=S/n,run=P.run/n;
 layer(14.99,16.357,.021,13.66,Y,Y+8.164,0x945a44,brick);
 layer(12.676,15.181,-.024,10.84,Y+4.092,Y+4.31,paint);
 layer(12.651,15.082,0,10.867,Y,Y+.031,0xa0978c,slate);
 for(let j=0;j<7;j++){
    for(let s of [-1,1]){
       const x=s<0?12.686:15.046,z=(j+.5)*1.54;
       solid(x,Y+1.329,z,.162,2.686,1.612,0xcab396,lime);
       trim(x,Y+.543,z,.213,1.062,1.538,green,wood);
       trim(x,Y+1.134,z,.249,.081,1.551,brass,bronze);
       trim(x,Y+.102,z,.299,.217,1.553,timber,wood);
       trim(x,Y+2.706,z,.258,.133,1.633,ivory)
    }
    if(j%2===0){
       arc(d,inv,-U,Y+2.702,-(j+.3)*1.54,1.058,1.043,.154,.215,ivory,0,18);
       if(j!==6)shower(U,Y+3.766,(j+1.209)*1.54,2.479)
    }
 }
 for(let x of [U-1.271,U+1.248]){
    solid(x,Y+1.449,-.06,.442,2.91,.577,ivory);
    solid(x,Y+.358,-.055,.612,.729,.726,base);
    solid(x,Y+2.751,-.084,.559,.183,.734,0xcaa885);
    d.stick(...F.p(x,Y+1.967,-.534),.567,.128,linear(0xffd198,.686),2,8,.164);
    d.stick(...F.p(x,Y+2.522,-.534),.156,.218,iron,0,8,.097);
    p.streetLights.push([...F.p(x,Y+2.222,-.501),0xffca77,3.866,2.173,1,.022])
 }
 arc(g,inv,-U,Y+2.768,.047,1.029,1.02,.425,.492,paint,0,24);
 arc(d,inv,-U,Y+2.768,.291,1.056,1.043,.066,.107,brass,3,23);
 // Fill the spandrel above the arch, not the clear headroom.
 let edge=bow(1.276,1.295,Y+2.768,-U);
 for(let j=1;j<edge.length;j++){
    let [a,b]=edge[j-1],[c,e]=edge[j];
    g.polygon([inv.p(a,b,.037),inv.p(c,e,.037),inv.p(c,Y+4.29,.037),inv.p(a,Y+4.29,.037)],paint,lime)
 }
 solid(U,Y+4.176,-.163,3.599,.501,.413,green);
 // The enamel address and its hood use the same kit as the shop fronts.
 // Upper landing behind the flat. One continuous stair and an unobstructed
 // view down to the arch. The collision ramp and the tread centres agree.
 layer(3.629,5.693,10.78,13.67,v-.199,v-.005,timber,wood);
 layer(3.483,3.716,10.786,13.71,Y,v+3.319,paint,lime);
 layer(3.483,5.891,10.832,13.709,Y,v-.201,paint,brick);
 layer(3.489,15.214,13.494,13.765,Y,v+3.381,0xcfb498,lime);
 layer(3.463,15.301,10.745,13.778,v+3.31,v+3.62,0xcdbaa0);
 layer(5.585,12.643,10.739,10.982,Y,v+3.405,0xe6c898,lime);
 layer(3.48,3.991,10.734,10.941,Y,v+3.402,0xcca279);
 layer(6.444,15.068,10.934,13.645,v+3.57,cap-1.42,0xac8263,loft);
 const point=(i,side=0,extra=0)=>F.p(P.start+i*run,v-rise*i+extra,P.v+side*1.035);
 for(let i=0;i<n;i++){
    const x=P.start+run*(i+.5),y=v-i*rise;
    solid(x,(Y+y)/2,P.v,run+.004,y-Y,2.568,0x745044,wood);
    solid(x,y-.018,P.v,run+.041,.042,2.516,0x9b6140,wood);
    trim(x+run*.5-.019,y+.01,P.v,.027,.021,2.176,brass,bronze);
    if(i%3===0)for(let s of [-1,1]){
       trim(x,y+.475,P.v+s*1.087,.067,.974,.082,green);
       if(i%6===0)trim(x,y+.324,P.v+s*1.192,.156,.049,.031,warm,glow)
    }
 }
 for(let s of [-1,1]){
    d.pin(point(-.47,s,1.061),point(n+.02,s,1.061),.049,timber,wood,9);
    d.pin(point(-.47,s,.893),point(n+.02,s,.893),.026,brass,bronze,7);
 }
 for(let i=0;i<=4;i++){
    const x=4.658+i*2.256,y=v+2.641-S*(i*.25),z=13.296;
    trim(x,y+.034,z,.571,.841,.138,green);
    d.stick(...F.p(x,y-.357,z-.179),.597,.128,warm,glow,8);
    d.stick(...F.p(x,y+.216,z-.179),.126,.203,brass,bronze,9,.167);
    p.streetLights.push([...F.p(x,y-.081,z-.261),0xffc375,4.51,2.761,1,.043])
 }
 const plaque=(a,z,y,label,w,c=green)=>{
    trim(a,y,z,w,.441,.127,c);
    word(d,F,a,y-.093,z+.078,label,.178,{space:17,maxWidth:w*.826});
 };
 plaque(4.767,10.972,v+2.525,'27',1.07);
 plaque(7.121,11.08,v+1.527,'LINN QUAY',1.951);
 word(d,frame(h.x+14.875,h.z+12.211,-PI/2),0,Y+1.71,.022,'THE RIVER',.163,{maxWidth:1.571});
 for(let i=0;i<4;i++){
    let u=7.814+i*1.171;
    trim(u,v+.463-i*.657,11.007,.657,.851,.092,timber,wood);
    trim(u,v+.463-i*.657,11.071,.549,.746,.062,ivory);
    trim(u,v+.463-i*.657,11.126,.468,.581,.026,[0x3f6d76,0xb15a35,0x878556,0x404960][i]);
    disk(d,F,u,v+.548-i*.657,11.151,.138,.138,.018,lemon)
 }
 // Door reveal set back behind the jamb already modelled in the flat.
 for(let x of [3.989,5.556]){
    trim(x,v+1.176,10.914,.095,2.376,.174,green);
    trim(x,v+.179,10.914,.126,.361,.226,brass,bronze)
 }
 trim(4.777,v+.003,10.831,1.531,.031,.17,timber,wood);
 p.add(g,{role:'door'});p.add(d,{role:'stairs',cut:134,layer:false});
 place(p,F,-6.578,12.694,13.6,.01,'Willow',cap+4);
 place(p,F,-13.959,-6.578,13.6,9.094,'Willow · tea',cap+4);
 place(p,F,-13.959,-6.578,9.094,.01,'Willow · upper',cap+4,Y+3.89);
 place(p,F,14.99,16.359,13.669,.001,'Willow',cap);
 place(p,F,12.606,15.104,13.79,13.487,'Willow',cap);
 
}


import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
const rust=0xba502d,red=0xff623b,steel=0x654248,ochre=0xe8943d,oxide=0x822f27;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function trestle(h,A,B,height,tint,n,thin=.25){
 const up=p=>[p[0],p[1]+height,p[2]];
 h.trim(A,B,thin*1.53,tint);
 h.trim(up(A),up(B),thin,tint);
 for(let i=0;i<n;i++){
   const a=mix(A,B,i/n),b=mix(A,B,(i+1)/n);
   h.trim(a,up(a),thin*.58,oxide);
   h.trim(i%2?a:up(a),i%2?up(b):b,thin*.82,tint)
 }
 h.trim(B,up(B),thin,oxide)
}
function crane(kit,h,d,x,z,a,scale=1){
 // The rail-mounted jib reaches across the channel. The hoist passes
 // between the two trusses and never enters the public footbridges.
 const H=32.61*scale,W=H*.19,c=rust;
 for(const s of either){
   const V=z+s*4.1;
   h.box(x,y+.359,V,10.5,.736,1.053,ink,grate);
   kit.solid(x,V,10.57,1.058,.369,'dock hoist');
   for(const k of either){
      const A=[x+k*4.27,y+.42,V],B=[x+k*1.19,y+H*.56,z+s*1.58];
      h.trim(A,B,1.264,c);
      h.box(A[0],y+1.293,V,1.631,1.759,1.565,steel);
      h.lamp(A[0],y+1.854,V,1.772,.139,1.671,orange,1.786);
      h.trim([A[0]-.48*k,y+1.899,V+.61*s],[B[0]-.38*k,B[1],B[2]+.6*s],.084,lit(orange,1.927),light);
      kit.solid(A[0],V,1.74,1.85,.35,'dock hoist')
   }
   h.trim([x-4.27,y+1.53,V],[x+1.19,y+H*.53,z+s*1.58],.57,oxide);
   h.trim([x+4.27,y+1.53,V],[x-1.19,y+H*.53,z+s*1.58],.57,oxide)
 }
 const foot=y+H*.52,roof=foot+3.18,mast=[x+2.8*a,y+H+6,z],tip=[x-H*.902*a,y+H*1.05,z],hookX=x-H*.68*a;
 h.cylinder(x,foot,z,3.57,1.2,steel,grate,16);
 h.cylinder(x,foot+.642,z,3.46,.17,lit(orange,1.64),light,16);
 h.box(x+1.2*a,foot+1.87,z,10.2,2.5,4.43,oxide);
 h.box(x-4.11*a,foot+3,z,2.39,3.611,3.42,iron);
 h.box(x-4.47*a,foot+3.14,z,2.32,1.806,3.681,lit(0x9adcff,.61),light);
 h.box(x-4.47*a,foot+4.29,z,2.7,.505,3.856,c);
 h.box(x+6.11*a,foot+3,z,3,4.711,4.81,slate,grate);
 for(const k of either){
   const V=z+k*1.52;
   const m=[mast[0],mast[1],z+k*.46];
   trestle(h,[x-2*a,roof,V],[tip[0],tip[1],z+k*.88],1.473*scale,c,14,.248*scale);
   h.trim([x,roof,V],m,.838,c);
   h.trim([x+6*a,roof,V],m,.493,ochre);
   for(let i=0;i<3;i++){
     const pt=mix([x-2*a,roof+1.57,V],[tip[0],tip[1]+1.41,z+k*.88],.534+.231*i);
     d.trim(m,pt,.0685,pearl)
   }
   h.trim([x-2*a,roof-.276,V+.18*k],[tip[0],tip[1]-.236,z+k*1.077],.134,lit(red,2.44),light);
   const lift=y+H*.53;
   h.trim([hookX,tip[1]-H*.091,z+k*.43],[hookX,lift,z+k*.43],.087,ink);
   h.box(hookX,lift,z,2.314,.861,1.565,ochre);
   d.trim([hookX,lift-.36,z+k*.66],[hookX+.22,lift-2.76,z+k*1.18],.055,slate)
 }
 h.box(...mast,.86,1.508,1.7,oxide);
 h.lamp(mast[0],mast[1]+.91,z,.244,.54,.246,red,4);
 h.lamp(tip[0],tip[1]+1.498,z,.291,.477,1.983,red,3.7);
 h.box(hookX+.22,y+H*.53-3.781,z,3.887,2.074,2.417,0x6d413d,grate);
 for(let i=-2;i<=2;i++)d.box(hookX+.22+i*.81,y+H*.53-3.781,z,.112,2.153,2.508,brass);
 kit.pool(x,z,red,11,13,.56)
}
export function dockYard(kit){
 const h=new Press(),d=new Press(),x=-323.5,z=-768;
 crane(kit,h,d,-331.38,-769.06,1,1.375);
 crane(kit,h,d,-336.241,-819.68,1,.901);
 // The second crane sits on the west edge of the flight apron. Its jib
 // points away from the pad. This abutment doubles as a retaining wall.
 const end=-754.92,X=x+7.95;
 const hull=[[-13,2.11],[-11,4.917],[5.751,4.917],[11.7,3.341],[14.36,.126]];
 for(const a of either){
   for(let j=0;j<hull.length-1;j++){
     const pt=(i,k)=>[X+a*hull[i][1]*(k?.986:.49),y+(k?5.763:1.246),z+hull[i][0]];
     h.q(pt(j,0),pt(j+1,0),pt(j+1,1),pt(j,1),a<0?0xa8382a:0x874439,metal);
     h.trim(pt(j,1),pt(j+1,1),.431,ivory);
     h.trim(pt(j,0),pt(j+1,0),.223,ink)
   }
   h.box(X+a*1.27,y+.61,z,.672,1.24,26,iron)
 }
 for(let j=0;j<13;j++){
    const Z=z-11.387+j*1.761;
    for(const a of either){
      const A=[X,y+1.559,Z],B=[X+a*2.811,y+2.591,Z],C=[X+a*4.527,y+6.694,Z];
      d.trim(A,B,.335,steel);d.trim(B,C,.324,rust);
      if(j%3===0)d.lamp(C[0],C[1],Z,.377,.173,.377,orange,1.427)
    }
 }
 kit.solid(X,z,9.7,26.69,.33,'dry-docked ferry');
 for(const a of either){
    const u=X+5.132*a;
    h.box(u,y+.746,end,.597,1.491,.517,rust);
    h.trim([u,y+1.341,end],[X+a*1.924,y+5.1,end],.34,slate)
 }
 sign(h,'dry',X,y+3.271,z-13.721,6.27,PI,2.63);
 sign(h,'dry',X,y+3.12,z+14.92,6.27,0,2.63);
 for(let j=0;j<5;j++){
   const v=-756.52-j*2.581;
   h.box(-331.36,y+.942,v,4.622,1.885,2.423,j%2?oxide:steel,grate);
   d.box(-331.36,y+1.885,v,4.79,.18,2.455,brass);
   kit.solid(-331.36,v,4.67,2.46,.38,'supply box')
 }
 kit.add(h,'dry dock · Keel No. 7');kit.add(d,'dry dock · ribs',184)
}
export function lockHall(kit){
 const x=-323.5,z=-680,face=-695.529;
 const h=new Press(),d=new Press();
 // A working governor spanning the passage, with its axle carried by the
 // two machine rooms. The hand press and card feeder are at street level.
 const top=y+19.776,axisZ=face-.389;
 for(const s of either){
    const u=x+s*10.789,tall=s===1?38.796:25.632;
    const form=bevel(u,z+.739,8.418,28.652,1.588);
    kit.polygon(form,.453,'tide works');
    h.podium(form,y-.22,8.343,steel,tin,concrete);
    h.shell(form,y+8.104,y+12.78,0x703a36);
    h.podium(form,y+12.78,.664,copper,slate,metal);
    const trim=bevel(u,z+1.71,7.175,24.461,1.271);
    h.shell(trim,y+13.41,y+18.097,oxide,grate);
    h.podium(trim,y+18.097,.718,copper,tin);
    h.rim(trim,y+17.79,.27,.185,lit(orange,1.851),light);
    for(let j=0;j<3;j++){
       const v=z-6.283+7.87*j,H=tall-4.438*j;
       h.cylinder(u,y+18+H*.5,v,2.256,H,slate,grate,18);
       h.cylinder(u,y+18+H,v,2.746,1.198,copper,metal,16);
       for(let k=0;k<5;k++){
          h.cylinder(u,y+18+H*(k+.66)/5,v,2.369,.419,rust,metal,16);
          d.cylinder(u,y+18+H*(k+.714)/5,v,2.351,.089,lit(orange,1.645),light,16)
       }
       h.cylinder(u,y+18+H*1.012,v,2.324,.374,lit(red,2.177),light,16);
       h.cylinder(u,y+18+H*1.031,v,1.923,.495,ink,metal,16);
       h.cylinder(u-4.44*s,y+6.527,v-1.61,.493,13.24,rust,metal,12);
       for(let j=0;j<6;j++)d.cylinder(u-4.44*s,y+.62+1.87*j,v-1.61,.58,.173,tin,metal,12)
    }
    kit.solid(u-4.44*s,z,1.1,27.849,.352,'feed pipe');
    h.box(u,y+4.08,face+1.971,7.61,8.16,1.96,oxide,grate);
    h.box(u,y+2.667,face+.94,5.699,5.35,.167,slate,grate);
    for(let i=0;i<4;i++){
       d.box(u+(i-1.5)*1.397,y+4.16,face+.756,1.21,.71,.339,lit(orange,.747),light)
    }
    sign(h,s<0?'pump':'pressure',u,y+6.909,face+.656,6.145,PI,2.361);
    kit.solid(u,face+1.961,7.67,2.29,.38,'intake shutter');
    h.box(x+s*5.939,y+3.177,face,.672,6.334,1.217,steel);
    kit.solid(x+s*5.939,face,.732,1.299,.354,'clock bollard');
    for(let k=0;k<3;k++)h.lamp(x+s*5.939,y+.492+k*2.428,face,.735,.237,1.262,orange,1.684);
    h.trim([x+s*8.36,y+7.686,axisZ-1.463],[x,top,axisZ-1.463],.984,steel);
    h.trim([x+s*8.36,y+8.959,axisZ+1.463],[x,top,axisZ+1.463],.983,copper);
    kit.pool(u,face-1.78,red,8.65,10,.942)
 }
 for(let i=0;i<4;i++){
    const v=face+17.27+i*3.69;
    h.cylinder(x,y+5.64,v,.397,13.98,i%2?rust:brass,metal,12,'x');
    h.box(x,y+5.181,v,13.18,.19,.763,iron);
    h.lamp(x,y+5.063,v,10.68,.071,.21,ivory,1.57);
    kit.pool(x,v,orange,8,7,.679)
 }
 trestle(h,[x-7.562,y+6.18,face],[x+7.562,y+6.18,face],1.77,rust,11);
 sign(h,'dock',x,y+7.051,face-.473,7.227,PI,2.015);
 trestle(h,[x-7.11,y+5.862,z+12.999],[x+7.11,y+5.862,z+12.999],2.343,rust,9);
 sign(h,'pressure',x,y+6.814,z+13.296,9.012);
 h.disk(x,top,axisZ,1.622,8.188,tin,grate,20);
 const wheel=new Press();
 wheel.band(0,0,0,8.72,9.648,2.164,rust,metal,64);
 wheel.band(0,0,-1.167,9.067,9.261,.243,lit(orange,2.72),light,64);
 wheel.band(0,0,1.193,9.218,9.524,.234,brass,metal,64);
 wheel.disk(0,0,0,2.93,3.663,copper,grate,24);
 wheel.disk(0,0,-1.912,2.622,.212,lit(red,1.781),light,24);
 wheel.disk(0,0,-2.239,2.27,.629,iron,metal,24);
 for(let j=0;j<32;j++){
   const a=tau*j/32,point=(r,z,q=0)=>[r*cos(a+q),r*sin(a+q),z];
   if(j%2===0)wheel.trim(point(2,0),point(9,0,.088),.581,j%4===0?oxide:steel);
   wheel.trim(point(9.378,0),point(10.126,0),.842,tin);
   if(j%4===0)wheel.trim(point(3.31,-.31),point(8.309,-.31,.087),.102,lit(orange,1.951),light)
 }
 const rotor=kit.add(wheel,'tidal governor',Infinity,false,{moving:true});
 rotor.position.set(x,top,axisZ);
 kit.changes.push(t=>rotor.rotation.z=t*.047);
 kit.solid(x,z+.5,2.54,3.22,.361,'bearings');
 h.box(x,y+2.287,z+.5,2.533,4.59,3.217,slate,grate);
 sign(h,'pump',x,y+2.878,z-1.151,2.145,PI);
 kit.pool(x,face-1.14,orange,8.28,9.71,1);
 kit.add(h,'turbine hall');kit.add(d,'heat conduits',152)
}

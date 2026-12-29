// Quiet, reversible river launch. Feet go on the teak deck; oiled rails
// stay below eye level. A low central saloon fits under White Elm bridge.
import {Draw,linear,frame,oct,expand,edgeLoop,solid,sides,chord,ring,belt,wood,slate,glass,bronze,cloth,glow,porcelain,plant} from './mesh.js';
import {word} from '../highline/garden/sign.js';
import {piers,navigation,deckMotion,cruiseTime} from './channelrun.js';
import {road as Y} from './layout.js';
const {sin,cos,PI,abs,ceil,round,min,max}=Math;
const ivory=0xf0ddba,hull=0x0c3c43,algae=0x2b5959,blue=0x132830,oil=0x312a29,sage=0x66735c,teak=0x8c5233,ash=0xbb8762;
const metal=0xb78f53,cast=0x3e4644,letter=0xf4d394;
const warm=linear(0xffc274,1.98),soft=linear(0xffe3b1,.972),red=linear(0xf9492a,1.862);
const landing=1.032;
function fence(g,A,B,y,r=.051,h=.982,lit=0){
 const f=chord(A,B),n=ceil(f.len/1.375);
 for(let i=0;i<=n;i++)g.stick(...f.p(i*f.len/n,y),h,r,i===0||i===n?metal:blue,49,8,r*.79);
 g.beam(A,B,y+h,.075,.091,ash,wood);
 for(let v of [.31,.68])g.beam(A,B,y+h*v,.026,.029,metal,bronze);
 if(lit)g.beam(A,B,y+h-.073,.024,.047,soft,glow)
}
function stop(p,k,i){
 const {F,tag}=k;
 const g=new Draw(tag+' · water stairs'),d=new Draw(tag+' · lettering');
 const wall=frame(F.x,F.z,F.a),S=Y+.012,h=landing;
 const stamp=(f,x,v,w,y,H,c,m,j=.165)=>f.box(g,x,y+H*.5,v,w,H,j,c,m);
 const B=(u,y,v,w,H,b,c,m=49)=>F.box(g,u,y,v,w,H,b,c,m);
 const deck=oct(...F.at(0,-4.341),16.61,2.48,.484,F.a);
 solid(g,deck,.292,h-.047,hull,49,ash);edgeLoop(g,deck,.487,.096,.067,metal,bronze);
 edgeLoop(g,deck,.9,.059,.124,ivory,porcelain);
 for(let j=-4;j<=4;j++)F.box(g,0,h-.051,-4.332+j*.241,16.058,.102,.229,j%3===0?ash:0xa87353,wood);
 const head=frame(...F.at(0,-.05),F.a);
 for(let s of [-1,1]){
    for(let u of [2.342,6.53]){
       const [x,z]=F.at(s*u,-3.537);
       g.stick(x,-1.1,z,h+1.697,.193,blue,49,12,.207);
       g.stick(x,h+.517,z,.114,.209,metal,48,12);
       g.stick(x,h+.642,z,.079,.145,warm,glow,12)
    }
    for(let r of [3.24,7.043]){
       const A=F.p(s*r,h-.039,-5.631);
       g.stick(A[0],.082,A[2],.932,.157,oil,49,9);
       g.stick(A[0],.814,A[2],.079,.163,ivory,49,9)
    }
    fence(g,F.at(s*8.032,-4.976),F.at(s*8.032,-3.491),h);
    fence(g,F.at(s*7.994,-3.437),F.at(s*2.06,-3.437),h);
    fence(g,F.at(s*7.913,-5.306),F.at(s*1.514,-5.306),h,.041,.842,1);
    // Twin rectangular uprights on granite shoes. The platform is outside
    // the clear pedestrian strip so cyclists and walkers can still pass.
    const x=2.001*s;
    B(x,S+.028,-.241,.679,.39,.716,0x52493e);
    B(x,S+1.95,-.234,.348,3.906,.382,hull);
    for(let side of [-1,1]){
       B(x+.141*side,S+1.973,-.035,.037,3.72,.082,metal,48);
       B(x+.151*side,S+1.6,-.443,.038,2.891,.044,metal,48)
    }
    B(x,S+2.102,-.039,.085,2.59,.055,soft,glow);
    B(x,S+4.022,-.227,.281,.22,.241,metal,48);
    B(x,S+4.188,-.227,.224,.198,.197,warm,glow);
    const [u,v]=F.at(x,-.414);
    p.streetLights.push([u,S+2.18,v,0xffc372,6.185,2.747,0,.074])
 }
 // The full rusticated stair has the same fall as the physical berth.
 const N=13,step=(S-h)/N,unit=3.496/N;
 for(let j=0;j<N;j++){
    let top=S-j*step,z=-.097-(j+.5)*unit;
    B(0,(top+h-.293)*.5,z,3.791,top-h+.293,unit+.002,0x867963,slate);
    B(0,top+.024,z,3.87,.051,unit-.008,j%3===0?0xb3a48f:0xa69479,slate);
    B(0,top-.025,z-unit*.468,3.56,.026,.071,soft,glow)
 }
 for(let s of [-1,1]){
    const x=1.773*s;
    for(let j=0;j<=N;j+=2)g.stick(...F.p(x,S-j*step,-.168-j*unit),.972,.052,metal,bronze,7);
    for(let l of [.291,.94])g.truss(F.p(x,S+l,-.16),F.p(x,h+l,-3.646),.076,l>.9?.092:.048,l>.9?ash:metal,wood)
 }
 B(0,S+3.318,-.246,4.361,1.17,.417,algae);
 B(0,S+3.939,-.252,4.511,.149,.646,metal,48);
 B(0,S+2.708,-.245,4.461,.087,.53,metal,48);
 B(0,S+2.646,-.265,3.553,.047,.265,soft,glow);
 for(let s of [-1,1])B(0,S+3.299,-.248+s*.212,4.053,.923,.034,blue);
 for(let [f,a]of [[wall,-.011],[frame(...F.at(0,-.485),F.a+PI),.015]]){
    word(d,f,0,S+3.467,a,tag,.292,{space:35,face:letter,depth:.036});
    word(d,f,0,S+3.051,a,'RIVER   /   02',.149,{space:16,face:0xc0dcd3,depth:.029});
 }
 const gate=p.group(tag+' · landing gate'),v=new Draw(tag+' · gate');
 gate.position.set(...F.p(-1.755,S,-.214));gate.rotation.y=F.a;
 for(let y of [.279,1.068])v.box(1.765,y,0,3.589,.073,.092,y>.5?metal:blue,49);
 for(let j=0;j<17;j++)v.box(.078+.211*j,.672,0,.023,.757,.029,blue,49);
 v.box(1.738,.724,.044,.43,.442,.069,hull,49);v.box(1.738,.81,.087,.248,.079,.041,warm,glow);
 p.add(v,{parent:gate,role:'lock',cut:239,layer:false});
 p.add(g,{role:'landing stairs',cut:1761});
 p.add(d,{role:'water letters',cut:189,cast:false,layer:false});
 return gate
}
function launch(p){
 const root=p.group('Riverbus · Willow / Dune');
 const g=new Draw('Salamander · enamel and larch'),d=new Draw('Salamander · fittings'),v=new Draw('Salamander · cabin windows');
 // Bilaterally symmetric fan-tail bow and stern; neither has to swing
 // across the landing. The canopy narrows to open sightlines at both ends.
 const outline=[];
 for(let s of [-1,1]){
    for(let i=0;i<=18;i++){
       const a=PI*i/18;
       outline.push([-s*2.401*cos(a),s*(5.421+3.206*sin(a))])
    }
 }
 let D=outline;
 const row=(r,q,t)=>D.map(([x,z])=>[x*r,z*q]);
 for(let [l,h,w,r,a,b,c,t]of [[-.621,.131,.758,.884,.94,.964,0x242623,49],[.131,.238,.94,.964,.957,.969,0x964137,49],[.238,.862,.957,.969,1,1,hull,49],[.862,.938,1,1,1.009,1.001,metal,48],[.938,1.016,1.009,1.001,.995,.999,ivory,49]])
    belt(g,row(w,r),row(a,b),l,h,c,t);
 g.cap(row(.997,1),1.012,teak,wood);
 edgeLoop(g,D,.672,.131,.173,0x28272a,49);
 edgeLoop(g,D,.806,.057,.042,soft,glow);
 for(let i=-9;i<=9;i++){
    const z=5.387+3.18*Math.sqrt(1-((abs(i)+.547)*.239/2.421)**2);
    g.box(.239*i,1.03,0,.231,.038,2*z,i%5===0?0x935734:i%3===0?0xad744e:0xa06a45,wood)
 }
 const house=oct(0,0,3.878,8.622,1.008);
 solid(g,house,1.034,1.616,hull,49,0x71544b);
 g.cap(house,1.62,teak,wood);
 const roof=expand(house,1.084);
 solid(g,roof,3.201,3.422,ivory,49,0x2f6461);
 edgeLoop(g,roof,3.262,.083,.079,metal,48);
 edgeLoop(g,house,1.561,.075,.089,metal,48);
 edgeLoop(g,house,3.142,.076,.102,soft,glow);
 for(let [a,b,n] of sides(house)){
    const f=chord(a,b),k=ceil(f.len/1.776);
    for(let j=0;j<k;j++){
       const p0=f.at(f.len*j/k),p1=f.at(f.len*(j+1)/k);
       g.box(p0[0],2.429,p0[1],.093,1.642,.089,metal,48,f.a);
       v.face(p0,p1,1.602,3.217,0x486771,35);
       d.beam(p0,p1,2.821,.029,.058,blue,49)
    }
 }
 for(let s of [-1,1]){
    for(let i=0;i<4;i++){
       const z=(i-1.5)*1.686;
       g.box(1.296*s,1.86,z,.613,.173,1.621,0xab714c,cloth);
       g.box(1.581*s,2.095,z,.152,.596,1.62,0x6e917c,cloth)
    }
    g.box(1.491*s,3.147,0,.151,.096,6.395,soft,glow);
    g.box(s*1.322,3.5,0,.678,.173,5.833,blue,49);
    for(let j=-5;j<=5;j++)d.box(s*1.322,3.593,j*.499,.619,.023,.044,cast,bronze);
    for(let [a,b] of [[1.247,5.562],[-5.562,-1.247]])fence(g,[s*2.308,a],[s*2.308,b],1.038,.039,.917);
    let last=null;
    for(let j=0;j<=32;j++){
       const a=j*PI/32,x=-2.298*cos(a),z=s*(5.553+2.876*sin(a));
       if(last){
          for(let [y,w,h,c,t]of [[1.158,.139,.19,ivory,49],[1.351,.032,.026,metal,48],[1.633,.026,.024,metal,48],[1.892,.062,.041,metal,48],[1.957,.138,.078,teak,wood],[1.847,.019,.019,linear(0xffc583,.408),glow]]){
             g.beam(last,[x,z],y,h,w,c,t)
          }
       }
       if(j%4===0){
          g.stick(x,1.06,z,.897,.043,metal,48,10,.037);
          for(let y of [1.148,1.729,1.901])d.stick(x,y,z,.045,.061,metal,bronze,10)
       }
       last=[x,z]
    }
    const sign=frame(0,4.315*s,s>0?0:PI);
    sign.box(g,0,3.11,.048,1.793,.344,.082,hull,49);
    word(d,sign,0,3.083,.093,'L I N N   /   0 2',.131,{face:0xf6cc83,depth:.027,space:11});
    for(let u of [-1,1]){
       g.box(1.743*u,1.352,5.997*s,.669,.547,.904,algae,49);
       g.box(1.743*u,1.639,5.997*s,.695,.071,.923,ash,wood);
       g.stick(1.798*u,1.708,5.95*s,.153,.092,metal,bronze,12);
       g.stick(1.798*u,1.861,5.95*s,.114,.097,u*s<0?red:warm,glow,12,.079)
    }
    const x=.937*s;
    for(let j=0;j<4;j++){
       const y=3.434+j*.111;
       g.box(0,y,2.853*s,1.169-j*.156,.094,.663,metal,49)
    }
    g.box(0,3.837,2.853*s,.76,.107,.563,warm,glow)
 }
 p.add(g,{parent:root,role:'launch',cast:false});
 p.add(d,{parent:root,role:'fittings',cast:false,layer:false});
 p.add(v,{parent:root,role:'ferry glass',panel:true,cast:false,layer:false});
 return root
}
export function waterbus(p){
 const gates=piers.map((k,j)=>stop(p,k,j));
 const boat=launch(p);
 let o=navigation(0),trip;
 const park=i=>{o=navigation(0,!i);trip=null};
 p.ferry={boat,park,get current(){return o},get trip(){return trip},sail(t,out){
    o=navigation(t,out);trip={seconds:t,out};return o
 }};
 p.ticks.push((q,t)=>{
    const {x,y,z,a,pitch,roll}=deckMotion(o,t);
    boat.position.set(x,y,z);
    boat.rotation.set(pitch,a,roll,'YXZ');
    boat.visible=p.camera.position.distanceToSquared(boat.position)<1640**2;
    for(let j=0;j<2;j++){
       const k=piers[j],r=trip?.seconds??-1;
       const u=trip&&(trip.out?0:1)===j?r:trip?cruiseTime-r:-1;
       gates[j].rotation.y=k.F.a+max(0,min(1,u/.761,(1.877-u)/.548))*1.55
    }
    const data=p.water.surface.material.uniforms;
    data.traffic.value.set(x,z,...o.wake);data.engines.value=o.speed;
 })
}

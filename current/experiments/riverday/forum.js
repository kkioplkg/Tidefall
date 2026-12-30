import {Draw,linear,rng,frame,ring,oct,expand,chord,sides,edgeLoop,solid,slate,glass,bronze,wood,brick,lime,glow,grass,shop,loft,plant,titan,street,rect,pave} from './mesh.js';
import {windowClock} from './clock-window.js';
import {word} from '../highline/garden/sign.js';
import {irisMark,arc,disk} from '../highline/garden/mould.js';
import {arcBoard,lathe,ellipsoid,band,oval} from '../highline/detail.js';
import {road,route,banks,meridian as M,link} from './layout.js';
import {house,place,make,finish,cottage,skins} from './row.js';
import {panel,floorplate,rail,garden,chimney} from './spirekit.js';
const {PI,sin,cos,atan2,abs,min,max,round,hypot,floor}=Math,T=PI*2;
const y=road,corn=0xdcc4a3,stone=0xc3b095,brown=0x8d6754,cream=0xe3d2b6,white=0xfdf0d8,tile=0x47555d,red=0x95523a,green=0x476c64,pine=0x34695f,coal=0x1d343b,ink=0x32434c,brass=0xc09963;
const backlight=linear(0xffb360,1.972),fire=linear(0xffce8a,.979),filament=linear(0xffdd9c,.634);
const sub=(F,x,z,a=0)=>frame(...F.at(x,z),F.a+a);
export const places={
  hall:frame(-76,-692,-.771),
  chimes:frame(35,-578,-.369),
  hallfront:frame(-38,-614,-.768),
  depot:frame(102,-489,-.631),
  rooms:frame(94,-724,-.182)
};
function dome(g,x,z,B,r,tall,R=0){
 const skirt=[[0,1.131],[.651,1.131],[1.418,1.014],[2.337,.993],[2.682,1.028],[tall+2.01,.963],[tall+2.342,1.096],[tall+2.914,1.095],[tall+3.256,.965]];
 for(let j=1;j<skirt.length;j++){
    let [h,w]=skirt[j-1],[b,u]=skirt[j];
    g.stick(x,B+h,z,b-h,w*r,j===5?0x645a47:j===4?ink:j===7?white:stone,j===5?loft:0,64,r*u)
 }
 for(let i=0;i<24;i++){
    const a=i*T/24,R=r*.999;
    const m=frame(x+R*sin(a),z+R*cos(a),a);
    m.box(g,0,B+tall*.5+2.22,0,.372,tall,.641,cream);
    if(i%2===0)m.box(g,0,B+2.908,0,.343,1.76,.656,fire,glow)
 }
 const H=B+tall+3.19;
 const steps=r>10?24:18;
 const P=Array.from({length:steps+1},(_,i)=>{
    let q=i/steps*T*.239;
    return [cos(q),1.182*sin(q)]
 });
 for(let j=1;j<P.length;j++){
    let [u,h]=P[j-1],[v,b]=P[j];
    const start=g.n.length;
    g.pin([x,H+r*h,z],[x,H+r*b,z],r*u,j===1?0x4c6157:0x41645c,49,r>10?108:72,r*v,false);
    for(let i=start;i<g.n.length;i+=3){
       const nx=g.p[i]-x,ny=(g.p[i+1]-H)/(1.182*1.182),nz=g.p[i+2]-z;
       const m=1/Math.hypot(nx,ny,nz);
       g.n[i]=nx*m;g.n[i+1]=ny*m;g.n[i+2]=nz*m
    }
 }
 for(let i=0;i<18;i++){
    let a=T*i/18+.0873;
    const at=([u,h])=>[x+sin(a)*r*u,H+r*h,z+cos(a)*r*u];
    for(let j=1;j<P.length;j++)g.truss(at(P[j-1]),at(P[j]),.129,.156,i%3?0x7a8164:0xbba070,bronze)
 }
 let A=H+1.134*r;
 for(let [h,d,u,v,c,m] of [[0,.733,.214,.162,brass,3],[.689,2.774,.141,.138,0x4f6c6b,0],[3.411,.54,.192,.13,brass,3],[3.928,3.011,.135,.012,pine,49],[6.863,2.131,.014,.01,brass,3]]){
    g.stick(x,A+h,z,d,u*r,c,m,12,r*v)
 }
 g.stick(x,A+4.648,z,.829,.246,fire,glow,9,.172);
 for(let j=0;j<8;j++){
    g.stick(x+.1237*r*sin(j*PI/4),A+.896,z+.1237*r*cos(j*PI/4),2.37,.19,fire,glow,5)
 }
}
function colonnade(p,g,d,F,W,h,n,kind=0){
 const bay=W/n,col=kind?stone:corn;
 const H=y+h;
 const fill=(u,v,w,t,depth,c,k=0,r=0)=>F.box(g,u,v,r,w,t,depth,c,k);
 for(let j=0;j<n;j++){
    const u=-W*.5+bay*(j+.5),L=u-bay*.5,U=u+bay*.5;
    let r=-2.74;
    F.box(g,u,y+.5*h,r,bay+.004,h,.7,ink,glass);
    F.box(g,u,y+.559*h,r+.485,bay*.844,.07,.449,brass,bronze);
    F.box(g,u,y+.46*h,r+.528,.087,.836*h,.576,green);
    if(j%2===0)p.streetLights.push([...F.p(u,y+.664*h,-1.284),0xffb957,6.66,4.347,1,.036]);
    F.box(d,u,y+h*.873,-1.392,bay*.435,.227,.167,fire,glow);
    if(!kind)arc(d,F,u,y+h*.575,-.132,bay*.413,h*.289,.564,.694,corn,0,12);
    for(let x of j===n-1?[L,U]:[L]){
       const [a,b]=F.at(x,-.04);
       g.stick(a,y,b,.651,.618,col,0,8,.568);
       g.stick(a,y+.637,b,h-.962,.468,col,0,10,.377);
       g.stick(a,H-.366,b,.37,.487,col,0,10,.764);
       d.stick(a,y+.773,b,.151,.497,brass,bronze,10);
       d.stick(a,H-.644,b,.072,.531,brass,bronze,10);
    }
 }
 fill(0,H+.381,W+1.741,.879,4.861,stone,lime,-1.291);
 fill(0,H+.71,W+2.072,.214,4.941,cream,slate,-1.316);
 fill(0,H+.042,W+.806,.117,4.311,filament,glow,-1.351)
}
function portico(p,g,d){
 const F=places.hall;
 // The tidal library was built in stages. The two reading rooms share a
 // later copper rotunda; a covered public path remains beneath them.
 const ceiling=y+27.728;
 const G=(...t)=>F.box(g,...t);
 G(0,y+14.817,0,104.2,29.634,35.714,0xac8566,loft);
 place(p,F,-52.32,52.32,-17.91,18.198,'Linn Library',ceiling+7.8);
 G(0,y+1.439,0,106.3,2.855,36.6,stone,lime);
 for(let h of [9.346,25.775,29.878])G(0,y+h,0,106.574,.712,36.422,cream);
 G(0,y+30.601,0,105.136,1.104,35.84,0x495156,slate);
 for(let s of [-1,1]){
    const u=s*42.238;
    G(u,y+17.064,.81,23.126,34.121,38.935,0xb29076,47);
    G(u,y+34.119,.81,23.839,1.086,39.479,cream);
    G(u,y+34.974,.81,23.393,.724,39.221,green,slate);
    for(let j=-2;j<=2;j++)G(u+4.264*j,y+17.347,20.548,.681,33.174,.723,stone,lime);
    let [x,z]=F.at(u,9.631);
    dome(g,x,z,y+34.294,5.146,2.317);
    const v=F.at(u,17.196);
    p.streetLights.push([v[0],y+12.314,v[1],0xffc678,13.81,8.35]);
    G(u,y+5.481,19.565,20.685,9.97,1.714,0x6f4735,wood)
 }
 G(0,y+21.134,0,42.77,42.267,38.082,0xb7a983,47);
 G(0,y+42.62,0,44.221,1.37,38.81,cream);
 dome(g,...F.at(0,-2.53),y+43.117,16.449,4.218);
 const f=sub(F,0,23.676);
 for(let j=-4;j<=4;j++){
    const [x,z]=f.at(j*4.902,0);
    g.stick(x,y+7.673,z,24.44,.87,corn,0,12,.717);
    g.stick(x,y+31.966,z,1.881,.717,cream,0,12,1.372)
 }
 colonnade(p,g,d,f,39.21,8.113,8);
 f.box(g,0,y+34.326,-2.414,44.106,2.568,8.813,cream);
 f.box(g,0,y+34.38,2.055,41.297,1.832,.287,green);
 word(d,f,0,y+33.984,2.22,'THE  RIVER  LIBRARY',.862,{maxWidth:34.88,space:22,face:filament,depth:.071});
 const top=y+35.73;
 g.polygon([f.p(-22.51,top,1.907),f.p(22.51,top,1.907),f.p(0,top+6.24,1.907)],cream);
 for(let s of [-1,1])g.truss(f.p(s*22.5,top,1.931),f.p(0,top+6.4,1.931),.777,.567,brass,bronze);
 irisMark(d,f,0,top+2.181,2.143,1.561,brass);
 p.props.push(...[-4,-3,-2,-1,0,1,2,3,4].map(j=>({x:f.at(j*4.902,0)[0],z:f.at(j*4.902,0)[1],r:.799})))
}
function bell(p,g,d){
 const F=places.chimes;
 const X=F.x,Z=F.z;
 const base=oct(X,Z,19.561,19.561,2.139,F.a);
 windowClock(p,F,base,g);
 place(p,F,-9.884,9.884,-9.884,9.884,'Town clock',y+75.35);
 for(let j=0;j<4;j++){
    const T=sub(F,0,0,j*Math.PI/2);
    for(let s of [-1,1]){
       T.box(g,s*7.13,y+21.006,9.728,1.064,41.932,.964,stone,lime);
       T.box(g,s*6.531,y+19.08,10.113,.286,38.03,.272,cream)
    }
 }
 for(let h of [.64,8.526,28.426,39.929,50.14])edgeLoop(g,base,y+h,.782,1.047,cream,slate);
 solid(g,expand(base,.991),y+40.23,y+50.336,0x405053,slate);
 for(let j=0;j<4;j++){
    const T=sub(F,0,0,j*Math.PI/2),v=y+45.17;
    disk(g,T,0,v,9.78,4.23,4.23,.49,brass,bronze,36);
    disk(g,T,0,v,10.094,3.739,3.739,.258,filament,2,36);
    for(let i=0;i<12;i++){
       const a=i*Math.PI/6;
       d.pin(T.p(3.1*sin(a),v+3.1*cos(a),10.26),T.p(3.557*sin(a),v+3.557*cos(a),10.26),.104,coal,0,5)
    }
    let ctrl=new Draw('Linn · clock hands');
    for(let k=0;k<2;k++){
       const w=k?.163:.227,L=k?2.984:2.137;
       ctrl.box(0,(L-.469)*.5,0,w,L+.469,.123,coal);
       const hand=p.add(ctrl,{role:'hands',cast:false,layer:false});
       hand.position.set(...T.p(0,v,10.378+k*.14));
       hand.rotation.order='YXZ';hand.rotation.y=T.a;
       p.ticks.push(q=>{hand.rotation.z=-2*PI*q.m/(k?60:720)});
       ctrl=new Draw('Linn · minute hand')
    }
 }
 dome(g,X,Z,y+50.727,8.23,10.198);
}
function market(p,g,d){
 const F=places.depot;
 // A covered departure hall with a shallow barrel roof.
 const W=102.181;
 const A=sub(F,0,20.1);
 F.box(g,0,y+8.986,-1.8,W,17.963,36,0xaa7051,loft);
 place(p,F,-W*.5,W*.5,-19.836,16.314,'Arcade of tides',y+23.61);
 colonnade(p,g,d,A,W,7.417,17);
 for(let i=-2;i<=2;i++){
    const w=W/5;
    F.box(g,i*w,y+11.963,16.316,w-.44,6.17,.631,0x514338,glass);
    for(let u=-3;u<=3;u++)F.box(d,i*w+u*w*.142,y+12.333,16.826,.133,6.53,.227,cream);
    F.box(g,i*w,y+16.294,16.611,w-.147,.743,.969,stone);
    for(let end of [-1,1])F.box(g,(i+end*.499)*w,y+9.287,16.644,.741,18.561,1.044,corn)
 }
 word(d,A,0,y+7.626,.873,'L I N N    E X C H A N G E',.476,{space:19,maxWidth:23.589,depth:.056});
 for(let j=0;j<15;j++){
    const top=t=>[(-.5+cos(t*PI))*18.14+8,18.467+5.61*sin(t*PI)];
    let [a,H]=top(j/15),[b,K]=top((j+1)/15);
    g.polygon([F.p(-W/2,y+H,a),F.p(W/2,y+H,a),F.p(W/2,y+K,b),F.p(-W/2,y+K,b)],green,49);
    for(let i=-4;i<=4;i++)g.truss(F.p(W*i/8,y+H,a),F.p(W*i/8,y+K,b),.239,.246,brass,bronze)
 }
 for(let j=0;j<18;j++)p.props.push({x:A.at((j/17-.5)*W,0)[0],z:A.at((j/17-.5)*W,0)[1],r:.569})
}
export function forum(p){
 const g=new Draw('Linn · library and exchange'),d=new Draw('Linn · civic detail');
 portico(p,g,d);bell(p,g,d);market(p,g,d);
 p.add(g,{role:'forum'});p.add(d,{role:'library',cut:396});
}


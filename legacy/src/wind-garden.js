// Wind instruments assembled from the film left over after the April
// regatta. Every feather folds around the same shaft as the bearing.
// Apart from the castings and stems, all the movement is in the vertex
// shader, with no new per-bird renderer objects.
import {pocket} from './shore-meadow.js';
import {Press,metal,brass,copper,light,lit,irisBloom,irisLeaf} from './north-engine.js';
import {stamp,stream} from './north-plan.js';
import {windPins} from './terrace-plan.js';

const {sin,cos,abs}=Math;
const lime=0x8fceb2,almond=0xffdf9d,citrus=0xf8a24b,linen=0xfff3ce,steel=0x304047;
const foil=62,edge=63;
// q is the signed distance from the hinge, u points down the beak.
// The pair q,v is passed to the GPU in metres.
function bird(kit,h,d,pin,at){
 const {scale:s,height:r,n}=pin;
 const [x,Y,z]=at;
 const y=Y+r,blue=n%4===3;
 const pal=blue?[0x77bfb3,0x9ce7db,0xe5ffff,0x375061]:[0xfb9952,0xffcb71,0xffedb5,0x723b39];
 const forward=(q,u,v)=>[x+s*(.8*q-.6*u),y+s*v,z+s*(-.6*q-.8*u),s*q,s*v];
 const pos=(...a)=>forward(...a).slice(0,3);
 const sheet=(col,k,...pts)=>{
   const i=h.v.length/3;
   for(const [x,y,z,q,v] of pts)h.point([x,y,z],col,k,q,v);
   h.f.push(i,i+1,i+2);
   if(pts.length>3)h.f.push(i,i+2,i+3)
 };
 // Stepped brass tube, bearing, and two forks to carry the weight
 // without requiring a rigid central panel.
 h.cylinder(x,Y+r*.477-.053,z,.032*s,r*1.047+.122,brass,metal,7);
 d.cylinder(x,Y+r*.226,z,.056*s,r*.627,steel,metal,10);
 for(const [f,j] of [[.539,.074],[.564,.057],[.825,.059],[.85,.043]]){
    d.cylinder(x,Y+r*f,z,s*j,.026,copper,metal,10);
 }
 d.cylinder(x,Y+.798*r,z,.048,.08,lit(blue?lime:almond,.88),light,9);
 h.trim(pos(0,-.296,0),pos(0,.454,0),.105*s,steel);
 h.trim(pos(0,-.107,-.225),pos(0,.267,0),.051*s,brass);
 h.trim(pos(0,0,-.242),pos(0,-.216,0),.038*s,brass);
 h.sphere(x,y-.042,z,.133*s,copper,metal,7,.816,1);
 for(const side of [-1,1]){
   const put=(q,u,v=0)=>forward(side*q,u,v);
   const fixed=(q,u,v=0)=>pos(side*q,u,v);
   const A=put(0,.299),B=put(0,-.194);
   const knuckle=put(.476,.399,.045),ridge=put(.441,.228,.079);
   const elbow=put(.342,-.1,-.037),notch=put(.541,.098,-.024);
   const wing=put(.985,.014,.113),tip=put(1.236,-.371,.233);
   sheet(pal[2],foil,A,knuckle,ridge);
   sheet(pal[1],foil,A,ridge,B);
   sheet(pal[0],foil,ridge,elbow,B);
   sheet(pal[1],foil,elbow,notch,ridge);
   sheet(pal[2],foil,knuckle,wing,ridge);
   sheet(pal[0],foil,wing,tip,ridge);
   sheet(pal[1],foil,tip,notch,ridge);
   sheet(pal[3],foil,tip,put(.64,.016,-.027),notch);
   sheet(pal[3],foil,elbow,put(.513,-.014,-.037),notch);
   // Polished leading edge. It follows the bend with the vane.
   const P=put(.48,.423,.052);
   sheet(linen,edge,A,put(0,.322,.003),P,knuckle);
   sheet(blue?lime:almond,edge,knuckle,P,put(.996,.025,.12),wing);
   sheet(linen,edge,wing,put(.996,.025,.12),tip);
   const tail=fixed(.298,-.837,.102);
   h.tri(fixed(0,-.111,-.013),tail,fixed(.047,-.539,.065),pal[1],metal);
   h.tri(fixed(0,-.111,-.013),fixed(.077,-.257,-.035),tail,brass,metal);
   h.tri(fixed(0,.803,-.035),fixed(.064,.328,0),fixed(0,.309,.067),citrus,metal);
   h.tri(fixed(0,.803,-.035),fixed(0,.249,-.076),fixed(.064,.328,0),copper,metal);
   const cap=fixed(.063,.35,.029);
   d.sphere(...cap,.024*s,lit(linen,1.647),light,6,1,1)
 }
 kit.pool(x,z,blue?lime:almond,4.145,4.145,.787);
 (kit.api.windGarden??=[]).push({x,y,z,r,s,n})
}

// Seed heads are arranged in drifting strands, never a uniform grid.
// Each stem and its blossom share a phase at their common joint.
function plume(h,x,y,z,r,a,key,col){
 const f=cos(a),g=sin(a),skew=.099+.172*sin(key);
 const dot=(u,v,t,bend=0)=>[x+r*(u*f-v*g+skew*t*t),y+r*t-.044,z+r*(u*g+v*f+.112*t*t),bend,t];
 const leaf=(tint,k,...ps)=>{
    const n=h.v.length/3;
    for(const [x,y,z,u,v]of ps)h.point([x,y,z],tint,k,u,v);
    h.f.push(n,n+1,n+2);
    if(ps.length===4)h.f.push(n,n+2,n+3)
 };
 const rush=0x83a160;
 for(let j=0;j<3;j++){
   const q=j/3,w=(j+1)/3;
   leaf(rush,irisLeaf,dot(-.018,0,q),dot(.018,0,q),dot(.018,0,w),dot(-.018,0,w));
   leaf(0x9fc576,irisLeaf,dot(0,-.014,q),dot(0,.014,q),dot(0,.014,w),dot(0,-.014,w))
 }
 for(const s of [-1,1]){
   const u=s*.44,v=s*.211;
   const tip=dot(u,v,.689,1),mid=dot(u*.48,v*.48,.536,.18);
   leaf(0x427666,irisLeaf,mid,dot(0,0,.013),dot(u*.421,v*.63-.079,.499,1),tip);
   leaf(0x81b46b,irisLeaf,mid,dot(0,0,.013),dot(u*.476,v*.61+.079,.517,1),tip)
 }
 for(let i=0;i<5;i++){
   const angle=key+i*1.256637,dx=cos(angle),dy=sin(angle);
   const q=dot(.19*dx,.19*dy,1.104,1);
   const base=dot(0,0,.969,.015);
   const tip=dot(.087*dx,.087*dy,1.13,.625);
   leaf(col,irisBloom,tip,base,dot(.12*dx-.094*dy,.12*dy+.094*dx,1.037,.765),q);
   leaf(i===2?linen:col,irisBloom,tip,base,dot(.12*dx+.094*dy,.12*dy-.094*dx,1.053,.751),q)
 }
}

export function windGarden(kit,h,d,k,p){
 for(const pin of windPins)if(pin.bed===k)bird(kit,h,d,pin,p(pin.t,pin.v));
 const rand=stream(stamp(kit.api.seed,1441,k));
 const meadow=k===4;
 // Near the path the hill is planted right down to the edging. Tuck the
 // roots under the tessellated soil so the last leaf never floats.
 const ground=new Press(),grass=stream(stamp(kit.api.seed,1957,k));
 const hues=[0xffc775,0x93daca,0xffe2bb,0xe3c376,0xffbd7e];
 for(let j=0;j<(meadow?1256:529);j++){
    const t=.039+.918*grass(),v=1.88*grass()-.94;
    const [x,Y,z]=p(t,v);
    const a=sin(18.1*t+4.16*v)+.5*sin(9*v-32*t);
    const r=(.671+grass()*.562)*(.902+.317*a)*(.973-.318*abs(v));
    pocket(ground,x,z,r,hues,grass,a>.412&&grass()<.241,Y-.051)
 }
 kit.add(ground,'Starmere · wind meadow '+k,39);
 for(let i=0;i<(meadow?82:37);i++){
    const t=.095+.796*rand(),jet=sin(13.7*t+k*.78)*.373+.191*sin(23*t);
    const bank=rand()<.256?-1:1;
    const v=(jet+.425*(rand()-.5))*bank+(meadow?.059:0);
    const col=bank<0?0x85dace:rand()<.56?0xffb854:0xffdb8d;
    for(let j=0;j<(meadow?8:6);j++){
       const u=t+.027*sin(2.392*j)*rand();
       const q=Math.min(.93,Math.max(-.93,v+.184*cos(2.392*j)*rand()));
       const [x,y,z]=p(u,q);
       const r=(meadow?.652:.521)*(.644+.773*rand())*(1-.377*abs(q));
       plume(j<3?h:d,x,y,z,r,rand()*6.283,i+j*.761,col)
    }
 }
}

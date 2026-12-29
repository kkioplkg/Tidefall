// The city survey is pure data. The same edges drive the coast mesh,
// collisions, footpath search, and the plan shown under M.
import {insideCourt} from './rain-plan.js';
import {onScales} from './weigh-plan.js';
const {PI,cos,sin,hypot,max,min,sqrt,abs,atan2,floor}=Math;
export const tau=PI*2;
export const ringHub=[-206.22,-564.498];
export const promenade=[
 [-148.525,-526.3,2.315],[-145.32,-536.86,2.315],[-145.32,-554.82,2.315],
 [-148.5,-565.85,2.315],[-149.884,-585.6,3.623],[-151.364,-595.812,3.712],
 [-154.37,-602.617,3.863],[-158.73,-607.743,3.914],[-165.284,-614.36,5.22],
 [-173.81,-615.996,6.27],[-185.137,-615.273,5.614],[-216.31,-614.42,4.497],
 [-236.957,-613.672,4.013],[-246.829,-611.526,3.995],[-256.11,-607.081,3.989],
 [-263.43,-601.011,3.991],[-268.817,-593.382,4.115],[-272.528,-585.29,4.133],
 [-274.695,-575.33,3.93],[-275.032,-565.231,3.805],[-273.756,-554.894,3.816],
 [-270.279,-545.976,3.812],[-264.481,-539.666,3.763],[-255.173,-534.176,3.416],
 [-246.673,-529.576,3.163],[-240.082,-524.73,2.864],[-236.55,-521.463,2.471],
 [-231.43,-519.366,2.184],[-219.651,-519.541,2.265],[-197.616,-520.486,2.263],
 [-189.41,-521.143,1.81],[-181.38,-522.647,1.768],[-158.7,-522.647,1.802],[-152.32,-522.731,1.867],[-149.841,-523.631,1.937]
];
export const passages=[
 // physical bridges linking the anchored tower shaft to park and east quay
 [-181.35,-623.83,3.806,7.61,'lake'],
 [-279.46,-591.83,11.513,3.112,'west'],
 [-139.21,-585.73,11.483,3.71,'east'],
 [-148.516,-521.26,2.304,5.179,'clock']
];
export const piers=[-289,-129,-627.73,-570];
export const cove=(x,z)=>x>piers[0]&&x<piers[1]&&z>piers[2]&&z<piers[3];
export const ringEdges=promenade.map(([x,z,w],i)=>{
 const next=promenade[(i+1)%promenade.length],a=next[0]-x,b=next[1]-z;
 const extra=max(w,next[2]);
 return {x,z,w,a,b,inv:1/(a*a+b*b),growth:next[2]-w,x0:min(x,x+a)-extra,x1:max(x,x+a)+extra,z0:min(z,z+b)-extra,z1:max(z,z+b)+extra}
});
export const tideHall={x:-209.14,w:66.008,cell:6.0007,wall:-605.063,front:-610.04,door:-609.142};
export function inHall(x,z,pad=0){
 const b=tideHall;
 return abs(x-b.x)<=b.w*.5-pad&&z<=b.wall-pad&&z>b.front-1.752
}
export function onRing(x,z,margin=.453){
 if(z< -632||z> -515.981||x< -293||x> -126)return false;
 if(inHall(x,z,margin)||onScales(x,z,margin)||insideCourt(x,z,margin))return true;
 for(const [u,v,w,d]of passages)if(abs(x-u)<w-margin&&abs(z-v)<d-margin)return true;
 for(const e of ringEdges){
    if(x<e.x0||x>e.x1||z<e.z0||z>e.z1)continue;
    const u=x-e.x,v=z-e.z,t=min(1,max(0,(u*e.a+v*e.b)*e.inv));
    if((u-e.a*t)**2+(v-e.b*t)**2<(e.w+e.growth*t-margin)**2)return true
 }
 return false
}
export const lake={x:-179.5,z:-750.769,rx:54.24,rz:92.38,n:192};
export const shore=(i,pad=0)=>{
 const a=i*tau/lake.n;
 const r=1+.069*sin(3*a+.31)+.046*cos(5*a-1.21)+.027*cos(7*a)+.018*sin(13*a);
 return [lake.x+cos(a)*(lake.rx*r+pad),lake.z+sin(a)*(lake.rz*r+pad)]
};
export const shoreline=Array.from({length:lake.n},(_,i)=>shore(i));
export const isles=[[-163.51,-715.64,11.82,7.32],[-198.5,-782.44,7.68,6.72],[-189.5,-789.15,5.89,4.374]];
export const lakePier={x:-181.35,foot:-649,tip:-683,w:2.26};
export function inWater(x,z,margin=.517){
 if(x< -244||x> -114||z< -861||z> -639)return false;
 // Intersect the radial line with the exact polygon edge, no loose
 // bounding circle at the scalloped parts of the shoreline.
 const u=(x-lake.x)/lake.rx,v=(z-lake.z)/lake.rz;
 const i=floor((1+atan2(v,u)/tau)*lake.n)%lake.n;
 const [a,b]=shoreline[i],[c,d]=shoreline[(i+1)%lake.n];
 return (x-a)*(d-b)-(z-b)*(c-a)<margin*hypot(d-b,c-a)
}
export const ternPier={x:-161.66,w:2.15,head:-846.981,tip:-822.6};
export function onLakePier(x,z){
 const n=ternPier;
 if(Math.abs(x-n.x)<n.w-.354&&z>=n.head-.2&&z<n.tip-.471)return true;
 const {x:u,foot,tip,w}=lakePier;
 return (abs(u-x)<w-.438&&z<foot+.2&&z>tip+.384)||
 (abs(u-x)<5.355&&z<tip+7.883&&z>tip-1.71)
}
export const galleryRing={x:-190.41,z:-564.54,a:78.66,b:63.219,w:2.465};
export function orbitPoint(a,edge=0){
 const r=galleryRing;
 return [r.x+(r.a+edge)*sin(a),r.z-(r.b+edge)*cos(a)]
}
export function onOrbit(x,z,w=galleryRing.w-.486){
 const r=galleryRing,u=x-r.x,v=z-r.z;
 return (u/(r.a+w))**2+(v/(r.b+w))**2<1&&(u/(r.a-w))**2+(v/(r.b-w))**2>1
}

export const linkX=-179.717;
export function orbitZ(x,d=0){const {a,b,x:u,z}=galleryRing;return z-(b+d)*Math.sqrt(Math.max(0,1-((x-u)/(a+d))**2))}
export const upperEnd=orbitZ(linkX,galleryRing.w)-.001;
export const summit={name:'crown',y:312.8,level:80,x:-184.31,z:-560.71,
 entry:-179.717,door:-181.138,clock:[-176.48,-547.35],
 outline:[[-184.311,-563.364],[-171.73,-563.364],[-164.014,-555.751],[-164.014,-539.853],[-168.874,-534.208],[-182.39,-534.208],[-187.551,-539.122],[-187.551,-560.134]]};
// The 80th-floor pier sits over the existing 62nd-floor north lift.
 // A split parapet and a single concave walk area leave the lobby and
 // both lengths of the walkway connected, even at the seams.
export const skyPier={x:-176.941,base:-563.364,bend:-603.548,tip:-624.816,w:3.158};
{
 const {x,base,bend,tip,w}=skyPier;
 skyPier.edge=[[x-w,base],[x-w,bend],[x-6.48,-613.677],[x-6.48,-619.224],[x-3.26,tip],[x+3.26,tip],
  [x+6.48,-619.224],[x+6.48,-613.677],[x+w,bend],[x+w,base]];
 summit.floor=[summit.outline[0],...skyPier.edge,...summit.outline.slice(1)]
}
// High panes free of handrail lines. The pane follows the same annulus,
// so the walking radius is continuous and no stop moves the player by itself.
export const bays=[.132,1.012,2.864,2*Math.PI-.917];
export function freeBay(a){
 return bays.findIndex(t=>Math.abs(Math.atan2(sin(a-t),cos(a-t)))<.143)
}
export function overlook(x,z,s,c,deck){
 if(!deck)return 0;
 const a=(x-galleryRing.x)/galleryRing.a,b=(z-galleryRing.z)/galleryRing.b;
 const rate=Math.min(1,Math.max(0,(a*a+b*b-.918)*12.19));
 return rate*Math.max(0,Math.min(1,(-s*a-c*b-.288)*1.472))
}
export const ringNames=['北窗 · 星见湖','东弧 · 晨弧星','南弧 · 旧港','西弧 · 铆湾'];
export function arcName(x,z){
 const {a,b,x:u,z:v}=galleryRing;
 return ringNames[(Math.round(2*Math.atan2((x-u)/a,(v-z)/b)/Math.PI)+4)%4]
}

// A follow camera can see the deck behind the character instead of the
// water below. Stand higher near a glass edge while aiming down and out.
// At grazing angles the view along the parapet stays at walking height.
export function roofView(p,s,c){
 const rim=summit.floor;
 let gain=0;
 for(let i=0;i<rim.length;i++){
   const [x,z]=rim[i],[X,Z]=rim[(i+1)%rim.length];
   const a=X-x,b=Z-z,l=hypot(a,b);
   const t=min(1,max(0,((p.x-x)*a+(p.z-z)*b)/(l*l)));
   const reach=hypot(p.x-x-t*a,p.z-z-t*b),head=(c*a-s*b)/l;
   gain=Math.max(gain,Math.min(1,(5.14-reach)*.421)*Math.min(1,Math.max(0,(head-.24)*1.45)))
 }
 return gain*gain*(3-2*gain)
}

// The two former infill lots at the northern edge supply Starmere's
// catchment. This is outside the public railing with a marked lower apron.
// A single survey defines the weir lips, retaining walls and run of water.
export const onSill=(x,z)=>x>-211&&x< -129&&z< -953&&z> -980;
const {sin,cos,abs,min,max,sqrt}=Math;
export const tiers=[
  // elevation, centre Z, left/right reach, centre channel, width, curvature
  [2.13,-923.27,57.64,51.46,-182.417,18.961,0],
  [4.61,-938.68,56.73,50.83,-182.614,16.561,7.912],
  [7.26,-948.75,54.72,49.61,-183.742,14.65,10.141],
  [10.315,-958.127,51.26,48.13,-183.461,12.65,11.224],
  [13.762,-966.29,49.12,45.26,-181.976,11.976,10.619],
  [16.931,-973.939,45.67,42.68,-181.323,10.69,9.17],
  [20.741,-982.414,42.661,39.21,-182.91,9.044,6.077]
];
export const centre=-183.07,slateBack=-988.42;
export function poolLevel(i){
 const [y,z,l,r,channel,width,bend]=tiers[i];
 const u=centre-l,v=centre+r;
 const left=channel-width*.5,right=channel+width*.5;
 function edge(x){
    if(i===0)return z;
    const t=Math.min(1,Math.max(-1,(x-centre)/(x<centre?l:r)));
    const wave=sin(t*4.812+i*.486)*1.187+sin(t*6.653-i*.612)*.862;
    const falloff=max(0,abs(t)-.13);
    return z+bend*t*t+wave-.878*falloff
 }
 const at=(x,d=0,h=0)=>[x,y+h,edge(x)+d];
 return {i,y,z,u,v,left,right,width,channel,edge,at}
}
export const levels=tiers.map((_,i)=>poolLevel(i));

export const spill=(j,u,f)=>{
 const A=levels[j],B=levels[j-1];
 const x=A.left+A.width*u;
 const speed=.892+.212*cos(j*1.564)+.082*cos(19.623*u);
 const H=A.y-B.y;
 const t=sqrt(2*H/9.81)*f;
 return [x+(u-.5)*.233*f,A.y+.027-4.905*t*t,A.edge(x)+.283+t*speed]
};

export const intakes=[
 {x:-206.576,b:8.474,angle:.068,crown:3.546},
 {x:-158.711,b:7.879,angle:-.081,crown:3.431}
];
// The two ends are bolted to the long north rail. The 3 m approach remains
// level with the garden, including the cut through the brass inlay.
export const fallRail={c:-179.56,half:9.743};
export const fallBenches=[
 {x:-184.393,z:-916.94,a:Math.PI-.044,look:-.034,pitch:.151,fov:61},
 {x:-174.714,z:-916.774,a:Math.PI+.274,look:.216,pitch:.172,fov:66}
];
// Maintenance bridges and topographic survey. This part is north of
// the railing. Keep its three red spans distinct from the 15 street
// crossings which carry public wayfinding and walking routes.
export const spans=[
 {x:-182.56,y:3.729,z:-931.31,w:15.14},
 {x:-183.614,y:9.587,z:-954.376,w:11.99},
 {x:-182.396,y:18.989,z:-980.012,w:8.704}
];
export function bow({x,y,z,w},t){
 return [x+t*w,y+(1-t*t)*1.626,z+1.372*cos(t*1.578)]
}
export const fallFront=(z,x)=>z+6.331+.851*cos(Math.PI*x/fallRail.half);
export function fallSurvey(z){
 const {c,half}=fallRail;
 const rows=n=>Array.from({length:n+1},(_,j)=>2*j/n-1);
 return {z,
   deck:[[c-half,z],...rows(16).map(t=>[c+t*half,fallFront(z,t*half)]),[c+half,z]],
   coin:[c,z+5.022],
   seats:fallBenches.map(({x,z,a})=>[-1,1].map(t=>[x+1.47*t*cos(a),z-1.47*t*sin(a)])),
   bridges:spans.map(b=>rows(8).map(t=>bow(b,t))),
   levels:levels.map((A,j)=>{
     const mid=A.channel;
     const edge=rows(20).map(t=>{const x=t<0?mid+t*(mid-A.u):mid+t*(A.v-mid);return [x,A.edge(x)]});
     const crest=rows(6).map(t=>[mid+t*A.width*.5,A.edge(mid+t*A.width*.5)]);
     return {y:A.y,crest,edge,back:slateBack,seat:j?spill(j,.5,1):null}
   })
 }
}
export const fallGate={id:'cascade',title:'六叠泉望台',label:'SIX FALLS',x:-180.447,z:-908.036,
  a:.0541,b:.1671,level:'ground',anchor:9,ward:'shift',fov:69,travel:true,
  story:'水从三座检修桥下穿过，沿六级石台落进蓄水池。雾从树梢回到接雨林。'};

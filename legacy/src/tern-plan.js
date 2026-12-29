// X to starboard, -Z to the bow. All distances in metres. The two park
// slips and the three islets use the same survey as the walkable lake.
import {reedDepth} from './reed-plan.js';
import {shoreline,isles,inWater,lakePier,ternPier} from './waterfront-plan.js';
const {min,max,hypot,sqrt,sin,cos,atan2,PI,ceil,abs}=Math;
export const berths=[
 {i:0,x:-174.05,z:-679.88,a:0,side:1,walk:-177.272,lip:lakePier.x+5.782,title:'南栈桥',label:'SOUTH',id:'tern',off:-.612},
 {i:1,x:-165.2,z:-826.824,a:PI,side:-1,walk:-161.957,lip:ternPier.x-ternPier.w,title:'北栈桥',label:'NORTH',id:'reedjetty',off:.119}
];
for(const q of berths){
 q.gate={x:q.x+q.side*4.114,z:q.z-q.side*1.345};
 q.eye={x:q.walk,z:q.z+.128*q.side,a:q.i?1.071:-1.938,b:-.139}
}
const j=lakePier,k=ternPier;
const edges=shoreline.map(([x,z],i)=>{
 const [u,v]=shoreline[(i+1)%shoreline.length],dx=u-x,dz=v-z;
 return {x,z,dx,dz,q:1/(dx*dx+dz*dz)}
});
const clamp=(t,a=0,b=1)=>max(a,min(t,b));
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const box=(x,z,u,w,a,b)=>hypot(max(0,abs(x-u)-w),max(0,a-z,z-b));
export function soundings(x,z){
 if(!inWater(x,z,0))return -1;
 let d=min(box(x,z,k.x,k.w,k.head,k.tip),box(x,z,j.x,5.84,j.tip-2.18,j.tip+8.32),box(x,z,j.x,j.w,j.tip,j.foot));
 for(const [u,v,a,b] of isles){
    // Lower bound on distance to an elliptical rock shelf. The rocky
    // slope meets the water before the edge of its supporting triangles.
    d=min(d,(hypot((x-u)/a,(z-v)/b)-1.221)*min(a,b))
 }
 let dd=d*d;
 if(d<=0)return d;
 for(let i=0;i<edges.length;i++){
    const e=edges[i],u=x-e.x,v=z-e.z;
    if(u*u+v*v>dd*2+68)continue;
    const k=clamp((e.dx*u+e.dz*v)*e.q);
    const a=u-k*e.dx,b=v-k*e.dz;
    dd=min(dd,a*a+b*b)
 }
 return reedDepth(x,z,sqrt(dd))
}
// The launch can turn in its own length. Its entire 2.72 m swept radius
// stays in the water, including on a slow reverse or hard-over turn.
export const swing=3.125;
export const maxSpeed=6.5;
const edge=(a,b)=>{
 const n=ceil(dist(a,b)*2.614)+1;
 for(let i=1;i<n;i++){
   const t=i/n;
   if(soundings(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t)<swing)return false
 }
 return true
};
const channel=[
 [-164,-685],[-149,-699],[-141,-709],[-141,-717],[-150,-731],[-168,-746],[-169,-795],
 [-192,-716],[-196,-742],[-201,-769],[-212,-781],[-205,-800],[-196,-811],
 [-170,-703],[-183,-730],[-184,-773],[-174,-779],[-161,-754],[-164,-799],
 [-141,-736],[-145,-765],[-160,-791],[-186,-804],[-146,-697],[-132,-710],
 [-205,-707],[-211,-737],[-210,-759],[-147,-808],[-207,-812],[-164,-816],
 // Turning pockets just behind the head of the broad south landing.
 [-175,-669.8],[-173.33,-670.48],[-171.58,-671.94],[-169.768,-674.843],
 [-187.69,-670.195],[-190.27,-671.537],[-193.064,-675.012]
].map(([x,z])=>({x,z})).filter(q=>soundings(q.x,q.z)>swing+.72);
// Route only on request. The park's pilot prefers the open channel, can
// join it from either side of a reed bed, and never resets the rider.
const bend=(a,b)=>atan2(sin(b-a),cos(b-a));
export const yawTo=(a,b)=>atan2(a.x-b.x,a.z-b.z);
function plan(start,end,nodes){
 const list=[start,end,...nodes],n=list.length,d=new Float64Array(n).fill(Infinity),back=new Int16Array(n).fill(-1),done=new Uint8Array(n);
 d[0]=0;
 for(let i=0;i<n;i++){
   let j=-1,m=Infinity;
   for(let k=0;k<n;k++){
     if(done[k])continue;
     const score=d[k]+dist(list[k],end);
     if(score<m){m=score;j=k}
   }
   if(j===1||j<0)break;
   done[j]=1;
   const a=list[j];
   for(let k=1;k<n;k++){
     if(done[k])continue;
     const b=list[k];
     const cost=d[j]+dist(a,b)+(j?2.4:0);
     if(cost+1e-5<d[k]&&edge(a,b)){back[k]=j;d[k]=cost}
   }
 }
 if(back[1]<0)return null;
 const way=[];for(let k=1;k>0;k=back[k])way.unshift(list[k]);
 return way
}
const standard=[berths[0].gate,...channel.slice(0,7),berths[1].gate];
export function passage(start,to){
 if(dist(start,berths[1-to].gate)<.005){
   const run=to?[...standard]:[...standard].reverse();
   if(run.every((b,i)=>!i||edge(run[i-1],b)))return run.slice(1)
 }
 const end=berths[to].gate;
 let way=plan(start,end,channel);
 if(way)return way;
 const wide=[...channel];
 for(let x=-232;x<-118;x+=5)for(let z=-839;z<-659;z+=5){
    if(soundings(x,z)>swing+.33)wide.push({x,z})
 }
 return plan(start,end,wide)
}
export {bend,dist,clamp};

// Straight, surveyable faces. Every occupied storey and every screen used
// for culling start with the same world-space polygon. Corners can change
// slope at a setback, but the mullions always stand upright.
import {infill} from './block-ledges.js';
import {bevel,stream,stamp} from './north-plan.js';
import {lit,light,grate,metal,slate,iron,ink,tin} from './north-engine.js';
const {min,hypot}=Math;
export const sides=[-1,1];
export function blockMill(o){
 const {b,h,q,screens,base,c,trim,accent}=o;
 const seed=stream(stamp(b.key,93,42));
 const tower=(loop,low,high,skin=c,options={})=>{
    const {plate=0x263344,edge=trim,strip=accent,mark=0,posts=true,step=0}=options;
    const rise=high-low;
    if(rise<=.31)throw Error('No volume on parcel '+b.id);
    infill(o,loop,low,high,skin,edge);
    screens(loop,low,high);
    h.podium(loop,high-.317,.452,edge,plate,metal,iron);
    if(rise>.71){
       h.rim(loop,low+.27,.456,.24,iron);
       if(mark)h.rim(loop,high-.536,.104,.277,lit(strip,mark),light)
    }
    if(posts)for(let i=0;i<loop.length;i++){
       const p=loop[i],u=loop[(i+1)%loop.length];
       if(i%2===1&&rise<17)continue;
       const a=[p[0],low+.248,p[1]],t=[p[0],high-.09,p[1]];
       h.trim(a,t,.32+step,i%2?iron:edge);
       if(rise>14&&(b.id+i)%4===1){
           const n=hypot(p[0]-u[0],p[1]-u[1]);
           const dx=(u[1]-p[1])/n,dz=(p[0]-u[0])/n;
           const W=.163+step*.5;
           h.lamp(p[0]+W*dx,high-.319*rise,p[1]+W*dz,.112,rise*.517,.116,strip,1.037)
       }
    }
    return loop
 };
 const oct=(x,z,w,d,l,H,r,skin,opts)=>tower(bevel(x,z,w,d,min(.38*w,.38*d,r),opts?.k??.82),l,H,skin,opts);
 // A compact, protected plant room for the unoccupied end of a terrace.
 function vent(x,y,z,w,d,v=trim){
   h.box(x,y+.623,z,w,1.121,d,iron,grate);
   h.box(x,y+1.212,z,w+.171,.211,d+.113,v);
   const n=w>d?3:2;
   for(let j=0;j<n;j++){
      const u=x+w*((j+.5)/n-.5);
      h.box(u,y+1.536,z,w*.76/n,.587,.685*d,ink,grate);
      for(let k=-1;k<2;k++)q.box(u,y+1.852,z+k*.217*d,w*.675/n,.077,d*.094,tin)
   }
 }
 function upright(x,z,l,H,r,c){
    h.cylinder(x,(H+l)*.5,z,r,H-l,c,grate,12);
    h.cylinder(x,H-.094,z,r*1.084,.311,slate,metal,12);
    h.cylinder(x,H+.097,z,r*.764,.224,ink,grate,12);
    if(r>.59)h.cylinder(x,H+.21,z,r*.347,.119,lit(accent,.531),light,9)
 }
 function lampPost(x,z,H,rise,color=0xff6551){
   h.cylinder(x,H+.226,z,.35,.632,iron,metal,6);
   h.box(x,H+rise*.5,z,.142,rise,.142,tin);
   h.lamp(x,H+rise+.116,z,.267,.446,.259,color,2.414)
 }
 function brace(a,t,w=.327,tint=trim,d=.58){
    h.beam(a,t,w,d,tint,metal)
 }
 // Close the joint above the lower plinth. No storefront clipping changes.
 h.podium(b.footprint,base-.064,.072,iron,0x364558,metal,iron);
 return {...o,seed,tower,oct,vent,upright,lampPost,brace,x:b.x,z:b.z,w:b.w,d:b.d}
}

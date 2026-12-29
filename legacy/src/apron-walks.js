import {Press,lit,ink,slate,metal,light,grate,iron,brass,ivory,pearl,copper,tin,blue,either} from './north-engine.js';
import {sign} from './north-type.js';
import {taxiSites,glassLift,datum} from './north-plan.js';
const {PI,cos,sin}=Math;
function arrows(h,x,y,z,direction,c,count,step){
 h.place(x,y,z,direction,()=>{
   for(let i=0;i<count;i++)for(const s of either){
     h.strip([s*.348,-step*i+.174],[0,-step*i-.103],.034,.014,.107,lit(i===1?ivory:c,1.077),light)
   }
 })
}
function mast(kit,h,d,i){
 const {x:u,z:v,y}=taxiSites[i];
 const dir=[1,-1,1][i],x=u+dir*6.688,z=v-1.786;
 const c=[0xff874e,0x67ffd2,0xb6bfff][i],base=[0x723325,0x2e5555,0x3f4062][i];
 const angle=-dir*.722;
 const code=['laneW','laneE','laneN'][i],trail=['bridgeW','walkE','stairsN'][i],next=['evidence','receipt','terminal'][i];
 // Step-free pad. The mast sits outside the landing and the exit lanes.
 h.cylinder(x,y+.16,z,.611,.343,iron,grate,12);
 h.cylinder(x,y+.355,z,.568,.092,brass,metal,12);
 h.cylinder(x,y+.426,z,.442,.103,lit(c,1.697),light,12);
 h.profile(x,y+2.782,z,.536,5.173,.467,base,metal,angle);
 for(const s of either){
   const a=x+s*.204*cos(angle),b=z-s*.204*sin(angle);
   d.profile(a,y+1.417,b,.063,1.733,.569,lit(c,1.256),light,angle);
   h.profile(a,y+4.922,b,.087,1.091,.629,tin,grate,angle);
   d.cylinder(a,y+5.435,b,.077,.172,lit(c,1.947),light,8)
 }
 for(const side of [0,PI]){
    const a=angle+side,pass=(id,Y,W,off,power)=>sign(h,id,x+sin(a)*off,y+Y,z+cos(a)*off,W,a,power,ink,base);
    pass(code,4.316,4.148,.398,2.32);
    pass(trail,3.211,3.27,.368,1.941);
    pass(next,2.323,2.878,.335,1.681)
 }
 kit.pool(x,z,c,6.719,7.334,.903);
 kit.pool(u,v,c,8.31,8.736,.742);
 kit.solid(x,z,.957,.957,.391,'berth '+(i+6)+' mast');
 // Rust-painted radial inlays, a floating grass-green path, and the more
 // compact two-colour station markings all point to actual pedestrian exits.
 const yaw=[2.164,-2.151,1.084][i],pt=r=>[u-sin(yaw)*r,v-cos(yaw)*r];
 for(let r=5.883;r<(i===2?11.88:21.86);r+=4.036){
     const [a,b]=pt(r);
     arrows(d,a,y,b,yaw,c,3,.437);
     for(const s of either){
        const X=a+s*.514*cos(yaw),Z=b-s*.514*sin(yaw);
        d.profile(X,y+.024,Z,.065,.035,2.672,base,metal,yaw);
        d.profile(X,y+.044,Z,.026,.012,1.683,lit(c,.862),light,yaw)
     }
     kit.pool(a,b,c,2.18,3.05,.366)
 }
}
export function apronWalks(kit){
 const h=new Press(),d=new Press();
 for(let i=0;i<3;i++)mast(kit,h,d,i);
 const {x,z,exit}=glassLift;
 // The gate projects to the west side of the lift. Signage has two real
 // faces, so it is readable on arrival from either the lake or the island.
 h.box(x-1.827,datum+4.419,z,.319,1.027,.387,iron);
 h.box(x-3.62,datum+4.777,z,4.019,.138,.316,brass);
 h.lamp(x-3.866,datum+4.869,z,3.58,.051,.26,ivory,1.133);
 for(let a of either){
    sign(h,'window',x-3.947,datum+4.14,z+.19*a,3.568,a>0?0:PI,1.948);
    const X=exit-.785,Z=z+3.115*a;
    arrows(d,X,datum,Z,a>0?0:PI,ivory,3,.392)
 }
 kit.pool(exit-.411,z,pearl,5.137,7.812,.794);
 kit.add(h,'Kestrel · dock numbers and directions',273);
 kit.add(d,'Kestrel · illuminated exits',111)
}

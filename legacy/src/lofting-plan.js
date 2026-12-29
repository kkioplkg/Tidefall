// The original boiler shop retains its western frontage. The boatyard
// opens the SE corner only, with the uncut upper floor bridging the doors.
// Dimensions here are metres west and north of the former square corner.
import {shore} from './waterfront-plan.js';
export const boat=[-7.58,-10.619],hallTop=5.054;
// Fair one continuous brass curve instead of a series of arrows. The
// sleeper crossing picks up the radial pitch of the existing lake walk.
export const walkway=[[-10.84,4.74],...Array.from({length:21},(_,i)=>{
    const a=i*Math.PI/40;
    return [-4.758-6.082*Math.cos(a),-.491-6.082*Math.sin(a)]
}),[3.781,-6.573]];
export const crossing=[14.43,12.96,11.49,10.27].map(r=>shore(86.548,r));
const [a,z]=crossing[0],[b,w]=crossing.at(-1);
const dx=b-a,dz=w-z,len=Math.hypot(dx,dz);
export function onPlanks(x,Z,pad=0){
 const u=(x-a)*dx+(Z-z)*dz;
 return u>=-pad*len&&u<=(len+pad)*len&&Math.abs((x-a)*dz-(Z-z)*dx)<(1.281+pad)*len
}
export function loftPlan(b){
 if(b?.id!==32||b.use!=='block')return null;
 const R=b.r,S=b.b,f=b.footprint;
 const at=([u,v])=>[R+u,S+v];
 const L=at([0,-13.456]),T=at([-13.29,-13.456]),U=at([-15.74,-11.006]),V=at([-15.74,0]);
 const core=[f[0],f[1],f[2],L,T,U,V,f[5],f[6],f[7]],room=[L,f[3],f[4],V,U,T];
 const doors=[
   {x:(-15.296-b.cut-.214)*.5,z:-.192,w:15.296-b.cut-.214,a:0},
   {x:-.192,z:(-12.976-b.cut-.214)*.5,w:12.976-b.cut-.214,a:Math.PI/2}
 ];
 const ceiling=(x,z)=>{
   if(x<R-16.022||x>R+.798||z<S-13.66||z>S+.798)return Infinity;
   const u=x-R,v=z-S;
   // Keep both shoulders below the arch on its way into the workroom.
   let cap=u+v> -3.939?2.91:3.92;
   for(const d of doors){
      if(Math.abs(d.a?v-d.z:u-d.x)>d.w*.5+1.041||Math.abs(d.a?u:v)>1.231)continue;
      const f=Math.max(0,(Math.abs((d.a?v-d.z:u-d.x))+.342)*2/d.w);
      cap=Math.min(cap,2.245+1.994*Math.sqrt(Math.max(0,1-f*f)))
   }
   return cap
 };
 return {R,S,at,L,T,U,V,core,room,doors,ceiling,path:walkway.map(at).concat(crossing),hull:at(boat)}
}
export function loftVisit(b){
 const {path,hull}=loftPlan(b),[x,z]=path[0];
 return {id:'ribs',title:'船肋放样间',label:'LOFT 32',x,z,a:Math.atan2(x-hull[0],z-hull[1]),b:.049,ward:'rivet',
   fov:66,travel:true,anchor:9,level:'ground',
   story:'星见湖的第三艘测深艇还没封板。墙上画着船腹的弧线，架上立着十七道船肋。那把青色灯尺整夜来回校样。',
   walk:'从铆湾交班闸沿南街往东走。靠湖的街角，两道拱门中间挂着一只小铜鸥。',
   use:'沿铜线向东出门，过木踏板左转，找湖边的三段长檐。退役渡船的旧肋，如今替散步的人挡雨。'}
}

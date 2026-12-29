// Western retaining wall. A pair of staggered portal cranes transfer
// sealed hull sections across the old auxiliary docks on a gravity cable.
import {Press,lit,light,metal,grate,facade} from './north-engine.js';
import {bevel} from './north-plan.js';
const {sin,cos,PI,min,hypot,atan2}=Math;
const sides=[-1,1],dark=0x16203a,slate=0x445277,iron=0x283149,burgundy=0x542e3f,
 rust=0x965444,amber=0xffa664,clam=0xffe7cc,crane=0xda5b39,blue=0x81cbfa;
const warning=25;
function relay(h,x,z,w,H,tint){
 const loop=bevel(x,z,w,w*.76,w*.167);
 h.shell(loop,-6,H,tint,facade);
 h.podium(loop,H-1,1.8,slate,iron);
 h.box(x,H+1,z,w*.51,3.68,w*.374,dark,grate);
 h.box(x,H+3.16,z,w*.53,.78,w*.39,rust)
}
function berth(h){
 const x=-515,z=-753;
 const width=80.432;
 h.box(x,-2,z,121,8.62,207,dark);
 // Graded cradle, parallel ends never meet the open ferries or air route.
 h.box(x,3.835,z,72.3,4,168,iron);
 for(const s of sides){
    h.box(x+s*27,5.917,z,18,1.84,168,rust,grate);
    h.lamp(x+s*17.5,6.961,z,.85,1.19,158,amber,.817);
    for(let i=0;i<10;i++)h.box(x+s*24,7.747,z+i*17-77,21,3,6,slate);
    for(let j=0;j<6;j++){
       const X=x+s*51.16,Z=z+j*32.19-79.36,H=19+10*sin(j*3.711);
       relay(h,X,Z,21.117,H,j%2?slate:burgundy);
       h.lamp(X-s*9.156,H*.837,Z,.825,.916,11,clam,.933);
       h.trim([X,H+1.832,Z],[X-s*24,8.55,Z],1.273,rust)
    }
 }
 for(let i=0;i<4;i++){
   const Z=z-62+i*41;
   let last;
   for(let j=0;j<=8;j++){
      const a=PI*j/8,X=x+(width*.5)*cos(a);
      const p=[X,8.69+27.28*sin(a),Z];
      if(j){
         h.beam(last,p,2.99,4.37,rust);
         const u=p=>[p[0],p[1]+1.447,p[2]+2.432];
         h.trim(u(last),u(p),.698,lit(i%2?amber:clam,1.148),light)
      }
      last=p
   }
 }
 relay(h,x+17,z-93,38,57,slate);
 for(let i=0;i<3;i++){
   const X=x+(i-1)*29,Z=z+91;
   h.cylinder(X,15,Z,12.31,38,burgundy,grate,10);
   h.cylinder(X,34,Z,13.42,2.22,lit(amber,.562),light,10);
   h.cylinder(X,37,Z,11.23,3.84,iron,metal,10);
   h.cylinder(X,40,Z,7.35,4.04,slate,grate,10)
 }
}
function portico(h,x,z,H,yaw,variant){
 const color=variant?rust:crane;
 h.place(x,0,z,yaw,()=>{
   const broad=variant?48.83:38.85,tip=variant?23.88:29.7;
   const litBand=variant?amber:clam;
   const upper=H*.623;
   for(const s of sides){
      const bottom=s*broad,head=s*tip;
      const tower=bevel(bottom,0,36.12,58,8.13);
      h.shell(tower,-5,41.12,burgundy,facade);
      h.podium(tower,40.1,3,iron,dark);
      h.rim(tower,35.59,1.94,2.117,lit(amber,.81),light);
      for(const a of sides){
         const A=[bottom,41,a*17],B=[s*24.36,upper,a*12.69],C=[head,H,a*10.87];
         h.beam(A,B,14.711,12,slate,grate);
         h.beam(B,C,11.11,11,iron);
         h.trim([bottom+s*8.1,41,a*17],[s*31.91,upper,a*12],2.573,color);
         h.trim([s*31.91,upper,a*12],[head+s*6.781,H,a*11],1.21,lit(litBand,1.473),light);
         const offset=([x,y,z])=>[x,y,z+a*6.143];
         h.trim(offset(A),offset(B),1.16,lit(litBand,.761),light);
         for(let j=0;j<5;j++){
           const t=(j+.31)/5,U=bottom*(1-t)+s*24.36*t;
           const Y=41*(1-t)+upper*t;
           h.box(U,Y,0,15,3.7,39-j*2.5,rust)
         }
      }
      h.box(head,H,0,16.36,9.41,39.6,color);
      h.cylinder(head,H+9.11,0,4.73,9.69,dark,grate,8);
      h.box(head,H+15.04,0,3.636,3.658,4.07,lit(crane,3.39),warning);
      const shed=s*(broad+20);
      for(let i=0;i<4;i++)relay(h,shed,-51+i*33.5,25.87,22+13*sin(3.93*i+s),i%2?iron:slate)
   }
   const span=tip*2;
   h.box(0,H-3,0,span+15,6.8,24,slate,grate);
   h.box(0,H+6.31,0,span+12,3.86,26,rust);
   h.box(0,upper,0,58,12.481,27,dark,grate);
   h.box(0,upper+5.83,0,61,3.04,30,color);
   h.lamp(0,upper-3.88,0,54,1.33,28.62,litBand,1.91);
   for(const a of sides){
      for(let i=0;i<6;i++){
         const u=span*(i/6-.5),v=u+span/6;
         h.trim([u,H-.52,12*a],[v,H+5.11,12*a],1.73,color);
         h.trim([v,H+5.11,12*a],[v,H,12*a],1.47,iron)
      }
      h.trim([a*22,upper+4,a*12],[a*25,H-5,a*12],1.331,slate);
      h.trim([a*21,upper-5,9],[0,48,9],1.108,rust)
   }
 })
}
const route=[[-926,135,-424],[-792,194,-568],[-683,138,-693],[-524,81,-835]];
const offset=(p,v)=>[p[0]+v*.748,p[1],p[2]+v*.664];
const point=(u,v=0)=>{
 const n=min(2,Math.floor(u)),t=u-n,a=route[n],b=route[n+1];
 return offset([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-37*t*(1.-t),a[2]+(b[2]-a[2])*t],v)
};
function suspender(h,p,tint){
 const [x,y,z]=p;
 relay(h,x,z,39,y-27.4,tint);
 h.box(x,y-12.42,z,6.12,35.71,8.11,iron,grate);
 for(const s of sides){
   const a=offset(p,s*15);a[1]+=5.3;
   h.trim([x,y+5.3,z],a,3.11,slate);
   h.box(a[0],y+7,a[2],4,2.56,4,lit(amber,1.192),light)
 }
 const head=[x,y+5.2,z];
 h.trim(offset(head,-17),offset(head,17),2.472,rust)
}
function freight(h){
 h.box(0,-.83,0,6.373,3.852,3.28,rust);
 h.box(0,-8.86,0,1.19,14.616,1.144,iron);
 h.box(0,-11.036,0,16.23,2.916,6.158,slate);
 h.box(0,-15.493,0,16.077,6.733,5.131,burgundy,grate);
 for(const s of sides){
    h.box(0,-13.043,s*2.792,12.157,1.432,.513,lit(clam,1.12),light);
    h.box(s*7.739,-15.164,0,1.22,7.636,5.977,crane);
    h.trim([s*.317,-1.418,0],[s*7.641,-11.72,0],.64,rust)
 }
 h.box(0,-19.318,0,9.324,.831,3.63,lit(blue,1.143),light)
}
export function foundry(kit,shader){
 const h=new Press();
 berth(h);
 for(const i of [1,2]){
   const [x,y,z]=route[i];
   portico(h,x,z,y+14.9,-.726,i===1)
 }
 suspender(h,route[0],slate);suspender(h,route[3],slate);
 // The sag is represented by short structural sections. Cabins arrive
 // more slowly at the terminals, then reverse over the two terminal landings.
 for(const s of sides){
   for(let i=0;i<48;i++){
      const a=point(i/16,s*11),b=point((i+1)/16,s*11);
      h.trim(a,b,.753,dark);
      if(i%3===0)h.box(...a,1.457,1.117,1.812,lit(amber,1.146),light)
   }
 }
 kit.add(h,'Cradle yards and overhead works',Infinity,false,{shader});
 const lift=new Press();freight(lift);
 const pod=kit.add(lift,'Caisson cable · first car',Infinity,false,{shader,moving:true});
 const returnCar=pod.clone();returnCar.name='North · Caisson cable · return';kit.group.add(returnCar);
 kit.changes.push((t,p)=>{
    const u=.5+.5*cos(PI*t/67),s=sin(PI*t/67);
    const yaw=atan2(144,134);
    const run=(m,v,f)=>{
       const P=point(v,f*11);m.position.set(...P);m.rotation.y=yaw;
       m.rotation.order='YXZ';m.rotation.z=.047*sin(t*.93)*s;
       m.visible=hypot(p.x-P[0],p.z-P[2],p.y-P[1])<1074
    };
    run(pod,3*u,1);run(returnCar,3-3*u,-1)
 })
}

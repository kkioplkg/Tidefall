// Three rock gardens at the foot of the rain fans. Each has a low
// crescent of water, a sloped bank, flowering reeds and a stone drip
// edge. The same measured outline is the physical collision boundary.
import {Press,light,metal,grate,concrete,timber,brass,copper,ink,tin,lit,ivory,either,tau,foliage} from './north-engine.js';
import {datum as y,stream,stamp} from './north-plan.js';
import {fans,shells,meanders,steps,rim,canals} from './mist-plan.js';
import {spouts} from './water-spouts.js';
import {surfaceKit} from './mist-pools.js';
import {iris} from './shore-meadow.js';
const {sin,cos,min,max,hypot,PI,floor}=Math;
const slate=[0x34414e,0x3c4652,0x485061,0x454654,0x414559,0x424451],patina=0x3a8271,peat=0x3d4e3d;
const moss=[0x397049,0x4a8063,0x6c8751,0x325e59,0x447057],cream=0xffddae;
const h3=([x,z],h)=>[x,y+h,z];
function ledge(kit,h,d,s,pond,id){
 const [i,a,b,width,H]=shells[id],color=fans[i][4],inside=.117,lip=.542;
 const rng=stream(stamp(951,id,784));
 kit.polygon(meanders[id],.392,'Rain stair '+id);
 const top=t=>max(.421,H*(.44+.44*sin(t*PI)+.086*sin(t*tau*2.583+id*1.633)+.11*sin(t*tau*3.542+id)));
 const soil=(t,k)=>top(t)+.176*sin((k-.584)*PI*2.14);
 const pos=(e,k,H)=>h3(rim(id,e/steps,k),H);
 let edge=0;
 for(let j=0;j<steps;j++){
    const lo=j/steps,hi=lo+1/steps;
    const A=(k,Y)=>pos(j,k,Y),B=(k,Y)=>pos(j+1,k,Y);
    const tint=slate[floor(6*rng())];
    const len=hypot(A(.29,0)[0]-B(.29,0)[0],A(.29,0)[2]-B(.29,0)[2]);
    // Hewn edge of the basin. Alternating capstones with real depth.
    h.q(A(0,-.081),B(0,-.081),B(0,.338),A(0,.338),tint,concrete);
    h.q(A(0,.339),B(0,.339),B(inside,.339),A(inside,.339),tin,concrete);
    h.q(A(inside,.339),B(inside,.339),B(inside,.154),A(inside,.154),patina,metal);
    h.q(A(lip,.161),B(lip,.161),B(lip,top(hi)),A(lip,top(lo)),tint,concrete);
    h.trim(A(.01,.341),B(.01,.341),.043,copper);
    const P=(k,l)=>pos(j+k,l,.359);
    d.trim(P(.061,.062),P(.931,.062),.07,j%4===0?brass:0x6d706b);
    if(j%6<4)h.trim(A(0,.116),B(0,.116),.033,lit(color,.938),light);
    pond.cover(i,A(inside,.233),A(lip,.233),B(lip,.233),B(inside,.233),edge,edge+len);
    edge+=len;
    for(let [k,l] of [[lip,.762],[.762,1]]){
       h.q(A(k,soil(lo,k)),B(k,soil(hi,k)),B(l,soil(hi,l)),A(l,soil(lo,l)),moss[(j+id)%5],foliage)
    }
    h.q(A(lip,top(lo)),B(lip,top(hi)),B(lip,soil(hi,lip)),A(lip,soil(lo,lip)),tint,concrete);
    h.q(A(1,-.038),A(1,soil(lo,1)),B(1,soil(hi,1)),B(1,-.038),tint,concrete);
    const M=(k,l)=>pos(j+k,l,soil((j+k)/steps,1)-.065);
    h.trim(M(0,1),M(1,1),.123,patina);
    if(j%7<6)d.trim(M(.061,1.017),M(.933,1.017),.032,lit(cream,.856),light);
    for(let k of [.284,.681]){
       const t=(j+k)/steps;
       const r=.581+rng()*.313;
       const [x,z]=rim(id,t,r),l=soil(t,r);
       const span=.314+(.347+.414*rng())*sin(PI*t);
       if(k<.4||j%3===0)rock(h,x,l-.066,z,span*(.719+.347*rng()),tint,rng);
       if(t<.078||t>.922)continue;
       // Tall seed heads at the back, low flowers beside the water.
       const scale=(.412+.816*rng())*(.842+.428*H)*(.41+.59*sin(t*PI));
       const key=stamp(7426,id,j+floor(k*100));
       if(k>.5||j%2===0){
          const [X,Z]=rim(id,t,.892);
          s.place(0,soil(t,.888)-.057,0,0,()=>iris(s,X,Z,scale,key,true,[139,61,21][i]))
       }
       if(k>.5&&j%3===0){
          const [X,Z]=rim(id,t,.597);
          s.place(0,soil(t,.597)-.044,0,0,()=>iris(s,X,Z,.741*scale,key+927,true,[27,95,135][i]))
       }
    }
    if(j%3===1&&j>1&&j<steps-1){
       const t=(j+.411)/steps,[x,z]=rim(id,t,.282+rng()*.166);
       pad(d,x,z,.118+.171*rng(),color,rng);
       if(j%2===0)kit.pool(x,z,color,1.87,1.77,.317)
    }
    if(j%3===0){const [x,z]=rim(id,lo,.692);kit.shadow(x,z,3.819,2.334,.394,.693)}
 }
 for(let j of [0,steps]){
    const t=j/steps;
    h.q(pos(j,0,-.068),pos(j,0,.34),pos(j,.564,.339),pos(j,.564,-.068),tin,concrete);
    h.q(pos(j,.54,-.068),pos(j,.54,soil(t,.54)),pos(j,1,soil(t,1)),pos(j,1,-.068),peat,concrete);
    h.trim(pos(j,0,.333),pos(j,.564,.333),.065,brass)
 }
}

// Chipped basalt: two offset contours meet a shallow slanted crown.
function rock(h,x,H,z,r,c,rng){
 const w=.354*r,T=H+r*.196,a=tau*rng();
 const loop=(k,s)=>Array.from({length:6},(_,i)=>{
    const ang=a+i*PI/3,R=k*w*(.689+.347*rng());
    return [x+R*cos(ang),y+T+s*w+.118*w*sin(ang),z+R*sin(ang)]
 });
 const l=loop(1.526,-1.476),m=loop(1.135,-.517),u=loop(.907,0);
 for(let i=0;i<6;i++){
   const j=(i+1)%6;
   h.q(l[i],m[i],m[j],l[j],c,concrete);
   h.q(m[i],u[i],u[j],m[j],c,concrete)
 }
 for(let j=2;j<6;j++)h.tri(u[0],u[j-1],u[j],rng()<.729?moss[1]:tin,concrete)
}
function pad(h,x,z,r,color,rng){
 const f=tau*rng();
 for(let j=1;j<13;j++){
   const p=k=>[x+r*sin(f+k*.482),y+.258+.013*sin(k*2)*r,z+r*cos(f+k*.482)];
   h.tri([x,y+.242,z],p(j),p(j+1),j%3?0x488774:0x77a867,foliage)
 }
 if(rng()<.487)return;
 for(let j=0;j<7;j++){
   const q=f+tau*j/7,X=sin(q)*r,Z=cos(q)*r;
   const p=(k,t,b)=>[x+.196*r+k*X+t*Z,y+.237+b*r,z+.107*r+k*Z-t*X];
   const a=p(0,0,0),b=p(.516,0,.319+(j%3)*.093);
   h.tri(a,b,p(.264,.173,.144),lit(color,1.133),light);
   h.tri(a,b,p(.264,-.173,.144),lit(color,.829),light)
 }
 h.sphere(x+.196*r,y+.269,z+.107*r,.128*r,lit(cream,1.513),light,5)
}
function runnel(kit,h,d,pond,t,id){
 for(let j=0;j<t.steps.length-1;j++){
   const u=t.steps[j][2],v=t.steps[j+1][2];
   const p=(side,r,b=0)=>h3(t.point(j+side,r),b+.047);
   const stripe=(w,b,c,K)=>h.q(p(0,-w,b),p(0,w,b),p(1,w,b),p(1,-w,b),c,K);
   const col=fans[id][4],r=.831;
   stripe(.897,-.023,j%2===0?0x514751:0x5f5155,concrete);
   stripe(.521,-.008,j%3?0x8b6251:0x775244,timber);
   for(let s of either){
      const D=(side,l,b)=>p(side,s*l,b);
      h.trim(D(0,r,-.01),D(1,r,-.01),.064,brass);
      const [sx,h0,sz]=D(0,.667,-.012),[ex,,ez]=D(1,.667,-.012);
      h.strip([sx,sz],[ex,ez],h0,.038,.267,ink,grate);
      pond.cover(3+id,D(0,.547,.013),D(0,.779,.013),D(1,.779,.013),D(1,.547,.013),u,v);
      if(j%2===0)d.trim(D(0,.562,.024),D(0,.763,.024),.021,tin);
      if(j%4===0&&j>2){
         d.trim(D(0,.397,.002),D(0,.501,.002),.038,brass);
         if(s>0){
            const [x,,z]=p(0,0,0);kit.pool(x,z,col,2.617,2.622,.361)
         }
      }
   }
   // A cast raindrop set in every ninth plank.
   if(j%9===5){
      const W=p(0,0,.008),E=p(1,0,.008),s=p(0,.109,.008),Q=[W[0]+(E[0]-W[0])*.431,y+.055,W[2]+(E[2]-W[2])*.431];
      for(const a of either)d.tri(W,E,[Q[0]+(s[0]-W[0])*a,Q[1],Q[2]+(s[2]-W[2])*a],brass,metal)
   }
 }
}
export function waterStairs(kit,h,d){
 const surface=surfaceKit(kit),s=new Press();
 spouts(kit,h,d);
 for(let j=0;j<meanders.length;j++)ledge(kit,h,d,s,surface,j);
 for(let i=0;i<canals.length;i++)runnel(kit,h,d,surface,canals[i],i);
 kit.api.rain.terraces={meanders,channels:canals.map(q=>q.steps),water:surface.lay()};
 kit.add(s,'Rain steps · day lilies',104)
}

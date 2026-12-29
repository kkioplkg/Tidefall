import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
const mint=0x72efae,pine=0x24594f,glass=0x53c3ba,melon=0xffb05d,rim=0x87b2ae,clay=0x9a6d50,pale=0xe2ddbb;
const colors=[0x43ac71,0x54b870,0x458f68,0x74ba54,0x458e56,0x488b7f];
export function bush(h,u,v,w,r,key,n=10,bloom=true){
 const rng=stream(key);
 for(let j=0;j<n;j++){
    const a=j*2.399+rng()*.19,c=cos(a),s=sin(a),q=.45+rng()*.61;
    const R=r*q,H=r*(.36+rng()*.977),B=r*(.071+.137*rng()),tint=colors[~~(rng()*6)];
    const A=[u,v,w],F=[u+.65*R*c,v+.8*H,w+.65*R*s],D=[u+R*c,v+H*(.73+rng()*.34),w+R*s];
    const L=[F[0]-s*B,F[1]-.14*r,F[2]+c*B],R0=[F[0]+s*B,F[1]-.119*r,F[2]-c*B];
    h.tri(A,L,F,tint,foliage);h.tri(A,F,R0,tint,foliage);
    h.tri(D,R0,F,tint,foliage);h.tri(D,F,L,tint,foliage);
    if(bloom&&j%5===0)h.sphere(F[0],F[1]+.04,F[2],r*.089,lit(j?melon:mint,.85),light,5,1.13);
 }
}
function bed(kit,h,d,x,z,w,l,id,mode=0){
 const k=mode?1.154:.65;
 const shape=bevel(x,z,w,l,min(w,l)*.243);
 kit.polygon(shape,.355,'seed bed');
 h.podium(shape,y-.066,k,pine,0x382a30,concrete);
 h.rim(shape,y+.11,.146,.047,rim);
 h.rim(shape,y+k-.118,.083,.061,lit(mode?ivory:mint,.983),light);
 h.rim(shape,y+k,.143,.106,clay);
 const n=round(max(w,l)/.82);
 for(let i=0;i<n;i++){
   const f=i/n-.5+.5/n;
   bush(d,x+(w>l?f*w:0),y+k-.056,z+(l>=w?f*l:0),.53+.49*mode,stamp(723,id,i),9,i%3===0)
 }
 kit.pool(x,z,mint,3.24+w,3.2+l,.51)
}
export function haven(kit){
 const x=26.5,z=-680,L=15.731;
 const h=new Press(),d=new Press(),g=new Press(),plants=new Press();
 // An inhabited, saw-toothed glasshouse. The rafters rise from a pair
 // of stone gutters to the floating ridge and its operable clerestory.
 for(const a of either){
   const U=x+a*12.867,V=z+1.948;
   const pod=bevel(U,V,5.668,19.36,1.434);
   kit.polygon(pod,.401,'seed vault');
   h.podium(pod,y-.248,5.426,0x285458,tin,grate);
   h.shell(pod,y+5.178,y+8.461,0x53967a);
   h.podium(pod,y+8.461,.328,slate,pine);
   h.rim(pod,y+8.348,.139,.183,lit(mint,2.082),light);
   for(let i=-2;i<=2;i++){
      const v=V+i*3.495;
      h.cylinder(U,y+11.739,v,1.613,6.11,pine,grate,12);
      h.cylinder(U,y+13.859,v,1.72,.161,lit(mint,1.233),light,12);
      h.cylinder(U,y+14.78,v,1.347,.21,rim,metal,12);
      bush(plants,U,y+14.833,v,1.883,stamp(312,a,i),13)
   }
   for(let j=0;j<7;j++){
     const v=z-L+2*L*j/6;
     const posts=v=>[[x+9.666*a,y,v],[x+a*8.872,y+5.572,v],[x+a*6.341,y+10.35,v],[x+a*2.123,y+12.75,v],[x,y+13.188,v]];
     const frame=posts(v),next=posts(v+2*L/6);
     kit.solid(frame[0][0],v,.897,.932,.398,'glass trellis');
     h.box(frame[0][0],y+.68,v,.889,1.358,.864,pine);
     h.lamp(frame[0][0],y+1.373,v,.919,.083,.902,mint,1.497);
     for(let k=1;k<frame.length;k++){
       const A=frame[k-1],B=frame[k];
       h.trim(A,B,k>1?.264:.392,rim);
       if(k>1&&j%2===0)h.trim([A[0],A[1]-.173,A[2]],[B[0],B[1]-.173,B[2]],.067,lit(mint,1.752),light);
       if(j===6)continue;
       if(k>1){
         h.trim(B,next[k],.136,pale);
         g.q(A,B,next[k],next[k-1],glass,clear);
         if((j+k)%3===0)d.trim(A,next[k],.057,slate)
       }
     }
     h.trim([x+9.221*a,y+3.76,v],[x+5.521*a,y+10.73,v],.156,pale);
     if(j===0||j===6)continue;
     h.box(x+a*6.164,y+7.89,v,4.72,.163,1.059,pine);
     for(let t=-1;t<=1;t++){
       const u=x+a*6.164+t*1.518;
       h.cylinder(u,y+8.225,v,.562,.681,clay,metal,7);
       bush(plants,u,y+8.536,v,.79,stamp(354,t,j));
       d.trim([u,y+8.34,v],[x+a*(5.71+t*1.121),y+10.491,v],.039,slate)
     }
     h.lamp(x+a*6.164,y+7.777,v,4.1,.059,.311,ivory,1.76);
   }
   h.box(x+a*8.862,y+5.53,z,.346,.339,L*2+.42,rim);
   h.lamp(x+a*8.854,y+5.375,z,.17,.118,L*2+.18,mint,1.43);
   for(let j=0;j<3;j++)bed(kit,h,d,x+a*6.646,z-10.594+j*10.177,3.424,7.259,j+3*a,1);
   // Raised channels along the coolers. A worker can pass between racks.
   for(let j=0;j<4;j++){
     const u=x+a*10.177,v=z-5.2+j*3.844;
     h.box(u,y+2.7,v,.47,3.42,3.517,iron);
     for(let k=0;k<4;k++){
       h.lamp(u-a*.25,y+1.176+k*.917,v,.12,.082,3.52,pearl,1.162);
       d.box(u-a*.316,y+1.048+k*.917,v,.479,.131,3.38,copper)
     }
   }
 }
 for(const a of either){
    const front=z+a*L;
    const angle=a<0?PI:0;
    h.box(x,y+6.34,front,17.327,.273,.367,pine);
    h.lamp(x,y+6.146,front,16.746,.096,.258,ivory,1.493);
    for(const s of either){
      h.trim([x+s*2.992,y+6.51,front],[x+s*2.992,y+12.298,front],.189,rim);
      h.trim([x+s*3.577,y+6.51,front],[x+s*3.577,y+12.001,front],.062,copper)
    }
    sign(h,a<0?'produce':'garden',x,y+7.482,front+a*.369,7.83,angle,1.932,pine,rim);
    for(let k=0;k<5;k++)h.trim([x-2+k,y+4.911,front],[x-2+k,y+6.227,front],.038,brass);
    kit.pool(x,front,mint,10.623,10,.77)
 }
 // The copper spines above the aisle are moving fans with separate axes.
 const fan=new Press();
 for(let k=0;k<6;k++){
   const angle=k*tau/6;
   const pt=(r,u,H)=>[r*cos(angle)+u*sin(angle),H,r*sin(angle)-u*cos(angle)];
   fan.q(pt(.145,0,0),pt(.145,.145,.034),pt(1.68,.387,.073),pt(1.828,-.021,-.03),pale,metal);
 }
 fan.cylinder(0,0,0,.189,.251,brass,metal,8);
 fan.cylinder(0,-.143,0,.141,.061,lit(mint,2.57),light,8);
 for(let j=-2;j<=2;j++){
   const v=z+5.244*j;
   h.cylinder(x,y+11.182,v,.056,4.03,copper,metal,8);
   const motor=kit.add(fan,'climate fan '+j,Infinity,false,{moving:true});
   motor.position.set(x,y+9.186,v);
   kit.changes.push((t,p)=>{
     motor.visible=abs(p.x-x)<70&&abs(p.z-v)<78&&p.y<65;
     motor.rotation.y=t*(1.26+j*.1)+j*1.57
   })
 }
 h.box(x,y+13.277,z,.271,.117,2*L+.4,rim);
 kit.add(h,'Sunfold · produce hall');kit.add(g,'Sunfold · ridge glazing',239,true);
 kit.add(d,'Sunfold · herb trays',102);kit.add(plants,'Sunfold · hanging gardens',146)
}
function seedSpire(kit,h,g,d,x,z,H,R,n,c){
 const N=9;
 // Regular, straight ribs join a sequence of tapered polygonal lobes.
 const base=y+4.037;
 const profile=[[0,.411],[.146,.841],[.336,1],[.592,.88],[.813,.537],[.946,.192],[1,.02]];
 const pt=(i,k)=>{
   const a=tau*i/n,[t,r]=profile[k];
   return [x+r*R*cos(a),base+t*H,z+r*R*sin(a)]
 };
 const r=R*.391;
 const baseLoop=Array.from({length:n},(_,i)=>[x+r*cos(i*tau/n),z+r*sin(i*tau/n)]);
 kit.polygon(baseLoop,.461,'seed chamber');
 h.podium(baseLoop,y-.13,4.461,pine,pale,grate);
 h.rim(baseLoop,y+3.313,.379,.277,lit(mint,1.6),light);
 // The tall chamber carries the Sky Orchard model, on this same plinth.
 if(H>60){
    kit.pool(x,z,c,R*1.66,R*1.66,.791);
    return;
 }
 h.cylinder(x,base+H*.451,z,r*.466,H*.913,0x284e48,grate,14);
 for(let i=0;i<n;i++){
   for(let k=1;k<profile.length;k++){
     const A=pt(i,k-1),B=pt(i,k),C=pt(i+1,k),D=pt(i+1,k-1);
     g.q(A,B,C,D,glass,clear);
     h.trim(A,B,.319,pale);
     h.trim(B,C,k===2?.38:.253,pine);
     if(i%2===0)h.trim([A[0],A[1],A[2]-.17],[B[0],B[1],B[2]-.17],.117,lit(c,2.333),light);
     if((i+k)%2===0)h.trim(A,C,.081,rim)
   }
 }
 for(let j=0;j<N;j++){
    const t=(j+1)/(N+2),v=base+H*t,r0=R*(.614+.332*sin(PI*t*1.293))*(1-t*.442);
    h.cylinder(x,v,z,r0,.436,pine,grate,16);
    h.turn(x,v-.254,z,[[r0*.927,.059],[r0+.013,.059],[r0+.013,-.063],[r0*.927,-.063]],lit(j%3?mint:ivory,1.386),light,16,'y');
    h.cylinder(x,v-.181,z,r0*.724,.366,0x3d6766,grate,16);
    for(let i=0;i<4;i++){
       const a=tau*(i+.11*j)/4;
       h.trim([x+r0*.808*cos(a),v-.203,z+r0*.808*sin(a)],[x+r*.416*cos(a),v-H*.052,z+r*.416*sin(a)],.137,rim)
    }
    h.cylinder(x,v+.537,z,r0*.79,.713,leaf,foliage,14);
    const count=11-j%3;
    for(let k=0;k<count;k++){
      const a=k*tau/count+j;
      const u=x+r0*.741*cos(a),w=z+r0*.741*sin(a);
      bush(d,u,v+.467,w,min(1.29,(H-9)*.071),stamp(31,j,k),6,k%5===0)
    }
 }
 h.cylinder(x,base+H,z,.257,2.631,copper,metal,8);
 h.lamp(x,base+H+1.368,z,.352,.489,.354,melon,3.77);
 kit.pool(x,z,c,R*1.673,R*1.7,.783)
}
export function orchard(kit){
 const h=new Press(),g=new Press(),d=new Press();
 const x=26.5,z=-768;
 seedSpire(kit,h,g,d,x+5.638,z+4.352,71.62,9.861,12,mint);
 seedSpire(kit,h,g,d,x-8.914,z+9.278,31.088,4.824,8,ivory);
 seedSpire(kit,h,g,d,x-7.486,z-6.516,45.073,6.128,10,0x66eaf3);
 for(let s of either){
    const u=x+1.667+7.566*s;
    h.box(u,y+2.764,z-15.564,.328,5.524,.373,pine);
    kit.solid(u,z-15.564,.38,.437,.373,'canopy');
    bed(kit,h,d,u+s*3.37,z-15.548,5.364,1.835,s+5,1)
 }
 h.box(x+1.667,y+5.526,z-15.564,15.658,.255,.344,pale);
 sign(h,'canal',x+1.667,y+5.343,z-15.812,6.49,PI,2.353,pine,rim);
 for(let k=0;k<3;k++)bed(kit,h,d,42.24,-756.011-k*11.946,2.81,8.311,83+k);
 kit.add(h,'Seed house · ribs');kit.add(d,'Seed house · saplings',158);kit.add(g,'Seed house · dew',471,true)
}

import {Brass,S,pi,blend,plus,glow,metal,wood,enamel,velvet,globe,paving,foliage,gun,slate,gold,
 bronze,oak,bark,brass,prune,cream,amber,coral,opal,peacock,lagoon,garnet,marine,brick,palm} from './approach-mill.js';
import {pendant,pot,seat,table} from './approach-life.js';
const {cos,sin}=Math;
const F=1.864;
const ox=-130,oz=-372;

// Forked masts form three individual roof valleys. The projecting edges
// carry the rain chains and a line of small lights, clear of the stalls.
function kite(h,x,z,k){
 const w=[6.59,8.091,6.879][k],d=[6.048,6.848,5.838][k];
 const peak=[8.786,10.428,8.441][k],bias=[-.353,.431,.199][k];
 const tint=[peacock,0x73423c,lagoon][k];
 const wash=[0x53878c,0xb7765a,0x617c88][k];
 const mask=[opal,cream,amber][k];
 const a=[x-w,peak-.758,z-.137*d],b=[x-w*.691,6.699,z-d*.917],
       c=[x+w*.941,peak-.413,z-d],e=[x+w,6.676,z+.74*d],
       f=[x+w*bias,peak,z+d],g=[x-w*.787,6.484,z+.899*d];
 const roof=[a,b,c,e,f,g];
 const m=[x-w*bias*.433,5.921,z-d*.013];
 h.base(x,1.678,z,2*w-1.541,F-1.678,2*d-.926,brick,paving);
 h.base(x,F,z,2.257,.101,2.811,gun,metal);
 h.column(m[0],m[2],F,m[1]-F,.497,bronze,gold);
 for(let i=0;i<6;i++){
   const p=roof[i],q=roof[(i+1)%6];
   const l=blend(p,q,.521);
   const v=plus(l,0,-.097,0);
   const inner=blend(m,p,.429),inner2=blend(m,v,.407);
   const shoe=plus(m,0,-1.836,0);
   h.beam(p,q,.139,.174,bronze,metal);
   h.beam(m,p,.169,.196,slate,metal);
   h.beam(shoe,inner,.16,.196,bronze,metal);
   h.tri(m,p,v,i%3===0?wash:tint,velvet);
   h.tri(m,v,q,i%3===1?wash:glow(tint,1.12),velvet);
   if(i>1)h.strip(plus(p,0,-.133,0),plus(q,0,-.133,0),.064,mask,.783);
   h.nearer(()=>{
     h.beam(m,v,.079,.096,gold,metal);
     h.beam(inner,inner2,.091,.108,bronze,metal);
     h.beam(inner2,blend(m,q,.429),.091,.108,bronze,metal);
     h.beam(inner,blend(m,p,.867),.219,.125,bronze,metal);
     const foot=plus(p,0,-.343,0),toe=plus(q,0,-.343,0);
     h.q(p,q,toe,foot,i%3?prune:tint,velvet);
     h.beam(foot,toe,.031,.039,brass,metal);
     if(i%2){
       const u=blend(m,p,.826);
       h.column(u[0],u[2],F,u[1]-F,.18,gun,gold);
       h.beam(plus(u,0,-1.028,0),p,.12,.118,bronze,metal)
     }
   });
 }
 const peakRod=plus(f,0,1.183,0);
 h.beam(plus(f,0,-.241,0),peakRod,.086,.071,bronze,metal);
 h.led(peakRod[0],peakRod[1],peakRod[2],.091,.166,.087,mask,.773);
 h.nearer(()=>{
   const disp=blend(m,f,.596),u=plus(disp,0,-.109,0);
   h.rail(u,plus(peakRod,0,-.126,0),.027,brass,metal,4);
   h.rail(peakRod,plus(f,1.239,.917,-.049),.026,gold,metal,4);
   h.moving(5,.126,0,()=>h.tri(plus(peakRod,0,-.049,0),plus(f,1.408,.873,-.049),plus(f,0,.469,0),
                              k===0?lagoon:coral,velvet));
   const p=blend(m,g,.588),q=blend(m,e,.696);
   const arc=j=>plus(blend(p,q,j),0,-.511*sin(j*pi),0);
   for(let j=0;j<6;j++){
     const A=arc(j/6),B=arc((j+1)/6),t=arc((j+.5)/6);
     h.rail(A,B,.019,brass,metal,4);
     pendant(h,t[0],t[1]+.021,t[2],t[1]-.428-.287*(j%3),.253,j%3===1?mask:amber)
   }
 });
}
function produce(h,x,y,z,n,k){
 const count=[3,4,3][k],width=n/count;
 const crop=[0xc5b470,0xf9b346,0xb86147,0xf38361,0x7f995a,0xd7c688,0x935049];
 for(let i=0;i<count;i++){
    const u=x-width*(count-1)*.5+i*width,t=crop[(2*i+k)%crop.length];
    h.box(u,y+.1,z,width-.054,.189,.774,bark,wood);
    h.box(u,y+.208,z,width-.106,.076,.732,t,velvet);
    h.fine(()=>{
       h.box(u,y+.167,z+.388,width-.079,.14,.032,oak,wood);
       for(let j=0;j<8;j++){
          const px=u+(j%4-1.5)*width*.204,pz=z+((j>>2)-.5)*.351;
          const r=.107+.027*cos(j*4.193+i*2.67+k);
          const top=[px,y+.298+r*.863,pz],tone=glow(t,.958+.137*sin(j+i));
          const ring=(l,d,v)=>[px+d*r*cos(l*pi/3),y+.282+r*v,pz+d*r*sin(l*pi/3)];
          for(let l=0;l<6;l++){
             const a=ring(l,1,-.297),b=ring(l+1,1,-.297);
             const c=ring(l+1,.781,.578),d=ring(l,.781,.578);
             h.q(a,b,c,d,tone,globe);h.tri(c,d,top,tone,globe)
          }
          if(j%3===i)h.tri(top,plus(top,.053,.027,.033),plus(top,.089,.052,-.047),palm,foliage)
       }
    })
 }
}
function barrow(h,x,z,n,k){
 const tint=[lagoon,prune,garnet][k];
 const y=F+1.066;
 h.base(x,F+.073,z,n-.117,.894,1.131,tint,enamel);
 h.box(x,y-.033,z,n+.149,.152,1.299,oak,wood);
 h.nearer(()=>{
   h.box(x,y-.26,z+.586,n-.278,.443,.067,marine,enamel);
   h.led(x,y-.138,z+.611,n-.269,.043,.058,amber,.988);
   h.box(x,F+.259,z+.58,n-.119,.063,.085,gold,metal);
   for(let s of S){
      const a=x+s*(n*.5-.313);
      h.box(a,F+1.632,z-.399,.084,3.138,.091,bronze,metal);
      h.box(a,F+.499,z+.558,.117,.968,.136,gold,metal);
      h.disk(a,F+.279,z+.636,.293,.071,gun,metal,9);
      h.disk(a,F+.279,z+.678,.182,.047,bronze,metal,9);
      h.disk(a,F+.279,z+.708,.058,.019,brass,metal,7);
    }
    h.box(x,F+3.224,z-.399,n+.038,.114,.296,bronze,metal);
    h.led(x,F+3.137,z-.398,n-.266,.053,.178,cream,1.188);
    produce(h,x,y+.051,z,n-.263,k)
 });
}
function florist(h,x,z){
 const c=[0x9e6a4c,peacock,0xd79256];
 h.base(x,F,z,4.106,.706,1.062,peacock,wood);
 h.box(x,F+.762,z,4.324,.142,1.188,bronze,metal);
 h.nearer(()=>{
    h.led(x,F+.66,z+.541,3.989,.044,.062,opal,.94);
    for(let j=0;j<5;j++)pot(h,x+(j-2)*.811,F+.836,z,.262,1.126+.519*cos(j*2.389),j,c[j%3]);
    for(let s of S)pot(h,x+2.779*s,F,z+.189,.451,2.278,s+2,c[1]);
    const X=x-.567,Z=z-2.973;
    h.box(X,2.226,Z,4.008,.749,1.144,prune,wood);
    h.box(X,2.639,Z,4.216,.11,1.242,oak,wood);
    for(let j=0;j<6;j++){
      const a=X+(j-2.5)*.657;
      const b=.493+.137*sin(j*2.173);
      h.cylinder(a,2.693+.5*b,Z,.203,b,c[(j+1)%3],globe,7);
      h.cylinder(a,2.711+b,Z,.073,.201,gold,metal,7)
    }
 })
}
function booth(h,x,z,k){
 kite(h,x,z,k);
 if(k===0)florist(h,x+.943,z+2.746);
 if(k===1){
   barrow(h,x-3.279,z+2.414,4.811,0);
   barrow(h,x+2.754,z+2.749,4.646,1)
 }
 if(k===2){
   barrow(h,x+2.227,z+2.131,4.231,2);
   h.nearer(()=>{
     seat(h,x-3.073,F,z+1.081,2.016,lagoon,1);
     table(h,x-3.073,F,z+2.217,.661,opal);
     seat(h,x-3.073,F,z+3.319,2.013,peacock,-1)
   })
 }
 h.nearer(()=>{
   const a=x+1.009-.78*k;
   const b=z-3.242;
   h.box(a,F+.462,b,6.776,.862,1.001,prune,wood);
   h.box(a,F+.921,b,6.986,.142,1.169,oak,wood);
   for(let i=0;i<6;i++){
     const X=a-2.822+i*1.123;
     h.box(X,F+1.264,b,.878,.571,.704,[bronze,lagoon,bark][(i+k)%3],metal);
     h.box(X,F+1.573,b,.923,.093,.759,gold,metal);
     if(i%3)h.box(X,F+1.656,b,.248,.072,.067,gun,metal)
   }
   for(let s of S){
      const X=a+s*2.641;
      h.box(X,F+1.753,b,.09,3.328,.12,bronze,metal);
      h.box(X,F+3.479,b,1.738,.122,.347,bronze,metal);
      h.led(X,F+3.379,b,1.576,.055,.202,amber,.738)
   }
 })
}

export function market(batch){
 const h=new Brass();
 booth(h,-15.944,-.266,0);
 booth(h,-.264,.112,1);
 booth(h,15.189,-1.423,2);
 batch.add('Dawn market · three rain collectors',ox,oz,h,164,61)
}

// Sunfold roofs. Rain drains off the glazing into elevated planters.
// The spans run along Z on the windward plots and along X in the lee.
// Nothing here changes the street plinth, shop doors or taxi aprons.
import {crocusSlope} from './crocus.js';
import {collectorBase} from './canal-plan.js';
import {loomHouse} from './canal-weave.js';
import {seedColumn} from './canal-column.js';
import {mossSteps} from './canal-stairs.js';
import {setback} from './turning-bays.js';
import {bevel,stamp} from './north-plan.js';
import {bush} from './north-sunfold.js';
import {clear,grate,light,metal,foliage,ink,iron,slate,silver,ivory,brass,lit,either} from './north-engine.js';
const {abs,min,max,floor,PI}=Math;
const green=0x326d57,clay=0x99523c,mint=0x65edba,peach=0xffba78,pewter=0x77aba8;
const lime=0xb3ff85;
function trough(o,x,y,z,w,turn=false,big=false){
 const {h,q,b,seed}=o;
 const a=turn?PI*.5:0,depth=big?1.92:1.12;
 h.place(x,y,z,a,()=>{
    h.box(0,.323,0,w,.621,depth,clay,grate);
    h.box(0,.614,0,w+.19,.174,depth+.24,pewter);
    h.box(0,.89,0,w-.323,.462,depth,green,foliage);
    if(big)h.lamp(0,.14,0,w*.911,.113,depth+.089,peach,.77)
 });
 q.place(x,y,z,a,()=>{
    const n=max(2,floor(w/(big?1.89:1.395)));
    for(let j=0;j<n;j++){
       const u=w*((j+.5)/n-.5);
       bush(q,u,.99,seed()*.25-.125,(big?.981:.527)*(.72+seed()*.91),stamp(b.key,j,floor(y)),7,false);
       if(big&&j%3===0)q.lamp(u,1.49,.418,.117,.21,.273,lime,.86)
    }
 });
}
// A light, faceted ridge with a working gutter on each eave. Glass is
// transparent and each lighting batten sits just inside the enclosure.
function house(o,x,y,z,w,d,turn=false,H=4.62){
 const {h,q,g,b}=o;
 const a=turn?PI*.5:0,w2=w*.5,d2=d*.5;
 const span=[[-w2,0],[-w2,.37*H],[-w*.29,H*.776],[-w*.042,H],[w*.316,.733*H],[w2,.357*H],[w2,0]];
 const row=v=>span.map(([u,l])=>[u,l,v]);
 const A=row(-d2),B=row(d2);
 const side=b.form%2?mint:peach;
 h.place(x,y,z,a,()=>{
   h.box(0,.226,0,w+.28,.41,d+.386,slate);
   h.box(0,.449,0,w-.53,.125,d-.74,0x163e41);
   const n=max(3,floor(d/3.328));
   for(let j=0;j<=n;j++){
      const R=row(-d2+d*j/n);
      for(let i=0;i<6;i++)h.trim(R[i],R[i+1],j&&j<n?.122:.209,pewter);
      if(!j||j===n){
        h.box(-w*.042,H*.5,R[0][2],.126,H,.139,silver);
        h.box(0,H*.338,R[0][2],w,.167,.157,iron);
      }
   }
   for(let i=1;i<6;i++)h.trim(A[i],B[i],i===1||i===5?.316:.178,i===3?0xb49a69:green);
   h.lamp(-w*.042,H-.151,0,.158,.127,d*.967,side,.916);
   for(const k of either){
      h.box(k*.228*w,.91,0,.284*w,.941,d*.911,green,foliage);
      h.lamp(k*w*.212,H*.576,0,.189,.107,d*.811,k<0?lime:peach,.888);
   }
 });
 g.place(x,y,z,a,()=>{
   for(let j=0;j<6;j++)g.q(A[j],A[j+1],B[j+1],B[j],0x7dcdb9,clear);
   for(const R of [A,B])for(let i=1;i<6;i++)g.tri(R[0],R[i],R[i+1],0x80d4c2,clear)
 });
 q.place(x,y,z,a,()=>{
   for(const k of either){
      for(let j=0;j<5;j++)bush(q,k*.219*w,1.341,d*(j-2)*.166,.834,stamp(b.key,k,j),6,false);
      q.box(k*w*.257,H*.76,0,.037,.069,d,slate);
      for(let j=-1;j<=1;j++)q.box(k*w*.212,H*.629,d*j*.335,.069,.211*H,.069,iron)
   }
 })
}
function steps(o){
 const {b,x,z,w,d,oct,base,top,h,vent,c,trim}=o;
 const s=b.id===59||b.id===38?-1:1;
 const across=b.id===17||b.id===47||b.id===77;
 const n=b.h>31?4:b.h>20.23?3:2;
 const tall=top-base;
 for(let i=0;i<n;i++){
    const f=i/(n-1);
    const W=w*(.937-f*(across?.411:.128)),D=d*(.94-f*(across?.147:.466));
    const X=x+s*f*w*(across?.168:.028),Z=z+s*f*d*(across?.035:.194);
    const y=base+tall*(i+1)/n;
    const loop=oct(X,Z,W,D,base+i*tall/n,y,3.26+b.form*.372,i%2?0x3f696a:c,{plate:0x254850,k:.695,edge:i%2?trim:green});
    h.rim(loop,y-.368,.091,.394,lit(i===0?peach:mint,.629),light);
    if(i<n-1){
      const u=across?X-s*(W/2-1.79):X,v=across?Z:Z-s*(D/2-1.86);
      trough(o,u,y+.135,v,(across?D:W)*.645,across,true);
      for(const k of either){
         const U=across?X-s*(W*.5-.67):X+k*W*.317;
         const V=across?Z+k*D*.317:Z-s*(D*.5-.67);
         h.box(U,y+.72,V,.096,1.39,.123,trim)
      }
      h.box(across?X-s*(W*.5-.67):X,y+1.42,across?Z:Z-s*(D*.5-.67),across?.094:W*.642,.084,across?D*.642:.093,silver);
    }else{
      const length=(across?D:W)*.68,r=(across?W:D)*.331;
      const pos=(a,f)=>across?[X+a,Z+f]:[X+f,Z+a];
      for(const a of either){
         const [u,v]=pos(a*r*.591,0);
         house(o,u,y+.116,v,r,length*(a===1?.89:1),!across,3.56+((b.id+a)%5)*.513)
      }
      const [u,v]=pos(0,-length*.596);
      vent(u,y+.135,v,across?W*.412:2.58,across?2.56:D*.367)
    }
 }
}
function courts(o){
 const {b,x,z,w,d,h,base,top,seed,c,oct,trim,brace,vent}=o;
 const across=b.id===68;
 const W=across?d:w,D=across?w:d;
 const p=(u,v)=>across?[x+v,z+u]:[x+u,z+v];
 const pod=base+.195*(top-base);
 const floor=oct(x,z,w*.937,d*.93,base,pod,5.21,0x324553,{edge:trim,mark:.458,k:.74});
 h.rim(floor,pod+.37,.55,.542,0x306755,foliage);
 const arch=pod+.57*(top-pod);
 const t=b.i%2?1:-1;
 // The two halls share a narrow suspended bridge. The light well
 // stays open to the street at both ends.
 for(const k of either){
    const [u,v]=p(k*.276*W,k*.043*D),R=W*(k===t?.344:.301);
    const high=top-(k===t?0:(top-pod)*(.146+.12*seed()));
    const plan=oct(u,v,across?D*.764:R,across?R:D*.764,pod,high,3.105,k===t?c:0x426266,{mark:k===t?.498:0,plate:0x20434c});
    if(k===t){
       house(o,u,high+.13,v,R*.685,D*.617,across,4.61+1.68*seed())
    }else{
       h.rim(plan,high+.501,.638,.49,green,foliage);
       const A=p(k*.276*W,k*.248*D);
       vent(A[0],high+.133,A[1],across?3.481:R*.632,across?R*.643:3.42);
       const [X,Z]=p(k*.276*W,-k*.063*D);
       trough(o,X,high+.136,Z,D*.368,!across,true);
    }
    for(const a of either){
       const [U,V]=p(k*W*.115,a*D*.193),[F,G]=p(k*W*.119,-a*D*.014);
       brace([U,arch,V],[F,arch-(arch-pod)*.843,G],.25,trim,.26)
    }
 }
 const at=across?PI*.5:0;
 h.place(x,arch,z,at,()=>{
    h.box(0,.117,0,W*.415,.758,D*.324,slate,grate);
    for(const k of either){
       h.box(0,.447,k*D*.16,W*.385,.294,.212,trim);
       h.lamp(0,-.14,k*D*.165,W*.374,.162,.173,peach,.856)
    }
 });
 const U=arch+.484,V=pod+.122;
 house(o,x,U,z,W*.177,D*.273,across,3.367);
 for(const s of either){
    const [u,v]=p(0,s*.285*D);
    trough(o,u,V,v,W*.267,across,true)
 }
}

// Four of the roof gardens also supply pressure to the neighbourhood.
// Sheared eight-sided prisms, never bent glass panels. The lens is a
// hollow rain collector assembled from two rings of planar triangles.
function collectors(o){
 const {b,h,q,g,x,z,w,d,seed,base,top,oct,tower,trim,vent,lampPost}=o;
 const t=b.i%2?1:-1,y=base+.239*(top-base);
 const r=b.id===78?1.135:.814+.14*seed(),cut=b.form%3;
 const X=x+t*.044*w;
 const root=oct(x,z,w*.948,d*.93,base,y,4.619,0x2b5960,{mark:.731,edge:green});
 h.rim(root,y+.475,.643,.44,green,foliage);
 const plan=collectorBase(b);
 const crown=tower(plan,y,top,o.c,{edge:pewter,plate:0x274044,step:.211,mark:.519,posts:false});
 for(let j=0;j<8;j++){
   const [u,v]=crown[j];
   const a=[u,y+.272,v],end=[u,top+.166,v];
   h.trim(a,end,j%2?.614:.451,j%2?iron:pewter);
   const m=1.024,U=X+(u-X)*m,V=z+(v-z)*m;
   if((j+cut)%3===0)h.lamp(U,top-(top-y)*.306,V,.203,(top-y)*.628,.19,mint,1.061);
   if(j%2===1){
      const [u1,v1]=plan[(j+1)%8],a1=[u1,y+.17,v1];
      h.trim(a1,[u,y+(top-y)*.516,v],.331,trim);
      h.trim([u,y+(top-y)*.516,v],[u1,top-.14,v1],.331,trim)
   }
 }
 for(const k of either){
   const u=x+t*k*w*.295,v=z-k*d*.319;
   if(k>0)vent(u,y+.136,v,w*.17,3.11);
   else trough(o,u,y+.139,v,w*.274,false,true)
 }
 const n=b.id===78?10:8,rot=seed()*PI;
 const ring=(f,Y)=>Array.from({length:n},(_,i)=>{
     const a=rot+2*PI*i/n;
     return [X+f*r*Math.cos(a),top+Y*r,z+f*r*Math.sin(a)]
 });
 const a=ring(5.98,.165),bowl=ring(2.89,4.421),pan=ring(8.695,9.89+cut);
 h.cylinder(X,top+2.243*r,z,2.66*r,4.23*r,0x195059,grate,n);
 h.cylinder(X,top+3.976*r,z,2.92*r,.301,lit(mint,1.123),light,n);
 for(let i=0;i<n;i++){
    const j=(i+1)%n;
    h.trim(a[i],bowl[i],.348,pewter);
    h.trim(bowl[i],pan[i],.319,pewter);
    h.trim(pan[i],pan[j],.282,brass);
    h.trim(...[pan[i],pan[j]].map(([u,y,v])=>[u,y+.203,v]),.124,lit(i%3===0?peach:mint,.804),light);
    g.q(bowl[i],bowl[j],pan[j],pan[i],0xa5fbca,clear);
    if(i%2===0)q.trim(pan[i],a[i],.058,silver)
 }
 lampPost(X,z,top+.156,(11.67+cut)*r)
}
function hanging(o){
 const {b,x,z,w,d,h,q,g,base,top,oct,trim,brace,seed}=o;
 const low=base+(top-base)*.294;
 const wall=o.tower(setback(b,bevel(x,z,w*.936,d*.947,6.396,.82)),base,low,0x37605e,{plate:0x1e4c50});
 h.rim(wall,low-.326,.146,.531,lit(mint,.7),light);
 // Two exposed planted levels are cantilevered around a service core.
 const X=x-.141*w,rest=top-low;
 oct(X,z,w*.428,d*.773,low,top,5.785,0x2a5351,{step:.196});
 for(const k of either){
   const U=x+.286*w,V=z+k*d*.304;
   const A=[U,low,V],B=[U,top-.044,V];
   brace(A,B,.647,trim,.757);
   h.lamp(U+.361,(top+low)*.5,V,.108,.761*rest,.141,peach,.96);
   const [v,u]=[V-.254*k*d,X];
   brace(B,[u,top+1.723,v],.514,ivory,.437);
   brace([U,low+rest*.715,V],[X+w*.166,low+rest*.166,V],.457,iron,.451);
   g.q(A,B,[X,top,V],[X,low,V],0x52c2b4,clear)
 }
 for(let j=0;j<3;j++){
   const U=x+.137*w,Y=low+rest*(.06+.303*j);
   const box=oct(U,z,w*.404,d*.714,Y,Y+min(1.154,rest*.127),4.31,0x277863,{edge:trim,posts:false,mark:.613});
   const F=Y+min(1.154,rest*.127);
   for(const k of either){
      trough(o,U+k*w*.071,F+.16,z,d*.537,true,true);
      const v=z+k*d*.197;
      h.cylinder(U,F+1.66,v,.229,3.03,0x7c4931,metal,6);
      bush(h,U,F+2.983,v,2.115+seed(),o.b.key+37*j+k,12,false);
      for(const a of either)q.box(U+a*1.475,F+2.104,v,.045,3.932,.054,pewter)
   }
   h.rim(box,F+.473,.622,.554,green,foliage)
 }
 house(o,X,top+.126,z,w*.285,d*.571,false,5.998)
}
export function sunfoldLots(o,kit){
 switch(o.b.id){
    case 49:collectors(o);return seedColumn(o,kit);
    case 39:return loomHouse(o,kit);
    case 29:return mossSteps(o,kit);
    case 19:case 69:case 78:return collectors(o);
    case 18:case 37:case 68:return courts(o);
    case 79:return crocusSlope(o,kit);
    case 57:return hanging(o);
    default:return steps(o);
 }
}

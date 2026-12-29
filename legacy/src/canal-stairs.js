// Moss nursery, plot 29. Three small roof gardens face the southern
// bridge. The west side of the bridge remains the only place with blue
// shipping baskets or a weighing desk.
import {datum as Y,stamp} from './north-plan.js';
import {canalFace,terraces} from './canal-plan.js';
import {bush} from './north-sunfold.js';
import {lit,either,metal,light,grate,foliage,timber,tin,iron,copper,ivory,brass} from './north-engine.js';
const {PI,cos,sin,hypot}=Math;
const clay=0x9d5736,edge=0xd09458,aloe=0x388254,fern=0x226257,blush=0xfc996b;
const ironwood=0x574148,glass=0x326160;

function trough(o,x,y,z,width,axis,n,seed){
 const {h,q}=o;
 h.place(x,y,z,axis,()=>{
    h.box(0,.273,0,width,.521,1.411,clay,grate);
    h.box(0,.463,0,width+.089,.115,1.523,edge);
    h.box(0,.627,0,width*.996,.359,1.331,aloe,foliage);
    for(let i=0;i<n;i++){
       const U=width*((i+.5)/n-.5);
       const r=i%3===0?1.276:.917;
       bush(h,U,.677,.089,r,stamp(seed,i,32),6,false);
       if(i%3===1){
          h.box(U,.62,-.16,.211,1.039,.18,iron);
          h.lamp(U,1.131,-.16,.271,.233,.218,0xffca8f,1.38);
       }
    }
 });
 q.place(x,y,z,axis,()=>{
   for(let j=0;j<n*3;j++){
     const X=width*((j+.5)/(n*3)-.5);
     const t=.24+.736*(.5+.5*cos(j*2.75));
     const p=[X,.737,.251],b=[X-.083,.753,.901],c=[X+.153,.749-t,1.039];
     q.trim(p,b,.046,aloe);q.trim(b,c,.035,aloe);
     for(const s of either){
       const a=[X-.1,.458,.964];
       q.tri(a,[X+.054,.634-t*.45,.947],[X+s*.249,.624-t*.57,1.117],s===1?0x84a95c:0x569466,foliage)
     }
     if(j%3===0)q.sphere(...c,.089,lit(blush,1.237),light,5,1.153)
   }
 })
}

function landing(o,x,y,z,w,a,n){
 const {h,q}=o;
 h.place(x,y,z,a,()=>{
   // Flat eave in two layers. It is short enough to read as a shop
   // canopy and never becomes a span across the towpath.
   h.box(0,.019,.605,w,.326,2.851,ironwood,timber);
   h.box(0,.211,.658,w+.159,.136,2.985,edge,metal);
   h.box(0,.163,2.122,w+.254,.263,.127,fern);
   h.lamp(0,-.149,2.0,w-.136,.092,.161,0xffc28b,1.054);
   for(let i=0;i<=n;i++){
     const u=w*(i/n-.5)*.965;
     h.box(u,.34,.551,.094,.151,2.874,tin);
     h.box(u,-.19,.676,.154,.142,2.965,ironwood,timber);
     if(i%2===0){
        h.trim([u,.26,1.941],[u,.984,-.11],.099,brass);
        h.box(u,.979,-.109,.167,.146,.243,copper)
     }
   }
 });
 q.place(x,y,z,a,()=>{
   for(let j=0;j<n*4;j++){
      q.box(w*((j+.5)/(n*4)-.5),-.167,.62,.112,.101,2.482,0x81533a,timber)
   }
 })
}
function cutting(o,frame,y,X,k){
 const {h,q,b}=o;
 const {x,z,angle:a}=frame;
 const H=.61+.119*cos(k*1.645);
 h.place(x,y,z,a,()=>{
   const B=-H;
   for(const s of either)h.trim([X,-.233,1.566],[X+s*.316,B-.429,1.566],.038,iron);
   h.cylinder(X,B-.566,1.566,.414,.319,0xa5533d,metal,9);
   h.cylinder(X,B-.396,1.566,.476,.085,brass,metal,9);
   bush(h,X,B-.349,1.566,.589,stamp(b.id,k,29),8,false)
 });
 q.place(x,y,z,a,()=>{
    for(let j=0;j<7;j++){
       const t=j*2.38,dx=.391*cos(t),dz=.378*sin(t);
       q.trim([X,-H-.283,1.566],[X+dx,-H-.137,1.566+dz],.045,aloe);
       q.trim([X+dx,-H-.137,1.566+dz],[X+dx*1.262,-H-.697-.144*cos(t),1.566+dz*1.126],.065,aloe)
    }
 })
}

export function mossSteps(o,kit){
 const {h,q,b,base,oct}=o;
 const decks=terraces(b),face=canalFace(b);
 let lower=base;
 for(const [j,e]of decks.entries()){
    const y=Y+e.rise,w=e.r-e.l,d=e.b-e.t;
    const outline=oct((e.l+e.r)*.5,(e.t+e.b)*.5,w,d,lower,y,e.cut,j===1?0x406a57:glass,
      {step:.025,plate:0x28483f,edge:fern,posts:true});
    const [X,Z]=outline[0],[U,V]=outline[7];
    const a=Math.atan2(Z-V,U-X);
    const span=hypot(X-U,V-Z);
    const co={x:(X+U)*.5,z:(Z+V)*.5,angle:a};
    if(j<2){
       landing(o,co.x,y-.219,co.z,span+1.527,a,6);
       for(let i=-1;i<=1;i++)cutting(o,co,y-.219,i*1.87,35+j*5+i);
       // The cuttings are grown under the overhanging roof on both sides.
       const length=w-e.cut*1.913,depth=d-e.cut*1.882;
       trough(o,e.l+e.cut+length*.5,lower,e.t-1.976,length,PI,7-j,622+j);
       trough(o,e.l-2.117,lower,e.t+e.cut+depth*.5,depth,-PI*.5,8-2*j,573+j);
       const gap=span*.66;
       h.place(co.x,lower,co.z,a,()=>{
          for(const i of either){
             const p=i*gap*.5;
             h.cylinder(p,.467,1.985,.763,.943,clay,metal,10);
             h.cylinder(p,.919,1.985,.802,.158,copper,metal,10);
             bush(h,p,1.023,1.985,1.327,stamp(b.id,j,i+1),15)
          }
       })
    }
    h.rim(outline,y-.394,.114,.327,edge);
    lower=y+.107
 }
 const upper=decks[2],top=Y+upper.rise;
 const Z=upper.t+2.239;
 trough(o,(upper.l+upper.r)*.5,top,Z,upper.r-upper.l-5.023,PI,4,1176);
 o.vent(upper.r-5.8,top,upper.b-6.026,5.742,3.611);
 // The row of globe lights at ground level belongs to the existing
 // Moss window. A shorter timber lip highlights those lights at a turn.
 landing(o,face.x,base-.081,face.z,face.w+1.52,face.angle,6);
 for(const s of either)cutting(o,face,base-.081,2.255*s,62+s);
 kit.pool(face.x-1.476,face.z-1.476,blush,6.844,6.936,.599);
 kit.api.moss={decks,face}
}

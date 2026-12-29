import {atelier,bay,mix,off,scale,add,lit,metal,opal,panel,clock,vents,black,coal,slate,iron,
  copper,dark,brass,chrome,ice,cool,warm,milk,red,sides,turn} from './corona-frame.js';

const floor=3.91,night=0x302129,clove=0x5e3329,glint=0xffd89d;
const ore=0xed9954,white=0xbcd8f9,peat=0x5c4045;
const {cos,sin}=Math;
const Y=[0,1,0];
const face=(p,r,k,side)=>add(p,k,r*side);
const collar=(A,p,n,w,h,d,c,k)=>A.brick(p,[n[2]*w/2,0,-n[0]*w/2],[0,h/2,0],scale(n,d/2),c,k);

// A paired folded sheet with a dark reveal and a glancing line of light.
// These are freestanding roof fins; every structural glazing bay below
// still rises on its absolute plan without change of width or depth.
function fluke(A,B,x,base,high,reach,w,tone,reverse=false){
 const {post,quad,mid}=A;
 const P=(y,z,q=0)=>B.place(x+w*q,y,z);
 const h=high-base;
 const path=reverse?[[0,.238],[.42,reach],[.91,reach],[1,.323]]:[[0,.203],[.281,reach*.773],[.897,reach],[1,.353]];
 let L=null;
 for(let [t,z]of path){
    const y=base+t*h;
    const x0=P(y,.297,-.5),x1=P(y,.297,.5),a=P(y,z,-.25),b=P(y,z,.25),p=P(y,z+.087,.011);
    if(L){
       quad(L.x0,L.a,a,x0,dark);
       quad(L.a,L.b,b,a,brass);
       quad(L.b,L.x1,x1,b,night,vents);
       post(L.p,p,Math.min(.092,w*.31),lit(tone,t===1?.758:1.034),panel);
       mid(()=>{
          post(L.a,a,.094,chrome);
          if(t>.28){
             const m=mix(L.a,L.x0,.394),n=mix(a,x0,.394);
             post(m,n,.071,copper)
          }
       })
    }
    L={x0,x1,a,b,p}
 }
 for(const t of [.273,.88]){
    const u=P(base+t*h,.139),v=P(base+t*h,reach*(t<.5?.693:.868));
    post(u,v,w*.677,iron)
 }
}

// Install a wind comb inside each end of the roofline. A graded metal
// casing occupies only the last service levels, above the public cabins.
function lantern(A,tower,start,end,slender=false){
 const {post,quad,mid,light,hollow}=A;
 let prev;
 for(let j=start;j<end;j++){
    const B=bay(tower,j),{A:a,B:b,w,n,place:P}=B;
    const left=a[1],right=b[1];
    const top=(u,d,h)=>P(w*u,left+(right-left)*u+h,d);
    const stepWidth=slender?1.436:1.753;
    const count=Math.max(1,Math.round(w/stepWidth));
    const stop=slender?1.01:1.312;
    const rim=(r,t,h=0)=>top(r,t,h);
    const p=rim(0,stop,.091),q=rim(1,stop,.091);
    const u=rim(0,.132,-3.59),v=rim(1,.132,-3.59);
    light(mix(u,v,.5),warm,4.67,.667);
    if(prev&&prev.tx*B.tz-prev.tz*B.tx<-.017){
       // At a convex corner the two outward offsets separate. Close the
       // resulting mitre as a sloped copper casting and cap the seam.
       quad(prev.v,prev.q,p,u,clove,vents);
       quad(prev.q,off(a,0,.126),p,p,iron);
       post(prev.q,p,.197,brass);
       post(prev.end,top(0,stop+.166,.097),.072,lit(warm,.881),panel);
       mid(()=>post(mix(prev.v,u,.5),mix(prev.q,p,.5),.137,copper))
    }
    prev={tx:B.tx,tz:B.tz,q,v,end:top(1,stop+.166,.097)};
    quad(u,v,q,p,clove,vents);
    post(p,q,.254,brass);
    quad(top(0,-.381,.127),p,q,top(1,-.381,.127),iron);
    post(top(0,stop+.166,.097),top(1,stop+.166,.097),.093,lit(glint,1.327),panel);
    post(off(p,0,-.333),off(q,0,-.333),.151,night);
    post(u,v,.297,copper);
    if(w>1.71)for(let i=0;i<count;i++){
       const r=(i+.37)/count;
       const depth=slender?1.841:2.684;
       const shift=(.5+.5*sin((j+r)*1.711))*.81;
       const high=left+(right-left)*r+.773+shift;
       const low=high-(slender?6.78:7.472)-shift*(slender?4.62:6.386);
       const lower=tower.name==='meridian'?Math.max(low,j===3?288.81:j===7?296.47:0):low;
       const tip=top(r,depth,-.317+shift),foot=top(r,.76,lower-high);
       const cap=top(r,depth+.261,-1.617+shift);
       const A0=top(r,.591,1.031+shift);
       const A1=top(r,.596,-5.432);
       quad(foot,cap,tip,A0,peat);
       post(foot,cap,.247,copper);
       post(cap,tip,.295,brass);
       post(tip,A0,.276,dark);
       post(A0,A1,.264,night);
       if(i%3===0)post(add(cap,n,.162),add(tip,n,.162),.073,lit(warm,.811),panel);
       mid(()=>{
          const U=top(r,.284,-3.42);
          post(U,cap,.116,iron);
          if(i%2)post(U,tip,.094,copper);
          const mark=top(r,.081,.793);
          post(mark,add(mark,n,-1.446),.214,slate);
          if((i+j)%3===1)post(top(r,.144,.918),top(r,-1.471,.918),.054,lit(warm,.814),panel)
       });
    }
    // Vented cap, lowered between the slanted ridges of the outer wall.
    if(w>2.1)mid(()=>{
       post(top(.043,.809,-1.671),top(.933,.809,-1.671),.071,lit(ore,.886),panel);
       for(let i=0;i<5;i++){
          const z=-.441-i*1.367;
          post(top(.006,z,.283),top(.994,z,.283),.191,iron);
       }
    });
    hollow();
 }
}

// Folded copper fins tie neighbouring levels together without wrapping a
// diagonal curtain over the windows or cutting through a lift shaft.
function pilasters(A,get){
 const {mid,quad,post}=A;
 for(const [name,side,u,lo,hi,reach,w,face]of [
  ['promenade',1,.219,38,116,2.383,.951,1],
  ['promenade',1,.523,48,134,2.103,.623,1],
  ['promenade',1,.219,141,249,2.838,1.062,0],
  ['promenade',1,.523,173,263,2.537,.729,0],
  ['promenade',2,.388,228,268,2.176,.953,1],
  ['meridian',1,.451,186,274,1.922,.753,1],
  ['meridian',2,.271,216,282,2.346,.873,1],
  ['meridian',2,.63,229,285,1.774,.643,0],
  ['meridian',4,.251,277,305,2.045,.776,0],
  ['meridian',5,.551,264,307,2.627,.788,0],
  ['meridian',5,.796,284,307,1.871,.534,0],
  ['meridian',8,.781,232,302,2.384,.951,0],
  ['meridian',9,.318,244,306,2.182,.672,0],
  ['meridian',9,.291,53,147,1.892,.881,0],
  ['meridian',9,.697,81,159,2.278,.736,0],
  ['spire',1,.732,78,132,1.641,.721,1],
  ['spire',2,.784,115,206,2.012,.899,1],
  ['spire',2,.388,238,267,2.698,.873,1],
  ['spire',2,.742,246,267,2.11,.53,1],
  ['spire',3,.782,146,259,1.818,.63,0],
  ['sapphire',5,.445,47,66,1.289,.461,1],
  ['sapphire',5,.445,78.94,96,1.289,.461,1],
  ['gables',4,.279,54,90,1.246,.51,0]
 ]){
   const t=get(name),B=bay(t,side);
   fluke(A,B,B.w*u,Math.max(41.113,lo),hi,reach,w,name==='sapphire'?ice:face?warm:glint,!!face)
 }
 const tower=get('meridian');
 const M=bay(tower,6),P=M.place;
 // At the seam between roof banks a fluted, faceted spine in place of
 // an infinitely thin luminous line. Clamps interrupt it every four floors.
 for(const [y,h]of [[47,117],[129,190],[203,234],[253,296]]){
    const edge=q=>P(.384,q,1.351),tangent=q=>P(.882,q,.932);
    const bevel=q=>P(.587,q,1.499);
    quad(edge(y),bevel(y),bevel(h),edge(h),brass);
    quad(bevel(y),tangent(y),tangent(h),bevel(h),clove);
    post(edge(y),edge(h),.128,lit(ore,1.892),panel);
    post(bevel(y),bevel(h),.081,lit(milk,1.354),panel);
    for(const q of [y,h])post(P(.4,q,.332),edge(q),.266,dark);
    for(let i=Math.ceil(y/floor);i*floor<h;i++){
       if(i%4===2)collar(A,P(.632,i*floor,1.113),M.n,.842,.322,.893,copper,0);
       else mid(()=>post(P(.392,i*floor,.723),edge(i*floor),.148,iron))
    }
 }
}

function crown(A,get){
 const {box,post,quad,mid,disk,light,hollow}=A;
 const M=get('meridian'),W=get('promenade'),E=get('spire');
 lantern(A,M,0,10);lantern(A,W,0,5,true);lantern(A,E,0,5,true);
 // A narrow stepped plinth follows the original light source exactly.
 // None of the three red beacons moves when seen from the embankment.
 for(let [t,index,offset]of [[M,6,-2.743],[W,3,-2.434],[E,3,-2.817]]){
   const p=t.hull[index].hi;
   const origin=off(p,0,0,offset);
   const bright=t===M;
   const emitter=off(p,0,.45,.45);
   for(let s of sides){
     const base=off(origin,s*.737,-.286);
     const tip=off(emitter,s*.728,-.381,-.25);
     post(base,tip,.387,copper);
     post(tip,off(emitter,0,-.196,-.254),.211,brass)
   }
   const pier=off(emitter,0,-.331);
   disk(pier,.41,.343,black,0,12);
   disk(emitter,bright?.196:.163,.38,lit(red,2.932),clock,12);
   const m=off(origin,.148,-.197,-1.486);
   post(m,off(m,0,bright?4.945:3.612),.108,chrome);
   for(let i=0;i<4;i++)box(off(m,0,.405+.731*i),.3,.112,.288,i%2?copper:dark);
   mid(()=>{
      for(let i=1;i<6;i++){
        const u=off(origin,.13,.494,-i*.813);
        post(u,off(u,0,-1.84),.238,iron);
        box(u,.644,.106,.576,clove)
      }
   })
 }
 // Radiator louvres converge towards a working service court inside the
 // high rim. The front edge of the louvres stays behind the beacon.
 const roof=(x,y,z)=>[x,308.93+y,z];
 const x=-177.168,z=-540.742;
 box(roof(x,-.671,z),11.26,3.01,11.28,coal,vents);
 box(roof(x,.881,z),11.39,.226,11.52,clove);
 box(roof(x,1.111,z),10.22,.277,10.34,iron);
 for(let side of sides)for(let j=0;j<5;j++){
    const a=roof(x+side*(.59+j*1.012),1.166,z-4.993);
    const b=off(a,0,.32,8.982);
    const c=off(b,side*.763,.63,0);
    quad(a,b,c,off(a,side*.763,.63),slate,vents);
    post(off(a,side*.763,.63),c,.137,brass)
 }
 for(let j=0;j<4;j++){
    const q=roof(x+(j-1.5)*2.257,.94,z+5.344);
    box(q,.909,.683,.901,slate);
    box(off(q,0,.31),.713,.128,.719,lit(milk,.714),panel)
 }
 const B=bay(get('atrium'),1);
 for(let i=0;i<7;i++){
    const at=1.473+3.014*i;
    const Y=B.A[1]+(B.B[1]-B.A[1])*at/B.w;
    fluke(A,B,at,Y-25.2,Y+1.484,2.366,.64,i%2?warm:milk,true)
 }
}

function exchange(A,tower){
 const {post,quad,box,disk,mid,light,hollow}=A;
 // The outline of the slender western relay is deliberately open above
 // the observation slots. The beacon and old searchlight share the crown.
 const x=-248.643,z=-557.823,h=197.571;
 disk([x,h-.881,z],4.822,2.146,slate,vents,10);
 disk([x,h+.392,z],5.412,.442,iron,metal,10);
 disk([x,h+.697,z],5.451,.141,lit(ice,.858),panel,10);
 disk([x,h+.877,z],5.262,.22,black,metal,10);
 disk([x,h+1.354,z],3.11,1.374,coal,vents,10,.87);
 disk([x,h+2.112,z],2.773,.146,chrome,metal,10);
 for(let i=0;i<10;i++){
   const t=(i+.5)*turn/10;
   const high=2.28+2.18*(1+.71*sin(t+.397));
   const p=(r,y)=>[x+r*cos(t),h+y,z+r*sin(t)];
   post(p(4.31,.884),p(2.438,high),.247,chrome);
   post(p(2.438,high),p(2.438,1.974),.154,slate);
   post(p(4.472,.932),p(3.473,high*.537),.074,lit(ice,1.267),panel);
   if(i%3===0)box(p(2.438,high),.268,.24,.271,lit(white,1.341),panel)
 }
 // Angled signal galleries only at the sampled storeys. Modular fins and
 // overhanging shade panels cast a real edge against the night sky.
 for(let [y,j] of [[12*floor,1],[30*floor,2],[34*floor,3],[49*floor,1]]){
    const B=bay(tower,j),P=B.center;
    const w=B.w-.37,h=y>190?3.17:3.836;
    for(let s of sides){
      const U=w*.477*s;
      post(P(U,y-2.871,.331),P(U,y,3.464),.276,cool);
      post(P(U,y,3.437),P(U,y+h,2.463),.154,chrome);
      post(P(U,y+h,.21),P(U,y+h,2.533),.221,iron)
    }
    collar(A,P(0,y-.14,1.782),B.n,w,.463,3.522,slate,vents);
    collar(A,P(0,y+h,1.356),B.n,w,.347,2.514,iron,0);
    collar(A,P(0,y+.086,3.548),B.n,w,.148,.084,lit(ice,1.061),panel);
    collar(A,P(0,y+1.194,2.757),B.n,w,.081,.193,chrome,0);
    quad(P(-w*.48,y+.176,2.741),P(w*.48,y+.176,2.741),P(w*.48,y+1.179,2.741),P(-w*.48,y+1.179,2.741),cool,opal);
    mid(()=>{
       for(let u=-2;u<=2;u++)post(P(u*w*.233,y+.126,2.767),P(u*w*.233,y+1.224,2.767),.073,iron);
       post(P(-w*.386,y+h-.23,2.622),P(w*.386,y+h-.23,2.622),.103,lit(milk,1.186),panel)
    })
 }
}

export function crowns(stock,get){
 const fins=atelier(stock,'Meridian · fluted piers',[-181,158,-536],81);
 pilasters(fins,get);fins.finish();
 const caps=atelier(stock,'Meridian · crown lanterns',[-181,285,-537],36);
 crown(caps,get);caps.finish();
 const relay=atelier(stock,'Relay · western stair',[-245,128,-551],48);
 exchange(relay,get('exchange'));relay.finish()
}

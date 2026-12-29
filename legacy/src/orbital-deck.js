import * as T from 'three';
import {Press,optic,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
import {galleryRing as rim,freeBay,orbitPoint,orbitZ,onOrbit,linkX as X,upperEnd,summit} from './waterfront-plan.js';
const angle=(x,z)=>Math.atan2((x-rim.x)/rim.a,(rim.z-z)/rim.b);
const p3=(pt,H)=>[pt[0],H,pt[1]];
export function orbital(kit){
 const obs=kit.scene.userData.observatory;
 const deck=obs.halls.deck,y=deck.y,h=new Press(),d=new Press(),g=new Press(),s=new Press();
 const edge=rim.w,join=2.237,cut=join-.472;
 const mouth=-620.27;
 const xs=X-join,xe=X+join;
 const westT=Math.asin((xs-rim.x)/(rim.a-edge)),eastT=Math.asin((xe-rim.x)/(rim.a-edge));
 const angles=[westT,eastT];
 for(let j=0;j<196;j++)angles.push(tau*j/196);
 angles.sort((a,b)=>a-b);angles.push(tau);
 const walk=deck.allowed;
 const node=(x,z)=>abs(x-X)<cut&&z< -618.316&&z>orbitZ(x,-edge)-.74;
 deck.allowed=(x,z)=>walk(x,z)||onOrbit(x,z)||abs(x-X)<7.49&&z< -621&&onOrbit(x,z,edge-.172)||node(x,z)||
   (x> -182.309&&x<X-.484&&abs(z-summit.z)<1.284);
 kit.api.orbit={rim,point:orbitPoint,foot:node,upperEnd};
 function cover(p,q,r=.021){
    const lo=y+.045,hi=y+1.039;
    g.face(p,q,lo,hi,0x1d3d5c,clear);
    h.strip(p,q,y+.05,.145,.115,iron);
    h.strip(p,q,y+1.048,r+.011,.049,brass);
    h.strip(p,q,y+.077,.045,.128,lit(ivory,.784),light);
    d.box(p[0],y+.522,p[1],.056,1.05,.065,brass)
 }
 for(let i=0;i<angles.length-1;i++){
    const t=angles[i],q=angles[i+1],mid=(t+q)*.5;
    const p=(u,v)=>orbitPoint(u,v),at=(u,v,H)=>p3(p(u,v),y+H);
    const A=p(t,edge),B=p(q,edge),C=p(q,-edge),D=p(t,-edge);
    // A full, gently chamfered section with a dark soffit. Alternating
    // boards show the direction of travel without enclosing the view.
    const band=(w,W,H,L,c,k)=>h.q(at(t,w,H),at(q,w,H),at(q,W,L),at(t,W,L),c,k);
    band(edge,-edge,-.013,-.013,0x534b5b,paving);
    band(edge,edge,-.014,-.427,brass,metal);
    band(edge,edge-.43,-.427,-.847,iron,grate);
    band(-edge,-edge,-.013,-.613,copper,metal);
    band(-edge,-edge+.52,-.613,-.847,slate,grate);
    band(-edge+.52,edge-.43,-.847,-.847,iron,metal);
    h.strip(A,B,y-.221,.126,.108,lit(0xffcf81,1.634),light);
    h.strip(C,D,y-.311,.085,.095,lit(pearl,1.011),light);
    h.strip(p(t,edge-.465),p(q,edge-.465),y-.006,.029,.069,brass);
    if(freeBay(mid)>=0){
       // Through-bolted, frameless glass in the forward viewing bay.
       g.face(A,B,y+.041,y+1.237,0x162839,optic);
       h.strip(A,B,y+.017,.077,.058,brass);
     }else cover(A,B);
    if(mid<westT||mid>eastT)cover(C,D,.047);
    if(q-t<.012)continue;
    d.strip(p(t,-1.844),p(t,1.96),y+.008,.017,.044,iron);
    const U=p(mid,1.562),V=p(mid,1.931);
    d.strip(U,V,y+.014,.022,.112,lit(i%6?ivory:blue,1.02),light);
    for(const j of [-1,0,1]){
       const u=mid+j*.00573;
       d.strip(p(u,-1.61),p(u,-1.35),y+.011,.027,.054,lit(ivory,.908),light)
    }
 }
 // Connect the two edges of the lookout to the inside of the annulus.
 const A=[xs,mouth],B=[xe,mouth],C=orbitPoint(eastT,-edge),D=orbitPoint(westT,-edge);
 cover(A,D);cover(B,C);
 h.q(p3(A,y-.015),p3(B,y-.015),p3(C,y-.015),p3(D,y-.015),0x51404f,paving);
 h.q(p3(A,y-.49),p3(B,y-.49),p3(C,y-.49),p3(D,y-.49),iron,metal);
 for(const [a,b] of [[A,D],[B,C]])h.face(a,b,y-.514,y-.016,copper,metal);
 for(let j=0;j<8;j++){
    const z=mouth-.47-j*.429;
    d.lamp(X,y+.01,z,.23,.024,.068,j%3?ivory:blue,1.122)
 }
 // Brackets below the walking surface tie both edges to surveyed
 // tower walls. No diagonal bracing runs through a visitor's eye line.
 const sockets=[
  [-213.64,217.76,-593.7],[-167.18,199.41,-588.23],[-161.45,187.13,-553.11],
  [-149.939,190.525,-546.221],[-153.25,187.128,-542.76],[-157.363,200.01,-538.16],
  [-168.571,216.248,-534.81],[-185.648,208.52,-535.142],[-201.757,197.204,-546.489],
  [-218.747,203.157,-548.076],[-225.36,211.459,-561.788],[-234.45,200.312,-588.365]
 ];
 for(let k=0;k<12;k++){
   const t=k*tau/12,anchor=sockets[k];let hub=p3(orbitPoint(t,-1.391),y-3.786);
   h.trim(anchor,hub,1.327,iron);
   const low=[anchor[0],anchor[1]-2.581,anchor[2]];
   h.trim(low,[hub[0],hub[1]-.945,hub[2]],.451,brass);
   for(const a of either){
      const u=p3(orbitPoint(t+a*.107,1.46),y-.628),v=p3(orbitPoint(t+a*.169,-1.64),y-.686);
      h.trim(u,hub,.68,copper);h.trim(v,hub,.437,slate);
      h.trim(anchor,p3(orbitPoint(t+a*.118,-1.76),y-.645),.448,slate)
   }
 }
 for(let k=0;k<4;k++){
    const t=tau*k/4;
    const col=[pearl,0x8cecc2,ivory,orange][k];
    for(let j=-15;j<=15;j++){
       const a=t+j*.004737;
       const length=j===0?1.577:j%5===0?.836:.36;
       d.strip(orbitPoint(a,1.837-length),orbitPoint(a,1.837),y+.021,.031,abs(j)%5===0?.079:.033,lit(col,j===0?1.369:.824),light)
    }
    // Raised beacons are placed on the inner guard only. The horizon
    // stays clear even when the camera is below typical standing height.
    for(const a of [-.135,.135]){
       const u=orbitPoint(t+a,-edge+.019),p=t+a;
       if(abs(u[0]-X)<3.449&&k===0)continue;
       h.profile(u[0],y+1.186,u[1],.217,2.402,.196,iron,grate,-p);
       h.lamp(u[0],y+2.025,u[1],.239,.904,.204,col,2,-p);
       d.profile(u[0],y+.714,u[1],.271,.58,.246,brass,metal,-p)
    }
 }
 // Cover the unused parts of the rear opening above the council room.
 for(let j=0;j<obs.north.length-1;j++){
   const a=obs.north[j],b=obs.north[j+1];
   const along=u=>[a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])];
   let holes=[0,1];
   for(const e of [-1,1]){
      const u=(X+e*1.797-a[0])/(b[0]-a[0]);if(u>0&&u<1)holes.push(u)
   }
   holes.sort((a,b)=>a-b);
   for(let i=1;i<holes.length;i++){
     const p=along(holes[i-1]),q=along(holes[i]);
     if(abs((p[0]+q[0])*.5-X)<1.79)continue;
     h.face(p,q,y-.062,y+5.17,0x77604e,facade);
     h.strip(p,q,y+.244,.528,.173,brass)
   }
 }
 sign(s,'rim',X,y+3.398,-546.024,2.688,0,1.946);
 sign(s,'window',X,y+3.424,-546.358,2.688,PI,1.763);
 // This upper footbridge has a free flight channel underneath.
 for(const mesh of [kit.add(h,'Orbital deck · complete annulus'),
 kit.add(g,'Orbital deck · glass edge',169,true),
 kit.add(d,'Orbital deck · inlaid ticks',142),
 kit.add(s,'Orbital deck · entrance',86)])if(mesh){mesh.userData.bridgeVolume=true;mesh.userData.solidRoof=true}
}

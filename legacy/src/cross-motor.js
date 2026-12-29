import * as T from 'three';
import {Part,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,cream,stone,teak,enamel,
  gold,orange,rose,peach,pearl,sky,mint,ice,metal,timber,glazing,glass,lampGlass,light,grate,lamp,PI,S,lerp,nudge} from './auric-kit.js';
import {rail,west,deck,carAt,lap} from './crosstown.js';
import {saloon} from './cross-saloon.js';

export const blue=0x1b6268,teal=0x2a8384,shell=0xdac7a1;
// One articulated shell, no vehicle sprite. The end windows share their
// opening edges with the floor, the signal lamp cowls and the roof return.
function cab(h,q,g,s){
 const P=lamp(pearl,2.637);
 const band=(p,c,k=metal)=>{
    for(let t of S)for(let j=1;j<p.length;j++){
       const [a,b,d,e]=p[j-1],[A,B,D,E]=p[j];
       h.q([s*a,b,t*d],[s*e,b,t*1.483],[s*E,B,t*1.483],[s*A,B,t*D],c,k);
       if(t===1)h.q([s*a,b,d],[s*a,b,-d],[s*A,B,-D],[s*A,B,D],c,k);
    }
 };
 band([[8.167,-.387,.886,7.345],[8.589,-.112,1.037,7.374],[8.647,.313,1.053,7.494]],blue);
 band([[8.647,.313,1.053,7.494],[8.63,.448,1.049,7.481]],brass);
 band([[8.63,.448,1.049,7.481],[8.537,.673,1.02,7.465],[8.423,.803,1.035,7.428]],shell);
 band([[8.423,.803,1.035,7.428],[8.386,.853,1.031,7.385]],ink);
 band([[7.762,2.469,1.028,6.876],[7.688,2.606,1.016,6.802],[7.526,2.713,.959,6.695]],blue);
 const A=[8.386*s,.853,1.031],B=[7.762*s,2.469,1.028];
 g.q(A,B,[B[0],B[1],-B[2]],[A[0],A[1],-A[2]],ice,glass);
 h.trim([A[0],A[1],0],[B[0],B[1],0],.066,iron);
 h.trim([A[0],A[1]-.042,0],[A[0]-s*.084,A[1]-.11,0],.072,brass);
 for(const t of S){
   const a=[A[0],A[1],A[2]*t],b=[B[0],B[1],B[2]*t],c=[6.876*s,2.469,1.483*t],d=[7.385*s,.853,1.483*t];
   g.q(a,b,c,d,ice,glass);
   g.q(c,d,[6.234*s,.853,1.483*t],[6.234*s,2.469,1.483*t],ice,glass);
   h.trim(a,b,.071,ink);h.trim(b,c,.091,bronze);h.trim(c,d,.079,iron);h.trim(a,d,.085,alloy);
   for(const [f,m,r] of [[-.14,7.619,.142],[.218,7.882,.078],[.656,7.614,.081]]){
     h.trim([6.314*s,f,1.478*t],[m*s,f,1.221*t],r,teal)
   }
   q.trim([8.664*s,.207,.496*t],[8.664*s,.207,.962*t],.094,P,light);
   q.trim([8.522*s,.635,.071*t],[8.522*s,.635,.694*t],.043,lamp(orange,1.497),light);
   q.trim([8.61*s,.209,.996*t],[7.412*s,.2,1.492*t],.064,P,light);
   q.cylinder(s*8.605,.023,.794*t,.109,.087,ink,metal,12,'x');
   q.cylinder(s*8.666,.024,.794*t,.071,.066,lamp(rose,1.797),light,12,'x');
   h.trim([8.245*s,.718,t*.899],[7.588*s,.672,t*1.235],.088,brass)
 }
 // Forward lounge; the track is automatic and the end seat looks through
 // the windscreen. A restrained cap over the coupler doubles as a sill.
 h.box(s*7.713,.33,0,1.341,.667,1.94,slate);
 h.box(s*7.684,.699,0,1.347,.104,1.988,teak,timber);
 h.box(s*7.417,.787,0,.129,.075,1.877,brass);
 h.box(s*8.154,-.363,0,.624,.197,.923,ink);
 h.box(s*8.395,-.357,0,.362,.134,.63,alloy);
 for(const t of S)q.box(s*7.77,.816,t*.714,.533,.148,.234,enamel)
}
function bogie(h,q,x){
 const y=-.622;
 h.box(x,-.405,0,2.883,.307,2.093,ink);
 h.box(x,y+.013,0,2.234,.283,2.398,alloy);
 for(const a of S){
    const u=x+a*.892;
    q.cylinder(u,y,0,.12,2.542,alloy,metal,8,'z');
    for(const s of S){
       h.disk(u,y,s*.912,.297,.343,iron,metal,12);
       q.disk(u,y,s*1.102,.292,.065,silver,metal,12);
       q.disk(u,y,s*1.17,.231,.072,iron,metal,12);
       q.box(u,y,1.236*s,.248,.327,.074,bronze);
       q.box(u,y-.04,1.278*s,.173,.207,.036,alloy)
    }
 }
 for(const s of S){
   h.box(x,-.493,1.301*s,2.401,.148,.104,iron);
   q.box(x,-.634,1.282*s,.768,.162,.092,night);
   for(let j=-3;j<=3;j++)q.box(x+j*.104,-.618,s*1.334,.053,.132,.049,brass);
   h.led(x,-.532,s*1.372,1.63,.044,.026,sky,1.588)
 }
}
function motor(h,q,g){
 const w=1.484;
 h.podium(footprint(0,0,16.614,2*w,1.074),-.328,.325,iron,0x706969,metal,slate);
 h.podium(footprint(0,0,15.096,2*w+.022,.747),2.48,.174,ink,alloy,metal,cream);
 h.podium(footprint(0,0,15.19,2*w+.004,.878),2.642,.133,blue);
 h.podium(footprint(0,0,14.964,2*w-.108,.814),2.764,.104,teal);
 h.podium(footprint(0,0,13.15,2.186,.557),2.866,.181,slate,iron);
 h.box(0,-.478,0,7.679,.398,2.266,ink);
 for(let j=-3;j<=3;j++){
   const a=1.561*j;
   q.box(a,3.038,0,1.313,.123,1.876,alloy,grate);
   for(let i of S)q.box(a,3.095,.93*i,1.414,.067,.083,ink)
 }
 for(const s of S){
    bogie(h,q,5.362*s);
    cab(h,q,g,s);
    h.box(0,2.596,w*s,13.752,.277,.123,blue);
    h.box(0,2.734,(w-.018)*s,13.59,.083,.128,bronze);
    h.led(0,2.654,(w+.052)*s,13.596,.034,.032,pearl,1.689);
    h.box(0,-.167,w*s,14.746,.238,.057,teal);
    h.box(0,-.335,(w-.163)*s,7.792,.227,.164,slate,grate);
    h.led(0,-.142,(w+.047)*s,14.786,.052,.046,sky,2.087);
    h.led(0,2.874,1.273*s,13.685,.056,.133,pearl,1.383);
    for(const a of S){
       const A=a*4.207,d=6.263;
       for(const [y,r,c] of [[.126,.288,blue],[.331,.122,teal],[.476,.168,shell],[.614,.112,brass],[.722,.108,blue]]){
          h.box(A,y,1.433*s,d,r,.146,c)
       }
       h.box(a*4.246,.811,1.426*s,6.391,.077,.163,iron);
       q.box(a*4.236,.318,1.514*s,6.31,.039,.021,brass);
       for(let i=0;i<4;i++){
          const u=a*(1.104+i*1.717);
          h.box(u,1.638,1.453*s,i===0?.139:.083,1.704,.119,iron);
          q.box(u,1.67,1.528*s,.034,1.564,.032,brass);
          if(i<3){
             const v=a*(1.104+(i+1)*1.717),z=1.452*s;
             g.q([u,.821,z],[v,.821,z],[v,2.469,z],[u,2.469,z],ice,glass);
             q.box((u+v)*.5,2.346,z,1.681,.047,.074,bronze)
          }
       }
       h.led(A,.633,1.513*s,6.203,.025,.024,pearl,.943);
       h.box(a*4.516,.249,1.534*s,1.594,.391,.066,ink);
       h.labelRect(38,a*4.516,.249,1.574*s,1.52,.376,1.592,s<0?PI:0)
    }
 }
 // Continuous rear picture window. The southern side is the sliding pair.
 h.box(0,.424,-1.437,2.169,.879,.129,enamel);
 h.box(0,.587,-1.428,2.224,.132,.181,brass);
 g.q([-1.112,.82,-1.436],[1.112,.82,-1.436],[1.112,2.477,-1.436],[-1.112,2.477,-1.436],ice,glass);
 h.box(0,2.419,1.495,2.793,.349,.196,iron);
 h.labelRect(38,0,2.442,1.603,2.53,.317,1.636);
 h.box(0,-.034,1.536,2.157,.068,.382,alloy);
 q.led(0,-.013,1.699,2.078,.046,.052,pearl,1.09)
}
function leaf(s,h,g){
 const u=.538*s,z=1.561;
 h.box(u,.279,z,1.054,.572,.086,teal);
 h.box(u,.483,z+.012,1.062,.189,.127,shell);
 h.box(u,.586,z,1.056,.032,.112,brass);
 h.box(u,2.179,z,1.064,.131,.112,blue);
 for(const a of S){
    const x=u+a*.496;
    h.box(x,1.347,z,.088,1.56,.112,ink);
    h.box(x,1.339,z+.063,.029,1.53,.043,bronze);
    if(a!==s)h.led(x,1.466,z-.049,.026,.412,.031,pearl,.696)
 }
 g.q([u-.496,.55,z],[u+.496,.55,z],[u+.496,2.169,z],[u-.496,2.169,z],ice,glass);
 h.box(u,1.247,z,.97,.032,.067,brass)
}
export function motorcar(work){
 const {root,api,add,kit}=work;
 const car=new T.Group();car.name='11 · JANUS 01';root.add(car);
 const h=new Part(),q=new Part(),g=new Part();
 const attach=(h,name,glass=false,p=car)=>add(h,'11 · '+name,207,{glass,parent:p,moves:true,fixed:false});
 motor(h,q,g);saloon(h,q,g,api);
 attach(h,'coach');
 const close=attach(q,'running gear');
 attach(g,'window returns',true);
 const slides=S.map(s=>{
    const plane=new T.Group(),h=new Part(),g=new Part();car.add(plane);
    leaf(s,h,g);attach(h,'doors',false,plane);attach(g,'door panes',true,plane);
    return plane
 });
 api.train=carAt;
 car.position.set(west,deck,rail);
 return (t,camera)=>{
   const {x,open,dir,closing}=carAt(t);
   api.car=x;car.position.x=x;
   kit.crossing.value.set(x,open,dir,+closing);
   const dist=camera.position.distanceTo(car.position)*(camera.userData.lodScale||1);
   car.visible=dist<224;close.visible=dist<104;
   slides[0].position.x=-open*1.088;
   slides[1].position.x=open*1.088
 }
}

// Rivet, berth seven. The ship is held by the large saddle inside the
// forge. This outside frame carries a much lighter, demounted lift fan.
import {datum} from './north-plan.js';
import {Press,lit,metal,light,grate,ink,slate,iron,brass,ivory,silver,tin,either} from './north-engine.js';
const {sin,cos,PI}=Math;
const oxide=0x9f351e,paint=0xe26124,gold=0xe7ad48,glow=0xff8134,arc=0xc2f3ff,
 tool=0x39495a,shoe=0x612b26,fillet=0x9a614b;
export function slipBearing({h,q,d,room,w,b,kit,x:cx,z:cz,yaw}){
 const a=w*.5-.266;
 // See the smaller pump on the bench through the glass below the crane.
 room.box(0,2.143,-3.842,w-.256,1.983,.316,tool,grate);
 for(let s of either){
    const x=(a-.339)*s;
    room.box(x,1.977,-2.72,.59,2.821,2.439,shoe);
    for(let j=0;j<6;j++){
       const y=.789+j*.402;
       room.box(x,y,-1.475,.541,.336,.095,j%2?oxide:fillet,grate);
       d.box(x,y+.071,-1.396,.256,.046,.092,silver)
    }
    room.lamp(s*.967,2.268,-3.622,.069,1.798,.109,arc,1.018);
    room.cylinder(x,1.081,-.834,.162,.917,oxide,metal,11);
    room.cylinder(x,1.61,-.834,.106,.203,tool,metal,9);
 }
 for(let j=-3;j<=3;j++){
    const x=j*.289,l=1.07-.077*Math.abs(j);
    d.box(x,2.48-l/2,-3.409,.067,l,.082,silver);
    d.ring(x,2.503,-3.401,.073,.025,j%2?paint:silver,metal,8,4)
 }
 room.box(-.074,.839,-1.179,2.636,.54,.893,oxide,grate);
 room.box(-.074,1.148,-1.179,2.817,.11,.969,iron);
 room.lamp(-.072,1.11,-.685,2.566,.057,.073,glow,.949);
 room.cylinder(-.18,1.557,-1.197,.397,1.579,tool,metal,14,'x');
 for(let j=0;j<8;j++)d.cylinder(-.937+j*.196,1.557,-1.197,.453,.069,j%4===0?paint:tin,metal,15,'x');
 for(let s of either)d.cylinder(-.178+s*.908,1.557,-1.197,.122,.36,silver,metal,9,'x');
 for(let i=0;i<3;i++){
   const x=.673+i*.161;
   d.cylinder(x,1.294,-.973,.063,.272,i===1?gold:paint,metal,8);
   d.box(x,1.459,-.974,.053,.087,.063,ivory)
 }
 room.box(-.322,3.032,-1.212,1.903,.203,.418,tool);
 room.lamp(-.322,2.911,-1.212,1.838,.049,.356,ivory,1.144);
 // Converging box girders at the street corner. Each flange and the shadow
 // in its centre have real thickness and are visible against the night.
 const H=5.48+(b.h-5.48)*.48;
 function spar(A,B,W,D,col){
   const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);
   const offset=(p,s,z=0)=>[p[0]+dy*s/l,p[1]-dx*s/l,p[2]+z];
   h.beam(A,B,W*.834,D*.468,col);
   for(const s of either){
     const a=offset(A,s*W*.43),b=offset(B,s*W*.43);
     h.beam(a,b,.173,D,paint);
     q.beam(offset(A,s*W*.41,D*.506),offset(B,s*W*.41,D*.506),.051,.042,fillet)
   }
   const n=Math.ceil(l/2.58);
   for(let j=0;j<n;j++){
     const m=A.map((v,k)=>v+(B[k]-v)*(j+.517)/n);
     q.beam(offset(m,-W*.424),offset(m,W*.424),.096,D*.83,oxide);
     for(const s of either)d.disk(...offset(m,s*W*.431,D*.533),.081,.082,tin,metal,6)
   }
 }
 for(const s of either){
    const toe=[s*a,4.145,-.142],head=[s*7.336,H-.962,-5.914];
    h.box(s*a,3.977,-.086,.865,.73,.877,ink,grate);
    h.box(s*a,4.296,-.086,1.038,.195,1.041,gold);
    spar(toe,head,1.072,1.072,0x73301e);
    spar([s*(a+.192),5.574,-.622],[s*7.172,13.116,-5.993],.695,.802,oxide);
    spar([s*6.286,12.312,-5.914],[s*2.317,H-.917,-.649],.844,.774,oxide);
    h.box(s*7.111,16.136,-6.084,.906,20.426,1.132,iron,grate);
    h.box(s*7.111,16.153,-5.477,.328,20.387,.168,gold);
    h.box(s*4.29,5.913,-4.187,4.692,.712,3.216,slate,grate);
    h.box(s*4.29,6.34,-4.187,4.779,.124,3.382,oxide);
    h.lamp(s*4.32,6.216,-2.526,4.532,.097,.126,glow,.891);
    for(let j=0;j<4;j++){
       const y=8.455+j*4.543;
       q.box(s*7.111,y,-6.062,1.074,.67,1.413,oxide);
       q.box(s*7.111,y-.304,-6.062,1.101,.147,1.456,gold);
       q.lamp(s*7.119,y+.107,-5.329,.518,.124,.085,arc,.843)
    }
    h.box(s*2.161,H-1.481,-.631,1.491,1.11,1.216,shoe);
    q.box(s*2.161,H-1.481,-.031,1.189,.474,.32,gold);
    h.box(s*2.161,H-1.02,-2.182,.442,1.872,9.18,oxide);
    h.box(s*2.161,H-1.938,-2.182,1.196,.258,9.284,paint);
    h.box(s*2.161,H-.088,-2.182,1.09,.186,9.373,paint);
    q.lamp(s*2.13,H-1.118,2.427,.217,.932,.109,glow,1.649)
 }
 // A maintenance gallery bridges the bay high above the pavement.
 const Y=H-3.813;
 h.box(0,Y,-4.65,13.974,.656,3.471,iron,grate);
 h.box(0,Y-.064,-2.877,14.06,.326,.119,paint);
 for(let j=-6;j<=6;j++){
   h.box(j*1.12,Y+.88,-3.071,.089,1.238,.089,gold);
   if(j%4===0)q.lamp(j*1.12,Y-.379,-3.219,2.976,.063,.431,arc,1.426)
 }
 for(const y of [Y+.719,Y+1.433])h.box(0,y,-3.072,13.523,.073,.097,gold);
 const CY=11.032,Z=.524;
 h.box(0,H-2.224,Z,5.883,.579,2.276,oxide,grate);
 h.box(0,H-2.596,Z,6.061,.216,2.448,gold);
 for(let s of either){
   const X=s*1.592;
   h.cylinder(X,H-3.323,Z,.713,1.717,iron,grate,12,'z');
   h.disk(X,H-3.323,Z+.894,.55,.215,paint,metal,12);
   h.disk(X,H-3.323,Z+1.016,.213,.171,silver,metal,8);
   for(let dX of either){
      const A=[X+dX*.429,H-3.514,Z],B=[X+dX*.318,CY+2.107,Z];
      h.beam(A,B,.084,.094,silver);
      q.beam([A[0],A[1],Z-.483],[B[0],B[1],Z-.427],.073,.088,fillet)
   }
   h.box(X,CY+2.217,Z,.911,.791,1.54,paint);
   h.box(X,CY+2.645,Z,.991,.125,1.686,gold);
   q.disk(X,CY+2.238,Z+.797,.212,.263,tin,metal,8)
 }
 // Segmented lift fan with a real intake. The staggered blade roots make
 // the direction of rotation visible even when the power is disconnected.
 const y=CY,z=Z;
 h.disk(0,y,z-1.144,2.35,.909,ink,metal,27);
 h.band(0,y,z-.266,2.031,2.541,2.194,oxide,metal,36);
 h.band(0,y,z+.832,2.087,2.596,.144,tin,metal,36);
 h.band(0,y,z+.96,2.151,2.362,.23,paint,metal,36);
 h.band(0,y,z+.891,2.038,2.069,.156,lit(glow,1.683),light,36);
 const wheel=new Press();
 h.disk(0,y,z-.692,1.972,.159,lit(0xff7246,.459),light,24);
 for(let j=0;j<18;j++){
    const a=j*PI/9;
    const pt=(r,turn,v)=>[r*cos(a+turn),y+r*sin(a+turn),z+v];
    wheel.q(pt(.711,0,.272),pt(.711,.192,.354),pt(2,.574,.383),pt(2,.284,.14),j%3?slate:tin,metal);
    wheel.trim(pt(.723,.196,.354),pt(2,.569,.417),.081,j%6? silver:gold);
    q.disk(...pt(2.443,0,.946),.087,.119,ink,metal,6);
    q.radial(0,y,z-.282,a,2.413,2.691,.227,1.286,j%3?shoe:gold);
    if(j%3===1)q.radial(0,y,z+1.104,a,2.155,2.377,.371,.123,gold)
 }
 wheel.disk(0,y,z-.058,.819,1.617,iron,metal,18);
 wheel.disk(0,y,z+.778,.707,.158,silver,metal,16);
 wheel.disk(0,y,z+.894,.556,.173,paint,metal,16);
 wheel.disk(0,y,z+.995,.233,.281,ink,metal,12);
 for(let i=0;i<8;i++)wheel.disk(.44*cos(i*PI/4),y+.44*sin(i*PI/4),z+.987,.057,.148,ivory,metal,6);
 // A chalk line on the hub marks the blade currently under inspection.
 // Index one blade at a time, using the scene clock, with a hold between tests.
 wheel.segment([.274,0],[.547,0],z+.997,.065,.03,lit(arc,.912),light);
 const rotor=kit.add(wheel,'Lifting gear · index test',Infinity,false,{moving:true});
 rotor.geometry.translate(0,-y,-z);
 rotor.position.set(cx+sin(yaw)*z,datum+y,cz+cos(yaw)*z);
 rotor.rotation.set(0,yaw,0,'YXZ');
 kit.changes.push((t,p,camera)=>{
   const factor=camera.userData.lodScale||1;
   rotor.visible=(Math.abs(p.x-cx)+Math.abs(p.z-cz))*factor<352;
   const lap=t/2.8,slot=Math.floor(lap),u=Math.min(1,(lap-slot)*1.847);
   rotor.rotation.z=-(slot+u*u*(3-2*u))*PI/9;
 });
 // Bottom ledge carries rub guards and the foot of the hoist.
 h.box(0,4.044,.186,2*a-.35,.444,.414,oxide,grate);
 for(let i=-3;i<=3;i++)q.segment([i*.401-.086,3.873],[i*.401+.086,4.208],.412,.179,.056,gold)
}

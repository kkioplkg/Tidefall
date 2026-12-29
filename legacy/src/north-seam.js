import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
import {dispatchHall} from './dispatch-hall.js';
import {centerX as U,centerZ as V,spines,clockFace} from './dispatch-plan.js';
import {dwell} from './line-twelve.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;
const seam=0xaba2ff,indigo=0x34366d,lapis=0x5e5aa3,alum=0x8a96b7,amber=0xffbd72;
function canopy(kit,h,g,d,Z,X,shade){
   // A split wing. The copper crest over Meridian is lower and quieter.
   const dark=shade?indigo:0x5b4345,colour=shade?seam:amber,l=shade?18.461:16.357;
   const end=shade?26:22;
   const segments=8;
   function frame(i,a,j=0){
     const q=i/segments,arc=sin(PI*q),lift=shade?4.819:2.176;
     const Y=platformTop+7.15+arc*lift;
     const u=X+a*(9.95+(shade?1.53:0)*arc);
     return [
       [u,Y-1.102,Z+l*(q*2-1)+a*.331],
       [X+a*7.481,Y-1.77,Z+(l+2.778)*(q*2-1)],
       [X+a*2.122,Y+1.211,Z+(end-1.152)*(q*2-1)],
       [X+a*.924,Y+1.827,Z+end*(q*2-1)]
     ][j]
   }
   for(const a of either){
     for(let j=0;j<=segments;j++){
       const f=k=>frame(j,a,k),p=k=>frame(j+1,a,k);
       for(let k=0;k<3;k++){
         // The clear mid-wing over the moving car spans two bays.
          // Intermediate glass joints rest on the longitudinal runners.
          if(a>0||k!==1||j%2===0)h.trim(f(k),f(k+1),k===1?.161:.233,alum);
         if(j===segments)continue;
         h.trim(f(k),p(k),k===1?.367:.293,dark);
         if(k===2||k===0){
           h.q(f(k),f(k+1),p(k+1),p(k),dark,metal);
           const raise=([x,v,z])=>[x,v+.161,z];h.trim(raise(f(k)),raise(p(k)),.167,lit(colour,1.913),light)
         }else{
           g.q(f(k),f(k+1),p(k+1),p(k),alum,clear);
           d.trim(j%2?f(1):f(2),j%2?p(2):p(1),.099,slate)
         }
       }
       if(j===segments)continue;
       h.trim(f(3),p(3),.326,alum);
       const down=q=>[q[0],q[1]-.185,q[2]];
       h.trim(down(f(3)),down(p(3)),.114,lit(ivory,1.739),light);
     }
     for(let j=0;j<5;j++){
       const B=frame(j+2,a,1);
       const z=Z+(j-2)*6.42;
       h.trim([X+a*8.832,y+6.63,z],B,.44,dark);
       h.trim([X+a*8.832,y+5.923,z],frame(j+2,a,0),.251,colour)
     }
     const v=Z+a*15.63;
     for(const x of [-1,1]){
       h.box(platformX+x*2.17,platformTop+5.529,v,.119,4.442,.129,tin);
       h.trim([platformX+x*2.17,platformTop+7.589,v],[X+x*1.97,platformTop+8.653,v],.173,slate);
       h.lamp(platformX+x*2.179,platformTop+4.017,v,.243,1.617,.245,colour,1.8)
     }
     for(const k of either)sign(h,shade?'terminal':'south',platformX,platformTop+3.994,v+k*.226,4.166,k>0?0:PI,2,dark,alum);
     for(let j=-6;j<=6;j++){
        d.lamp(platformX+a*2.411,platformTop+.024,Z+j*2.318,.11,.019,.78,colour,1.844)
     }
   }
   kit.pool(X,Z,colour,11.57,24.28,1)
}
export function northSeam(kit){
 const h=new Press(),d=new Press(),g=new Press(),X=platformX-2.543,Z=terminals[1];
 for(let j=0;j<2;j++)canopy(kit,h,g,d,terminals[j],X,j);
 dispatchHall(kit,h,d,g);
 // Two load-bearing steel spines carry inclined fins. No twisted glass.
 for(const {a,x:u,z,rise:H,base:B0,face} of spines){
    const base=y+B0,high=base+H;
    h.shell(face,base,high,a<0?0x353668:0x2b4864);
    h.podium(face,high-.063,.817,alum,iron);
    for(const t of either){
      const v=z+t*5.753;
      const up=[u-a*6.721,high+18.091,v-t*1.938];
      h.trim([u+a*4.106,high-7.124,v],up,.813,alum);
      h.trim([u-a*4.312,high-6.42,v],up,.789,indigo);
      h.trim([u+a*4.78,high-7.124,v],up,.216,lit(seam,2.321),light);
      const A=[u+t*4.548,high-8.778,v],B=[u+t*4.548,base,v];
      h.trim(A,B,.737,lapis);
      h.trim([A[0]+t*.476,A[1],v],[B[0]+t*.476,B[1],v],.296,lit(seam,1.687),light);
      h.lamp(up[0],up[1]+.244,up[2],.433,.511,.437,0xff617d,3.297)
    }
    for(let j=1;j<5;j++){
       h.rim(face,base+H*j/5,1.158,.916,indigo);
       h.rim(face,base+H*j/5+.643,.131,.841,lit(pearl,.917),light)
    }
 }
 for(let k=0;k<3;k++){
    const H=y+23.61+k*16.638;
    h.box(U,H,V,13.433,3.027,5.113,darkSteel);
    for(let a of either)h.lamp(U,H+.413,V+2.567*a,12.683,1.581,.089,k===1?ivory:seam,1.23)
 }
 for(let k=-1;k<=1;k++){
    const v=-850.652+k*5.448;
    const foot=[U+8.811,y+52.713+2.502*k,v],peak=[X-6.365,y+40.06+k*1.18,v+1.994];
    const tip=[X+8.906,y+21.067,-844.122+k*8.19];
    h.trim(foot,peak,.951,lapis);
    h.trim(peak,tip,.775,alum);
    h.trim([X-26.032,y+60.674,v],peak,.181,silver);
    for(let j=0;j<7;j++){
      const t=(j+.5)/7;
      const u=peak[0]*(1-t)+tip[0]*t;
      const H=peak[1]*(1-t)+tip[1]*t;
      const z=peak[2]*(1-t)+tip[2]*t;
      h.trim([u,H,z],[u,platformTop+9.53,z],.083,alum);
      if(j%2===0)h.lamp(u,H-.771,z,.183,1.573,.18,seam,1.662)
    }
    h.trim([U+11.379,y+18,v],peak,.715,indigo);
    const shift=v=>[v[0],v[1]+.61,v[2]];
    h.trim(shift(foot),shift(peak),.219,lit(seam,2.781),light);
    h.trim(shift(peak),shift(tip),.207,lit(blue,1.882),light)
 }
 // Twelve clock indices over the rail throat. A blade crosses them once
 // a minute, the narrow bar inside is tied to the movement of the train.
 const {x:cx,z:cz}=clockFace,cy=y+clockFace.height;
 // The clock sits on a cantilever from the west spine. Its two heels
 // now land outside the clear glass roof instead of above the cars.
 for(const s of either){
    h.trim([cx+s*6.339,cy-3.416,cz],[X-10.573,platformTop+7.286,-838.51+4.99*s],.337,alum);
    h.trim([cx+s*5.686,cy+4.052,cz-1],[U+8.713,y+45.414,V+9.61+s*4],.276,indigo)
 }
 h.band(cx,cy,cz,6.795,7.729,1.521,indigo,metal,48);
 h.band(cx,cy,cz+.781,7.18,7.477,.197,lit(seam,2.537),light,48);
 h.band(cx,cy,cz-.783,7.18,7.477,.197,lit(pearl,1.796),light,48);
 h.disk(cx,cy,cz,.978,1.972,brass,metal,16);
 const hand=new Press(),pointer=new Press();
 hand.trim([0,-1.7,0],[0,5.81,0],.337,lit(amber,2.44),light);
 pointer.trim([0,-1.48,0],[0,4.276,0],.328,lit(blue,2.11),light);
 for(let s of either)pointer.trim([0,4.24,0],[s*.548,3.458,0],.232,lit(blue,1.923),light);
 for(let j=0;j<12;j++){
    const a=tau*j/12,pt=(r,z=cz)=>[cx+r*cos(a),cy+r*sin(a),z];
    h.trim(pt(4.734),pt(7.217),.27,lit(j%3===0?ivory:seam,2.717),light);
    if(j%3===0)h.trim(pt(.46),pt(7.127),.113,alum)
 }
 const needle=kit.add(hand,'platform escapement',Infinity,false,{moving:true});
 const arrow=kit.add(pointer,'train register',Infinity,false,{moving:true});
 needle.position.set(cx,cy,cz+1.08);arrow.position.set(cx,cy,cz+1.457);
 kit.api.seamClock={needle,arrow};
 // Gold crosses XII when North Seam dispatches the first shift.
 // Blue rests at XII in the north and VI in the south, and sweeps
 // clockwise between them in exact proportion to track position.
 kit.changes.push(()=>{
    const q=kit.api.shift.peek();
    const f=(q.z-terminals[1])/(terminals[0]-terminals[1]);
    needle.rotation.z=-tau*(q.time-dwell)/60;
    arrow.rotation.z=-PI*(q.terminal===1?f:2-f)
 });
 for(let a of either){
   const u=cx+6.339*a;
   h.trim([u,cy+3.416,cz],[u,y+38.403,-847.499],.317,alum);
   h.trim([u,cy-3.416,cz],[X-9.412,platformTop+9.411,-840.553],.317,lapis)
 }
 sign(h,'turn',U,y+3.834,V+12.781,8.38,0,1.932);
 sign(h,'terminal',U+11.644,y+3.86,V,8.45,PI/2,2.412,indigo,alum);
 kit.pool(X-15.636,-852.38,seam,12,15,.886);
 kit.add(h,'Seam · twelve indices');kit.add(d,'platform edge lights',104);kit.add(g,'Seam · folded wing roofs',428,true)
}
const darkSteel=0x2b354f;

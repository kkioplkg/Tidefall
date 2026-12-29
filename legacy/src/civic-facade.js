import {FORUM} from './observatory-layout.js';
import {BRASS,STEEL,GRILLE,black,navy,ink,steel,indigo,alloy,bronze,brass,honey,pearl,ice,jade,point} from './observatory-material.js';

// The four corners are shared with the sloping copper roof of the hotel.
// The west-facing return comes right into the view from the north window.
export function hotelReturn(work,plan){
 const {hull,face}=plan.atrium;
 const o=work.craft('Atria · north return / fin lights and bridge',FORUM,272);
 const {box,post,quad,orb,drum}=o;
 const top=i=>face[i].hi,back=i=>hull[hull.length-1-i].hi;
 const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
 const plus=([x,y,z],X,Y,Z)=>[x+X,y+Y,z+Z];
 for(let i of [2,4,6,7]){
   const a=top(i),b=top(i+1),c=back(i+1),d=back(i);
   const dir=i<5?1:-1,span=Math.abs(a[1]-b[1]);
   const N=Math.max(1,Math.round(span/3.595));
   const q=(s,t,h=.061)=>plus(mix(mix(a,b,s),mix(d,c,s),t),dir*h,.018,0);
   for(let k=0;k<=7;k++){
     const t=k/7;
     post(q(0,t,.073),q(1,t,.073),k%7?.081:.173,k%7?indigo:bronze,.021,BRASS,undefined,5);
     if(k===0||k===7||k===2)post(q(0,t,.211),q(1,t,.211),k===2?.039:.055,k===2?ice:honey,k===2?.457:.713,BRASS,undefined,5)
   }
   for(let j=0;j<N;j++){
     const u=(j+.174)/N,v=(j+.693)/N;
     post(q(j/N,0,.094),q(j/N,1,.094),.071,bronze,.051,BRASS,undefined,5);
     for(let k=0;k<7;k++){
       const left=(k+.076)/7,right=(k+.956)/7;
       const tint=(j*13+k*29+i*17)%19;
       const c=tint%3?0xefbc89:0x8facdf;
       const w=tint>13?.081:tint<7?.021:.012;
       quad(q(u,left),q(u,right),q(v,right),q(v,left),c,w,GRILLE);
       if(tint>13){
         post(q(u,left,.129),q(u,right,.129),.033,k%2?pearl:ice,.571,STEEL,.027,5);
         if(k%2)post(q(u,right-.017,.122),q(v,right-.017,.122),.026,steel,.124,BRASS,.037,6)
       }
     }
   }
   o.lamp(...q(.642,.271,1.471),i===4||i===6?honey:ice,1.011,5.69)
 }
 const a=top(5),b=top(6),c=back(6),d=back(5);
 const q=(u,v,h)=>plus(mix(mix(a,b,u),mix(d,c,u),v),0,h,0);
 const Y=Math.max(a[1],b[1])+.312;
 const h=(u,v,y)=>{const p=q(u,v,0);p[1]=Y+y;return p};
 quad(h(0,0,.04),h(1,0,.04),h(1,1,.04),h(0,1,.04),navy,0,GRILLE);
 for(let v of [0,.966]){
   post(h(0,v,0),h(1,v,0),.188,bronze,0,BRASS,.166,6);
   post(h(0,v,1.142),h(1,v,1.142),.042,brass,.312,BRASS);
   post(h(0,v,.198),h(1,v,.198),.038,honey,.917,STEEL);
   for(let j=0;j<17;j++)post(h(j/16,v,0),h(j/16,v,1.148),.032,steel,.063,BRASS)
 }
 for(let j=0;j<7;j++){
    const u=(j+.55)/7;
    for(let t of [.09,.833]){
      post(h(u,t,0),h(u,t,2.443),.057,bronze,.031,BRASS);
      drum(...h(u,t,2.481),.138,.412,pearl,1.025,BRASS,10,.098);
      drum(...h(u,t,2.718),.123,.047,brass,0,BRASS,10)
    }
    const [x,y,z]=h(u,.415,.387);
    box(x,y,z,2.149,.752,8.14,ink,0,GRILLE);
    box(x,y+.396,z,2.048,.047,7.944,bronze,0,BRASS);
    for(let k=-3;k<=3;k++){
      orb(x+.4*Math.sin(k*7.221),y+.601,z+k*.978,.629,.659+.277*Math.sin(j*79+k),.71,0x296365,.043,STEEL,null,7)
    }
 }
 o.finish()
}

// The railway drops visitors a block east of the old rain garden.
// At the limit of the street a double rib straddles road and footway.
// Its ridge is low to keep the much taller reservoir sail visible behind.
import {Press,lit,metal,light,timber,grate,iron,slate,brass,copper,ivory,tin,clear,tau,either} from './north-engine.js';
import {datum as y} from './north-plan.js';
import {sign} from './north-type.js';
const {PI,cos,sin,max,min,hypot}=Math;
const apple=0x8ceec2,milk=0xffda91,patina=0x456e72,oak=0x7c453c;
import {gardenGate,gardenTrail} from './terrace-plan.js';
export {gardenGate,gardenTrail};
export function parkGate(kit){
 const h=new Press(),g=new Press(),d=new Press();
 const [x,z]=gardenGate;
 const curve=(a,k,H=0)=>[
   x+2.01*k+.371*sin(a*PI*2+.411),
   y+H+3.674+(k===1?5.153:4.931)*sin(PI*a)**.697+.494*sin(PI*2*a+k*.231),
   z-6.439+12.878*a
 ];
 for(let s of either){
   const root=z+s*6.439;
   for(let k of either){
     const a=s>0?1:0,[U,H,V]=curve(a,k);
     h.cylinder(U,y+.186,V,.621,.438,slate,grate,12);
     h.cylinder(U,y+.537,V,.533,.242,copper,metal,12);
     h.cylinder(U,y+.671,V,.514,.059,lit(milk,1.634),light,12);
     h.cylinder(U,y+1.96,V,.321,2.631,oak,timber,12);
     h.cylinder(U,y+3.262,V,.412,.272,brass,metal,12);
     h.cylinder(U,y+(H-y+3.27)*.5,V,.293,H-y-2.94,patina,metal,12);
     for(let t of either){
        h.lamp(U+.273*t,y+1.974,V,.106,2.548,.127,apple,.942);
        d.cylinder(U,y+1.974+t*.799,V,.344,.062,brass,metal,12)
     }
     h.beam([U,y+2.835,V],curve(a-s*.132,k,-.108),.224,.239,brass);
     kit.solid(U,V,1.234,1.207,.352,'park threshold');
     kit.pool(U,V,apple,6.42,5.856,.691)
   }
   for(let i=0;i<32;i++){
      const u=i/32,v=(i+1)/32;
      for(let [e,w,m,j] of [[.291,.325,patina,metal],[.086,.219,oak,timber],[-.148,.186,copper,metal],[-.31,.089,lit(milk,1.487),light]]){
        h.beam(curve(u,s,e),curve(v,s,e),w,w,m,j)
      }
      const A=curve(u,s,.127),B=curve(u,0,.137);
      if(i%2===0)d.beam(A,B,.124,.116,patina);
      if(i%4!==0)g.q(A,B,curve(v,0,.118),curve(v,s,.131),0x83bfae,clear);
      if(i%4===1){
         let [x,H,z]=A;
         d.cylinder(x,H-.456,z,.141,.161,lit(apple,1.346),light,8)
      }
   }
 }
 for(let i=0;i<13;i++){
    const a=i/12,p=curve(a,-1,.451),q=curve(a,1,.451);
    h.beam(p,q,.196,.221,brass);
    h.trim(curve(a,-1,.573),curve(a,1,.573),.082,lit(i%3===0?milk:apple,1.279),light)
 }
 for(const k of either){
   const name=k===1?'park':'terminal',w=5.421;
   const H=y+6.568,Z=z+.963;
   const U=x;
   sign(h,name,U+k*.265,H,Z,w,k*PI*.5,1.564,slate,brass);
   for(const t of either){
      const V=Z+t*2.352,a=(V-z+6.439)/12.878,q=curve(a,k,.183);
      h.trim([U+k*.201,H+.685,V],q,.114,brass)
   }
 }
 // A narrow pair of brass channels in the footway follows the turn to
 // the garden. The curved last reach avoids the lantern and raised beds.
 const path=gardenTrail;
 for(let j=1;j<path.length;j++){
    const [A,B]=path[j-1],[C,D]=path[j],X=C-A,Z=D-B,L=hypot(X,Z),n=Math.ceil(L/2.221);
    for(let i=0;i<n;i++){
       const P=(a,l,w)=>[A+a*X-l*Z/L,y+w,B+a*Z+l*X/L];
       for(let s of either){
          h.trim(P(i/n,s*.218,.038),P((i+1)/n,s*.218,.038),.079,brass);
          d.trim(P((i+.12)/n,s*.159,.053),P((i+.78)/n,s*.159,.053),.044,lit(apple,1.477),light)
       }
       if(i%3===0){
          const [x,,z]=P(i/n,0,0);kit.pool(x,z,apple,2.246,2.188,.386)
       }
    }
 }
 kit.add(h,'Starmere · Garden threshold');kit.add(d,'Starmere · Tracks to the lake',124);
 kit.add(g,'Starmere · dew louvers',237,true)
}

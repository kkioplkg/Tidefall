import {opaque} from './north-visibility.js';
import {Part,PI,tau,S,lerp,lamp,nudge,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
  sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,
  metal,timber,concrete,tile,glazing,light,grate,glass,lampGlass} from './auric-kit.js';
import {slab as Y} from './auric-plan.js';
const {sin,cos,PI:pi}=Math;
const letters={
 A:[[[0,0],[.394,.964],[.671,.964],[1.039,0]],[[.182,.371],[.88,.371]]],
 U:[[[0,.964],[0,.281],[.061,.147],[.232,.042],[.464,0],[.732,.038],[.937,.159],[1,.303],[1,.964]]],
 R:[[[0,0],[0,.964],[.683,.964],[.872,.907],[.967,.767],[.967,.627],[.873,.502],[.667,.446],[.047,.446]],[[.515,.451],[1,0]]],
 I:[[[.331,.964],[.331,0]],[[.061,.964],[.601,.964]],[[.064,0],[.598,0]]],
 C:[[[1,.714],[.879,.879],[.684,.957],[.465,.967],[.214,.881],[.056,.698],[.021,.481],[.063,.264],[.212,.099],[.461,.022],[.678,.038],[.886,.126],[1,.288]]]
};
// Raised bronze letterforms with a separate channel for the illuminated
// core. A real shadow gap separates the letters from the blade behind.
function name(h,d,x,y,z){
 const word='AURIC',position=[-4.039,-2.235,-.424,1.289,2.556];
 for(let j=0;j<word.length;j++){
    const glyph=letters[word[j]];
    const at=([u,v],r)=>[x+position[j]+u*1.359+.147*v,y+v*1.392,z+r];
    for(const line of glyph)for(let i=1;i<line.length;i++){
      const a=line[i-1],b=line[i];
      h.beam(at(a,.0),at(b,.0),.163,.18,bronze);
      h.beam(at(a,.121),at(b,.121),.086,.051,lamp(pearl,1.517),light);
      d.beam(at(a,.155),at(b,.155),.032,.022,lamp(gold,1.863),light)
    }
 }
}
// The old square looks north through the long axis of this two-bay
// arcade. The focus line of the canopy is offset toward Sapphire.
export function arcade({add,bulb,block,scene}){
 const barrier=opaque(scene);
 const h=new Part(),d=new Part(),w=new Part();
 const X=-142.681,Z=-458.51;
 for(let s of S){
   const x=X+s*5.808;
   for(const z of [Z-3.643,Z+3.643]){
      const k=s<0?sky:gold;
      block(x-.472,x+.472,z-.453,z+.453);
      h.podium(footprint(x,z,1.204,1.179,.212),Y,.322,slate,alloy,concrete);
      h.podium(footprint(x,z,1.062,1.037,.203),Y+.322,1.056,iron,brass,metal);
      h.podium(footprint(x,z,.812,.789,.168),Y+1.377,6.193,slate,alloy,metal);
      h.podium(footprint(x,z,.989,.947,.127),Y+1.397,.072,lamp(k,1.315),brass,light);
      h.podium(footprint(x,z,1,1,.139),Y+7.064,.644,bronze,slate);
      h.box(x,Y+7.739,z,1.212,.187,.849,alloy);
      for(const i of S){
         h.box(x+i*.391,Y+4.29,z,.15,5.511,.463,bronze,grate);
         h.led(x+i*.479,Y+4.246,z,.029,4.924,.096,k,1.328);
         h.box(x,Y+4.471,z+i*.411,.343,5.643,.183,iron,grate);
         h.led(x,Y+4.436,z+i*.514,.078,5.191,.039,k,.748);
         for(let j=0;j<4;j++)d.box(x,Y+1.67+j*1.721,z+.516*i,.426,.042,.057,brass);
      }
      const inward=[x-2.811*s,Y+7.163,z];
      h.beam([x,Y+3.914,z],inward,.236,.406,bronze);
      h.beam([x-.212*s,Y+3.439,z+.214],nudge(inward,0,-.177,.214),.101,.082,alloy);
      d.beam([x-.31*s,Y+3.379,z+.278],nudge(inward,0,-.277,.278),.044,.039,lamp(k,1.417),light);
      h.trim([x,Y+5.841,z],[x-1.374*s,Y+5.674,z],.238,brass);
      h.trim([x-1.431*s,Y+5.654,z],[x-1.431*s,Y+7.391,z],.17,brass);
      bulb(x,Y+3.917,z,k,2.13,4.368,6.571,4.391);
      for(let r of [.638,.714])d.ring(x,Y+.018,z,r,.016,bronze,metal,22,4,'y');
   }
   // The inner face of each bearer has a suspended, double-sided route totem.
   h.box(x,Y+7.572,Z,.812,.69,8.884,slate,grate);
   h.box(x,Y+7.398,Z,.879,.071,8.763,copper);
   h.led(x-s*.435,Y+7.621,Z,.028,.082,8.522,s>0?peach:sky,1.42);
   for(const dz of [-1.666,0,1.666]){
     h.box(x,Y+7.256,Z+dz,1.01,.178,.283,brass);
     d.cylinder(x,Y+7.114,Z+dz,.128,.09,pearl,lampGlass,12);
   }
   const sx=x-1.826*s;
   const z=Z+2.928;
   h.box(sx,Y+4.723,z,2.561,1.032,.166,iron,grate);
   for(let sign of S){
     h.labelRect(sign<0?4:s<0?5:2,sx,Y+4.725,z+.091*sign,2.468,.963,1.411,sign<0?pi:0);
     h.box(sx+.97*sign,Y+6.091,z,.072,1.813,.102,brass);
     h.box(sx,Y+4.726+.524*sign,z,2.524,.053,.221,brass)
   }
 }
 const blade=(i,s,o=0)=>[X+[-6.764,-5.406,-1.899,.058,3.074,6.068,6.784][i],
    Y+[7.381,7.83,10.658,10.658,9.916,7.761,7.381][i]+o,Z+s];
 for(let j=0;j<=10;j++){
   const z=-4.72+j*.944;
   for(let i=0;i<6;i++){
     const a=blade(i,z),b=blade(i+1,z);
     const wide=j%5===0;
     h.beam(a,b,wide?.312:.144,wide?.341:.127,wide?alloy:bronze);
     if((j===0||j===10)&&i!==0&&i!==5)
       h.beam(nudge(a,0,.006,j?.194:-.194),nudge(b,0,.006,j?.194:-.194),.072,.047,lamp(gold,1.147),light);
     if(j===10)continue;
     if(j%2&&i>0&&i<5){
       w.q(a,b,blade(i+1,z+.944),blade(i,z+.944),i>2?ice:pearl,glass)
     }else h.q(a,b,blade(i+1,z+.944),blade(i,z+.944),i%2?indigo:enamel,glazing);
     if(i===2||i===3)d.beam(nudge(a,0,-.148,0),nudge(b,0,-.148,0),.042,.071,lamp(j%2?ice:peach,.984),light)
   }
 }
 for(let j=0;j<7;j++)h.trim(blade(j,-4.76),blade(j,4.76),.165,slate);
 for(const sign of S){
    const z=Z+3.643*sign;
    barrier([X-6.48,z],[X+6.48,z],Y+7.14,Y+7.702);
    h.box(X,Y+7.421,z,12.962,.564,.524,iron,grate);
    h.box(X,Y+7.124,z,12.732,.102,.587,brass);
    h.led(X,Y+7.041,z,10.791,.057,.175,pearl,1.916);
    for(let i=1;i<=5;i++){
      const [u,y]=blade(i,0);
      h.box(u,(Y+7.571+y)*.5,z,.176,y-Y-7.571,.224,bronze);
      if(i!==5)h.trim([u,Y+7.623,z],blade(i+1,sign*3.643),.102,alloy);
    }
 }
 const z=Z+4.99;
 barrier([X-4.789,z],[X+4.789,z],Y+6.839,Y+8.771);
 h.box(X,Y+7.805,z,9.58,1.934,.163,ink,grate);
 for(const s of S){
    h.box(X,Y+7.805+.939*s,z+.087,9.577,.053,.127,brass);
    h.box(X+s*4.775,Y+7.805,z+.012,.178,1.973,.268,bronze);
    for(let j=-2;j<=2;j++)d.box(X+s*4.457,Y+7.817+j*.211,z+.119,.292,.051,.043,lamp(s>0?peach:sky,.893),light);
    for(let u of [2.85,3.36,3.827])h.trim([X+u*s,Y+7.637,z-.071],[X+u*s,Y+7.637,Z+3.614],.141,bronze)
 }
 name(h,d,X,Y+7.091,z+.186);
 for(let k=0;k<6;k++){
   const zz=Z+4.318-k*1.751,x=X-.447;
   const center=Y+8.547-.121*k;
   h.rail([x,Y+10.46,zz],[x,center,zz],.024,brass,metal,5);
   h.cylinder(x,center,zz,.216,.263,bronze,metal,8);
   h.sphere(x,center-.284,zz,.208,lamp(pearl,1.259),lampGlass,9,1.263,1);
   bulb(x,center-.51,zz,peach,1.11,4.421,9.611,3.48);
 }
 add(h,'AURIC · arrival colonnade',261);
 add(d,'AURIC · cable lights',99);
 add(w,'AURIC · skylights',173,{glass:true})
}

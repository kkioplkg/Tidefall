import {Draw,wood,slate,bronze,glow,linear,street,titan,porcelain} from '../mesh.js';
import {bridge as B,ribbon as R,width as W,deckHeight as Y} from './path.js';
const {PI,sin,cos,abs,hypot,min,max,ceil}=Math;
// Wind harp: two offset shallow tied arches lean out over the river.
// A widened lookout lies between the strings, never between the railings.
export function lyre(p){
 const g=new Draw('Lyre · twin chords'),stays=new Draw('Windstrings · ash and bronze'),d=new Draw('Lyre · dowels'),
 stone=0x91877b,ivory=0xd4d2bf,copper=0xb78044,ash=0x915734,green=0x32474a,dark=0x293538,night=linear(0xffbc72,1.39);
 const band=(s,t,a,b,c,f,v,h,k=slate)=>{
   g.polygon([R(s,a,v),R(s,b,v),R(t,f,v),R(t,c,v)],h,k)
 };
 const total=128,step=B.len/total;
 for(let i=0;i<total;i++){
   const s=i*step,t=(i+1)*step,u=W(s),w=W(t);
   band(s,t,-u,u,-w,w,0,0x9d8f80,street);
   g.truss(R(s,0,-.721),R(t,0,-.721),5.48,1.392,green,bronze);
   for(let sign of [-1,1]){
     const a=sign*u,b=sign*w;
     g.polygon([R(s,a,0),R(s,a,-.42),R(t,b,-.42),R(t,b,0)],ivory,slate);
     g.polygon([R(s,a,-.42),R(t,b,-.42),R(t,sign*2.62,-1.18),R(s,sign*2.62,-1.18)],dark,titan);
     g.truss(R(s,a,-.277),R(t,b,-.277),.076,.145,copper,bronze);
     band(s,t,sign*2.457,a,sign*2.457,b,.007,ash,wood);
     band(s,t,sign*2.322,sign*2.362,sign*2.322,sign*2.362,.006,copper,bronze);
     g.truss(R(s,a,1.142),R(t,b,1.142),.118,.089,ash,wood);
     g.truss(R(s,a,.182),R(t,b,.182),.08,.106,green,bronze);
     g.truss(R(s,a,.049),R(t,b,.049),.206,.121,stone,slate);
     const m=R(s,a,-.26),n=R(s,a,1.11);
     g.pin(m,n,.061,green,bronze,6,.048,false);
     stays.truss(R(s,a-sign*.021,1.056),R(t,b-sign*.021,1.056),.044,.028,night,glow);
     for(let h of [.393,.627,.86])
       stays.truss(R(s,a,h),R(t,b,h),.024,.024,green,bronze);
     if(i%4===0){
        const to=R(s,sign*(u+.28),-.337);
        g.truss(R(s,sign*2.141,-1.112),to,.386,.323,ivory,slate);
        g.pin(R(s,a,1.142),R(s,a,1.174),.073,copper,bronze,9);
     }
     for(let j=0;j<7;j++){
       const l=s+j*step/7;
       d.truss(R(l,sign*2.502,.01),R(l,sign*(W(l)-.079),.01),.009,.006,dark,bronze);
     }
   }
   if(i%2===0){
      d.truss(R(s,-2.372,.006),R(s,2.372,.006),.021,.009,0x635e55,slate);
      if(i%8===0){
        for(let side of [-1,1])for(let j=0;j<3;j++)d.truss(R(s+j*.099,side*2.071,.009),R(s+j*.099,side*2.271,.009),.032,.009,copper,bronze)
      }
   }
 }
 for(let sign of [-1,1]){
   const start=sign<0?29.75:72.25,len=170;
   const A=(k,r=0,y=0)=>{
      const s=start+k*len,phi=4*k*(1-k),o=R(s,sign*(4.56+phi*4.75)+r,y);
      o[1]=Y(start)*(1-k)+Y(start+len)*k-1.01+33.2*phi+y;
      return o
   };
   for(let i=0;i<60;i++){
      const a=i/60,b=(i+1)/60;
      g.truss(A(a),A(b),1.257,.867,ivory,slate);
      g.truss(A(a,.619*sign),A(b,.619*sign),.111,.461,green,titan);
      stays.truss(A(a,-.611*sign,.106),A(b,-.611*sign,.106),.113,.102,copper,bronze);
      g.truss(A(a,-.528*sign,.413),A(b,-.528*sign,.413),.106,.092,night,glow);
      if(i===0||i%3)continue;
      const t=start+len*a,q=R(t,sign*(W(t)+.243),-.257);
      g.pin(q,A(a),.058,green,titan,6,.056,false);
      stays.pin(q,A(a),.051,copper,bronze,6,.029,false);
      g.truss(R(t,sign*2.25,-1.13),q,.322,.286,ivory,slate);
      stays.pin(q,q.map((n,j)=>n+(A(a)[j]-n)*.117),.102,copper,bronze,6,.073)
   }
 }
 for(const s of [0,29.75,72.25,199.75,242.25,272]){
    const post=(offset,y)=>B.p(s,y,offset),h=Y(s);
    g.truss(post(0,-2.85),post(0,.56),6.72,3.87,green,slate);
    g.truss(post(-3.576,h-1.13),post(3.576,h-1.13),2.51,1.252,ivory,slate);
    for(let dir of [-1,1]){
       g.truss(post(dir*1.518,-.118),post(dir*4.676,h-1.273),1.817,1.43,stone,slate);
       g.truss(post(dir*1.402,-1.167),post(dir*1.578,h-1.26),1.093,1.37,green,titan);
       g.truss(post(dir*4.678,h-1.181),post(dir*2.515,h-.96),2.54,1.451,ivory,slate);
    }
 }
 for(let end of [0,B.len])for(let dir of [-1,1]){
    const q=dir*B.half;
    g.pin(R(end,q,-1.328),R(end,q,1.387),.213,ivory,slate,8,.179);
    g.pin(R(end,q,1.38),R(end,q,1.605),.162,night,glow,12);
    g.pin(R(end,q,1.605),R(end,q,1.641),.225,copper,bronze,12)
 }
 p.add(g,{role:'lyre',cut:5500});p.add(stays,{role:'lyre-metal',cut:663,layer:false});
 p.add(d,{role:'lyre-joinery',cut:114,layer:false,cast:false})
}

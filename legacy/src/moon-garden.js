// Moonvine Court. The physical arch, paving and plan all use the same
// sight line from the railway across the reservoir.
import {moonBranch} from './moon-branch.js';
import {bush} from './north-sunfold.js';
import moonvine from '../assets/workshop/moonvine.model.json';
import {foundry} from './workshop.js';
import {Press,metal,light,lit,concrete,paving,brass,tin,copper,ink,iron,slate,either,tau} from './north-engine.js';
import {datum as y} from './north-plan.js';
import {axis,arcades,bays,yaw,heel,station,sightWalk} from './moon-garden-plan.js';
const {sin,cos,PI}=Math;
const mint=0x96ebd6,opal=0xb0a3ff,rose=0xf792c4,amber=0xffc278,soil=0x273735;
const pt=([x,z],h)=>[x,y+h,z];
const pos=(u,v,h)=>pt(axis(u,v),h);
function parade(kit,h,d){
 const [x,z]=axis(0,station);
 const arch=foundry(moonvine,{name:'Starmere · Moonvine',origin:[x,y,z],yaw,
    ambient:[.243,.256,.366],key:[-6.7,5.03,7.517],fill:[6.13,7.21,-2.019],lampSize:3.919,
    tungsten:[.935,.601,.346],day:[.412,.717,1.136],strength:.937});
 arch.group.userData.solidRoof=true;kit.group.add(arch.group);
 kit.api.arcadeView={group:arch.group,frame:arch.links.Frame,axis};
 for(const loop of arcades){
   kit.polygon(loop,.333,'vine terrace');
   h.podium(loop,y-.036,.218,iron,soil,concrete);
   h.rim(loop,y+.182,.064,.099,copper)
 }
 for(const side of either){
    for(let j=0;j<bays.length;j++){
       const t=bays[j],[x,z]=heel(side,t);
       kit.shadow(x,z,.93,.98,.05,.76);
       const [a,b]=heel(side,t,-1.318);
       kit.pool(a,b,j%2?amber:mint,3.334,3.556,.625);
    }
 }
}
// The copper crescent marks where the eye, six keystones and the top
// of the collector line up. The holes in the inlay expose the wet stone.
function pavingFan(kit,h,d){
 const moon=(a,r,H=.067)=>pos(r*cos(a),r*sin(a),H);
 const n=64;
 const stone=[0x454557,0x536469,0x614f53,0x805e54,0x645361,0x474058];
 const [u,v]=axis(0,0);
 for(const s of either){
   for(let j=0;j<bays.length-1;j++){
     const l=bays[j],r=bays[j+1];
     for(let i=0;i<7;i++){
       const t=l+(r-l)*(.255+.083*i),[x,z]=heel(s,t,(i%3-1)*.237);
       bush(d,x,y+.15,z,.37+.29*sin(i*2.39+j)**2,2917+j*4+i,8,false);
       const q=pt(heel(s,t,(i%3-1)*.237),.56+.12*cos(i*5.5));
       d.trim([x,y+.20,z],q,.022,0x376753,metal);
       const petal=a=>[x+.117*cos(a),q[1]+.061,z+.117*sin(a)];
       for(let k=0;k<5;k++){
          let a=k*1.256+i;
          d.tri(q,petal(a),petal(a+1.11),lit(i%2?opal:rose,.794),light)
       }
     }
   }
 }
 const course=(k,s,r=0,H=.035)=>{
    const leaf=Math.max(0,sin(PI*k))**.801;
    return pos(s*(.832+leaf*(2.87+.71*k)+r),1.29+19.47*k,H)
 };
 for(let i=0;i<46;i++){
    const a=i/46,b=(i+1)/46;
    for(let side of either){
       const A=(s,r,H)=>course(a,s,r,H),B=(s,r,H)=>course(b,s,r,H);
       h.q(A(0),A(side),B(side),B(0),i%2?0x55475a:0x635462,paving);
       h.q(A(side),A(side,.24),B(side,.24),B(side),brass,metal);
       h.q(A(side,-.048,.049),A(side,.014,.049),B(side,.014,.049),B(side,-.048,.049),lit(i%3?amber:opal,.744),light)
    }
 }
 // Each flush leaf follows the exact local axis, without floating above a stair.
 for(let side of either){
    for(let k=0;k<5;k++)for(let j=0;j<15;j++){
       const point=(t,w,H=.051)=>{
          const l=.211+sin((.09+k*.18)*PI)*2.21;
          return pos(side*(.133+t*l+.293*w*sin(t*PI)),2.81+3.191*k+1.476*t+.46*sin(t*PI)-.45*w*sin(t*PI),H)
       };
       const a=j/15,b=(j+1)/15;
       for(const s of either)d.q(point(a,0),point(a,s),point(b,s),point(b,0),s===1?steel(k):stone[k],metal);
       d.q(point(a,.081,.059),point(a,.156,.059),point(b,.156,.059),point(b,.081,.059),lit(k%2?amber:mint,.82),light)
    }
 }
 function steel(k){return [0x759f9c,0x946c4e,0x7e8288,0xab7047,0x6a9490][k]}
 const spine=[[u,v],...sightWalk.slice(1)];
 for(let j=1;j<spine.length;j++){
    const a=spine[j-1],b=spine[j];
    h.strip(a,b,y+.057,.021,.178,brass,metal);
    h.strip(a,b,y+.071,.012,.053,lit(amber,.86),light)
 }
 for(let i=0;i<n;i++){
    const a=i*tau/n,b=a+tau/n;
    const line=(r,t,H,c,k=metal)=>h.q(moon(a,r,H),moon(b,r,H),moon(b,t,H),moon(a,t,H),c,k);
    line(0,1.483,.045,0x2e3645,concrete);
    line(1.483,1.612,.048,i%7?brass:copper);
    line(1.367,1.419,.055,lit(mint,.881),light);
    line(1.042,1.195,.056,stone[((i>>3)+2)%6]);
    // Ends meet at the two cusps of the copper moon.
    const outer=t=>pos(.838*cos(t),.838*sin(t),.086);
    const inner=t=>pos(.389*cos(t),.838*sin(t),.086);
    if(i>=16&&i<48)h.q(outer(a),outer(b),inner(b),inner(a),lit(amber,.694),light);
    if(i%2===0){
       const p=moon(a,i%8===0?1.027:1.176),q=moon(a,1.317);
       d.trim(p,q,.024,i%8===0?lit(amber,1.24):brass,i%8===0?light:metal)
    }
 }
 const gem=pos(.404,0,.091);
 d.cylinder(...gem,.111,.012,lit(mint,1.38),light,12);
 for(let i=0;i<4;i++){
    const a=i*1.571,A=k=>pos(.404+k*cos(a),k*sin(a),.089);
    const wing=s=>pos(.404+s*.078*sin(a),-s*.078*cos(a),.093);
    d.tri(wing(1),A(i%2?.372:.313),wing(-1),brass,metal)
 }
 kit.pool(u,v,opal,3.82,3.826,.631)
}
export function moonCourt(kit){
 moonBranch(kit);
  const h=new Press(),d=new Press();
  parade(kit,h,d);pavingFan(kit,h,d);
  kit.add(h,'Starmere · vine court');
  kit.add(d,'Starmere · vine details',127)
}

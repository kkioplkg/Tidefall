import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {opaque} from './north-visibility.js';
import {tideHall} from './waterfront-plan.js';
import {bush} from './north-sunfold.js';
const varnish=0x724330,teal=0x68eada,sky=0x89ceff,card=0xffefc6,slip=0x214456,
  violet=0x48466b,terra=0x985644,bronze=0xc0955c;
const f=q=>q<0?0:q>1?1:q*q*(3-2*q);
function modelShip(h,x,Y,z,u){
 h.place(x,Y,z,0,()=>{
   // Stations around the hull give the bows their rake. Each brass
   // handrail follows the narrowing deck rather than its bounding box.
   const loop=[[-2.23,0],[-1.59,-.39],[-.72,-.54],[1.68,-.512],[2.117,-.295],[2.117,.295],[1.68,.512],[-.72,.54],[-1.59,.39]];
   let prior=loop.map(([a,b])=>[a*.678,b*.56]);
   for(let j=0;j<3;j++){
      let r=[.86,.958,1][j],now=loop.map(([a,b])=>[a*r,b*r]);
      for(let i=0;i<loop.length;i++){
        const v=(i+1)%loop.length,at=(p,j)=>[p[0],j*.196,p[1]];
        h.q(at(prior[i],j),at(now[i],j+1),at(now[v],j+1),at(prior[v],j),[terra,ink,brass][j],metal)
      }
      prior=now
   }
   h.podium(loop,.588,.061,ink,0xae6b3d,timber);
   h.rim(loop,.861,.026,.027,brass);
   for(const [a,b]of loop)h.cylinder(a,.738,b,.014,.243,tin,metal,5);
   h.box(.617,.821,0,1.236,.328,.664,card);
   h.box(.62,1.085,0,1.019,.22,.63,lit(u,.711),light);
   for(let j=0;j<5;j++)h.box(.148+j*.231,1.096,0,.032,.24,.654,ink);
   h.box(.583,1.215,0,1.331,.073,.769,terra,metal);
   h.cylinder(-1.422,1.377,0,.038,1.533,brass,metal,8);
   h.cylinder(-1.422,2.117,0,.064,.148,lit(pearl,1.76),light,8);
   h.trim([-1.422,1.971,0],[1.937,.842,0],.012,ivory);
   h.trim([-1.422,1.836,0],[-2.141,.778,0],.013,ivory);
   h.cylinder(1.481,1.206,0,.138,1.051,copper,metal,10);
   h.cylinder(1.481,1.671,0,.163,.144,ink,metal,10);
   for(let s of either){
     for(let j=0;j<3;j++)h.band(.471*j,.337,s*.47,.103,.157,.053,ink,grate,12)
   }
 })
}
function stacks(d,key,paper=false){
 const rand=stream(stamp(47,key)),tints=[varnish,olive,0x895051,0x644751,0x917342,0x324670];
 const wood=paper?varnish:ink;
 for(let j=0;j<5;j++){
    let left=-2.228;const Y=.984+j*.532;
    d.box(0,Y,.741,4.91,.062,.85,wood,timber);
    d.lamp(.042,Y-.053,.975,4.426,.042,.154,paper?ivory:sky,.824);
    for(let k=0;k<23;k++){
       const w=.065+rand()*(paper?.186:.427),depth=.326+rand()*.272;
       if(left+w>2.269)break;
       const H=.214+rand()*.229,u=left+w/2;
       if(rand()>.133){
          const t=tints[Math.floor(rand()*tints.length)];
          d.box(u,Y+.032+H*.5,.69,w-.008,H,depth,t,paper?timber:grate);
          d.box(u,Y+H*.67,.695+depth*.5,w*.56,k%4?.027:.064,.019,ivory);
          if(!paper)d.box(u,Y+.117,.701+depth*.5,.042,.027,.033,k%3?brass:orange)
       }
       left+=w+.008
    }
 }
}
const olive=0x427066;
function winch(d,color){
 for(let j=0;j<3;j++){
   const X=(j-1)*1.468,Y=2.058+.12*(j%2);
   d.disk(X,Y,.746,.647,.368,brass,metal,24);
   d.disk(X,Y,.959,.556,.12,iron,grate,24);
   for(let k=0;k<10;k++){
     const phi=k*tau/10;
     d.trim([X,Y,1.048],[X+.499*cos(phi),Y+.499*sin(phi),1.051],.053,copper);
     d.disk(X+.471*cos(phi),Y+.471*sin(phi),1.101,.039,.068,lit(color,.984),light,6)
   }
   d.disk(X,Y,1.139,.128,.151,tin,metal,12);
   d.cylinder(X,2.988,.496,.127,1.493,copper,metal,12);
   d.box(X,1.109,.916,.768,.182,.441,ink);
   d.box(X,1.151,1.149,.501,.048,.066,color)
 }
}
function levels(kit,x,z,h,d,g){
 const Y=y+2.168,color=[0xff935c,0xffe5a4,0x83fbe5];
 const pointer=new Press(),piston=new Press();
 h.place(x,Y,z,PI,()=>{
   h.disk(0,0,.71,1.305,.393,copper,metal,48);
   h.disk(0,0,.932,1.188,.106,ink,grate,48);
   h.band(0,0,1.03,1.121,1.18,.086,lit(card,1.24),light,48)
 });
 d.place(x,Y,z,PI,()=>{
   for(let i=0;i<60;i++){
      const a=i*tau/60;
      const p=r=>[r*cos(a),r*sin(a),1.059];
      d.trim(p(i%5?.921:.832),p(1.066),i%5?.018:.046,i%5?brass:lit(ivory,1.42),i%5?metal:light);
      if(i%5===0)d.disk(.748*cos(a),.748*sin(a),1.043,.043,.091,lit(i%15?sky:orange,1.17),light,8)
   }
   for(const s of either){
      d.box(s*1.371,0,.69,.091,2.414,.244,copper);
      d.cylinder(s*1.458,0,.922,.041,2.296,brass,metal,8);
      for(let k=-5;k<=5;k++)d.box(s*1.381,k*.211,.958,.117,.041,.078,brass)
   }
 });
 pointer.trim([0,-.429,0],[0,1.027,0],.049,lit(0xff7132,2.708),light);
 pointer.disk(0,0,0,.127,.092,brass,metal,16);
 pointer.disk(0,0,-.056,.057,.046,lit(ivory,1.931),light,14);
 const needle=kit.add(pointer,'Tide gauge · needle',Infinity,false,{moving:true});
 needle.position.set(x,Y,z-1.198);
 const floats=[];
 for(let i=0;i<3;i++){
    const X=x+[-1.877,1.877,2.363][i],Z=z-.924;
    h.cylinder(X,Y,Z,.218,2.874,ink,metal,12);
    h.cylinder(X,Y,Z-.157,.148,2.533,tin,metal,12);
    g.cylinder(X,Y,Z-.161,.204,2.794,0x506299,clear,16);
    for(let s of either)h.cylinder(X,Y+s*1.384,Z-.133,.244,.223,copper,metal,16);
    h.box(X,Y,Z-.298,.048,2.317,.061,lit(color[i],.683),light);
    const q=new Press();
    q.cylinder(0,0,0,.183,.121,lit(color[i],2.43),light,16);
    q.cylinder(0,.114,0,.162,.093,brass,metal,16);
    const float=kit.add(q,'Tide gauge · float '+i,Infinity,false,{moving:true});
    float.position.set(X,Y,Z-.281);floats.push(float)
 }
 let at=-80;
 function step(t){return t>=at&&t-at<9.31?t-at:-1}
 const meter={
    id:'gauge',at:[x,z],state:t=>({since:step(t),needle:needle.rotation.z,floats:floats.map(o=>o.position.y-Y)}),
    near:p=>abs(p.x-x)<2.646&&p.z<z-.56&&p.z>z-5.597,
    prompt:t=>step(t)<0?'回拨潮表　·　演示一次开闸':'潮表在走　·　再按一次复位',
    use(t){
       if(step(t)>=0){at=-80;return ['三根铜杆重新对齐了。',2]}
       at=t;return ['旧潮表　·　先是西堤，再是金塔，最后一根把水送到晴棚。',6]
    }
 };
 kit.api.local.push(meter);
 kit.changes.push((t,p)=>{
    const u=step(t),s=sin(t*.16)*.254;
    needle.rotation.z=s+(u<0?0:tau*(f(u/5.31)-f((u-6.22)/2.667)));
    for(let i=0;i<floats.length;i++){
       const q=f((u-i*.966)/2.765)-f((u-i*.905-4.51)/2.516);
       floats[i].position.y=Y-.995+.108*sin(t*.43-i*.632)+q*2.115
    }
    const close=hypot(p.x-x,p.z-z,p.y-Y)<137;
    for(let m of floats)m.visible=close;needle.visible=close
 })
}
export function tideGallery(kit){
 const {x,w,cell,wall:z,front}=tideHall;
 const h=new Press(),d=new Press(),g=new Press();
 const L=x-w/2,R=x+w/2;
 // The display cases are mounted on the same waterproof bulkhead.
 // It closes the thin daylight slit where two freestanding panels met.
 h.box(x,y+1.618,z-.036,w,5.043,.106,0x1c293c,concrete);
 opaque(kit.scene)([L+.014,z-.036],[R-.014,z-.036],y-.864,y+4.117);
 h.box(x,y-.362,z-3.292,w,.698,6.681,0x665347,paving);
 h.box(x,y+4.026,z-2.813,w+.45,.33,5.798,iron,grate);
 h.box(x,y+4.128,z-5.655,w+.38,.52,.366,copper);
 h.lamp(x,y+3.962,z-5.847,w+.39,.11,.078,ivory,1.407);
 h.box(x,y+4.455,z-5.833,w+.41,.157,.354,brass);
 for(let j=0;j<11;j++){
   const u=x+(j-5)*cell;
   const color=[sky,ivory,ivory,teal,pearl,card,orange,card,teal,sky,ivory][j];
   const tag=['untie','braid','brass','knit','night','tidemark','lockhouse','atlas','house','drift','starmere'][j];
   const frame=j%2?0x763f38:j===5?0x174256:0x343854;
   const blank=j===3||j===8;
   const detail=(p,fn)=>p.place(u,y,z,PI,fn);
   detail(h,()=>{
     h.box(0,1.851,.193,5.968,3.831,.272,frame,timber);
     h.box(0,2.092,.34,5.371,2.958,.225,blank?olive:ink,grate);
     h.box(0,.341,.832,5.677,.691,1.334,j%2?varnish:slate,timber);
     h.box(0,.739,.839,5.731,.142,1.427,bronze);
     h.lamp(0,.614,1.527,5.318,.032,.082,color,.98);
     h.box(0,3.442,.991,5.716,.221,1.332,slate);
     h.lamp(0,3.311,1.056,5.188,.049,.345,color,1.873);
     for(const s of either){
        h.box(s*2.717,2.053,1.256,.14,2.88,.558,copper);
        for(let n=0;n<2;n++)h.box(s*(2.584+.29*n),2.077,1.557,.037,2.699,.052,brass)
     }
     for(let k=0;k<5;k++)h.box(0,3.776,1.081+k*.941,5.991,.173,.188,varnish,timber)
   });
   if(!blank)g.face([u-2.704,z-1.584],[u+2.704,z-1.584],y+.756,y+3.367,0x3e7993,clear);
   if(j===5)levels(kit,u,z,h,d,g);
   else if(j===0||j===4||j===10)modelShip(d,u,y+.817,z-.953,color);
   else if(j===2||j===6)detail(d,()=>winch(d,color));
   else if(blank)detail(d,()=>{
     for(let n=-3;n<=3;n++){
       const X=n*.733;
       d.cylinder(X,.961,1,.252,.331,n%2?terra:slip,concrete,10);
       bush(d,X,1.154,1,.844+(n%3)*.083,j*47+n,12,n%2);
       if(n%2)for(let k=0;k<3;k++){
           const v=1.68+.624*k;
           d.box(X,v,.584,.056,1.56,.069,brass);
           d.cylinder(X,v,.776,.131,.201,card,metal,9);bush(d,X,v+.122,.815,.346,j*289+n+k*12,7,true)
       }
     }
   });
   else detail(d,()=>stacks(d,j,j===7||j===9));
   sign(h,tag,u,y+3.684,z-1.849,2.879,PI,1.846,iron,brass);
   if(j%2===0||j===5)sign(h,tag,u,y+4.109,z-5.994,j===5?4.853:3.241,PI,1.58,slate,copper);
   kit.pool(u,z-2.682,color,5.719,4.68,j===5?1:.736);
   for(const s of either){
     d.box(u+2.841*s,y+.001,z-2.98,.046,.027,4.916,brass);
     d.box(u+2.602*s,y+.001,z-3.412,.042,.026,3.424,brass)
   }
 }
 for(let i=0;i<=11;i++){
   const X=L+i*cell,Z=front-.078;
   h.box(X,y+1.919,Z,.255,3.934,.253,slate,grate);
   h.box(X,y+.421,Z,.391,.843,.414,copper);
   h.lamp(X,y+1.76,Z-.139,.063,2.489,.053,pearl,1.21);
   h.box(X,y+3.759,z-2.916,.253,.312,5.279,brass);
   for(const s of either)h.trim([X,y+2.665,Z],[X+s*1.126,y+3.81,Z],.142,brass);
   const D=i>0&&i<11;
   kit.solid(X,Z,D?.339:.413,D?.351:.462,.36,'tide gallery column');
   if(i%2&&i<11){
      sign(h,'mid',X+.129,y+3.071,Z+.728,1.647,PI/2,1.573);
      sign(h,'night',X-.129,y+3.071,Z+.728,1.647,-PI/2,1.578)
   }
 }
 for(let side of either){
   const u=side>0?R:L;
   kit.solid(u,z-2.521,.282,5.143,.399,'tide gallery side glass');
   g.face([u,z-.479],[u,front-.143],y+.08,y+3.817,0x447588,clear);
   h.box(u,y+.31,z-2.521,.282,.554,5.143,ink);
   h.box(u,y+.671,z-2.521,.115,.072,5.034,brass)
 }
 kit.solid(x,z-.822,w,1.602,.372,'tide gallery cabinets');
 kit.add(h,'Gauge Hall · workshop and clock');kit.add(d,'Gauge Hall · brass samples',102);kit.add(g,'Gauge Hall · public cases',128,true)
}

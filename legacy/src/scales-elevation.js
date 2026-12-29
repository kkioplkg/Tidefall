// The service plinth has the same chamfers and door cuts as the load
// bearing shell. Everything outside the trim is on the closed apron.
import {Press,ink,iron,copper,slate,tin,metal,grate,lit,light,either,brass,ivory,blue,concrete} from './north-engine.js';
import {sign} from './north-type.js';
import {scales,rainDoor,seal} from './weigh-plan.js';
import {tideHall} from './waterfront-plan.js';
import {foundry} from './workshop.js';
import asset from '../assets/workshop/tide-seal.model.json';
const {abs,PI,sin,cos,hypot,min,max,ceil,floor,atan2}=Math;
const {floor:F,south:S,north:N,roof:Y}=scales;
const pine=0x174248,brick=0x86453b,frost=0x83e5df,gold=0xffc67e,olive=0x6f6553;
function elevation(h,d,a,b,draw){
   const dx=b[0]-a[0],dz=b[1]-a[1],x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5;
   const w=hypot(dx,dz),yaw=atan2(dz,-dx);
   h.place(x,F,z,yaw,()=>d.place(x,F,z,yaw,()=>draw(w,x,z,yaw)))
}
function roundel(kit,h,d,w,x,z,yaw,inside=false){
   const tall=inside?2.014:2.243;
   const unit=foundry(asset,{name:inside?'Night XLVII · hall':'Night XLVII · quay',
      origin:[x+sin(yaw)*.16,F+tall,z+cos(yaw)*.16],yaw,
      key:[-1.16,2.133,2.35],fill:[1.951,.791,1.65],strength:inside?.834:1.125});
   if(inside)unit.group.scale.setScalar(.852);
   kit.group.add(unit.group);
   kit.changes.push((t,p,camera)=>{
      unit.group.visible=hypot(p.x-x,p.y-F-tall,p.z-z)*(camera.userData.lodScale||1)<(inside?49:92)
   });
   const cap=inside?3.68:4.09;
   const face=inside?brick:pine;
   h.box(0,cap*.5,.047,w-.223,cap,.132,face,grate);
   const bars=inside?11:15;
   for(let i=0;i<bars;i++){
      const a=(i/(bars-1)-.5)*(w-.68);
      h.box(a,tall,.119,.051,cap-.873,.092,i%2===0?slate:tin)
   }
   for(const s of either){
      const u=(.5*w-.148)*s;
      h.box(u,cap*.5,.129,.232,cap,.257,iron);
      h.box(u,cap*.5,.264,.091,cap-.175,.052,copper);
      h.box(u,.227,.191,.282,.596,.527,slate,grate);
      h.lamp(u,tall,.286,.026,cap-1.028,.023,inside?gold:frost,1.04);
      for(let v of [.541,cap-.29]){
          d.box(u,v,.298,.241,.106,.104,brass);
          for(let k of either)d.disk(u+k*.08,v,.361,.019,.028,ink,metal,7)
      }
      const l=inside?1.459:1.726;
      for(let j=0;j<3;j++){
         const a=Math.min(l+.241+j*.117,w*.5-.256)*s;
         d.trim([a,tall,.193],[s*(l-.832+j*.091),tall+1.32,.193],.028,j%2?brass:copper);
         d.trim([a,tall,.193],[s*(l-.804+j*.066),tall-1.315,.193],.029,j%2?brass:copper)
      }
   }
   for(const [v,r,y,c] of [[.101,.371,.223,iron],[.401,.083,.273,brass],[cap-.101,.23,.367,iron],[cap-.226,.039,.282,brass]]){
      h.box(0,v,y*.5,w-.226,r,y,c,metal)
   }
   h.lamp(0,cap-.273,.268,w-.579,.049,.122,ivory,.799);
   if(inside){
      h.box(0,.388,.328,3.542,.126,.547,copper);
      h.box(0,.499,.339,3.214,.103,.441,pine);
      for(let s of either)h.lamp(.997*s,.584,.502,.938,.04,.065,gold,.918);
      sign(h,'nightseal',0,.519,.606,1.297,0,1.227,ink);
      for(const s of either)for(let j=0;j<4;j++){
          const u=s*(1.192+j*.133);
          d.box(u,.623,.259,.063,.137,.106,brass);
          d.cylinder(u,.706,.259,.029,.098,lit(frost,.642),light,10)
      }
   }
}
function fan(h,d,x,y,tint,j){
   h.box(x,y,.127,2.27,2.48,.191,ink,grate);
   h.disk(x,y,.274,.994,.218,slate,metal,32);
   h.disk(x,y,.386,.872,.046,ink,metal,32);
   h.ring(x,y,.403,.925,.046,brass,metal,36,6);
   h.ring(x,y,.427,.862,.016,lit(tint,.536),light,36,4);
   for(let i=0;i<11;i++){
      const u=i*PI*2/11+.151*j;
      const pt=(a,r,z)=>[x+cos(a)*r,y+sin(a)*r,z];
      d.plane(pt(u,.172,.468),pt(u+.182,.803,.428),pt(u+.499,.791,.429),pt(u+.233,.172,.512),i%2?tin:olive)
   }
   h.disk(x,y,.482,.241,.157,iron,metal,16);
   d.disk(x,y,.576,.167,.061,copper,metal,12);
   d.disk(x,y,.609,.098,.017,lit(tint,.731),light,12);
   for(let s of either){
      h.box(x+1.123*s,y,.238,.068,2.477,.154,copper);
      h.box(x,y+1.203*s,.238,2.291,.078,.154,copper)
   }
   for(let i=0;i<6;i++){
      const v=PI*i/6;
      d.trim([x+cos(v)*.85,y+sin(v)*.85,.632],[x-cos(v)*.85,y-sin(v)*.85,.632],.022,iron)
   }
}
function service(h,d,w,tint,k){
   const n=max(1,floor(w/3.679)),l=w/n;
   h.box(0,.307,.127,w,.694,.299,iron,grate);
   h.box(0,.697,.167,w,.085,.36,brass);
   h.box(0,3.964,.121,w,.332,.233,slate);
   h.lamp(0,3.732,.281,w-.241,.054,.086,tint,.628);
   for(let i=0;i<=n;i++){
      const u=i===0?w*.5-.121:i===n?.117-w*.5:w*.5-i*l;
      h.box(u,2.048,.157,.147,4.192,.312,iron);
      h.box(u,2.308,.324,.069,3.513,.04,copper);
      d.box(u,1.977,.365,.049,2.121,.051,tin);
      for(let y of [.217,.762,3.3,3.817]){
         d.box(u,y,.32,.222,.099,.147,brass)
      }
      if(i===n)continue;
      const y=2.116,x=w*.5-(i+.5)*l;
      if((i+k)%4===1&&l>2.77){fan(h,d,x,y,tint,i);continue}
      if((i+k)%4===2&&l>2.931){
        h.box(x,y,.124,l-.556,2.767,.157,pine,grate);
        for(let s of either){
           const u=x+(l-.729)*.338*s;
           h.cylinder(u,y,.357,.176,2.616,copper,metal,16);
           for(let v of [1.232,2.179,3.056])d.cylinder(u,v,.357,.207,.119,brass,metal,16)
        }
        sign(h,k%2?'intake':'spares',x,2.603,.622,min(2.73,l-.556),0,1.296,pine);
        continue
      }
      const r=(l-.493)*.5;
      h.box(x,y,.091,2*r,2.703,.159,slate,grate);
      for(let j=0;j<7;j++){
         const Y=1.084+j*.332;
         h.box(x,Y,.213,2*r-.155,.071,.154,iron);
         d.box(x,Y+.022,.302,2*r-.232,.023,.032,j%2===0?tin:copper)
      }
      for(let s of either){
         h.box(x+s*(r-.042),y,.213,.097,2.72,.134,pine);
         h.lamp(x+s*(r-.027),y,.282,.029,1.891,.016,tint,.493)
      }
   }
}
export function scalesElevation(kit,outline){
   const h=new Press(),d=new Press();
   for(const i of [1,3,5,7])elevation(h,d,outline[i],outline[(i+1)%8],(w,x,z,a)=>roundel(kit,h,d,w,x,z,a));
   const a=outline,b=tideHall;
   const L=rainDoor.x-rainDoor.r,R=rainDoor.x+rainDoor.r;
   for(const [k,l,r] of [
         [2,a[0],[b.x-b.w*.5-.147,a[0][1]]],
         [0,[b.x+b.w*.5+.139,a[1][1]],a[1]],
         [3,a[2],[scales.east,N]],
         [5,[scales.east,S],a[3]],
         [1,a[4],[R+.268,a[4][1]]],
         [6,[L-.259,a[5][1]],a[5]],
         [0,a[6],[scales.west,S]],
         [2,[scales.west,N],a[7]]
   ]){
      if(hypot(r[0]-l[0],r[1]-l[1])>1.328)elevation(h,d,l,r,w=>service(h,d,w,k%2?frost:gold,k))
   }
   for(let i=0;i<8;i++){
      const a=outline[i],b=outline[(i+1)%8];
      h.strip(a,b,Y+.091,.189,.237,iron);
      h.strip(a,b,Y+.157,.053,.252,brass)
   }
   // The utility laurel is on the protected side of the west-wall path.
   const {x,z}=seal;
   h.place(x,F,z,PI,()=>d.place(x,F,z,PI,()=>roundel(kit,h,d,4.37,x,z,PI,true)));
   kit.solid(x,z-.313,4.47,.647,.378,'Weigh · forty-seven nights');
   kit.shadow(x,z-.499,2.288,.808,0,.838);kit.pool(x,z-.743,gold,1.923,1.699,.672);
   kit.add(h,'Scales · cooling jackets and commemorative bronze',207);
   kit.add(d,'Scales · reserve fans',94)
}

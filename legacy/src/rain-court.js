// An internal cut-through. Triangulate the true concave easement rather
// than bridging a corner of the Exchange with a fan of ground triangles.
import * as T from 'three';
import {Press,lit,concrete,metal,paving,light,grate,brass,copper,ink,tin,silver,iron,slate,ivory,clear,either as S,tau} from './north-engine.js';
import {rainDoor,scales} from './weigh-plan.js';
import {courtEdges,rainCourse,rainLink,rims,canopy,insideCourt} from './rain-plan.js';
import {rainLily} from './rain-lily.js';
import {sign} from './north-type.js';
const {sin,cos,hypot,abs,max,min,floor,ceil,PI}=Math;
const Y=scales.floor,teal=0x235059,bark=0x653431,amber=0xffbc66,opal=0xacffe3,peach=0xff9262;
const {x:X,z:Z}=canopy;
function floorSlab(h){
   const loop=courtEdges.map(([x,z])=>[x,max(z,rainDoor.outer)]);
   const pt=i=>[loop[i][0],Y,loop[i][1]];
   for(const [a,b,c] of T.ShapeUtils.triangulateShape(loop.map(x=>new T.Vector2(...x)),[])){
      h.tri(pt(a),pt(b),pt(c),0x715664,paving)
   }
}
function way(h,d){
   const axis=(a,b)=>{
      const u=b[0]-a[0],v=b[1]-a[1],n=hypot(u,v)||1;return [u/n,v/n]
   };
   const pts=rainCourse.map(p=>p.slice());pts[0][1]+=1.856;pts.at(-1)[0]+=2.901;
   const line=(i,w,h)=>{
      const m=pts[i],[a,b]=axis(pts[i-1]||m,m),[u,v]=axis(m,pts[i+1]||m);
      const s=w/(1+a*u+b*v);
      return [m[0]-(b+v)*s,h,m[1]+(a+u)*s]
   };
   for(let i=1;i<pts.length;i++)for(let s of S){
      const u=s*1.263;
      for(let [w,y,c,k] of [[.118,.024,iron,metal],[.076,.029,brass,metal],[.023,.033,lit(opal,.911),light]]){
         h.q(line(i-1,u-w,Y+y),line(i,u-w,Y+y),line(i,u+w,Y+y),line(i-1,u+w,Y+y),c,k)
      }
      const a=line(i-1,u,Y),b=line(i,u,Y),n=Math.round(hypot(a[0]-b[0],a[2]-b[2])/2.081);
      for(let j=0;j<n;j++){
         const f=(j+.5)/n;
         d.cylinder(a[0]*(1-f)+b[0]*f,Y+.041,a[2]*(1-f)+b[2]*f,.061,.018,lit(ivory,1.132),light,8)
      }
   }
}
function perimeter(kit,h,d,g){
   for(const {p,end,j,gate} of rims){
      if(gate)continue;
      const a=[p[0],max(p[1],rainDoor.outer)],b=[end[0],max(end[1],rainDoor.outer)];
      const x=b[0]-a[0],z=b[1]-a[1],len=hypot(x,z);
      if(len<.1)continue;
      const mix=k=>[a[0]+x*k,a[1]+z*k];
      h.face(a,b,Y-.656,Y-.01,iron,grate);
      h.strip(a,b,Y+.137,.279,.229,slate,grate);
      h.strip(a,b,Y+.306,.061,.211,copper);
      h.strip(a,b,Y+1.067,.1,.147,brass);
      h.strip(a,b,Y+.968,.046,.099,lit(opal,.794),light);
      g.face(a,b,Y+.323,Y+1.029,0x336173,clear);
      const n=ceil(len/2.162);
      for(let k=0;k<=n;k++){
         if(k===n&&j!==13&&j!==25)continue;
         const [u,v]=mix(k/n);
         h.box(u,Y+.567,v,.139,1.104,.16,teal);
         h.box(u,Y+1.078,v,.191,.169,.173,copper);
         if(k%2===1)d.lamp(u,Y+.367,v,.162,.091,.174,amber,.849)
      }
      if([2,4,7,10,12,17,21,23].includes(j)){
         const [u,v]=a;
         h.cylinder(u,Y+1.57,v,.084,3.218,iron,metal,8);
         h.cylinder(u,Y+3.12,v,.192,.784,lit(ivory,1.39),light,8);
         h.cylinder(u,Y+3.574,v,.289,.147,teal,metal,8);
         h.cylinder(u,Y+2.773,v,.223,.187,brass,metal,8);
         for(let j=0;j<4;j++){
            const angle=.785+PI*j/2;
            d.cylinder(u+.197*sin(angle),Y+3.131,v+.197*cos(angle),.017,.813,copper,metal,6)
         }
         kit.pool(u,v,amber,5.429,5.262,.755)
      }
   }
}
function hallDoor(kit,h,d){
   const {x,r,inner,outer}=rainDoor,len=outer-inner,z=(inner+outer)/2;
   const y=Y;
   for(let j of S){
      const edge=j>0?outer:inner;
      const u=x+(r-.073)*j;
      h.box(u,y+1.882,z,.206,3.764,len+.05,teal,grate);
      h.box(u-j*.115,y+.379,z,.137,.717,len,tin);
      h.box(u-j*.145,y+.763,z,.123,.083,len,brass);
      h.lamp(u-j*.114,y+3.233,z,.054,.086,len,opal,1.136);
      h.box(x,y+4.323,edge+j*.141,2*r+.899,1.234,.339,teal,grate);
      h.box(x,y+3.778,edge+j*.16,2*r+.964,.147,.61,brass);
      h.lamp(x,y+3.689,edge+j*.114,2*r-.167,.069,.587,ivory,1.08);
      sign(h,j<0?'raincourt':'weightroom',x,y+4.311,edge+j*.422,3.707,j<0?PI:0,1.454);
      for(let s of S){
         const x0=x+(r+.011)*s;
         h.box(x0,y+2.44,edge,.337,4.882,.521,iron);
         h.box(x0,y+2.154,edge+j*.297,.242,4.285,.115,copper);
         h.box(x0,y+.386,edge+j*.272,.414,.753,.486,teal,grate);
         h.lamp(x0,y+2.132,edge+j*.373,.079,2.716,.069,opal,1.228);
         h.trim([x0,y+3.185,edge+j*.283],[x0-s*.558,y+3.742,edge+j*.283],.136,brass);
         for(let k=0;k<3;k++)d.box(x0,y+.746+k*1.417,edge+j*.3,.3,.074,.241,silver)
      }
      kit.pool(x,edge,opal,3.997,4.119,.621)
   }
   for(let i=-2;i<=2;i++){
      const u=x+i*.974;
      h.box(u,y+3.657,z,.829,.128,len,slate);
      h.lamp(u,y+3.578,z,.237,.043,len-.326,i===0?opal:ivory,1.172)
   }
}
export function rainCourt(kit){
   const h=new Press(),d=new Press(),g=new Press();
   floorSlab(h);way(h,d);perimeter(kit,h,d,g);hallDoor(kit,h,d);
   kit.add(h,'Rain court · galleries',285);
   kit.add(d,'Rain court · railing fittings',69);
   kit.add(g,'Rain court · windbreak',176,true);
   rainLily(kit);
}

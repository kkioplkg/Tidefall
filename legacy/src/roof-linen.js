// The residents hang shirts by the yoke, sheets by the corners and
// trousers by the waist. UV.y contains the cut and distance from the line.
// The wind acts on free edges in the vertex shader. The pins stay put.
import {timber,metal,brass,iron,tin,slate,either} from './north-engine.js';
import {stream} from './north-plan.js';
const {min,max,sin,cos,PI,abs}=Math;
const linen=25,colors=[0xe0c5a8,0xafe1ce,0x426891,0x9d4e39,0xd9dfd2,0x714568,0x23474d,0xd78354,0x4a4b74];
const index=[
 [0,1,2,0,3,1],
 [2,0,3,1,0,2],
 [3,1,0,0,2,0]
];
const pattern=[
 [2,4,0,3,6,1],[8,7,2,0,4,6],[2,7,8,0,1,6]
];
const short=[[0,.203],[.085,.359],[.18,.426],[.282,.591],[.397,.542],[.449,.506],[.451,.352],[.584,.347],[.768,.363],[.852,.366],[.947,.377],[1,.373]];
const long=[[0,.187],[.054,.34],[.157,.421],[.394,.506],[.539,.549],[.649,.577],[.713,.576],[.751,.491],[.514,.369],[.678,.354],[.891,.353],[.947,.369],[1,.358]];
const even=Array.from({length:12},(_,i)=>[i/11,.511]);
function clip(h,x,y,z,tone){
  for(const s of either)h.profile(x+s*.014,y+.017,z+s*.041,.046,.154,.035,tone,timber,-s*.14);
  h.box(x,y+.021,z,.055,.023,.14,brass,metal)
}
function item(h,x,Z,i,j,random){
  const cut=index[i][j],paint=colors[pattern[i][j]];
  const top=2.742,r=random()*5.122;
  const sheet=cut===0,trousers=cut===2,longs=cut===3;
  const height=sheet?.94+.661*random():trousers?1.114+random()*.221:(longs?1.031:.876)+random()*.117;
  const span=.893+.163*random();
  const shape=sheet||trousers?even:longs?long:short;
  const point=(u,v,half)=>{
     const s=2*u-1,l=abs(s);
     const w=half*span;
     const tuck=cos(u*19.616+r);
     const folds=sin(u*PI*8.11+r-.617*v+.193*tuck)+.473*sin(13.177*PI*u+v*1.14-r);
     const offset=v*(.237+.053*tuck)+.032*folds*(.141+v)+.034*sin(1.21*PI*v)*(1-l*l);
     const H=sheet?.916:trousers?1:-.058;
     const drop=sheet?.039*(1-v)*cos(PI*u*2+PI):trousers?.024*(1-l*l):.107*(1-l*l)*max(0,1-v*4);
     return [x+s*w+v*.047*cos(r+v)+.023*tuck*v,
             top-v*height-drop-.018*folds*v+H*.014*v*cos(5.7*u),
             Z-offset-.016]
  };
  // Independent side seams let a sleeve extend outside the body and
  // then fold back under it. The two trouser legs have separate hems.
  const strip=(leg=0)=>{
     const n=leg?7:16,base=h.v.length/3;
     for(let row=0;row<shape.length;row++){
       const [v,w]=shape[row];
       for(let k=0;k<=n;k++){
         const u=k/n,v0=v*.997;
         const a=leg?.5+leg*(u*.498*(1-.223*v)+max(0,v-.267)*.113):u;
         const H=leg?.317-.027*v:w;
         const p=point(a,v,H);
         h.point(p,paint,linen,a,cut*2+v0);
         if(k&&row){
            const m=base+row*(n+1)+k;
            h.f.push(m-n-2,m-n-1,m,m-n-2,m,m-1)
         }
       }
     }
  };
  if(trousers){strip(-1);strip(1)}else strip();
  const spanTop=(trousers?.275:sheet?.434:.174)*span;
  for(const k of either){
     const px=x+k*spanTop;
     if(!sheet&&!trousers)h.trim([x,top+.016,Z+.019],[x+.366*span*k,top-.1,Z-.027],.027,tin);
     clip(h,px,top,Z,k===1?0xa65d39:0xdca85e);
     if(sheet)h.trim([px,top+.017,Z],[px,top-.098,Z-.067],.026,iron)
  }
}
export function clothesline(h,w,seed){
   const r=stream(seed);
   for(let i=0;i<3;i++){
      const z=2.291+(i-1)*2.572,end=.373*w;
      for(const s of either){
         const u=s*end;
         h.box(u,1.47,z,.136,2.947,.184,tin);
         h.box(u,.181,z,.263,.494,.296,slate);
         h.box(u,.421,z,.283,.041,.307,brass);
         h.box(u,2.666,z,.183,.194,.237,brass);
         h.disk(u,2.673,z-.144,.082,.061,iron,metal,12);
         h.disk(u,2.673,z-.171,.038,.036,brass,metal,8)
      }
      h.trim([-end,2.708,z],[end,2.708,z],.041,iron);
      for(let j=0;j<6;j++)item(h,(j-2.5)*w*.111,z,i,j,r);
   }
}

import {Press,ink,slate,iron,brass,tin,copper,ivory,metal,light,timber,grate,clear,lit,either as S} from './north-engine.js';
import {sign} from './north-type.js';
import {scales as A,docks,hallPath} from './weigh-plan.js';
const {hypot,cos,sin,PI,abs}=Math;
const ochre=0x925132,teal=0x246363,amber=0xffad68,steel=0x728796,grass=0x79f2c4;
const {floor:f}=A;
// Two sides of a hand-painted transom: the place on the outside,
// the next port of call on the inside, above the clear doorways.
function plate(h,q,g,b){
   const west=b.side<0,v=b.col,c=west?ochre:teal;
   const frame=(h,fn)=>h.place(b.x,f,b.z,b.side*PI/2,fn);
   frame(h,()=>{
      sign(h,west?'weighWest':'weighEast',0,4.482,.704,4.481,0,1.538,iron,copper);
      sign(h,west?'goBasin':'goSeam',0,4.356,-.663,3.933,PI,1.743,iron,brass);
      h.box(0,5.154,.289,6.726,.144,.941,ink);
      h.box(0,3.908,.455,5.23,.119,.8,ink);
      h.lamp(0,5.17,.77,5.75,.022,.069,v,1.493);
      for(const s of S){
         const x=3.193*s;
         h.box(x,2.705,.38,.376,5.526,.511,c);
         h.box(x,2.013,.702,.407,3.975,.151,iron);
         h.lamp(x,1.963,.784,.064,3.642,.042,v,1.427);
         h.box(x,5.325,.456,.476,.691,.731,slate,grate);
         h.lamp(x,5.73,.456,.329,.128,.522,v,1.345);
         h.box(x,4.403,.397,.203,.16,1.93,brass);
         h.trim([x,4.411,1.18],[s*3.86,5.265,.149],.118,tin);
         h.trim([x,1.24,.631],[s*3.612,.705,.298],.137,brass);
         h.box(2.795*s,4.527,.437,.779,1.207,.444,ink,grate);
         for(let j=-1;j<=1;j++)h.lamp(2.78*s,4.536+j*.187,.687,.426,.032,.067,v,1.161);
         h.lamp(s*2.432,4.386,-.437,.604,.058,.073,v,1.133);
         for(let i of S)h.segment([2.302*s,4.386],[2.512*s,4.386+.16*i],-.475,.049,.039,lit(v,1.147),light)
      }
      h.box(0,5.249,1.631,7.238,.127,.176,iron);
      for(let j=-4;j<=4;j++)h.trim([j*.879,5.099,.089],[j*.879,5.257,1.688],.051,brass)
   });
   frame(g,()=>g.q([-3.603,5.125,.143],[3.603,5.125,.143],[3.603,5.284,1.631],[-3.603,5.284,1.631],0x708da5,clear));
   frame(q,()=>{
      for(let j=-7;j<=7;j++)q.box(.419*j,5.137,.418,.129,.219,.757,copper);
      for(let i of S){
         const x=i*3.193;
         for(let n of [.122,.609,.943,3.194,3.665,4.201,5.53]){
            q.box(x,n,.513,.521,.081,.644,brass);
            for(let k of S)q.disk(x+.154*k,n,.849,.021,.061,iron,metal,6)
         }
         q.box(i*3.839,.697,.301,.161,1.038,.61,slate,grate);
         q.box(i*3.839,.719,.615,.133,.991,.064,brass);
         q.box(i*3.801,1.173,.298,.389,.133,.693,copper);
         q.disk(i*3.811,1.493,.562,.262,.117,ink,metal,14);
         q.ring(i*3.811,1.493,.633,.206,.019,brass,metal,16,5);
         q.disk(i*3.811,1.493,.654,.117,.043,lit(v,1.41),light,14)
      }
   });
}
// Inlaid runners pick up exactly at the joints of each approach bridge.
function runners(kit,h,q){
   const near=(i,w)=>{
      const pts=hallPath,m=pts[i],axis=(a,b)=>{
         const x=b[0]-a[0],z=b[1]-a[1],v=hypot(x,z)||1;return [x/v,z/v]
      };
      const [a,b]=axis(pts[i-1]||m,m),[c,d]=axis(m,pts[i+1]||m);
      const k=w/(1+a*c+b*d);
      return [m[0]-(b+d)*k,m[1]+(a+c)*k]
   };
   // A shallow bevel on each ribbon returns real highlights at eye level.
   const bar=(m,i,w,wide,y,col,k=metal)=>{
      const vertex=(i,w)=>{const [x,z]=near(i,w);return [x,f+y,z]};
      m.q(vertex(i-1,w-wide/2),vertex(i,w-wide/2),vertex(i,w+wide/2),vertex(i-1,w+wide/2),col,k)
   };
   for(let i=1;i<hallPath.length;i++){
      const a=hallPath[i-1],b=hallPath[i],left=(a[0]+b[0])/2<A.x;
      const line=left?amber:grass,band=left?ochre:teal;
      const len=hypot(a[0]-b[0],a[1]-b[1]),n=Math.floor(len/2.495);
      for(let k of S){
         bar(h,i,k*1.684,.273,.033,ink);
         bar(h,i,k*1.61,.079,.038,band);
         bar(h,i,k*1.793,.026,.042,brass);
         bar(h,i,k*1.721,.025,.043,lit(line,.973),light);
         const j=near(i-1,k*1.632),l=near(i,k*1.632);
         for(let e=0;e<n;e++){
            const t=(e+.5)/n,x=j[0]*(1-t)+l[0]*t,z=j[1]*(1-t)+l[1]*t;
            q.box(x,f+.043,z,.081,.009,.135,brass,metal);
            q.lamp(x+.101,f+.043,z,.063,.009,.114,line,1.213)
         }
      }
   }
   for(let b of docks)for(let d of [-1.014,1.173,3.85])kit.pool(b.x+b.side*d,b.z,b.col,4.394,4.395,.68)
}
export function weighDoors(kit){
   const h=new Press(),q=new Press(),g=new Press();
   for(const b of docks)plate(h,q,g,b);
   runners(kit,h,q);
   kit.add(h,'Weigh House · east and west entrances',327);
   kit.add(q,'Weigh House · canopy brackets',87);
   kit.add(g,'Weigh House · passenger canopies',153,true)
}

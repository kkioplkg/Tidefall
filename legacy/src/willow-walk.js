// The water committee received the ribs and decking of three obsolete
// launches. Their storm covers now face the lake, with a clear runner's
// lane underneath. Lines are measured from the same shore as the footpath.
import {Press,lit,metal,light,concrete,timber,grate,clear,foliage,iron,brass,tin,copper,ivory,tau} from './north-engine.js';
import {datum as y,stream,stamp} from './north-plan.js';
import {shore,lake,lakePier,ternPier} from './waterfront-plan.js';
const {PI,cos,sin,min,max,abs,hypot,atan2,floor,ceil}=Math;
const shade=0x23293a,bronze=0xb66c48,amber=0xffb777,oak=0x693735,cedar=0xa45a3e,sea=0x78f1de,
      slate=0x435565,willow=0x2c7262;
const pt=(i,r,h=0)=>{const [u,v]=shore(i,r);return [u,y+h,v]};
const turns=[[90.112,97.593,1],[97.954,108.531,2],[108.931,116.861,3]];
export const inBoathouse=i=>i>88&&i<118;
export const opening=i=>i>22&&i<34||i>55&&i<61||i>81&&i<86||i>166&&i<173||i>184&&i<190;
const walkShelf=i=>i>65.27&&i<80.145||i>88.9&&i<117.79||i>170.119&&i<183.47||i>18.31&&i<31.49;
export function parkTree(i,row,rnd){
   // Clumps by habitat. Leave long view corridors inside the bends.
   const bank=i>60&&i<136,frost=i>151&&i<190;
   if(inBoathouse(i)||opening(i)&&!row||i>6&&i<15&&!row||walkShelf(i)&&!row)return;
   // Stagger the lock trees. The east slope is the low, sunlit bank.
   // Keep the old random sequence for the rest of the lake.
   if((row&&i>=25&&i<=37)||(!row&&i>=28&&i<=36))return;
   if(row&&i===41)return {size:4.26,willow:true,tone:0x54794e};
   if(row&&i===57)return {size:6.7,willow:true,tone:0x3f7954};
   if(row&&i===65)return {size:5.8,willow:true,tone:0x54794f};
   if(row&&i===69)return {size:14.51,red:true,tone:0x8e3651};
   const gust=.483+.521*cos(.251*(i-7));
   const h=(row?9.73:5.28)+(row?4.82:3.22)*rnd+(row?2.47:1.83)*gust;
   const red=(i>58&&i<79||i>149&&i<165||i>28&&i<39||i>90&&i<102);
   // Heights are intentionally staggered. Frame windows onto both islands.
   return {red,tone:red?(frost?0x95405c:row?0x884044:0x853539):
             bank?row?0x20554d:0x357457:
             frost?row?0x215052:0x416b54:row?0x194451:0x52794e,
           size:h*(i>136&&i<156?.723:bank?.941:.892),willow:!red&&bank}
}

// The steel ribs stand in the outside verge. The low inside cap drains
// back to catcher boxes. Views through all three roofs stay uninterrupted.
function canopy(kit,h,g,d,start,end,k){
  const span=end-start,N=k===2?32:26,sgn=k===2?-1:1;
  const cap=(t,s,e=0)=>{
     t=Math.max(0,Math.min(1,t));
     const hump=sin(PI*t),rib=s*.49+.51;
     const r=12.674-(1.-rib)*(6.15+(k===2?6.912:5.1)*hump);
     const a=start+t*span+sgn*(1.-rib)*(.224*sin(tau*t)-.139);
     const h=3.797+.723*sin(t*PI*1.461+k)+hump*(k===2?3.834:2.631)
            +1.686*sin(rib*PI)+sgn*(t-.5)*(1.-rib)*3.627-1.056*rib+.557;
     return pt(a,r,max(3.44,h)+e)
  };
  const foots=[.066,.558,.928];
  for(let t of foots){
    const a=start+t*span;
    const O=pt(a,12.962,-.019),[x,,z]=O;
    const split=pt(a,12.752,2.806),shoe=pt(a,12.946,.722);
    h.cylinder(x,y+.31,z,.616,.62,shade,grate,10);
    h.cylinder(x,y+.634,z,.619,.124,copper,metal,12);
    h.cylinder(x,y+.698,z,.541,.042,lit(amber,1.338),light,12);
    h.beam(shoe,split,.447,.476,oak,timber);
    h.beam(split,cap(t,1,-.121),.283,.346,bronze);
    h.beam(pt(a,12.783,2.711),cap(t,.188,-.228),.267,.398,copper);
    h.beam(split,cap(t,-.566,-.256),.31,.284,oak,timber);
    for(const f of [-1,1]){
       h.beam(split,cap(t+f*.168,.63,-.138),.146,.185,bronze);
       d.beam(pt(a+.047*f,12.771,2.655),cap(t+.139*f,.749,-.16),.065,.084,brass)
    }
    d.lamp(x,y+1.714,z,.477,1.546,.072,amber,1.177);
    kit.solid(x,z,1.12,1.12,.332,'boathouse rib');
    kit.pool(x+1.94,z,amber,6.875,7.314,.842)
  }
  // Each board has two straight edges. Curvature comes from the frame,
  // leaving a long opening under the spine for daylight and ventilation.
  const arc=(u,v,a,b,e,c,m,part=h)=>part.q(cap(u,a,e),cap(u,b,e),cap(v,b,e),cap(v,a,e),c,m);
  const boards=[0x944d35,0xb36342,0x8f4e37,0x7c4535,0x965238,0xac694a];
  for(let i=0;i<N;i++){
    const u=i/N,v=(i+1)/N;
    for(let j=0;j<12;j++){
       const a=(j-6)/6,b=(j-5)/6;
       if(j===7||j===8){arc(u,v,a,b,.02,0x7ec8bd,clear,g);continue}
       const p=boards[(j+floor(i/6)+k*2)%6];
       arc(u,v,a,b,0,p,timber);
       arc(u,v,a,b,-.196,j>2&&j<6?0x875235:oak,timber);
       if(i%2===0)d.beam(cap(u,a,-.218),cap(u,b,-.218),.113,.103,brass);
       if(i===0||i===N-1){
          const t=i===0?0:1;
          h.beam(cap(t,a,-.098),cap(t,b,-.098),.188,.342,copper)
       }
    }
    for(const l of [-1,-.731,.168,.492,1]){
       h.beam(cap(u,l,.038),cap(v,l,.038),.163,.29,bronze);
       if(l===-1||l===.492||l===1){
          h.beam(cap(u,l,-.241),cap(v,l,-.241),.272,.334,shade);
          h.trim(cap(u,l,-.447),cap(v,l,-.447),.096,lit(l===.492?sea:amber,1.834),light);
       }
    }
    if(i%4===1){
       const n=6;
       for(let b=0;b<n;b++){
          const s=2*b/n-1;
          h.beam(cap(u,s,-.31),cap(u,s+2/n,-.31),.26,.296,b%2?oak:copper,timber)
       }
    }
    if(i%4===2){
       const [x,e,z]=cap(u,-.399),L=min(1.626,e-y-3.693);
       if(L>.216){
          h.cylinder(x,e-.351-L*.5,z,.034,L,brass,metal,6);
          h.cylinder(x,e-.351-L,z,.212,.508,lit(ivory,1.332),light,9);
          d.cylinder(x,e-.621-L,z,.254,.061,oak,metal,9);
          d.cylinder(x,e-.097-L,z,.249,.068,brass,metal,9);
          kit.pool(x,z,amber,5.352,3.629,.787)
       }
    }
  }
}

const landings=[[66.41,79.43,amber,5.581],[89.93,117.136,amber,5.438],[171.09,183.17,sea,5.237],[19.18,30.67,ivory,4.91]];
const face=(t,depth)=>5.805-depth*(.104+.833*sin(PI*t)**.643+.041*sin(4*PI*t+.054));
export function deckFront(i){
   for(const [a,b,,d] of landings)if(i>=a&&i<=b)return face((i-a)/(b-a),d);
   return Infinity
}
function deck(kit,h,d,start,end,tone,depth){
   const N=ceil((end-start)*9),steps=[0x68382d,0x9a5e48,0x854e3d,0x774334,0x805548];
   const offset=t=>face(t,depth);
   for(let j=0;j<N;j++){
      const t=j/N,k=(j+1)/N,u=start+(end-start)*t,v=start+(end-start)*k,a=offset(t),b=offset(k);
      const A=(r,e)=>pt(u,a+r,e),B=(r,e)=>pt(v,b+r,e);
      h.q(A(0,.067),pt(u,5.818,.061),pt(v,5.818,.061),B(0,.067),steps[(j+floor(j/6)*2)%5],timber);
      h.q(A(0,.069),A(0,-.239),B(0,-.239),B(0,.069),0x643934,timber);
      d.trim(A(.239,.073),pt(u,5.707,.072),.017,iron);
      d.q(A(0,.081),A(.15,.081),B(.15,.081),B(0,.081),brass,metal);
      if(j%36===0){
         const [x,,z]=A(.391,.08);
         h.cylinder(x,y+.094,z,.124,.035,lit(tone,1.518),light,8);
         kit.pool(x,z,tone,2.291,2.222,.648)
      }
      const r=(j%12?0:.396);
      if(!r&&j%12<10)h.q(A(.154,.077),A(.248,.077),B(.248,.077),B(.154,.077),lit(tone,1.34),light);
   }
}

export function willowWalk(kit){
  const h=new Press(),d=new Press(),g=new Press();
  for(const [a,b,k] of turns)canopy(kit,h,g,d,a,b,k);
  for(const args of landings)deck(kit,h,d,...args);
  kit.add(h,'Starmere · Willow Walk');
  kit.add(d,'Starmere · board ends',127);
  kit.add(g,'Starmere · storm vents',350,true)
}

import {Brass,S,tau,pi,glow,metal,lit,stone,zinc,enamel,paving,gun,slate,gold,bronze,brass,prune,
 ivory,cream,amber,coral,peacock,lagoon,marine,umber,brick,limestone} from './approach-mill.js';
import {pendant,pot} from './approach-life.js';
const {cos,sin,abs}=Math;
const y0=1.691;
const P=(a,r,y)=>[r*cos(a),y,r*sin(a)];
function ring(h,y,r0,r1,c,k=metal,n=24){
 for(let i=0;i<n;i++){
   const a=i*tau/n,b=(i+1)*tau/n;
   h.q(P(a,r0,y),P(b,r0,y),P(b,r1,y),P(a,r1,y),c,k)
 }
}
function skirt(h,y,r,H,R,c,k=metal,n=24){
 for(let i=0;i<n;i++){
   const a=i*tau/n,b=(i+1)*tau/n;
   h.q(P(a,r,y),P(b,r,y),P(b,R,H),P(a,R,H),c,k)
 }
}
// A front clock and an upper-city clock sit on the same through-shaft.
// Both have their own brass cases and their seconds hands are separate.
function dial(h,s){
 const Y=8.747,Z=s*5.451,r=1.568;
 h.disk(0,Y,Z,r,.368,gun,metal,28);
 h.disk(0,Y,Z+s*.218,r*.929,.128,bronze,metal,28);
 h.disk(0,Y,Z+s*.292,r*.832,.082,marine,enamel,28);
 h.nearer(()=>{
   h.band(0,Y,Z+s*.355,r*.768,r*.798,.043,glow(cream,1.12),lit,36);
   h.band(0,Y,Z+s*.332,r*.923,r*.956,.084,gold,metal,36);
   h.band(0,Y,Z+s*.359,r*.848,r*.865,.042,brass,metal,36);
   h.disk(0,Y,Z+s*.367,.475,.022,peacock,metal,22);
   for(let j=0;j<12;j++){
     const a=tau*j/12;
     h.radial(0,Y,Z+s*.394,a,j%3?.96:.891,1.15,j%3?.057:.096,.044,glow(ivory,1.783),lit,j%3?.088:.133);
     h.radial(0,Y,Z+s*.391,a,.581,.654,.023,.027,bronze,metal,.011);
   }
   for(let j=0;j<3;j++){
     let len=[.713,.996,1.102][j],t=[.148,.087,.033][j];
     h.moving(1+j+(s<0?5:0),0,Y,()=>{
       const z=Z+s*(.422+.046*j);
       h.radial(0,Y,z,pi*.5,-.226,len,t,.041,j===2?glow(coral,1.641):glow(cream,1.934),lit,t*.33);
       if(j===2)h.disk(0,Y-.166,z,.064,.047,gold,metal,9)
     })
   }
   h.disk(0,Y,Z+s*.553,.129,.086,brass,metal,16);
   h.disk(0,Y,Z+s*.599,.074,.018,glow(coral,.96),lit,11);
 });
 h.fine(()=>{
   h.ring(0,Y,Z+s*.319,1.458,.039,bronze,metal,32,5);
   for(let i=0;i<60;i++){
     const a=i*tau/60;
     if(i%5!==0)h.radial(0,Y,Z+s*.383,a,1.087,1.174,.024,.017,brass,metal);
     else h.disk(1.399*cos(a),Y+1.399*sin(a),Z+s*.397,.036,.064,slate,metal,7)
   }
   for(let j=0;j<8;j++){
     const a=pi/4*j;
     h.radial(0,Y,Z+s*.389,a,.164,.728,.057,.008,gold,metal,.006)
   }
 })
}
function watch(h){
 // A through-arcade on two axes under the clock block. The octagonal
 // anchor plates of the columns follow the same floor at every approach.
 h.base(0,y0,0,10.424,.246,10.467,limestone,paving);
 const F=y0+.246;
 for(let s of S){
   for(let t of S){
     const x=4.439*s,z=t*4.621;
     h.base(x,F,z,1.53,5.27,1.408,umber,stone);
     h.base(x,F,z,1.637,.687,1.524,brick,stone);
     h.base(x,F+.687,z,1.692,.21,1.558,limestone,stone);
     h.base(x,6.56,z,1.627,.531,1.499,bronze,metal);
     h.nearer(()=>{
       h.box(x,4.679,z+t*.746,.26,3.446,.126,gold,metal);
       h.led(x,4.813,z+t*.815,.083,2.721,.038,amber,.946);
       h.box(x+.816*s,4.696,z,.131,3.334,.329,gold,metal)
     })
   }
   // Recessed side arcade with a pair of open doors.
   for(let j of S){
     const x=2.729*j,z=s*5.015;
     h.column(x,z,F,4.992,.51,limestone,gold);
     h.nearer(()=>{
        h.cylinder(x,4.381,z,.273,3.336,limestone,stone,9);
        h.base(x,6.11,z,.804,.504,.798,brick,stone);
        h.base(x,6.021,z,.882,.124,.853,gold,metal)
     })
   }
   h.fan(0,4.882,s*5.066,2.521,1.613,.308,.481,limestone,stone,0,pi,15);
   for(let i=0;i<14;i++){
     const A=i*pi/14,B=(i+1)*pi/14;
     const p=a=>[2.646*cos(a),4.882+1.744*sin(a),s*4.997];
     const a=p(A),b=p(B);
     h.q(a,b,[b[0],7.173,b[2]],[a[0],7.173,a[2]],brick,stone)
   }
   h.nearer(()=>{
     h.fan(0,4.883,s*5.314,2.648,1.743,.066,.06,gold,metal,0,pi,19);
     h.fan(0,4.883,s*5.325,2.522,1.617,.036,.04,glow(cream,.912),lit,0,pi,18);
     h.box(0,6.62,s*5.383,.436,.648,.246,limestone,stone);
     for(let j of S){
       h.base(3.434*j,F,4.93*s,.984,4.986,.58,gun,metal);
       h.base(3.428*j,2.628,5.26*s,.426,2.846,.161,bronze,metal);
       h.led(3.428*j,4.027,5.351*s,.117,2.524,.099,amber,.775);
       h.base(4.396*s,F,2.729*j,.469,4.98,.524,brick,stone);
       h.beam([4.391*s,5.287,2.752*j],[4.391*s,6.934,.732*j],.182,.344,gold,metal)
     }
     h.led(4.434*s,6.892,0,.327,.068,4.711,amber,.961);
     pot(h,-3.364,1.94,3.737*s,.311,1.402,s+4,slate);
     pot(h,3.364,1.94,3.737*s,.311,1.152,s+5,brick)
   })
 }
 h.base(0,6.933,0,10.336,3.603,10.342,umber,stone);
 h.base(0,6.898,0,10.585,.338,10.515,bronze,metal);
 h.base(0,10.319,0,10.624,.418,10.62,gun,metal);
 for(let s of S){
   dial(h,s);
   for(let j of S){
     const x=3.287*j;
     h.nearer(()=>{
       h.box(x,8.728,5.199*s,2.816,2.727,.139,prune,stone);
       for(let m=0;m<5;m++){
         const a=x+.421*(m-2);
         h.box(a,8.736,5.312*s,.251,1.522+.222*abs(m-2),.178,bronze,metal);
         if(m%2===0)h.led(a,8.736,5.416*s,.045,1.338+.197*abs(m-2),.052,amber,.736);
       }
       h.base(5.251*s,7.328,3.913*j,.204,2.939,.642,brick,stone)
     })
   }
   h.nearer(()=>{
     for(let j=-3;j<=3;j++){
        const z=1.028*j;
        h.base(5.197*s,7.571,z,.169,2.473,.781,gun,metal);
        h.base(5.296*s,7.682,z,.069,1.931,.49,j%2?marine:glow(amber,.778),j%2?enamel:lit);
        if(j%2===0)h.base(5.342*s,7.682,z,.043,1.934,.066,bronze,metal)
     }
     h.box(0,7.152,s*5.343,10.283,.061,.123,gold,metal);
     h.led(0,10.497,s*5.327,10.264,.048,.093,amber,.737);
     h.led(5.328*s,10.49,0,.067,.048,10.366,amber,.729)
   })
 }
 h.nearer(()=>{
   pendant(h,0,6.937,0,5.472,.637,ivory);
   ring(h,F+.018,2.441,2.53,brass);
   ring(h,F+.019,1.831,1.857,gold);
   for(let i=0;i<8;i++){
      const a=tau*i/8;
      h.tri(P(a,.089,F+.021),P(a+.199,.598,F+.021),P(a,2.011,F+.021),gold,metal);
      h.tri(P(a,.089,F+.021),P(a-.199,.598,F+.021),P(a,2.011,F+.021),bronze,metal)
   }
 })
}
// Lantern and brass orbits. The tall windows have open reveals and an
// inner screen, separated from the outer ring of copper stanchions.
function lantern(h){
 const n=16;
 skirt(h,10.697,4.988,11.781,4.074,bronze,metal,n);
 skirt(h,11.691,4.18,11.947,4.202,gold,metal,n);
 h.cylinder(0,11.887,0,4.116,.119,slate,metal,n);
 h.cylinder(0,13.024,0,1.92,2.484,marine,enamel,n);
 h.cylinder(0,14.431,0,4.401,.374,bronze,metal,n);
 skirt(h,14.609,4.395,15.26,4.259,gun,metal,n);
 const profile=[[15.26,4.259],[16.511,3.877],[17.674,2.976],[18.749,1.419],[18.92,1.327]];
 for(let i=0;i<n;i++){
   const a=tau*i/n,b=tau*(i+1)/n;
   const A=P(a,4.08,11.826),B=P(b,4.08,11.826);
   const U=P(a,4.08,14.334),V=P(b,4.08,14.334);
   h.beam(A,U,.228,.244,brick,stone);
   h.pane(A,B,V,U,i%2?brick:lagoon);
   const e=(a+b)*.5;
   h.beam(P(e,2.018,12.011),P(e,2.018,14.115),.496,.252,
     i%3?glow(i%2?amber:ivory,.859):gold,i%3?lit:metal);
   for(let j=0;j<profile.length-1;j++){
      const [y,r]=profile[j],[H,R]=profile[j+1];
      const p=P(a,r,y),q=P(b,r,y),u=P(a,R,H),v=P(b,R,H);
      h.q(p,q,v,u,i%2?marine:peacock,zinc);
      h.nearer(()=>{
         h.beam(p,u,.098,.155,gold,metal);
         if(i%4===1)h.strip(P(a,r+.089,y),P(a,R+.089,H),.058,amber,.926);
      })
   }
   h.nearer(()=>{
     for(let t of [0,1]){
       const y=12.401+1.504*t;
       h.beam(P(a,4.083,y),P(b,4.083,y),.097,.146,gold,metal)
     }
     h.beam(P(e,3.984,11.899),P(e,3.984,14.35),.093,.1,bronze,metal);
     h.beam(P(a,4.144,11.96),P(a,4.144,14.276),.087,.095,gold,metal);
     h.beam(P(a,3.063,11.842),P(a,3.063,14.424),.204,.214,bronze,metal)
   });
   h.fine(()=>{
     const C=P(e,4.011,12.984);
     for(let t of S){
       h.beam(C,P(a,4.066,12.984+t*.482),.044,.046,gold,metal);
       h.beam(C,P(b,4.066,12.984+t*.482),.044,.046,gold,metal)
     }
   })
 }
 for(const [y,r,c,k]of [[11.697,4.246,gold,metal],[11.938,4.157,glow(amber,.949),lit],
      [14.464,4.434,gold,metal],[14.68,4.416,glow(amber,.969),lit],[15.236,4.303,bronze,metal],[18.862,1.534,bronze,metal]])
    skirt(h,y-.048,r,y+.048,r,c,k,n);
 h.cylinder(0,19.062,0,1.409,.283,gun,metal,14);
 h.cylinder(0,19.821,0,.604,1.366,glow(amber,1.381),lit,10);
 for(let i=0;i<8;i++){
    const a=i*tau/8;
    h.beam(P(a,1.012,19.112),P(a,1.009,20.591),.148,.153,bronze,metal)
 }
 h.cylinder(0,20.564,0,1.23,.184,gold,metal,12);
 skirt(h,20.627,1.372,21.653,.38,peacock,metal,12);
 skirt(h,21.653,.391,22.29,.019,gold,metal,12);
 h.nearer(()=>{
   h.cylinder(0,19.288,0,1.117,.081,brass,metal,12);
   h.cylinder(0,20.446,0,1.146,.059,brass,metal,12);
   h.cylinder(0,21.682,0,.415,.178,bronze,metal,12)
 })
}
function turrets(h){
 for(let s of S){
    const x=s*4.519,z=4.426;
    const p=(a,r,y)=>[x+r*cos(a),y,z+r*sin(a)];
    h.base(x,10.719,z,1.292,.478,1.296,brick,stone);
    h.cylinder(x,11.225,z,.909,.262,gun,metal,8);
    h.cylinder(x,11.926,z,.411,1.337,glow(amber,.987),lit,8);
    h.cylinder(x,12.599,z,.941,.251,bronze,metal,8);
    for(let j=0;j<8;j++){
      const a=tau*j/8,b=tau*(j+1)/8;
      h.q(p(a,.929,12.684),p(b,.929,12.684),p(b,.093,13.673),p(a,.093,13.673),peacock,metal);
      if(j%2===0)h.beam(p(a,.714,11.311),p(a,.714,12.598),.197,.213,bronze,metal)
    }
    h.cylinder(x,13.912,z,.066,.445,brass,metal,7);
    h.nearer(()=>h.cylinder(x,12.396,z,.89,.081,gold,metal,8));
 }
}
export function bell(batch){
 const h=new Brass();
 watch(h);lantern(h);turrets(h);
 batch.add('Clock exchange · lantern and two faces',-99,-372,h,196,94)
}

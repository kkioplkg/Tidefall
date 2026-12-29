// Opposite sides of the same long room. The lending hall keeps ribs
// like those of its old celestial dome. The projection booth still has
// the semi-circular marquee and the double perforation of the film reel.
import {metal,brass,copper,silver,slate,ink,iron,tin,light,lit,tau,either,grate,clear,ivory,timber,concrete} from './north-engine.js';
import {datum as y} from './north-plan.js';
import {sign} from './north-type.js';
const {cos,sin,PI,hypot}=Math;
const parchment=0xf9d188,teal=0x80d6ef,scarlet=0xff805c,cream=0xffdfb9,pink=0xf4b29b,
      azure=0x326279,clay=0x843b42,off=0x712d43,jade=0x24575c,amber=0xec8f42,old=0x744638,
      warm=0xad693d,indigo=0x292840,dusk=0x56485d;
function roof(h,q,g,b,screen){
 const L=(b.hi-b.lo)*.5,wide=b.width;
 const c=screen?off:jade,glow=screen?scarlet:teal,brim=screen?clay:azure;
 const n=screen?7:5,d=2*L/n;
 // Run one girder into the upper plinth and the other through the post tenons.
 h.box(0,5.818,.016,2*L+.4,.619,.491,brim);
 h.box(0,4.864,wide-.239,2*L+.613,.246,.298,c);
 h.box(0,4.773,wide-.239,2*L+.687,.082,.331,brass);
 h.lamp(0,4.721,wide-.208,2*L+.464,.031,.224,ivory,.993);
 for(let i=0;i<n;i++){
    const U=-L+d*(i+.5);
    const place=(k,t)=>{
       const stretch=screen?.294+.484*sin(k*PI):.184*sin(k*PI);
       const lift=screen?.494*sin(PI*t):.91*sin(PI*k)*(.548+.561*t);
       return [U+d*(k-.5),5.971-.822*t+lift+.09*cos(PI*k),.034+t*(wide+stretch)]
    };
    for(let k=0;k<6;k++){
       const a=k/6,b=(k+1)/6;
       for(let j=0;j<3;j++){
          const r=j/3,v=r+1/3,A=place(a,r),B=place(b,r),C=place(b,v),D=place(a,v);
          const panel=screen&&(j===2||j===0)||!screen&&(k===0||k===5);
          if(panel)h.q(A,B,C,D,brim,metal);
          else g.q(A,B,C,D,screen?0xea9e95:0x6ccdd2,clear);
          if(k===0||k===3||k===5)h.trim(A,D,k===0?.168:.095,k===3?brass:c);
          if(j>0)q.trim(A,B,.056,tin)
       }
       const A=place(a,1),B=place(b,1),low=v=>[v[0],4.919,v[2]];
       h.trim(A,B,.145,brass);
       if(screen){
          h.q(A,B,low(B),low(A),clay,metal);
          q.trim(low(A),low(B),.076,lit(scarlet,1.537),light);
          const m=place((a+b)/2,1);
          for(let Y of [m[1]-.083,4.996])q.sphere(m[0],Y,m[2]+.096,.061,lit(cream,1.674),light,6)
       }else{
          h.trim(A,B,.087,lit(teal,1.252),light);
          if(k===1||k===4)h.trim(A,low(A),.112,brim);
          if(k===3)h.trim(A,[U,4.875,wide-.248],.107,brass);
          q.trim([A[0],A[1]-.09,A[2]-.081],[B[0],B[1]-.09,B[2]-.081],.046,lit(glow,.937),light)
       }
    }
    h.box(U,4.758,wide*.484,.132,.156,wide,c);
    h.trim([U,4.478,.142],[U,4.812,wide-.184],.132,brass);
    q.lamp(U,4.563,wide*.693,.147,.084,wide*.311,screen?cream:ivory,1.694);
    if(!screen&&i%2===0){
       const x=U+.317;
       q.trim([x,5.378,wide-.659],[x,4.227,wide-.659],.045,copper);
       h.ring(x,4.193,wide-.659,.253,.036,brass,metal,20,5);
       h.sphere(x,4.193,wide-.659,.127,lit(ivory,1.619),light,8)
    }
 }
 for(let t of either){
    const x=t*L;
    h.beam([x,5.896,.087],[x,5.006,wide+.031],.301,.269,c);
    h.trim([x,5.692,.081],[x,4.813,wide-.053],.079,lit(glow,1.338),light);
    q.trim([x,4.591,.031],[x,4.843,wide-.186],.131,brass)
 }
 // The shopfront around the corner is still the way in.
 const z=wide+(screen?.971:.392);
 h.trim([-2.269,4.934,wide-.207],[-2.269,5.754,z-.183],.112,copper);
 h.trim([2.269,4.934,wide-.207],[2.269,5.754,z-.183],.112,copper);
 sign(h,screen?'silverfilm':'paper',0,5.501,z,5.236,0,1.689,indigo,brass)
}

function platform(kit,h,q,b,screen){
 const c=screen?clay:jade,f=screen?scarlet:teal,glow=screen?cream:parchment;
 const z=b.width-.511;
 const len=b.hi-b.lo,mid=.5*(b.lo+b.hi);
 h.box(0,-.066,z*.527,len,.218,z*1.062,screen?0x644341:0x374852,concrete);
 h.box(0,.05,z+.122,len,.072,.251,c,grate);
 h.lamp(0,.088,z+.228,len-.061,.041,.051,glow,1.146);
 for(let i=0;i<33;i++){
   const u=(i-16)*(len/33);
   q.box(u,.052,z-.479,.353,.031,.094,i%3?brass:tin);
   q.box(u,.044,z*.482,.027,.016,z-.87,tin)
 }
 for(const t of [-1,0,1]){
   const u=b.s*(t*7.84+.669);
   const X=b.x-b.s*z,Z=mid+u*b.s;
   kit.solid(X,Z,.591,.591,.372,(screen?'Flick':'Atlas')+' · bracket');
   kit.shadow(X,Z,1.856,2.109,.57,.641);
   kit.pool(X,Z,f,3.983,5.729,.522);
   h.box(u,.361,z,.567,.632,.563,iron,grate);
   h.box(u,2.592,z,.311,4.416,.366,c);
   for(let H of [.763,1.287,2.968,3.271,4.52])q.box(u,H,z,.425,.092,.442,brass);
   h.lamp(u,2.112,z+.192,.117,1.532,.066,f,1.327);
   q.lamp(u,.872,z+.216,.251,.091,.036,glow,1.186);
   for(let s of either){
       h.trim([u,3.671,z],[u+1.286*s,4.815,z],.223,c);
       q.trim([u,3.465,z+.081],[u+1.641*s,4.821,z+.081],.091,brass);
       q.trim([u+.351*s,4.421,z],[u+.716*s,4.132,z],.086,copper)
   }
   h.trim([u,3.641,z],[u,5.631,.226],.161,copper);
   h.box(u,4.896,z*.5,.237,.291,z+.548,c);
   h.box(u,4.398,z,.438,.817,.427,c);
   q.cylinder(u,4.594,z,.327,.171,brass,metal,8)
 }
 // Film gauge against a rod of numbered reels. On the opposite
 // platform, small armillary rings hang clear of the reading windows.
 for(let s of either){
    const x=s*8.041;
    h.box(x,2.119,.117,3.411,3.49,.201,c,grate);
    h.box(x,2.129,.228,3.196,3.226,.056,ink);
    h.box(x,.467,.214,3.476,.312,.396,iron);
    h.lamp(x,3.692,.257,3.121,.082,.111,glow,1.224);
    for(let a of either){
       q.box(x+1.391*a,2.131,.254,.048,3.063,.093,brass);
       for(let j=0;j<9;j++)q.lamp(x+1.221*a,.868+j*.32,.299,.108,.178,.048,glow,j%2?.793:.284)
    }
    if(screen){
       for(let a of either){
          const X=x+a*.539,H=2.269;
          h.disk(X,H,.294,.51,.072,copper,metal,24);
          h.ring(X,H,.374,.421,.029,lit(f,1.139),light,24,5);
          for(let k=0;k<5;k++){
             const p=tau*k/5+.513*a;
             q.disk(X+.274*sin(p),H+.274*cos(p),.371,.111,.083,ink,grate,9)
          }
          h.disk(X,H,.373,.121,.087,brass,metal,10);
          q.box(x+a*.591,1.206,.314,.681,.211,.116,c)
       }
       q.box(x,1.546,.352,1.889,.187,.227,ironBlue);
       q.lamp(x,1.529,.472,1.521,.082,.029,glow,1.13)
    }else{
       for(let a of [1.037,.608,.382])h.ring(x,2.047,.364,a,.034,brass,metal,32,5);
       for(let j=0;j<12;j++){
          const a=j*PI/6,A=x+.837*cos(a),H=2.047+.837*sin(a);
          q.disk(A,H,.341,.052,.053,lit(f,1.381),light,7)
       }
       h.trim([x-.814,1.069,.357],[x+.876,3.082,.357],.046,silver);
       h.disk(x,2.047,.375,.165,.094,lit(glow,1.46),light,13)
    }
 }
}
const ironBlue=0x333950;
export function twinSheds(kit,h,d,g,api){
 for(let b of api.survey.canopies){
    const at=(f,fn)=>f.place(b.x,y,(b.lo+b.hi)/2,-b.s*PI*.5,fn);
    at(h,()=>at(d,()=>at(g,()=>{
       roof(h,d,g,b,b.k===76);
       platform(kit,h,d,b,b.k===76)
    })))
 }
}

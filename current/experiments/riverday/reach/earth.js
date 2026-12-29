// Continuous estuary. The silver channels are incised into the same soil
// sampled by the walker, the depth pass, the sailing view and the atlas.
import {ease,clamp,lerp} from '../weather.js';
import {banks,road} from '../layout.js';
import {bridge,crownGrade} from './path.js';
const {min,max,hypot,exp,abs,sin,cos,sqrt}=Math;
const dome=x=>exp(-x*x);
const corr=(u,v)=>.39*sin(u+.58*v+.538*sin(v))+.28*cos(.74*u-v)+.33*sin(.427*u-1.44*v);
const soften=(a,b,w)=>max(a,b)+.25*w*max(0,1-abs(a-b)/w)**2;
function braids(x,t,h,e){
 const d=x-e;
 if(d<0||t<2220||t>4396||x>114)return h;
 const n=corr(x*.037,t*.031),f=corr(x*.132,t*.108);
 const u=t+19*n+3.4*f+24*cos(d*.012+t*.008);
 const start=ease(2220,2495,t),end=ease(4396,3917,t);
 const spread=135+388*ease(2180,2735,t)+147*sin(.005*t+2)+177*ease(3140,3740,t);
 const w=start*end*ease(91,-267,x)*ease(spread+469,spread+60,d);
 if(!w)return h;
 const through=133+41*cos(u*.009)+43*cos(u*.0061)+24*sin(u*.0173);
 const outside=.92*spread+59*sin(u*.00377+1.3)+64*sin(u*.0123);
 const r=d+9.61*n+3.1*f+17.3*sin(.0201*t+.0031*x)+22.3*sin(.011*t-.002*x);
 // Each pair of distributaries separates around one island and joins
 // another. Variable widths leave both pebble shoals and intact meadows.
 const a=through-104+77*sin(u*.0092-1)+24*cos(u*.014);
 const b=through+96+94*sin(.01*u)+86*sin(.0043*u+.214);
 const c=lerp(through,outside,.48+.365*sin(u*.0076));
 const m=outside+96*cos(u*.0127-1)-43*sin(u*.017);
 const side=outside+125+87*cos(u*.0085);
 const channel=min(
   (abs(r-a)-21-15*cos(.013*u))*.913,
   abs(r-b)-27-14*sin(u*.011+1),
   (abs(r-c)-15-9*sin(u*.024))*.832,
   abs(r-m)-27-17*sin(u*.0098),
   abs(r-side)-9-7*cos(.017*u),
   abs(r-lerp(c,b,.5+.337*sin(u*.019)))-5.9-3*cos(.019*u),
   abs(r-lerp(c,m,.5+.442*cos(u*.008)))-9-5*sin(.007*u));
 const k=channel+4.71*f+1.64*corr(.33*x,.25*t);
 const bank=.183+.538*ease(0,18,k)+.733*ease(12,59,k)+.434*n+.234*f;
 const meadow=1.421+1.826*corr(x*.014,t*.011)+3.2*ease(53,170,k);
 const shoals=lerp(-4.1-2.7*n,bank,ease(-34,4,k))+
    ease(12,80,k)*max(.13,meadow);
 const throat=d-(32+17.11*sin(t*.024)+17.2*sin(t*.047)+16.3*n+4.7*f+51.6*dome((t-3440)/159)+
              183.*ease(3271,3980,t));
 const rim=lerp(-7.331,4.35,ease(-42,36,throat));
 const branch=min(shoals,rim,lerp(shoals,1.96+.073*(d-120*ease(3370,3821,t)),ease(131,7,d)));
 return lerp(h,branch,w)
}
function wester(x,t,h){
 const l=-x-2672,v=t-3800;
 if(l<246||l>6022||v< -512||v>2909)return h;
 const mix=ease(262,629,l)*ease(-512,-182,v)*ease(6022,3783,l)*ease(2844,2183,v);
 const folds=corr(l*.0123,v*.0081),stone=corr(l*.054,v*.041),grain=corr(l*.182,v*.198);
 const strand=40+min(l*.355,1051)+62*folds+14.7*stone+6.31*grain+11.1*sin(.077*l+.083*folds)+4.1*sin(.191*l+stone)
     +102*dome((l-778)/119)-173*dome((l-1016)/178)
     +221*dome((l-1324)/91)-141*dome((l-1428)/176)
     +235*dome((l-1804)/143)-256*dome((l-2062)/174)
     +291*dome((l-2561)/206)+171*sin(.0063*l)*ease(2200,3070,l);
 const bay=strand-v;
 const windward=.64+.36*corr(l*.0071,v*.0061);
 const cliff=ease(.12,.843,.57+.329*cos(.0095*l)+.38*corr(.012*l,.011*v));
 const edge=13+28.36*cliff+14*folds+1.11*stone;
 const cold=bay+13*stone+2.97*grain;
 const rim=9.7+4.12*folds+3.1*stone;
 // Sheltered coves have a finer, slowly rising bottom. The windward cut
 // exposes a dark basalt step and a second, broken lip.
 const lip=clamp(.19+.78*cliff+.313*sin(.015*l));
 const shelf=lerp(.23*max(0,bay),max(2,edge)*(.524*ease(5.,rim+6,bay)+.476*ease(rim+5,rim+20,cold)),lip);
 const ramp=max(1,edge*.4)+.193*max(0,bay-54);
 const lower=-13*ease(-14,-98,bay)-4.61*ease(-2,-33,bay)+2.62*ease(0,9,bay)+
    (2.62*stone+1.6*grain)*ease(-39,-11,bay)*ease(17,3,bay);
 let high=lower+lerp(min(ramp+18,shelf),11+32*windward+14*folds,ease(33,153,bay));
 high+=(8.3*stone+1.39*grain)*ease(1,30,bay)*(1.-ease(43,84,bay));
 high+=ease(24,83,bay)*(23*dome((l-812)/153)*dome((v-275)/150)+
       27*dome((l-1324)/191)*dome((v-445)/135)+39*dome((l-1870)/216)*dome((v-618)/139));
 high+=ease(.19,1.,cliff)*ease(36,7,bay)*ease(-19,3,bay)*(5.11*grain+4.221*stone);
 high=lerp(high,max(20,h),ease(272,753,bay));
 function islet(a,b,A,B,ay,hgt){
   const u=(l-a)*cos(ay)+(v-b)*sin(ay),w=(v-b)*cos(ay)-(l-a)*sin(ay);
   if(abs(u)>1.66*A||abs(w)>1.84*B)return;
   const q=1-hypot(u/A,(w+.127*B*cos(.024*u))/B)+.081*stone+.17*folds+.032*grain;
   const top=-14*ease(.0,-.444,q)+hgt*ease(-.03,.238,q)*(.528+.422*q+.168*folds+.092*stone+.113*(u/A)+.044*grain);
   high=soften(high,top,3)
 }
 islet(1243,932,186,76,.384,26);
 islet(1059,797,46,29,.645,6);
 islet(1158,822,66,24,.815,11);
 islet(962,654,32,21,-.45,7.73);
 islet(1329,845,29,17,.83,6);
 islet(1357,936,115,34,.21,12);
 islet(1454,1056,79,35,.4,13);
 islet(1855,1324,256,138,.19,48);
 islet(2337,1381,151,87,-.1,20);
 islet(2974,1681,517,173,.43,57);
 islet(3521,2116,347,91,.22,28);
 return lerp(h,high,mix)
}
// As the old town revetment ends, a series of alternating spits
// gradually breaks up the two straight banks. d is positive inland.
// Both edges sample this same profile, including under the water.
function apron(x,t,h,under){
 if(t<1827||t>2500||x< -1510||x> -784)return h;
 const [a,b]=banks(-t),west=x<(a+b)/2,d=west?a-x:x-b;
 if(d>87||d< -78)return h;
 const stone=corr(x*.084,t*.051),sand=corr(x*.238,t*.139);
 const q=west?1:-1;
 const spread=west?5+34*dome((t-1933)/62)-21*dome((t-2022)/38)+28*dome((t-2121)/63)-25*dome((t-2285)/82)+31*dome((t-2410)/86):
   6+8*dome((t-1870)/47)-22*dome((t-1942)/33)+35*dome((t-2011)/47)-23*dome((t-2105)/62)+32*dome((t-2240)/61)-17*dome((t-2331)/64);
 const wind=sin(.088*t-2.687*q)+.76*sin(.048*t+.19*q)+.673*cos(t*.161+q);
 const grad=ease(1827,1865,t);
 const dist=d+spread+3.06*wind+6.17*stone+2.31*sand;
 const dune=2.06+1.06*stone+.48*sand+.85*sin(.042*t);
 const toe=lerp(road-7.81*ease(-.7,-6,d),
      -9*ease(-6,-29,dist)-1.53+max(.37,dune+1.37)*ease(-7,12,dist)+.63*stone+.263*sand,grad);
 const weight=ease(2500,2312,t)*(under?ease(-78,-47,d):ease(87,7,d));
 const height=lerp(h,toe,weight);
 const end=west?hypot(x-bridge.X,t+bridge.Z):hypot(x-bridge.x,t+bridge.z);
 return lerp(height,road,ease(32,11,end))
}
export function northernLand(x,z,h){
 const t=-z;
 if(t<1827||t>6760)return h;
 if(t>=3288&&x< -2918){
    h=wester(x,t,h);
    if(x< -3422&&x> -4048&&z<-3830)h=crownGrade(x,z,h);
    const beacon=hypot(x+3992,z+4352);
    if(beacon<27)h=lerp(h,49.616,ease(27,12,beacon))
 }
 if(t<4430&&x> -2140&&x<114){
   const [a,e]=banks(z);
   if(x>=e)h=braids(x,t,h,e);
   if(x<a){
     // Wet fingers reach behind tongues of turf. They cannot intersect
     // the trail, which stays on the next natural terrace.
     const gap=a-x,wet=ease(2197,2438,t)*ease(3781,3543,t);
     const shore=23.6+19.7*corr(t*.019,x*.009)+13.4*corr(t*.034,x*.036)+24.8*dome((t-2972)/118);
     h=lerp(h,min(h,-4.64+7.11*ease(-31,21,gap-shore)),wet*ease(115,58,gap))
   }
   if(x<a&&t<3210&&t>2180){
      const l=x+1651+.226*(t-2601);
      h+=ease(8,139,a-x)*dome((t-2610)/244)*dome(l/179)*53.165*ease(2180,2320,t)*ease(3175,2940,t);
   }
 }
 return apron(x,t,h,false)
}

// Inside the outer river the bank strips end at a submerged ledge.
// Extend under the water to hide a straight bathymetric seam. The long
// lee side carries tapering sand & ash eyots towards the confluence.
export function riverbed(x,z){
 const [l,r]=banks(z),t=-z;
 const w=r-l,u=(x-l)/w;
 const grain=corr(x*.066,t*.051),fine=corr(x*.156,t*.139);
 const s=min(u,1-u)*w;
 // A buried alignment down the old channel used to paint a pale line
 // even in the deep water beyond the last island. Extrapolate the bed
 // from the adjacent tributary and let it fall toward the thalweg.
 const margin=lerp(-2.751,min(-1.486,braids(r,t,-2.438,r)),ease(.173,.83,u)*ease(2263,2508,t));
 const taper=ease(3830,4025,t);
 const y=lerp(margin,-17.61,ease(-3,47,s))+.729*grain-5.86*taper;
 let high=apron(x,t,y,true);
 function eyot(q,k,len,width,phase,bend){
    const v=(t-q)/len;
    if(abs(v)>1.41)return;
    const m=(u-k)*w+phase*v+4.56*sin(v*4.32+q)+3.17*grain+3.927*fine+bend*(v*v-.47)+.207*width*sin(v*6.9+q*.063);
     const scale=1+.215*sin(v*7.518+q)+.113*cos(v*19.08+.71*q);
    const d=1-hypot(m/(width*(1-.39*v)*scale),v);
    const island=1.442+1.37*grain+.716*fine+.571*cos(v*3.27)+.376*sin(x*.343+v);
    const top=lerp(-13.,max(.7,island),ease(-.823,.11,d))-.834*ease(.27,-.07,d);
    high=max(top,high)
 }
 eyot(1982,.365,54,7.46,1.2,7.54);
 eyot(2262,.407,69,13.57,-6.56,9.37);
 eyot(2373,.39,74,11.64,8.23,-11.19);
 eyot(2357,.548,78,6.764,7.47,-6.41);
 eyot(2688,.76,162,17,4.37,11);
 eyot(2803,.63,91,13,-14,5);
 eyot(3006,.263,127,19,-12,17);
 eyot(3299,.59,166,26,10,24);
 eyot(3504,.584,108,20,22,17);
 eyot(3411,.413,157,14,8,11);
 eyot(3683,.837,109,19,-1,16);
 return high
}

// At the west end of the horizontal street, two miniature echoes of the
// buildings overhead. The escapement swings with the suspended tide bob.
import {metal,timber,light,grate,concrete,lit,brass,copper,ivory,ink,iron,tin,silver,tau,either} from './north-engine.js';
import {lamp,bench,clock,mechanism,rim,stool,herb,maple,bronze,teal,indigo,cream} from './shop-window-fittings.js';
const {sin,cos,PI,floor}=Math;
const wood=0x593125,ebony=0x172634,coast=0x67dcd3,dusk=0x24334a,tomato=0xbb4834;
function gears(h,x,y,z,r,n){
  h.band(x,y,z,r*.653,r,.107,brass,metal,n*2);
  for(let j=0;j<n;j++)h.radial(x,y,z,tau*j/n,r*.937,r*1.134,r*.179,.116,copper,metal,.015);
  for(let j=0;j<5;j++)h.radial(x,y,z,tau*j/5,.024,r*.829,r*.117,.073,bronze);
  h.disk(x,y,z,r*.191,.182,iron,metal,9);
  h.disk(x,y,z+.081,r*.104,.049,brass,metal,9)
}
function galleryClock(room){
  const {s,d}=room;
  for(const e of either){
     s.box(e*1.321,1.961,-1.976,.276,2.599,.821,wood,timber);
     s.box(e*1.316,2.292,-1.539,.132,2.244,.106,brass);
     s.box(e*1.323,1.029,-1.894,.458,.541,1.128,copper);
     s.trim([e*1.367,1.433,-1.78],[e*.704,2.493,-1.78],.077,brass);
     d.box(e*1.319,2.29,-1.473,.036,2.036,.026,lit(coast,.832),light);
     s.box(e*.471,2.084,-2.151,.121,2.261,.207,tin);
     s.box(e*1.309,3.374,-1.931,.473,.146,.92,ebony);
     for(let j=0;j<3;j++){
        const X=e*(.752+j*.143);
        d.trim([X,3.218,-2.116],[X,1.132+.244*j,-2.116],.021,silver);
        s.cylinder(X,1.286+.244*j,-2.116,.057,.348,j%2?cream:brass,metal,8)
     }
  }
  s.box(0,3.129,-1.928,2.73,.241,.692,bronze);
  s.box(0,.715,-1.731,3.26,.291,1.558,wood,timber);
  s.box(0,.896,-1.748,3.376,.084,1.643,brass);
  s.box(0,.957,-1.731,2.319,.05,1.436,ebony);
  for(let i=-2;i<=2;i++){
     d.box(i*.522,.695,-.933,.487,.196,.063,i%2?copper:teal);
     d.disk(i*.522,.695,-.881,.044,.051,brass,metal,9);
     d.disk(i*.522,.695,-.852,.021,.011,ink,metal,8)
  }
  s.arc(0,2.685,-2.021,1.592,.052,PI*1.332,PI*1.668,wood,metal,18);
  for(const e of either)s.box(.777*e,1.138,-2.032,.042,.321,.091,bronze);
  for(let j=-8;j<=8;j++){
     const a=PI*1.5+j*.062;
     d.radial(0,2.685,-1.981,a,j%4?1.52:1.484,1.608,.016,.069,j===0?lit(ivory,1.059):brass,j===0?light:metal)
  }
  // The weight runs in front of the struts, behind the hours ring.
  mechanism(room,'bob',0,2.685,-1.55,h=>{
     h.box(0,-.606,0,.079,1.254,.059,bronze);
     h.box(0,-.661,.039,.021,1.155,.024,lit(ivory,.842),light);
     h.disk(0,-1.237,0,.332,.128,copper,metal,24);
     h.band(0,-1.237,.089,.226,.299,.043,lit(0xffc672,1.353),light,24);
     h.disk(0,-1.237,.109,.219,.093,ink,metal,18);
     h.disk(0,-1.237,.164,.106,.036,lit(coast,1.221),light,14)
  },(p,t)=>p.rotation.z=.109*sin(t*.6271+.81));
  s.disk(0,2.691,-1.711,.246,.883,brass,metal,12);
  s.disk(0,2.646,-1.333,.771,.199,wood,metal,36);
  rim(s,0,2.646,-1.21,.774,.076,bronze,metal,32);
  s.disk(0,2.646,-1.218,.677,.037,ebony,metal,32);
  d.band(0,2.646,-1.189,.457,.469,.019,copper,metal,28);
  for(let i=0;i<48;i++){
     const h=i%4?d:s;
     h.radial(0,2.646,-1.169,tau*i/48,i%4?.599:.497,.651,i%4?.017:.04,.034,
       i%4?brass:lit(i%12?ivory:coast,1.217),i%4?metal:light)
  }
  // The public display is stopped at the first outbound train.
  s.radial(0,2.646,-1.139,PI*.5-(4+53/60)*PI/6,-.068,.366,.061,.053,lit(coast,1.31),light);
  s.radial(0,2.646,-1.082,PI*.5-53*PI/30,-.129,.557,.04,.043,lit(ivory,1.192),light);
  s.disk(0,2.646,-1.074,.087,.129,bronze,metal,12);
  for(const e of either)s.lamp(e*1.036,.994,-1.206,.331,.045,.053,ivory,.887)
}
export function sway(room){
 const {s,d}=room;
 s.box(0,2.086,-3.646,9.991,2.929,.139,0x44262a,timber);
 for(let i=-12;i<=12;i++)s.box(i*.399,2.083,-3.545,.034,2.955,.064,i%4?copper:brass);
 s.box(0,2.072,-3.412,3.719,2.897,.134,indigo,grate);
 for(let i=0;i<17;i++)d.box((i-8)*.191,1.983,-3.337,.019,2.698,.029,i%2?copper:tin);
 galleryClock(room);
 for(const e of either){
   const x=e*3.844;
   lamp(room,x,3.307,-1.417,.266,0xffc287);
   bench(room,x,1.249,-1.883,2.083,1.332,wood);
   s.box(x,1.283,-1.753,1.838,.065,1.094,teal);
   s.box(x,.878,-1.812,1.409,.536,.989,wood,timber);
   for(let k of either)for(let j=0;j<2;j++){
      const X=x+k*.344,y=.742+j*.216;
      d.box(X,y,-1.307,.631,.184,.128,j?copper:bronze,timber);
      d.box(X,y,-1.228,.163,.043,.057,brass)
   }
   s.box(x-.119*e,2.011,-3.343,2.823,2.262,.101,ebony);
   for(const k of either)d.box(x-.116*e,2.029+k*1.144,-3.266,2.667,.071,.083,brass);
   for(let i=-1;i<=1;i++){
      const u=x+.478*i;
      d.box(u,1.372,-1.454,.407,.102,.269,copper,timber);
      for(let j=0;j<3;j++)d.box(u+(j-1)*.112,1.433,-1.44,.054,.026,.205,j%2?ivory:brass)
   }
   if(e<0){
      for(let j=0;j<4;j++)clock(s,x+.521*(j-1.52),2.43+.181*cos(2.51*j),-3.19,j===1?.301:.235,ivory);
      for(let j=0;j<3;j++){
         const u=x+.609*(j-1);
         s.box(u,1.628,-1.996,.48,.606,.438,j===1?teal:bronze);
         clock(d,u,1.691,-1.738,.184,coast);
         d.box(u,1.949,-2.03,.504,.05,.449,ivory)
      }
   }else{
      s.box(x,1.423,-1.954,1.769,.224,.337,brass);
      s.box(x,1.761,-2.042,.089,.58,.071,ink);
      gears(s,x,1.816,-1.917,.372,15);
      gears(d,x+.573,1.72,-1.917,.176,8);
      gears(s,x-.452,2.387,-3.19,.52,17);
      gears(d,x+.292,1.984,-3.19,.274,10);
      d.box(x,1.483,-3.233,1.808,.102,.154,brass);
      for(let j=-4;j<=4;j++){
         const u=x+j*.183;
         d.box(u,1.306,-3.191,.022,.37,.027,ivory);
         d.box(u,1.157-.051*cos(j*2.07),-3.191,.059,.253,j%2?.074:.039,j%2?teal:bronze)
      }
   }
 }
 stool(s,d,2.204,-1.117,0x86543a)
}

const books=[0x663c3b,0x34736a,0x915d39,0x383755,0x755144,0x5e874d,0xd37857,0x587591];
function bookcase(room,x,y,z,w,rows,span){
   const {s,d,rng}=room;
   const W=w*.5,H=span*rows;
   s.box(x,y+H*.5,z-.161,w,H,.097,0x38222b,timber);
   s.box(x,.594,z,w-.106,.059,.412,wood,timber);
   for(const k of either)s.box(x+k*W,y+H*.5,z,.088,H,.446,wood,timber);
   for(let i=0;i<=rows;i++){
      const u=y+span*i;
      s.box(x,u,z,w+.088,.06,.452,maple,timber);
      d.box(x,u,z+.238,w,.014,.026,brass);
      if(i===rows)continue;
      const n=floor(w/.153),unit=(w-.121)/n;
      for(let j=0;j<n;j++){
         const X=x-W+.061+(j+.5)*unit,h=span*(.497+rng()*.317),front=z+.118+.073*rng();
         if(rng()<.086)continue;
         const c=books[floor(rng()*8)];
         s.box(X,u+.033+.5*h,front-.132,unit*.929,h,.264,c,timber);
         if(rng()<.74)d.box(X,u+.036+h*.721,front+.006,unit*.812,j%3?.019:.051,.016,j%4?cream:brass)
      }
   }
}
function popUp(room){
 const {s,d}=room;
 bench(room,0,1.179,-1.764,3.144,1.722,wood);
 s.box(0,1.213,-1.684,2.804,.061,1.312,0x305554);
 for(const e of either){
   const p=(u,v,h=0)=>[u*1.28*e,1.251+u*.293+h,v];
   s.beam(p(0,-1.694),p(1,-1.694),.089,1.292,tomato,timber);
   for(const v of [-1.182,-2.182]){
      s.trim([.157*e,1.245,v],[1.231*e,1.494,v],.063,brass);
      s.trim([1.101*e,1.237,v],[1.101*e,1.481,v],.079,bronze)
   }
   d.trim(p(.852,-2.164,.201),p(.852,-1.181,.201),.023,copper);
   for(let k=0;k<9;k++)d.trim(p(.593,-2.042+.094*k,.183),p(.827,-2.042+.094*k,.201),.019,barkColor);
   for(let j=0;j<4;j++){
      const y=.074+j*.022,z=-1.677;
      const u=.966-j*.007;
      const rise=y+(j===3?.068:0);
      const col=j%2?0xffe2a8:0xce9351;
      s.q(p(0,z-.593,y),p(0,z+.593,y),p(u,z+.593,rise),p(u,z-.593,rise),col,concrete);
      s.q(p(0,z+.593,y),p(u,z+.593,rise),p(u,z+.593,rise-.019),p(0,z+.593,y-.019),cream,concrete);
      s.q(p(u,z+.593,rise),p(u,z-.593,rise),p(u,z-.593,rise-.022),p(u,z+.593,rise-.022),cream,concrete)
   }
   d.box(e*.328,1.328,-1.044,.072,.063,.033,goldThread);
   const x=e*.584,lo=1.492,hi=e<0?2.781:2.521,z=-1.742;
   s.box(x,(hi+lo)/2,z,.391,hi-lo,.265,e>0?teal:dusk);
   for(let i=0;i<2;i++){
      const y=lo+i*.5*(hi-lo),Y=y+.5*(hi-lo);
      for(const k of either){
         d.trim([x,y,z+.156],[x+k*.179,(y+Y)/2,z+.156],.027,brass);
         d.trim([x+k*.179,(y+Y)/2,z+.156],[x,Y,z+.156],.027,brass)
      }
      d.disk(x,(y+Y)/2,z+.164,.038,.042,lit(0xffc686,1.263),light,6);
      for(const side of either)d.lamp(x+.172*side,(Y+y)*.5,z+.142,.014,Y-y-.035,.011,ivory,.622)
   }
   for(const k of either)s.trim([x+k*.193,hi,z],[x,hi+.243,z],.04,brass)
 }
 for(let i=0;i<2;i++){
    s.box(0,1.896+.43*i,-1.741,.799,.111,.176,maple);
    d.lamp(0,1.869+.43*i,-1.639,.75,.035,.026,ivory,1.054)
 }
}
export function folio(room){
 const {s,d}=room;
 for(const e of either){
    bookcase(room,3.389*e,.642,-3.287,2.844,4,.597);
    lamp(room,2.146*e,3.228,-1.048,.309);
    for(let i=0;i<3;i++){
       const x=(1.963+i*.242)*e;
       d.box(x,2.046,-3.265,.049,2.59,.069,i%2?copper:brass)
    }
 }
 s.box(0,2.092,-3.557,3.591,2.808,.138,0x123434,grate);
 for(const e of either){
    s.trim([0,3.35,-3.399],[1.661*e,2.126,-3.399],.067,brass);
    s.trim([1.661*e,2.126,-3.399],[0,.861,-3.399],.067,brass)
 }
 popUp(room);
 for(const e of either){
    const x=e*3.915;
    s.box(x,.878,-1.585,.951,.519,.959,e<0?0x9d4232:pineSeat,timber);
    s.box(x,1.463,-1.987,.958,.812,.221,e<0?0xa34531:pineSeat);
    s.box(x,1.134,-1.486,.817,.162,.724,e<0?0xc9663d:teal);
    s.box(x,1.536,-1.823,.781,.508,.134,e<0?0xb95634:teal);
    s.box(x,.667,-1.582,1.027,.083,.998,teakEdge,timber);
    for(const sign of either)s.box(x+.342*sign,.602,-1.582,.136,.071,.862,teakEdge,timber);
    for(let j=-1;j<=1;j++){
       d.disk(x+.249*j,1.592,-1.746,.019,.042,brass,metal,7);
       d.box(x+.249*j,1.509,-1.749,.008,.389,.012,copper)
    }
    for(const side of either){
       s.box(x+side*.469,1.217,-1.521,.168,.442,.837,e<0?0x843b2f:pineSeat);
       d.box(x+side*.469,1.448,-1.512,.178,.043,.85,maple,timber)
    }
 }
 herb(room,2.574,.582,-2.143,.241,bronze,true);
 for(const e of either){
    s.trim([-3.21+.215*e,.579,-2.304],[-3.21+.215*e,3.179,-2.991],.055,maple,timber);
    s.trim([-3.21+.215*e,3.035,-2.944],[-3.21+.215*e,3.035,-3.127],.052,bronze)
 }
 for(let j=0;j<8;j++)d.box(-3.21,.824+.29*j,-2.369-.077*j,.449,.046,.093,brass);
 for(let i=0;i<4;i++)d.box(-1.234,.612+i*.086,-.652,.481,.073,.287,books[i+1],timber)
}
const pineSeat=0x224940,barkColor=0x966835,goldThread=0xf8c677,teakEdge=0x4f3129;

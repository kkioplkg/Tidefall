import {bay} from './landing-walk-plan.js';
import {spot,lit} from './landing-walk-metal.js';

const black=0x191a27,steel=0x323442,marine=0x243446,galv=0x5c6070;
const rust=0x65463f,bronze=0x886047,gold=0xb69067;
const white=lit(2.17,1.39,.638),low=lit(.91,.538,.224),ice=lit(.397,.737,.853);
const sides=[-1,1],rail=2.031;

function girders(g,{A,at},path){
  const {strip,beam,box,collar}=g;
  for(let i=1;i<path.length;i++){
    const p=path[i-1],q=path[i];
    strip(p,q,0,4.2,-.359,.295,black,marine);
    for(const side of sides){
      strip(p,q,side*2.041,.157,-.401,.077,steel,bronze);
      strip(p,q,side*2.065,.126,-.105,.176,marine,bronze);
      if(q.s<81)strip(p,q,side*1.456,.207,-.59,.254,steel)
    }
  }
  // No pilings in either channel. The two centre piles sit in the still
  // water between the inbound hook and the south end of the return leg.
  for(const s of [6.5,16.5,36.48,56.77,77.61,87.19]){
    const p=at(s),foot=-4.57-p.y,H=-.687-foot;
    collar(p,0,foot,0,.643,H,steel,8,.383);
    collar(p,0,foot+.43,0,.707,.196,rust);
    collar(p,0,foot+.626,0,.718,.069,bronze);
    collar(p,0,foot+1.18,0,.631,.109,bronze);
    for(const side of sides){
      beam(spot(p,side*.2,-2.415),spot(p,side*1.877,-.635),.295,.218,marine,galv);
      beam(spot(p,0,-2.985),spot(p,side*1.855,-.635),.153,.113,steel);
      beam(spot(p,0,-2.483),spot(p,0,-.656,side*1.734),.194,.223,steel)
    }
    box(p,0,-.786,0,4.19,.219,.552,marine);
    box(p,0,-.603,0,4.226,.104,.639,bronze);
    box(p,0,-.513,0,4.046,.207,.596,steel)
  }
  for(let j=0;j<19;j++){
    const s=A-j*bay,p=at(s);
    // Each bracket bolts into an existing viaduct rib. The rising northern
    // landing needs the longer knee to keep the sill above the stone rail.
    const y=-3.824-p.y;
    box(p,2.689,y,0,.577,-.434-y,.394,marine);
    beam(spot(p,2.454,y+.119),spot(p,-1.883,-.488),.214,.228,steel,galv);
    beam(spot(p,2.468,y+.101),spot(p,.529,-.483),.217,.218,steel);
    box(p,.383,-.559,0,5.087,.245,.408,steel);
    box(p,.383,-.551,0,5.187,.056,.494,bronze);
    box(p,-2.045,-.813,0,.234,.747,.431,marine)
  }
}

function benches(g,p,object){
  const {box,beam,collar}=g;
  // The old wall is just behind these seats. The front apron lines up
  // with the toe rail, keeping the full clear width along the bridge.
  for(const a of [-.885,.885]){
    box(p,2.236,-.276,a,.594,.372,.093,steel);
    box(p,2.195,.086,a,.096,.306,.107,steel);
    box(p,2.164,.358,a,.508,.083,.123,bronze);
    for(const d of [1.919,2.387])beam(spot(p,2.19,.141,a),spot(p,d,.373,a),.06,.067,steel);
    beam(spot(p,2.375,.382,a),spot(p,2.509,1.079,a),.064,.058,steel);
    box(p,2.046,.438,a,.055,.195,.043,bronze);
    box(p,2.224,.597,a,.463,.049,.063,bronze,gold);
    for(const y of [.629,.986])box(p,2.335+.142*(y-.629),y,a,.032,.029,.027,bronze,gold)
  }
  for(let i=0;i<5;i++)box(p,2.009+i*.087,.411+.028*((i-2)/2)**2,0,
    .076,.043,2.239,i%2?0x89563d:0x724538,0x9b6d4e);
  for(let i=0;i<4;i++)box(p,2.381+.026*i,.552+.132*i,0,.059,.109,
    2.239,i%2?0x89563d:0x714535,0xbe8958);
  for(const a of [-.968,.968])for(const d of [2.012,2.339])
    collar(p,d,.48,a,.012,.006,bronze,6);
  box(p,2.385,.965,0,.048,.08,.391,bronze,gold);
  box(p,2.355,.978,0,.015,.052,.356,0x625145,gold);
  for(const u of [-.152,.152])box(p,2.342,.991,u,.016,.016,.016,gold);
  box(p,2.228,.313,0,.113,.081,1.787,steel);
  box(p,2.401,.101,0,.051,.087,1.912,marine);

  if(object){
    collar(p,2.159,.453,.562,.049,.142,0xead6aa,10,.063);
    collar(p,2.159,.497,.562,.059,.055,0x2b4849,10,.062);
    collar(p,2.159,.591,.562,.072,.02,0x31252b,10);
    collar(p,2.159,.611,.562,.064,.009,0x201e28,10,.057);
    box(p,2.122,.618,.562,.011,.003,.021,0x161726);
    box(p,2.169,.461,.221,.233,.007,.282,0x362f31);
    box(p,2.169,.468,.221,.226,.021,.274,0xd5bb8d);
    box(p,2.167,.489,.222,.235,.007,.283,0x593727,0x885433);
    box(p,2.266,.459,.221,.037,.038,.282,0x603729);
    box(p,2.166,.497,.242,.101,.002,.103,0x6b4741,0xc99d69);
    box(p,2.142,.499,.232,.009,.0015,.071,0x46312c);
    box(p,2.158,.5,.236,.006,.0015,.056,0x563332);
    box(p,2.17,.474,.053,.018,.003,.083,0xad3931)
  }
}

export function superstructure(g,detail,route,lamp){
  const {path,at,A,length}=route;
  const {strip,box,beam}=g;
  // Do not split a straight, constant-grade stringer at every survey mark.
  const runs=path.filter((p,i)=>{
    if(!i||i+1===path.length)return true;
    const a=path[i-1],q=path[i+1];
    return Math.abs(p.tx-a.tx)+Math.abs(p.tz-a.tz)+Math.abs((p.y-a.y)/a.len-(q.y-p.y)/p.len)>1e-6
  });
  girders(g,route,runs);
  const rest=[A-12.5*bay,A-4.5*bay];
  const seat=s=>rest.some(mid=>Math.abs(s-mid)<bay/6-.001);
  const cuts=runs.slice();
  for(const s of rest){
    cuts.push(at(s-bay/6),at(s+bay/6));benches(detail(s),at(s),s<rest[1])
  }
  cuts.sort((a,b)=>a.s-b.s);
  for(let j=1;j<cuts.length;j++){
    const p=cuts[j-1],q=cuts[j];
    for(const side of sides){
      if(side===1&&seat((p.s+q.s)*.5))continue;
      const d=side*rail;
      strip(p,q,d,.084,1.025,.073,steel,gold);
      strip(p,q,d,.046,.393,.044,steel,galv);
      strip(p,q,d,.031,.736,.029,bronze,gold)
    }
  }
  const posts=[.499];
  for(let k=Math.ceil((A-2.01)*3/bay);k>=-7;k--){
    const s=A-k*bay/3;
    if(s>1&&s<length-1)posts.push(s)
  }
  posts.push(length-.105);
  for(let j=0;j<posts.length;j++){
    const s=posts[j],seq=Math.round(6*(A-s)/bay),cast=detail(s);
    for(const side of sides){
      const p=at(s,side*rail),stop=j===posts.length-1||j===0;
      if(!j)continue;
      const lit=!stop&&(side===1?seq%6===0:seq%6===2)&&s<270;
      const heat=side===1;
      const brass=lit||stop?bronze:steel;
      box(p,0,.016,0,.103,1.116,.104,marine,brass);
      box(p,0,.023,0,.157,.198,.188,black,bronze);
      box(p,0,1.076,0,.131,.079,.168,brass,lit?gold:bronze);
      cast.box(p,0,.184,0,.169,.03,.198,bronze,gold);
      cast.box(p,0,.866,0,.127,.032,.114,bronze);
      cast.box(p,0,.894,0,.116,.055,.11,steel);
      cast.box(p,-side*.057,.917,0,.014,.026,.029,bronze,gold);
      if(lit){
        if(heat){
          box(p,0,1.124,0,.176,.077,.176,steel,gold);
          box(p,0,1.201,0,.118,.196,.126,white,white);
          box(p,0,1.397,0,.186,.052,.192,bronze,gold);
          for(const a of sides)for(const b of sides)cast.box(p,a*.06,1.193,b*.06,.017,.218,.017,bronze);
          cast.collar(p,0,1.449,0,.088,.057,steel,8,.035);
          lamp(spot(p,-side*.073,1.306),[.815,.466,.163],.842);
          cast.box(p,-side*.064,.25,0,.042,.091,.114,low)
        }else{
          box(p,0,1.152,0,.104,.039,.131,ice,ice);
          cast.box(p,0,1.191,0,.121,.027,.143,steel);
          lamp(spot(p,0,1.166),[.148,.251,.273],.52);
          cast.box(p,-side*.055,.25,0,.027,.068,.116,ice)
        }
        box(p,side*.069,-.295,0,.073,.101,.289,heat?low:ice)
      }
      const a=posts[j-1],m=.5*(a+s);
      if(side===1&&seat(m))continue;
      const q=at(a,side*rail),r=at(m,side*rail);
      if(s<92||s>248){
        beam(spot(q,0,.995),spot(r,0,.151),.046,.074,steel,galv);
        beam(spot(p,0,.995),spot(r,0,.151),.046,.074,steel,galv);
        cast.box(r,0,.051,0,.11,.167,.253,marine,bronze);
        cast.box(r,-side*.059,.14,0,.024,.058,.062,bronze,gold)
      }else{
        box(r,0,.065,0,.042,.974,.046,steel);
        cast.box(r,0,.676,0,.086,.119,.094,bronze,gold);
        for(const u of [-.098,.098])cast.box(r,0,.403,u,.023,.323,.025,steel)
      }
    }
  }
}

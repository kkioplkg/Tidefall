// The Linn opens into a coastal sound beyond the settled plain.
// A small public terrace stands on the shorter of the two dark headlands.
import {ease,clamp} from './weather.js';
const {abs,sin,cos,hypot,max,min,exp,sqrt,floor}=Math;
import {windStudy} from './wind/edition.js';
import {views} from './wind/spots.js';
import {delta} from './wind/terrain.js';
export const cape={x:-2672,z:-3800,y:windStudy?19.3:46.16,a:.209};
export const lookout={...cape,floor:cape.y+.7,r:8.53};
export const railView=windStudy?{...views[0].v}:{x:cape.x+1.924,y:lookout.floor+1.67,z:cape.z-7.39,a:.243,b:-.078,fov:51,shift:.18};
// Path station increases inland (+Z). The treads, handrail, benches,
// collision and save restoration all use this same sloping datum.
export const pierWalk={neck:1.54,half:4.81,landing:51,end:62.5};
export const plankLevel=s=>lookout.floor-.61*ease(9.,50.,s);
const knots=[
 [-15120,5604],[-11452,3571],[-8033,2417],[-6267,1439],[-5217,1124],[-4077,1514],[-3428,1403],[-2633,1207],
 [-1987,985],[-1628,734],[-1327,927],[-1002,867],[-758,723],[-502,556],[-392,427],[-336,486],[-284,414],
 [-211,314],[-183,238],[-161,258],[-146,250],[-137,203],[-125,172],[-108,145],[-91,131],[-79,129],[-68,126],[-54,118],[-51,86],[-32,48],
 [-18,26],[-2,22],[26,29],[59,-28],[99,-61],[167,-104],[218,-74],[296,69],
 [419,178],[505,147],[613,185],[704,234],[942,277],[1138,185],[1411,286],[1729,358],[1868,575],[2246,562],
 [2592,704],[2976,555],[3421,842],[3775,1039],[4352,1507],[5660,1952],[6131,2575],[7801,2856],[10000,4527]
];
function shore(u){
 let l=0,r=knots.length-1;
 while(r-l>1){let i=(l+r)>>1;if(knots[i][0]<u)l=i;else r=i}
 const [a,b]=knots[l],[c,d]=knots[r],t=clamp((u-a)/(c-a));
 return b+(d-b)*(.676*t+.324*t*t*(3-2*t))
}
const ridge=(x,y)=>sin(.873*x-y*1.314)*.3+sin(1.313*x+.63*y+1.413)*.276+sin(1.153*y-.367*x+.816*cos(1.37*x))*.293+.131*cos(1.346*x+.723*y);
const bell=t=>exp(-t*t);
// Height above the same water plane as both the inland river and lakes.
export function tidalHeight(x,z,h,gap=1e6){
 if(windStudy)return delta(x,z,h,gap,cape);
 if(z> -3012||z< -9170||x< -15444||x>8941)return h;
 const u=x-cape.x,v=cape.z-z;
 if(z< -5480){
    const q=abs(x+2917);
    const line=-6991-173*sin(.0027*x)-213*sin(.00111*x+1.88)-q*.094
               +91*ridge(.015*x,.0006*z)+61*ridge(.00737*x,12.36);
    const d=line-z+44*ridge(.019*x,.013*z);
    const body=.5+.5*ridge(.006*x,.0033*z);
    const rock=19+67*body*body+12*bell((x+1948)/676)+13*bell((x+5623)/607)
              +45*ease(-3129,-978,x);
    const cut=16.1*ridge(.023*x,.0123*z)+16.2*ridge(.0105*x,.0159*z);
    const swell=rock+cut+3.41*ridge(.089*x,.038*z);
    let y= -21+ease(-87,43,d)*24+max(0,swell)*ease(-13,167+136*body,d);
    y+=(h-y)*ease(453,1521,d);
    const w=ease(-9050,-8040,z)*ease(8820,3841,x)*ease(-14400,-9040,x);
    const outer=shore(u);
    const near=v-outer;
    if(near<1090)y=max(y,min(h,(outer-v)*.116));
    return h+(y-h)*w
 }
 const near=ease(255,640,abs(u));
 let d=shore(u)-v;
 d+=ridge(u*.114,v*.103)*6.8+ridge(u*.304,v*.428)*2.16;
 d+=near*(43*ridge(u*.0127,v*.0171)+16*ridge(u*.0264,v*.0369));
 if(gap<428&&v>-461)d=min(d,gap-231*ease(-421,464,v)**2.1+8.76*ridge(u*.033,v*.029)+4*ridge(u*.059,v*.016));
 const shelf= -14+ease(-66,9,d)*14.51;
 let low=shelf+min(57,max(0,d)*.087);
 let ground=min(h,low);
 // Broad dark rock, then the higher windward wall. Two successive
 // scallops expose pale foreshore in front of the eroded faces.
 if(u> -681&&u<385&&v<723&&v> -379){
    const small=1.29*ridge(.239*u,.166*v)+.59*ridge(.612*u,.622*v);
    const f=u-6+.091*v;
    const platform=(1-Math.hypot((f+5.3)/42.7,(v+21)/44.1))+.334*ridge(.06*u,.073*v);
    const edge=clamp(.58+platform*2.);
    const bluff=(cape.y-1.8+small+4.13*ridge(.047*u,.063*v))*edge;
    const spine=47+26*ridge(.019*u,.022*v)+9.577*ridge(.071*u,.06*v);
    const gouge=38+18*ridge(.02*u,.023*v)+9.88*ridge(.077*u,.126*v);
    const cliff=ease(11+gouge*.66,16+gouge,d)*(1.-ease(128,310,d));
    const ridgeCut=1.-.325*bell((u+204)/84.)*bell((v-216.)/67.)-.434*ease(273.,369.,v);
    const left=cliff*spine*ease(-107,-215,u)*ridgeCut;
    const cap=(1.-ease(3.6,16.6,hypot(u,v+2)))*cape.y;
    let outcrop=max(left,bluff,cap);
    outcrop*=ease(-4,13,d);
    const ramp=ease(-356,-179,v)*ease(-630,-422,u)*ease(365,242,u);
    const width=8.1+44.*ease(-18,-68,v);
    const path=1-ease(6.73,width+3.27,abs(u-1.19*sin(v*.072)));
    const last=1-ease(3.31,7.51,hypot(u,v+2));
    const uplink=max(last,path*ease(6,-9,v)*ease(-196,-47,v));
    let r=max(low+small*.463,outcrop-18*(1-ease(-45,4,d)));
    // The viewing shelf breaks away under the forward handrail.
    const drop=ease(2.58,15.43,v+.176*u+.103*small);
    const far=hypot(u,(v-1)*.923);
    const cut=1-ease(28,74,far);
    r+=cut*(min(r,cape.y-.199-39.82*drop)-r);
    r+=((cape.y+(h-cape.y)*ease(-12,-174,v))-r)*uplink;
    r+=(h-r)*ease(78,211,d)*(1.-uplink);
    // Erode a broad saddle on the sheltered, landward side. The public
    // walk follows the crest, never a narrow ridge with artificial walls.
    const back=ease(11,-61,v)*ease(-173,-104,v)*(1.-ease(35,90,abs(u)));
    const flanks=abs(u+3.5*sin(.055*v));
    const lobe=bell((v+59)*.0191)*bell((u+13)*.0185);
    const uplands=31.6+13.6*lobe+3.8*ridge(.054*u,.041*v)
        -14.*ease(67.,128.,-v)-.029*flanks;
    const spur=min(cape.y-.48,uplands);
    const cove=ease(11,76,d);
    const slope=max(low,spur*cove);
    r+=(slope-r)*back*(1.-path);
    r+=.223*back*ridge(.18*u,.182*v)*(1.-uplink);
    const crest=1.-ease(5.,35.+3.*ridge(.03*u,.071*v),flanks);
    const grade=crest*ease(-77.,-58.,v)*ease(.37,-9.,v);
    const crown=cape.y-(.284+.368*ease(-23.,-64.,v))-.028*flanks+.277*ridge(.19*u,.29*v);
    r=max(r,r+(crown-r)*grade);
    ground+=(r-ground)*ramp;
 }
 const weight=ease(-3012,-3418,z)*ease(8820,3841,x)*ease(-14400,-9040,x);
 return h+(ground-h)*weight
}


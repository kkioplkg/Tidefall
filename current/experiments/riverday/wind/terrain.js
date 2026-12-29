// A tidal river plain. East / upstream are deliberately independent of the
// camera. Sand bars grow out of shallows, never on top of an extra water mesh.
import {ease} from '../weather.js';
const {sin,cos,max,min,hypot,exp,abs}=Math;
const swell=(u,v)=>.37*cos(u+.831*v)+.35*sin(v-1.174*u)+.28*cos(1.504*v+.52*u+1.1*sin(.706*v));
const dome=t=>exp(-t*t);
const soft=(a,b,w)=>max(a,b)+.25*w*max(0,1-abs(a-b)/w)**2;
export function delta(x,z,h,gap,C){
 if(z> -2984||z< -12160||x< -16600||x>10000)return h;
 const u=x-C.x,v=C.z-z;
 // Both sides of the valley open out to a much larger body of water.
 const main=67+max(0,-u-146)*.418+max(0,u-389)*.286+
    98*swell(.004*u,.0021*v)*ease(82,661,abs(u))
   +316*swell(.00136*u,.0013*v)*ease(734,3491,abs(u));
 const w=ease(-2984,-3417,z)*ease(9990,5150,x)*ease(-16540,-9910,x)*ease(-12100,-10382,z);
 if(v>1777){
    const offset=3440+1950*dome((u+417)*.00029)+700*swell(.00088*u,.00041*v);
    const inland=v-offset*.94;
    const margin=main-v+94*swell(.002*u,.004*v);
    const outward=36*swell(.0071*u,.0069*v)+.072*abs(u);
    const open=max(inland-outward,margin);
    const height=26+33*swell(.0017*u,.0021*v)+13*swell(.0071*u,.0081*v);
    let y=-18+ease(-240,168,open)*(24+max(0,height));
    y+=(h-y)*ease(371,1150,open);
    return h+(y-h)*w
 }
 const wave=swell(.057*u,.049*v),grain=swell(.221*u,.184*v);
 const grow=ease(46,481,abs(u));
 // Wind has swept the upper meadow clean. Its crest is low enough to walk
 // down to the tidal line, with a second hollow to the east.
 const edge=main+14.48*sin(.034*u+.4)+7.05*swell(.041*u,.053*v)-8.3+
            grow*(56*swell(.0147*u,.019*v)+19.6*swell(.031*u,.033*v))+
            .923*grain+1.35*swell(.136*u,.069*v);
 let d=edge-v;
 if(gap<604&&v> -441)d=min(d,gap-187*ease(-419,438,v)**1.91+11*swell(u*.027,v*.031));
 const bed=-16+11.88*ease(-129,1,d)+4.1*ease(-37,0,d);
 const plain=1.82*ease(0,16,d)+max(0,d-11)*.069;
 let ground=min(h,bed+plain);
 if(u> -663&&u<694&&v> -338&&v<727){
    const tidal=1.-ease(326,651,abs(u)),up=ease(-305,-172,v);
    // A small positive beach gradient keeps the transition from saturated
    // sand to dry grass narrow even at low tide.
    const sand=bed+.049*max(0,d)+.073*d*(1.-ease(2,18,abs(d)))+1.191*ease(0,14,d);
    const slope=20.02-18.35*ease(-32,57,v-.084*u-4.17*sin(.069*u))+
                2.96*ease(6,75,abs(u))*swell(.026*u,.047*v);
    const bowl=dome((u-54+.21*v)/53)*dome((v-2)/66);
    const shoulder=ease(5,35,d)*ease(6,104,108-abs(u+13+.49*v));
    const turf=max(0,slope+4.38-8.17*bowl+wave+.144*grain);
    const crest=20-.075*u-.227*v-.0012*v*v+.073*wave;
    let y=sand+(turf-sand)*shoulder;
    y+=((crest-y)*ease(36,1.4,hypot(u*.791,v*.77)));
    // Long west bank below the observer, an open cove to the east.
    const knoll=12*dome((u+91+v*.33)/66)*dome((v-65)/98)+
                7*dome((u-158)/60)*dome((v+33)/122);
    y+=knoll*ease(0,12,d)*ease(21,64,abs(u));
    y+=(ground-y)*ease(-52,-139,v);
    y+=(ground-y)*ease(154,305,abs(u));
    // The sand arms all have a submerged foot. The sea samples these
    // exact triangles for colour, depth, surf and for walking on the beach.
    function bar(a,b,angle,w,l,height,bow,curl,bury=0){
       const A=cos(angle),B=sin(angle);
       const t=((u-a)*A+(v-b)*B)/w;
       if(abs(t)>2.15)return;
       const q=(v-b)*A-(u-a)*B+bow*(t*t-.5)+curl*sin(t*4.89+.433);
       const q0=q+2.53*wave+1.758*grain;
       const l0=l*(1+.174*sin(t*4.7)+.143*sin(t*8.74+1.5));
       const r=hypot(t,q0/l0);
       const root=-13.5*ease(.83,1.81,r)-1.314*(r-.971);
       const lo=height*ease(.924,.081,r)*(.673+.293*sin(t*6.8+.386)+.224*wave);
       const top=lo+root+(.153*grain+.184*wave)*ease(1.28,.74,r)-bury;
       y=soft(y,top,1.42)
    }
    if(v>4){
       bar(185,168,.436,128,23.6,5.197,-28.51,7.48);
       bar(84,131,-.113,55,10.6,.94,11.,1.92,.3);
       bar(143,108,.172,117,15.3,.61,-18.46,1.74,2.96);
       bar(-216,283,-.238,162,43,10.61,38,8.87);
       bar(-152,220,-.312,132,22.4,.849,27,4.5,2.57);
       bar(457,457,.137,128,42,5.03,35,8.3,1.117);
       bar(-427,619,.16,207,72,17.889,36.7,9.1);
       bar(-101,348,-.217,99,21,.86,17.64,3.4,4.49)
    }
    ground+=(y-ground)*up*tidal*ease(721,604,v)
 }
 return h+(ground-h)*w
}

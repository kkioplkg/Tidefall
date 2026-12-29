import {M,P} from './aurora-craft.js';
import {westStop,eastStop,mailRail as Z} from './quay-mail-plan.js';
import {panel} from './quay-postcraft.js';
import {random} from './sky.js';
const {PI,cos,sin}=Math;
const bottle=0x154644,night=0x1f3138,dark=0x242631,alloy=0x546269;
export function railway(kit){
 const yard=kit.part(kit.stage,'North Quay · goods line'),b=kit.batch(yard),glass=kit.batch(yard,true);
 // A lowered guideway. The railhead remains visible, the darkened paving
 // below it simply takes the place of the obsolete road markings.
 b.box(146.272,-1.344,Z,103.3,.216,4.793,0x47474c,M.floor);
 for(const s of [-1,1]){
    b.box(146.272,-1.178,Z+s*2.181,103.3,.189,.434,0x5d5956,M.stone);
    b.box(146.272,-1.131,Z+s*2.032,103.3,.106,.052,P.oxide,M.copper);
    b.box(146.272,-1.179,Z+s*.873,103.3,.156,.139,night,M.copper);
    b.box(146.272,-1.088,Z+s*.873,103.3,.055,.108,0x8e8c84,M.brass)
 }
 for(let i=0;i<108;i++){
    const x=95.313+i*.942;
    b.box(x,-1.205,Z,.224,.101,2.628,P.base,M.oak);
    for(const s of [-1,1])b.box(x,-1.154,Z+s*1.003,.183,.084,.189,alloy,M.copper)
 }
 for(const x of [96.314,194.761]){
    const d=x>140?1:-1;
    b.box(x,-.634,Z,.251,.577,3.304,bottle,M.copper);
    for(let s of [-1,1]){
       b.rod([x,-.517,Z+s*.873],[x+1.167*d,-1.18,Z+s*.873],.068,alloy,M.copper);
       b.cyl(x-.166*d,-.673,Z+s*.873,.159,.31,0x8c4133,M.copper,1,.149,14,[0,0,PI/2]);
       b.box(x,.221,Z+s*1.577,.186,2.726,.186,night,M.copper);
       for(const h of [-.267,.821,1.147,1.544])b.box(x,h,Z+s*1.577,.216,.057,.22,P.brass,M.brass);
       b.ball(x,1.648,Z+s*1.577,.113,0xff5d1a,M.bulb,2.47,12);
    }
 }
 for(let i=0;i<=16;i++){
   const x=96+i*6.249;
   b.cyl(x,.192,Z+2.374,.066,2.874,night,M.copper,1,.041,9);
   b.box(x,1.423,Z+2.127,.234,.509,.171,alloy,M.copper);
   b.box(x,1.389,Z+2.02,.164,.341,.068,0xffd490,M.local,1.976);
   b.box(x,1.681,Z+2.081,.321,.061,.435,P.brass,M.brass);
   if(i<16)for(const h of [.034,-.816])b.box(x+3.123,h,Z+2.374,6.249,.049,.051,bottle,M.copper)
 }
 // The blind end walls of two old sheds get a loading arcade. They face
 // the rails at the same angle as the riverbank, not the hotel.
 const r=random(2813);
 for(let i of [0,1]){
   const x0=i?135.039:110.408,z0=i?-224.362:-219.831;
   const theta=.28103,c=cos(theta),s=sin(theta),w=i?18.78:14.215;
   const section=kit.part(yard,'Waterside sorting rooms');
   section.position.set(x0,0,z0);section.rotation.y=theta;
   const q=kit.batch(section),g=kit.batch(section,true);
   q.box(0,1.216,.096,w,4.942,.224,0x754c3e,M.stone);
   q.box(0,-.916,-.458,w+.16,.681,1.92,0x615347,M.stone);
   for(const h of [-.467,2.89,3.24,3.724])q.box(0,h,-.084,w+.22,.115,.279,0xb89168,M.stone);
   const n=i?5:4;
   for(let j=0;j<n;j++){
     const x=w*((j+.5)/n-.5),span=w/n;
     q.box(x,.737,-.181,span-.551,2.681,.166,0x1a2932,M.copper);
     for(let u=-2;u<=2;u++){
        const a=x+u*(span-.551)/5;
        for(let k=0;k<3;k++){
            const y=.014+k*.818;
            q.box(a,y,-.278,(span-.551)*.191,.761,.101,k===0?0x352529:r()<.442?0xe3b06f:0x4e6c80,M.local,k===0?.026:k===1?.279:.471)
        }
        q.box(a,.317,-.341,.017,1.672,.079,0x796046,M.copper);
     }
     for(let k of [-1,1]){
       q.box(x+k*(span*.5-.104),1.237,-.266,.211,3.354,.49,0x35414a,M.copper);
       q.rod([x+k*(span*.5-.117),1.472,-.42],[x+k*(span*.5-.117),2.071,-1.864],.049,bottle,M.brass);
       q.box(x+k*(span*.5-.117),-.083,-.368,.238,.411,.52,0xb39273,M.stone)
     }
     g.box(x,1.136,-.398,span-.497,1.913,.029,0x302929,M.door);
     q.box(x,1.969,-1.082,span-.042,.114,2.077,bottle,M.copper,1,[-.15,0,0]);
     q.box(x,1.79,-2.073,span,.123,.121,P.brass,M.brass);
     q.box(x,1.768,-1.549,1.173,.039,.126,0xffd09e,M.local,1.206)
   }
   q.end('Clerestory lights · dock industry');g.end('High panes');
   kit.sign(section,'Freight mark',0,2.582,-.361,w*.421,.51,
      [[i?'A I R   •   P A C K E T S':'L E T T E R S    0 8',.474]],PI,'#fcdda3','#153030');
 }
 // At the other end a glass shed is open toward the city. The moving
 // trolley comes to rest well before the old freight warehouse.
 for(let k=0;k<7;k++){
   const x=161.01+k*5.417;
   for(const s of [-1,1]){
     b.box(x,1.76,Z+4.092*s,.187,5.96,.173,bottle,M.copper);
     b.box(x,.052,Z+4.092*s,.253,.085,.263,P.brass,M.brass);
     for(let j=0;j<6;j++){
       const u=j*PI/12,v=(j+1)*PI/12;
       b.rod([x,4.71+1.79*sin(u),Z+s*4.089*cos(u)],[x,4.71+1.79*sin(v),Z+s*4.089*cos(v)],.088,bottle,M.copper)
     }
     if(k<6)glass.box(x+2.707,5.652,Z+s*2.147,5.398,.048,4.721,0x305054,M.door,1,[.379*s,0,0])
   }
   b.rod([x,4.707,Z+4.097],[x,4.707,Z-4.097],.072,bottle,M.copper);
   b.rod([x,5.761,Z],[x,3.321,Z],.043,P.oxide,M.brass);
   b.cyl(x,3.294,Z,.493,.28,night,M.copper,1,.163,18);
   b.ball(x,3.195,Z,[.412,.236,.412],0xffca85,M.local,2.394,12)
 }
 for(let s of [-1,1])b.box(177.26,4.717,Z+4.107*s,33.71,.387,.426,0x354148,M.copper);
 b.box(177.26,6.422,Z,33.71,.243,.357,0x354148,M.copper);
 b.box(193.99,2.524,Z,.25,7.65,9.412,0x34333b,M.stone);
 b.end('North Quay · guideway');glass.end('Depot glazing');
 kit.sign(yard,'Depot name',193.791,2.284,Z,7.732,.892,[['N O R T H    E X C H A N G E',.421]],-PI/2);
 return yard
}

// The south lamp room is a shallow gallery on the existing colonnade.
// Its three stone bays bear on the same six-metre axes as the lower piers.
import {slate,lime,bronze,wood} from './mesh.js';
import {brass} from './streetkit.js';
const sand=0xbaa588,ivory=0xe4d6bb,enamel=0x213b3a,smoke=0x364548,lit=[16.5,6.5];

function gallery(f,s){
 for(let i=0;i<3;i++){
    const b=f.sub(s*(12.067+i*6),0);
    // Rear walls, a deep copper ceiling and an opaque spandrel behind
    // real panes. The glowing strip is concealed above each window.
    b.box(0,8.42,-3.55,6,4.83,.52,smoke,slate);
    b.box(0,9.977,-1.72,6,.28,3.96,enamel,wood);
    b.box(0,6.738,-1.711,6,1.394,4.121,sand,lime);
    b.box(0,7.449,-.052,6,.162,.883,ivory,slate);
    b.box(0,9.94,-.041,6,.198,.769,brass,bronze);
    b.pane(0,7.48,-.211,5.46,2.39,0x94a7ae);
    for(let k=-3;k<=3;k++){
       const x=k*.761;
       b.trim(x,8.682,-.059,.069,2.412,.333,brass,bronze);
       b.trim(x,8.682,.139,.043,2.431,.091,ivory,slate);
       if(i!==1&&k%2===0)b.box(x,8.67,-1.787,.281,2.367,.373,sand,lime)
    }
    b.trim(0,9.347,.039,5.688,.072,.223,enamel,49);
    if(i<2){
       b.bulb(0,9.651,-1.377,4.67,.081,.123,[16,21.5],0xffddaa,b.detail,.496);
       b.light(0,9.524,-.985,1.815,4.186,0xffde9e,[16,21.5],true)
    }
    b.box(0,10.57,-1.701,6,1.137,4.123,sand,lime);
    b.box(0,11.172,-1.586,6,.225,4.671,ivory,slate);
    b.box(0,11.344,-1.626,6,.153,4.452,enamel,49);
    b.trim(0,10.321,.364,5.527,.032,.138,brass,bronze);
    b.trim(0,10.764,.364,5.527,.032,.138,brass,bronze);
    for(let k=-5;k<=5;k++)b.trim(k*.432,10.543,.379,.141,.392,.142,ivory,slate)
 }
 for(let i=0;i<4;i++){
    const r=f.sub(s*(9.065+6*i),0),c=i===3||i===0;
    const w=c?1.186:.855;
    r.box(0,8.74,.168,w,5.409,1.412,sand,lime);
    if(c)r.box(0,8.611,-1.835,w,5.151,3.687,sand,lime);
    for(let j=-1;j<=1;j++)r.box(j*w*.238,8.622,.921,.126,4.73,.147,ivory,slate);
    r.box(0,11.291,.171,w+.351,.341,1.836,ivory,slate);
    r.trim(0,11.506,.171,w+.218,.102,1.649,brass,bronze);
    r.box(0,6.361,.217,w+.275,.591,1.652,ivory,slate);
    r.trim(0,6.612,1.213,.547,.139,.398,enamel,49);
    r.bulb(0,6.701,1.187,.387,.037,.237,lit,0xffd190,r.detail,.383);
    r.light(0,6.733,1.278,1.416,4.168,0xffd499,lit)
 }
}

export function southFrieze(q){
 for(let s of [-1,1])gallery(q.sub(0,90.041),s);
 const d=q.sub(0,92.074);
 // The lettering is deep relief on enamel. Downlights illuminate the
 // faces, so it can still be read in daylight with the fittings off.
 d.box(0,13.874,-2.558,17.462,2.746,4.913,sand,lime);
 d.box(0,13.83,-.126,17.476,2.609,.498,brass,bronze);
 d.box(0,13.83,.129,17.312,2.435,.137,enamel,49);
 d.type(0,13.057,.234,'MERIDIAN',1.563,15.725,{space:29,depth:.106,metal:true,color:0xffedbd,g:d.shell});
 d.box(0,15.318,-2.528,18.06,.289,5.691,ivory,slate);
 d.box(0,15.536,-2.521,17.81,.152,5.491,brass,bronze);
 d.trim(0,12.612,.167,17.68,.066,.274,ivory,slate);
 for(let s of [-1,1]){
    d.box(s*8.666,13.924,-.464,.949,2.826,1.686,sand,lime);
    for(let k=-1;k<=1;k++)d.trim(s*8.666+k*.212,13.871,.467,.092,2.441,.191,brass,bronze)
 }
 for(let j=-2;j<=2;j++){
    const u=j*3.014;
    d.trim(u,15.483,.808,.092,.093,1.389,brass,bronze);
    d.trim(u,15.463,1.346,1.254,.187,.332,enamel,49);
    d.bulb(u,15.347,1.307,.983,.039,.146,lit,0xffdeaa,d.detail,.412);
    d.light(u,15.221,1.594,8.712,3.745,0xffdfaa,lit,true)
 }
}

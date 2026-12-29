// The other side of East Walk is a set of private entrances, not a
// second retail arcade. Walk north and the end walls follow the bend.
import {bronze,slate,lime,wood,cloth} from './mesh.js';
import {building,part,brass,ink} from './streetkit.js';
import {origin,copperHall} from './civic-base.js';
import {trough} from './belongings.js';
const {PI,min,round}=Math;
const stone=0xc6b699,basalt=0x4d4b47,cedar=0x865538,all=[0,24];

function houseDoor(b,no,c){
 // A second pair of leaves is visible through a glazed vestibule.
 b.box(0,1.897,.062,4.278,3.813,.104,basalt,slate);
 b.box(0,1.624,.148,3.66,3.26,.103,cedar,wood);
 for(let s of [-1,1]){
    const f=b.sub(s*1.959,1.056);
    f.box(0,1.916,0,.502,3.836,2.022,stone,lime);
    f.trim(0,1.67,1.042,.314,3.1,.069,c,49);
    f.trim(0,.226,1.094,.554,.452,.138,basalt,slate);
    f.trim(0,2.213,1.108,.272,.623,.198,ink,49);
    f.bulb(0,2.194,1.208,.201,.519,.064,all,0xffdd94,f.detail,.744);
    f.light(0,2.168,1.389,1.146,4.447,0xffce84);
    b.box(s*.487,1.457,.258,.881,2.821,.146,ink,49);
    b.pane(s*.487,.541,.355,.819,2.058,0x7c9ba8);
    b.box(s*1.369,1.493,.249,.694,2.977,.132,0xc1aa89,lime);
    b.box(s*1.182,1.766,1.835,.109,3.512,.112,c,49);
    b.pane(s*1.471,.354,1.841,.534,2.804);
    b.trim(.143*s,1.353,.431,.048,.537,.086,brass,bronze);
    b.pane(s*.589,.118,1.84,1.106,2.628);
    b.trim(.022*s,1.394,1.868,.046,2.713,.052,brass,bronze);
    b.trim(.136*s,1.161,1.954,.042,.703,.092,c,49);
    b.trim(s*.991,3.116,1.06,.097,.096,1.631,c,49);
    trough(b.sub(3.21*s,.619),1.584,c)
 }
 b.trim(0,3.052,1.023,3.52,.126,1.872,cedar,wood);
 b.box(0,3.876,1.319,4.712,.245,2.973,stone,lime);
 b.box(0,3.343,1.747,3.521,.849,.374,c,49);
 b.trim(0,3.749,2.797,4.776,.18,.116,brass,bronze);
 for(let x of [-1.043,1.043]){
    b.bulb(x,3.678,2.309,.274,.048,.286,all,0xffe1b3);
    b.light(x,3.513,2.442,1.912,4.069,0xffd294,all,true)
 }
 b.type(0,3.131,1.978,String(no),.422,1.059,{color:0xffe6bd,space:23,metal:true});
 b.trim(0,2.77,1.864,3.507,.078,.099,c,49);
 b.bulb(0,2.978,1.383,1.729,.079,.426,all,0xffd99e);
 b.light(0,2.598,1.225,1.921,3.707,0xffd385);
 b.box(0,.039,1.211,4.359,.079,2.346,stone,slate);
 b.trim(0,.091,2.077,1.914,.028,.519,0x444643,cloth);
 b.stop(0,1,4.401,2.093,'楼宇门禁 · '+no)
}

function sills(q,width,c,small=false){
 q.box(0,.212,.112,width,.427,.261,basalt,slate);
 q.box(0,.471,.154,width,.112,.367,stone,slate);
 q.trim(0,3.711,.066,width,.103,.173,c,49);
 q.trim(0,3.767,.148,width,.018,.047,brass,bronze);
 q.box(0,4.724,.158,width,.342,.393,stone,lime);
 q.box(0,4.958,.253,width,.125,.598,c,49);
 q.trim(0,4.582,.244,width,.047,.329,brass,bronze);
 // At the bevel the jambs are kept on the returns, not doubled.
 if(small)return;
 q.stop(0,.109,width,.312,'石窗槛');
 for(let x of [-.5,.5]){
    const r=q.sub(x*(width-.254),0);
    r.box(0,2.327,.142,.379,4.651,.397,stone,lime);
    r.box(0,2.319,.365,.155,4.466,.097,c,49);
    r.trim(0,2.391,.418,.064,4.252,.047,brass,bronze)
 }
}

export function eastReturn(p){
 const set=building(p,origin,'east-return','city',copperHall);
 for(const {x,z,a,w,d,style} of p.centres){
    const u=x-origin.x,v=z-origin.z;
    if(!(style>1&&u>82&&u<109&&v> -64&&v<51&&a>0))continue;
    const r=min(w,d)*.123,b=w-2*r;
    const q=part(set,u,v,a+PI).sub(0,d/2);
    const c=v<0?0x35484b:0x455347;
    sills(q,b,c);
    for(let side of [-1,1]){
       sills(q.sub((b+r)*.5*side,-r*.5,side*PI/4),r*Math.SQRT2+.049,c,true)
    }
    const door=b>16,count=round(b/4.561);
    for(let i=0;i<=count;i++){
       const k=(i/count-.5)*(b-.417);
       if(door&&Math.abs(k)<2.29)continue;
       if(i>0&&i<count){
          q.box(k,2.386,.086,.209,4.416,.264,c,49);
          q.trim(k,2.416,.238,.067,4.037,.092,brass,bronze)
       }
       q.trim(k,6.466,.137,.157,2.996,.329,c,49);
       if(door||i>0&&i<count)continue;
       q.trim(k,1.964,.437,.211,.437,.163,c,49);
       q.bulb(k,1.736,.447,.153,.028,.128,[17,6],0xffc58b);
       q.light(k,1.691,.618,1.214,3.526,0xffbc6e,[17,6],true)
    }
    if(door)houseDoor(q,v>0?24:16,c);
    else if(v> -20)trough(q.sub(.614,.562),1.732,c)
 }
 set.finish(223)
}

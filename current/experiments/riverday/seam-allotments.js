// Fruit trees from the walled nursery have taken root beyond the lane.
// The painted sticks in the beds keep the three old nursery names.
import {Draw,frame,rng,wood,plant,grass,cloth,linear} from './mesh.js';
import {seamY} from './seam-plan.js';
import {building,part,ink,oak,paper,neighbour} from './streetkit.js';
import {apple,bed,shed,fence} from './seam-gardens.js';
import {hedgerow} from './farm-fields.js';
import {northPlots,firstSeed} from './field-plan.js';
import {kitchenSoil,northPlot} from './field-margins.js';
import {leaf,crate,rinseCan,linen} from './tender.js';
import {bench} from './belongings.js';
import {strip,thread} from './boulevard.js';
import {road} from './layout.js';
const {PI,cos,sin}=Math;
const pine=0x2c5043,honey=0xc08a44,cedar=0x956346;
const species=[
 ['蓝星铃','BLUE STAR',0x6777d1],['珊瑚鸢','CORAL IRIS',0xdc6044],['日晷花','SUNDIAL',0xffbf36]
];
export function border(q,length,j,seed){
 const R=rng(seed),colour=species[j][2];
 const d=q.detail;
 // Soil and split boards under the existing plants. Keep the plant
 // generator's seed sequence intact, including the tallest sunflowers.
 q.trim(0,.054,0,length,.173,.625,0x64442f,62);
 for(let s of [-1,1]){
    q.trim(0,.057,s*.319,length+.028,.211,.036,cedar,wood);
    q.trim(s*length*.5,.051,0,.026,.203,.617,0x855437,wood);
    for(let i=-1;i<=1;i++){
       const x=i*(length*.5-.121);
       q.trim(x,.081,s*.338,.067,.261,.051,0x684533,wood);
       q.bit(x,.127,s*.364,.024,.023,.006,ink)
    }
 }
 const edge=rng(317*seed+155);
 for(let i=0;i<length*12;i++){
    const x=(edge()-.5)*(length-.043),z=.527*(edge()-.5);
    const a=edge()*6.28;
    leaf(q,x,.131,z,a,.081+.076*edge(),.045,.071+.073*edge(),i%2?0x7d973c:0x617c45,q.tiny)
 }
 for(let i=0;i<length*6.461;i++){
    const t=(R()-.5)*length,z=.62*(R()-.5),a=2*PI*R();
    const h=(j===2?.574:.417)+R()*.313,dx=.136*cos(a),dz=.143*sin(a);
    q.line([t,.091,z],[t+dx,h,z+dz],.009,0x57703e,plant,4,.005);
    for(let v=0;v<3;v++){
       const u=.271+v*.192;
       leaf(q,t+dx*u,h*u,z+dz*u,a+v*2.374,.173,.055,.108,0x678142,d)
    }
    const r=(j===2?.126:.084)*(.75+R()*.524);
    const c=linear(colour,.891+.418*R());
    for(let k=0;k<6;k++){
       const b=a+k*PI/3;
       leaf(q,t+dx,h,z+dz,b,r,.029,.031+sin(b)*r*.69,c,d)
    }
    q.post(t+dx,h,z+dz,.044,.027,j===2?0x623923:0xffc85b,cloth,6,.016,q.tiny)
 }
}
// Hazel poles stood in the earth of a raised bed. Each pair meets
// over the peas, tied to a single ridge pole, not a fence across a path.
function beans(q,seed){
 const R=rng(seed),L=2.04,H=1.95+.14*R();
 q.line([-L-.21,H,0],[L+.21,H,0],.026,cedar,wood,6,.021);
 for(let i=-3;i<=3;i++){
    const x=L*i/3;
    for(let s of [-1,1]){
       q.line([x,.268,s*.382],[x+.038,H+.13,-s*.045],.024,0xac8556,wood,6,.014);
       const h=R()*.793+.841;
       for(let j=0;j<13;j++){
          const a=j*2.4+.18*i,y=.321+h*j/13,z=.382*s*(H-y)/(H-.268);
          const b=q.detail;
          leaf(q,x+.044*sin(a),y,z+.034*cos(a),a,.112+.107*R(),.093,.063+.18*R(),R()<.57?0x5b8039:0x799941,b);
          if(j>4&&R()<.37)for(let k of [-1,1]){
             const f=x+.041*k;
             q.line([f,y,z],[f+.024*sin(y),y-.139-.111*R(),z+.026*s],.018,0x99a443,plant,5,.009,q.tiny)
          }
       }
    }
    q.line([x-.018,H+.035,.044],[x+.027,H-.061,-.035],.031,0xe8cf89,cloth,7)
 }
}
// Beside the path these are at the eye level of a child, their heads
// turned towards the short side of the field.
function suns(q,seed){
 const R=rng(seed);
 for(let i=-5;i<=5;i++){
    const a=i*2.391+R()*.36,x=.377*i,z=.174*sin(a);
    const v=.113*sin(a),h=1.072+.692*R();
    q.line([x,.135,z],[x+v,h,z],.018,pine,plant,6,.01);
    for(let j=0;j<6;j++){
       const t=.297+j*.104;
       leaf(q,x+v*t,h*t,z,a+j*2.377,.261,.122,.168-.021*j,0x608240,q.detail)
    }
    const b=q.sub(x+v,z,.789+.448*sin(a),h);
    const r=.062+.027*R();
    b.line([0,0,-.021],[0,.014,.049],r,0x744727,plant,12,r*.861);
    for(let j=0;j<14;j++){
       const w=j*PI/7,dx=cos(w),dy=sin(w);
       b.line([dx*.727*r,dy*.727*r,.013],[dx*1.97*r,dy*1.97*r,.013+.044*dy],.028,
              j%2?0xffc53b:0xe99f17,cloth,4,.006)
    }
 }
}
function hive(q,c){
 q.stop(0,0,.788,.703,'蜂箱');
 for(let x of [-1,1])for(let z of [-1,1])q.trim(x*.29,.143,z*.207,.083,.335,.08,cedar,wood);
 q.trim(0,.317,.031,.772,.071,.754,oak,wood);
 for(let j=0;j<3;j++){
    q.trim(0,.468+.224*j,0,.697,.208,.64,j===2?paper:c,wood);
    q.bit(0,.476+.224*j,.324,.176,.031,.022,ink,wood)
 }
 q.trim(0,1.058,0,.811,.123,.757,pine,49);
 q.trim(0,.391,.337,.44,.027,.074,ink,wood);
 q.trim(0,.367,.429,.591,.039,.202,honey,wood)
}
function common(q){
 const {p}=q;
 const mask=p.seam.lawn;
 mask.patch(q.F,38,64,.131,1.326);
 q.box(0,.002,0,2.797,.024,63.21,0xb09574,62);
 mask.patch(q.F,2.82,63.52);
 // Tapered strips of different grasses follow the central walk.
 for(let s of [-1,1]){
    q.box(s*1.391,-.003,0,.092,.049,60.68,0x8a7351,wood);
    for(let k=0;k<15;k++){
       const u=-23.317+k*3.241;
       if(k%5===1)continue;
       const f=q.sub(s*2.447,u,.073*sin(k));
       if(k===3||k===10||k===14)border(f.sub(0,0,PI/2),2.207,(k+s+3)%3,177+k*17+s);
       else for(let i=0;i<3;i++){
          const x=.104*sin(i*37+k);
          f.trim(x,-.026,(i-1)*.816,.715,.071,.643,0xb79b76,4,.053*sin(i*21+k))
       }
    }
 }
 for(let s of [-1,1]){
    const gate=q.sub(1.611*s,30.429);
    gate.stop(0,0,.193,.214,'园门');
    gate.post(0,0,0,2.775,.119,pine,wood,6);
    gate.trim(0,2.796,0,.312,.092,.33,oak,wood);
    gate.line([0,2.136,0],[s*-.631,2.562,0],.047,oak,wood,7);
    fence(q.sub(s*9.928,30.419),16.615,.942,0xab754c);
    fence(q.sub(s*9.629,-30.417),16.013,.817,pine);
    hedgerow(q.sub(s*17.665,9.16,PI/2),29.136,1.276,s+23);
    hedgerow(q.sub(s*17.665,-15.739,PI/2),16.133,.99,s+76);
    for(let k=-1;k<=1;k++){
       const t=q.sub(9.713*s,15.97*k,0,.021);
       kitchenSoil(t,3*s+k,k?0x8d684c:0x8d7758);
       mask.patch(t.F,13.54,13.67);
       for(let i=-2;i<=2;i++){
          const f=t.sub(3.007*s,i*2.073);
          bed(f,i+4+k+s,5.186);
          const l=t.sub(-3.211*s,i*2.073);
          if(i===2||k===0&&i===-2)border(l,4.389,(k+3)%3,(i+31)*317+k+s);
          else bed(l,i+5-k+s,4.553)
       }
       const ortho=t.sub(-3.211*s,2*2.073);
       if(k===-1)suns(ortho,921+s);
       beans(t.sub(-3.211*s,-2.073),343+k+s*3);
       beans(t.sub(3.007*s,2.073),731+k+s*3);
       const id=(k+3)%3;
       const a=t.sub(-s*6.498,4.312,-s*PI/2);
       a.stop(0,0,.154,.154,'花签');
       a.post(0,0,0,.957,.046,cedar,wood,6);
       a.trim(0,.848,0,.982,.241,.068,pine,wood);
       a.type(0,.799,.044,species[id][1],.094,.889,{color:linen,g:q.tiny,font:'narrow'});
       a.story(0,.462,'看看菜畦边的花签',(k,say)=>{
          k.seeds=(k.seeds||0)|(1<<id);
          say(species[id][0]+'。'+['第一次育苗的温室已经改成了花房。旧种袋上还印着南岸的邮戳。','等叶尖上的露水干了再浇。去年这几株挤在一只饼干铁盒里。','花心偏西的时候，孩子们从学校沿小路跑过来，赶在晚饭前分种子。'][id],5310)
       },1.35);
       rinseCan(t.sub(-6.229*s,-3.961,.487),s<0?pine:0xa76649)
    }
 }
 const sign=q.sub(0,30.431);
 sign.box(0,2.558,0,3.919,.605,.189,pine,wood);
 sign.type(0,2.426,.12,'SEED COMMON',.256,3.486,{color:0xffdfa2,metal:true,lit:true,hours:[17,20.5]});
 for(let j=0;j<3;j++){
    const f=q.sub(-6.324-j*3.533,-25.38,PI*.16);
    hive(f,[0xd7b052,0x8ba990,0xbb6549][j]);
    border(q.sub(-6.11-j*3.479,-27.561),3.316,j,182+j)
 }
 shed(q.sub(11.54,26.466,-PI/2));
 bench(q.sub(-6.879,27.223,PI),{length:2.56,c:cedar,sit:'在菜园里听风'});
 for(let i=0;i<3;i++)crate(q.sub(9.327+i*.532,25.446,.369),'',i===2?0xd79a44:0,.73);
 const mark=q.sub(7.521,26.651,-.846);
 mark.story(0,0,'看工具棚里的借用单',(k,say)=>say(k.seeds===7?'三种花签都认全了。最后一栏没有名字，只有一行铅笔字。“来年想种什么，自己添。”':'浇水壶，三把。铲子，两把。花种放在干燥处。想认全三种，可以沿着小路从南走到北。',5450),1.521);
 neighbour(q,-2.182,-2.142,-PI/2,'elder',{hours:[8,17.66],range:23,focus:.121,offset:1.567});
 neighbour(q,2.183,11.761,PI/2,'reader',{hours:[15.545,19.943],range:24,focus:.114,offset:3.781})
}
function orchard(q){
 const {p}=q;
 for(let i=-3;i<=3;i++){
    const t=q.sub(i*5.653,0);
    t.box(0,-.009,0,2.746,.019,46.7,0x798842,grass);
    for(let j=-4;j<=4;j++)apple(t.sub(.413*sin(i*3+j*4),j*5.123+.366*cos(i*7+j)),8137+i*391+j)
 }
 p.seam.lawn.patch(q.F,41.5,48,.506);
 p.seam.appleCount=63;
 const f=q.sub(3.115,22.457);
 crate(f,'',0xb3412c);
 f.story(.14,.582,'看看树下的苹果筐',(_,say)=>say('新摘的苹果挑一挑，带伤的先熬。花园路 8 号的孩子们说，再留两颗最红的画画。',5110),1.523)
}
export function gardens(p){
 const set=building(p,frame(-231.742,-1911.216),'seed-common','old',seamY);
 common(part(set));set.finish(1121);
 const trees=building(p,frame(-305.117,-1945.14,-.131),'sundial-orchard','old',seamY);
 orchard(part(trees));trees.finish(1060);
 const g=new Draw('First lands · allotment furrows');
 for(let [i,a]of northPlots.entries()){
    const [x,z,w,d,t]=a;
    northPlot(g,a,i+firstSeed);
    p.seam.lawn.patch(frame(x,z,t),w,d,.155,1.391)
 }
 for(let [x,z,n,u,v] of [[-341,-2002,10,-4.151,-4.345],[-338,-1896,7,1.77,6.321],[-206,-2063,9,-6.813,-.811],
        [-201,-1898,7,1.114,5.826],[-91,-1988,12,1.982,7.736],[-264,-1851,7,-7.262,-.814]]){
    for(let i=0;i<n;i++){
       const m=.874+.151*sin(i*71+z)+.123*cos(x*i);
       p.elm.add(x+i*u+.44*sin(i*31),z+i*v+1.11*cos(i*47),m,1,road,1.023,.672)
    }
 }
 // A low hedge along the nursery track, interrupted at the field entrances.
 for(let [x,z,n,a]of [[-258.442,-1862.416,35,.095],[-266.61,-1895.212,25,.321],
       [-275.866,-1930.652,18,.13],[-277.174,-1961.733,19,.067],[-275.098,-1992,26,-.211]]){
    const s=building(p,frame(x,z,a+PI/2),'field-hedge','old',seamY);
    hedgerow(part(s),n,.997,Math.abs(x*327)|0);s.finish(258)
 }
 const paths=[
    [[-247,-1833],[-238,-1859],[-231.74,-1880.79],[-231.74,-1941.56],[-239.873,-1947.512],[-270.47,-1947.561]],
    [[-165.321,-1858.148],[-197.827,-1856.342],[-231.83,-1866.714],[-255.74,-1867.245]],
    [[-248.416,-1917.712],[-266.5,-1917.621],[-295.011,-1915.327],[-306.905,-1921.457]],
    [[-206.62,-1839.895],[-215.931,-1861.82]]
 ];
 for(let pts of paths){
    const path=thread(pts);
    strip(g,path,-1.097,1.097,road+.052,0xb29a7b,62);
    p.seam.lawn.path(path.pts,2.061);
    p.seam.paths.push(path.pts)
 }
 p.seam.seedFrame=set.F;p.seam.appleFrame=trees.F;
 p.add(g,{cut:1920,role:'north-furrows',cast:false,layer:false})
}

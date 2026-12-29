// A gate, rather than a teleport, separates the houses from the lane.
// Each party fence is surveyed once, from the two normals to the bend.
import {frame,wood,timber,cloth,linear,bronze,plant,rng} from './mesh.js';
import {part,brass,ink,paper} from './streetkit.js';
import {mailbox,clothesline,roof} from './garden-house.js';
import {leaf,fruit,rosette,rinseCan,linen,frameGreen} from './tender.js';
import {pot} from './belongings.js';
import {hedgerow} from './farm-fields.js';
import {laundry} from './seam-neighbours.js';
import {parked} from './town-bike.js';
import {seamY} from './seam-plan.js';
const {sin,cos,PI,hypot,ceil,atan2}=Math;
const straw=0xd7b37a,board=0x9b6c45;
export function fence(q,len,h=.872,c=linen,solid=true){
 const n=ceil(len/2.13);
 for(let i=0;i<=n;i++){
    const x=len*(i/n-.5);
    q.trim(x,h*.507,0,.099,h*1.047,.102,c,wood);
    q.trim(x,h*1.019,0,.126,.046,.128,linear(c,.83),wood)
 }
 for(let y of [.251,.717])q.box(0,y*h,0,len,.093,.065,c,wood);
 if(solid)q.stop(0,0,len,.103,'木栅栏');
 const k=ceil(len/.173);
 for(let i=0;i<k;i++){
    const x=len*((i+.5)/k-.5),H=h*(.951+.046*sin(i*.28));
    q.trim(x,H*.524,.053,.103,H*.885,.029,i%3?c:linear(c,.911),wood)
 }
}
function lineBetween(root,a,b,method){
 const [x,z]=a,[u,v]=b,F=frame((x+u)/2,(z+v)/2,atan2(z-v,u-x));
 method(part({...root,F}),hypot(x-u,z-v))
}
export function plotEdge(set,lot,tone){
 const {side,index,border,front,d,F,seed,num}=lot;
 const [A,B]=border;
 const q=part(set,0,d/2+front);
 // One shared boundary on each side. Short pickets by the door, lower
 // post-and-wire dividers in the kitchen gardens and hedges at the back.
 for(let pair of index===0?[A,B]:[side===1?B:A]){
    lineBetween(set,...pair,(f,D)=>{
       const n=ceil(D/2.52);
       for(let j=0;j<=n;j++)f.trim(D*(j/n-.5),.428,0,.095,.897,.096,board,wood);
       for(let h of [.216,.702])f.trim(0,h,0,D,.069,.057,board,wood);
       f.stop(0,0,D,.115,'花园篱笆')
    })
 }
 lineBetween(set,A[1],B[1],(f,len)=>{
    f.box(0,.457,0,len,.875,.688,0x405d2e,plant);
    f.stop(0,0,len,.671,'花园树篱');
    const n=ceil(len/.81);
    for(let i=0;i<n;i++){
       const h=.937+.169*sin(i+seed);
       f.post(len*((i+.5)/n-.5),.051,0,h,.573,0x638038,plant,6,.394)
    }
 });
 for(const [k,s] of [[A,1],[B,-1]]){
    const end=q.F.at(s*.921,0);
    const a=k[0];
    lineBetween(set,s===-1?a:end,s===-1?end:a,(f,w)=>{
       if(seed%4===1||seed%4===2)hedgerow(f,w,.794+index*.024,seed);
       else fence(f,w,.821,seed%4?0xe2d8b8:0x855938)
    });
    q.trim(.934*s,.464,0,.143,.964,.149,frameGreen,wood);
    q.trim(.934*s,.954,0,.177,.088,.171,brass,bronze);
    q.stop(.934*s,0,.158,.159,'门柱');
    for(let j=0;j<4;j++)rosette(q,s*(1.243+j*.313),.008,.293,.313+.087*cos(j),j)
 }
 const panel=q.sub(-.928,0,1.68);
 fence(panel.sub(.812,0),1.623,.767,tone);
 panel.trim(1.614,.709,.092,.175,.072,.113,brass,bronze);
 mailbox(q.sub(1.204,.35),tone,num,num==='08');
 const pathLength=front+2.47;
 q.box(0,-.009,2.31-pathLength*.5,1.645,.032,pathLength,0xb2a28c,4);
 const n=ceil(pathLength/.762);
 for(let i=0;i<n;i++)q.trim(0,.009,2.31-(i+.5)*pathLength/n,1.609,.014,pathLength/n-.018,i%2?0xb8aa92:0xb4a789,4);
 if(seed%3!==2){
    const [x,z]=q.F.at(-5.07,-2.721);
    q.p.elm.add(x,z,.442+.038*(seed%4),seed%3===0?2:0,seamY,1.094,.779)
 }
 if(seed%5===2)parked(q.sub(3.586,-front+1.037,.37),tone,seed%2===1);
 if(seed%3===1)pot(q,1.32,.008,-.772,.268,0x924a31,true)
}

export function apple(q,seed,large=false){
 const R=rng(seed),m=large?.403:.329;
 q.p.elm.add(q.F.x,q.F.z,m,0,q.Y,1.048,large?.79:.812);
 // The smaller spurs reach beyond the wind-blown crown.
 for(let i=0;i<11;i++){
    const a=i*2.391,R0=(large?1.48:1.075)*(.822+R()*.37);
    const x=R0*sin(a),z=R0*cos(a),H=1.329+.111*i+.361*R();
    q.line([0,H-.673,0],[x,H+.063,z],.041,0x70513d,wood,6,.009);
    for(let s of [-1,1])leaf(q,x,H+.067,z,a+s*.779,.211,.069,.087,0x5e8133);
    fruit(q,x,H-.023,z,.061+.015*R(),i%4?0xc64c30:0xe5a54b,6,q.tiny,true)
 }
}
export function shed(q,c=0x668179){
 q.stop(0,0,3.041,2.057,'工具棚');
 q.box(0,1.069,0,3,2.161,2,c,timber);
 roof(q,3,2,2.151,.581,0x524d48,c,timber,.164,paper);
 q.trim(0,1,1.057,1.266,2.011,.109,0x876346,wood);
 for(let x of [-.593,0,.593])q.trim(x,1,1.127,.055,1.991,.046,straw,wood);
 for(let s of [-1,1]){
   q.detail.truss(q.pt(0,.163,1.132),q.pt(s*.588,1.863,1.132),.049,.082,straw,wood);
   q.trim(s*.845,1.46,1.069,.161,.321,.08,ink,49)
 }
 q.trim(.119,.987,1.193,.213,.073,.047,brass,bronze);
 const spade=q.sub(1.153,1.301);
 spade.line([0,.11,.183],[-.06,1.296,-.134],.027,straw,wood);
 spade.trim(0,.146,.161,.167,.292,.039,ink,49);
 spade.trim(-.065,1.326,-.134,.211,.049,.056,board,wood)
}
export function bed(q,kind=0,len=2.68){
 const c=[0x57722e,0x819449,0xa1a242,0x4f813d][kind%4];
 q.stop(0,0,len,.98,'菜畦');
 q.box(0,.139,0,len,.254,.974,board,wood);
 q.trim(0,.263,0,len-.083,.029,.891,0x593922,4);
 const n=ceil(len/.413);
 for(let s of [-1,1]){
    q.trim(0,.327,s*.207,len-.113,.109,.314,c,plant);
    for(let j=0;j<n;j++){
       const x=(j+.5)*len/n-len*.5,H=.316+.067*sin(j*3+kind);
       rosette(q,x,H,s*.199,.323+.075*cos(j),j*2.39,8);
       if(kind%3===1)fruit(q,x,H+.109,s*.19,.053,0xc13922,6)
    }
 }
 q.bit(-len*.5+.097,.422,.317,.037,.411,.036,straw,wood);
 q.bit(-len*.5+.097,.573,.346,.166,.109,.023,paper,wood)
}
export function backyard(q,lot){
 const {seed,num}=lot;
 // Back wall at 0. These coordinates are viewed looking out of the door.
 const b=q.sub(0,-lot.d*.5,PI),flip=seed%3===1&&num!=='08'?-1:1;
 shed(b.sub(4.768*flip,13.341,PI),seed%2===0?0x9d6844:0x5c7569);
 apple(b.sub(-4.333*flip,9.448),seed,num==='08');
 for(let i=0;i<3;i++)bed(b.sub(-4.494*flip,2.411+i*1.759),i+seed,3.936);
 const clothes=b.sub(3.808*flip,6.108);
 clothesline(clothes,5.263,seed%2===0?0xc88951:0x557688,num==='08');
 if(num==='08')laundry(clothes)
 rinseCan(b.sub(-2.297*flip,2.026,.32));
 for(let j=0;j<19;j++)b.trim(.858*flip+.331*sin(j*.273),-.002,1.19+.756*j,.736,.038,.553,
    j%3?0xb3a28c:0x9d917d,4,.024*j);
 if(num==='08'){
    const f=b.sub(-.497,10.062,-.097);
    f.stop(0,0,3.16,1.723,'木秋千');
    f.line([-1.614,2.489,0],[1.614,2.489,0],.093,board,wood,8);
    for(let t of [-1,1]){
       for(let r of [-1,1])f.line([t*1.51,0,r*.781],[t*1.31,2.553,0],.071,board,wood,8);
       f.line([t*.412,2.511,0],[t*.412,.49,.023],.017,linen,cloth,6)
    }
    f.trim(0,.471,0,.954,.074,.329,0x975335,wood);
    f.story(0,-1.167,'看看秋千底下的刻痕',(_,say)=>say('有人用小刀在木板下面刻了几颗星星。最高的那一颗旁边是一个歪歪扭扭的 8。',4910),1.533)
 }
}

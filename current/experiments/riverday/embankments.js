// One old landing per bay between the bridge and Margot. A much wider,
// later public terrace at Dune. Both can be reached without taking a boat.
import {road} from './layout.js';
import {bankGates,riverDeck,quayStairs} from './bank-plan.js';
import {wood,bronze,slate,brick,cloth,rng} from './mesh.js';
import {paving} from './paved-streets.js';
import {part,building,brass,ink,paper} from './streetkit.js';
import {bench,trough} from './belongings.js';
import {session} from './parade.js';
import {visitor} from './visiting.js';
const {sin,cos,ceil,hypot,PI}=Math;
const coping=0xb7a488,copper=0x699183,rust=0x914d2c,timber=0x99613d;
const lacquer=0x24434a,iron=0x3f4341,stone=0x918475,linen=0xf7deb6;

// A thrown line, tightly bound in four places. A second much smaller
// hoop, on a swivel, is set below the old capstones for mooring a dinghy.
function hoop(q,u,h,z,r,b,lifebuoy=true,lean=0){
 const n=lifebuoy?32:16,g=lifebuoy?q.detail:q.tiny;
 const at=(a,extra=0)=>{
    const d=(r+extra)*sin(a);
    return [u+(r+extra)*cos(a),h+d*cos(lean),z+d*sin(lean)]
 };
 for(let i=0;i<n;i++){
    const a=i*2*PI/n,t=a+2*PI/n;
    const c=lifebuoy?i%8<2?linen:0xdf5422:iron;
    q.line(at(a),at(t),b,c,lifebuoy?cloth:49,7,b,g);
    if(lifebuoy){
       const f=i=>.069+.042*sin((i%8+.0)*PI/8);
       q.line(at(a,f(i)),at(t,f(i+1)),.009,linen,cloth,5,.009,q.tiny);
       if(i%8===0)q.line(at(a,.06),at(a,.096),.023,ink,49)
    }
 }
}
function rescue(q,x,h,z,a=0){
 const b=q.sub(x,z,a,h);
 b.post(0,0,0,1.301,.038,lacquer);
 b.trim(0,.94,0,.488,.059,.091,ink);
 b.trim(0,.856,.048,.1,.139,.069,brass,bronze);
 b.trim(0,1.276,0,.417,.146,.061,lacquer);
 b.type(0,1.284,.04,'LINN',.081,.344,{color:paper});
 hoop(b,0,.793,.138,.289,.062);
 b.stop(0,.115,.791,.249,'救生圈')
}

function cleat(q,x,y,z,cap=copper){
 q.post(x,y,z,.055,.203,iron,49,10);
 q.post(x,y+.047,z,.255,.137,ink,49,10,.108);
 q.post(x,y+.297,z,.087,.177,cap,49,10);
 q.post(x,y+.38,z,.014,.141,ink,49,10);
 for(let i=0;i<4;i++)q.post(x+.116*cos(i*PI*.5),y+.384,z+.116*sin(i*PI*.5),.019,.017,brass,bronze,6,.017,q.tiny)
}
// A continuous handrail whose endpoints are on the sloping stair plane.
function hand(q,A,B,open=false){
 const [x,h,z]=A,[u,H,v]=B,n=ceil(hypot(u-x,v-z)/(open?1.603:1.329));
 for(let i=0;i<=n;i++){
    const a=i/n,b=1-a;
    q.post(x*b+u*a,h*b+H*a-.123,z*b+v*a,1.165,i===0||i===n?.043:.029,lacquer,49,7);
    q.post(x*b+u*a,h*b+H*a+.997,z*b+v*a,.039,.046,brass,bronze,8);
    if(!i||open)continue;
    for(let j=1;j<8;j++){
       const s=(i-j/8)/n,t=1-s;
       q.post(x*t+u*s,h*t+H*s+.199,z*t+v*s,.808,.011,ink,49,5)
    }
 }
 for(const i of open?[.357,.71,1.034]:[.208,1.034]){
    const cap=i>1,r=cap?.039:open?.015:.023;
    q.line([x,h+i,z],[u,H+i,v],r,cap?timber:ink,cap?wood:49,cap?8:5,r,cap?q.shell:q.detail)
 }
}

function old(q,k){
 const {lo,hi,index}=k,{wide:W,run,count:N,water:h}=quayStairs;
 const G=hi+run,E=G+2.566,d=run/N,r=(road-h)/N;
 const R=rng(3138+index*27),B=q.box;
 const wall=(l,t,y,c,m=brick)=>{
    B((l+t)*.5,(y-.491)*.5,-W*.5,t-l,y+.491,W,c,m)
 };
 wall(lo,hi,road-.192,0x7f695e);
 B((lo+hi)*.5,road-.083,-W*.5+.126,hi-lo+.044,.18,W+.252,coping,paving.granite);
 for(let i=0;i<N;i++){
    const x=hi+i*d,y=road-r*(i+.5);
    wall(x,x+d,y-.096,0x79695b,slate);
    B(x+d*.5,y-.053,-W*.5,d-.003,.106,W+.049,i%4===0?coping:0xa7967d,71);
    q.trim(x+d-.01,y-.064,-W*.5,.027,.062,W-.043,i<13?stone:0x616944);
 }
 wall(G,E,h-.131,0x5c5c46);
 B((G+E)*.5,h-.079,-W*.5,E-G,.158,W+.031,stone,71);
 // Two worn pitch-pine fenders protect the outer corner of each bay.
 const out=q.sub(lo,0);
 for(let i=0;i<8;i++){
    const t=i%2;
    B(lo+.114,.192+i*.382,-W+.146,t?.357:.273,.368,t?.257:.398,i<2?0x635949:0x928069,slate)
 }
 for(let z of [-.686,-W+.782]){
    const top=2.375+.138*R();
    B(lo-.064,top*.5-.049,z,.156,top+.098,.224,0x574432,wood);
    for(let j of [.347,1.462,top-.113]){
       q.trim(lo-.086,j,z,.191,.119,.247,ink,49);
       q.bit(lo-.192,j,z,.039,.042,.041,brass,bronze)
    }
    q.trim(lo-.071,top,z,.188,.058,.249,0x987753,bronze)
 }
 out.trim(-.041,1.928,-1.587,.104,.532,.639,ink,49);
 const number=out.sub(-.106,-1.587,-PI/2);
 number.type(0,1.947,0,'0'+(index+1),.267,.452,{color:paper});
 for(let u=lo;u<E-.013;){
    const m=Math.min(E-u,.076+R()*.381),v=.109+R()*.141;
    q.trim(u+.5*m,.5*v-.053,-W-.006,m+.004,v+.133,.017,R()>.42?0x51563b:0x42493d,71);
    u+=m
 }
 const rail=(a,b)=>hand(q,a,b);
 rail([lo,road,.128],[lo,road,-W+.057]);
 rail([lo,road,-W+.057],[hi,road,-W+.057]);
 rail([hi,road,-W+.057],[G,h,-W+.057]);
 rail([hi,road,-.329],[G,h,-.329]);
 rail([G,h,-W+.057],[E,h,-W+.057]);
 rail([E,h,-W+.057],[E,h,-.245]);
 rail([hi,road,.104],[hi,road,-.329]);
 rescue(q,lo-.544,road,.243);
 cleat(q,G+.287,h,-W+.345);q.stop(G+.287,-W+.345,.399,.399,'旧系船桩');
 cleat(q,E-.267,h,-.461,iron);q.stop(E-.267,-.461,.405,.41,'系船桩');
 // An enamel number between the two swivel rings identifies each landing.
 const J=q.sub(G+1.068,-.106,PI,h);
 for(let s of [-.553,.553]){
    J.trim(s,.763,.039,.175,.187,.121,iron);
    J.line([s,.884,.036],[s,.796,.246],.037,brass);
    hoop(J,s,.683,.165,.129,.023,false,-.328)
 }
 J.trim(0,.781,.044,.688,.241,.107,0x654830,bronze);
 J.type(0,.77,.104,'L '+(index+1),.133,.512,{metal:true});
 J.story(0,.731,'看看系船环之间的字',(_,say)=>say([
    '第一道水阶。那年船夫们合钱在这里安了两只铁环。现在旧港桥上的栏杆，也出自同一家作坊。',
    '第二道水阶。墙上刻着一个浅浅的记号。有人把靠岸时的水位抄在旅店寄存簿上，后来每年都有人接着记。',
    '第三道水阶。朝南看，三段石阶都在水里留着影子。以前旅店每天第一篮面包，就是从这里提上去的。'
 ][index],5770),1.84).zone='oldsteps'
}

// A tide staff, set between the sloping ramps where the old revetment
// used to be. Marks on the brass show how high the water once came.
function gauge(q){
 q.box(0,1.213,0,2.667,2.426,.122,0x325b60,49);
 for(let s of [-1,1])q.trim(1.31*s,1.169,.069,.067,2.302,.058,brass,bronze);
 q.trim(-.867,1.039,.071,.279,2.078,.099,paper);
 for(let i=0;i<21;i++){
    const a=i%5===0,b=i%10===0;
    q.bit(-.937+(a?.042:0),.037+i*.1,.125,a?.179:.088,a?.033:.013,.021,b?rust:lacquer);
    if(a)q.type(-.549,i*.098+.065,.139,(i/10).toFixed(1),.098,.254,{g:q.tiny})
 }
 q.type(.416,1.657,.071,'DUNE',.312,1.24,{metal:true});
 q.type(.369,1.323,.071,'HIGH WATER',.096,1.247);
 let prev;
 for(let i=0;i<=30;i++){
    const pt=[-.285+.044*i,1.061+.061*sin(i*.425),.088];
    if(prev)q.line(prev,pt,.013,brass,bronze);
    prev=pt
 }
 q.trim(.33,.487,.082,1.46,.365,.063,0x4c6156,bronze);
 q.type(.364,.493,.12,'LINN RIVER',.117,1.241);
 q.story(0,.263,'读读水尺上的铜线',(_,say)=>say('水尺从脚下这一级算起。铜线是渡口改建以前，旅店寄存簿上记下的最高水位。',5900),2.13).zone='lowbank'
}
function plaza(q,k){
 const {half:w,upper:d,steps:n,pitch:r,at:a,width,edge:e,water:h}=riverDeck;
 const end=d+n*r,W=width*.5,inside=a-W,outside=a+W,S=road;
 const B=q.box,D=q.trim,limestone=0xc7bda9,marble=0xb9b19f,ceramic=0x3b686c;
 const barrier=(x,y,z,u,H,v)=>hand(q,[x,y,-z],[u,H,-v],true);
 const lo=q.sub(0,0,0,h),hi=q.sub(0,0,0,S);
 B(0,S-.259,-d*.5+.136,2*w,.54,d+.284,marble,paving.slabs);
 B(0,S-.305,-d*.5,2*w-.04,.22,d+.08,lacquer);
 B(0,1.025,-end*.5+.114,inside*2-.006,3.68,end,0x958e82,slate);
 B(0,2.217,-(end+d)*.5,inside*2-.039,1.758,end-d,0x918c80,slate);
 B(0,S-.103,-(end+d)*.5,inside*2+.044,.207,end-d+.074,marble,paving.slabs);
 // The upper lookout projects over the tide staff on the lower promenade.
 for(let side of [-1,1]){
    barrier(side*w,S,.029,side*w,S,d);
    barrier(side*w,S,d,side*outside,S,d);
    barrier(side*w,h,end,side*w,h,e);
    barrier(side*w,h,end,side*outside,h,end);
    barrier(side*w,h,e,side*2.14,h,e);
    barrier(k.hi*side,S,.025,side*w,S,.025);
    barrier(side*inside,S,d,side*inside,S,end);
    // Closed cheek on both sides of the stair volume.
    B(side*a,.29,-(d+end)*.5,width,.499,end-d,stone,slate);
    const H=(S-h)/n;
    for(let i=0;i<n;i++){
       const y=S-H*(i+.5),z=-d-r*(i+.5);
       B(side*a,(y+.029)*.5,z,width,y-.029,r+.001,0x928979,slate);
       B(side*a,y-.051,z,width+.037,.102,r-.008,i%4===0?limestone:marble,paving.granite);
       if(i%4===0)q.bulb(side*a,y-.048,z-r*.5,width-.244,.019,.012,[17.75,23.42],0xffca82,q.detail,1.236)
    }
    for(let t of [-1,1])barrier(side*(a+W*t),S,d,side*(a+W*t),h,end);
    for(let x of [2.371,8.951]){
       const u=x*side;
       q.post(u,-1,-2.888,4.013,.405,lacquer,49,10,.309,q.shell);
       q.post(u,-1,-12.76,1.521,.293,iron,49,10,.292,q.shell)
    }
    bench(hi.sub(side*2.779,-7.412,PI),{length:2.06,sit:'坐到高处看过往的船'});
    const low=lo.sub(side*3.193,-9.974,PI);
    bench(low,{length:1.864,c:timber,sit:'在临水的长椅上歇脚',occupied:side===1});
    trough(hi.sub(side*3.371,-end+.337),2.659,lacquer);
    if(side===1){
       // A place for a travelling cup; the free half of the bench still works.
       const guest=low.sub(-.426,.047,-.072);
       session(q.p,visitor(q.p,3),guest.F,{y:h+.006,cut:43,offset:2.55,
          present:t=>t.m>616&&t.m<1193&&t.rain<.045,light:.184});
       const shelf=guest.sub(0,.636);
       shelf.trim(0,.739,0,.68,.043,.324,timber,wood);
       shelf.post(0,.015,0,.71,.038,lacquer);
       shelf.stop(0,0,.684,.324,'茶架')
    }
    D(side*3.322,1.796,-end-.035,3.727,2.267,.121,ceramic,49);
    for(let i=0;i<14;i++)D(side*(1.493+i*.279),1.765,-end-.117,.066,2.26,.086,i%3===0?0x70948c:copper,bronze);
    // Each small lamp is fastened between two vertical patinated ribs.
    for(let i=-1;i<=1;i++){
       const x=side*(3.306+i*1.114),z=-end-.242,lit=[17.75,23.42];
       D(x,2.769,z+.034,.814,.116,.177,lacquer,49);
       D(x,2.813,z-.024,.864,.034,.248,copper,bronze);
       q.bulb(x,2.721,z-.058,.639,.047,.076,lit,0xffda97,q.detail,.965);
       for(let s of [-1,1]){
          D(x+s*.339,2.729,z-.049,.039,.126,.106,brass,bronze);
          D(x+s*.403,2.691,z+.001,.037,.192,.16,lacquer,49)
       }
       q.light(x,2.63,z-.112,1.837,1.97,0xffc678,lit,true)
    }
    cleat(q,side*2.112,h,-e+.268);q.stop(side*2.112,-e+.268,.399,.399,'系船桩');
    for(let i=0;i<4;i++)D(side*(2.057+i*.214),S-.216,-end-.176,.113,.288,.177,copper,bronze)
 }
 barrier(-inside,S,end,inside,S,end);
 barrier(-2.14,h,e,2.14,h,e);
 B(0,h-.234,-(e+end)*.5,2*w,.306,e-end,0x827b6e,slate);
 const count=33,step=(e-end)/count;
 for(let i=0;i<count;i++){
    const z=-end-step*(i+.5);
    B(0,h-.04,z,2*w,.08,step-.006,i%4===2?0xa1724b:0x956546,wood);
 }
 B(0,h-.09,-e-.019,2*w+.16,.142,.199,iron,49);
 D(0,h-.231,-e-.053,2*w+.103,.054,.171,copper,bronze);
 D(0,S-.184,-end-.211,2*inside+.21,.341,.489,lacquer);
 D(0,S-.012,-end-.24,2*inside+.228,.058,.492,brass,bronze);
 for(let x=-10;x<=10;x+=2){
    const u=x*.947;
    for(let z of [-end-.408,-e+.415])D(u,h+.003,z,.068,.009,.069,brass,bronze)
 }
 rescue(q,9.864,S,-3.58,PI*.5);
 rescue(q,-9.911,h,-9.662,PI);
 gauge(q.sub(0,-end-.1,PI,h));
}
export function embankments(p){
 // One merged set for the three small landings. Reuse the shoreline
 // frames without rolling a new material batch for every repetition.
 const land=building(p,bankGates[0].F,'LINN steps','old',0);
 for(const k of bankGates){
    if(k.top){
       const t=building(p,k.F,'Dune landing','city',0);
       plaza(part(t),k);t.finish(651)
    }else old(part({...land,F:k.F}),k)
 }
 land.finish(498)
}

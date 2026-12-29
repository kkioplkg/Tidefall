// Buckets at Orris, the pie board and a last bunch to take home.
import {Draw,plant,bronze,wood,cloth,slate,porcelain,frame} from './mesh.js';
import {part,within,ink,oak,brass,paper} from './streetkit.js';
import {fitting} from './belongings.js';
import {leaf} from './tender.js';
import {carry} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {ellipsoid} from '../highline/detail.js';
import {home as H} from './layout.js';
import {putAway} from './life-clock.js';

const {PI,sin,cos,sqrt}=Math;
const colours=[0xffbf68,0xc84639,0xffe4b5,0xdd7b59,0xf69885,0xede2bb];
function stems(q,x,y,z,n,r,stem,seed,bright=false){
 for(let i=0;i<n;i++){
    const a=i*2.397+seed,m=(.19+.81*sqrt(i/n))*r;
    const h=y+stem*(1-.254*(i/n)+.064*sin(5*i+seed));
    const X=x+cos(a)*m,Z=z+sin(a)*m;
    q.line([x,y,z],[X,h,Z],.006,0x47663a,plant,4);
    leaf(q,.439*X+x*.561,y+(h-y)*.439,.439*Z+z*.561,a,.097+.084*cos(.7*i)**2,.031,.161+.07*sin(i),i%2?0x435f38:0x628544);
    if(i%3===0)leaf(q,X,h-.084,Z,a+1,.143,.038,.073,0x728939);
    const c=bright?colours[(i+seed)%3]:colours[(seed+Math.floor(i/9))%6];
    const R=.033+.017*sin(1.873*i)**2;
    for(let j=0;j<5;j++){
       const w=a+j*2*PI/5;
       ellipsoid(q.tiny,...q.pt(X+.535*R*cos(w),h+.006*sin(w),Z+.536*R*sin(w)),.611*R,.451*R,c,15,5,3)
    }
    ellipsoid(q.tiny,...q.pt(X,h+.037*R+.011,Z),.368*R,.414*R,i%2?0xe69d42:0x86472e,plant,6,3)
 }
}
function bunch(q){
 const warm=0xc4975f;
 for(let i=0;i<9;i++)q.line([.008*(i-4),-.153+.041*sin(i),.018*sin(3.8*i)],[0,.019,0],.006,0x57734b,plant,5);
 q.post(0,-.076,0,.103,.051,warm,cloth,10,.046);
 q.post(0,.027,0,.193,.046,0xd7aa72,cloth,10,.137);
 for(let i=0;i<5;i++){
    const at=(a,h,r)=>[r*cos(a),h,r*sin(a)],A=i*2*PI/5,B=A+2*PI/5;
    q.detail.polygon([at(A,.132,.09),at(A+.55,.27,.185),at(B,.19,.124)],i%2?paper:0xe9ba82,cloth)
 }
 q.post(0,-.009,0,.032,.052,0x146752,cloth,10);
 for(let s of [-1,1])q.line([0,.003,.049],[.041*s,-.113,.064],.009,0x287469,cloth,4);
 stems(q,0,.048,0,15,.149,.292,2,true)
}
export function bouquet(p,root){
 const wrapped=carry(p,root,'A dozen stems and three',bunch);
 const L=reachArm(root,root,1,root.name),R=reachArm(root,root,-1,root.name);
 const head=root.getObjectByName(root.name+'_Head');
 return (t,c,o)=>{
    const u=.046+.037*sin(t*.779),v=.379+.056*cos(1.311*t),h=1.073+.021*sin(t);
    wrapped.position.set(u,h,v);wrapped.rotation.x=.419+.111*sin(t*.639);wrapped.rotation.z=-.156+.061*cos(t*.919);
    head.rotation.x=.196+.131*sin(t*.779);
    R(u-.046,h+.014,v,-1.194);L(u+.064,h-.03,v-.011,-1.121)
 }
}
export function petalBucket(q,x,k){
 const bucket=q.sub(x,0);
 const body=k===1?0x58686b:0x71817d;
 bucket.post(0,.044,0,.317,.131,body,49,12,.201);
 for(let [h,r]of [[.059,.142],[.275,.191],[.351,.206]])bucket.post(0,h,0,.02,r,k===1?brass:0x9faaa1,49,12);
 bucket.post(0,.365,0,.008,.185,0x284842,slate,12);
 for(let j=0;j<12;j++){
    const point=i=>[cos(PI*i/12)*.198,.321-.116*sin(PI*i/12),.179*sin(PI*i/12)];
    bucket.line(point(j),point(j+1),.006,brass,bronze,5)
 }
 stems(bucket,0,.326,0,19,.237,.431+.138*(k%2),k*2+(k===1?1:0))
}
// Place the stand just inside the door before a storm. Its collision
// lives at the outdoor point only while the sign is standing there.
export function putInside(q,saved,x,z,make,name,visible){
 const {p,F}=q,src=new Draw(name);
 const kit=part({F,Y:q.Y,K:q.K,p,tag:name,shell:src,detail:src,tiny:src,glass:src});
 const count=p.props.length;
 make(kit);
 const blocks=p.props.slice(count);
 const obj=p.add(src,{role:'street-display',cut:63,layer:false});
 for(const b of blocks)b.away=false;
 let inside=false;
 const [a,b]=saved.F.at(x,z);
 p.ticks.push(c=>{
    let hidden=!visible(c);
    // A resident can be in yesterday's empty spot at opening time.
    if(inside&&!hidden){
       const {x,y,z}=p.camera.position;
       if(y-q.Y<2.3&&blocks.some(t=>Math.hypot(x-t.x,z-t.z)<.35+Math.hypot(t.w,t.d)*.5))hidden=true
    }
    if(inside===hidden)return;
    inside=hidden;
    obj.position.set(inside?a-F.x:0,inside?.043:0,inside?b-F.z:0);
    for(const t of blocks)t.away=inside
 });
 return {obj,blocks,get inside(){return inside}}
}
// An after-hours pickup window, above the stone sill. The little hook
// and number stay behind when the resident takes the paper wrapping.
function atMorrow(q){
 const f=q.sub(13.738,.424),p=q.p;
 f.trim(0,.761,.027,.698,.073,.388,oak,wood);
 f.stop(0,.025,.696,.394,'晚间取花窗');
 f.trim(0,.738,.227,.716,.034,.021,brass,bronze);
 for(let s of [-1,1])f.line([.249*s,.738,.163],[.249*s,.396,-.197],.024,0x253e3a,49);
 f.trim(0,.714,.235,.418,.134,.023,ink,49);
 f.type(0,.681,.249,'PICK  UP',.073,.36,{metal:true,color:paper});
 const gift=new Draw('For Willow 27'),h=part({p,F:f.F,K:q.K,Y:q.Y+.976,tag:'late flowers',shell:gift,detail:gift,tiny:gift,glass:gift});
 h.post(0,-.172,0,.194,.085,0x28524b,49,12,.106);
 h.post(0,.019,0,.022,.107,brass,bronze,12);
 bunch(h.sub(0,0,.231,.023));
 h.trim(0,-.064,.111,.127,.115,.009,paper,cloth);
 h.type(0,-.091,.12,'27',.062,.092,{color:ink,metal:true});
 const parcel=p.add(gift,{role:'after-hours',cut:36,layer:false});
 // The same bunch, unwrapped on the writing desk, whichever florist you met.
 const vase=new Draw('Flowers by the river window');
 const w=part({p,F:frame(H.x+4.878,H.z+.5),Y:H.y+.798,K:q.K,tag:'desk-flowers',shell:vase,detail:vase,tiny:vase,glass:vase});
 w.post(0,0,0,.041,.071,0x245e59,porcelain,16,.09);
 w.post(0,.041,0,.095,.09,0x4a9182,porcelain,16,.077);
 w.post(0,.136,0,.036,.077,0x7eb4a0,porcelain,16,.047);
 w.post(0,.172,0,.034,.047,0xe1d5b7,porcelain,16,.053);
 w.post(0,.204,0,.005,.054,brass,bronze,16);
 stems(w,0,.177,0,13,.161,.294,2,true);
 const homeGift=p.add(vase,{role:'orrishome',cut:44,layer:false});
 let ready=false;
 p.ticks.push(c=>{
    ready=within(c.m,[19,23])&&!p.kept?.flower;
    parcel.visible=parcel.visible&&ready;
    homeGift.visible=homeGift.visible&&!!p.kept?.flower
 });
 f.story(0,.121,()=>ready?'拿起写有 27 的花束':'读咖啡窗的小铜牌',(k,say)=>{
    if(!ready||k.flower){
       say(k.flower?'“水不用多，没过花梗两指就好。” 店主叮嘱你。':'“晚七点到十一点。给没赶上花店的人。”',5150);return
    }
    k.flower=true;k.viaMorrow=true;parcel.visible=ready=false;
    say('包装纸上是你家的门牌号。卡片上写着“柳岸的新邻居，欢迎回家。” 回 27 号看看窗台吧。',6200)
 },1.39);
 return parcel
}
export function displays(q,hours){
 const parcel=atMorrow(q);
 const stand=putInside(q.sub(12.945,1.192,.3),q,11.82,-1.099,f=>fitting(f,'stand','PIES'),'Morrow menu',c=>within(c.m,[7,22.5])&&!putAway(c));
 const rack=q.sub(6.906,.668);
 const buckets=putInside(rack,q,5.216,-1.118,b=>{
    b.box(0,.037,0,1.479,.066,.491,oak,wood);
    for(let s of [-1,1])b.trim(0,.092,.248*s,1.486,.099,.034,0x315452,wood);
    for(let i=-1;i<=1;i++)petalBucket(b,.48*i,i+1);
    b.stop(0,0,1.495,.53,'花店的三只水桶')
 },'Orris flower bar',c=>within(c.m,hours));
 const sign=q.sub(5.546,.318);
 sign.box(0,1.361,0,.368,.29,.033,ink,wood);
 sign.type(0,1.381,.018,'ORRIS',.053,.307,{color:paper,metal:true});
 sign.type(0,1.262,.018,'08   -   19',.054,.303,{color:brass,metal:true});
 const memory=q.story(6.986,.84,()=>buckets.inside?'读花店的收摊牌':'问问今天的花', (k,say)=>{
    if(buckets.inside){
       say('“晚上七点收桶。留给新邻居的花束，请在十一点前到隔壁咖啡窗领取。”',5300);return
    }
    k.orris=true;
    say('“晚香要剪短一点。花瓶矮，放在窗台上，正好不挡河。” 她指了指一把橙色的花。',6160)
 },1.713);
 return {stand,buckets,memory,parcel}
}

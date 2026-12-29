// A class of two on the level grass at the top of the slope.
import {frame,wood,cloth,bronze,porcelain} from './mesh.js';
import {carry} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {putAway} from './life-clock.js';
import {ease} from './weather.js';
import {ellipsoid} from '../highline/detail.js';

const {PI,sin,cos}=Math;
const paper=0xffebb7,chestnut=0x864927,brass=0xb18151,ink=0x263537,cream=0xfff2ce;
const yellow=0xe5ac3b,rust=0xb34f34,blue=0x29727a;
const active=c=>c.m>=513&&c.m<1207;
const top=.411,small=.324;

function awning({q,p,block}){
 const x=.741,z=-.588,r=1.884;
 const a=q.sub(x,z);
 a.post(0,.011,0,2.718,.027,chestnut,wood);
 a.post(0,.019,0,.419,.042,brass,bronze);
 a.post(0,2.655,0,.127,.043,brass,bronze,10,.019);
 a.post(0,1.905,0,.074,.044,brass,bronze);
 const sample=(k,u)=>[r*u*sin(k*PI/6),2.664-u*(.397+.123*u)-.034*(1-cos(2*PI*k))*u,r*u*cos(k*PI/6)];
 for(let j=0;j<12;j++){
    const tint=j%3?paper:0xcc6941;
    for(let i=0;i<4;i++){
       const n=j+i*.25;
       const A=(u,y=0)=>{const v=sample(n,u); v[1]+=y; return v};
       const B=(u,y=0)=>{const v=sample(n+.25,u);v[1]+=y;return v};
       function flap(points,c){a.detail.polygon(points.map(v=>a.pt(...v)),c,cloth)}
       flap([A(0),A(.516),B(.516)],tint);
       flap([A(.516),A(.942),B(.942),B(.516)],tint);
       flap([A(.942),A(.97),B(.97),B(.942)],j%3?0xdb8a56:cream);
       flap([A(.97),A(1),B(1),B(.97)],tint);
       flap([A(1),A(1,-.085),B(1,-.085),B(1)],tint);
       a.line(A(1,-.084),B(1,-.084),.0055,paper,cloth,4)
    }
    a.line([0,2.621,0],sample(j,.537),.011,brass,bronze,5);
    a.line(sample(j,.536),sample(j,1.013),.009,brass,bronze,5);
    a.line([0,1.952,0],sample(j,.536),.009,brass,bronze,5)
 }
 // A rechargeable painter's lamp, clipped under the canvas.
 a.post(0,1.836,0,.071,.09,blue,49,10,.062);
 a.bulb(0,1.809,0,.093,.056,.093,[17.25,20.083],0xffd388);
 a.light(0,1.73,0,3.493,3.947,0xffd9a0,[17.25,20.083],true);
 const cap={x:a.F.x,z:a.F.z,r:0,y:q.Y+2.078};
 (p.rainCaps??=[]).push(cap);
 p.ticks.push(c=>{cap.r=active(c)?r-.059:0});
 block(x,z,.104,'写生伞')
}

// The painted lake is made of small strokes. The last white bird can
// be added to the page without a separate texture or a pop-up window.
function lakeStudy({q,p,root}){
 const w=.642,h=.441,v=.668;
 for(const s of [-1,1]){
    const u=s*.317;
    q.line([u,.007,.592],[s*.128,1.439,.733],.022,chestnut,wood,6);
    q.post(u,0,.592,.029,.029,ink,49);
    q.line([u*.816,.44,.631],[0,.44,.996],.009,brass,bronze,6)
 }
 q.line([0,.005,1.144],[0,1.362,.717],.027,chestnut,wood,7);
 q.trim(0,.724,.672,.736,.032,.15,chestnut,wood);
 q.trim(0,.742,.63,.67,.012,.056,brass,bronze);
 q.trim(0,.969,.671,w,.442,.031,cream,cloth);
 q.trim(0,1.225,.68,.116,.063,.092,chestnut,wood);
 q.line([0,1.229,.628],[0,1.229,.592],.021,brass,bronze,9);
 q.line([-.161,1.419,.731],[.161,1.419,.731],.02,chestnut,wood);
 q.line([0,1.223,.696],[0,1.414,.729],.019,chestnut,wood);
 for(const s of [-1,1])q.line([s*.134,1.421,.759],[s*.134,1.421,.697],.013,brass,bronze,8);
 q.trim(0,1.283,.623,.291,.018,.087,blue,49);
 q.bulb(0,1.269,.589,.256,.009,.031,[8.55,20.083],0xffefce,q.tiny,.436);
 q.light(0,1.233,.557,.59,.774,0xffeaca,[8.55,20.083],true);
 const a=q.sub(0,0,0,.962);
 const stripe=(x,y,width,l,c,k=0)=>a.bit(x,y,v-.015-k*.0013,width,l,.003,c,cloth);
 stripe(0,.011,w-.04,h-.036,0x89cfe5);
 stripe(0,.119,.602,.175,0x5893bb,1);
 stripe(0,-.114,.605,.145,0x3c8399,1);
 for(let j=0;j<7;j++){
    const x=-.269+.018*j;
    stripe(x,.099+.019*sin(j*1.375),.071,.033,0xffe7c4,2);
    stripe(-x-.061,.111+.013*sin(j*1.917),.061,.022,0xfbead2,2)
 }
 for(let i=0;i<17;i++){
    const y=.021+sin(.844*i)*.005;
    stripe(-.283+i*.0352,y-.053,.042,.021,i%3?0x5d8161:0x375964,2)
 }
 for(let j=0;j<7;j++){
    const x=.032+.021*j,d=j===2?.137:j%2?.054:.079;
    stripe(x,d/2-.026,.019,d,0x3e5b73,3);
    stripe(x-.008,d/2-.026,.004,d,0xfcd290,4)
 }
 for(let j=1;j<8;j++){
    const n=.286-j*.021;
    stripe(-n,-.053-.016*j,.034*j,.022,0x7ba66a,4);
    stripe(-n,-.043-.016*j,.039*j,.005,0xe1c97c,5)
 }
 for(let i=0;i<17;i++){
    const x=.097+.084*sin(i*2.193),y=-.055-.007*i;
    stripe(x,y,.018+.024*cos(i*.33)**2,.003,i%3?0xbad8ca:0xe9af56,4)
 }
 function bird(g,x,y,s=1){
    const pt=(u,h)=>[x+s*u,y+s*h,.642];
    g.line(pt(-.024,0),pt(.022,.003),.0085,cream,cloth,6,.004);
    g.line(pt(-.015,0),pt(-.019,.018),.0036,cream,cloth);
    g.line(pt(-.019,.018),pt(-.026,.023),.0055,cream,cloth);
    g.line(pt(-.026,.023),pt(-.032,.02),.002,rust,cloth);
    g.line(pt(-.021,-.009),pt(.03,-.008),.0023,0xb9caca,cloth)
 }
 bird(a,-.075,-.078);
 bird(a,-.007,-.121,.832);
 const mark=carry(p,root,'The youngest one',b=>bird(b,.066,-.088,.628));
 mark.position.set(...a.pt(0,0,0));mark.rotation.y=a.F.a;
 mark.visible=false;
 return mark
}

function paint(p,root,seated){
 const sit=seated(root,top);
 const R=reachArm(root,root,-1,root.name),L=reachArm(root,root,1,root.name);
 const palette=carry(p,root,'Shell palette',b=>{
    b.post(0,-.012,0,.011,.116,0xbe8a59,wood,17);
    b.post(0,-.002,0,.003,.108,0xf1dcae,cloth,15);
    for(const [j,c]of [cream,blue,yellow,rust,0x506440,0x49516e].entries()){
       const u=(j-1.1)*1.027;
       ellipsoid(b.detail,.077*sin(u),.003,.076*cos(u),.019,.008,c,cloth,7,4)
    }
 });
 const brush=carry(p,root,'Sable brush',b=>{
    b.line([-.084,-.032,-.219],[-.022,-.008,-.066],.005,chestnut,wood,7);
    b.line([-.023,-.008,-.066],[-.01,-.003,-.032],.007,brass,bronze,7);
    b.line([-.01,-.003,-.032],[0,0,0],.007,blue,cloth,6,.002)
 });
 return (t,c)=>{
    const gaze=ease(.54,.91,cos(t*.537));
    const head=sit(t,.161-.093*gaze);
    head.rotation.x=.129-.243*gaze;head.rotation.y=.051+.353*gaze;
    const x=-.114+.063*sin(1.27*t)+.017*sin(9.25*t),h=.967+.052*cos(.984*t)+.009*sin(4.381*t),v=.648-.146*gaze;
    brush.position.set(x,h,v);
    palette.position.set(.228,.761,.391);
    R(x-.051,h-.02,v-.121,-1.411);L(.222,.717,.349,-1.289)
 }
}
function learner(p,root,seated){
 const sit=seated(root,small);
 const R=reachArm(root,root,-1,root.name),L=reachArm(root,root,1,root.name);
 const pad=carry(p,root,'Sketch pad',q=>{
    q.trim(0,-.008,0,.327,.026,.204,blue,cloth);
    q.trim(0,.008,0,.312,.012,.187,paper,cloth);
    for(let j=0;j<7;j++)q.trim(-.153,.016,.023*j-.072,.023,.009,.009,brass,bronze);
    for(let i=0;i<15;i++)q.trim(.071*sin(i*4.211),.015,.007*i-.035,.065,.002,.009,i%3?blue:0xce7755,cloth)
 });
 const pencil=carry(p,root,'Short pencil',q=>q.line([0,0,0],[-.038,.075,-.038],.006,rust,wood));
 return (t,c)=>{
    const glance=ease(.104,.75,sin(.877*t));
    const head=sit(t,.236-.117*glance);
    head.rotation.x=.47-.556*glance;head.rotation.y=-.613*glance;
    pad.position.set(0,.562,.288);pad.rotation.x=-.177;
    const x=-.037+.047*sin(3.827*t),v=.273+.021*cos(t*5.67),y=.583+.071*glance;
    pencil.position.set(x,y,v);
    R(x-.02,y+.032,v-.011,-1.113);L(.137,.558,.264,-1.42)
 }
}

function supplies({q,block}){
 const b=q.sub(-.611,-.089,.111);
 // Open-ended paint box, metal corners, stained rinse pot and rolled cloth.
 b.trim(0,.112,0,.491,.226,.349,0x844729,wood);
 for(const s of [-1,1]){
    b.trim(s*.197,.116,0,.023,.241,.358,brass,bronze);
    b.trim(0,.194,s*.182,.502,.019,.019,0x5c3523,wood)
 }
 b.trim(.182,.145,.193,.047,.054,.021,brass,bronze);
 b.post(-.089,.229,0,.113,.06,0x5e8778,porcelain,12,.078);
 b.post(-.089,.342,0,.008,.069,0x34484b,porcelain,12);
 for(let i=0;i<4;i++)b.line([-.11+i*.017,.333,0],[-.181+i*.066,.467+.062*sin(i),.023],.006,i%2?yellow:ink,wood,7);
 b.line([.077,.276,-.118],[.077,.276,.117],.052,paper,cloth,11);
 b.line([.077,.276,-.017],[.077,.276,.017],.055,rust,cloth,11);
 block(-.63,-.09,.251,'颜料箱')
}
export function atelier(p,{camp,stool,seated,pauseAt}){
 const stage=camp(p,frame(-400.69,-94.29,-2.285),'Lake painters');
 const {q,story,role,block}=stage;
 awning(stage);supplies(stage);
 const painting=lakeStudy(stage);
 stool(q,top,.433,blue);
 const child=q.sub(1.128,-.176,-.638);
 stool(child,small,.355,rust);
 block(0,.111,.348,'折叠画凳');block(0,.799,.417,'画架');
 block(1.128,-.176,.312,'小画凳');
 pauseAt(p,role('Nora','画湖面的倒影'),q.F,{
    person:'elder',jacket:0x435f6b,h:q.Y+.008,offset:2.873,visible:active,lit:.148,
    carryItem:(p,r)=>paint(p,r,seated)
 });
 pauseAt(p,role('Lin','在膝头记下水鸟的颜色'),child.F,{
    person:'child',jacket:0xc05234,h:q.Y+.009,offset:3.553,visible:active,lit:.139,
    carryItem:(p,r)=>learner(p,r,seated)
 });
 let show=false,raining=false;
 story(-.381,.492,1.894,()=>show?'再看看画架上的湖':'帮孩子数一数水鸟',(k,say)=>{
    if(show){
       say(raining?'“它们可不怕雨。你多坐一会儿，等这里的水点也干了，就能把画带回去了。”':
          '“小的跟在后面，倒影也小一截。明天我们还来这里坐。”',5140);
    }else{
       k.thirdBird=show=true;painting.visible=true;
       say('“两只……还有一只！在水草边上。” 她在画上又点了一笔。最小的那只跟上来了。',6120)
    }
 });
 stage.finish(active,c=>{
    raining=putAway(c);painting.visible=show=!!p.kept?.thirdBird
 })
}

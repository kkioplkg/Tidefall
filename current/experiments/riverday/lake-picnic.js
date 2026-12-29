// Lunch on the gentle slope. A portable linen rug follows the same bank
// profile the player walks on; all four feet of each folding stool follow it too.
import {frame,wood,cloth,bronze,porcelain} from './mesh.js';
import {bankHeight} from './reserve.js';
import {putAway} from './life-clock.js';
import {carry} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {ease} from './weather.js';
import {ellipsoid} from '../highline/detail.js';

const {sin,cos,PI}=Math;
const blue=0x315565,green=0x315f57,rust=0xae4e31,ochre=0xe2a34a,paper=0xffebc4,cream=0xf9eed9,oak=0x976342;
const present=c=>c.m>=594&&c.m<1131&&!putAway(c);

function picnicCloth({q,F,p}){
 const g=q.detail;
 const pt=(x,z,y=.002)=>{
    const [u,v]=F.at(x,z);return [u,bankHeight(u,v)+y+.007*sin(x*6+z*1.91)**2,v]
 };
 const colours=[[0x904335,0xbb6144,0xe0aa7e],[0xbb6144,0xe69472,0xebcaa1],[0xe0aa7e,0xebcaa1,paper]];
 for(let i=0;i<16;i++)for(let j=0;j<10;j++){
    const x=(i-8)*.183,z=(j-5)*.164;
    const points=[pt(x,z),pt(x,z+.164),pt(x+.183,z+.164),pt(x+.183,z)];
    const index=n=>n%4===0?0:n%2?1:2;
    g.polygon(points,colours[index(i)][index(j)],cloth)
 }
 for(let s of [-1,1]){
    for(let i=-21;i<22;i++){
       const z=i*.038;
       q.tiny.pin(pt(s*1.457,z),pt(s*(1.513+.019*cos(3.441*i)),z+.008),.0053,paper,cloth,4)
    }
    for(let i=-8;i<8;i++){
       const x=i*.183;
       g.polygon([pt(x,s*.749,.006),pt(x,s*.772,.006),
          pt(x+.183,s*.772,.006),pt(x+.183,s*.749,.006)],green,cloth)
    }
 }
 for(const x of [-.91,0,.91])for(const z of [-.447,.447])(p.lakeRugs??=[]).push([...F.at(x,z),1.081])
}

function cup(b,x,y,z,c){
 b.post(x,y,z,.098,.043,c,porcelain,12,.052);
 b.post(x,y+.096,z,.009,.056,paper,porcelain,12);
 b.post(x,y+.106,z,.002,.048,0x683e32,porcelain,12);
 for(let j=0;j<9;j++){
    const end=i=>[x+.047+.035*sin(PI*i/9),y+.056+.032*cos(PI*i/9),z];
    b.line(end(j),end(j+1),.006,c,porcelain,5)
 }
}

function breakfast({q,block}){
 const c=q.sub(.061,.008,.044);
 // A tea tray with short, folding feet.
 c.trim(0,.222,0,.689,.036,.397,paper,wood);
 for(let i of [-1,1]){
    c.trim(0,.245,.19*i,.689,.039,.018,oak,wood);
    for(let k of [-1,1])c.post(i*.303,-.024,k*.163,.231,.018,oak,wood,7);
    c.trim(i*.337,.251,0,.017,.054,.384,oak,wood)
 }
 cup(c,.157,.241,-.076,green);cup(c,.166,.241,.088,rust);
 c.post(-.115,.241,0,.019,.127,blue,porcelain,15,.158);
 c.post(-.115,.259,0,.011,.149,cream,porcelain,15);
 for(let j=0;j<3;j++){
    const u=PI*2*j/3;
    ellipsoid(c.detail,...c.pt(-.115+.064*sin(u),.325,.063*cos(u)),.065,.064,0xe08934,cloth,10,6)
 }
 block(.061,.008,.281,'野餐茶盘');

 const basket=q.sub(-1.134,-.073,-.269);
 for(let i=0;i<11;i++){
    basket.trim(0,.047+.028*i,0,.515+.012*i,.031,.344+.008*i,i%2?0xa66837:0xaf7642,wood)
 }
 for(let s of [-1,1]){
    for(let j=0;j<8;j++)basket.bit(.078*(j-3.5),.18,.188*s,.009,.301,.017,0x774429,wood);
    const loop=i=>[.276*cos(PI*i/18),.331+.225*sin(PI*i/18),.072*s];
    for(let i=0;i<18;i++)basket.line(loop(i),loop(i+1),.013,oak,wood,6)
 }
 basket.trim(0,.337,0,.624,.026,.451,paper,cloth);
 basket.trim(-.134,.247,.227,.186,.211,.014,paper,cloth);
 for(let j of [-1,1])basket.bit(-.134,.198+.012*j,.235,.185,.009,.003,green,cloth);
 basket.line([.123,.356,0],[.123,.521,.026],.073,0xdba255,wood,12,.056);
 basket.line([-.13,.353,0],[-.19,.506,-.043],.071,0xe3ab55,wood,12,.051);
 block(-1.134,-.073,.335,'柳条篮')
}

// A folded map the two friends are comparing. Its coloured lines echo the
// way the lake walk doubles back on itself around the crescent of reeds.
function reading(p,root,seated,top,F){
 const sit=seated(root,top,F);
 const R=reachArm(root,root,-1,root.name),L=reachArm(root,root,1,root.name);
 const sheet=carry(p,root,'A walk in the reeds',b=>{
    b.trim(0,0,0,.454,.015,.267,paper,cloth);
    b.trim(0,.011,0,.438,.009,.251,0x92ae6c,cloth);
    b.post(.05,.017,.011,.004,.093,0x558b9a,cloth,21);
    for(let i=0;i<19;i++){
       const t=k=>[.023+.156*cos(k*PI/10),.024,.106*sin(k*PI/10)];
       b.line(t(i),t(i+1),.0046,cream,cloth,4);
       if(i%4===0)b.post(t(i)[0],.027,t(i)[2],.003,.007,rust,cloth,6)
    }
    b.trim(-.173,.018,0,.065,.003,.25,cream,cloth);
    for(let j=0;j<12;j++)b.trim(-.174,.021,(j-6)*.016,.032+.014*cos(j*1.776),.002,.004,green,cloth)
 });
 carry(p,root.getObjectByName('Silas_Head'),'Canvas cap',b=>{
    ellipsoid(b.detail,0,.242,.001,.121,.067,0xb68142,cloth,16,8);
    b.post(0,.194,.006,.041,.114,0xb87d41,cloth,15,.116);
    b.post(0,.192,.124,.013,.101,0x6d4631,cloth,15)
 });
 return t=>{
    const glance=ease(.12,.94,cos(.627*t));
    const head=sit(t,.169-.081*glance);
    head.rotation.x=.426-.542*glance;
    head.rotation.y=.094+.274*glance;
    const y=.846+.027*cos(t*1.338);
    sheet.position.set(0,y,.438);sheet.rotation.x=-.403+.086*glance;
    R(-.218,y-.027,.414,-1.241);L(.218,y-.027,.414,-1.251)
 }
}
function tea(p,root,seated,top,F){
 const sit=seated(root,top,F);
 const R=reachArm(root,root,-1,root.name),L=reachArm(root,root,1,root.name);
 const drink=carry(p,root,'Jasmine tea',b=>cup(b,0,0,0,blue));
 return t=>{
    const sip=ease(.331,.913,cos(.834*t));
    const head=sit(t,.055+.059*sip);
    head.rotation.x=.061-.187*sip;
    head.rotation.y=.124*sin(.713*t)*(1-sip);
    const x=.241-.226*sip,y=.702+.451*sip,z=.383-.172*sip;
    drink.position.set(x,y,z);drink.rotation.x=-.264*sip;
    R(-.156,.584,.345,-.968);L(x+.062,y+.049,z,-1.331)
 }
}

export function picnic(p,{camp,stool,seated,pauseAt}){
 const stage=camp(p,frame(-407.632,-98.414,.256),'Lunch at the bend');
 const {q,F,block,role,Y}=stage;
 const onSlope=(u,v,a)=>q.sub(u,v,a,bankHeight(...F.at(u,v))-Y);
 picnicCloth(stage);breakfast(stage);
 function friend(name,act,u,v,a,top,person,jacket,c,make,offset){
    const b=onSlope(u,v,a);
    stool(b,top,.423,c);
    block(u,v,.348,'野餐折凳');
    pauseAt(p,role(name,act),b.F,{
       person,jacket,h:b.Y+.002,offset,visible:present,lit:.071,range:19,
       carryItem:(p,r)=>make(p,r,seated,top,b.F)
    })
 }
 friend('Tao','在图上找环湖的路',-.413,.86,2.755,.449,'reader',0x306871,green,reading,1.716);
 friend('Basil','喝茉莉花茶',.431,-.719,-.386,.419,'neighbour',0xbc5834,rust,tea,4.389);
 const spare=onSlope(1.321,.91,-2.732);
 stool(spare,.419,.424,ochre);
 block(1.321,.91,.297,'小黄凳');
 spare.sit(0,0,'坐到野餐毯边看湖',0,-.282,1.224);
 const seat=p.sitting.at(-1);
 let occupied=false;
 seat.available=()=>occupied;
 stage.finish(c=>occupied=present(c)||p.taken===seat)
}

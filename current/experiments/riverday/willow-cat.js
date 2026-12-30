// The ginger from the window display now follows feet on the towpath.
import {cloth,porcelain} from './mesh.js';
import {ink,part} from './streetkit.js';
import {carry} from './street-acts.js';
import {road} from './layout.js';
import {ellipsoid} from '../highline/detail.js';
import {ease} from './weather.js';
const {sin,cos}=Math;
const marmalade=0xd4813f,cream=0xffe4b3,ginger=0x9b4a22,rose=0xe19072;

function round(q,x,y,z,r,h,c=marmalade,n=11){
 ellipsoid(q.detail,x,y,z,r,h,c,cloth,n,7)
}
export function sillCat(p){
 const {F,Y}=p.bookshop.sill;
 const torso=carry(p,p.scene,'Willow',q=>{
    round(q,0,0,0,.143,.003,0x693e26);
    round(q,0,.139,-.05,.119,.137);
    round(q,0,.206,.044,.093,.148);
    round(q,0,.219,.096,.058,.111,cream);
    for(let s of [-1,1]){
       round(q,s*.073,.091,-.015,.071,.079);
       q.line([s*.042,.218,.078],[s*.044,.031,.111],.031,marmalade,cloth,10,.023);
       q.line([s*.044,.073,.104],[s*.044,.031,.111],.024,cream,cloth,10,.024);
       round(q,s*.044,.021,.131,.029,.021,cream);
       for(let i=0;i<3;i++)q.line([s*.053,.21-i*.05,-.14],[s*.11,.164-i*.035,-.027],.012,ginger,cloth,7,.004)
    }
    q.post(0,.259,.063,.023,.092,0x216252,cloth,14);
    round(q,0,.254,.155,.014,.015,0xe9b53a,8)
 });
 torso.position.set(F.x,Y,F.z);torso.rotation.y=F.a+1.061;
 const head=carry(p,torso,'Ginger',q=>{
    round(q,0,0,0,.099,.088);
    for(let s of [-1,1]){
       q.line([s*.052,.054,.002],[s*.085,.126,-.006],.041,marmalade,cloth,8,.003);
       q.line([s*.055,.062,.021],[s*.081,.114,.001],.026,rose,cloth,7,.001);
       round(q,s*.023,-.032,.072,.037,.031,cream);
       for(let j=0;j<2;j++){
          q.line([s*(.013+.031*j),.086,0],[s*(.011+.02*j),.042+.015*j,.084-j*.019],.011,ginger,cloth,7,.003);
          q.line([s*.089,.002-j*.025,-.029],[s*.069,-.004-j*.018,.072],.011,ginger,cloth,7,.003)
       }
       for(let j=0;j<3;j++)
          q.line([s*.025,-.036+.004*j,.096],[s*.149,-.058+.019*j,.11],.0015,cream,cloth,4,.0006)
    }
    q.line([0,-.016,.11],[0,-.03,.109],.013,rose,cloth,7,.002)
 });
 head.position.set(0,.34,.085);
 const eyes=carry(p,head,'Between blinks',q=>{
    for(let s of [-1,1]){
       round(q,s*.042,0,.081,.014,.016,0x618635,8);
       round(q,s*.042,0,.088,.008,.014,ink,8);
       ellipsoid(q.detail,s*.046,.005,.095,.0035,.0035,0xfffee7,porcelain,6,4)
    }
 });
 eyes.position.y=.006;
 const tail=carry(p,torso,'Tail',q=>{
    const knots=[[0,0,0],[.063,-.024,-.03],[.134,-.036,.004],[.174,-.036,.103],[.183,-.034,.197],[.164,-.021,.266],[.124,-.013,.293],[.074,.007,.291]];
    const path=[knots[0]];
    for(let j=1;j<knots.length;j++){
       for(let f of [.25,.75])path.push(knots[j-1].map((x,k)=>x+(knots[j][k]-x)*f))
    }
    path.push(knots.at(-1));
    for(let j=1;j<path.length;j++){
       const col=j<12?(j%4<2?ginger:marmalade):cream;
       const r=.029-j*.00051;
       q.line(path[j-1],path[j],r,col,cloth,9);
       round(q,...path[j],r,r,col,8)
    }
 });
 tail.position.set(0,.064,-.117);
 let time=0,called=-30;
 p.ticks.push((c,t)=>{
    torso.visible=p.camera.position.distanceToSquared(torso.position)<28**2;
    if(!torso.visible)return;
    time=t;
    const elapsed=t-called;
    const look=ease(0,.667,elapsed)*(1-ease(3.815,5.536,elapsed));
    const sleepy=(c.m>1267||c.m<436)&&look<.12;
    const nod=.312*sin(t*.763);
    head.rotation.set(.098+.121*nod-.259*look+(sleepy?.38:0),
       -.259+.635*sin(.764*t)+look*1.736,nod*.216+.098*look,'YXZ');
    eyes.scale.y=sleepy?.093:1-.947*ease(.977,.999,sin(t*1.301));
    tail.rotation.y=.226*sin(t*1.851)+.102*look;
    tail.rotation.x=-.268*look
 });
 const q=part({p,F:p.bookshop.F,Y:road+.045,tag:'Willow cat'});
 q.story(1.614,-5.86,'和窗边的猫打声招呼',(k,say)=>{
    called=time;
    say('橘猫转过头，尾巴轻轻扫了扫桌沿。它的项圈上写着「柳枝」。',4410)
 },1.199).zone='books'
}

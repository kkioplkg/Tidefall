import * as T from 'three';
import {wood,cloth,bronze,porcelain} from './mesh.js';
import {honey,slate,parchment,umber,cedar,coral,pine,milk} from './house-kit.js';
const {PI,sin,cos,max,min,abs}=Math;
const ease=(lo,hi,x)=>{const k=max(0,min(1,(x-lo)/(hi-lo)));return k*k*(3-2*k)};
const enamel=0x216663, pool=0x3f6061;
function pail(q){
 q.post(0,0,0,.028,.127,slate,bronze,18,.125);
 q.post(0,.021,0,.258,.123,0x607880,bronze,18,.157);
 q.post(0,.272,0,.012,.161,umber,bronze,18);
 for(let i=0;i<18;i++){
    const a=q.sub(0,0,2*PI*i/18);
    a.line([0,.274,.155],[.053,.274,.146],.007,honey,bronze,5);
    a.line([0,.276,.153],[0,.301,.153],.004,honey,bronze,5)
 }
 for(let s of [-1,1]){
    q.line([s*.143,.221,0],[s*.161,.221,0],.021,pine,porcelain);
    q.line([s*.161,.221,0],[s*.126,.379,.094],.006,honey,bronze);
    q.line([s*.126,.379,.094],[s*.049,.406,.107],.006,honey,bronze)
 }
 q.line([-.052,.406,.107],[.052,.406,.107],.009,cedar,wood)
}
function wateringCan(q){
 q.post(0,-.139,0,.018,.143,parchment,porcelain,18);
 q.post(0,-.123,0,.246,.14,enamel,porcelain,18,.118);
 q.post(0,.12,0,.012,.122,honey,bronze,18,.127);
 q.post(0,.129,0,.006,.116,slate,porcelain,18);
 q.post(0,-.103,0,.013,.141,honey,bronze,18,.139);
 const pipe=[[.08,-.077,0],[.226,-.018,0],[.368,.163,0],[.442,.194,0]];
 for(let i=0;i<3;i++)q.line(pipe[i],pipe[i+1],[.041,.031,.019][i],i===2?honey:enamel,i===2?bronze:porcelain,10,[.031,.019,.024][i]);
 const arc=([x,y],[u,v],r=.012)=>q.line([x,y,0],[u,v,0],r,honey,bronze,7);
 const bound=[[-.115,-.066],[-.204,-.045],[-.239,.053],[-.202,.143],[-.098,.075]];
 for(let i=0;i<4;i++)arc(bound[i],bound[i+1],.0095);
 for(let s of [-1,1]){
    arc([s*.108,.105],[s*.139,.208],.009);
    arc([s*.139,.208],[s*.063,.272],.009)
 }
 q.line([-.067,.272,0],[.067,.272,0],.014,cedar,wood);
 for(let s of [-1,1]){
    q.trim(0,0,s*.13,.097,.081,.005,milk,porcelain);
    q.trim(-.013,0,s*.134,.009,.051,.003,coral,porcelain);
    q.trim(.009,.021,s*.134,.037,.007,.003,coral,porcelain);
    q.trim(.019,0,s*.134,.007,.051,.003,coral,porcelain)
 }
}
function rope({kit,p}){
 // Keep the line along the short end of the balcony so the original
 // seated view out to the river remains completely unobstructed.
 const x=5.636,y=2.479,z=-.901,w=.694;
 kit.model('Small line',q=>{
    const knot=i=>[0,-.053*cos(i*PI/10),w*i/5];
    for(let i=-5;i<5;i++)q.line(knot(i),knot(i+1),.004,parchment,cloth);
    q.post(0,-1.422,-.706,1.427,.025,slate,bronze,7);
    q.line([0,-.352,-.706],[0,-.016,-.49],.014,honey,bronze);
    q.post(0,-.03,-.706,.056,.043,honey,bronze,9,.019);
    q.line([0,0,.672],[0,.043,.877],.008,honey,bronze);
    for(let u of [-.422,-.133,.117,.278]){
       const v=-.053*cos(u*PI/(2*w));
       q.trim(0,v+.013,u,.021,.063,.017,honey,wood);
       q.trim(0,v+.013,u,.024,.011,.019,slate,bronze)
    }
 },{x,y,z,near:56,exact:7});
 const cotton=kit.model('Linen drying',q=>{
    // An ivory tea towel and two small socks with brick red toes.
    for(let j=0;j<10;j++){
       const a=-.431+.034*j,t=-.052*cos(a*PI/(2*w)),h=.524+.022*sin(j*.318),d=.008*sin(j*1.98);
       q.trim(d,t-h*.5,a,.013,h,.035,milk,cloth);
       for(let f of [-1,1])for(let r of [.043,.073])q.trim(d+.007*f,t-h+r,a,.003,r>.06?.024:.011,.036,0x43827e,cloth)
    }
    for(let s of [.117,.278]){
       q.trim(0,-.167,s,.022,.263,.105,0xf4d4a0,cloth);
       q.trim(0,-.07,s,.026,.014,.109,coral,cloth);
       q.trim(0,-.303,s+.032,.022,.069,.166,0xf4d4a0,cloth);
       q.trim(0,-.303,s+.103,.026,.07,.044,coral,cloth)
    }
 },{x,y,z,exact:7,near:0});
 p.ticks.push((c,t)=>{
    cotton.visible=p.willow.root.visible&&c.m>468&&c.m<1095&&c.rain<.007&&!c.storm&&c.wet<.15;
    if(cotton.visible)cotton.rotation.z=.046*sin(2.71*t+.4)+.025*sin(5.131*t)
 });
 p.linnLaundry=cotton
}
// A counterweighted stand carries the full can. Two equal length
// pieces fold against the pillar and meet at a fixed brass hinge.
function stand(kit){
 const x=2.825,y=.095,z=-.588,length=.423;
 kit.model('Counterweight base',q=>{
    q.post(0,0,0,.027,.106,slate,bronze,12,.095);
    q.post(0,.027,0,.083,.052,pine,porcelain,9,.03);
    q.post(0,.026,0,.009,.062,honey,bronze,11);
    q.line([0,y,-.041],[0,y,.051],.035,honey,bronze,9)
 },{x,z,near:21,exact:7});
 const arms=[0,1].map(i=>kit.model('Folding arm '+i,q=>{
    q.trim(length*.5,0,0,length,.039,.021,i?pine:cedar,wood);
    q.trim(length*.5,0,-.011,length-.049,.007,.003,honey,bronze);
    q.line([.025,.032,0],[length-.024,.032,0],.004,honey,bronze,6);
    for(let u of [0,length]){
       q.line([u,0,-.026],[u,0,.023],.034,honey,bronze,10);
       q.line([u,0,-.032],[u,0,-.021],.023,slate,bronze,10);
       q.line([u,0,-.035],[u,0,-.028],.01,milk,porcelain,6)
    }
    if(i===1)q.line([length,0,-.021],[length,0,.087],.014,honey,bronze,9);
    if(!i){
       q.line([.056,.037,.001],[.213,.037,.001],.012,slate,bronze,7);
       for(let j=1;j<10;j++)q.line([.061+.015*j,.037,0],[.066+.015*j,.037,0],.014,honey,bronze,7)
    }
 },{x,y,z:z+i*.028,near:21,exact:7}));
 const [base,end]=arms;
 return can=>{
    const dx=can.position.x-x,dy=can.position.y-y;
    const a=Math.atan2(dy,dx),b=Math.acos(min(1,Math.hypot(dx,dy)/(2*length)));
    base.rotation.z=a+b;
    end.position.x=x+cos(a+b)*length;
    end.position.y=y+sin(a+b)*length;
    end.rotation.z=a-b
 }
}
function lemonTree({p,kit,offer,home}){
 const x=3.066,z=-.397;
 const brace=stand(kit);
 const can=kit.model('Green watering can',wateringCan,{x,y:.139,z,near:24,exact:7});
 const rim=kit.model('Old pail',pail,{x:4.568,z:-.398,near:24,exact:7});
 const water=kit.model('Roof rain',q=>{
    q.post(0,0,0,.003,.146,pool,porcelain,22);
    for(let j=0;j<5;j++)q.line([.071,.004,j*.015],[.121-j*.004,.004,j*.015],.0016,0xa3bbba,porcelain,5);
    q.line([-.06,.004,-.124],[.016,.004,-.137],.003,0x83a8ad,porcelain,6)
 },{x:rim.position.x,y:.285,z:rim.position.z,near:22,exact:7});
 const wet=kit.model('Darkened soil',q=>{
    q.post(0,0,0,.004,.172,0x54392c,wood,19,.17)
 },{x:4.011,y:.428,z:-.362,near:0,exact:7});
 for(let [id,u,v,r]of [['Watering can',x,z,.176],['Can stand',2.825,-.588,.104],['Pail',rim.position.x,rim.position.z,.155]]){
    home.colliders.circles.push([u,v,r]);home.colliders.names.circles.push(id)
 }
 const run=kit.model('A ribbon of water',q=>{
    const f=i=>[i*.12-.061*i*i,-i*.096-.189*i*i,0];
    for(let i=0;i<8;i++)q.line(f(i/8),f((i+1)/8),.0078,0xaee1e6,porcelain,6,.0066)
 },{near:0,exact:7});
 const hover=kit.model('Watering drops',q=>{
    for(let i=0;i<8;i++){
       const a=i*2.4,v=.009+.019*cos(a*4.156)**2;
       q.line([.056*sin(a),v,.053*cos(a)],[.067*sin(a),1.22*v,.061*cos(a)],.005,0xc8f0e8,porcelain,5,.002)
    }
 },{x:3.919,y:.434,z:-.403,near:0,exact:7});
 const tip=new T.Vector3();
 let start=-Infinity,now=0,at=0,raining=false;
 p.ticks.push((c,t)=>{
    if(!home.root.visible)return;
    if(t<now||abs(c.t-at)>3)start=-Infinity;
    at=c.t;now=t;raining=c.rain>.02;
    const a=t-start;
    const pour=ease(.714,1.104,a)*(1-ease(2.541,2.872,a));
    const lift=ease(0,.693,a)*(1-ease(2.876,3.571,a));
    can.position.set(x+.325*lift,.139+.485*lift,z-.028*lift);
    can.rotation.z=-.392*pour;
    if(can.visible)brace(can);
    // The drop starts at the spout and curves down into the pot,
    // even when the player turns around while pouring.
    run.visible=hover.visible=can.visible&&pour>.96;
    if(run.visible){
       tip.set(.442,.194,0).applyQuaternion(can.quaternion).add(can.position);
       run.position.copy(tip);
       run.scale.y=(tip.y-.433)/.285;
       run.scale.z=1+.118*sin(15*t);
       hover.rotation.y=t*5.951;
       hover.scale.y=.893+.568*sin(27*t)
    }
    const watered=c.t-(p.kept?.lemonWatered??-1e6);
    wet.visible=watered>=0&&watered<221&&can.visible&&(a>1.12||watered>.262);
    wet.scale.x=wet.scale.z=.829+.171*ease(1.12,2.96,a);
    water.position.y=.287+.004*c.wet-.002*(watered>=0&&watered<60?1:0)
 });
 offer('lemon-pot',3.55,.611,-.365,'给柠檬树浇点水',(k,say)=>{
    if(now-start<3.592)return;
    start=now;k.lemonWatered=at;
    say(raining?'雨斜斜地落下来，刚好绕过了檐下这一盆。':'用接来的雨水浇柠檬。叶子上落了一点水，凑近能闻见一股清香。',4610)
 },1.815,(_,x,z)=>z<-.31&&z> -1.77&&x>2.79);
 p.linnPour={can,run,water,wet,hover,rest(){
    start=-Infinity;run.visible=hover.visible=wet.visible=false;
    can.position.set(x,.139,z);can.rotation.z=0
 }}
}
export function patio27(flat){rope(flat);lemonTree(flat)}

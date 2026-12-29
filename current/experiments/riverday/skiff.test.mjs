import assert from 'node:assert/strict';
import fs from 'node:fs';
import {start} from './look.mjs';
import {timber,localPier,openLake} from './slipway.js';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,dir,report,finish}=await start('mirror-skiff','?still&seed=331');
try{
 await tab.evaluate(()=>river.model.resize(960,600,1));
 const out=await tab.evaluate(K=>{
    const {who:r,time,draw,aim,ground,model,cal}=river;
    const g=model.game,p=r.p;
    const {sin,cos,abs,hypot,PI}=Math;
    const at=(u,v)=>[K.x+u*cos(K.a)+v*sin(K.a),K.z-u*sin(K.a)+v*cos(K.a)];
    const action=()=>r.action()?.label;
    let t=0,length=0,highest=0;
    const events=[],shots=[],route=[];
    const check=(ok,s)=>{if(!ok)throw Error(s+' '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,action(),r.mode]))};
    function begin(u,v){
       const [x,z]=at(u,v);
       check(r.place({x,z,a:0,b:0,fov:64,shift:.531}),'start')
    }
    function step(u=0,v=0,f=false){
       r.update(1/60,t+=1/60,u,v,0,f)
    }
    function walk(u,v){
       const [x,z]=at(u,v),d=hypot(x-p.x,z-p.z);
       let i=0;
       while(hypot(p.x-x,p.z-z)>.023&&i++<d*66+167){
          const last=p.h;
          p.a=Math.atan2(p.x-x,p.z-z);
          step(0,Math.min(.82,hypot(p.x-x,p.z-z)*3.87));
          highest=Math.max(highest,abs(p.h-last))
       }
       check(hypot(p.x-x,p.z-z)<.047,'walk '+[u,v]);
       length+=d;r.stop()
    }
    const doIt=s=>{check(action()?.includes(s),'interaction '+s);events.push(action());r.use()};
    function spell(count,x=0,v=0,fast=false){
       for(let i=0;i<count&&r.rowing;i++){
          step(x,v,fast);
          if(['lake','back'].includes(r.rowing?.phase)&&!(i%6))route.push([p.x,p.z])
       }
    }
    function shot(key,view=r.view()){
       const {draws,triangles}=draw(view,time.t,t);
       const image=document.getElementById('world').toDataURL('image/jpeg',.91).split(',')[1];
       shots.push({key,image,draws,triangles,m:time.t})
    }
    time.jump(2174);
    begin(22.5,-23.5);walk(22.5,.285);
    check(r.shield===1,'under eaves');
    walk(29.416,.285);walk(22.5,.285);walk(22.5,-23.5);
    begin(-22.5,-26.21);walk(-22.5,.284);walk(-30.889,.284);
    doIt('登记簿');check(r.kept.ledger,'no ledger');
    walk(-7.163,.284);walk(-7.163,-.89);doIt('长凳');
    walk(-7.163,.284);walk(-2.387,.284);walk(-2.387,-.536);doIt('铜牌');
    walk(-2.387,.284);walk(6.716,.284);doIt('坐到');doIt('起身');
    walk(10.5,.284);walk(10.5,20.593);check(!r.shield,'out in the open');
    const slip={...p};
    time.jump(1185);doIt('时间牌');check(!r.rowing,'dark');
    time.jump(1116);doIt('解开');
    spell(202,0,1);const safe=r.save();
    check(safe.x===slip.x&&safe.z===slip.z,'saved on water');
    check(r.rowing&&p.place==='rowing','not out');
    r.fly();check(!r.airborne,'flight while rowing');
    spell(220,0,1);shot('astern');
    time.jump(1169);spell(3,0,1);
    check(!r.rowing.home,'can row at blue hour');shot('blue');
    r.switchEye();shot('bowblue');r.switchEye();time.jump(1116);
    r.glance(1.372,.076);shot('broadside');
    const close=(a,b,d)=>aim(p.x+sin(a)*d,b,p.z+cos(a)*d,p.x,.788,p.z,51,.498);
    shot('pull',close(p.a,1.063,3.43));
    spell(30,0,1);shot('catch',close(p.a+PI,1.146,3.71));
    r.switchEye();spell(117,0,1);shot('bow');
    r.switchEye();
    const angle=p.a;spell(42,1,1);check(p.a<angle-.315,'rudder');
    spell(266,0,1,true);
    const outward=hypot(p.x-slip.x,p.z-slip.z);
    check(outward>25,'short crossing');
    r.glance(-.551,.033);shot('island');
    doIt('还艇');spell(96);
    check(r.rowing.home,'return');
    spell(52,-1,-1);check(!r.rowing.home,'manual control');
    spell(106,0,1);doIt('还艇');spell(4900);
    check(!r.rowing&&p.x===slip.x&&p.z===slip.z&&p.place==='slip','moor');
    walk(10.5,.468);walk(10.5,20.593);
    doIt('解开');spell(732,0,1);
    time.jump(1184.99);spell(3,0,1);check(!r.rowing.home,'last minute');
    time.jump(1185);spell(3,0,1);
    check(r.rowing.home&&r.rowing.safe,'sunset');
    spell(12,1,1);check(r.rowing.home,'ignore controls after sunset');
    doIt('直接回到');check(!r.rowing&&p.place==='slip','fast return');
    time.jump(2174);doIt('解开');spell(93);doIt('取消');check(!r.rowing,'undo');
    doIt('解开');spell(605,0,1);check(r.at('origin',true)&&!g.skiff&&!r.rowing,'map exit');
    check(r.at('park',true),'old pier');
    const guide=river.guide();
    const itinerary=guide.itinerary(p,river.marks.find(m=>m.id==='boathouse'));
    check(itinerary?.d>190,'no lake path');
    check(r.at('boathouse',true)&&p.place==='boatshed','map arrival');
    const people=[2174,984,1380].map(m=>g.shedVisitors(cal.sample(m,'quay')));
    return {length,highest,outward,path:itinerary.d,people,events,shots,route}
 },timber);
 const {shots,route,...data}=out;
 Object.assign(report,data);
 const outside=route.filter(([x,z])=>!openLake(x,z));
 for(const {key,image,...a} of shots){
    fs.writeFileSync(dir+'/'+key+'.jpg',Buffer.from(image,'base64'));
    report.snapshots.push({key,...a})
 }
 console.log(JSON.stringify({walk:+data.length.toFixed(1),path:+data.path.toFixed(1),step:+data.highest.toFixed(3),distance:+data.outward.toFixed(1),photos:shots.length,events:data.events.length,people:data.people,water:route.length,outside:outside.slice(0,2).map(q=>localPier(...q))}));
 assert.equal(outside.length,0);
 assert.deepEqual(data.people,[3,6,0]);
 assert(data.highest<.18);
 assert.deepEqual(report.issues,[])
}finally{await finish()}

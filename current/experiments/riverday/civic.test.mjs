// Exercise the public files offline. Only the beginning of each walk is
// placed directly. Doorways, interactions and lift rides use the real controller.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
const {p:tab,report,finish}=await start('meridian-visit','?still&seed=331');
try{
 report.result=await tab.evaluate(()=>{
    const {who:r,model,ground,draw,aim}=river,p=r.p,g=model.game;
    let t=0,total=0,step=0;
    const events=[];
    const check=(ok,reason)=>{if(!ok)throw Error(reason+' at '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,r.action()?.label]))};
    const advance=(x,z)=>{
       const old=p.h;
       const d=Math.hypot(p.x-x,p.z-z);
       const n=Math.min(.826,d*3.824);
       p.a=Math.atan2(p.x-x,p.z-z);
       r.update(1/60,t+=1/60,0,n,0,false);
       step=Math.max(step,Math.abs(old-p.h))
    };
    function walk(x,z){
       const d=Math.hypot(x-p.x,z-p.z);
       let k=0;
       while(Math.hypot(x-p.x,z-p.z)>.021&&k++<d*59+147)advance(x,z);
       check(Math.hypot(x-p.x,z-p.z)<.049,'blocked toward '+x+', '+z);
       total+=d;r.stop()
    }
    function interact(word){
       const a=r.action();
       check(a?.label.includes(word),'expected '+word);
       events.push(a.label);r.use()
    }
    const start=(x,z)=>check(r.place({x,z,a:0,b:0,fov:64,shift:.531}),'could not start');

    const go=(u,v)=>walk(u-350,v-1180);
    const ticks=n=>{while(n-->0)r.update(1/60,t+=1/60,0,0,0,false)};
    const gap=()=>g.list.filter(k=>k.userData.role==='gates'&&k.name==='Sliding door'&&k.position.y<4)
       .reduce((n,k)=>n+Math.abs(k.position.x+350)-.75,0);
    start(-350,-1070);
    go(0,90.5);check(p.place==='portico','exposed to rain under the canopy');
    go(0,85.4);interact('铜线');go(0,81);
    for(const side of [-3,3]){
       go(side,81);go(side,93);go(side,81);check(p.place==='meridian','exposed in main hall')
    }
    go(3.95,77.879);interact('访客簿');
    go(6.831,78.04);interact('怎么去环景厅');
    go(0,78.41);go(-3.412,78.41);interact('在大厅里等一会儿');
    check(r.mode==='sit','not seated');interact('起身');
    go(-2.27,78.41);go(-2.27,74.43);go(-4.63,74.43);interact('第一艘船的锚');
    go(-9.121,74.43);go(-9.121,71.94);interact('楼层牌');
    go(-9.121,74.43);go(7.269,74.43);go(7.269,72.73);interact('四十七夜');
    go(7.269,74.33);go(10.626,74.33);go(10.626,72.196);go(16,72.196);
    check(p.place==='mailhall','no roof in east lane');
    go(18.16,73);interact('还塞着报纸的信箱');
    go(18.16,72.196);go(28,72.196);go(10.626,72.196);go(10.626,74.33);go(0,74.33);go(0,72.19);
    const maxStep=step;
    check(gap()<.02,'doors should be closed');
    interact('乘观光梯去');ticks(60);const open=+gap().toFixed(3);
    check(open>2.98,'lower gate did not open');
    ticks(1240);check(p.level==='glass','arrival at level 148 failed');
    check(gap()<.02,'lower gate left open');
    interact('乘观光梯回');ticks(70);interact('跳过');
    check(p.level==='street'&&p.place==='meridian','return failed');
    interact('乘观光梯去');ticks(60);interact('跳过');check(gap()<.02,'skip left lower gate open');
    interact('乘观光梯回');ticks(1300);check(p.level==='street'&&p.place==='meridian','descent failed');
    go(0,96);
    return {distance:+total.toFixed(1),events,open,exit:p.place,highestStep:+Math.max(step,maxStep).toFixed(4)}
 });
 console.log(JSON.stringify(report.result));
 assert(report.result.highestStep<.22);
 assert(!report.issues.length)
}finally{await finish()}

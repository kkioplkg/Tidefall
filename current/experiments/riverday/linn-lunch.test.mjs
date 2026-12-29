import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {drift} from './weather.js';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('coffee-window','?still&seed=331');
try{
 const result=await tab.evaluate(offset=>{
    const {who:r,ground,draw,aim,model,cal}=river,p=r.p,g=model.game;
    const {F,display,places,chair}=g.linnLunch;
    const v=aim(-283.61,4.91,-861.73,-353,96,-1150,73,.71);
    const check=(ok,why)=>{if(!ok)throw Error(why+' '+[p.x,p.z,r.action()?.label,ground.reason])};
    const at=(u,v)=>{const [x,z]=F.at(u,v);check(r.place({x,z,a:F.a,b:0,fov:64,shift:.56}),'place '+[u,v])};
    const shot=m=>draw(v,m,12);
    const atHome=()=>{draw(aim(86.405,9.224,28.288,88.276,8.383,26.471,61,0.527),1169,12);return g.list.find(o=>o.userData.role==='orrishome').visible};
    check(!atHome(),'empty desk');
    const seats=()=>places.filter(o=>o.visible).length;
    // Match the continuous weather front at this camera, not the tower forecast.
    const e=cal.sample(984,'auric',offset).event;
    const path=(a,b)=>ground.probe(...F.at(a,b),'street',3.24,.28);
    let probes=0;
    for(const m of [479,480,734,e.start-10.5,e.start-10,e.peak,e.end+6,1139.9,1140,1320,1410,2174]){
       shot(m);const c=cal.sample(m,'auric',offset);
       const menu=display.stand,buckets=display.buckets;
       check(!buckets.inside===(c.m>=480&&c.m<1140),'flowers '+m);
       check(!menu.inside===(c.m>=420&&c.m<1350&&(c.t<e.start-10||c.t>=e.end+6)),'rain '+m);
       check(Number.isFinite(path(12.945,1.192))===menu.inside,'sign collision '+m);
       check(Number.isFinite(path(6.906,.668))===buckets.inside,'bucket collision '+m);
       check(display.parcel.visible===(c.m>=1140&&c.m<1380),'collection '+m);
       for(let i=-190;i<=190;i++){
          check(Number.isFinite(path(i/10,3.2)),'pavement '+i/10);
          probes++
       }
       if(c.m===734||c.m===1169||c.m===e.peak)check(seats()===3,'terrace');
       if(c.m>=1327)check(seats()===0,'last guest')
    }
    // Stay in the middle of the free seat when the midday reader arrives.
    shot(576);at(19.38,4.39);
    check(r.action()?.code===chair.id,'bench open');
    r.use();shot(734);
    const mira=g.company.find(o=>o.name==='Mira').root;
    check(g.taken===chair&&!mira.visible,'bench taken');
    r.stand();shot(734);
    check(mira.visible&&!chair.available(),'bench released');
    at(6.826,2.492);shot(734);
    check(r.action()?.label==='问问今天的花','florist');
    r.use();check(r.kept.orris&&!r.kept.flower,'talk before closing');
    shot(1169);check(r.action()?.label==='读花店的收摊牌','closed');
    // Walk along the 3.2 metre line and up to the pickup shelf.
    let t=12,len=0;
    function go(u,v){
       const [x,z]=F.at(u,v);
       const dist=()=>Math.hypot(x-p.x,z-p.z);
       let i=0;
       while(dist()>.02&&i++<475){
          p.a=Math.atan2(p.x-x,p.z-z);
          const a=p.x,b=p.z;
          r.update(1/60,t+=1/60,0,Math.min(.783,dist()*3.83),0,false);
          len+=Math.hypot(p.x-a,p.z-b)
       }
       check(dist()<.048,'go '+[u,v])
    }
    go(6.826,3.2);go(13.797,3.2);go(13.797,1.482);
    check(r.action()?.label==='拿起写有 27 的花束','late pickup');
    r.use();shot(1169);
    check(r.kept.flower&&r.kept.viaMorrow&&!display.parcel.visible,'take flowers');
    check(atHome(),'bouquet on desk');
    shot(2174);shot(1169);
    check(!display.parcel.visible&&r.action()?.label==='读咖啡窗的小铜牌','no duplicates');
    return {probes,len}
 },drift(-283.61,-861.73));
 Object.assign(report,result);
 console.log(JSON.stringify(result));
 assert(!report.issues.length)
}finally{await finish()}

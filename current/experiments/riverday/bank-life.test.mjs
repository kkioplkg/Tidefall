import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {calendar} from './weather.js';
import {putAway,canvasOut,justCleared} from './life-clock.js';

const cal=calendar(331);
const {start:begin,end}=cal.report(0,'quay').e;
assert.equal(putAway(cal.sample(begin-10.1)),false);
assert.equal(putAway(cal.sample(begin-10)),true);
assert.equal(canvasOut(cal.sample(begin-11)),0);
assert.equal(canvasOut(cal.sample(begin-5)),1);
assert.equal(putAway(cal.sample(end+5.99)),true);
assert.equal(putAway(cal.sample(end+6)),false);
assert.equal(justCleared(cal.sample(end+12)),true);
assert.equal(justCleared(cal.sample(end+16)),false);
assert.equal(putAway(cal.sample(begin+1440)),false);
assert.equal(canvasOut(cal.sample(end+14)),0);

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('old-bank','?still&seed=331');
try{
 const result=await tab.evaluate(()=>{
    const {who:r,ground,draw,aim,model}=river;
    const g=model.game;
    const check=(ok,why)=>{if(!ok)throw Error(why+' '+[r.p.x,r.p.z,r.action()?.label,ground.reason])};
    const street=aim(96,4.91,-56,106,5,-70,62,.8);
    const table=g.terraces.find(o=>o.F.z===-88.419),chair=table.seat;
    const groups=g.company.filter(o=>o.area==='pier');
    const rag=groups.find(o=>o.act==='擦干椅背');
    const nina=groups.find(o=>o.name==='Pim'),adult=groups.find(o=>o.name==='Naia'&&o.cover);
    const visiting=groups.filter(o=>o.group==='窗下');
    const fills=visiting.map(o=>o.root.getObjectByName('Nilo_Coat').material);
    check(fills[0]!==fills[1],'shared fill');
    const rows=[];
    function shoot(m){
       draw(street,m,12);
       const n=g.inn.diners.filter(o=>o.root.visible).length;
       const count=groups.filter(o=>o.root.visible).length;
       const roll=+g.margotCloth.scale.z.toFixed(3);
       const {open,stored,closed}=table;
       check(stored.visible===closed&&open.visible===!closed,'chairs '+m);
       rows.push([m,n,count,roll,closed,rag.root.visible]);
       return fills[0].userData.linnFill?.value.r
    }
    const noon=shoot(2174),dusk=shoot(1169);
    check(dusk>noon,'frame held during jump');
    for(let m of [949,950,956,984,1020,1021,1024,1033,1390,1410,2174])shoot(m);
    let length=0,poses=0;
    for(const a of g.company.filter(k=>k.job&&(k.area==='pier'||k.area==='clock'))){
       const leg=a.job.b/a.job.pace+1.5+a.job.wait;
       for(let t=0;t<leg*2;t+=.077){
          const {x,z,y,yaw}=a.pose(t);
          check(Number.isFinite(y+yaw+ground.probe(x,z,'street',3.24,.324)),a.name+' at '+x+' '+z);
          ++poses;
          if(a!==nina)continue;
          const b=adult.pose(t),d=Math.hypot(x-b.x,z-b.z);
          length=Math.max(length,d);
          check(d>.51&&d<.61,'child at a turn')
       }
    }
    // The second seat can be occupied at the time of a weather change
    // or across supper. Moving and map jumps both release the reservation.
    const pos=table.places[1].at(0,-.86);
    check(r.place({x:pos[0],z:pos[1],a:0,b:-.1,fov:67,shift:.56}),'at table');
    shoot(622);
    check(chair.available()&&r.action()?.code===chair.id,'one free chair');
    r.use();check(r.mode==='sit'&&g.taken===chair,'sit');
    shoot(1169);check(!table.guest.visible&&!table.closed,'stay for supper');
    shoot(984);check(!table.closed&&!table.guest.visible,'stay through shower');
    r.use();shoot(984);check(table.closed&&!g.taken,'fold after leaving');
    shoot(1169);check(table.guest.visible&&!chair.available(),'second guest');
    shoot(622);r.use();r.at('clock',true);
    check(!g.taken&&r.mode==='walk','release by map');
    const arrival=(x,z)=>r.place({x,z,a:0,b:-.1,fov:68,shift:.52});
    check(arrival(18.723,-613.416)&&r.use()==='bridge-time'&&r.kept.slowWatch,'first inscription');
    check(r.use()==='bridge-time'&&!r.kept.slowWatch,'back inscription');
    check(arrival(17.982,-613.216)&&r.action()?.label==='坐下看星仪报时','original seat');
    check(arrival(17.389,-585.65),'score sheet');
    draw(r.view(),734,12);check(r.use()==='chess','chess open');
    draw(r.view(),river.cal.report(0,'reach').e.peak,12);check(r.action()?.code!=='chess','no player in rain');
    return {rows,poses,spacing:length}
 });
 const [day,night,early,before,out,rain,stored,wiping,again,after,last,close,next]=result.rows;
 assert.equal(day[1],3);assert.equal(night[1],6);assert.equal(rain[1],3);
 assert(!early[4]&&before[4]&&out[4]&&out[3]===1&&rain[4]);
 assert(stored[4]&&!wiping[4]&&wiping[5]&&again[5]&&!after[5]);
 assert.deepEqual([last[1],close[1],next[1]],[1,0,3]);
 assert.equal(result.poses>4000,true);
 Object.assign(report,result);
 console.log(JSON.stringify(result));
 assert.deepEqual(report.issues,[])
}finally{await finish()}

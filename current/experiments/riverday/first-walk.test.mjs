// Run in a fresh offline profile. No storage fixtures or machine clocks.
import assert from 'node:assert/strict';
import {area,drift,calendar,stamp,label} from './weather.js';
import {nextMoment} from './wind/spots.js';
import {start} from './look.mjs';

let steps=0;
for(const seed of [331,61,3881]){
 const sky=calendar(seed);
 for(const z of [0,-299,-783,-1180,-2560,-3800]){
    const id=area(0,z),offset=drift(0,z);
    let t=0;
    while(t<1440*12){
       const q=sky.sample(t,id,offset),next=nextMoment(t,q.event);
       assert(next>t&&next-t<=600,'next light');
       assert.deepEqual(q.event,sky.report(q.d,id,offset).e);
       assert(sky.script(t,id,offset)[0].includes(label(q)));
       t=next;steps++
    }
 }
}

process.env.HTML??='play/current.html';
process.env.WIDTH??='1184';
const {p,finish,dir,report}=await start('first-walk','?seed=331&at=970#braids');
const key=k=>p.keyboard.press(k);
const click=s=>p.locator(s).first().click({timeout:9200});
const until=(fn,arg)=>p.waitForFunction(fn,arg,{timeout:9500});
const time=()=>p.evaluate(()=>river.time.t);
const raw=()=>p.evaluate(()=>river.book.write());
const shot=async name=>{
 await p.waitForTimeout(205);
 await p.screenshot({path:dir+'/'+name+'.jpg',quality:94})
};
const setMinute=async m=>p.locator('#minute').evaluate((el,v)=>{
 el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))
},String(m));
const select=async n=>{
 await setMinute(n);await click('#act');
 await until(m=>!river.active&&Math.floor(river.q.m)===m,n)
};
try{
 await until(()=>river.state==='play');
 assert(!/下坡到浅滩/.test(await p.textContent('#intro')));
 await key('t');await click('[data-rate="0"]');await setMinute(998);
 const preview=await p.textContent('#condition');
 assert.match(preview,/雨后初晴/);await shot('braids');
 await click('[data-region="quay"]');await setMinute(998);
 const remote=await p.textContent('#condition');
 assert.match(remote,/阵雨/);
 await click('[data-region="auric"]');await setMinute(998);
 await click('#act');await until(()=>river.q.t===998&&!river.active);
 assert((await p.textContent('#toast')).includes(preview));
 assert((await p.textContent('#outside')).includes(preview));
 assert.equal(await p.evaluate(()=>river.q.kind),'bow');
 await shot('clearing');
 // Arrival on the southern edge of the forecourt, well outside the doors.
 await key('Digit3');await until(()=>document.getElementById('area').textContent.includes('金塔前庭'));
 await key('Slash');await until(()=>river.active==='guide');
 assert.match(await p.textContent('#nearby'),/南门/);
 await shot('plaza');await key('Escape');
 await key('t');await click('[data-day="1"]');await select(734);
 // Move within reach of the two actual counters. Pick up and deliver with E.
 const land=async farm=>{
    const n=await p.evaluate(farm=>{
       const [x,z]=farm?[-917.117,-162.474]:river.model.game.brio.G.at(.41,2.357);
       if(!river.who.place({x,z,a:0,b:0,fov:65,shift:.5}))throw Error('stand');
       return river.frame
    },farm);
    await until(n=>river.frame>n,n)
 };
 await land(true);await key('e');await until(()=>river.who.kept.farmPear);
 const hint=async match=>{
    await key('Slash');await until(()=>river.active==='guide');
    assert.match(await p.textContent('#nearby'),match);
    await key('Escape');await until(()=>!river.active)
 };
 await hint(/BRIO/);
 await land(false);await hint(/把那只像飞船的梨/);
 await key('e');await until(()=>river.who.kept.farmDrawing);
 await hint(/一刻钟/);
 const saved=await raw();assert.equal(JSON.parse(saved).sketch,2189);
 await key('t');await select(740);
 // This is an explicit rewind. Only nine minutes should remain.
 await key('Shift+l');await until(()=>river.q.t===956);
 const rewind=JSON.parse(await raw());
 assert.equal(rewind.sketch-rewind.t,9);
 await key('t');await select(0);
 const midnight=await raw();
 assert.equal(JSON.parse(midnight).sketch,9);
 await key('t');await select(8);
 assert(!await p.evaluate(()=>river.model.game.brio.sketch.ready));
 await key('t');await select(9);
 assert(await p.evaluate(()=>river.model.game.brio.sketch.ready));
 await p.evaluate(data=>river.book.read(data),saved);
 assert.equal(JSON.parse(await raw()).sketch,2189);
 await key('l');await until(()=>river.time.t>2174);
 assert.equal(JSON.parse(await raw()).sketch,'posted');
 const moments=[];
 for(let i=0;i<36;i++){
    const before=await time();await key('l');
    await until(v=>river.time.t>v,before);
    moments.push(await time())
 }
 assert(moments.at(-1)>5*1440);
 const beforeTitle=await time();
 await key('t');await click('[data-rate="60"]');await key('Escape');
 const home=async()=>{await key('Slash');await click('#titles');await until(()=>river.state==='title')};
 await home();await key('m');await until(()=>river.active==='atlas');
 const pose=()=>p.evaluate(()=>[river.who.p.x,river.who.p.z,Math.floor(river.time.t),river.time.rate]);
 const fromKey=await pose();
 assert(fromKey[2]>=beforeTitle);assert.equal(fromKey[3],1);
 await key('Escape');await home();await click('#openMap');await until(()=>river.active==='atlas');
 const fromButton=await pose();
 assert.deepEqual(fromKey.slice(0,2),fromButton.slice(0,2));
 assert.equal(Math.floor(fromButton[2]/1440),Math.floor(fromKey[2]/1440));
 assert.equal(stamp(fromButton[2]),'19:29');
 await key('Escape');await home();await click('#startGame');
 assert((await time())>=fromButton[2]);assert.equal(await p.evaluate(()=>river.time.rate),1);
 assert.deepEqual(await p.evaluate(()=>[localStorage.length,sessionStorage.length]),[0,0]);
 report.walk={steps,preview,remote,rewind:rewind.sketch-rewind.t,moments,fromKey,fromButton};
 console.log({steps,preview,remote,first:moments[0],last:moments.at(-1),fromButton})
}finally{await finish()}

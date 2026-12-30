// Real browser input and real downloads in an offline, isolated profile.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {start} from '../look.mjs';
const {p,finish,report,dir}=await start(process.argv[2]||'reach-controls','',{viewport:{width:1440,height:900},acceptDownloads:true});
const press=k=>p.keyboard.press(k),check=(...args)=>p.evaluate(...args),act=s=>p.locator(s).first().click({timeout:18000});
const wait=async(f,b)=>p.waitForFunction(f,b,{timeout:18000});
const shot=async (name,ms=570)=>{
 await p.waitForTimeout(ms);
 const png=dir+'/'+name+'.jpg';await p.screenshot({type:'jpeg',quality:94,path:png});
 report.snapshots.push([name,fs.statSync(png).size,await check(()=>[river.who.p.place,river.who.mode,river.who.shoulder.visible,river.frame,river.q.d,document.getElementById('area').innerText])])
};
const tap=async(k,ms)=>{await p.keyboard.down(k);await p.waitForTimeout(ms);await p.keyboard.up(k)};
const select=id=>act('#links button[data-mark="'+id+'"]');
try{
 await wait(()=>river.state==='play'&&river.who.p.place==='coast');
 await shot('start');assert.equal(await check(()=>localStorage.length),0);
 await press('v');await wait(()=>river.who.shoulder.visible);await shot('resident');
 let start=await check(()=>river.who.p.z);
 await p.keyboard.down('Shift');await tap('w',920);await p.keyboard.up('Shift');
 await wait(n=>river.who.p.z<n-.5,start);await shot('on-the-hill');
 await press('v');await press('Digit1');await wait(()=>river.who.p.place==='rail');
 await press('m');await act('[data-scale="all"]');
 await wait(()=>document.querySelectorAll('#links [data-mark]').length===river.marks.length);
 assert.deepEqual(await check(()=>Array.from(document.querySelectorAll('#links [data-mark]'),b=>b.dataset.mark)),
    await check(()=>river.marks.map(s=>s.id)));
 await select('lantern');await shot('map');report.route=await p.locator('#description').textContent();assert.match(report.route,/步行约/);
 await act('#towardSea');await wait(()=>river.map.pin==='park');
 await shot('onward');await press('n');await wait(()=>!river.map.pin);
 await press('m');await act('[data-scale="town"]');await select('iris');await act('#travel');
 await wait(()=>!river.active);await shot('arcade');
 await press('Digit2');await shot('home');await press('Digit4');await wait(()=>river.who.p.level==='glass');await shot('glass');
 await press('Digit5');await shot('park');
 await press('m');await select('boathouse');await act('#travel');await wait(()=>river.who.p.place==='boatshed');
 await press('m');await select('lyre');await act('#travel');await press('v');await wait(()=>river.who.shoulder.visible);await shot('lyre');
 await press('v');await press('f');await wait(()=>river.who.airborne&&river.who.action()?.code==='touchdown');
 await press('e');await wait(()=>river.who.mode==='walk');
 await press('Digit8');await press('j');await wait(()=>river.who.cruise?.t>.2);
 await press('j');await wait(()=>!!river.who.cruise?.hold);
 const hold=await check(()=>river.who.cruise.t);await shot('paused');assert.equal(await check(()=>river.who.cruise.t),hold);
 await press('j');await wait(t=>river.who.cruise?.t>t+.1,hold);
 await press('e');await wait(()=>!river.who.cruise&&river.who.airborne);await press('f');await wait(()=>river.who.p.place==='coast'&&!river.who.airborne);
 await press('Digit9');
 const earlier=await check(()=>river.time.t);
 await press('l');await wait(t=>river.time.t>t+10,earlier);
 // The opening pair of weather studies can still be replayed on demand.
 await press('Shift+l');await wait(()=>river.q.storm);
 await press('Shift+l');await wait(()=>river.q.double&&river.q.bow>.15);
 await shot('bows',1120);
 const [download]=await Promise.all([p.waitForEvent('download',{timeout:30000}),press('p')]);
 const image=fs.readFileSync(await download.path());report.saved=[download.suggestedFilename(),image.readUInt32BE(16),image.readUInt32BE(20),image.length];await download.delete();
 assert.equal(report.saved[1],2400);assert.equal(report.saved[2],1500);
 await press('o');await wait(()=>river.sound.active);await press('o');await wait(()=>!river.sound.active);
 await press('t');await shot('time');await act('[data-day="2"]');await p.locator('#moments button').filter({hasText:'夕照'}).click();await act('#act');
 await wait(()=>river.q.d===2);await press('Digit0');await shot('turn-back');
 await press('m');await select('lantern');await act('#travel');await shot('lantern');
 await press('m');await act('#towardHome');await wait(()=>river.map.pin==='wester');
 await press('h');await shot('hidden');await press('h');await press('n');
 await press('Digit7');await wait(()=>river.who.action()?.code==='board');await press('e');await wait(()=>!!river.who.voyage);await shot('ferry',1950);await press('e');await wait(()=>river.who.mode==='walk');
 await press('m');await act('#flyAlong');await wait(()=>!!river.who.cruise);await tap('w',330);await wait(()=>!river.who.cruise&&river.who.airborne);
 await press('f');await wait(()=>river.who.mode==='walk');
 await check(()=>river.persist());assert.equal(await check(()=>localStorage.length),0);
 assert.deepEqual(report.issues,[]);console.log(report.snapshots.length,'views',report.saved,report.route)
}finally{await finish()}

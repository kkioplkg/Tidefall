import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {start} from './look.mjs';

process.env.HTML??='play/current.html';
process.env.WIDTH??='1280';
process.env.HEIGHT??='800';
const {p:first,b,dir,report,finish}=await start('bookmark-panel','?seed=331&at=2174#linn-register');
let tab=first;
const at=s=>tab.locator(s),key=s=>tab.keyboard.press(s),see=s=>at(s).waitFor({state:'visible',timeout:8000});
const shot=s=>tab.screenshot({path:path.join(dir,s+'.jpg'),quality:94});
const empty=()=>tab.evaluate(()=>[localStorage.length,sessionStorage.length]);
const state=()=>tab.evaluate(()=>river.book.write());
const guide=async()=>{await key('Slash');await see('#bookmark')};
const select=async file=>{
 const [input]=await Promise.all([tab.waitForEvent('filechooser',{timeout:5000}),at('#loadWalk').click()]);
 await input.setFiles(file)
};
const invalid=async file=>{
 const before=await state();await select(file);await see('#walkStatus[data-error]');
 assert.equal(await state(),before);
 assert.equal(await at('#walkPreview').isVisible(),false)
};
const shape=()=>tab.evaluate(()=>{
 const {width}=document.getElementById('guide').getBoundingClientRect();
 const box=document.getElementById('guide');
 return [Math.round(width),box.clientWidth,box.scrollWidth,box.clientHeight,box.scrollHeight]
});
async function fresh(viewport,where){
 await tab.close();
 tab=await b.newPage({offline:true,viewport});
 tab.on('pageerror',e=>report.issues.push(e.message));
 tab.on('console',m=>{if(m.type()==='error')report.issues.push(m.text().slice(0,320))});
 tab.on('requestfailed',r=>report.issues.push(r.url().slice(-120)));
 await tab.goto(pathToFileURL(path.resolve(process.env.HTML)).href+where,{timeout:100000});
 await tab.waitForFunction(()=>globalThis.river?.ready,null,{timeout:86000})
}
try{
 assert.deepEqual(await empty(),[0,0]);
 await key('e');await key('e');
 assert.equal(await tab.evaluate(()=>river.who.kept.bookPage),2);
 assert(await tab.evaluate(()=>{
    const r=river.who;
    return r.place(river.aim(72.749,4.971,30.908,72.301,3.949,31.853,33,.234))
 }));
 await key('e');assert(await tab.evaluate(()=>river.who.kept.borrowed));
 await guide();
 assert.match(await at('#guideWhere').textContent(),/FOGLIGHT/);
 await shot('at-desk');
 await at('#walkKeys summary').click();assert(await at('#walkKeys dl').isVisible());await at('#walkKeys summary').click();
 const [download]=await Promise.all([tab.waitForEvent('download',{timeout:5000}),at('#saveWalk').click()]);
 const filename=download.suggestedFilename();
 assert.match(filename,/^Tidefall-Day2-\d{4}\.json$/);
 const tmp=path.join(dir,filename);
 await download.saveAs(tmp);
 const bytes=fs.readFileSync(tmp);
 assert.equal(String(bytes),await state());
 const data=JSON.parse(bytes);
 assert.equal(data.kept.bookPage,2);assert(data.kept.borrowed);
 assert.deepEqual(await empty(),[0,0]);
 await shot('saved');
 const mobile={width:390,height:844};
 await fresh(mobile,'?seed=331&at=1169#sedge-song');
 assert.deepEqual(await empty(),[0,0]);
 await tab.evaluate(()=>river.time.rate=24);
 await guide();const freshWalk=await state();
 assert.equal(JSON.parse(freshWalk).kept.bookPage,undefined);
 assert.match(await at('#guideWhere').textContent(),/MIRROR LAKE/);
 await shot('mobile-guide');
 const file=buffer=>({name:filename,mimeType:'application/json',buffer});
 for(const f of [Buffer.alloc(0),Buffer.alloc(16385),Buffer.from('not a file'),bytes.subarray(1),Buffer.from(String(bytes).replace('"bookPage":2','"bookPage":9'))])await invalid(file(f));
 await shot('rejected');
 await select(tmp);await see('#walkPreview');assert.equal(await state(),freshWalk);
 assert.match(await at('#walkPlace').textContent(),/借阅处.+2 日/);assert.equal(await at('#titles').isVisible(),false);
 await shot('mobile-preview');
 await key('Escape');assert.equal(await state(),freshWalk);assert(await at('#guide').isVisible());
 await select(tmp);await see('#walkPreview');await at('#leaveWalk').click();assert.equal(await state(),freshWalk);
 await select({...file(bytes),name:'散步'.repeat(32)+'.json'});await see('#walkPreview');
 report.sizes=[];
 for(const w of [320,390,912]){
    await tab.setViewportSize({width:w,height:w===320?570:800});
    const dims=await shape();report.sizes.push(dims);
    assert(dims[0]<w&&dims[1]===dims[2])
 }
 await at('#leaveWalk').click();
 await tab.setViewportSize({width:1280,height:800});await select(tmp);await see('#walkPreview');await shot('preview');
 await at('#resumeWalk').click();
 await tab.waitForFunction(()=>river.active===''&&river.who.kept.borrowed,null,{timeout:6000});
 const restored=JSON.parse(await state());
 assert(Math.abs(restored.t-data.t)<.3);
 assert.deepEqual(restored.kept,data.kept);
 assert.deepEqual(restored.pose,data.pose);
 assert.equal(await tab.evaluate(()=>river.time.rate),1);
 assert.deepEqual(await empty(),[0,0]);await shot('restored');
 await key('e');
 assert.match(await at('#toast').textContent(),/十七页/);
 await key('Digit1');await key('f');await guide();
 assert(await tab.evaluate(()=>river.who.airborne));
 await at('#saveWalk').click();await see('#walkStatus[data-error]');
 await select(tmp);await see('#walkPreview');await at('#resumeWalk').click();await see('#walkStatus[data-error]');
 assert(await tab.evaluate(()=>river.who.airborne));await key('Escape');await key('f');
 assert(!await tab.evaluate(()=>river.who.airborne));
 await fresh(mobile,'?seed=101&at=996#origin');await guide();
 await invalid(file(bytes));assert.match(await at('#walkStatus').textContent(),/天气/);
 assert.deepEqual(await empty(),[0,0]);
 report.result={filename,bytes:bytes.length,place:restored.pose.level,borrowed:restored.kept.borrowed,page:restored.kept.bookPage,empty:await empty()};
 console.log(report.result,report.sizes);
 assert.deepEqual(report.issues,[])
}finally{await finish()}

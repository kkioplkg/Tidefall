import {start} from './look.mjs';
import {stops} from './salon.js';
import assert from 'node:assert/strict';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p,report,finish}=await start('transfer-title','?seed=331&at=735#quay');
try{
 const result=[];
 for(const stage of ['quay','ferry','inner','summit']){
    const pose=stops[stage];
    const act=await p.evaluate(([stage,s])=>{
       const r=river.who;
       if(river.state==='title')river.start('resume',false);
       if(s){
          const level=stage==='summit'?'summit':'glass';
          if(!r.place({...s,fov:57,b:0,shift:.45},level,s.h))throw Error('approach '+stage)
       }else if(!river.travel(stage))throw Error(stage);
       return r.action()?.code
    },[stage,pose]);
    assert.ok(act,stage);
    await p.keyboard.press('e');
    // Interrupt on a frame when the fade actually covers the canvas.
    await p.waitForFunction(()=>{
       if(Number(document.getElementById('wash').style.opacity)<.935)return false;
       document.getElementById('guideBtn').click();return true
    },null,{timeout:6500});
    await p.click('#titles');
    await p.waitForFunction(()=>river.state==='title'&&!river.active);
    const status=await p.evaluate(()=>{
       const mask=document.getElementById('wash');
       return [river.who.fade,+getComputedStyle(mask).opacity,document.getElementById('start').hidden]
    });
    result.push([stage,act,...status]);
    assert.deepEqual(status,[0,0,false],stage+' left the title obscured');
    await p.click('#blue');await p.waitForFunction(()=>river.state==='play'&&!river.active);
    assert.equal(await p.evaluate(()=>river.who.mode),'walk')
 }
 const controls=await p.evaluate(()=>{
    const r=river.who,labels=[];
    const step=n=>{for(let i=0;i<n&&r.rowing;i++)r.update(1/60,i/60,0,1)};
    const label=()=>{
       river.open('guide');labels.push(document.getElementById('nearby').textContent);river.close()
    };
    river.time.jump(852);
    if(!r.place({x:-614.737,z:-122.0806,a:0,b:0,fov:70,shift:.491})||r.use()!=='borrow')throw Error('01');
    label();step(485);label();r.use();label();
    r.update(1/60,9,0,0);step(25);label();
    river.time.jump(1211);step(1);label();
    if(r.use()!=='moor'||r.rowing||r.p.place!=='slip')throw Error('return');
    river.time.jump(852);r.use();step(94);river.time.jump(1211);step(1);label();
    if(r.use()!=='moor'||r.rowing)throw Error('early return');
    return labels
 });
 const match=[/取消/,/用 W 和 S/,/继续划/,/用 W 和 S/,/直接靠岸/,/直接靠岸/];
 controls.forEach((line,i)=>assert.match(line,match[i]));
 for(const i of [0,4,5])assert.doesNotMatch(controls[i],/用 W 和 S|继续划/);
 report.rowing=controls;console.log(controls);
 report.transfers=result;assert.deepEqual(report.issues,[]);console.log(result)
}finally{await finish()}

// Use real keyboard, pointer and focus restoration on the offline build.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:t,report,finish}=await start('upper-keys','?seed=331&at=1169#summit-lens',{hasTouch:true});
try{
 const until=f=>t.waitForFunction(f,null,{timeout:32000});
 const press=key=>t.keyboard.press(key);
 const here=await t.evaluate(()=>[river.who.action()?.code,river.who.save(),river.who.kept.bearings]);
 assert.equal(here[0],'summit.scope');assert(!here[2]);
 await press('KeyE');await until(()=>!document.getElementById('aimScope').hidden);
 const f=await t.evaluate(()=>river.who.p.fov);
 await t.mouse.move(382,321);await t.mouse.wheel(0,-118);
 await t.waitForFunction(a=>river.who.p.fov<a,f);
 const z=await t.evaluate(()=>river.who.p.fov);
 await press('KeyZ');
 // Wait for the final frame of the pan before comparing pinch angles.
 await until(()=>Math.abs(river.who.p.fov-7.2)<1e-10&&river.model.game.taken?.moon);
 const pointed=await t.evaluate(()=>[river.who.p.a,river.who.p.b]);
 assert(Math.abs(pointed[0]+.26)<.003&&Math.abs(pointed[1]-.299)<.003);
 await t.setViewportSize({width:390,height:844});
 await until(()=>innerWidth===390&&river.frame>5);
 const b=await t.locator('#aimScope').boundingBox();
 assert(b.x>=0&&b.y>=0&&b.x+b.width<=390&&b.y+b.height<=844);
 const input=await t.context().newCDPSession(t);
 const fingers=(type,...xs)=>input.send('Input.dispatchTouchEvent',{type,touchPoints:xs.map((x,i)=>({x,y:414,id:i+1}))});
 await fingers('touchStart',139,251);await fingers('touchMove',158,232);
 await until(()=>river.who.p.fov>9&&river.who.p.fov<13);
 await fingers('touchMove',83,301);await until(()=>river.who.p.fov===6);
 await fingers('touchEnd');
 assert.deepEqual(await t.evaluate(()=>[river.who.p.a,river.who.p.b]),pointed);
 await t.locator('#aimScope').tap();
 await until(()=>!river.model.game.taken?.moon&&Math.abs(river.who.p.fov-25.5)<1e-10);
 await press('KeyZ');await press('ArrowRight');
 await t.mouse.move(176,439);await t.mouse.down();await t.mouse.move(217,450,{steps:3});await t.mouse.up();
 const a=await t.evaluate(()=>[river.who.p.a,river.frame]);
 await t.waitForFunction(f=>river.frame>=f+4,a[1]);
 const after=await t.evaluate(()=>river.who.p.a);
 assert(Math.abs(a[0]-after)<.00001&&Math.abs(after-pointed[0])>.008);
 await press('KeyE');await until(()=>river.who.mode==='walk'&&document.getElementById('aimScope').hidden);
 assert.deepEqual(await t.evaluate(()=>river.who.save()),here[1]);
 await t.setViewportSize({width:960,height:600});
 await press('Digit1');await until(()=>river.who.kept.bearings?.origin);
 await press('Digit5');await until(()=>river.who.kept.bearings?.park);
 await press('Digit4');await until(()=>river.who.action()?.code==='glass.origin');
 await press('KeyE');await until(()=>river.model.game.taken?.id==='glass.origin');
 await press('Escape');await until(()=>river.who.mode==='walk'&&!river.model.game.taken);
 report.result={f,z,pointed,after,...await t.evaluate(()=>({standing:river.who.p.fov,visits:river.who.kept.bearings}))};
 assert.deepEqual(report.result.visits,{origin:true,park:true});
 assert(!report.issues.length);
 console.log(report.result)
}finally{await finish()}

import assert from 'node:assert/strict';
import {quayTake,seconds} from './quay-sound.js';
import {start} from './look.mjs';
import {home} from './layout.js';
const rate=24000;
const [l,r]=quayTake(rate);
let peak=0,delta=0;
const power=Array(seconds).fill(0);
for(let i=0;i<l.length;i++){
 assert.ok(Number.isFinite(l[i]+r[i]));
 peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]));
 power[Math.floor(i/rate)]+=l[i]*l[i]+r[i]*r[i];
 delta+=(l[i]-r[i])**2
}
assert.equal(l.length,rate*9);
assert.ok(peak>.31&&peak<.5&&delta>1&&power.every(x=>x>.001));
assert.deepEqual(quayTake(rate)[0],l);

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish,dir}=await start('quay','?seed=331&at=2174#sound');
try{
 const reader=[-490.9725,4.962,-1067.2656,-489.9003,4.445,-1067.889,51,0.373],rowan=[-489.8889,4.962,-1065.8508,-488.0592,4.646,-1067.0285,44,0.521];
 const desk=[87.121,9.224,27.725,87.646,8.244,26.899,49,0.471],cards=[-487.8974,4.962,-1062.5767,-484.2586,5.052,-1064.7645,75,0.56];
 const move=(pose,code)=>tab.evaluate(({pose,code})=>{
    const {who,aim}=river;
    if(!who.place(aim(...pose)))throw Error(pose.slice(0,3)+' / '+river.ground.reason);
    const act=who.action();
    if(act?.code!==code)throw Error('Expected '+code+' got '+act?.code+' / '+who.p.place);
    return who.p.place
 },{pose,code});
 const press=(s='e')=>tab.keyboard.press(s);
 const until=async fn=>tab.waitForFunction(fn,null,{timeout:18000});
 const mark=async name=>{
    if(process.env.TF_ARCHIVE_SHOTS)await tab.screenshot({path:dir+'/'+name+'.jpg',quality:93})
 };
 const pose=await tab.evaluate(({rowan,cards})=>{
    const {who,ground,draw,aim,model:{game:g}}=river;
    const A=g.quayArchive,{F,person}=A;
    const assert=(ok,msg)=>{if(!ok)throw Error(msg+' / '+ground.reason)};
    assert(!river.sound.active&&river.sound.elapsed<0,'muted');
    assert(who.place(aim(...rowan)),'reach desk');
    const [x,z]=F.at(-3.968,-4.127);
    const shifts=[];
    const check=(m,v)=>{
       draw(aim(...rowan),m,12);
       const stood=ground.probe(x,z,'street',3.24)==null;
       const seen=person.root.visible;
       shifts.push([m,seen,stood]);
       assert(stood===v&&seen===v&&person.awake===v,'duty '+JSON.stringify(shifts));
       person.root.updateWorldMatrix(true,true);
       person.root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite),o.name))
    };
    check(509,false);check(510,true);check(773,true);check(774,false);
    assert(who.place({...aim(...rowan),x,z}),'empty counter');
    check(847,false);
    assert(who.place(aim(...rowan)),'free room');
    check(847,true);check(1244,true);check(1245,false);
    assert(who.action().label.includes('末页'),'night story');who.use();
    assert(!who.kept.metRowan,'no invented meeting');
    assert(who.place(aim(...cards)),'shelves');
    for(let j=1;j<=3;j++)assert(who.use()==='echo'&&who.kept.echo===j,'three cards');
    check(2174,true);
    return shifts
 },{rowan,cards});
 await move(reader,'quay-listen');
 await press();
 assert.equal(await tab.evaluate(()=>river.sound.elapsed<0&&!river.who.kept.heardQuay),true);
 await move(rowan,'quay-rowan');
 await press();
 await until(()=>river.who.kept.metRowan);
 await mark('meeting');
 await move(reader,'quay-listen');
 await press('o');await until(()=>river.sound.active);
 await press();await until(()=>river.sound.elapsed>.2);
 const sweep=()=>tab.evaluate(()=>river.model.game.quayArchive.player.sweep.rotation.y);
 const a=await sweep();await tab.waitForTimeout(244);assert.notEqual(a,await sweep());
 await mark('listen');
 await press();await until(()=>river.sound.elapsed<0);
 await press();await until(()=>river.sound.elapsed>.04);
 await press('o');await until(()=>!river.sound.active&&river.sound.elapsed<0);
 await move(rowan,'quay-rowan');await press();
 await until(()=>river.who.kept.keptQuay);
 await move(reader,'quay-listen');await press('o');await press();
 await until(()=>river.sound.elapsed>.04);
 assert.equal(await move(desk,'quay-home'),'home');
 await until(()=>river.sound.elapsed<0&&river.model.game.quayArchive.copy.mark.visible);
 await press();
 await until(()=>river.sound.elapsed>.1&&river.model.game.quayArchive.copy.cursor.visible);
 await mark('desk');
 if(process.env.TF_ARCHIVE_SHOTS){
    await press('h');await tab.waitForTimeout(276);await mark('copy');await press('h')
 }
 // The real AudioBufferSource, including its onended cleanup.
 await until(()=>river.sound.elapsed<0&&!river.model.game.quayArchive.copy.cursor.visible);
 const near=(x,z,code)=>move([home.x+x,home.y+1.67,home.z+z,desk[3],desk[4],desk[5],56,.5],code);
 await near(3.722,1.756,'reading');await press();await until(()=>river.who.mode==='sit');
 await press();await until(()=>river.who.mode==='walk');
 await near(2.697,1.121,'curtains');
 await tab.evaluate(()=>river.who.kept.flower=true);
 await near(4.62,2.52,'keepsake');await press();
 await move(desk,'quay-home');await press();await until(()=>river.sound.elapsed>.04);
 await tab.evaluate(()=>river.titles());await until(()=>river.sound.elapsed<0);
 // Approaching the left end of the counter first works too.
 await tab.evaluate(()=>{river.start('resume',false);river.time.jump(2174)});
 await move(rowan,'quay-rowan');
 await tab.evaluate(()=>{
    river.who.kept.metRowan=river.who.kept.keptQuay=false;
    river.who.kept.heardQuay=true
 });
 await until(()=>river.model.game.quayArchive.person.root.visible);
 await press();
 await until(()=>river.who.kept.metRowan&&river.who.kept.keptQuay);
 report.archive={pose,peak,power,delta};
 assert.deepEqual(report.issues,[]);
 console.log('Archive OK',pose.length,'shifts incl. occupied return | three cards | two stops | home playback | chair, curtains, bouquet')
}finally{await finish()}

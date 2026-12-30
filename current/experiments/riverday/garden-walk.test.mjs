// The scenes below are on one continuous pavement. No special camera or
// script hooks are needed to reach the seed letter and the chart recorder.
import {start} from './look.mjs';
import {strolls} from './strolls.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:page,finish,report,dir}=await start('garden-walk','?still&seed=331');
try{
 const views=Object.fromEntries(Object.entries(strolls).filter(([s])=>/^(arbor|solar|passage)-/.test(s)));
 const {frames,...stats}=await page.evaluate(views=>{
    const {who:r,model:{game:g},draw,time,book}=river;
    const find=name=>g.scene.getObjectByName(name);
    const needle=find('Garden · daylight'),rail=find('RIVER GAUGE · carriage'),card=find('ARBOR · pressed flower');
    const ok=(b,m)=>{if(!b)throw Error(m)};
    const f={},turns=[];
    let t=7,events=0;
    const tick=(dt=.083,m=1169)=>{
       time.jump(m);
       draw(r.view(),m,t+=dt)
    };
    const capture=k=>f[k]=document.getElementById('world').toDataURL('image/jpeg',.966).split(',')[1];
    const place=k=>{ok(r.place(views[k][1]),'blocked '+k);tick()};
    const tap=label=>{
       const a=r.action();
       ok(a?.label.includes(label)&&r.use()===a.code,'expected '+label+' got '+a?.label);events++
    };
    const closed=book.write();
    for(const key in views){
       ok(r.place(views[key][1]),'unreachable '+key);
       const raw=book.write();book.read(raw);
       ok(book.write()===raw,'unstable bookmark '+key)
    }
    place('arbor-fold');
    ok(!card.visible,'unopened card');
    tap('纸袋');tick(.813);capture('reply');
    ok(card.visible&&card.position.y>5,'letter not raised');
    tap('放回');tick(1);
    ok(!card.visible,'card stuck');
    tap('纸袋');tick(.92);tick(10);
    ok(!card.visible&&r.action().label.includes('纸袋'),'card timer');
    tap('纸袋');tick(.86);
    place('solar-vases');
    ok(!card.visible,'paper followed visitor');
    tap('花瓶');
    for(let m of [0,360,720,1080,1440]){
       tick(.4,m);
       ok(needle.visible,'lost daylight hand');
       const angle=needle.rotation.z;
       ok(Math.abs(angle-(Math.PI-m%1440*Math.PI/720))<.0001,'dial '+m+' '+angle);
       turns.push(+angle.toFixed(4))
    }
    place('arbor-letter');tap('枝条');
    place('arbor-bench');
    const saved=book.write();tap('坐在橙树');tick();ok(r.mode==='sit','bench');
    capture('bench');
    ok(r.use()==='stand'&&book.write()===saved,'stand');
    place('passage-scroll');tap('借阅');
    place('passage-graph');tap('记录笔');
    tick(.041);
    const home=rail.position.x;
    tick(.918);const lo=rail.position.x;
    tick(2.882);capture('low');
    tap('停下');const paused=rail.position.x;tick(1.423);
    ok(rail.position.x===paused&&Math.abs(lo-paused)>.51,'brake');
    tap('记录笔');tick();tick(.918);
    for(let j=1;j<=44;j++){
       tick(7.2/44);
       const phase=j/44;
       const mark=.18+.38*Math.sin(12*phase)+.14*Math.sin(26*phase);
       const lift=rail.children[1].scale.y,depth=rail.children[2].scale.z;
       ok(Math.abs(rail.position.x-lo+2.066*phase)<1e-5&&
         Math.abs(lift-2.867+2.371+.41*Math.sin(mark))<1e-5&&
         Math.abs(depth+.786-1.322+.41*Math.cos(mark)+.009)<1e-5,'stylus drift '+j)
    }
    const distance=lo-rail.position.x;tick(1.37);
    ok(Math.abs(rail.position.x-home)<.001&&r.action().label.includes('走一遍'),'return');
    tap('记录笔');tick();tick(2);place('arbor-seat');
    ok(!rail.visible&&Math.abs(rail.position.x-home)<.001,'carriage reset');
    book.read(closed);
    return {views:Object.keys(views).length,events,turns,travel:+distance.toFixed(3),frames:f}
 },views);
 for(const [id,image] of Object.entries(frames))fs.writeFileSync(dir+'/'+id+'.jpg',Buffer.from(image,'base64'));
 report.checks=stats;
 assert.equal(stats.travel,2.066);
 assert.deepEqual(report.issues,[]);
 console.log(stats)
}finally{await finish()}

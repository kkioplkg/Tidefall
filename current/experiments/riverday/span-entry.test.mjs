import {start} from './look.mjs';
import {aim} from './lens.js';
import {arches} from './reach/span-views.js';
import {link} from './layout.js';
import {skim} from './reach/water-flight.js';
import assert from 'node:assert/strict';

process.env.HTML??='play/current.html';
process.env.WIDTH??='816';
const keys=Object.keys(arches);
const url=(k,site='bridge')=>'?seed=331&at=1169&perch='+k+'#'+site;
const {p,finish,report}=await start('span-arrivals',url(keys[0]));
try{
 const read=()=>p.evaluate(()=>{
    const {who:w}=river,{x,y,z,a,b,shift,fov}=w.p;
    return {air:w.airborne,pose:{x,y,z,a,b,shift,fov},place:w.p.place,minute:river.time.t,action:w.action()?.code}
 });
 const visit=async q=>{
    await p.goto(report.file+q,{timeout:90000});
    await p.waitForFunction(()=>window.river?.ready,null,{timeout:60000})
 };
 report.poses=[];
 for(const k of keys){
    if(k!==keys[0])await visit(url(k));
    const here=await read();
    assert.ok(here.air&&here.minute>=1169&&here.minute<1170,k+' '+JSON.stringify(here));
    for(const [field,value] of Object.entries(aim(...arches[k])))
       assert.ok(Math.abs(here.pose[field]-value)<1e-9,k+' '+field+' '+here.pose[field]+' vs '+value);
    if(k==='span-approach'){
       const [s,v]=link.uv(here.pose.x,here.pose.z);
       const advance=async (dist,slow=false)=>{
          if(slow)await p.keyboard.down('x');
          await p.keyboard.down('w');
          await p.waitForFunction(([x,z,d])=>Math.hypot(river.who.p.x-x,river.who.p.z-z)>=d,
             [here.pose.x,here.pose.z,dist],{timeout:28000});
          await p.keyboard.up('w');
          if(slow)await p.keyboard.up('x');
          const q=await read();
          const [a,b]=link.uv(q.pose.x,q.pose.z);
          assert.ok(q.air&&Math.abs(a-s)<.12&&Math.abs(q.pose.y-skim)<.001,JSON.stringify(q));
          return {depth:b,action:q.action}
       };
       const middle=await advance(34,true);
       assert.ok(Math.abs(middle.depth)<5&&middle.action!=='touchdown',JSON.stringify(middle));
       const far=await advance(57);
       assert.ok(Math.abs(far.depth)>18&&far.depth*v<0,JSON.stringify(far));
       report.crossing={approach:v,center:middle.depth,exit:far.depth}
    }
    await p.keyboard.press('f');
    const back=await read();
    assert.ok(!back.air&&back.place==='bridge'&&Math.hypot(back.pose.x+140.285,back.pose.z+555)<.01,k);
    if(k==='span-approach'){
       await p.keyboard.press('f');
       await p.keyboard.down('ControlLeft');
       await p.waitForFunction(h=>river.who.p.y<h+.35,back.pose.y,{timeout:8000});
       await p.keyboard.up('ControlLeft');
       assert.equal((await read()).action,'touchdown');
       await p.keyboard.press('e');
       assert.ok(!(await read()).air)
    }
    report.poses.push(k)
 }
 for(const q of [url('brass-house'),url('span-view','origin'),url('span-rise','plaza')]){
    await visit(q);assert.equal((await read()).air,false,q)
 }
 console.log(report.poses.length,'bridge arrivals and returns, 3 invalid pairs refused, W / X crossing, F / Ctrl / E landing',report.crossing)
}finally{await finish()}

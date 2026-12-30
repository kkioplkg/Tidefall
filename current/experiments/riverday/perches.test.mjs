import {start} from './look.mjs';
import {aim} from './lens.js';
import {balconies} from './reach/tower-views.js';
import {homeHours} from './sky-courts.js';
import {business} from './streetkit.js';
import assert from 'node:assert/strict';
process.env.HTML??='play/current.html';
process.env.WIDTH??='816';
const list=Object.entries(balconies);
const lit=m=>Array.from({length:30},(_,i)=>business(homeHours(i)))
   .filter(v=>m>=Math.floor(v/300)*5&&m<v%300*5).length;
assert.deepEqual([lit(1169),lit(1380),lit(0)],[12,3,0]);
const first=list[0][0];
const url=(k,place='plaza')=>'?seed=331&at=1169&perch='+k+'#'+place;
const {p,finish,report}=await start('public-perches',url(first));
try{
   const visit=async q=>{
      await p.goto(report.file+q,{timeout:90000});
      await p.waitForFunction(()=>window.river?.ready,null,{timeout:60000});
   };
   const poses=()=>p.evaluate(()=>{
      const {x,y,z,a,b,shift,fov}=river.who.p;
      return {air:river.who.airborne,pose:{x,y,z,a,b,shift,fov},
        floor:river.who.skyline.ceiling(x,z),minute:river.time.t}
   });
   report.views=[];
   for(const [key,v] of list){
      if(key!==first)await visit(url(key));
      const q=await poses();
      assert.ok(q.air&&q.pose.y>=q.floor&&q.minute>=1169&&q.minute<1170,key+' '+JSON.stringify(q));
      // Node and Chromium can round atan2 to adjacent doubles.
      for(const [field,value] of Object.entries(aim(...v)))
         assert.ok(Math.abs(q.pose[field]-value)<1e-10,key+' '+field);
      if(key==='brass-canopy'){
         const pin=await p.evaluate(()=>{
            const {who:r,map,marks}=river,at=id=>marks.find(m=>m.id===id);
            const guide=map.guidePath;
            const high=guide.get(r.p,at('north'));
            const origin=at('plaza').pose;
            const low=guide.get({...origin,y:origin.y+7.6},at('plaza'));
            document.getElementById('atlasBtn').click();
            document.querySelector('#links [data-mark="north"]').click();
            const info=document.querySelector('#description').textContent;
            document.querySelector('#pin').click();
            map.tick();
            return [high.txt,high.link,high.total,low.txt,low.arrow,info,
               document.querySelector('#heading span').textContent,
               document.querySelector('#intro').hidden]
         });
         assert.ok(pin[0].includes('水平 123 m · 上方 440 m')&&pin[0]===pin[6]);
         assert.equal(pin[1],null);assert.ok(pin[2]>450);
         assert.ok(pin[3].includes('正下方 8 m')&&pin[4]==='↓');
         assert.ok(pin[5].includes('水平 123 m · 上方 440 m')&&pin[7]);
      }
      await p.keyboard.press('f');
      const back=await poses();
      assert.ok(!back.air&&Math.hypot(back.pose.x+350,back.pose.z+1021,back.pose.y-4.91)<.01,key);
      if(key==='brass-canopy'){
         const again=await p.evaluate(()=>{
            river.map.tick();
            return document.querySelector('#heading span').textContent
         });
         assert.ok(again.includes('门厅')&&again.includes('梯'),again)
      }
      report.views.push({key,clearance:q.pose.y-q.floor})
   }
   for(const q of [url('constructor'),url('brass-house','origin'),url('brass-silk,200')]){
      await visit(q);assert.equal((await poses()).air,false,q)
   }
   console.log(report.views.length,'arrivals and returns, 3 rejected poses, 12 / 3 / 0 apartments lit')
}finally{await finish()}

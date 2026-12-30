// Reuse the resident's ground probes, lift interactions and frame
// subdivision. Only the heading is steered after choosing a departure.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {gardenFloor} from './garden-lift.js';
import {strolls} from './strolls.js';
import {home as H,meridian as M,road,eye} from './layout.js';

const groups={
 pier:'miette-front miette-approach miette-icon miette-left miette-basket miette-window miette-dawn miette-walk willow-window willow-map margot-toast pier-towel pier-tea inn-late inn-tea inn-third inn-room',
 origin:'linn-ledger linn-leaf linn-ten linn-twilight linn-register linn-teller linn-nightdesk home27-borrow home27-drop home27-before home27-through home27-notes home27-lounge home27-book home27-library home27-tide home27-tag home27-onion home27-chart home27-switch home27-lemon home27-laundry home27-spout home27-handrail home27-post home27-sill home27-stars home27-twilight home27-atlas home27-slope home27-pocket home27-kitchen home27-desk home27-tea willow-cat-close willow-bell willow-print willow-folio willow-nine inn-terrace foglight-room',
 plaza:'east-bloom east-two east-weekly east-homeward east-family east-note east-lantern east-mail east-clinic east-small east-north east-repair courtyard-24 east-length east-vale east-opal east-board'
};
const pace=process.env.TF_STEPS==='all'?[20,-20,30,-30,60,-60]:[30];
const focus=Object.entries(groups).flatMap(([to,keys])=>keys.split(' ').map(name=>({name,to})));
assert.equal(focus.length,75);
process.env.HTML??='play/current.html';
const {p:page,report,finish}=await start('door-routes','?still&seed=331');
try{
 await page.evaluate(points=>{
    const {who:r,ground:G,marks}=river,p=r.p,guide=river.guide();
    const {hypot,ceil,atan2,abs}=Math;
    const check=(ok,msg)=>{if(!ok)throw Error(msg)};
    let time=6;
    river.draw(r.view(),734,time);
    window.follow=({name,to,pose,standing},hz)=>{
       const key=name+' '+hz+' → '+(to||'local');
       const dt=1/abs(hz),fast=hz<0;
       const [title,v,level]=points[name]||[];
       if(!standing)check(pose?r.place(pose,pose.level,pose.h):r.place(v,level),key+' start');
       r.stop();
       const dist=a=>hypot(a.x-p.x,a.z-p.z);
       const nearby=marks.filter(m=>m.level===p.level).sort((a,b)=>dist(a.pose)-dist(b.pose));
       const goal=to?marks.find(m=>m.id===to):nearby.find(m=>dist(m.pose)>12)||nearby[0];
       const plan=guide.itinerary(p,goal);
       check(plan,key+' no route from '+p.place);
       const route={name,to:goal.id,hz,metres:0,rises:[],climb:0};
       let idle=0;
       for(let i=0;i<24000;i++){
          const q=guide.get(p,goal);
          if(q.done){
             route.metres=Math.round(route.metres*10)/10;
             return route
          }
          if(q.link&&r.action()?.code===q.link){
             route.rises.push(r.use());
             for(let j=0;j<ceil(25/dt)&&r.mode!=='walk';j++)r.update(dt,time+=dt,0,0);
             check(r.mode==='walk',key+' lift did not stop');
             continue
          }
          check(q.routed,key+' lost route near '+p.x+', '+p.z);
          p.a=atan2(p.x-q.target.x,p.z-q.target.z);
          const {x,z,h}=p,parts=ceil(dt/.027);time+=dt;
          const slow=fast&&q.d<1.746;
          for(let j=0;j<parts;j++)r.update(dt/parts,time,0,slow?.84:1,0,fast&&!slow);
          const step=hypot(p.x-x,p.z-z);
          idle=step<.001?idle+1:0;
          check(idle<14,key+' stalled at '+p.x+', '+p.z);
          check(step<=dt*9+.001&&abs(p.h-h)<.54,key+' discontinuity');
          check(G.probe(p.x,p.z,p.level,p.h)!=null,key+' no support');
          route.metres+=step;
          route.climb=Math.max(route.climb,abs(p.h-h));
          check(route.metres<plan.d*1.12+6,key+' detour')
       }
       throw Error(key+' took too long')
    }
 },strolls);
 const go=async (list,hz)=>{
    const out=[];
    for(let i=0;i<list.length;i+=12){
       const part=await page.evaluate(([items,f])=>items.map(item=>window.follow(item,f)),[list.slice(i,i+12),hz]);
       out.push(...part)
    }
    return out
 };
 report.doors=[];
 for(const hz of pace)report.doors.push(...await go(focus,hz));
 report.corners=[];
 for(const hz of [30,60]){
    report.corners.push(...await go([
       {name:'quay-rail',pose:{x:59.914,z:17.539,h:3.24,y:4.91,a:0,b:0,fov:64},to:'origin'},
       {name:'tea-table',pose:{x:-349.21,y:572.93,z:-1205.047,level:'glass',h:571.26,a:0,b:0,fov:64},to:'plaza'}
    ],hz))
 }
 assert(report.corners[1].rises.includes('glass'));
 report.local=await go(Object.keys(strolls).map(name=>({name})),30);
 const total=a=>Math.round(a.reduce((n,row)=>n+row.metres,0));
 console.log({focused:report.doors.length,corners:report.corners.length,local:report.local.length,metres:total(report.local)});
 // Find seats from the physical model. Visit each from the floor, use
 // both interactions, and start navigation exactly where the resident stood.
 const counts=await page.evaluate(({H,M,road,eye,thorough,gardenFloor})=>{
    const {model:{game:g},ground:G,who:r,marks}=river,p=r.p;
    const {abs,hypot,sin,cos,PI,atan2}=Math;
    const seats=g.sitting.map(s=>({s})).concat(g.willow.seats.map(s=>({s,flat:true})));
    const check=(ok,text)=>{if(!ok)throw Error(text)};
    check(G.probe(89.118,27.649,'street',H.y)==null,'sealed pocket behind the reading chair');
    function target(s,flat){
       if(flat||s.zone==='books')return 'origin';
       if(s.zone==='margot'||s.zone==='aurora')return 'pier';
       if(s.id.includes('Dune landing'))return 'ferry';
       if(s.id.includes('Sonnet'))return 'iris';
       if(p.level==='glass')return p.z< -1179?'glass':'north';
       if(p.level==='summit')return 'summit';
       if(p.level==='garden112')return 'glass';
       if(s.id.startsWith('seat.east'))return 'lift';
       const d=m=>hypot(m.pose.x-p.x,m.pose.z-p.z);
       if(s.id.startsWith('seat.skiff'))return d(marks.find(m=>m.id==='boathouse'))>8?'boathouse':'park';
       const next=marks.filter(m=>m.level===p.level).sort((a,b)=>d(a)-d(b));
       if(s.id.startsWith('bank'))return next[0].id;
       const near=next.find(m=>d(m)>10&&d(m)<d(next[0])+100)||next[0];
       return near.id==='clock'&&d(near)<3?'forum':near.id
    }
    function approach(){
       // Retain only positions with a real, reversible half-metre approach.
       for(let i=0;i<16;i++){
          const a=p.a+i*PI/8,b={x:p.x,z:p.z,h:p.h,level:p.level};
          for(let j=0;j<6;j++)G.step(b,.1*sin(a),.1*cos(a));
          if(hypot(b.x-p.x,b.z-p.z)<.48)continue;
          const dx=(p.x-b.x)/6,dz=(p.z-b.z)/6;
          for(let j=0;j<6;j++)G.step(b,dx,dz);
          if(hypot(b.x-p.x,b.z-p.z,b.h-p.h)<.005)return true
       }
       return false
    }
    const examples=[];
    const tick=(minute,t)=>{river.time.jump(minute);g.camera.position.set(p.x,p.y,p.z);
       g.tick(g.calendar.sample(minute),t,1)};
    for(const {s,flat} of seats){
       const X=flat?H.x+s.x:s.x,Z=flat?H.z+s.z:s.z;
       const h=s.zone==='garden112'?gardenFloor:flat?H.y:s.y>580?M.roof:s.y>512?M.lounge:s.zone==='aurora'?g.inn.levels[1]:road;
       const level=h===gardenFloor?'garden112':h===M.roof?'summit':h===M.lounge?'glass':'street';
       const candidates=[];
       function add(x,z){candidates.push({x,z,h,y:h+eye,level,a:atan2(x-X,z-Z),b:0,shift:.5,fov:65})}
       if(flat){const q=g.willow.prompt(s.x,s.z);if(q?.reach)add(H.x+q.reach[0],H.z+q.reach[1])}
       for(const radius of [1.04,.76,1.36,1.72,2.08,.438]){
          for(const j of [0,8,-8,16,4,-4,12,-12,2,-2,6,-6,10,-10,14,-14,1,-1,3,-3,5,-5,7,-7,9,-9,11,-11,13,-13,15,-15]){
             const a=s.a+PI+j*PI/16;add(X+radius*sin(a),Z+radius*cos(a))
          }
       }
       const angles=[];
       for(const t of [734,225,990,1200,460]){
          if(!candidates.some(v=>r.place(v,level,h)))continue;
          tick(t,12);if(s.available&&!s.available())continue;
          for(const v of candidates){
             if(angles.some(u=>hypot(u.x-v.x,u.z-v.z)<.887))continue;
             if(!r.place(v,level,h)||r.action()?.code!==s.id||!approach())continue;
             angles.push({...v,h:p.h,y:p.y});
             if(angles.length===(thorough?3:1))break
          }
          if(angles.length){for(const pose of angles)examples.push({pose,t,s,flat});break}
       }
       check(angles.length,s.id+' has no reachable seat')
    }
    window.leaveSeat=i=>{
       const {s,flat,t,pose}=examples[i];
       check(r.place(pose,pose.level,pose.h),s.id+' start');tick(t,12);
       check(r.use()===s.id&&r.mode==='sit'&&g.taken===s,s.id+' sit');
       tick(t,18);
       check(r.use()==='stand'&&r.mode==='walk'&&!g.taken,s.id+' stand');
       tick(t,19);
       check(hypot(p.x-pose.x,p.z-pose.z,p.h-pose.h)<.01,s.id+' displaced');
       return window.follow({name:s.id,to:target(s,flat),standing:true},30)
    };
    return {chairs:seats.length,starts:examples.length}
 },{H,M,road,eye,gardenFloor,thorough:pace.length>1});
 report.seats=[];
 for(let i=0;i<counts.starts;i+=9)
    report.seats.push(...await page.evaluate(([i,n])=>Array.from({length:n},(_,j)=>window.leaveSeat(i+j)),[i,Math.min(counts.starts-i,9)]));
 console.log(counts,'metres',total(report.seats));
 assert.deepEqual(report.issues,[]);
}finally{await finish()}

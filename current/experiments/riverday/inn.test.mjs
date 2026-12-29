import assert from 'node:assert/strict';
import fs from 'node:fs';
import {start} from './look.mjs';
import {note} from './inn-letter.js';
import {readFileSync} from 'node:fs';
const original=readFileSync(new URL('../../../legacy/src/aurora-letter.js',import.meta.url),'utf8');
assert.deepEqual(note,JSON.parse(original.match(/export const note=(\[.*?\]);/)[1].replaceAll("'",'"')));

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,dir,report,finish}=await start('aurora-inn','?still&seed=331');
try{
 await tab.evaluate(()=>river.model.resize(960,600,1));
 const out=await tab.evaluate(()=>{
    const {who:r,time,draw,aim,ground,model,cal}=river;
    const g=model.game,p=r.p;
    const {sin,cos,abs,hypot,PI}=Math;
    const K=g.inn.F;
    const at=(u,v)=>[K.x+u*cos(K.a)+v*sin(K.a),K.z-u*sin(K.a)+v*cos(K.a)];
    const action=()=>r.action()?.label;
    let t=0,length=0,highest=0;
    const events=[],shots=[];
    const check=(ok,s)=>{if(!ok)throw Error(s+' '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,action(),r.mode]))};
    function step(u=0,v=0,f=false){
       r.update(1/60,t+=1/60,u,v,0,f)
    }
    function walk(u,v){
       const [x,z]=at(u,v),d=hypot(x-p.x,z-p.z);
       let i=0;
       while(hypot(p.x-x,p.z-z)>.023&&i++<d*66+167){
          const last=p.h;
          p.a=Math.atan2(p.x-x,p.z-z);
          step(0,Math.min(.82,hypot(p.x-x,p.z-z)*3.87));
          highest=Math.max(highest,abs(p.h-last))
       }
       check(hypot(p.x-x,p.z-z)<.047,'walk '+[u,v]);
       length+=d;r.stop()
    }
    const doIt=s=>{check(action()?.includes(s),'interaction '+s);events.push(action());r.use()};

    function shot(key,m){
       const {draws,triangles}=draw(r.view(),m,t);
       const image=document.getElementById('world').toDataURL('image/jpeg',.93).split(',')[1];
       shots.push({key,image,draws,triangles,m})
    }
    function count(m){
       draw(r.view(),m,t);
       const n=g.inn.diners.filter(s=>s.root.visible).length;
       return [m,n,g.inn.pairs.filter(s=>s.root.visible).length,g.inn.clearing.present({m}),g.inn.clock]
    }
    const clothes=g.inn.diners.map(({root})=>root.getObjectByName('Nilo_Coat').geometry.attributes.color);
    check(new Set(clothes).size===6,'shared coat palette');
    const schedule=[];
    time.jump(1169);
    check(r.at('margot',true),'new pin');
    walk(-1.665,1.014);walk(-1.665,-1.243);check(p.place==='margot'&&r.shield,'restaurant');
    walk(.019,-1.243);walk(.019,-5.49);
    for(let m of [720,1169,1390,1425])schedule.push(count(m));
    doIt('手写菜单');
    walk(.019,-1.146);walk(-5.767,-1.146);walk(-5.767,-5.481);
    check(p.place==='innstairs'&&r.shield,'stairs');
    const halfway=r.save();check(r.load(halfway)&&p.place==='innstairs','load stairs');
    walk(-5.767,-9.631);walk(-1.584,-9.631);
    check(p.place==='aurora'&&r.shield,'tea');
    walk(-1.584,-5.411);walk(.019,-5.411);walk(1.416,-5.547);
    doIt('墙上的时间');walk(4.909,-5.537);doIt('旧箱子');
    walk(.023,-5.493);walk(.023,-2.75);walk(1.554,-2.75);walk(1.554,-1.046);
    check(g.inn.tables.length===6&&!g.sitting.some(s=>s.zone==='aurora'&&hypot(s.x-p.x,s.z-p.z)<1.665),'reserved chair');
    const saved=r.save();
    r.fly();check(!r.airborne,'indoor flight');
    doIt('明信片');check(r.mode==='postcard'&&r.kept.postcard,'card');
    for(let i=0;i<54;i++)step();
    check(g.inn.letter.phase===1,'finished turning');
    shot('postcard',1169);
    model.resize(390,800,1);shot('portrait',1169);model.resize(960,600,1);
    doIt('放回');check(r.mode==='walk'&&p.x===saved.x&&p.z===saved.z&&g.inn.letter.phase===0,'put it back');
    doIt('明信片');step(0,1);check(r.mode==='walk','move releases letter');r.stop();
    walk(1.554,-2.75);walk(.023,-2.75);walk(.023,-5.494);walk(-1.584,-5.494);walk(-1.584,-9.631);
    walk(-4.146,-9.631);walk(-4.146,-1.439);walk(-2.126,-1.439);
    check(p.place==='guestriver'&&r.shield,'room three');
    doIt('留言簿');
    const key=r.save();
    check(r.at('origin',true)&&r.load(key)&&p.place==='guestriver','restore bedroom');
    walk(-4.146,-1.439);walk(-4.146,-9.631);walk(-5.767,-9.631);walk(-5.767,-1.166);
    walk(-1.665,-1.166);walk(-1.665,2.141);check(p.place==='street'&&!r.shield,'street');
    check(r.load(saved),'restore tea');doIt('明信片');
    check(r.at('origin',true)&&r.mode==='walk'&&!g.inn.letter.phase,'leave by map');
    return {highest,length,events,shots,schedule}
 });
 const {shots,...data}=out;
 Object.assign(report,data);
 for(const {key,image,...a} of shots){
    fs.writeFileSync(dir+'/'+key+'.jpg',Buffer.from(image,'base64'));
    report.snapshots.push({key,...a})
 }
 console.log(JSON.stringify(data));
 assert.deepEqual(data.schedule,[[720,3,0,false,722],[1169,6,2,false,1171],[1390,1,0,true,1392],[1425,0,0,true,1427]]);
 assert(data.highest<.18);
 assert.deepEqual(report.issues,[])
}finally{await finish()}

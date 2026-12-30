// Run with Node alone for the validators. Set HTML to additionally check
// the compiled game in one offline browser. No localStorage or test files.
import assert from 'node:assert/strict';
import * as T from 'three';
import {makeWillow} from '../../migration/Homes/Willow/Willow.mjs';
globalThis.__TIDEFALL_REACH__=true;
globalThis.__TIDEFALL_WIND__=true;
const {resident}=await import('./resident.js');
const {keepsake,bookmarkLimit}=await import('./keepsake.js');
const {drawing}=await import('./tender.js');
const {frame}=await import('./mesh.js');
const {clock,calendar}=await import('./weather.js');
const {strolls}=await import('./strolls.js');

function fixture(props=[]){
 let resets=0;
 const rest=()=>resets++,noop=()=>{};
 const g={clock:clock(2174.25),calendar:calendar(331),ticks:[],props,upperProps:[],blocks:[],solids:[],list:[],
    seam:{pantry:0,surface:noop},brio:{},willow:makeWillow(T,{low:true}),northTea:{rest},linnPour:{rest},
    porticoes:[],bookshop:{register:{rest},inside:()=>false},flat:{lights:{clear(){delete g.kept.roomLights}}},
    cape:{land:()=>4},track:{at:noop,gate:noop},ferry:{park:noop},sitting:[],
    iris:{book:{release:noop},legal:()=>true,exposed:()=>false},add:()=>({visible:false})};
 g.brio.sketch=drawing(g,frame(0,0),3.24);
 const r=g.resident=resident(g);
 g.kept=r.kept;
 const book=keepsake(g);
 const tick=t=>{g.clock.jump(t);for(const f of g.ticks)f({t})};
 const evidence=()=>JSON.stringify([r.p,r.mode,g.clock.t,g.willow.state,g.kept,g.seam.pantry,
    r.ground.kind,r.ground.reason,g.brio.sketch.snapshot(),resets]);
 return {r,g,book,tick,evidence}
}


// Recompute the corruption check to exercise the semantic checks as well.
function altered(raw,edit){
 const data=JSON.parse(raw);
 delete data.check;edit(data);
 const s=JSON.stringify(data);
 let h=2166136261;
 for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
 data.check=(h>>>0).toString(16).padStart(8,'0');
 return JSON.stringify(data)
}

{
 const {r,g,book,tick,evidence}=fixture();
 const k=g.kept,home=g.willow.state,p=r.p,sketch=g.brio.sketch;
 const first=book.write();
 assert.deepEqual(book.inspect(first+'\n'),{name:'旧港桥',seed:331,t:2174.25});
 assert(r.at('willow',true));
 g.willow.setState({lamp:'off',unpacked:true,curtains:true});
 const lights=[0,1,2,1,0,-1,-2,-1],bays={origin:true,ship:true,park:true};
 Object.assign(k,{roomLights:lights,bearings:bays,northJar:2,lemonWatered:5106.5,
    flower:true,viaMorrow:true,keptQuay:true,heardQuay:true,metRowan:true,
    borrowed:true,shelved:true,returned:true,bookPage:2,ledger:true,seeds:7,news27:1,echo:3,
    six:2,brio:17,farmPear:true,farmDrawing:true});
 g.seam.pantry=2;
 tick(719);sketch.leave();tick(722);
 const waiting=book.write();
 assert.equal(JSON.parse(waiting).sketch,734);
 assert.equal(book.inspect(waiting).name,'柳岸公寓');

 tick(734);assert(sketch.ready);tick(402.5);k.pearPost=true;
 const seen=book.write();
 assert.equal(JSON.parse(seen).sketch,'posted');
 tick(8132.756);k.roomLights[2]=0;bays.farm=true;k.bookPage=3;
 const late=book.write();
 assert.equal(book.inspect(late).t,8132.756);
 const before=evidence();
 book.inspect(waiting);
 assert.equal(evidence(),before);

 const bad=[null, {}, false, first.slice(0,-1),first.replace('2174.25','2195.25'),
    first.replace('"seed":331','"seed":331,"seed":331'),first.replace('"t":2174.25','"t":1e309'),
    first.replace('"flower":false','"flower":true,"flower":false'),
    '['.repeat(8000)+']'.repeat(8000),'x'.repeat(bookmarkLimit+1),'灯'.repeat(6000)];
 for(const edit of [
    d=>d.seed++,d=>d.version++,d=>d.world+='x',d=>d.t=-1,d=>d.t=1e11,d=>d.t='712',
    d=>d.pose.x=-4900,d=>d.pose.z=-21,d=>d.pose.h+=.5,d=>d.pose.level='glass',
    d=>d.pose.level='cape',d=>d.pose.y=77,d=>d.pose.shift=2,d=>d.pose.a=3.2,
    d=>d.pose.fov=15,d=>d.home.unpacked=1,d=>d.home.lamp='maybe',d=>d.home.extra={},
    d=>d.kept.gift=true,d=>d.kept={...d.kept,['__proto__']:{gift:true}},
    d=>delete d.kept.postcard,d=>d.kept.flower=1,d=>d.kept.keptQuay=true,
    d=>d.kept.viaMorrow=true,d=>d.kept.shelved=true,d=>d.kept.ledger=1,d=>d.kept.bookPage=4,
    d=>d.kept.roomLights=[0],d=>d.kept.roomLights=Array(8).fill(3),d=>d.kept.seeds=8,
    d=>d.kept.bearings={ship:1},d=>d.kept.bearings={night:true},d=>d.kept.northJar=4,
    d=>d.kept.lemonWatered=-1,d=>d.kept.brio=2.1,d=>d.kept.farmDrawing=true,
    d=>d.kept.pearPost=true,d=>d.sketch=2175,d=>d.sketch='posted'
 ])bad.push(altered(first,edit));
 bad.push(altered(waiting,d=>d.sketch=721),altered(waiting,d=>d.kept.pearPost=true));
 for(const text of bad){
    assert.throws(()=>book.inspect(text));
    assert.throws(()=>book.read(text));
    assert.equal(evidence(),before)
 }
 assert.equal(({}).gift,undefined);
 // Even an empty parking spot should not strand the walker when a
 // delivery vehicle reappears. A rejected preview must not move the prop.
 const prop={x:0,z:1.291,r:1,away:true},parking=fixture([prop]);
 assert(parking.r.at('origin',true));
 assert.throws(()=>parking.book.write(),/落脚/);
 assert(parking.r.at('willow',true));
 const old=parking.evidence();
 assert.throws(()=>parking.book.inspect(first),/落脚/);
 assert.throws(()=>parking.book.read(first),/落脚/);
 assert.equal(parking.evidence(),old);assert(prop.away);
 for(const mode of ['water','rowing','lift','transfer']){
    const moving=keepsake({...g,resident:{mode}});
    assert.throws(()=>moving.write(),/靠岸|电梯/);
    assert.throws(()=>moving.read(first),/靠岸|电梯/);
    assert.equal(evidence(),before)
 }
 book.read(waiting);
 assert.equal(k.roomLights,lights);assert.equal(k.bearings,bays);
 assert.deepEqual(JSON.parse(book.write()),JSON.parse(waiting));
 assert.equal(sketch.ready,false);tick(733.98);assert(!sketch.ready);tick(734);assert(sketch.ready);
 book.read(seen);tick(90);assert(sketch.ready&&k.pearPost);
 book.read(first);
 assert.equal(g.kept,k);assert.equal(r.kept,k);assert.equal(g.willow.state,home);assert.equal(r.p,p);
 assert.equal(sketch.snapshot(),null);assert.equal(g.seam.pantry,0);assert(!('northJar' in k));
 assert.deepEqual(JSON.parse(book.write()),JSON.parse(first));
 for(const n of [0,1,2,3]){
    k.northJar=g.seam.pantry=n;
    const jar=book.write();book.read(first);book.read(jar);
    assert.equal(k.northJar,n);assert.equal(g.seam.pantry,n)
 }
 book.read(late);
 assert.deepEqual(JSON.parse(book.write()),JSON.parse(late));
 r.at('origin',true);r.fly();
 assert.equal(r.mode,'air');
 const flight=evidence();
 assert.throws(()=>book.write(),/飞行/);
 assert.throws(()=>book.read(late),/飞行/);
 assert.equal(evidence(),flight);
 console.log('keepsake: '+bad.length+' rejected inputs, no mutation; time, standing, home, contacts, books, pantry and BRIO OK')
}

if(process.env.HTML){
 const {chromium}=await import('playwright-core');
 const {pathToFileURL}=await import('node:url');
 const browser=await chromium.launch({channel:process.env.BROWSER||'chrome',headless:true,
    args:['--enable-gpu','--mute-audio']});
 try{
    const page=await browser.newPage({offline:true,viewport:{width:640,height:400}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(process.env.HTML).href+'?still&seed=331',{timeout:90000});
    await page.waitForFunction(()=>window.river?.ready,null,{timeout:90000});
    // Five 04d poses against stonework, then nine 03c street poses on
    // the footprint of the new planters, drawer and bench.
    const old=fixture().book.write();
    const prior=[
       [-426.60989,-1180],[-426.60182,-1176.893],[-350,-1241.93682],
       [-294.822,-1241.93682],[-420.51014,-1235.88542],
       [-427.112,-1216.1889],[-427.112,-1212.1609],[-427.241,-1214.1749],
       [-427.081,-1207.961],[-427.118,-1210.078],[-427.118,-1205.844],
       [-427.118,-1201.938],[-399.047,-1242.426],[-411.309,-1242.426]
    ].map(([x,z])=>altered(old,d=>{
       Object.assign(d.pose,{x,z,h:3.24,a:-.76,b:-.21,fov:63,shift:.56,level:'street'});
       Object.assign(d.kept,{flower:true,borrowed:true,bookPage:2,seeds:7});
       d.home.curtains=true
    }));
    const blocked=altered(prior[0],d=>{d.pose.x=-425.75});
    const result=await page.evaluate(({stops,prior,blocked})=>{
       const {book,model,who:r,time,aim,draw,marks}=river;
       const g=model.game,k=r.kept,p=r.p;
       const check=(ok,line)=>{if(!ok)throw Error(line+' @ '+JSON.stringify([p.place,r.mode,r.action()?.label,time.t]))};
       const at=id=>check(r.at(id,true),id);
       const land=(x,z,y=4.91,level='street')=>check(r.place(aim(x,y,z,x-.32,y-.8,z+.828,59,.48),level),'place '+[x,z]);
       let elapsed=12,events=0;
       function step(t=time.t,dt=.32){
          time.jump(t);draw(r.view(),t,elapsed+=dt)
       }
       function use(s){
          const a=r.action();
          check(a?.label.includes(s)&&r.use()===a.code,'action '+s);events++
       }
       function round(id){
          const raw=book.write(),pose=JSON.stringify(r.save());
          check(book.inspect(raw).name.length>0,'preview '+id);
          at('origin');book.read(raw);
          check(JSON.stringify(r.save())===pose&&r.mode==='walk','round trip '+id)
       }
       const fresh=book.write();
       for(const raw of prior){
          const before=book.write(),preview=book.inspect(raw);
          check(before===book.write()&&preview.name.includes('原位旁'),'preview');
          book.read(raw);
          const pose=JSON.parse(raw).pose;
          check(Math.hypot(p.x-pose.x,p.z-pose.z)<=1.601&&p.h===pose.h&&p.a===pose.a,'relocation');
          check(p.b===pose.b&&p.fov===63&&k.flower&&k.borrowed&&k.seeds===7&&k.bookPage===2&&
             time.t===2174.25&&g.willow.state.curtains,'memory');
          const moved=book.write();
          book.read(moved);check(book.write()===moved,'second restore changed position')
       }
       const before=book.write();
       let refused=false;
       try{book.read(blocked)}catch{refused=true}
       check(refused&&book.write()===before,'inside old wall');
       book.read(fresh);
       for(const mark of marks){at(mark.id);round(mark.id)}
       for(const [id,[,pose,level]] of Object.entries(stops)){
          check(r.place(pose,level),id);round(id)
       }
       at('origin');step(2174);check(!k.bearings,'camera visits');
       g.exploring=()=>true;at('park');step();g.exploring=()=>false;
       check(k.bearings?.park,'walk visit');

       // Two separate registers, an actual loan, the shelf and its return.
       land(72.749,30.908);step(600);use('借一本');
       land(74.679,29.102);step();use('借书登记簿');use('借书登记簿');
       land(-592.3396,-83.3118);use('船屋的登记簿');
       land(74.679,29.102);const pageTwo=book.write();
       check(book.inspect(pageTwo).name.includes('借阅处'),'reading room preview');
       use('借书登记簿');step();
       const {turn,spread}=g.bookshop.register;
       check(turn.visible,'mid-turn');book.read(pageTwo);step();
       check(k.ledger&&k.bookPage===2&&spread[2].visible&&!turn.visible,'settled second page');
       function flat(id,x,z){
          const item=g.flat.things.find(o=>o.id===id);
          check(r.place(aim(83.78+x,9.224,26.1+z,83.78+item.x,7.554+item.y,26.1+item.z)),id);
          step(2174);check(r.use()===id,id)
       }
       flat('letters-home',-1.193,5.812);step();
       const shelf=book.write();
       land(73.45,24.66);use('归还');check(!k.borrowed&&k.returned,'return');
       book.read(shelf);step();check(g.linnBook.visible&&k.borrowed&&k.shelved&&!k.returned,'shelf');
       flat('lemon-pot',3.52,-1.32);step(2174,1.53);
       check(g.linnPour.run.visible,'watering');
       const pot=book.write();book.read(pot);step();
       check(!g.linnPour.run.visible&&g.linnPour.wet.visible,'wet soil without replay');

       // The recipe has a first-read state distinct from taking the jar.
       const jam=g.seam.lots[7].F.at(1.255,-2.412),counter=g.brio.G.at(.41,2.357);
       land(...jam);step();use('食谱');const recipe=book.write();use('带一罐');
       land(...counter);step();use('果酱换一份面包');const bread=book.write();
       book.read(recipe);use('带一罐');check(g.seam.pantry===1,'jar pickup');
       book.read(bread);check(g.seam.pantry===2,'bread pickup');
       land(...jam);use('放在');check(k.northJar===3,'kitchen');
       land(-917.117,-162.474);step(719);use('挑一只');
       land(...counter);step();use('像飞船的梨');
       const due=book.write();
       step(734);use('黄油箱下面的画');check(k.pearPost,'posted sketch');
       book.read(due);step(733.98);check(!g.brio.sketch.ready&&!k.pearPost,'too early');
       step(734);check(g.brio.sketch.ready,'due sketch');
       step(913);use('黄油箱下面的画');check(k.pearPost&&r.action().label.includes('歇业牌'),'posted after hours');

       // Active views always come back to their safe standing point.
       const tea=g.stories.find(o=>o.id==='glass.tea');
       land(tea.x,tea.z+.898,572.93,'glass');step();use('薄荷茶');step(time.t,.5);
       const stream=g.scene.getObjectByName('North · pouring');
       check(stream.visible,'infusion');book.read(book.write());step();
       check(!stream.visible&&r.action()?.label.includes('薄荷茶'),'cup reset');
       const scope=g.sitting.find(o=>o.id==='summit.scope');
       land(scope.x-.56,scope.z+.841,585.11,'summit');step(1169);
       const stand=r.save();use('望远镜');r.zoom(6);
       const glass=book.write();
       let rejected=false;
       try{book.read(glass.slice(0,-1))}catch{rejected=true}
       check(rejected&&r.mode==='sit'&&g.taken===scope&&p.fov===6,'rejected while looking');
       book.read(glass);
       check(!g.taken&&r.mode==='walk'&&JSON.stringify(r.save())===JSON.stringify(stand),'leave telescope');
       const [x,z]=g.inn.F.at(1.554,-1.046);
       land(x,z,g.inn.levels[1]+1.67);use('明信片');
       book.read(book.write());check(!g.inn.letter.phase&&k.postcard&&r.mode==='walk','postcard');
       check(k.bearings?.park&&g.kept===k&&r.p===p,'shared state');
       book.read(fresh);step();
       check(!k.bearings&&!k.borrowed&&!k.bookPage&&!k.ledger&&!('northJar' in k)&&
          !k.postcard&&!g.brio.sketch.ready&&g.seam.pantry===0,'earlier bookmark');
       check(!localStorage.length,'unexpected storage');
       return {marks:marks.length,views:Object.keys(stops).length,events,relocated:prior.length}
    },{stops:strolls,prior,blocked});
    assert.deepEqual(errors,[]);
    console.log('keepsake: offline game',result)
 }finally{await browser.close()}
}

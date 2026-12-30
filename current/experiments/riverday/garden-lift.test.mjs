// node current/experiments/riverday/garden-lift.test.mjs
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const url='?seed=331&at=1169#';
const {p,report,dir,finish}=await start('garden-lift',url+'garden-change');
const check=async f=>p.waitForFunction(f,null,{timeout:18000});
try{
 await check(()=>river.who.action()?.code==='gardenChange');
 await p.screenshot({path:dir+'/landing.jpg',quality:96});
 await p.keyboard.press('e');
 await check(()=>river.who.mode==='walk'&&river.who.p.level==='garden112');
 await check(()=>document.getElementById('keyFlight')?.hidden&&document.getElementById('moFlight')?.hidden);
 await p.keyboard.press('f');
 assert(await p.evaluate(()=>!river.who.airborne&&river.who.shield===1));
 await p.keyboard.press('/');
 await check(()=>!document.querySelector('#guide').hidden);
 const help=await p.locator('#nearby').textContent();
 assert.match(help,/148/);report.help=help;
 await p.keyboard.press('Escape');
 await p.keyboard.press('m');
 await p.locator('#links [data-mark="plaza"]').click();
 const tip=await p.locator('#description').textContent();
 assert.match(tip,/乘梯 2 次/);report.distance=tip;
 await p.locator('#pin').click();
 await check(()=>!document.querySelector('#heading').hidden);
 await p.keyboard.down('s');
 await check(()=>river.who.action()?.code==='garden112');
 await p.keyboard.up('s');
 await p.keyboard.press('e');
 await check(()=>river.who.mode==='walk'&&river.who.p.level==='glass');
 await p.keyboard.press('m');
 await p.locator('#links [data-mark="park"]').click();
 await p.locator('#travel').click();
 await check(()=>river.who.p.level==='street'&&river.who.p.z>-200);
 await p.goto(report.file+'?seed=331&at=1169&entry=garden112#garden112');
 await p.waitForFunction(()=>window.river?.ready&&river.who.p.level==='garden112',null,{timeout:90000});
 await p.keyboard.press('l');
 await check(()=>river.time.t>1170);
 await p.keyboard.press('m');
 await p.locator('#links [data-mark="origin"]').click();
 await p.locator('#travel').click();
 await check(()=>river.who.p.place==='rail');
 report.trip=await p.evaluate(()=>{
    const {who:r,model:{game:g},guide,ground,marks,book}=river,p=r.p,nav=guide(),M=-350,Z=-1180,h=429.448;
    const ok=(v,s)=>{if(!v)throw Error(s+' @ '+JSON.stringify([p.level,p.x,p.y,p.z,r.mode,r.action()?.code,ground.reason]))};
    const tick=n=>{for(let i=0;i<n;i++)r.update(1/60,now+=1/60)};
    const support=(u,v)=>ground.probe(M+u,Z+v,'garden112',h);
    const near=(x,y)=>Math.abs(x-y)<.0001,seatIds=[];
    let now=1;
    ok(r.at('garden112',true)&&near(p.h,h)&&near(p.y,h+1.67)&&!r.action(),'garden entry');
    ok(!r.load({...r.save(),h:3.24})&&near(p.h,h),'forged height');
    for(const [u,v] of [[12.08,38.3],[3,33],[21.1,34],[12.08,30.97]])ok(support(u,v)==null,'room edge');
    const beds=g.garden112||[];
    for(const a of beds)ok(ground.probe(a.x,a.z,'garden112',h)==null,'garden bed');
    ok(!r.place({...r.view(),z:Z+38.6},'garden112')&&r.p.level==='garden112','through glass');
    const drive=(u,v)=>{
       let n=0;
       while(Math.hypot(p.x-M-u,p.z-Z-v)>.076&&n++<340){
          r.glance(Math.atan2(p.x-M-u,p.z-Z-v)-p.a,0);
          r.update(1/60,now+=1/60,0,.82)
       }
       r.stop();tick(1);ok(n<340&&near(p.h,h),'stuck in room '+[u,v]);
    };
    drive(12.08,38.14);
    for(let i=0;i<44;i++)r.update(1/60,now+=1/60,0,1,0,true);
    r.stop();tick(1);
    ok(p.z-Z<38.27&&p.z-Z>38.12&&near(p.h,h),'window');
    const mark=id=>marks.find(m=>m.id===id);
    function walk(id,expect){
       const dest=mark(id),legs=nav.itinerary(p,dest);
       ok(legs&&legs.k===expect,'missing route to '+id);
       let idle=0,rides=0,metres=0;
       for(let i=0;i<3600;i++){
          const q=nav.get(p,dest);ok(q?.routed,'lost directions '+id);
          if(q.done){ok(rides===expect&&p.level===dest.level&&metres<=legs.d*1.12+6,'wrong destination');return}
          if(q.link&&r.action()?.code===q.link){
             const before=r.save();r.use();rides++;
             if(r.mode==='lift')r.use();
             else{
                tick(32);
                let refused=false;try{book.write()}catch{refused=true}
                ok(r.mode==='transfer'&&r.save().level===before.level&&refused,'in transit');tick(48)
             }
             ok(r.mode==='walk','landing');continue
          }
          const x=p.x,z=p.z;
          r.glance(Math.atan2(x-q.target.x,z-q.target.z)-p.a,0);
          for(let k=0;k<2;k++)r.update(1/60,now+=1/60,0,1);
          const d=Math.hypot(x-p.x,z-p.z);metres+=d;idle=d<.001?idle+1:0;
          ok(idle<14&&ground.probe(p.x,p.z,p.level,p.h)!=null,'obstruction '+id)
       }
       ok(false,'long route')
    }
    for(const [name,u,to,count]of [['lake',7.787,'summit',2],['quay',16.373,'plaza',2]]){
       ok(r.at('garden112',true),'arrive');
       drive(12.08,36.1);drive(u,36.1);
       const before=r.save(),file=book.write(),id='garden112.'+name;
       ok(r.use()===id&&r.mode==='sit'&&g.taken?.id===id,'sit '+name);
       ok(r.view().a*(name==='lake'?1:-1)>2&&r.view().b<0,'seat bearing');
       const saved=book.write();
       ok(saved===file&&book.inspect(saved).name.includes('空中花园'),'seated bookmark');
       ok(nav.itinerary(p,mark(to))?.k===2,'seated directions');
       r.fly();ok(!r.airborne&&r.mode==='sit','seated flight');
       ok(r.use()==='stand'&&!g.taken&&near(p.x,before.x)&&near(p.z,before.z),'get up');
       r.at('origin',true);book.read(saved);
       ok(p.level==='garden112'&&near(p.x,before.x)&&near(p.z,before.z)&&r.action()?.code===id,'bookmark restored');
       seatIds.push(id);walk(to,count);
    }
    ok(r.at('garden112',true),'last visit');walk('north',1);
    // Walk right up to both call buttons, including the raised panel on 112.
    for(const [level,u,v,key] of [['glass',6.532,-2.4,'gardenChange'],['garden112',13.929,33.6,'garden112']]){
       ok(p.level===level&&r.place({...r.view(),a:0,x:M+u,z:Z+v},level),'approach '+level);
       for(let i=0;i<72;i++)r.update(1/60,now+=1/60,0,1,0,true);
       r.stop();tick(1);
       if(level==='garden112')ok(p.z-Z>31.297&&p.z-Z<31.47,'cannot clip behind the call panel');
       ok(r.use()===key,'call button '+level);tick(80)
    }
    ok(p.level==='glass','back upstairs');
    // Existing lift and roof buttons keep their original directions and actions.
    ok(r.at('lift',true)&&r.use()==='entrance'&&r.use()==='ride'&&p.level==='glass','original lift');
    ok(r.use()==='glass'&&r.use()==='ride'&&p.level==='street','original return');
    ok(r.place({...p,x:M-2.18,z:Z-2.913},'glass')&&r.use()==='inner','roof button');tick(80);
    ok(p.level==='summit'&&r.use()==='summit','roof return');tick(80);
    ok(p.level==='glass'&&r.action()?.code==='inner','original roof exit');
    return {seats:seatIds,blocked:beds.length,routes:['summit','plaza','north'],lifts:'G–148, 148–R, 148–112'}
 });
 console.log(report.help,report.distance,JSON.stringify(report.trip));
}finally{await finish()}

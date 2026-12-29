import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('cycle-shop','?still&seed=331');
try{
 const out=await tab.evaluate(()=>{
    const {model,who:r,draw,ground}=river,{p}=r;
    const shop=model.game.cycleShop,F=shop.F;
    const {min,max,hypot,atan2,abs}=Math;
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+JSON.stringify([p.x,p.z,p.place,ground.reason,r.action()?.label]))};
    let t=0,walked=0,highest=0,events=0;
    function walk(u,v){
       const [X,Z]=F.at(u,v),d=hypot(X-p.x,Z-p.z);
       for(let i=0;i<d*61+118;i++){
          let a=p.x-X,b=p.z-Z,l=hypot(a,b),h=p.h;
          if(l<.031)break;
          p.a=atan2(a,b);
          r.update(1/60,t+=1/60,0,min(.891,l*3.66));
          highest=max(highest,abs(h-p.h))
       }
       check(hypot(p.x-X,p.z-Z)<.051,'walk '+u+' '+v);r.stop();walked+=d
    }
    const use=s=>{check(r.action()?.label.includes(s),'expected '+s);events++;r.use()};
    const [x,z]=F.at(12.147,1.342);
    check(r.place({x,z,a:0,b:0,fov:69,shift:.487}),'start');
    walk(0,1.339);walk(0,-2.934);
    draw(r.view(),2174,t);
    check(r.shield&&p.place==='portside'&&shop.staffed,'open');
    const saved=r.save();
    walk(-.738,-2.336);use('木柄');
    walk(0,-2.819);walk(-2.129,-3.459);use('纸条');
    walk(-9.634,-3.381);walk(0,-3.225);walk(2.345,-3.114);
    const [back,front]=shop.spin.wheels,zero=front.rotation.z;
    draw(r.view(),2174,t);use('拨一下');
    draw(r.view(),1169,t+.225);
    check(front.rotation.z<zero-1&&!shop.staffed,'wheel still moves after clock change');
    const turn=front.rotation.z;
    draw(r.view(),1169,t+8);
    check(front.rotation.z<turn&&back.rotation.z===0,'only the front wheel spins');
    const end=front.rotation.z;
    draw(r.view(),1169,t+9);check(front.rotation.z===end,'stable');
    t+=9;
    walk(3.974,-3.36);walk(1.576,-3.216);walk(1.424,-5.536);walk(8.624,-5.556);walk(8.682,-4.093);
    use('靠墙');use('起身');
    check(r.load(saved)&&r.shield,'restore shop');
    walk(0,1.199);walk(-10.166,1.192);check(!r.shield,'back outside');
    const checks=[];
    for(let u=-10;u<10.1;u+=.25){
       if(abs(u)<1.539||abs(abs(u)-1.726)<.31)continue;
       checks.push(ground.probe(...F.at(u,-1.36))==null)
    }
    return {walked,highest,events,spins:(zero-end)/6.2831853,closedPane:checks.filter(Boolean).length,probes:checks.length}
 });
 console.log(JSON.stringify(out));
 assert(out.walked>65&&out.highest<.14&&out.events===5);
 assert(out.closedPane===out.probes&&out.probes>=60&&out.spins>9);
 assert(!report.issues.length)
}finally{await finish()}

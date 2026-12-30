import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('jam-for-bread','?still&seed=331');
try{
 const out=await tab.evaluate(()=>{
    const {model,who:r,draw,ground}=river,{p}=r;
    const g=model.game,seam=g.seam;let F=seam.lots[7].F;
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
    const [x,z]=F.at(0,15.256);
    check(r.place({x,z,a:0,b:0,fov:69,shift:.487}),'street');
    walk(0,6.521);check(!r.shield,'outside');
    walk(0,1);draw(r.view(),2174,t);check(r.shield&&p.place==='jam','inside');
    walk(.17,-.52);walk(1.297,-.551);walk(1.255,-2.412);
    draw(r.view(),2174,t);
    const saved=r.save();
    use('食谱');use('带一罐');use('地址');
    check(r.kept.northJar===1&&seam.pantry===1,'parcel');
    walk(1.321,-7.01);check(!r.shield,'out to the garden');
    walk(.512,-12.489);walk(.405,-13.612);
    use('秋千');
    walk(1.197,-7.29);walk(1.285,-2.46);
    const inTown=r.save();
    const [bx,bz]=g.brio.G.at(.41,2.357);
    check(r.place({x:bx,z:bz,a:0,b:0,fov:65,shift:.56}),'pier');
    draw(r.view(),1169,t);use('歇业');
    check(seam.pantry===1,'closed counter retains the jar');
    draw(r.view(),2174,t);use('果酱换一份面包');
    check(seam.pantry===2&&r.kept.northJar===2,'return');
    check(r.load(inTown),'back in kitchen');
    use('放在');use('回信');check(seam.pantry===3,'served');
    draw(r.view(),1169,t);check(r.load(saved),'saved');
    walk(1.277,-.571);walk(-.781,-.443);use('长桌');use('起身');
    walk(.038,-.416);walk(.01,13.28);
    const walls=[];
    for(let i=-4.3;i<=4.3;i+=.145){
       for(let edge of [-4.83,4.83]){
          if(edge<0?i>.657&&i<2:abs(i)<.793)continue;
          walls.push(ground.probe(...F.at(i,edge))==null)
       }
    }
    check(walls.every(Boolean),'wall');
    return {walked,highest,events,blocked:walls.length}
 });
 console.log(JSON.stringify(out));
 assert(out.walked>50&&out.highest<.12&&out.blocked>=88&&out.events>=10);
 assert(!report.issues.length)
}finally{await finish()}

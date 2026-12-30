import assert from 'node:assert/strict';
import {start} from './look.mjs';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p,report,finish}=await start('miette','?still&seed=331');
try{
 const audit=await p.evaluate(()=>{
    const {who,model,draw,ground,aim}=river,g=model.game;
    const check=(ok,s)=>{if(!ok)throw Error(s)};
    const front=aim(101.5,4.91,-91.659,104.61,4.736,-91.659,39,.54);
    const harbour=aim(96,4.91,-56,106,5,-70,62,.8);
    const shelf=g.list.filter(o=>o.userData.role==='miette');
    check(shelf.length===1,'one changing tray batch');
    const stock=shelf[0],mesh=stock.geometry,box=mesh.boundingBox;
    check(!stock.castShadow&&mesh.index.count<80000,'small near-only display');
    check(box.min.x>104.78&&box.max.x<107.7&&box.min.z> -93.27&&box.max.z< -90.05,'goods stay behind the pane');
    for(const attr of Object.values(mesh.attributes))check(attr.array.every(Number.isFinite),'invalid tray geometry');
    const lamps=g.streetLights.filter(([x,y,z])=>x>103.3&&x<106.8&&z> -104.44&&z< -89.86&&y<7.52);
    const watch=lamps.filter(l=>Math.abs(l[8])===1);
    check(watch.length===1&&watch[0][2]> -93.26,'one lamp remains after closing');
    const display=g.windowStock.ground.filter(a=>a.name==='Miette'&&a.group==='Bank');
    check(display.length===3&&display.at(-1).kind===1,'three shop windows and a separate door');
    const states=[];
    for(const m of [359,360,525,526,748,749,853,854,899,900,1169,1439,1440,1800,2174,2340,400]){
       draw(front,m,12);
       const {start,count}=mesh.drawRange;
       check(stock.visible&&count>0&&start+count<=mesh.index.count,'index range at '+m);
       states.push([m,start,count])
    }
    const count=i=>states[i][2],full=count(1),open=states[1][1];
    check(open===count(0)&&open+full===mesh.index.count,'sign and bread occupy separate index ranges');
    for(let i of [0,9,10,11,12,15])check(!states[i][1]&&count(i)===open,'empty after closing');
    for(let i of [1,3,5,7]){
       check(states[i][1]===open&&count(i)===count(i+1),'tray stable at '+states[i][0]);
       if(i>1)check(count(i)<count(i-2),'tray sales at '+states[i][0])
    }
    check(count(13)===full&&count(14)===count(3)&&count(16)===full,'next day and backwards');
    draw(harbour,380,12);
    check(!stock.visible&&who.place(harbour),'display culled at the old port');
    const points=[[96,-91.659],[103.49,-91.659],[96,-91.659],[96,-126.002],[96,-56]];
    let metres=0;
    for(const [x,z]of points){
       const dx=x-who.p.x,dz=z-who.p.z;
       ground.step(who.p,dx,dz);metres+=Math.hypot(dx,dz);
       check(Math.hypot(who.p.x-x,who.p.z-z)<.001,'blocked quay or shop approach '+[x,z])
    }
    draw(front,380,12);
    check(stock.visible&&mesh.drawRange.count===full,'morning display on return');
    for(const [x,z]of [[101.5,-91.659],[103.02,-92.48],[103.525,-90.93]]){
       check(who.place({...front,x,z})&&!who.action(),'obstructed window or action '+[x,z])
    }
    check(!who.place({...front,x:104.61}),'display glass remains solid');
    const [x,z]=g.brio.G.at(.41,2.357);
    check(who.place({...harbour,x,z}),'outside BRIO');
    draw(harbour,380,12);
    check(who.action()?.code==='brio'&&who.action().label.includes('今天烤'),'BRIO keeps its own interaction');
    draw(harbour,900,12);
    check(who.action()?.label.includes('歇业牌'),'BRIO sign after closing');
    return {metres,states,triangles:mesh.index.count/3,lamps:lamps.length,watch:watch.length}
 });
 console.log(JSON.stringify(audit));report.audit=audit;
 assert.deepEqual(report.issues,[])
}finally{await finish()}

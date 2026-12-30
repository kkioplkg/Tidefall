import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {practice,skipping,hopPeriod,shotPeriod} from './school-play.js';
import {rim} from './school-ball.js';
import {schoolHours} from './school-life.js';

for(let [m,open]of [[489,0],[490,1],[509.9,1],[510,0],[929,0],[930,1],[989.9,1],[990,0]])
 assert.equal(schoolHours({m}),!!open);

const {hypot,abs}=Math;
const near=(a,b)=>hypot(...a.map((v,i)=>v-b[i]));
assert(near(practice(1.195).ball,[0,3.05,rim])<.0001);
assert(near(practice(0).ball,practice(shotPeriod).ball)<.0001);
let b=practice(0),s=skipping(0),high=0,landings=0;
for(let i=1;i<=hopPeriod*1000;i++){
 const t=i*.001,next=practice(t),h=skipping(t);
 assert(next.y>=.12099&&near(next.ball,b.ball)<.01);
 assert(h.height>-.0001&&hypot(h.x-s.x,h.z-s.z,h.height-s.height)<.005);
 if(h.height<=0&&s.height>0)landings++;
 high=Math.max(high,next.y);b=next;s=h
}
assert(landings===16&&high>3.8);
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('school-life','?still&seed=331');
try{
 const out=await tab.evaluate(()=>{
    const {draw,aim,ground,who:r,model}=river;
    const g=model.game,children=g.company.filter(a=>a.area==='school');
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+ground.reason)};
    check(children.length===5,'roster');
    const centre=aim(-257,4.964,-1741,-283,5,-1778,63,.537);
    const kit=g.list.find(o=>o.userData.role==='school belongings');
    const extra=g.list.find(o=>o.userData.role==='practice ball');
    const [reader,walking,bike]=['Ira','Luca','Sol'].map(k=>children.find(a=>a.name===k));
    const path=[];
    let samples=0,gap=99;
    const checkTrack=(x,z,radius,name)=>{
       check(Number.isFinite(ground.probe(x,z,'street',3.24,radius)),name+' '+[x,z]);
       samples++
    };
    for(let m of [489,490,510,930,940,969,990,2174,2380]){
       draw(centre,m,12);
       const active=children.filter(a=>a.root.visible);
       const caps=g.rainCaps.filter(c=>c.root?.visible&&c.handle?.visible&&active.some(a=>a.root===c.root));
       path.push([m,active.length,caps.length]);
       check(extra.visible===!!active.find(a=>a.name==='Remi'),'practice ball '+m);
       for(const a of active){
          a.root.updateWorldMatrix(true,true);
          a.root.traverse(b=>check(b.matrixWorld.elements.every(Number.isFinite),b.name+' finite'))
       }
       if(![490,940,2380].includes(m))continue;
       for(let t=0;t<96;t+=.087){
          const pos=reader.pose(t),other=walking.pose(t);
          gap=Math.min(gap,Math.hypot(pos.x-other.x,pos.z-other.z));
          for(const a of active){
             const {x,z,yaw}=a.pose(t);
             checkTrack(x,z,.324,a.name);
             if(a!==bike)continue;
             for(let v of [-.86,-.35,.4,.73]){
                const u=.484*Math.cos(yaw)+v*Math.sin(yaw),w=-.484*Math.sin(yaw)+v*Math.cos(yaw);
                checkTrack(x+.908*u,z+.908*w,.119,'wheel')
             }
          }
       }
    }
    const foul=aim(-290.886,4.969,-1794.166,-291,4.86,-1800.301,79,.519);
    draw(foul,2174,12);
    check(kit.visible&&!extra.visible,'belongings between lessons');
    check(r.place(foul),'foul line');draw(foul,490,12);
    check(extra.visible&&g.seam.ball.mesh.visible,'opposite baskets');
    const [x,z]=g.seam.ball.base.F.at(.012,-6.897);
    check(r.place({...foul,x,z}),'step from the photograph to the mark');
    check(r.use()===g.seam.ball.item.id,'player keeps the near basket');
    g.seam.ball.position(13.596);
    const basket=g.seam.ball;
    check(Math.abs(basket.mesh.position.y-basket.base.Y-3.05)<.001,'near basket height');
    // No side fence has appeared across the original shortcut.
    const F=basket.base.F;
    for(let k=-12;k<=12;k+=.125)checkTrack(...F.at(k,1.759),.316,'side lane');
    return {path,samples,gap}
 });
 Object.assign(report,out,{high,landings});
 console.log({...out,high,landings});
 assert.deepEqual(out.path.map(a=>a[1]),[0,5,0,5,3,3,0,0,5]);
 assert.deepEqual(out.path.map(a=>a[2]),[0,0,0,0,2,2,0,0,0]);
 assert(abs(out.gap-1.438)<.002&&out.samples>27000);
 assert.deepEqual(report.issues,[])
}finally{await finish()}

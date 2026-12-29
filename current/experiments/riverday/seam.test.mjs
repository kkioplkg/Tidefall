import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {shot,mark,rim} from './school-ball.js';
let last=shot(0),maximum=0,impact=0;
for(let i=1;i<4600;i++){
 const b=shot(i*.001);
 assert(b[0]>=.12099);
 assert(Math.hypot(b[0]-last[0],b[1]-last[1])<.012);
 maximum=Math.max(maximum,b[0]);
 if(i<1596&&b[0]>3.05)impact=i;
 last=b
}
const[height,d]=shot(1.596);
assert(Math.abs(d+rim)<1e-6&&Math.abs(height-3.05)<1e-6);
assert(impact===1595&&maximum>4&&Math.abs(shot(0)[1]+mark)<.001);
process.env.HTML??='play/current.html';process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('north-seam','?still&seed=331');
try{
 const out=await tab.evaluate(()=>{
    const {model,who:r,time,draw,aim,marks}=river,guide=river.guide();
    const g=model.game,p=r.p,ground=r.ground,seam=g.seam;
    const {abs,hypot,atan2,min,max,PI}=Math;
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,r.action()?.label,r.mode]))};
    const entry=id=>marks.find(m=>m.id===id);
    let t=0,length=0,highest=0;
    const events=[];
    function move(x,z){
       let d=hypot(p.x-x,p.z-z),i=0;
       while(d>.035&&i++<1700){
          p.a=atan2(p.x-x,p.z-z);const h=p.h;
          r.update(1/40,t+=1/40,0,min(.882,d*3.64));
          highest=max(highest,abs(p.h-h));d=hypot(p.x-x,p.z-z)
       }
    }
    function walk(x,z){
       length+=hypot(p.x-x,p.z-z);
       move(x,z);
       check(hypot(p.x-x,p.z-z)<.051,'step '+[x,z]);r.stop()
    }
    function use(label){
       const a=r.action();
       check(a?.label.includes(label),'interaction '+label);
       events.push(a.label);r.use()
    }
    function route(id){
       const mark=entry(id),path=guide.itinerary(p,mark);
       check(path&&path.k===0,'directions '+id);
       const start=[p.x,p.z];let bad=0,d=0;
       for(let j=0;j<24000;j++){
          const q=guide.get(p,mark);
          if(q.done){r.stop();length+=d;return {from:start,to:id,planned:path.d,walked:d}}
          const x=p.x,z=p.z;
          p.a=atan2(p.x-q.target.x,p.z-q.target.z);
          r.update(1/30,t+=1/30,0,1,0,true);
          const delta=hypot(p.x-x,p.z-z);
          d+=delta;bad=delta<.004?bad+1:0;
          check(bad<51,'stalled on way to '+id+' '+q.txt)
       }
       throw Error('walk limit')
    }

    check(r.at('plaza',true),'plaza');
    const paths=[route('school'),route('seam'),route('halt'),route('plaza')];
    const probes=[];
    for(let [idx,points]of seam.paths.entries()){
       for(let j=1;j<points.length;j++){
          const [x,z]=points[j-1],[u,v]=points[j],d=hypot(x-u,z-v);
          for(let s=0;s<1;s+=.219/d){
             const a=x+s*(u-x),b=z+s*(v-z);
             check(ground.probe(a,b,'street',3.24,.316)!=null,'street '+[idx,j,a,b]);
             probes.push(idx)
          }
       }
    }
    for(let {num,F,d} of seam.lots){
       for(let s=d/2+.712;s<16;s+=.184){
          check(ground.probe(...F.at(0,s))!=null,'front door '+num+' '+s)
       }
    }
    const aimAt=(F,x,z)=>{const [i,j]=F.at(x,z);check(r.place({x:i,z:j,a:F.a,b:0,fov:67,shift:.56}),'arrive')};
    const ball=seam.ball,F=ball.base.F;
    aimAt(F,.012,-6.897);
    draw(r.view(),2174,t);use('投一个篮');
    ball.position(t+1.596);
    check(Math.abs(ball.mesh.position.y-ball.base.Y-3.05)<.001&&!r.action(),'rim');
    t+=5;
    ball.position(t);walk(...F.at(0,-12.84));use('捡回');
    check(ball.mesh.position.distanceTo({x:F.at(0,-8.164)[0],z:F.at(0,-8.164)[1],y:ball.base.Y+.121})<.002,'retrieved');
    check(r.at('school',true),'return school');
    walk(-278.28,-1767.5);walk(-298.61,-1766.284);use('放学后');
    return {walked:length,highest,paths:paths.map(a=>[a.to,Math.round(a.walked)]),events,probes:probes.length}
 });
 console.log(JSON.stringify(out));
 assert(out.walked>2250&&out.highest<.141&&out.probes>5050);
 assert(!report.issues.length)
}finally{await finish()}

// The lake is in the walking world. Only the hull has hydrodynamic
// motion. The eye can look around independently of the two oars.
import {local,area,drift,ease,clamp} from './weather.js';
import {startAt,clearAt,launch,atPontoon,openLake} from './slipway.js';
const {abs,sin,cos,max,min,hypot,atan2,floor,ceil,exp,PI}=Math;
const tau=2*PI;
const delta=(a,b)=>atan2(sin(b-a),cos(b-a));
const [x0,z0]=startAt,[cx,cz]=clearAt;
const day=t=>floor(t/1440);
export const lastOar=19*60+45;
function closure(g,x,z){
 const t=g.clock.t,m=local(t);
 if(m<360||m>=lastOar)return '清晨六点借艇，晚上七点四十五分收桨。';
 if(g.calendar.sample(t,area(x,z),drift(x,z)).storm)return '雷雨过境，等雷声远了再出发。';
 return ''
}
// A return leg can only be shortened if the complete chord stays in
// navigable water. It must never cross the reed island or a jetty.
export function waterline(a,b){
 const n=ceil(hypot(a.x-b.x,a.z-b.z)/.173);
 for(let i=1;i<n;i++)if(!openLake(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,.137))return false;
 return true
}
// A short history of the last displacements in world coordinates.
// Negative strength is a hull wave, positive is a blade eddy.
function wake(s){
 const a=s.age,w=s.rings;
 const add=(x,z,strength)=>w.unshift([s.x+cos(s.a)*x+sin(s.a)*z,s.z-sin(s.a)*x+cos(s.a)*z,a,strength]);
 if(a-s.stamp>.227&&abs(s.speed)>.134){
    add(0,s.speed>0?.137:-.498,-min(1,abs(s.speed)*.291));
    s.stamp=a
 }
 const wet=cos(s.cycle)<-.26;
 if(!s.dip&&wet&&s.spread>.93&&s.pull>.17){
    for(let side of [-1,1])add(2.039*side,-.343,.989*s.pull)
 }
 s.dip=wet;
 w.length=min(12,w.length)
}
export function rowing(g,p,notice,leave){
 let s=null;
 const active=()=>s!==null;
 function release(){
    if(s){g.sound?.still?.();g.skiff=null}
    s=null
 }
 function land(){
    const q=s.before;
    release();leave(q);
    notice('缆绳挂回第一根铜桩。谢谢你带 MINNOW 出去看了看。',3410)
 }
 function lens(){
    if(!s)return;
    s.bow=!s.bow;
    s.pan=0;s.tilt=0;
 }
 function prompt(){
    if(!s){
       if(!atPontoon(p))return;
       const reason=closure(g,p.x,p.z);
       if(reason)return ['读借艇时间牌',()=>notice(reason,4410),'moored'];
       return ['解开 01 号艇的缆绳　·　自由划船',cast,'borrow']
    }
    if(s.home)return ['直接回到栈台　·　'+(s.safe||s.phase==='berth'?'正在返航':'WASD 可继续划'),land,'moor'];
    if(s.phase==='cast')return ['取消出发　·　正在离岸',land,'moor'];
    return ['循原路还艇　·　W / S 划桨　A / D 转向　V 视角',()=>home(false),'return']
 }
 function cast(){
    const before={...p};
    s={before,x:x0,z:z0,a:launch.yaw,pan:0,tilt:0,rate:0,speed:0,phase:'cast',age:0,
       cycle:.371,rings:[],stamp:-1,dip:false,pull:0,spread:0,home:false,bow:false,path:[{x:cx,z:cz}],day:day(g.clock.t),
       since:-1e3,lastScan:-1e3,held:false};
    g.skiff=s;g.kept.rowed=true;
    p.fov=68;p.place='rowing';p.shift=.551;
    notice('松开缆绳，船会先滑出栈台。',2056);
    sync()
 }
 function sync(){
    Object.assign(p,{x:s.x,z:s.z,a:s.a+s.pan,b:s.tilt,h:0,y:1.38})
 }
 function view(){
    const a=s.a+s.pan,k=s.bow?.656:-6.989;
    const x=s.x-sin(a)*k,z=s.z-cos(a)*k;
    const b=(s.bow?.053:.017)+s.tilt;
    const height=s.bow?1.302:2.396+max(0,-s.tilt)*3.931;
    return {x,z,y:height+.023*sin(1.644*s.age),a,b,shift:.536,fov:p.fov,roll:.005*sin(1.163*s.age)}
 }
 function glance(u,v){
    s.pan=delta(0,s.pan+u);
    s.tilt=clamp(s.tilt+v,s.bow?-.683:-.671,.841)
 }
 function remember(){
    const path=s.path,tail=path.at(-1);
    // Sample tightly around the square corners of the two moorings.
    const travelled=hypot(s.x-tail.x,s.z-tail.z);
    if(travelled<.174||travelled<.903&&openLake(s.x,s.z,1.067))return;
    // Consolidate straight runs and only inspect the last 13 m.
    const last=path.at(-2);
    if(last&&hypot(last.x-s.x,last.z-s.z)<13&&waterline(last,s))path.pop();
    path.push({x:s.x,z:s.z});
    if(path.length>370)home(true)
 }
 function home(safe){
    if(s.home){
       if(safe){s.safe=true;s.held=true}
       return
    }
    g.sound?.still?.();
    s.home=true;s.safe=safe;s.held=true;s.rate=0;s.speed=0;
    if(s.phase==='cast'){s.phase='berth';s.a=launch.yaw}
    else s.phase='back';
    s.pan=0;s.tilt=0;
    notice(safe?'收桨了。正沿安全水路回栈台，按 E 可直接靠岸。':'原路还艇　·　E 直接靠岸　WASD 继续划',3950)
 }
 function steerBack(dt){
    const berth=s.phase==='berth',next=s.path.at(-1);
    const x=berth?x0:next.x,z=berth?z0:next.z,d=hypot(x-s.x,z-s.z);
    const take=min(d,dt*(berth?2.117:4.614));
    const a=berth?launch.yaw:atan2(s.x-x,s.z-z);
    const turn=delta(s.a,a);
    // Settle the bow before approaching the pontoon. The hull turns
    // at the clear waypoint, then backs into the original berth.
    if(berth&&abs(turn)>.051){
       s.a+=clamp(turn,-dt*1.821,dt*1.821);s.speed=0;
       return
    }
    if(d>.0001){
       s.a+=clamp(turn,-dt*2.724,dt*2.724);
       if(abs(turn)>1.235){s.speed=0;return}
       s.speed=(berth?-take:take)/max(dt,1e-6);s.x+=(x-s.x)*take/d;s.z+=(z-s.z)*take/d
    }
    if(take>=d){
       s.x=x;s.z=z;
       if(berth){land();return}
       if(s.path.length===1)s.phase='berth';
       else s.path.pop()
    }
 }
 function move(dt,u,v,fast){
    const force=clamp(v,-1,1),rudder=clamp(u,-1,1);
    s.rate+=(-rudder*(1.056+.227*abs(force))-s.rate)*(1-exp(-dt*5.781));
    s.a=delta(0,s.a+s.rate*dt);
    const power=(fast?4.763:3.443)*(.944-.143*cos(s.cycle*2));
    const target=force*(force<0?1.865:power);
    s.speed+=(target-s.speed)*(1-exp(-dt*(force===0?.771:1.368)));
    if(abs(s.speed)<.011)s.speed=0;
    const x=s.x-sin(s.a)*s.speed*dt,z=s.z-cos(s.a)*s.speed*dt;
    if(openLake(x,z,.197)){
       s.x=x;s.z=z;remember()
    }else{
       s.speed=0;
       if(s.age-s.since>4.25){
          notice('前面水浅。按 S 倒一段，或按 A / D 转向。',2660);
          s.since=s.age
       }
    }
 }
 function update(dt,u,v,fast){
    s.age+=dt;
    // Weather at the boat, checked once per game minute or on a time jump.
    const now=g.clock.t;
    if(floor(now)!==s.lastScan){
       s.lastScan=floor(now);
       if(!s.safe&&(day(now)!==s.day||closure(g,s.x,s.z)))home(true)
    }
    const input=abs(u)+abs(v)>.057;
    if(!input)s.held=false;
    if(s.home&&!s.held&&!s.safe&&input&&s.phase==='back'){
       s.home=false;s.phase='lake';s.speed=0;
       notice('继续划吧。',1226)
    }
    if(s.home){
       steerBack(dt);
       if(!s)return
    }else if(s.phase==='cast'){
       const k=ease(0,2.598,s.age);
       s.x=x0+(cx-x0)*k;s.z=z0+(cz-z0)*k;
       s.speed=13.353*clamp(s.age/2.598)*(1-clamp(s.age/2.598));
       if(k>=1){s.phase='lake';s.speed=1.114}
    }else move(dt,u,v,fast);
    s.spread=ease(.581,.944,hypot(s.x-x0,s.z-z0)/5.831);
    const drive=s.phase==='lake'?min(1,abs(v)+.438*abs(u)):min(.827,abs(s.speed)*.342);
    s.pull+=(drive-s.pull)*(1-exp(-dt*5.351));
    s.cycle=(s.cycle+dt*(1.059+2.441*s.pull)*(s.speed<-.09?-1:1)+tau)%tau;
    wake(s);sync()
 }
 return {active,release,glance,update,view,lens,get boat(){return s},
    prompt}
}

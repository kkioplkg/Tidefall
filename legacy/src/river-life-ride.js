import * as T from 'three';
import {berth,period,cycle,mooring,packetPose} from './river-life-route.js';

const {abs,min,max,hypot,sin,cos,atan2,PI,pow}=Math;
const ease=x=>T.MathUtils.smoothstep(x,0,1);
const mix=(a,b,u)=>a+(b-a)*u;
const angle=(a,b)=>atan2(sin(b-a),cos(b-a));
const turn=(a,b,u)=>a+angle(a,b)*u;
const entry={x:berth.entryX,z:-12.22};
const stepStart=1.23,stepEnd=7.11;
const Z=berth.doorZ;
const gangway={x:entry.x,y:berth.floor+1.8,z:entry.z,a:0,b:-.11};
const windows=[
  {x:-.598,y:2.411,z:-1.046,a:1.571,b:-.021},
  {x:.598,y:2.411,z:-3.817,a:-1.571,b:-.021}
];

// The public promenade keeps its own collision map. Only the small new
// area on the river side of the rail opening is delegated to this module.
export function pier(x,z){
  const u=abs(x-entry.x);
  if(z>=.68||z< -12.941)return false;
  if(z> -7.93)return u<=1.052;
  if(u>3.239)return false;
  if(x<entry.x-2.056&&z< -8.191&&z> -11.93)return false;
  if(x>entry.x+2.317&&z> -10.99)return false;
  if(abs(x-entry.x+1.877)<1.159&&z< -12.554)return false;
  if(u>1.874&&z> -8.555)return false;
  if(hypot(u-.886,z+13.18)<.372)return false;
  return true;
}
export function landingFloor(x,z){
  if(!pier(x,z))return null;
  return berth.floor*T.MathUtils.clamp((-z-stepStart)/(stepEnd-stepStart),0,1);
}
export function deckY(z){
  const d=1.063+.253*pow(abs(z*.121),4)+.018*z;
  return mix(d,1.246,ease((z+5.513)/.59)*(1-ease((z-.17)/.794)));
}
function standing(x,z){return {x,y:deckY(z)+1.586,z}}
export function onDeck(x,z){
  const a=abs(x);
  if(z< -6.352||z>5.782)return false;
  if(z< -5.431)return z> -5.702?a<=1.514:(x>=-1.063&&x<=.319);
  if(z< -2.65)return a>=(z> -3.132?1.049:1.231)&&a<=1.546;
  if(z<=-1.458)return a<=1.523;
  if(z<.434)return a>=.981&&a<=1.561;
  if(z<1.039)return a>=1.107&&a<=1.768;
  if(z<4.679)return a>=1.479&&a<=1.749;
  return a<=1.682-.401*ease((z-4.831)/.947);
}
function windowAt(p){
  if(p.x<=-.482&&p.z>=-2.693&&p.z<.398)return 0;
  if(p.x>=.759&&p.z>=-4.607&&p.z< -2.766)return 1;
  return -1;
}

// The eye, ship and animated gangway refer to one clock and the same
// absolute six-axis pose. Derive local walking coordinates by solving for
// the two deck axes at eye height, including pitch and roll.
function launchFrame(){
  const r=new T.Matrix4(),e=new T.Euler(),pose={},m=r.elements;
  function set(t){
    const p=packetPose(t,pose);
    r.makeRotationFromEuler(e.set(p.pitch,p.yaw,p.roll,'YXZ'));
  }
  function point(x,y,z){
    return {x:pose.x+m[0]*x+m[4]*y+m[8]*z,
      y:pose.y+m[1]*x+m[5]*y+m[9]*z,
      z:pose.z+m[2]*x+m[6]*y+m[10]*z};
  }
  function world(p){
    return {...point(p.x,p.y,p.z),a:p.a+pose.yaw,b:p.b||0};
  }
  function local(x,z){
    let h=2.77,u,v;
    const det=m[0]*m[10]-m[2]*m[8];
    for(let i=0;i<2;i++){
      const dx=x-pose.x-m[4]*h,dz=z-pose.z-m[6]*h;
      u=(dx*m[10]-dz*m[8])/det;v=(dz*m[0]-dx*m[2])/det;
      h=deckY(v)+1.586;
    }
    return {x:u,y:h,z:v};
  }
  return {pose,set,world,local};
}
const sceneFrame=launchFrame();
export function deckView(t,x,z,a=PI,b=0,y=deckY(z)+1.586){
  sceneFrame.set(t);return sceneFrame.world({x,z,a,b,y});
}
const blend=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t),
  a:turn(a.a,b.a,t),b:mix(a.b,b.b,t)});
function seatedRoute(x,z){
  return {...standing(x,z),a:x<0?PI/2:-PI/2,b:0};
}
function inMotion(p,q){
  Object.assign(p,q);p.upright=false;p.roll=0;
}

export function ferryRide(){
  const frame=launchFrame();
  let aboard=false,motion=null,seat=-1,queue=false,startDay=0;
  const active=()=>aboard||!!motion;
  const near=p=>pier(p.x,p.z)&&p.z< -10.95&&abs(p.x-entry.x)<1.85;
  function reset(){
    aboard=false;motion=null;seat=-1;queue=false;startDay=0;
  }
  const local=p=>({...frame.local(p.x,p.z),a:p.a-frame.pose.yaw,b:p.b});
  function fixedPoint(){
    return motion?.last||(seat>=0?frame.world(windows[seat]):null);
  }
  function allowed(x,z){
    const fixed=fixedPoint();
    if(fixed)return hypot(x-fixed.x,z-fixed.z)<.032;
    const q=frame.local(x,z);
    return onDeck(q.x,q.z);
  }
  function height(x,z){
    return fixedPoint()?.y??frame.world(frame.local(x,z)).y;
  }
  function operation(p,t){
    if(motion)return null;
    const {ready,phase}=mooring(t);
    if(!aboard){
      if(!near(p))return null;
      if(ready)return ['ferryBoard','登船  ·  STARLING 04'];
      if(phase>=berth.wait&&phase<berth.ready)return ['ferryWait','靠岸中  ·  '+Math.ceil(berth.ready-phase)+' 秒'];
      return ['ferryWait','等早班渡船  ·  STARLING 04'];
    }
    const q=local(p);
    if(ready&&(t>=startDay+period||q.x>.86&&abs(q.z-Z)<.952))
      return ['ferryExit','下船  ·  旧港'];
    if(seat>=0)return ['ferryStand','起身  ·  STARLING'];
    if(windowAt(q)>=0)return ['ferrySit','靠窗坐下  ·  STARLING'];
    return null;
  }
  function animate(id,title,duration,pose,after,t){
    const crossing=id==='ferryBoard'||id==='ferryExit';
    const available=max(0,berth.close-cycle(t)-.014);
    motion={id,title,duration,elapsed:0,pose,after,look:0,tilt:0,
      rate:crossing?min(1,available/duration):1};
  }
  function board(p,t,say){
    const from={...p};
    startDay=t-cycle(t);
    frame.set(t);queue=false;
    const align=max(.651+.176*hypot(from.x-entry.x,from.z-entry.z),.357*abs(angle(from.a,0)));
    const target={...standing(-1.496,Z),a:3.138,b:-.12};
    animate('ferryBoard','S T A R L I N G    /    04',align+2.689,(u,s)=>{
      if(s<align)return blend(from,gangway,ease(s/align));
      const a=(s-align)/2.689;
      const q=blend(gangway,frame.world(target),ease(a));
      q.y+=.027*sin(12*PI*a)*sin(PI*a);
      q.b-=.079*sin(PI*a);
      return q;
    },()=>{
      aboard=true;
      say('STARLING　·　船头和后甲板可走　E 靠窗坐下　G 预约下船',4400);
    },t);
  }
  function sit(p,t,say){
    const leave=seat>=0;
    const slot=leave?seat:windowAt(local(p));
    if(slot<0)return;
    const dest=windows[slot],pos=leave?{...dest,a:p.a-frame.pose.yaw,b:p.b}:local(p);
    const aisle=seatedRoute(slot===0?-1.347:1.407,dest.z);
    const to=leave?aisle:dest;
    const corner={...pos,x:aisle.x,a:turn(pos.a,aisle.a,.394)};
    const align=leave?0:max(.17+abs(aisle.x-pos.x)*.436,.243*abs(angle(pos.a,aisle.a)));
    const walk=leave?0:.302+abs(aisle.z-pos.z)*.339;
    animate(leave?'ferryStand':'ferrySit','',align+walk+.881,(u,s)=>{
      if(s<align)return frame.world(blend(pos,corner,ease(s/align)));
      if(s<align+walk)return frame.world(blend(corner,aisle,ease((s-align)/walk)));
      const a=(s-align-walk)/.881,q=blend(leave?pos:aisle,to,ease(a));
      q.y=mix(leave?dest.y:aisle.y,to.y,ease((a-.11)/.854))-.033*sin(a*PI);
      return frame.world(q);
    },()=>{seat=leave?-1:slot},t);
  }
  function exit(p,t,say){
    const points=[],from=seat>=0?{...windows[seat],a:p.a-frame.pose.yaw,b:p.b}:local(p);
    let total=0;
    function add(pt,duration){
      const prev=points.at(-1);
      total+=duration??max(.146,abs(angle(prev.a,pt.a))*.257,hypot(prev.x-pt.x,prev.z-pt.z)/2.635);
      points.push({...pt,t:total});
    }
    add(from,0);
    const side=from.x<0?-1:1;
    if(seat>=0)add(seatedRoute(side*1.404,from.z),.718);
    const step=(x,z,a)=>add({...standing(x,z),a,b:-.09});
    if(from.z>4.679)step(side*1.57,4.947,0);
    if(from.z>1.032){
      if(from.z>4.643)step(side*1.595,4.479,0);
      step(side*1.596,.819,0);
    }
    if(from.z< -5.431){
      if(from.z< -5.671)step(from.x,-5.644,PI);
      step(side*1.357,-5.537,PI);
    }
    if(from.z>-.978)step(side*1.358,Math.min(.178,from.z),.02);
    if(from.z< -2.771)step(side*1.389,-2.85,PI);
    step(side*1.369,Z,-PI/2);
    step(1.388,Z,-PI/2);
    const first=total;
    const length=first+1.678;
    animate('ferryExit','S T A R L I N G    /    旧港',length,(u,s)=>{
      if(s>=first)return blend(frame.world(points.at(-1)),{...gangway,a:PI,b:.011},ease((s-first)/1.678));
      let i=1;while(i<points.length-1&&s>points[i].t)i++;
      const a=points[i-1],b=points[i],f=(s-a.t)/max(.001,b.t-a.t);
      const p=blend(a,b,f);
      p.y+=.016*sin(s*9.78)*sin(u*PI);
      return frame.world(p);
    },()=>{
      reset();say('已回到旧港登船台　·　沿台阶回到岸上',3300);
    },t);
  }
  function use(p,t,say=()=>{}){
    const op=operation(p,t)?.[0];
    if(op==='ferryWait'){
      const phase=cycle(t);
      const goal=phase>=berth.wait&&phase<berth.ready?berth.ready+.013:berth.wait;
      return t+cycle(goal-phase);
    }
    if(op==='ferryBoard')board(p,t,say);
    if(op==='ferrySit'||op==='ferryStand')sit(p,t,say);
    if(op==='ferryExit')exit(p,t,say);
    return t;
  }
  function request(say=()=>{}){
    if(!aboard||motion)return;
    queue=!queue;
    say(queue?'下次靠岸自动下船　·　G 取消　B 快进至靠岸':'已取消预约　·　继续乘船',3100);
  }
  function skip(t,say=()=>{}){
    if(!aboard||motion)return t;
    queue=true;
    say('即将靠岸　·　到站自动下船',2600);
    if(t>=startDay+period&&cycle(t)>=berth.wait&&cycle(t)<=berth.close)return t;
    return t+cycle(berth.wait-cycle(t));
  }
  function update(dt,t,p,say=()=>{}){
    if(!active())return t;
    if(motion){
      const m=motion;
      if(m.last){
        m.look+=angle(m.last.a,p.a);
        m.tilt=T.MathUtils.clamp(m.tilt+p.b-m.last.b,-1.22,1.22);
      }
      m.elapsed=min(m.duration,m.elapsed+dt);
      t-=dt*(1-m.rate);frame.set(t);
      const q=m.pose(m.elapsed/m.duration,m.elapsed);
      q.a+=m.look;q.b=T.MathUtils.clamp(q.b+m.tilt,-1.48,1.48);
      inMotion(p,q);m.last=q;
      if(m.elapsed>=m.duration){motion=null;m.after()}
      return t;
    }
    const eye=seat>=0?{...windows[seat],a:p.a-frame.pose.yaw,b:p.b}:local(p);
    frame.set(t);
    const q=frame.world(eye);
    q.a=p.a+angle(p.a,q.a);
    inMotion(p,q);
    if(queue&&t>=startDay+period&&mooring(t).ready)exit(p,t,say);
    return t;
  }
  return {entry,pier,floor:landingFloor,near,allowed,height,operation,use,update,reset,skip,request,
    state:mooring,view:deckView,
    get active(){return active()},get riding(){return aboard},
    get locked(){return seat>=0||!!motion},get seat(){return seat>=0},
    get motion(){return motion?.id||''},get caption(){return motion?.title||''},
    get queue(){return queue},get dim(){return 0}};
}

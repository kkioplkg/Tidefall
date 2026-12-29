// Meridian, from the tide gates to the high glass. The district beds and
// the PA already have channels of their own. These few sounds have a place
// and a finite lifetime, using the same listener and clocks as sound.js.
import {ringEdges,passages,tideHall,galleryRing as rim,orbitPoint,skyPier,summit,linkX} from './waterfront-plan.js';
import {DECK} from './observatory-layout.js';
import {datum} from './north-plan.js';
import {shuttle} from './aureole-plan.js';
import {towerFoley} from './meridian-air-foley.js';

const {abs,max,min,sin,cos,hypot,atan2,round,floor,imul,PI}=Math;
const tau=PI*2,tooth=tau/112;
const clamp=(n,a=0,b=1)=>min(b,max(a,n));
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const point=(x,y,z)=>({x,y,z});
const table=point(-168,DECK+1.24,-620);
const shutter=point(-168,DECK+2.12,-620);
const west=point(-348.5,datum+6,-790),south=point(17,11,87);
const samples={
  // peak trim, focus distance, fade radius, variations, upper cutoff
  wash:    [.048,11,26,3,5260],
  wake:    [.067,9,24,3,4920],
  stay:    [.059,12,32,3,4250],
  port:    [.042,431,984,2,1230],
  rotor:   [.072,6,19,3,5420],
  reed:    [.046,5,15.8,3,5870],
  shutter: [.109,18.31,24,1,6190]
};
function hash(v){
  v=imul(v^(v>>>16),0x7feb352d);v=imul(v^(v>>>15),0x846ca68b);
  return ((v^(v>>>16))>>>0)/4294967296
}
function boxDistance(x,z,u,v,w,d){return hypot(max(0,abs(u-x)-w),max(0,abs(v-z)-d))}

// Project onto the real, variable-width route. Keep the water on the dry
// walkway's outer side, even when approaching from one of the four bridges.
function lowWalk(x,z){
  let nearest=Infinity,source;
  for(const e of ringEdges){
    const u=clamp(((x-e.x)*e.a+(z-e.z)*e.b)*e.inv);
    const X=e.x+u*e.a,Z=e.z+u*e.b,w=e.w+u*e.growth;
    const d=hypot(x-X,z-Z)-w;
    if(d>=nearest)continue;
    nearest=d;
    const k=(w+1.67)*Math.sqrt(e.inv);
    source=point(X-k*e.b,datum-.43,Z+k*e.a)
  }
  for(const [a,b,w,d] of passages){
    const v=boxDistance(x,z,a,b,w,d);
    if(v<nearest){
      nearest=v;
      source=w<d?point(a+(x<a?-1:1)*(w+.7),datum-.43,z)
                :point(x,datum-.43,b+(z<b?-1:1)*(d+.7))
    }
  }
  const h=tideHall;
  const v=boxDistance(x,z,h.x,(h.front+h.wall)*.5,h.w*.5,(h.wall-h.front)*.5);
  const inside=1-smooth(v/4.9);
  return {x,z,source,cover:inside,weight:1-smooth(max(0,min(nearest,v))/7.91)}
}

// The follower pickup travels with the white light on the inclined track.
function bearing(phase){
  const [x,y,z]=shuttle(phase);
  return point(summit.clock[0]+x,summit.y+y,summit.clock[1]+z)
}
function truss(p,zone,side){
  if(zone==='ground')return point(p.x+side*2.41,datum+.81,p.z-1.37);
  if(zone==='crown'){
    // Pick the next suspension chord, under the walking surface.
    const {x,base,tip}=skyPier,top=base+4.776,span=(tip+1.69-top)/12;
    const i=clamp(round((p.z-top)/span),0,12);
    return point(x+side*(i>8?2.146:2.587),summit.y-.514,top+span*i)
  }
  const a=atan2((p.x-rim.x)/rim.a,(rim.z-p.z)/rim.b);
  const roof=round(a*12/tau)*tau/12;
  let [x,z]=orbitPoint(roof+side*.107,1.46);
  if(hypot(x-p.x,z-p.z)>17)[x,z]=orbitPoint(roof-side*.107,1.46);
  return hypot(x-p.x,z-p.z)<18?point(x,DECK-.628,z):point(linkX+side*1.617,DECK-.812,p.z-2.41)
}

export function meridianAir(ac,output,now=()=>ac.currentTime){
  // The shutter is a physical response to an explicit action. Its stops
  // yield half as many dB as the air to the PA. Both obey V and full mute.
  const bus=ac.createGain(),linkage=ac.createGain(),cache=new Map(),live=new Set();
  for(const v of [bus,linkage]){v.gain.value=0;v.connect(output)}
  const counts=Object.fromEntries(Object.keys(samples).map(k=>[k,0]));
  let duck=0,area='',zone='',low=null,exposure=0,weight=0,bridge=0,arc=0;
  let signed=null,ledger=null,phase=0,prior=NaN,old=NaN,clock=NaN,x0=0,z0=0;
  let c=1,s=0,earY=0,last=null,high=0,started=0,visits=0,bytes=0;
  function end(v,at){
    v.level.gain.cancelScheduledValues(at);
    v.level.gain.setTargetAtTime(0,at,.022);
    v.src.stop(at+.167);
    live.delete(v)
  }
  function mute(at=now()){
    if(duck){
      for(const v of [bus,linkage]){
        v.gain.cancelScheduledValues(at);v.gain.setTargetAtTime(0,at,.041)
      }
      for(const v of live)end(v,at)
    }
    zone=area='';duck=weight=exposure=bridge=arc=0;low=null;
    ledger=signed=null;prior=old=clock=NaN
  }
  function follow(v,p,t,at,init){
    const {kind,pan,level,filter,focus,radius,cut}=v;
    if(kind==='rotor')v.loc=bearing(phase);
    const dx=v.loc.x-p.x,dz=v.loc.z-p.z,d=hypot(dx,dz,v.loc.y-earY);
    const facing=clamp((-dx*s-dz*c)/max(1.61,d),-1,1);
    const side=clamp((dx*c-dz*s)/max(1.83,d),-.86,.86);
    const local=kind==='reed'||kind==='shutter'||kind==='rotor';
    const open=local?1:.144+.856*exposure;
    const dist=(1-smooth((d/radius-.68)/.32))/(1+(d/focus)**2);
    const scale=v.amplitude*weight*open*(.897+.103*facing)*dist;
    const hz=clamp(cut*(.235+.765*open)*(.833+.167*facing)/(1+.55*(d/focus)**2),344,6500);
    v.balance=side;v.gain=scale;v.distance=d;
    if(init){
      pan.pan.value=side;level.gain.value=scale;filter.frequency.value=hz
    }else if(d>radius+2)end(v,at);
    else{
      pan.pan.setTargetAtTime(side,at,.048);
      level.gain.setTargetAtTime(scale,at,.073);
      filter.frequency.setTargetAtTime(hz,at,.121)
    }
  }

  function emit(kind,loc,p,t,at,seed,amount=1){
    const [trim,focus,radius,variants,cut]=samples[kind];
    // Leave a channel free for the shutters, even in a crosswind.
    if(live.size>=(kind==='shutter'?5:4)||amount*weight<.038||
       hypot(loc.x-p.x,loc.y-earY,loc.z-p.z)>radius-.43)return;
    const ix=floor(hash(seed+36)*variants),key=kind+ix;
    if(!cache.has(key)){
       const buffer=towerFoley(ac,kind,ix);
       bytes+=8*buffer.length;cache.set(key,buffer)
    }
    const src=ac.createBufferSource(),filter=ac.createBiquadFilter();
    const pan=ac.createStereoPanner(),level=ac.createGain();
    src.buffer=cache.get(key);
    const fixed=kind==='shutter'||kind==='rotor';
    const speed=fixed?1:.929+.141*hash(seed-31);
    src.playbackRate.value=speed;
    filter.type='lowpass';filter.Q.value=.41;
    src.connect(filter);filter.connect(pan);pan.connect(level);level.connect(kind==='shutter'?linkage:bus);
    const start=at+.006;
    const v={kind,src,pan,level,filter,loc,focus,radius,cut,start,
       until:start+src.buffer.duration/speed,amplitude:trim*amount*(fixed?1:.85+.272*hash(seed+419))};
    follow(v,p,t,at,true);
    src.onended=()=>{
      live.delete(v);src.disconnect();filter.disconnect();pan.disconnect();level.disconnect()
    };
    src.start(start);live.add(v);started++;counts[kind]++;high=max(high,live.size);
    last={kind,t,at:start,ix,...v.loc,level:v.gain,pan:v.balance,distance:v.distance}
  }

  function cadence(t,period,first,spread,salt){
    const k=floor(t/period),key=imul(k,8999)+salt;
    const cue=k*period+first+spread*hash(key);
    return old<cue&&cue<=t?key:null
  }
  function ambient(p,t,at){
    const roof=zone==='crown',isle=zone==='ground',north=zone==='deck';
    const gust=cadence(t,6.837,1.018,2.16,761);
    if(gust!==null){
      const side=hash(gust+32)<.5?-1:1;
      const loc=point(p.x+side*(roof?4.79:5.61),earY+.54,p.z+6.52*hash(gust+833)-3.26);
      emit('wash',loc,p,t,at,gust,isle?.524:roof?.817+.216*bridge:.728+.142*arc)
    }
    const creak=cadence(t,9.419,3.728,2.517,1264);
    if(creak!==null){
      const loc=truss(p,zone,hash(creak+21)<.5?-1:1);
      emit('stay',loc,p,t,at,creak,isle?.45:roof?bridge:.646+.224*arc)
    }
    const harbour=cadence(t,31.69,4.352,7.61,613);
    if(harbour!==null){
      const basin=p.x< -224||p.z< -568;
      emit('port',basin?west:south,p,t,at,harbour,basin?.869:1)
    }
    if(isle){
      const slap=cadence(t,4.977,.522,2.638,28);
      if(slap!==null)emit('wake',low.source,p,t,at,slap)
    }
    if(north){
      const pin=cadence(t,11.918,1.741,3.683,379);
      if(pin!==null)emit('reed',table,p,t,at,pin)
    }
    if(roof){
      const step=floor(phase/tooth);
      if(Number.isFinite(prior)&&Math.abs(phase-prior)<.019&&floor(prior/tooth)!==step)
        emit('rotor',bearing(phase),p,t,at,step,step%4===0?1.04:.863)
    }
  }

  function tick(p,t,at=now(),location='ground',reduction=1,shift=null,weighCover=0,orbit=null){
    const amp=clamp(reduction);
    const base=location==='ground'?datum:location==='deck'?DECK:location==='crown'?summit.y:NaN;
    if(!p||p.film||!(amp>0)||!Number.isFinite(t+at+base+p.x+p.z+(p.y??0)+(p.a??0))||
       abs((p.y??base+1.73)-base-1.73)>5.17||p.x< -301||p.x> -102||p.z< -641||p.z> -489){
      if(duck)mute(Number.isFinite(at)?at:now());
      return false
    }
    if(duck&&(zone!==location||t<old||t-old>.47||at<clock||at-clock>.52||
             hypot(x0-p.x,z0-p.z)>7.86))mute(at);
    const {x,z}=p;
    prior=Number.isFinite(old)?phase:NaN;phase=location==='crown'&&orbit?orbit.limbAt().phase:0;
    weight=1;exposure=1;bridge=arc=0;
    if(location==='ground'){
      if(!low||hypot(low.x-x,low.z-z)>.41)low=lowWalk(x,z);
      weight=low.weight*(1-.915*weighCover);
      exposure=(1-.839*low.cover)*(1-.932*weighCover);
      area=weighCover>.5?'scales':low.cover>.492?'hall':'isle'
    }else if(location==='deck'){
      const d=hypot((x-rim.x)/rim.a,(z-rim.z)/rim.b);
      arc=1-smooth((abs(d-1)-.043)/.097);
      const lane=1-smooth((abs(x-linkX)-3.4)/12);
      const outside=max(arc,smooth((-z-547)/11.727)*lane,smooth((-z-606)/9.04));
      exposure=.082+.918*outside;
      area=hypot(x-table.x,z-table.z)<17?'window':arc>.6?'arc':z< -548?'walk':'room'
    }else{
      bridge=smooth((skyPier.base+6.73-z)/10.621);
      exposure=.824+.176*bridge;
      area=bridge>.5?'glass':'orrery'
    }
    if(weight<=.001){if(duck)mute(at);else area='';return false}
    zone=location;
    if(!duck){old=t;visits++}
    if(amp!==duck){
      const ramp=amp<duck ? .034 : .129;
      bus.gain.setTargetAtTime(amp,at,ramp);
      linkage.gain.setTargetAtTime(Math.sqrt(amp),at,ramp);duck=amp
    }
    c=cos(p.a??0);s=sin(p.a??0);earY=p.y??base+1.73;
    for(const item of live){
      if(at>=item.until)live.delete(item);
      else follow(item,p,t,at,false)
    }

    // Read the real ledger edge. Merely opening a saved game, toggling V
    // or replaying the announcement does not operate the blind. A new
    // dispatch resets names to false and legitimately arms the next edge.
    const value=shift?.names??shift?.signed;
    const current=typeof value==='boolean'?value:null;
    const id=typeof shift?.sign==='function'?shift:null;
    if(location==='deck'&&ledger===id&&signed===false&&current===true){
      emit('shutter',shutter,p,t,at,47)
    }
    signed=current;ledger=id;
    if(old<t)ambient(p,t,at);
    old=t;clock=at;x0=x;z0=z;
    return true
  }
  function state(){
    return {active:duck>0,zone,area,exposure,weight,duck,shutterDuck:Math.sqrt(duck),signed,playing:live.size,high,started,
      visits,counts:{...counts},buffers:cache.size,bytes,last:last&&{...last},
      streams:[...live].map(v=>({kind:v.kind,at:v.start,...v.loc,level:v.gain,
         pan:v.balance,distance:v.distance}))}
  }
  return {tick,mute,state}
}

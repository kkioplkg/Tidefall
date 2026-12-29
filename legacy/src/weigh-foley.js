// The weighing gallery is on the ground walk. Keep its acoustic boundary
// on its own three doors, away from the tide gauge and upstairs galleries.
import {scales,docks,inScales,weightFrame,rainDoor} from './weigh-plan.js';

const {cos,sin,PI,abs,min,max,hypot,exp,sqrt,round,imul}=Math;
const [bx,bz]=scales.balance,by=6.389,rate=24000,duration=2.55,tau=2*PI;
const teeth=[.2,.39,.58,.77,.96,1.15];
const clamp=t=>max(0,min(1,t)),smooth=t=>(t=clamp(t),t*t*(3-2*t));
const aim=(p,value,at,lag=.059)=>p.setTargetAtTime(value,at,lag);
const frames=t=>round(t*rate);
export function weighCover(p,level){
  if(level!=='ground'||p.film||p.y<scales.floor-.1||p.y>scales.slab+.06||
     p.z<scales.north||p.z>rainDoor.outer+.21||p.x<scales.west-1.94||p.x>scales.east+1.94)return 0;
  if(p.z>scales.south-1.92&&abs(p.x-rainDoor.x)<rainDoor.r+.7){
     const cut=smooth((rainDoor.r+.7-abs(p.x-rainDoor.x))/.883);
     const roof=smooth((rainDoor.outer+.21-p.z)/(rainDoor.outer+.21-scales.south+1.92));
     return p.z>scales.south?roof*cut:1-cut*(1-roof)
  }
  if(p.z>scales.south)return 0;
  const door=docks[p.x<scales.x?0:1],inside=(door.x-p.x)*door.side;
  const throat=smooth((scales.opening+.29-abs(p.z-door.z))/.74);
  const roof=smooth((inside+1.94)/5.53);
  return inScales(p.x,p.z)?1-throat*(1-roof):throat*roof
}
function random(seed){
  return ()=>((seed=(imul(1664525,seed)+1013904223)>>>0)/2147483648-1)
}

// Damped metal modes and friction. A short exponential drop models the
// first movement of a loaded plate against the spring.
function strike(samples,start,hz,level,decay,drop=.025){
  const first=frames(start),count=min(samples.length-first,frames(6*decay));
  const w=tau*hz/rate,fall=exp(-1/(rate*decay)),slip=exp(-1/(rate*.011));
  const offset=tau*hz*.011*drop;
  let pitch=offset;
  for(let i=0;i<count;i++){
    samples[first+i]+=level*min(1,i/34)*sin(i*w+offset-pitch);
    pitch*=slip;level*=fall
  }
}
function drag(samples,start,time,hz,level,rng,impulse=false){
  const first=frames(start),count=min(samples.length-first,frames(time));
  const h=1-exp(-tau*hz/rate),l=1-exp(-tau*hz*.33/rate),fall=exp(-5.48/count);
  let top=0,base=0,amp=1;
  for(let i=0;i<count;i++){
    const x=rng(),u=i/count;
    top+=(x-top)*h;base+=(x-base)*l;
    const b=4*u*(1-u),w=impulse?min(1,i/15)*amp:b*b*(.83+.17*cos(i*.0097));
    samples[first+i]+=level*w*(top-base);amp*=fall
  }
}

// Stereo early reflections precomputed on a separate return. The first
// two paths depend on the low roof and the masonry behind the beam.
function reflections(ac,signal){
  const b=ac.createBuffer(2,signal.length,rate),L=b.getChannelData(0),R=b.getChannelData(1);
  const ceiling=frames((2*(scales.slab-by)-1.77)/343),wall=frames(2*(bz-scales.north)/343);
  const left=frames(.0437),right=frames(.0573),far=frames(.0873);
  let u=0,v=0;
  for(let i=ceiling;i<signal.length;i++){
    u+=.359*(signal[i-ceiling]-u);
    v+=.264*((i>=wall?signal[i-wall]:0)-v);
    const tail=i>far?signal[i-far]:0;
    L[i]=.16*u+.086*v+.054*tail+(i>=left?.297*R[i-left]:0);
    R[i]=.097*u+.174*v+.044*tail+(i>=right?.317*L[i-right]:0)
  }
  return b
}
function balance(ac,reverse){
  const n=frames(duration),rng=random(reverse?477601:651931);
  const buffers=[0,1,2].map(()=>ac.createBuffer(1,n,rate));
  const dry=buffers.map(b=>b.getChannelData(0)),beam=dry[1];
  const end=dry[reverse?2:0],from=dry[reverse?0:2];
  const click=(a,t,hz,w)=>{
    drag(a,t,.052,2910,.173*w,rng,true);
    strike(a,t+.0006,hz,.033*w,.022,.05);
    strike(a,t+.0012,2.051*hz,.014*w,.016);
    strike(a,t+.009,.413*hz,.025*w,.028)
  };
  // The rods sit over the left pan. Six separate short contacts keep
  // each weight at the correct place, including when a second rod releases
  // at the instant the previous weight seats. The right pan only answers
  // through the six model chairs on it.
  const rods=[];
  click(beam,.03,reverse?391:329,1.16);
  strike(beam,.041,126,.042,.071,.182);
  drag(beam,.049,.173,502,.109,rng);
  drag(beam,.126,1.104,313,.026,rng);
  for(let i=0;i<6;i++){
    const t=teeth[i],j=reverse?5-i:i,hit=t+.19;
    const buf=ac.createBuffer(1,frames(.408),rate),rod=buf.getChannelData(0);
    rods.push({buf,offset:t-.029,rod:j,side:-1});
    const f=713-29*j+31*rng(),w=.96+.09*rng();
    drag(rod,0,.087,1278,.049*w,rng);
    click(rod,.029,reverse?f*.846:f,w);
    strike(beam,t+.006,181-j*4.1,.021,.058,.031);
    strike(rod,.039,f*1.472,.0084*w,.057,.008);
    drag(rod,.041,.159,reverse?1131:774,.052*w,rng);
    drag(rod,.219,.115,reverse?1367:821,.086*w,rng,true);
    strike(rod,.219,f*(reverse?.621:.342),.028*w,.032,.071);
    strike(rod,.224,f*1.743,.0047,.039,.011);
    if(i!==5)strike(dry[0],hit,reverse?237:142,.023*w,.051,.062);
    // Hinge play follows the load by a fraction of the beam's half-period.
    drag(dry[2],hit+.037,.1,1014,.043*w,rng,true);
    strike(dry[2],hit+.039,311+11*j,.008*w,.026,.023);
    strike(dry[2],hit+.048,869,.004*w,.037,.011)
  }
  // Transfer the mass. Reverse travel lifts the loaded tray and lets the
  // empty counterweight come home with a lighter knock.
  const load=reverse?.79:1;
  drag(end,1.207,.132,713,.096,rng);
  strike(beam,1.34,reverse?109:87,.068*load,.098,.132);
  strike(end,1.34,reverse?232:159,.055*load,.073,.119);
  strike(end,1.344,419,.027*load,.053);
  drag(end,1.34,.136,1482,.237*load,rng,true);
  click(end,1.358,reverse?624:508,.59);
  strike(beam,1.37,661,.009,.139,.004);
  for(const [t,w,side] of [[1.66,.62,from],[2.04,.38,end]]){
    drag(beam,t-.135,.134,683,.043*w,rng);
    strike(side,t,reverse?213:194,w*.052,.061,.042);
    strike(beam,t+.004,387,w*.027,.048);
    drag(side,t,.097,1709,w*.14,rng,true);
    strike(side,t+.008,1081,w*.009,.07,.008)
  }
  const sum=new Float32Array(n);
  for(let i=0;i<n;i++)sum[i]=dry[0][i]+dry[1][i]+dry[2][i];
  for(const {buf,offset} of rods){
    const a=buf.getChannelData(0),u=frames(offset);
    for(let i=0;i<a.length;i++)sum[i+u]+=a[i]
  }
  return [...buffers.map((buf,i)=>({buf,side:i-1})),{buf:reflections(ac,sum)},...rods]
}

export function weighFoley(ac,output,now,noise){
  const clips=new Map(),cache=[];
  let room=null,voice=null,last=null,count=0,heels=0,oldAt=-Infinity,oldT=-Infinity;
  const pan=(r,x,z,h)=>.864*((x-r.x)*r.cos-(z-r.z)*r.sin)/max(1.81,hypot(x-r.x,z-r.z,h-r.y));
  function cancel(at){
    if(!voice)return;
    aim(voice.level.gain,0,at,.01);
    for(const a of voice.parts)a.src.stop(at+.083);
    voice=null
  }
  function off(at=now()){
    if(!room)return;
    cancel(at);
    aim(room.out.gain,0,at,.011);
    for(const a of room.air)a.src.stop(at+.09);
    for(const a of room.steps.keys())a.stop(at+.09);
    const target=room.out;
    room.air[0].src.onended=()=>target.disconnect();
    room=null
  }
  function enter(at){
    const out=ac.createGain(),bed=ac.createGain(),hall=ac.createGain();
    out.gain.value=0;out.connect(output);
    bed.connect(out);hall.connect(out);
    const air=[244,462,167].map((hz,i)=>{
      const src=ac.createBufferSource(),filter=ac.createBiquadFilter();
      const volume=ac.createGain(),side=ac.createStereoPanner();
      src.buffer=noise;src.loop=true;
      filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=i===2?1.72:.84;
      volume.gain.value=0;
      src.connect(filter);filter.connect(volume);volume.connect(side);side.connect(bed);
      src.start(at,(at+i*1.713)%noise.duration);
      return {src,filter,side,volume}
    });
    return {out,bed,hall,air,steps:new Map()}
  }
  function locate(v,r,at,initial){
    const t=max(0,at-v.start),q=weightFrame(t,v.reverse);
    const R=2.641*cos(q.arm),H=2.641*sin(q.arm);
    for(const part of v.parts){
      if(!part.pan)continue;
      let x=part.side*R,y=part.side?scales.floor+1.013+part.side*H:by,z=part.side?.263:0;
      if(part.rod!=null){
        if(!initial&&t>part.offset+.408)continue;
        const u=q.values[part.rod];
        x=-2.641+(part.rod-2.5)*.305+(2.641-R)*u;
        y=scales.floor+1.537+(.078+1.013-H-1.537)*u;z=.239
      }
      const a=pan(r,bx+x,bz+z,y);
      if(initial)part.pan.pan.value=a;
      else aim(part.pan.pan,a,at,.031);
      part.balance=a
    }
    const d=r.distance;
    const volume=smooth((21-d)/9)/(1+(d/6.75)**1.82);
    if(initial)v.level.gain.value=volume;
    else aim(v.level.gain,volume,at,.059)
  }
  function weigh(n=6,reverse=false){
    const at=now();
    if(n!==6||!room||room.cover<.55||room.distance>8.61||at-oldAt>.36||
      voice&&at<voice.end)return false;
    const key=reverse?1:0;
    if(!clips.has(key))clips.set(key,balance(ac,reverse));
    const level=ac.createGain(),parts=[];
    level.connect(room.hall);
    const start=at+.003;
    for(const {buf,side,offset=0,rod} of clips.get(key)){
      const src=ac.createBufferSource(),pan=side==null?null:ac.createStereoPanner();
      src.buffer=buf;
      if(pan){src.connect(pan);pan.connect(level)}
      else src.connect(level);
      parts.push({src,pan,side,offset,rod})
    }
    voice={parts,start,end:start+duration,reverse,level};
    locate(voice,room,at,true);
    parts[0].src.onended=()=>level.disconnect();
    for(const part of parts)part.src.start(start+part.offset);
    last={start,end:start+duration,reverse,sequence:++count};
    return true
  }
  function heel(at,side,run){
    if(!room||room.cover<.03||room.steps.size>3)return;
    // A reflection of the existing foot contact, never a second footstep.
    const key=side===1?1:0;
    if(!cache[key]){
      const n=frames(.315),trace=new Float32Array(n),rng=random(5832+key);
      strike(trace,0,side===1?139:128,.056,.039,.214);
      drag(trace,0,.116,745,.18,rng,true);drag(trace,.017,.054,1926,.086,rng,true);
      cache[key]=reflections(ac,trace)
    }
    const set=room.steps,src=ac.createBufferSource(),gain=ac.createGain();
    src.buffer=cache[key];
    gain.gain.value=(run?.97:.76)*(1-.49*room.shelter);
    src.connect(gain);gain.connect(room.bed);set.set(src,at+src.buffer.duration);
    src.onended=()=>{set.delete(src);gain.disconnect();src.disconnect()};
    src.start(at);heels++
  }
  function tick(p,t,at,cover,duck){
    if(!cover||!duck||!Number.isFinite(p.x+p.z+t+at)){
      off(at);return
    }
    if(room&&(t<oldT||t-oldT>.45||at<oldAt||at-oldAt>.46||hypot(room.x-p.x,room.z-p.z)>7.36))off(at);
    if(!room)room=enter(at);
    const r=room;
    for(const [step,end] of r.steps)if(end<=at)r.steps.delete(step);
    r.x=p.x;r.y=p.y??by;r.z=p.z;r.cos=cos(p.a||0);r.sin=sin(p.a||0);
    r.distance=hypot(r.x-bx,r.y-by,r.z-bz);r.cover=cover;r.duck=duck;
    // The luggage counter and the bags lining the north wall screen the
    // visitor from the east door. Leave space for the counter's own action.
    const dx=max(0,abs(r.x+179.45)-4.65),dz=max(0,r.z+595.03);
    r.shelter=1-smooth(hypot(dx,dz)/4.79);
    aim(r.out.gain,cover,at,.052);aim(r.bed.gain,duck,at,.05);
    aim(r.hall.gain,sqrt(duck),at,.046);
    for(let i=0;i<3;i++){
      const door=docks[i],a=r.air[i];
      const d=door?hypot(r.x-door.x,r.z-door.z):0;
      const gain=(door ? .071/(1+(d/11.48)**2) : .032)*(1-.68*r.shelter);
      const q=door?pan(r,door.x,door.z,by+.64):.17*r.sin;
      const hz=(i===0?247:i===1?463:153)*(1+.083*sin(t*.49+i*2.7));
      aim(a.volume.gain,gain*(.92+.13*sin(t*.637+1.36*i)+.08*cos(t*.827+3.1*i)),at,.114);
      aim(a.side.pan,q,at,.058);aim(a.filter.frequency,hz,at,.27);
      a.gain=gain;a.pan=q
    }
    if(voice){
      if(at>=voice.end)voice=null;
      else locate(voice,r,at,false)
    }
    oldT=t;oldAt=at
  }
  function state(){
    const at=now(),elapsed=voice?clamp((at-voice.start)/duration)*duration:0;
    return {active:!!room,cover:room?.cover||0,duck:room?.duck||0,shelter:room?.shelter||0,
      distance:room?.distance??null,playing:!!voice&&at<voice.end,count,heels,elapsed,
      direction:last?(last.reverse?'reverse':'forward'):'',last:last&&{...last},
      teeth:teeth.filter(t=>elapsed>=t).length,reflections:room?.steps.size||0,
      air:room?.air.map(({pan,gain})=>({pan,gain}))||[],
      pans:voice?.parts.slice(0,3).map(v=>v.balance)||[],
      rods:voice?.parts.slice(4).map(v=>v.balance)||[]}
  }
  return {tick,weigh,heel,off,state}
}

// Short-range foley driven by the visible freight vehicles. +Z on each van
// is the nose, so the shutter moves behind the four lift shoes.
import {lots,homeLayout} from './north-plan.js';
const {abs,cos,sin,sqrt,PI,min,max,round,exp,imul}=Math;
const tau=PI*2,rate=24000;
const clamp=(x,l=0,h=1)=>max(l,min(h,x));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const aim=(param,value,t,lag=.044)=>param.setTargetAtTime(value,t,lag);
const kinds={
  basin: {idle:61,load:51,air:237,timbre:[1,.39,.15,.086],shell:151,hinge:432,weight:1.11},
  glass: {idle:93,load:57,air:436,timbre:[1,.19,.09,.035],shell:231,hinge:845,weight:.87},
  seam:  {idle:81,load:53,air:328,timbre:[1,.16,.29,.058],shell:179,hinge:623,weight:.97},
  letter:{idle:76,load:84,air:372,timbre:[1,.33,.08,.14],shell:197,hinge:713,weight:.95}
};
function random(seed){
  return ()=>((seed=(imul(seed,1664525)+1013904223)>>>0)/2147483648-1)
}

// Strike a damped shell, slide its material, then engage the catch. The last
// strike is its own buffer: the *visible* return to zero triggers it.
function mechanism(ac,kind,event){
  const {shell,hinge,weight}=kinds[kind],lock=event==='lock',open=event==='open';
  const rng=random(11777*shell+(open?17:lock?29:43));
  const b=ac.createBuffer(1,round(rate*(lock?.291:open?.742:.714)),rate),v=b.getChannelData(0);
  function ring(at,f,level,decay,slip=0){
    const j=round(at*rate),n=min(v.length-j,round(decay*rate*6));
    const fall=exp(-1/(rate*decay)),drift=exp(-1/(rate*.014)),step=tau*f/rate;
    let env=level,pitch=slip*.014*tau*f;
    const start=pitch;
    for(let i=0;i<n;i++){
      v[j+i]+=env*min(1,i/(rate*.0018))*sin(i*step+start-pitch);
      env*=fall;pitch*=drift
    }
  }
  function rub(at,d,hz,level,quick=false){
    const j=round(at*rate),n=min(v.length-j,round(d*rate));
    const hi=1-exp(-tau*hz/rate),lo=1-exp(-tau*hz*.29/rate);
    const decay=exp(-5.4/n);
    let top=0,base=0,amp=1;
    for(let i=0;i<n;i++){
      const x=rng(),u=i/n;
      top+=hi*(x-top);base+=lo*(x-base);
      const r=4*u*(1-u),w=quick?min(1,i/26)*amp:r*sqrt(r)*(.87+.13*r);
      v[j+i]+=(top-base)*w*level; amp*=decay
    }
  }
  function peg(t,f,strength){
    ring(t,f,strength*.036,.021,.071);
    ring(t+.0017,2.393*f,strength*.013,.016);
    rub(t,.069,2563,strength*.19,true)
  }
  if(lock){
    // The leading edge is padded on glass racks. A second, lighter metal
    // catch follows the main bolt at a different spacing for each body.
    ring(.001,shell*.74,.044*weight,.039,.371);
    ring(.002,shell*1.642,.022,.027,.074);
    peg(.003,hinge,.79*weight);
    peg(({basin:.073,glass:.044,seam:.096,letter:.056})[kind],1.39*hinge,.53*weight);
    if(kind==='letter')ring(.056,1633,.008,.039);
    if(kind==='basin')rub(.012,.169,781,.102,true)
  }else{
    if(open){peg(.001,hinge,.68*weight);ring(.004,shell,.025,.04,.067)}
    const start=open?.04:.002;
    rub(start,.642,shell*3.4,.073*weight);
    rub(start+.067,.539,hinge*1.51,.037);
    if(kind==='basin'){
      for(let j=0;j<7;j++)peg(start+.08+j*.073+.008*rng(),412+j*16,(j===0?.44:.257));
      ring(start+.47,306,.008,.043,.08)
    }else if(kind==='glass'){
      rub(start,.411,2871,.079,true);
      rub(start+.02,.426,1691,.059);
      for(const f of [1093,1509])ring(start+.087,f,.0049,.083,.006)
    }else if(kind==='seam'){
      // Perforated film slips a little faster in the middle of the stroke.
      for(let j=0;j<13;j++){
        const frac=(j+.5)/13,t=start+.033+.554*Math.acos(1-2*frac)/PI;
        const w=.28+.16*cos(j*2.61);
        rub(t,.045,3549,.125*w,true);ring(t,782+20*rng(),.017*w,.009)
      }
    }else{
      for(const [t,d] of [[.063,.196],[.157,.251],[.347,.146]])rub(start+t,d,3245,.058);
      peg(start+.163,961,.38);peg(start+.214,1208,.21)
    }
    if(open)peg(.659,hinge*.73,.34)
  }
  for(let i=0;i<v.length;i++)v[i]*=min(1,i/22,(v.length-1-i)/272);
  return b
}

export function porterFoley(ac,output){
  const voices=new Map(),cache=new Map();
  const rooms=lots().filter(b=>b.use==='housing').map(homeLayout);
  const counts={open:0,close:0,lock:0};
  let noise,last=null,starts=0,lastEvent=null;
  function begin(car,kind,at){
    if(!noise){
      noise=ac.createBuffer(1,65591,rate);
      const a=noise.getChannelData(0),rng=random(178325);
      for(let i=0;i<a.length;i++)a[i]=rng()
    }
    const wheel=kinds[kind],id=car.id;
    const out=ac.createGain(),hull=ac.createStereoPanner(),rear=ac.createStereoPanner(),gate=ac.createGain();
    out.gain.value=0;out.connect(output);hull.connect(out);rear.connect(gate);gate.connect(out);
    const motor=ac.createOscillator(),fan=ac.createBufferSource(),air=ac.createBiquadFilter();
    const rotary=ac.createGain(),jet=ac.createGain();
    if(!cache.has(kind))cache.set(kind,ac.createPeriodicWave(new Float32Array(5),Float32Array.of(0,...wheel.timbre)));
    motor.setPeriodicWave(cache.get(kind));
    motor.frequency.value=wheel.idle;rotary.gain.value=jet.gain.value=0;
    air.type='bandpass';air.frequency.value=wheel.air;air.Q.value=.82;
    fan.buffer=noise;fan.loop=true;fan.connect(air);air.connect(jet);jet.connect(hull);
    motor.connect(rotary);rotary.connect(hull);
    motor.start(at);fan.start(at,((id+13)*.597)%noise.duration);
    const voice={id,kind,out,hull,rear,gate,motor,rotary,fan,jet,air,shots:new Set(),hold:'',opened:0,mask:0};
    voices.set(id,voice);starts++;return voice
  }
  function release(v,at){
    aim(v.out.gain,0,at,.008);
    const end=at+.079;
    v.motor.stop(end);v.fan.stop(end);
    for(const src of v.shots)src.stop(end);
    v.motor.onended=()=>v.out.disconnect();
    voices.delete(v.id)
  }
  function off(at=ac.currentTime){
    for(const v of voices.values())release(v,at);
    last=null
  }
  function trigger(v,event,flag,at){
    if(v.mask&flag)return;
    v.mask|=flag;
    const key=v.kind+'/'+event;
    if(!cache.has(key))cache.set(key,mechanism(ac,v.kind,event));
    const src=ac.createBufferSource();
    src.buffer=cache.get(key);
    src.playbackRate.value=1+.019*sin(v.id*3.644+counts[event]*.871);
    src.connect(v.rear);v.shots.add(src);src.start(at);
    src.onended=()=>{src.disconnect();v.shots.delete(src)};
    counts[event]++;lastEvent={at,id:v.id,event,kind:v.kind}
  }
  function mix(p,t,at,level,fleet,duck=1){
    if(level!=='ground'||p.film||!fleet?.length||!(duck>0)||p.z> -553){
      if(last)off(at);return
    }
    // Common rooms share the ground level. Use the same façade as their
    // walks and close the freight channel at the inside edge of the door.
    for(const room of rooms){
      const depth=room.front-(p.x-room.x)*room.s;
      if(abs(room.z-p.z)<room.half&&depth>.05&&depth<5.06){if(last)off(at);return}
    }
    if(last&&(t<last.t||t-last.t>.33||at-last.at>.41||at<last.at||
       (p.x-last.x)**2+(p.z-last.z)**2>36))off(at);
    const dt=last?t-last.t:0;
    last={x:p.x,z:p.z,t,at};
    const y=p.y??6.4,A=cos(p.a||0),B=sin(p.a||0);
    let near,second,d1=Infinity,d2=Infinity;
    // Sticky assignments prevent two vehicles passing abreast from
    // repeatedly taking the same voice. No engine runs beyond the block.
    for(const car of fleet){
      const q=car.state;
      if(!q||!kinds[car.line?.variant]||!Number.isFinite(q.a+q.speed))continue;
      const dx=q.x-p.x,dz=q.z-p.z,dy=q.y+.54-y;
      const d=dx*dx+dy*dy+dz*dz;
      if(!(d<21*21)||abs(dy)>6.4)continue;
      const rank=d*(voices.has(car.id)?.794:1);
      if(rank<d1){second=near;d2=d1;near=car;d1=rank}
      else if(rank<d2){second=car;d2=rank}
    }
    for(const v of voices.values())if(v.id!==near?.id&&v.id!==second?.id)release(v,at);
    if(!near)return;
    for(const car of [near,second]){
      if(!car)break;
      const q=car.state,kind=car.line.variant,k=kinds[kind];
      const dx=q.x-p.x,dz=q.z-p.z,dy=q.y+.54-y,d=sqrt(dx*dx+dy*dy+dz*dz);
      const hold=q.hold||'',opened=q.opened||0;
      const fx=sin(q.a),fz=cos(q.a),u=dx-1.175*fx,w=dz-1.175*fz;
      const h=q.y+1.049-.329*(1-.979*opened)-y,r=sqrt(u*u+w*w+h*h);
      const azimuth=(x,z,r)=>.889*(x*A-z*B)/max(1.68,r);
      const pan=azimuth(dx,dz,d),door=azimuth(u,w,r);
      const speed=clamp(q.speed/6.95),load=clamp(abs(q.acc||0)/2.44);
      const gain=duck*ease((21-d)/11)/(1+(d/5.44)**1.84);
      let v=voices.get(car.id);
      if(v&&(kind!==v.kind||(v.x-q.x)**2+(v.z-q.z)**2>14)){
        release(v,at);v=null
      }
      const joined=!v;
      if(!v)v=begin(car,kind,at);
      const closing=joined||dt<=0?0:clamp((v.distance-d)/dt,-18,18);
      const doppler=343/(343-closing);
      const angle=(dx*fx+dz*fz)/max(1.7,d);
      const flutter=kind==='seam'?.079*sin(t*39.71+v.id):.026*sin(t*9.843+v.id);
      const hz=(k.idle+k.load*speed+.49*sin(2.693*t+v.id)+3.3*load)*doppler;
      if(joined){v.hull.pan.value=pan;v.rear.pan.value=door;v.motor.frequency.value=hz}
      aim(v.out.gain,gain,at,.036);
      aim(v.gate.gain,clamp((1+(d/5.44)**1.84)/(1+(r/4.91)**2),.41,1.18),at);
      aim(v.hull.pan,pan,at,.042);aim(v.rear.pan,door,at,.042);
      aim(v.motor.frequency,hz,at,.058);
      aim(v.rotary.gain,k.weight*(.0014+.0112*speed+.0035*load)*(1+flutter),at);
      aim(v.air.frequency,(k.air+451*speed+163*load)*(1-.214*angle)*doppler,at,.064);
      aim(v.jet.gain,(.005+.068*speed+.023*load)*(1+.172*angle+flutter),at);
      if(hold!==v.hold)v.mask=0;
      if(!joined&&hold&&hold===v.hold&&dt>0){
        if(!v.opened&&opened>0)trigger(v,'open',1,at);
        if(v.opened===1&&opened<1)trigger(v,'close',2,at);
        if(v.opened>0&&!opened)trigger(v,'lock',4,at)
      }
      v.x=q.x;v.z=q.z;v.distance=d;v.pan=pan;v.rearPan=door;v.gain=gain;v.hz=hz;
      v.radial=closing;v.hold=hold;v.opened=opened
    }
  }
  function state(){
    const live=Array.from(voices.values(),v=>({
      id:v.id,variant:v.kind,distance:v.distance,pan:v.pan,rearPan:v.rearPan,
      gain:v.gain,hz:v.hz,radial:v.radial,hold:v.hold,opened:v.opened
    }));
    return {active:!!live.length,live,starts,counts:{...counts},lastEvent}
  }
  return {mix,off,state}
}

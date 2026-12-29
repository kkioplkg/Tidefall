// Starmere after dark. Each sound is a finite, spatialised event. The source
// clock chooses the gesture while the audio clock plays it through its tail.
import {flocks,swim} from './bird-course.js';
import {shoreline,lakePier,onLakePier,inWater} from './waterfront-plan.js';
import {spill} from './upper-water-plan.js';
import {datum} from './north-plan.js';

const {sin,cos,PI,min,max,abs,hypot,floor,round,exp,imul}=Math;
const rate=24000,tau=2*PI;
const clamp=(v,a=0,b=1)=>min(b,max(a,v));
function smooth(v){v=clamp(v);return v*v*(3-2*v)}
function hash(k){
  k=imul(k^(k>>>16),0x7feb352d);k=imul(k^(k>>>15),0x846ca68b);
  return ((k^(k>>>16))>>>0)/4294967296
}

// No recorded material. The soft transients are generated at their first
// use, then reused with small changes in speed and distance. Time constants
// below are in seconds, including when the output device runs at 44.1 kHz.
const grains=new Map();
function pocket(bin){
  if(grains.has(bin))return grains.get(bin);
  const f=97*2**((bin+.12+.78*hash(bin+691))/14);
  const life=clamp(.0072*(.54+hash(bin+833))*(681/f)**.73,.0024,.017);
  const n=round(4.9*life*rate),sound=new Float32Array(n);
  let a=hash(bin+71)*tau,amp=1;
  const dp=tau*f/rate,bend=hash(bin+237)*.401,fall=exp(-1/(life*rate));
  for(let j=0;j<n;j++){
    a+=dp*(1+bend*j/n);
    sound[j]=amp*sin(a)*smooth(j*8/(life*rate))*min(1,(n-j-1)/23);
    amp*=fall
  }
  grains.set(bin,sound);
  return sound
}
function makeVoice(ac,type,variation){
  const v=voice[type];
  const x=new Float32Array(round(v.seconds*rate));
  let seed=round(1.31e6*v.seconds)+variation*3123+17*type.length;
  const rand=()=>((seed=(imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const range=(a,b)=>a+(b-a)*rand();

  // A gust has a broad, irregular contour. Grain is generated independently
  // of its slower gust envelope, avoiding an electric tremolo in the grass.
  function breath(t,d,a,lo,hi,attack=.24,ruffle=.24){
    const from=round(t*rate),n=min(x.length-from,round(d*rate));
    const c=1-exp(-tau*hi/rate),b=1-exp(-tau*lo/rate);
    let fast=0,slow=0,wind=0;
    const u=1/(n*attack),w=1/(n*(1-attack));
    for(let i=0;i<n;i++){
      const noise=rand()*2-1;
      fast+=c*(noise-fast);slow+=b*(fast-slow);
      wind+=.0038*(rand()*2-1-wind);
      const gate=smooth(min(i*u,(n-i-1)*w));
      x[i+from]+=a*gate*(fast-slow)*(1+clamp(11*wind,-1,1)*ruffle)
    }
  }

  // The short rise is the contraction of a trapped air pocket. Short
  // inharmonic modes in the rain chain die away before the water lands.
  function bead(t,hz,a,life,bend){
    const from=round(t*rate),n=min(round(life*rate*5),x.length-from);
    if(n<4)return;
    const phase=rand()*tau,dp=tau*hz/rate,df=dp*bend/n;
    const decay=exp(-1/(life*rate)),rise=1/max(9,life*rate*.14);
    const c=cos(df),s=sin(df);
    // Two rotating phasors integrate a short chirp. Updating the phase
    // increment here avoids a transcendental call for every droplet sample.
    let u=a*cos(phase),v=a*sin(phase),p=cos(dp)*decay,q=sin(dp)*decay;
    for(let i=0;i<n;i++){
      const next=u*p-v*q;
      v=u*q+v*p;u=next;
      const slope=p*c-q*s;
      q=p*s+q*c;p=slope;
      x[i+from]+=v*(i*rise<1?smooth(i*rise):1)*min(1,(n-i-1)*.0625)
    }
  }
  // Clouds of very small bubbles colour a lap or the skirt of a drop.
  // Larger pockets ring a little longer and lower. The positions are
  // clustered so individual splashes leave breathing space in the texture.
  function spray(t,d,n,scale,a){
    for(let i=0;i<n;i++){
      const age=rand(),centre=t+d*age;
      const strength=a*range(.24,1)*(.41+.59*sin(PI*age));
      const pitch=scale*range(173,418);
      for(let grain=0;grain<5;grain++){
        const f=pitch*2**(rand()*3.114);
        const at=round(rate*(centre+.094*rand()**2));
        const tone=pocket(floor(Math.log2(f/97)*14));
        const amp=strength*range(.21,.87);
        const count=min(x.length-at,tone.length);
        for(let j=0;j<count;j++)x[at+j]+=amp*tone[j]
      }
      if(i%3===0)breath(centre,.028+rand()*.084,1.041*strength,787,4931,.129)
    }
  }
  function pat(t,weight){
    breath(t,.144,weight*.743,74,537,.156);
    breath(t+.011,.157,weight*.442,549,3871,.083);
    spray(t+.009,.156,17,.886,.218*weight);
    for(let j=0;j<5;j++){
      bead(t+.064*rand(),range(109,261),weight*range(.036,.158),range(.011,.031),range(-.017,.352))
    }
  }

  // Two soft oscillations drift at different speeds. Breath and irregular
  // pressure turn the double contact call into a short, broken trill.
  function throat(t,d,f,a,arc,droop){
    const from=round(t*rate),n=round(d*rate);
    let phase=0,mate=0,soft=0,tremor=0,air=0,tone=0,sigh=0;
    const trill=range(18.87,32.37),bend=range(.6,3.79);
    const turn=range(.29,.61),breathy=range(.093,.184);
    const duet=range(.913,.981),shape=range(.094,.253);
    for(let i=0;i<n;i++){
      const u=i/n,s=i/rate;
      soft+=.061*(rand()*2-1-soft);tremor+=.022*(soft-tremor);
      air+=.51*(rand()*2-1-air);tone+=.128*(air-tone);sigh+=.058*(tone-sigh);
      const gate=smooth(u/shape)*smooth((1-u)/.318);
      const flutter=tau*s*trill+1.75*sin(s*43.2)+bend;
      const arch=sin(PI*min(1,u**.744));
      const pitch=.85+arc*arch+.125*smooth(u/.32)-u*droop+.028*sin(flutter)+.289*tremor;
      phase+=tau*f*pitch/rate;
      mate+=tau*f*(pitch*duet+.009*cos(s*129)+.055*soft)/rate;
      const grain=.6+.29*sin(flutter)+.12*sin(flutter*1.519)+.17*soft;
      const pressure=.876-.34*exp(-((u-turn)**2)/.0028)+.16*soft;
      const secondary=.226*sin(mate+.069*sin(phase))+.123*sin(mate*1.999);
      const vocal=.398*sin(phase)+.255*sin(2.018*phase+.346*sin(flutter))+
                  .133*sin(3.011*phase+soft)+.072*sin(phase*.504);
      const rasp=(tone-sigh)*.682+(air-tone)*breathy;
      x[i+from]+=a*gate*pressure*(grain*(vocal+secondary)+rasp)
    }
  }

  if(type==='lap'){
    breath(.02,2.177,.149,39,186,.432,.75);
    // A small wake spilling over a shelf in several unequal ripples.
    const a=range(.113,.337),b=a+range(.212,.716),c=b+range(.324,.746);
    for(const [at,d,loud] of [[a,.475,.192],[b,.675,.272],[c,.684,.146]]){
       breath(at,d,.417*loud,217,1067,.347,.63);
       spray(at,d*.832,22,.86,.436*loud);
       for(let i=0;i<12;i++){
         bead(at+rand()*d,range(117,319),.265*loud,range(.014,.037),range(.03,.35))
       }
    }
    spray(.092,2.126,41,1.481,.044)
  }else if(type==='reeds'){
    breath(.013,1.813,.136,586,2529,.417,.74);
    for(let k=0;k<5;k++){
      const t=.076+rand()*1.703;
      breath(t,range(.109,.257),range(.029,.127),1340,range(2660,5780),.19,.63);
      for(let j=0;j<4;j++)breath(t+.273*rand(),range(.018,.071),range(.026,.103),2213,4931,.13,.4)
    }
    breath(1.198,1.134,.083,382,1670,.367,.62)
  }else if(type==='dive'||type==='surface'){
    const down=type==='dive';
    pat(down ? .034 : .083,down ? .514 : .278);
    breath(.021,.55,.248,79,578,.31);
    breath(.092,.607,.104,481,2418,.163,.364);
    if(down){
      bead(.114,range(171,250),.114,.025,-.196);
      spray(.108,.379,34,.63,.093);
      spray(.443,.244,16,.56,.058)
    }else{
      breath(.214,.471,.157,427,1512,.36);
      spray(.053,.317,17,.977,.083);
      spray(.294,.449,31,1.224,.061)
    }
  }else if(type==='rise'||type==='skim'){
    const rising=type==='rise';
    // Four strokes at roughly the wing cycle of the two visiting birds.
    // Resistance of the surface falls while they climb and rises on return.
    const step=range(.315,.348);
    for(let j=0;j<4;j++){
      const t=.014+j*step+range(0,.024);
      const width=range(.237,.312),force=.84-.097*j;
      breath(t,width,.63*force,71,462,.326,.23);
      breath(t+.043,width*.646,.35*force,508,1472,.353,.48);
      breath(t+.098,.109,.127*force,1549,4172,.23,.38);
      if(rising?j<2:j===1){
        const impact=rising?t+.069:t+.033;
        pat(impact,j===0 ? .55 : .36);
        spray(impact+.011,.444,26,.872,.083)
      }
    }
    breath(rising ? .084 : .289,.913,.251,221,1344,.24,.39)
  }else if(type==='call'||type==='reply'){
    const f=(type==='reply'?[531,631,506]:[329,411,348])[variation];
    if(type==='reply'){
      throat(.079,.141,f,.56,.21,.067);
      throat(.243,.247,f*1.143,.791,.232,.137);
      if(variation===1)throat(.546,.119,f*.939,.412,.127,.13)
    }else{
      const a=range(.039,.113),b=a+range(.138,.302);
      throat(a,.139,f*.953,.457,.159,.044);
      throat(b,range(.263,.391),f,.954,.171,.147);
      if(variation===0)throat(.799,.123,f*.926,.291,.13,.129)
    }
  }else if(type==='weir'){
    // A continuous fan of water, heard from under the lowest bridge.
    // Offset the low turbulence and the hiss of spray. The envelope
    // overlaps the next sheet with approximately constant power.
    const span=v.seconds;
    breath(.014,span-.023,.331,63,431,.412,.148);
    breath(.009,span-.021,.136,384,1592,.617,.118);
    breath(.021,span-.031,.077,1137,4689,.477,.127);
    for(let i=0;i<7;i++){
       const t=.076+i*.496+range(.003,.268);
       breath(t,range(.589,1.158),range(.053,.094),118,791,.33,.247);
       spray(t,.577,20,range(.631,.94),range(.011,.026))
    }
    for(let i=0;i<x.length;i++){
       const f=i/x.length;
       x[i]*=Math.sqrt(smooth(min(f,1-f)*3))
    }
  }else if(type==='chain'){
    const base=[584,734,829][variation%3];
    const n=variation%4===2?3:variation%4===1?1:2;
    let t=.013;
    for(let i=0;i<n;i++){
      const f=base*range(.887,1.103),a=range(.41,.78)/(1+i*.37);
      const wet=t+range(.092,.203);
      // Small beads move link by link. The last drop lands on the pool,
      // after the more distant metallic contact has nearly died away.
      breath(t,.061,.107*a,1110,4577,.096);
      for(const [ratio,strength,decay] of [[1,.062,.068],[1.772,.052,.061],
           [2.894,.047,.037],[4.826,.019,.027]]){
        bead(t,f*ratio,a*strength,decay,.007)
      }
      spray(t+.012,.037,3,1.16,.047*a);
      bead(wet,range(476,786),.157*a,range(.013,.024),range(.149,.341));
      breath(wet,.121,.136*a,551,2951,.126);
      spray(wet+.003,.104,8,1.031,.074*a);
      t+=range(.127,.417)
    }
  }else if(type==='fall'){
    // The valve controls loudness. Paired, short fades overlap over a
    // stationary texture, so a fully open curtain never pumps on a beat.
    const pitch=[1,.813,1.298][variation%3];
    const low=1-exp(-tau*139*pitch/rate),mid=1-exp(-tau*657*pitch/rate);
    const upper=1-exp(-tau*3096*pitch/rate);
    let a=0,b=0,c=0,d=0;
    for(let i=0;i<x.length;i++){
       const noise=rand()*2-1;
       a+=upper*(noise-a);b+=mid*(a-b);c+=low*(b-c);
       d+=.0027*(noise-d);
       x[i]=(.318*(b-c)+.127*(a-b)+.022*(noise-a)+.406*c)*(.969+2.73*d)
    }
    for(let k=0;k<9;k++){
       const t=range(.042,.176)+k*.277;
       const pulse=range(.76,1.28);
       spray(t,.343,13,pitch*1.874,pulse*.117);
       spray(t,.267,7,pitch*1.031,pulse*.092);
       if(k===1||k===3||k===6){
         bead(t+.085,range(553,834)*pitch,.073,.081,.009);
         bead(t+.083,range(1481,1756)*pitch,.042,.051,.006)
       }
    }
    for(let i=0;i<x.length;i++){
       x[i]*=Math.sqrt(smooth(min(i/(rate*.351),(x.length-1-i)/(rate*.382))))
    }
  }

  // Quiet asymmetric reflections, already in the buffer. Stopping the
  // source also stops every reflection on leaving the park or muting.
  let peak=0;
  for(let i=0;i<x.length;i++)peak=max(peak,abs(x[i]));
  const cry=type==='call'||type==='reply';
  const buf=ac.createBuffer(2,x.length+(cry?17443:5281),rate);
  const gain=.641/max(peak,.001);
  for(let c=0;c<2;c++){
    const samples=buf.getChannelData(c);
    const a=c?1271:824,b=c?2561:3293;
    const wall=c?4349:3821,level=cry ? .161 : .092;
    let shade=0,edge=0;
    for(let k=0;k<samples.length;k++){
      const dry=k<x.length?x[k]*gain:0;
      shade+=.311*(dry-shade);
      const echo=k>=wall?samples[k-wall]:0;
      edge+=.194*(echo-edge);
      samples[k]+=(dry+edge*level)*min(1,(samples.length-k-1)/211);
      if(k<x.length){
        samples[k+a]+=shade*.214;
        samples[k+b]-=shade*.131
      }
    }
  }
  return buf
}

// Focus and cut-off are in world metres. The last quarter of each radius
// fades continuously to silence. Calls carry farther over the water.
const lowLip=spill(1,.5,1);
const voice={
 weir:   {seconds:4.263,focus:22.8,radius:35.4,level:.062,variants:5},
 lap:    {seconds:2.591,focus:8.9, radius:23,level:.054,variants:5},
 reeds:  {seconds:2.347,focus:6.8, radius:18,level:.027,variants:3},
 dive:   {seconds:.983, focus:14.3,radius:34,level:.09, variants:3},
 surface:{seconds:1.017,focus:12.3,radius:31,level:.081,variants:3},
 rise:   {seconds:1.428,focus:19.2,radius:46,level:.088,variants:2},
 skim:   {seconds:1.428,focus:18.3,radius:45,level:.082,variants:2},
 call:   {seconds:.992, focus:17.8,radius:52,level:.053,variants:3},
 reply:  {seconds:.791, focus:21.2,radius:57,level:.041,variants:3},
 chain:  {seconds:1.497,focus:7.4, radius:21,level:.036,variants:12},
 fall:   {seconds:2.786,focus:22.7,radius:59,level:.046,variants:6}
};
const umbrellas=[[-181,-900,13.56],[-222,-899,11.72],[-159,-884,8.97]];
const divers=[2,5,11,12,15];
const visitors=flocks.map((row,i)=>row[4]===0?i:-1).filter(i=>i>=0);
const moving=[...divers,...visitors];
// First adult, second adult, distant responder, start and approximate period.
const parties=[
 [0,1,2,4.26,32.914],[3,4,5,5.12,38.746],[6,6,9,6.91,43.42],
 [11,12,6,13.86,33.918],[13,14,15,8.49,41.613]
];
const ease=(v,scale)=>1/(1+(v/scale)**2);

function nearest(x,z){
  let closest=Infinity,index=0;
  for(let i=0;i<shoreline.length;i++){
    const [u,v]=shoreline[i];
    const d=(x-u)**2+(z-v)**2;
    if(d<closest){index=i;closest=d}
  }
  const pier=onLakePier(x,z)&&z<lakePier.foot-1.8;
  const distance=pier?0:Math.sqrt(closest);
  let rain=-1,rainDistance=Infinity;
  for(const [i,[cx,cz]] of umbrellas.entries()){
    const d=hypot(cx-x,cz-z);
    if(d<rainDistance){rainDistance=d;rain=i}
  }
  // Keep the paths between the three canopies continuous at full pressure.
  const boundary=hypot(max(0,-227-x,x+155),max(0,-906-z,z+882));
  const shelter=1-smooth((boundary-4.8)/11.1);
  return {x,z,index,pier,distance,rain,rainDistance,shelter}
}

export function lakeVoices(ac,output,now=()=>ac.currentTime){
  const buffers=new Map(),live=new Set(),positions=new Map();
  const counts=Object.fromEntries(Object.keys(voice).map(key=>[key,0]));
  const gate=ac.createGain();
  gate.gain.value=0;gate.connect(output);
  const pressure=[0,0,0],due=[0,0,0],falls=[0,0,0];
  let point=null,oldTime=NaN,oldClock=NaN,target=0,wet=false,canopy=false;
  let bank=1,nextWash=0,above=false;
  let x0=0,z0=0,nextCheck=0,chorus=null,last=null;
  let samples=0,high=0,started=0,serial=0,stopped=0;
  let cs=1,sn=0,field=null;
  function quiet(item,at){
    item.amp.gain.cancelScheduledValues(at);
    item.amp.gain.setTargetAtTime(0,at,.021);
    item.src.stop(at+.158);
    live.delete(item);stopped++
  }
  function reset(at){
    if(target){
      gate.gain.cancelScheduledValues(at);
      gate.gain.setTargetAtTime(0,at,.034)
    }
    for(const item of live)quiet(item,at);
    target=0;oldTime=oldClock=NaN;
    above=wet=canopy=false;nextWash=0;bank=1;point=chorus=field=null;positions.clear();pressure.fill(0);due.fill(0)
  }
  function mute(){reset(now())}
  function bird(id,t){samples++;return field?field.sample(id,t):swim(id,t)}
  function follow(item,p,at,start){
    const {pan,amp,filter,x,y,z,gain,config}=item;
    const dx=x-p.x,dz=z-p.z,dy=y-(p.y??datum+1.6);
    const d=hypot(dx,dz,dy);
    const balance=clamp((dx*cs-dz*sn)/max(1.6,d),-.88,.88);
    const facing=clamp((-dx*sn-dz*cs)/max(1.5,d),-1,1);
    const weight=ease(d,config.focus)*(1-smooth((d/config.radius-.71)/.29));
    const power=config===voice.weir?1+.28*(.58*pressure[0]+.26*pressure[1]+.16*pressure[2]):item.fan<0?1:Math.sqrt(pressure[item.fan])*point.shelter;
    const level=gain*weight*(.92+.08*facing)*power;
    item.level=level;item.balance=balance;
    const hz=clamp((1776+6921*ease(d,19))*(.847+.153*facing),1100,8700);
    if(start){
      pan.pan.value=balance;amp.gain.value=level;filter.frequency.value=hz;
      item.panAtStart=balance;item.gainAtStart=level
    }else if(d>config.radius+1.47)quiet(item,at);
    else{
      pan.pan.setTargetAtTime(balance,at,.058);
      amp.gain.setTargetAtTime(level,at,.077);
      filter.frequency.setTargetAtTime(hz,at,.116)
    }
  }

  function emit(type,pos,p,t,at,seed,id=-1,scale=1,version=-1,fan=-1){
    const config=voice[type];
    if(live.size>=6||hypot(pos.x-p.x,pos.z-p.z)>=config.radius-.43)return false;
    const ix=version<0?floor(hash(seed+17)*config.variants):version;
    const key=type+ix;
    if(!buffers.has(key))buffers.set(key,makeVoice(ac,type,ix));
    const src=ac.createBufferSource(),filter=ac.createBiquadFilter();
    const pan=ac.createStereoPanner(),amp=ac.createGain();
    src.buffer=buffers.get(key);
    src.playbackRate.value=(.933+.134*hash(seed-7))*(type==='chain'?[.933,1.084,1.039][ix%3]:1);
    filter.type='lowpass';filter.Q.value=.51;
    src.connect(filter);filter.connect(pan);pan.connect(amp);amp.connect(gate);
    const start=at+.008;
    const item={src,filter,pan,amp,id,config,fan,x:pos.x,y:pos.y??datum+.15,z:pos.z,
       gain:config.level*scale*(.827+.331*hash(seed+461)),until:start+src.buffer.duration/src.playbackRate.value};
    follow(item,p,at,true);
    src.onended=()=>{
      live.delete(item);src.disconnect();filter.disconnect();pan.disconnect();amp.disconnect()
    };
    src.start(start);live.add(item);
    high=max(live.size,high);counts[type]++;started++;
    if(fan>=0){
      falls[fan]++;
      due[fan]=t+(config.seconds-.369)/src.playbackRate.value
    }
    last={type,fan,bird:id,t,at:start,x:item.x,z:item.z,pan:item.panAtStart,level:item.gainAtStart};
    return true
  }

  function visit(p,t,at){
    if(t<nextCheck)return;
    nextCheck=t+.137;
    // Only a near diver or one of the two visiting birds can disturb the
    // surface here. Silent members of the other families are not sampled.
    for(const i of moving){
      const [u,v,rx,rz,period]=flocks[i];
      const close=period?hypot(u-p.x,v-p.z)<35+max(rx,rz):
        abs(p.x+193)<52&&min(abs(p.z+692),abs(p.z+822))<52;
      if(!close){positions.delete(i);continue}
      const q=bird(i,t),prev=positions.get(i);positions.set(i,q);
      if(!prev)continue;
      let type='';
      if(period){
         if(prev.dive<.17&&q.dive>=.17)type='dive';
         if(prev.dive>.24&&q.dive<=.24)type='surface'
      }else{
         if(prev.flight<.073&&q.flight>=.073)type='rise';
         if(prev.flight>.123&&q.flight<=.123)type='skim'
      }
      if(type)emit(type,q,p,t,at,round(t*7)+i*3127,i,period?1:(i===visitors[0]?1:.69))
    }
    if(field)return;
    for(const item of live){
      if(item.id<0)continue;
      const q=positions.get(item.id)||bird(item.id,t);
      item.x=q.x;item.y=q.y;item.z=q.z
    }
  }

  function calls(p,t,at){
    // The reply exists only if its partner was audible and we stayed by
    // the water. No delayed audio source is queued for a later shore visit.
    if(chorus&&chorus.when>oldTime&&chorus.when<=t){
      const {id,seed}=chorus;
      const q=bird(id,t);
      if(q.contact)emit('reply',q,p,t,at,seed,id,.91,id%3)
    }
    if(chorus&&t<chorus.until)return;
    for(const [a,b,other,phase,period] of parties){
      const n=floor(t/period),seed=1117*a+9277*n+71;
      const cue=period*n+phase+(hash(seed)-.5)*3.761;
      if(!(oldTime<cue&&cue<=t))continue;
      const id=hash(seed+8)>.43?a:b;
      if(hypot(flocks[id][0]-p.x,flocks[id][1]-p.z)>62)continue;
      const q=bird(id,t);
      if(!q.contact||!emit('call',q,p,t,at,seed,id,.94,(id+n%3+3)%3))continue;
      chorus={id:other,when:cue+1.711+1.241*hash(seed+13),
              until:cue+12+5.17*hash(seed+176),seed:seed+23};
      break
    }
  }

  function gesture(t,period,salt){
    const k=floor(t/period),seed=imul(k,7321)+salt;
    const onset=period*(k+.157+.659*hash(seed));
    return oldTime<onset&&onset<=t?seed:null
  }

  function water(p,t,at){
    const {index,pier,distance}=point;
    const lap=gesture(t,4.417,415);
    if(lap!==null){
      const side=hash(lap+32)>.5?1:-1;
      let x,z;
      if(pier){
        x=lakePier.x+side*(p.z<lakePier.tip+8?5.56:lakePier.w);
        z=p.z+hash(lap+443)*5.7-2.85
      }else{
        const j=(index+side*(1+floor(hash(lap+4)*3))+shoreline.length)%shoreline.length;
        [x,z]=shoreline[j]
      }
      emit('lap',{x,z},p,t,at,lap,-1,pier?1:.94)
    }
    const grass=gesture(t,7.78,1150);
    if(grass!==null&&!pier&&distance<16.7){
      const k=(index+(hash(grass+4)<.5?-2:2)+shoreline.length)%shoreline.length;
      const [x,z]=shoreline[k];
      emit('reeds',{x,z,y:datum+.87},p,t,at,grass)
    }
    visit(p,t,at);calls(p,t,at)
  }

  function rain(p,t,at){
    // Six chains per catchment, at the same radius and azimuth as the
    // metal links in mist-gardens. Drops remain local even after shutdown.
    const i=point.rain,[cx,cz,r]=umbrellas[i];
    const drip=gesture(t,[3.291,3.865,3.117][i],2163+17*i);
    if(drip!==null){
       const phi=floor(hash(drip+74)*6)*PI/3+i*.113;
       const reach=.743*(.973+3.463*r/13.56);
       const x=cx+sin(phi)*reach,z=cz+cos(phi)*reach;
       emit('chain',{x,z,y:datum+.819},p,t,at,drip,-1,.839-.11*pressure[i],i+floor(hash(drip-78)*4)*3)
    }
    // The pressure vector is owned by the animation. The nearest ambient
    // drops and each of the three stronger cascades use separate fall-offs.
    for(let k=0;k<3;k++){
      if(pressure[k]<.02||t<due[k])continue;
      const [x,z]=umbrellas[k];
      const seed=round(t*11)+k*712;
      const source={x,z,y:datum+1.24};
      if(!emit('fall',source,p,t,at,seed,-1,due[k]===0?1.083:.908,k+(hash(seed+435)>.5?3:0),k))due[k]=t+.217
    }
  }

  // The upstream park remains audible with the rain wheel shut. Use
  // the same moving sheet as the sculpture, even at the curved ends.
  function upstream(p,t,at){
    if(t<nextWash)return;
    const seed=round(31*t)+116711;
    const u=.5+bank*(.157+.216*hash(seed+43));
    const [x,y,z]=spill(1,u,1);
    if(emit('weir',{x,y,z},p,t,at,seed)){
       bank*=-1;
       nextWash=t+1.746+.235*hash(seed+748)
    }else nextWash=t+.232
  }

  function tick(p,t,at=now(),zone='ground',duck=1,levels=p?.rainPressure){
    const gain=clamp(duck);
    if(zone!=='ground'||!p||p.film||!(gain>0)||p.x< -272||p.x> -92||p.z> -612||p.z< -926||
       abs((p.y??datum+1.62)-datum-1.62)>4.6||!Number.isFinite(t+at+p.x+p.z+(p.y??0)+(p.a??0))){
       if(target)reset(Number.isFinite(at)?at:now());return false
    }
    const dt=t-oldTime;
    if(target&&(dt<0||dt>.466||at-oldClock>.51||at<oldClock||hypot(p.x-x0,p.z-z0)>6.71))reset(at);
    if(!point||hypot(p.x-point.x,p.z-point.z)>.62)point=nearest(p.x,p.z);
    field=p.lakeBirds?.sample?p.lakeBirds:null;
    wet=point.distance<23||!!field&&inWater(p.x,p.z,0);canopy=point.shelter>0||point.rainDistance<21;
    above=p.z< -901&&hypot(p.x-lowLip[0],p.z-lowLip[2])<voice.weir.radius+4.758;
    if(!wet&&!canopy&&!above){if(target)reset(at);return false}
    if(!target){
      oldTime=t;nextCheck=t;serial++;
    }
    if(!wet){positions.clear();chorus=null}
    for(let i=0;i<3;i++){
      const value=levels?.[i]??levels?.['xyz'[i]];
      pressure[i]=canopy&&point.shelter>0&&Number.isFinite(value)?clamp(value):0;
      if(pressure[i]<.02)due[i]=0
    }
    if(gain!==target){
       gate.gain.setTargetAtTime(gain,at,gain<target ? .043 : .118);target=gain
    }
    cs=cos(p.a??0);sn=sin(p.a??0);
    for(const item of live){
       if(at>=item.until)live.delete(item);
       else if(item.fan>=0&&pressure[item.fan]<.015)quiet(item,at);
       else{
         // Calls move with the same projected body as the water pass. The
         // slower cue clock below still controls dive and flight events.
         if(field&&item.id>=0){
            const q=bird(item.id,t);
            item.x=q.x;item.y=q.y;item.z=q.z
         }
         follow(item,p,at,false)
       }
    }
    if(oldTime<t){
       if(wet)water(p,t,at);
       if(canopy)rain(p,t,at);
       if(above)upstream(p,t,at)
    }
    oldTime=t;oldClock=at;x0=p.x;z0=p.z;
    return true
  }
  function state(){
    return {active:target>0,shore:wet,fallsNear:above,rain:canopy?point.rain:-1,duck:target,
      playing:live.size,high,started,stopped,birdSamples:samples,buffers:buffers.size,
      pressure:pressure.slice(),falls:falls.slice(),
      streams:[...live].filter(q=>q.fan>=0).map(q=>({fan:q.fan,level:q.level,pan:q.balance})),
      visits:serial,counts:{...counts},last:last&&{...last}}
  }
  return {tick,mute,state}
}

import {rightBankAir,quietRooms} from './aurora-air.js';
import {rillSound} from './parallax-plan.js';
import {arcFoley} from './arc-foley.js';
import {ternSound} from './tern-sound.js';
import {lilySound} from './lily-sound.js';
import {weighCover,weighFoley} from './weigh-foley.js';
import {porterFoley} from './porter-foley.js';
import {courtyardVoices} from './sound-courts.js';
import {meridianAir} from './meridian-air.js';
import {lakeVoices} from './lake-voices.js';
import {parkPlayer} from './park-player.js';
import {houseAudio} from './sound-houses.js';
import {fieldTape} from './field-tape.js';
import {dubTrack} from './dub-track.js';
import {nightRadio} from './night-radio.js';
import {galleryPlayer} from './gallery-player.js';
import {openAir} from './projector-audio.js';
import {reelPlayer} from './reel-player.js';
import {press,sleeves} from './sound-records.js';
import {trainTime} from './vehicles-train.js';
import {harbour} from './sound-port.js';
import {trackSound} from './sound-crossing.js';
import {airportSound} from './sound-nadir.js';
import {starmereSound} from './sound-starmere.js';
import {workshopCues} from './workshop-cues.js';
import {gardenScore} from './sound-garden.js';

const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const near=(r,scale)=>1/(1+(r/scale)**2);
const phase=(t,n)=>(t%n+n)%n;
const cross=(a,b,at)=>a<at&&b>=at;

// No audio graph, fetch or background timer exists before the user's gesture.
// Context and clock can be injected for rendering deterministic offline tests.
export function sound(create=()=>new AudioContext({latencyHint:'interactive'}),readTime=c=>c.currentTime){
  const radio=nightRadio(),tape=fieldTape();
  let park,houses,reel,local,ac,master,comp,activity,bus,echo,noise,enabled=false,muteTimer;
  let airL,airR,surf,foam,street,streetLight,line,body,brake,servo,vent,roof,hum;
  let coast,wetland,tower,courts,porters,weighing,lily,tern,arc,right;
  let traction,whine,elevator,transformer,groundTone,music,stage,waterfront,airport,track,band=null;
  let turntable='shop',side=-1,playing=null,ready=[],stepAt=0,heel=0,lapAt=0,lastMix=-1,lastBeat=-1;
  let oldT=-1,oldY=0,oldLoc='',lastP={x:0,y:1.8,z:2.6,a:0},state=0x773a31;
  const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
  const now=()=>readTime(ac);
  const set=(param,value,when,decay=.1)=>param.setTargetAtTime(value,when,decay);
  function level(value,to){
    const node=ac.createGain();node.gain.value=value;
    if(to)node.connect(to);return node;
  }
  function filter(type,hz,q,to){
    const f=ac.createBiquadFilter();f.type=type;f.frequency.value=hz;f.Q.value=q;
    if(to)f.connect(to);return f;
  }
  function panner(pan,to=bus){
    const n=ac.createStereoPanner();n.pan.value=pan;n.connect(to);return n;
  }
  function strip(pan=0){
    const panNode=panner(pan),gain=level(0,panNode);
    return {input:gain,amp:gain.gain,pan:panNode.pan};
  }
  function wash(hz,q,pan=0){
    const result=strip(pan),f=filter('bandpass',hz,q,result.input);
    const src=ac.createBufferSource();src.buffer=noise;src.loop=true;
    src.connect(f);src.start(now(),random()*noise.duration);
    result.pitch=f.frequency;return result;
  }
  function motor(frequency,pan=0){
    const result=strip(pan),osc=ac.createOscillator();
    osc.type='sine';osc.frequency.value=frequency;osc.connect(result.input);osc.start(now());
    result.pitch=osc.frequency;return result;
  }
  function build(){
    ac=create();
    master=level(0,ac.destination);
    comp=ac.createDynamicsCompressor();
    comp.threshold.value=-15;comp.knee.value=9;comp.ratio.value=3.6;
    comp.attack.value=.003;comp.release.value=.164;comp.connect(master);
    activity=level(1,comp);
    const city=level(1,activity);radio.setup(ac,city);tape.set(ac,city);
    reel=reelPlayer(ac,activity,city);bus=filter('highpass',28,.63,city);
    local=openAir(ac,bus,reel);
    houses=houseAudio(ac,bus,now);
    park=parkPlayer(ac,bus,now);
    wetland=lakeVoices(ac,bus,now);
    tower=meridianAir(ac,bus,now);
    // A short pair of offset reflections, shared across all one-shots.
    echo=level(1);
    for(const [seconds,amplitude,pan] of [[.083,.136,-.32],[.168,.076,.28]]){
      const d=ac.createDelay(.4);d.delayTime.value=seconds;
      const damp=filter('lowpass',2430,.34,level(amplitude,panner(pan)));
      echo.connect(d);d.connect(damp);
    }
    noise=ac.createBuffer(1,188231,24000);
    const a=noise.getChannelData(0);
    for(let j=0;j<a.length;j++)a[j]=2*random()-1;
    airL=wash(369,.76,-.83);airR=wash(487,.79,.79);
    surf=wash(207,.82);foam=wash(1190,1.18);
    street=wash(143,.93);streetLight=wash(874,.89);
    line=wash(110,.62);body=wash(371,1.06);
    brake=wash(1840,1.43);servo=wash(967,1.03);
    vent=wash(570,.92);roof=wash(274,.65);hum=wash(88,3.2);
    traction=motor(66);whine=motor(251);
    elevator=motor(107,-.13);transformer=motor(109.87,.24);groundTone=motor(73.415,-.31);
    stage=strip();stage.source=filter('lowpass',820,.48,stage.input);
    music=strip();music.source=filter('lowpass',8300,.34,music.input);
    track=trackSound({note,rustle,bell,motor,wash,set});
    airport=airportSound({note,rustle,bell,motor,wash,set});
    waterfront=harbour({ac,echo,panner,motor,wash,note,rustle,level,set});
    coast=starmereSound({ac,out:bus,bell,note,rustle,motor,wash,set});
    courts=courtyardVoices({note,rustle,motor,wash,set});
    porters=porterFoley(ac,bus);
    weighing=weighFoley(ac,bus,now,noise);
    lily=lilySound(ac,bus,noise,now);tern=ternSound(ac,bus,noise,now);arc=arcFoley(ac,bus,noise,now);right=rightBankAir(ac,bus,noise,now);
  }

  function envelope(node,start,peak,attack,length){
    const g=node.gain;
    g.setValueAtTime(0,start);
    g.linearRampToValueAtTime(peak,start+attack);
    g.exponentialRampToValueAtTime(.00001,start+length);
    g.linearRampToValueAtTime(0,start+length+.009);
  }
  function note(freq,amp,length,at,pan=0,end=freq,attack=.012){
    const osc=ac.createOscillator(),p=panner(pan),g=level(0,p);
    osc.frequency.setValueAtTime(freq,at);
    if(freq!==end)osc.frequency.exponentialRampToValueAtTime(end,at+length*.8);
    envelope(g,at,amp,attack,length);
    osc.connect(g);p.connect(echo);osc.start(at);osc.stop(at+length+.012);
  }
  function rustle(hz,q,amp,length,at,pan,attack=.008){
    const src=ac.createBufferSource(),p=panner(pan);
    const g=level(0,p),f=filter('bandpass',hz,q,g);
    src.buffer=noise;src.connect(f);p.connect(echo);
    envelope(g,at,amp,attack,length);
    src.start(at,random()*(noise.duration-length-.03));src.stop(at+length+.012);
  }
  function clap(source){
     if(!enabled||!lastP)return;
     const dx=source.x-lastP.x,dz=source.z-lastP.z,a=lastP.a;
     const dist=Math.hypot(dx,dz),level=.129/(1+.126*dist);
     const side=(dx*Math.cos(a)-dz*Math.sin(a))/Math.max(2.1,dist);
     for(let j=0;j<2;j++){
        const t=now()+(j?.755:.341)+dist/344;
        rustle(1051+83*j,1.548,level,.131,t,side,.002);
        rustle(1958-137*j,1.122,1.346*level,.056,t+.009,side,.003);
        rustle(632,.892,.907*level,.148,t+.022,side,.007)
     }
  }
  function bell(freq,amp,at,pan=0){
    note(freq,amp,1.45,at,pan,freq*.999,.019);
    note(freq*2.009,amp*.209,.89,at+.005,pan*.85,freq*2,.009);
    note(freq*3.012,amp*.053,.59,at+.006,pan*.64);
  }
  const tools=workshopCues({note,rustle});
  function startMachine(type,t,near,far,period){if(enabled)tools.start(type,t,near,far,period)}
  const nursery=gardenScore({note,bell,rustle});
  function shoe(walk,loc,indoors,byWater,time,cover){
    const step=typeof walk==='object';
    const run=step?walk.fast:walk>5,side=heel++%2?1:-1;
    const iron=step||loc==='platform'||loc==='train'||loc==='roof'||loc==='dryRoof'||loc==='seedRoof'||loc==='arcWorks'||loc==='bridge';
    const pan=side*(.074+random()*.07);
    const f=(indoors?134:iron?164:101)*(.94+random()*.12);
    const m=(run?1.09:.84)*(.9+random()*.18);
    note(f,.062*m,.183,time,pan,f*.47,.004);
    rustle(indoors?403:iron?711:324,.81,.29*m,.152,time,pan,.006);
    rustle(iron?2214:1530,1.13,.126*m,.184,time+.039,pan,.019);
    if(byWater>.57)rustle(1817,.93,.078*m,.336,time+.079,-pan,.023);
    if(iron)note(371,.017*m,.27,time+.013,pan,341,.002);
    if(cover>0)weighing.heel(time,side,run);
    stepAt=time+(step?.145:run?.286:.451)+random()*.018;
  }

  let listening=null;
  function galleryPlay(press,fail){
    if(!enabled)toggle();
    if(!listening)listening=galleryPlayer(ac,bus,press,fail);
    const at=now();
    rustle(1147,1.28,.057,.182,at,-.12);
    note(256,.044,.074,at,-.12,163,.002);
  }
  function toggle(){
    if(!ac)build();
    enabled=!enabled;
    if(!enabled){tools.stop();right?.off();weighing?.off();lily?.off();tern?.off();arc?.off();porters?.off(now());courts?.off(now());tower?.mute();wetland?.mute();park?.stop();houses?.stop();listening?.release();tape.stop();coast?.stop()}
    const at=now();
    clearTimeout(muteTimer);
    if(enabled){
      stepAt=at+.059;oldT=-1;oldLoc='';lastMix=-1;lastBeat=-1;
      if(!ac.startRendering)ac.resume().catch(()=>{enabled=false});
    } else if(!ac.startRendering){
      muteTimer=setTimeout(()=>{if(!enabled)ac.suspend().catch(()=>{})},490);
    }
    set(master.gain,enabled?.69:0,at,enabled?.082:.039);
    return enabled;
  }
  // Flicker's greeting. A fluttering breath excites three soft resonances.
  // The alternating intake/outflow has different pitch and pulse width.
  let catVoice=null,purrBuffer=null;
  function purr(point,listener){
    if(!enabled||catVoice&&now()<catVoice.finish)return;
    if(!purrBuffer){
      const sr=24000;
      purrBuffer=ac.createBuffer(1,sr*4,sr);
      const data=purrBuffer.getChannelData(0);
      let phase=0,prev=0,air=0;
      const tau=2*Math.PI;
      for(let i=0;i<data.length;i++){
        const t=i/sr,breath=Math.sin(3.78*t-.24),press=Math.abs(breath);
        phase+=tau*(24.74+1.724*breath+.81*Math.cos(6.1*t)+.31*Math.sin(41*t))/sr;
        const raw=random()-.5;
        air+=.17*(raw-air);
        const eff=.37+.63*Math.pow(press,.851);
        const ripple=.54+.46*Math.sin(phase);
        const gate=Math.min(1,t/.24,(4-t)/.48);
        const pulse=.36*Math.cos(3*phase)+.19*Math.sin(4*phase)+.166*Math.sin(5*phase)
          +.105*Math.sin(7*phase+.514)+.067*Math.sin(11*phase+.41*breath);
        const x=(pulse+air*(.096+.418*ripple))*eff;
        prev+=.37*(x-prev);data[i]=gate*prev;
      }
    }
    const at=now(),s=ac.createBufferSource(),v=strip();
    s.buffer=purrBuffer;s.connect(v.input);s.start(at);
    catVoice={...v,point,finish:at+4};followPurr(listener,at)
  }
  function followPurr(p,at){
    if(!catVoice)return;
    const {amp,pan,point,finish}=catVoice;
    if(at>=finish){catVoice=null;return}
    const dx=point.x-p.x,dz=point.z-p.z;
    const d=Math.hypot(dx,dz,(p.y??1.8)-point.y);
    set(amp,.233*near(d,2.6)*clamp((8-d)/3),at,.059);
    set(pan,clamp((dx*Math.cos(p.a)-dz*Math.sin(p.a))/Math.max(1,d),-.75,.75),at,.047)
  }
  function chime(n=0){
    if(!enabled)return;
    const at=now(),key=220*Math.pow(2,clamp(n,0,12)/12);
    [1,1.498,2.245].forEach((r,i)=>bell(key*r,.088/(1+.42*i),at+.131*i,(i-1)*.18));
  }

  function cueRecord(atHome=false){
    if(!enabled)toggle();
    const desk=atHome?'loft':'shop';
    const next=turntable===desk?(side+1)%4:0;
    turntable=desk;
    if(next<3&&!ready[next])ready[next]=press(ac,next);
    const at=now();
    if(playing){
      set(playing.gain,0,at,.102);
      playing.src.stop(at+.71);
      playing=null;
    }
    side=next;
    if(side===3)return '唱片已停转';
    const src=ac.createBufferSource();src.buffer=ready[side];src.loop=true;
    const trim=level(0,music.source);
    src.connect(trim);src.start(at+.042);set(trim.gain,1,at+.042,.123);
    playing={src,gain:trim.gain};
    mixRecord(lastP,at,atHome?'loft':'ground');
    return sleeves[side].title;
  }
  function mixRecord(p,time,loc){
    const {x,z,a=0,y=1.8}=p;
    const home=turntable==='loft';
    const dx=(home?-122.111:11.72)-x,dz=(home?-402.386:29.2625)-z,d=Math.hypot(dx,dz,y-(home?14.82:1.48));
    const inside=home?x< -121.6&&z> -410:x>8.12&&x<12.62&&Math.abs(dz)<4.5;
    const aperture=inside?1:.38+.62*near(dz,4.61);
    const lineOfSight=home?loc==='loft'&&z> -423:loc==='ground'&&x<12.83&&y<5.4;
    const doorOpen=lineOfSight?aperture:.036;
    const facing=(-Math.sin(a)*dx-Math.cos(a)*dz)/Math.max(1,d);
    const pan=(Math.cos(a)*dx-Math.sin(a)*dz)/Math.max(2.3,d);
    const dist=near(d,7.12)*clamp((30-d)/11);
    const gain=.41*dist*doorOpen*(.91+.09*facing);
    set(music.amp,gain,time,.129);
    set(music.pan,pan*(inside?.42:.72),time,.085);
    set(music.source.frequency,690+doorOpen*(inside?10000:5000)*(.83+.17*facing),time,.143);
  }

  function performance(p,t,time,loc){
    const x=-19.28-p.x,z=20.168-p.z,y=1.59-(p.y??1.8);
    const dist=Math.hypot(x,z,y);
    const nearRoom=dist<26&&loc==='ground'&&p.x>-24.7&&p.z>9&&p.z<33;
    if(!nearRoom&&!band)return;
    const inClub=nearRoom&&p.x< -8.46&&Math.abs(z)<4.65;
    const doorway=Math.hypot(p.x+8.47,p.z-20.16);
    const spill=inClub?1:.078+.53*near(doorway,5.3);
    const amount=nearRoom?.664*near(dist,10.4)*spill:0;
    const offset=t-time;
    if(nearRoom&&(!band||Math.abs(offset-band.offset)>.29)){
      if(band){
        set(band.gain,0,time,.017);band.source.stop(time+.091);
      }
      if(!ready[3])ready[3]=press(ac,3);
      const source=ac.createBufferSource();source.buffer=ready[3];source.loop=true;
      const trim=level(0,stage.source);source.connect(trim);
      source.start(time+.013,phase(t+.013,source.buffer.duration));
      set(trim.gain,1,time+.013,.036);
      band={gain:trim.gain,offset,source};
    }
    if(!nearRoom&&band){
      set(band.gain,0,time,.078);band.source.stop(time+.51);band=null;
    }
    const pan=(x*Math.cos(p.a||0)-z*Math.sin(p.a||0))/Math.max(2.7,dist);
    set(stage.amp,amount,time,.096);
    set(stage.pan,pan*.71,time,.078);
    set(stage.source.frequency,inClub?12700:800+2780*spill,time,.18);
  }
  // Eight hammers play the central motif of Night Window in the western
  // clock shop. Start notes just ahead of the mechanical contact, with
  // the same simulation time as the player, even after a map pause.
  let clockwork=null;
  function windClock(t,times,across=false){
    if(!enabled)toggle();
    clockwork={begin:t,times,hit:0,tick:0,across}
  }
  function workshop(p,t,at,loc){
    if(!clockwork||p.film)return;
    const s=t-clockwork.begin;
    if(s>13||s<-.11){clockwork=null;return}
    const dx=-208-p.x,dz=-404.8-p.z;
    const d=Math.hypot(dx,dz,6.77-(p.y??6.4));
    const direct=loc==='ground'&&Math.abs(dx)<7.81&&p.z> -411.7;
    // The South Quay hears the bell but not the escapement or hammer noise.
    const distant=clockwork.across&&p.z> -135;
    const strength=distant?.64*near(d,690):near(d,7.23)*(direct?1:.143)*clamp((24-d)/9);
    const stereo=(dx*Math.cos(p.a)-dz*Math.sin(p.a))/Math.max(2.86,d);
    const {times}=clockwork;
    while(!distant&&clockwork.tick<38&&clockwork.tick*.3<=s+.067){
      const n=clockwork.tick++,offset=.3*n-s;
      if(offset<-.095||strength<.011)continue;
      const pan=clamp(stereo*.66+(n%2?.202:-.202),-.92,.92);
      const t0=at+Math.max(.002,offset);
      rustle(n%2?3370:2354,2.54,.119*strength,.079,t0,pan,.003);
      note(n%2?747:616,.019*strength,.072,t0,pan,551,.002)
    }
    const order=[0,1,2,3,2,1,0,3],pitch=[76,69,65,62];
    while(clockwork.hit<times.length&&times[clockwork.hit]<=s+.069){
      const i=clockwork.hit++,offset=times[i]-s;
      if(offset<-.128||strength<.004)continue;
      const bell=order[i],n=pitch[bell],f=440*2**((n-69)/12);
      const t0=at+Math.max(.003,offset);
      const pan=clamp(stereo*.61+(bell%2?-.24:.24),-.96,.96);
      const long=i===7?1.34:1;
      if(distant){
        const az=stereo*.71;
        for(const [r,a,l] of [[.5,.059,3.93],[1,.168,3.42],[1.191,.015,1.7],[1.498,.036,2.33],[2.003,.058,1.95]]){
          note(f*r,strength*a,l*long,t0,az,f*r*.9993,.041)
        }
        note(f*1.003,strength*.074,3.46*long,t0+.052,az*.23,f*1.001,.069);
        note(f,strength*.043,2.64*long,t0+.261,-az*.65,f*.9998,.13);
        continue
      }
      rustle(2284,1.21,.117*strength,.114,t0,pan,.003);
      // Hum, prime, tierce, quint and nominal of each bronze bell.
      for(const [ratio,amplitude,decay] of [[.502,.049,3.8],[1,.12,3.72],[1.193,.021,1.47],[1.506,.024,2.26],[2.011,.071,1.54],[2.69,.018,.414],[3.04,.013,.52],[4.043,.014,.35]]){
        note(f*ratio,amplitude*strength,decay*long,t0,pan,f*ratio*.9994,.006);
      }
      note(f*1.0026,.061*strength,3.18*long,t0+.017,pan*.27,f*1.0014,.037)
    }
  }
  // The ceiling winch is indexed by the same simulation clock as the mobile.
  // Freeze-frame and the map cannot enqueue notes that have not happened yet.
  let winch=null;
  function unfold(t,again){
    if(!enabled)toggle();
    winch={begin:t+(again?3.18:0),play:t,last:-.1,tick:0}
  }
  function gallery(p,t,at,loc){
    if(!winch||p.film)return;
    const age=t-winch.begin;
    if(age>7||t<winch.play-.1||loc!=='deck'){winch=null;return}
    const x=-184.228-p.x,z=-534.612-p.z,d=Math.hypot(x,z);
    const pan=clamp((x*Math.cos(p.a)-z*Math.sin(p.a))/Math.max(3,d),-.81,.81);
    const gain=near(d,14);
    while(winch.tick<36&&(winch.tick*.127<=age+.036)){
      const k=winch.tick++;
      if(age-k*.127<.1){
       const w=.19+.81*Math.sin(k/35*Math.PI);
       rustle(1540+k%3*211,2.84,.037*w*gain,.116,at,pan,.005);
       note(286+w*72,.011*w*gain,.123,at,pan,228,.009)
      }
    }
    for(const [hit,hz] of [[.06,185],[.76,277.18],[1.21,369.99],[1.78,415.3],[2.66,554.365],[3.73,659.255],[4.62,1108.73]]){
      if(winch.last<hit&&age>=hit&&age-hit<.14)bell(hz,.034*gain,at,pan)
    }
    winch.last=age
  }
  function projector(begin){
    if(!enabled&&begin)toggle();
    if(!enabled)return;
    const at=now();
    if(begin)reel.screen();
    note(244,.038,.18,at,.21,99,.002);
    rustle(1830,1.22,.31,.099,at,.09,.004);
    rustle(609,.78,.097,1.91,at+.045,.13,.24);
    note(begin?71:132,.024,1.94,at+.047,.14,begin?127:77,.193);
    note(298,.027,.23,at+1.93,.23,133,.012)
  }
  function update(p,t,walk=0,location='ground',outdoor=null,vinyl=-1,dialogue=false,piano=false,shift=null,rain=null,roofs=null,fleet=null,flower=null,orbit=null){
    const strike=p.division&&lastP.division&&p.division.n!==lastP.division.n;
    lastP=p;
    if(!enabled)return;
    const at=now();
    // A tread contact only exists on the frame that crosses the nosing.
    if(!strike&&!walk?.strike&&at-lastMix<.028&&location===oldLoc&&t>=oldT){
       // currentTime can stand still during AudioContext.resume(). The
       // mechanism still advances, including on the first unmuted frame.
       tools.tick(p,t,at,location);
       return
    }
    // The gate also closes if rendering pauses (background tab or album).
    if(at-lastBeat>.175||lastBeat<0){
      activity.gain.cancelScheduledValues(at);
      set(activity.gain,1,at,.071);set(activity.gain,0,at+.54,.12);lastBeat=at;
    }
    lastMix=at;followPurr(p,at);
    listening?.tick(p,location==='deck'?vinyl:-1,at);
    local.tick(p,t,at,outdoor);
    const harp=park.tick(p,location,dialogue);
    if(reel.mix(p,t,at)){tools.stop();weighing.off(at);lily.off(at);tern.off(at);arc.off(at);porters.off(at);courts.off(at);tower.mute();wetland.mute();park.stop();airport.hush(at);track.hush(at);coast.hush(at);oldLoc='film';oldT=-1;return}
    const {x,y=1.8,z,a=0}=p;
    tools.tick(p,t,at,location);
    const dt=t-oldT,continuous=oldT>=0&&dt>0&&dt<.46;
    const speedY=continuous?clamp(Math.abs(y-oldY)/dt/5.65):0;
    const lift=location==='lift',train=location==='train',platform=location==='platform';
    const high=location==='roof'||y>20;
    const bySea=z<-300?.19*near(z+400,16):near(Math.max(z-2,0),12.74);
    const shop=x>8.02&&x<12.78&&Math.abs(z-29.2625)<4.53;
    const studio=x< -8.02&&x> -12.78&&Math.abs(z-38.3575)<4.54;
    const glass=location==='bridge'||location==='deck'&&z> -552||location==='twelve';
    const breakfast=location==='ground'&&x>=9&&x<=18.4&&z>=95.31&&z<=114.6&&y<4.3;
    const indoors=location==='ground'&&quietRooms(p)||glass||location==='gallery'||location==='terminal'||shop||studio||location==='loft'||breakfast;
    const cover=weighCover(p,location);
    const outside=(lift?.094:train?.18:indoors?.26:1)*(1-.824*cover);
    const cosine=Math.cos(a),sine=Math.sin(a);
    const pan=(dx,dz)=>clamp((dx*cosine-dz*sine)/Math.max(1.5,Math.hypot(dx,dz)),-.93,.93);
    waterfront(p,t,dt,continuous,at,outside,location,pan);
    airport.tick(p,t,dt,continuous,at,location,pan);
    track.tick(p,t,dt,continuous,at,location,pan);
    const broadcast=coast.tick(p,t,dt,continuous,at,location,pan,shift);
    const swell=.64+.23*Math.sin(t*.85+.32*Math.sin(t*.261))+.13*Math.sin(t*1.91);
    const gust=.78+.12*Math.sin(t*.37)+.1*Math.sin(t*.773+x*.041);
    const air=(high?.116:.058+.026*bySea)*outside;
    set(airL.amp,air*(1.49-gust),at,.41);
    set(airR.amp,air*gust,at,.44);
    set(roof.amp,high&&!lift?(glass?.047:.164)*gust:0,at,.46);
    set(roof.pitch,184+149*swell,at,.36);
    const run=!p.film&&location==='ground'&&rillSound(x,y,z,t,pan);
    const splash=run?run.volume*(dialogue?.39:1):0;
    set(surf.amp,bySea*outside*(.078+.158*swell)+.078*splash,at,run?.185:.367);
    set(surf.pan,run?.51*run.pan:.49*pan(-4,-Math.max(z,3)),at,.25);
    set(foam.amp,bySea*outside*(.009+.047*swell**2)+.043*splash,at,run?.116:.342);
    set(foam.pan,run?.78*run.pan:.69*pan(7,-Math.max(z,4)),at,.24);
    if(bySea>.41&&at>=lapAt&&!lift){
      rustle(506+random()*530,1.8,.122*bySea*outside,1.19,at,(random()-.5)*1.52,.11);
      lapAt=at+1.82+random()*2.6;
    }
    // Street and passing tyres move below the viaduct. The second layer is
    // sharper, narrower and noticeably off-axis on the river promenade.
    const road=near(z-64,13.6)*near(y-1.8,17.6)*outside;
    const cx=phase(11.37*t-x+47.5,95)-47.5;
    const car=near(cx,9.37)*road;
    set(street.amp,road*(.137+.082*gust)+car*.087,at,.212);
    set(streetLight.amp,.011*outside+.083*car,at,.128);
    set(streetLight.pan,.80*pan(cx,62.42-z),at,.113);
    set(streetLight.pitch,587+330*near(cx,10.7)-cx*2.8,at,.12);
    const city=clamp((z+2)/23);
    set(hum.amp,(.058+.12*city*outside)*(1-.73*cover),at,.27);
    set(groundTone.amp,(.009+.008*city)*outside,at,.42);
    set(transformer.amp,(.004+.005*city)*outside*(1.26-gust*.53),at,.338);
    set(transformer.pitch,109.83+.17*Math.sin(t*.53),at,.51);
    set(vent.amp,(train?.067:lift?.046:platform?.033:indoors?.027:.008)*(1-.63*cover),at,.221);

    if(breakfast&&continuous){
      const room=phase(t,19.3),side=pan(15.43-x,106.84-z),g=.61*near(Math.hypot(15.43-x,106.84-z),5.43);
      if(cross(room-dt,room,4.26)){
        rustle(2279,.93,.126*g,1.37,at,side,.21);
        rustle(4114,1.14,.095*g,1.87,at+.088,side,.36)
      }
      if(cross(room-dt,room,1.22)||cross(room-dt,room,13.56)){
        for(let j=0;j<3;j++){
          const f=[1126,929,1871][j],start=at+[0,.129,.163][j];
          note(f,g*.04,.49,start,side,f*.998,.004);
          note(f*1.821,g*.023,.41,start,side);
          rustle(1690,1.63,g*.082,.19,start,side);
        }
      }
    }
    const rail=trainTime(t),next=trainTime(t+.04);
    const speed=clamp((next.x-rail.x)/(.04*17.28));
    const door=clamp(Math.abs(next.doors-rail.doors)*20);
    const axial=Math.max(0,Math.abs(rail.x-x)-36.8);
    const railDist=Math.hypot(axial,y-13.35,z-64);
    const close=train?1:near(railDist,16.3)*outside;
    const railPan=train?0:.66*pan(Math.sign(rail.x-x)*axial,64-z);
    const joint=Math.sin(rail.x*2*Math.PI/7.425)**12;
    set(line.amp,close*(.035+speed*(.22+.096*joint)),at,.105);
    set(line.pitch,88+38*speed,at,.18);
    set(body.amp,close*(.016+speed*(.091+.106*joint)),at,.071);
    set(body.pan,railPan,at,.114);
    set(body.pitch,(train?228:329)+128*speed,at,.12);
    set(traction.amp,close*(.005+.031*Math.sqrt(speed)),at,.157);
    set(traction.pitch,57+52*speed,at,.16);
    set(whine.amp,close*speed*(train?.008:.012),at,.193);
    set(whine.pitch,156+214*speed,at,.18);
    set(whine.pan,railPan,at,.17);
    set(brake.amp,close*(1-speed)*Math.sqrt(speed)*(train?.04:.133),at,.153);
    set(brake.pan,railPan,at,.135);
    const station=near(Math.hypot(x-95,z-64,y-13),17.5);
    set(servo.amp,door*close*.152+(lift?.09*speedY:0),at,.108);
    set(elevator.amp,lift?.012+.033*speedY:0,at,.128);
    set(elevator.pitch,96+119*speedY,at,.144);

    if(continuous&&(station>.073||train)&&!lift){
      const cycle=phase(t,47.5),last=cycle-dt;
      const loud=(train?.88:station)*.080;
      const direction=train?.16:.62*pan(95-x,64-z);
      if(cross(last,cycle,24.33)){
        bell(493.883,loud,at,direction);bell(659.255,loud*.88,at+.283,direction);
      }
      if(cross(last,cycle,30.49)){
        bell(659.255,loud*.91,at,direction);bell(554.365,loud*.89,at+.233,direction);
        bell(415.305,loud*.77,at+.486,direction);
      }
    }
    if(oldLoc&&location!==oldLoc){
      if(lift)note(185,.039,.431,at,-.14,222,.038);
      if(oldLoc==='lift'){
        if(location==='deck'){
          bell(554.365,.043,at,-.23);bell(830.61,.037,at+.211,.06);
          bell(1108.731,.032,at+.42,.21);
        }else if(location==='bridge'){
          bell(415.305,.049,at,-.18);bell(554.365,.032,at+.209,.15)
        }else{bell(659.255,.054,at);bell(880,.038,at+.122)}
      }
      if(train||oldLoc==='train')rustle(510,.67,.148,.546,at,.21,.061);
    }
    if(walk&&!lift&&(typeof walk==='object'?walk.strike:at>=stepAt))shoe(walk,location,indoors||cover>.61,bySea,at,cover);
    workshop(p,t,at,location);
    gallery(p,t,at,location);
    nursery.tick(p,t,at,location);
    performance(p,t,at,location);
    if(playing)mixRecord(p,at,location);
    const club=location==='ground'&&x< -7.82&&x> -24&&Math.abs(z-20.16)<5.1;
    const record=playing&&((turntable==='loft'&&location==='loft'&&z> -420)||(turntable!=='loft'&&location==='ground'&&Math.hypot(x-11.72,z-29.26)<7.91));
    const quiet=houses.tick(p,location)||tape.running||club||vinyl>=0||record||piano||local.active();
    const reduction=quiet?0:broadcast?.188:dialogue?.27:harp?.413:lift?.39:location==='bridge'?.78:train?.68:1;
    wetland.tick(p,t,at,location,p.film?0:reduction,rain);
    tower.tick(p,t,at,location,p.film?0:reduction,shift,cover,orbit);
    weighing.tick(p,t,at,cover,reduction);
    lily.tick(p,t,at,location,flower,reduction);tern.tick(p,t,at,location,reduction);
    arc.tick(p,t,at,location,reduction,orbit);
    right.tick(p,t,at,location,reduction);
    courts.mix(p,t,at,location,roofs,p.film?0:reduction);
    porters.mix(p,t,at,location,fleet,p.film?0:reduction);
    if(!p.film)radio.update(p,location,reduction);
    oldT=t;oldY=y;oldLoc=location;
  }
  // Two detuned strings per key with a brighter, faster attack course.
  // Only a key press creates oscillators. Releasing damps both voices.
  function strike(midi,gain=1,grand=false){
    if(!enabled)toggle();
    const t=now()+.004,hz=440*2**((midi-69)/12);
    const pan=clamp((midi-66)/48,-.68,.68),out=panner(pan),damper=level(1,out);
    const send=level(grand?.98:.44,echo);out.connect(send);
    const length=clamp(5.23-(midi-50)*.067,1.56,6.9)*(grand?1.32:1);
    const body=grand?.127:.115;
    const voices=[];
    for(const [n,offset,amp,tail] of [[1,-.00039,1,1],[1,.00086,.56,.94],[2,0,.47,.62],[3,.0005,.25,.51],[4,.001,.136,.32],[6,.002,.061,.18],[8,.003,.051,.09]]){
      const f=hz*n*(1+offset+n*n*.000064);if(f>11800)continue;
      const osc=ac.createOscillator(),env=level(0,damper);
      osc.frequency.setValueAtTime(f*1.0014,t);osc.frequency.exponentialRampToValueAtTime(f,t+.072);
      const end=t+length*tail;
      const level0=body*gain*amp*(n>1&&!grand?.81:1);
      env.gain.setValueAtTime(0,t);
      env.gain.linearRampToValueAtTime(level0,t+(n<=2?.005:.002));
      env.gain.exponentialRampToValueAtTime(level0*.40,t+.071*length*tail);
      env.gain.exponentialRampToValueAtTime(.00003,end);
      osc.connect(env);osc.start(t);osc.stop(end+.02);voices.push(osc);
    }
    rustle(921+hz,1.28,.086*gain,.092,t,pan,.002);
    let off=false;
    return ()=>{
      if(off)return;off=true;
      const at=Math.max(t+.079,now());
      damper.gain.setTargetAtTime(0,at,grand?.146:.099);
      for(const osc of voices)if(at+.80<t+length)try{osc.stop(at+.78)}catch{}
    }
  }
  function counter(kind){
    if(!enabled)return;
    const t=now();
    if(kind==='tray'){
      // Rail motor, the tray touching down, then a short glass rattle.
      rustle(498,.88,.136,1.42,t+.314,.31,.51);
      note(184,.013,.77,t+.412,.32,341,.248);
      note(341,.015,.56,t+.938,.24,141,.11);
      rustle(381,.98,.236,.39,t+1.345,.09,.033);
      for(const [dt,hz,pan] of [[1.391,796,-.05],[1.438,1362,.22],[1.51,1523,.19]]){
        note(hz,.035,.413,t+dt,pan,hz*.998,.003);
        note(hz*2.711,.011,.148,t+dt,pan,hz*2.699,.002)
      }
    }else if(kind==='cup'){
      note(1170,.032,.39,t,.11,1107,.002);note(1992,.025,.34,t,.17,1987,.003);
      rustle(993,1.21,.29,.79,t+.09,.21,.072);
    }else{
      for(let i=0;i<6;i++){
        rustle(3212,1.2,.15,.135,t+.086*i,-.16,.01);
        note(197+i%2*41,.028,.126,t+.086*i,-.08,88,.007);
      }
      note(805,.033,.32,t+.65,.13);
    }
  }
  function audition(clip){
    if(!ac||!enabled)return null;
    const out=dubTrack(ac,comp,clip,()=>{lastMix=-1;lastBeat=-1});
    const t=now();activity.gain.cancelScheduledValues(t);
    set(activity.gain,0,t,.021);
    return out
  }
  function touch(kind){
    if(!enabled)return;
    const at=now();
    if(kind==='brass'){
       rustle(2708,1.56,.145,.087,at,-.16,.009);
       note(1811,.027,.092,at+.039,-.09,1168,.002)
    }else if(kind==='pressure'){
       // The test lanyard catches, the left and right seats fill, then vent.
       // Air only. The main score and the user's mute setting are untouched.
       rustle(1719,2.47,.146,.071,at,.064,.007);
       rustle(412,1.33,.216,.181,at+.112,-.092,.004);
       rustle(295,.84,.218,2.988,at+.246,-.247,.331);
       rustle(1662,.621,.098,3.271,at+.521,.176,.612);
       rustle(843,.843,.144,1.195,at+1.24,.221,.354);
       rustle(2797,1.57,.112,.093,at+2.348,.063,.003)
    }else if(kind==='release'){
       rustle(1371,2.06,.183,.062,at,.04,.002);
       note(643,.049,.159,at+.007,.04,219,.002)
    }else if(kind==='rail'){
       rustle(382,1.93,.213,.485,at,.0,.088);
       rustle(1098,1.56,.151,.49,at+.039,-.114,.084)
    }else if(kind==='stop'){
       note(134,.072,.141,at,-.024,82,.003);
       rustle(482,.75,.215,.116,at,.084,.006)
    }else if(kind==='chain'){
       rustle(3607,1.48,.202,.058,at+.024,-.234,.004);
       note(963,.037,.049,at+.083,-.24,482,.002);
       rustle(2827,2.35,.162,.076,at+.104,-.17,.005)
    }else if(kind==='lid'){
       rustle(1802,.62,.163,1.195,at+.01,.03,.097);
       for(let i=0;i<8;i++)note(168+i*13,.037,.12,at+.106*i,-.21+i%2*.414,293,.015)
    }else if(kind==='clock'){
       for(let j=0;j<3;j++){
         rustle(1744,1.292,.156,.061,at+j*.087,-.13);
         note(411,.023,.048,at+j*.087+.018,.126,375,.002)
       }
       bell(659.255,.068,at+.406,.14);bell(987.767,.046,at+.543,-.17)
    }else if(kind==='wash'){
       for(let j=0;j<4;j++){
         rustle(434,.59,.34,.488,at+j*.463,j%2?.323:-.287,.157);
         note(74,.045,.417,at+j*.463,.3,101,.089)
       }
    }else if(kind==='leaf'||kind==='book'){
       rustle(924,.34,.183,.312,at,-.09,.066);
       rustle(1431,.58,.144,.284,at+.127,.123,.047)
    }else{
       note(225,.077,.084,at,.111,128,.003);
       rustle(1533,.53,.161,.048,at,-.075);
       rustle(1824,.76,.185,.049,at+.126,.081)
    }
  }
  const weigh=(n=6,reverse=false)=>enabled&&weighing.weigh(n,reverse);
  return {rightBank:()=>right?.state()??{live:false},riverside:e=>enabled&&right?.hand(e),clap,weigh,startMachine,workSounds:tools.state,arcState:()=>arc?.state()??{live:false},ternState:()=>tern?.state()??{live:false,jet:0,water:0,bump:0,count:0,pan:[]},lilyState:()=>lily?.state()??{active:false,water:0,motion:0,taps:0,pan:[]},weighState:()=>weighing?.state()??{active:false,cover:0,playing:false,count:0,direction:'',elapsed:0,last:null},porters:()=>porters?.state(),courts:()=>courts?.state(),tower:()=>tower?.state(),wetland:()=>wetland?.state(),get park(){return park},touch,houseTape:(side,near)=>houses?.play(side,near),tapeState:()=>houses?.read(),radio,tape,field:key=>{if(enabled)coast?.field(key)},dispatcher:()=>coast?.status()||null,audition,galleryPlay,galleryPause:()=>listening?.release(),galleryStatus:()=>listening?.state(),get on(){return enabled},screening:id=>reel?.status(id),releaseReel:()=>reel?.end(),garden:nursery.start,quietEvents(){tools.stop();right?.off();weighing?.off();lily?.off();porters?.off(now());tower?.mute();wetland?.mute();park?.stop();coast?.stop();winch=null;clockwork=null;nursery.clear()},projector,projecting:()=>local?.active()||false,purr,toggle,update,chime,windClock,unfold,record:cueRecord,strike,counter};
}


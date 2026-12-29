import {localSessions} from './edition.js';
import {lineX,platformX,terminals} from './north-plan.js';
import {crew,seconds,unload} from './line-twelve.js';
import {readAudio} from './record-mix.js';
const {cos,sin,abs,hypot,min,max,PI}=Math;
const clip=t=>min(1,max(0,t));
const near=(d,r)=>1/(1+(d/r)**2);
const cacheKeys=['gap','reply','out','reverse','north','east','west'];
// The recording heard in the receiver is also the voice inside a moving car.
// The gap has a separate recording, so the player cannot hear the missing
// word by seeking through the original take or changing the sky clock.
export function starmereSound({ac,out,note,rustle,bell,motor,wash,set}){
 const buffers=new Map(),voices=[];
 const playing={name:'',until:0,played:0,unavailable:[]};
 let turn=0,node=null,audioGain=null;
 function stop(){
    turn++;playing.name='';playing.until=0;
    if(node){
       audioGain.gain.setTargetAtTime(0,ac.currentTime,.02);
       try{node.stop(ac.currentTime+.093)}catch{}
       node=null
    }
 }
 async function broadcast(name,scale=1){
    if(ac.startRendering||!cacheKeys.includes(name))return;
    stop();
    if(!localSessions){
       // No speech files accompany the map edition. Use the same two
       // station bells and leave the missing name as an audible gap.
       const at=ac.currentTime;
       if(name==='gap'||name==='reply'){
          bell(587.33,.035,at);
          if(name==='reply')bell(880,.033,at+.28);
          bell(880,.031,at+1.39);
       }else field('dispatch',at);
       playing.name=name;playing.until=at+3.46;playing.played++;
       return
    }
    const mark=turn;
    try{
       if(!buffers.has(name))buffers.set(name,ac.decodeAudioData(readAudio({id:'pa-'+name})));
       const b=await buffers.get(name);if(mark!==turn)return;
       const n=node=ac.createBufferSource(),g=audioGain=ac.createGain(),at=ac.currentTime+.016;
       n.buffer=b;n.connect(g);g.gain.value=.684*scale;g.connect(out);
       playing.name=name;playing.until=at+b.duration;playing.played++;
       n.onended=()=>{n.disconnect();g.disconnect();if(mark===turn){node=null;playing.name='';playing.until=0}};
       n.start(at)
    }catch{
       if(!playing.unavailable.includes(name))playing.unavailable.push(name);
       if(mark===turn){playing.name='';playing.until=0}
    }
 }
 function field(key,at=ac.currentTime){
   if(cacheKeys.includes(key)){broadcast(key);return}
   if(key==='stamp'){
     for(const [t,hz]of [[.01,440],[.272,494],[.628,659.26]]){
       note(hz,.048,.22,at+t,-.081,hz*.867,.004);
       rustle(1864,2.33,.114,.12,at+t,-.08)
     }
     note(122,.14,.36,at+.642,.116,53,.002);
     rustle(342,.711,.215,.338,at+.691,.18)
   }else if(key==='glass'){
      for(const [j,hz]of [784,880,1174.66,987.77].entries())bell(hz,.032,at+j*.091,(j-1)*.18)
   }else if(key==='dispatch'){
      bell(587.33,.039,at);bell(880,.034,at+.279);
      rustle(630,2.327,.137,.391,at+.452,.06)
   }
 }
 const source=(fn,...a)=>{const k=fn(...a);voices.push(k);return k};
 const brake=source(wash,1271,.78),rolling=source(wash,96,.571),drive=source(motor,113);
 const basin=source(wash,721,.882),reed=source(wash,2118,1.38),home=source(wash,133,.691);
 const blade=source(motor,43.13),tower=source(wash,475,2.68);
 let active=false,last=-1,old=-100;
 const notices={press:0,flip:0,large:0,small:0};
 function hardware(p,pan,at,s,shift){
    if(!shift.priority)return;
    const crossed=t=>old<t&&s.time>=t;
    const x=platformX+1.62-p.x;
    for(let i of [0,1]){
       const z=terminals[i]+.18-p.z;
       const gap=hypot(x,z,p.y-10.8);
       if(gap>23)continue;
       const mix=near(gap,5.62),side=pan(x,z)*.84;
       for(const index of [0,1]){
          const depart=seconds*index,receive=depart+unload;
          if(crossed(i?depart+1.065:receive-.06)){
             notices.press++;
             rustle(871,1.26,.157*mix,.092,at,side);
             note(262,.047*mix,.061,at+.012,side,121,.002);
             rustle(913,1.14,.072*mix,.091,at+.49,side,.013)
          }
          if(i&&(crossed(receive+.16)||index===0&&crossed(.543))){
             notices.flip++;
             for(const h of [0,.096,.233]){
                rustle(h?611:394,1.46,.109*mix,.069,at+h,side,.008);
                note(178,.019*mix,.086,at+.014+h,side,93,.004)
             }
          }
          if(!i&&crossed(receive+.086)){
             if(index)notices.small++;else notices.large++;
             // A single mechanical impact. Each bowl has its own
             // measured gesture and two short, inharmonic overtones.
             const f=index?1087:808;
             for(const [ratio,amp,len]of [[1,.045,.729],[1.938,.019,.317],[2.866,.012,.229]])
                note(f*ratio,mix*amp,len,at,side,f*ratio*.996,.001);
             rustle(1622,2.17,.071*mix,.36,at+.055,side,.016)
          }
       }
    }
 }
 function hush(at){
    if(active)for(const v of voices)set(v.amp,0,at,.116);
    active=false;old=-100;last=-1;if(node||playing.name)stop()
 }
 function tick(p,t,dt,continuous,at,place,pan,shift){
    const {x,z,y=1.8}=p;
    if(!shift||z>-508||place==='air'||p.film){hush(at);return false}
    const s=shift.peek(),ride=place==='twelve',dawn=shift.names;
    const dx=lineX-x,dz=s.z-z,D=hypot(dx,max(0,abs(dz)-8.7),y-11);
    const scale=ride?1:near(D,12.8);
    const f=clip(s.speed/17.57),LR=ride?0:pan(dx,dz)*.72;
    const sound=(o,l,hz,pos=0,t=.143)=>{
       set(o.amp,max(0,l),at,t);set(o.pitch,hz,at,t);set(o.pan,pos,at,t)
    };
    const rip=sin(s.z*2*PI/5.62)**8;
    const motion=scale*(ride?.713:1);
    const servo=4*s.door*(1-s.door);
    sound(brake,(.107*servo+.144*f*(1-f))*motion,1524-586*f,LR,.056);
    sound(rolling,(.012+(.118+.047*rip)*f)*motion,123+98*f,LR,.061);
    sound(drive,(.003+.014*f)*motion,72+146*f,LR,.171);
    const h=near(max(0,y-7),14)*(ride?.262:1),west=h*near(hypot(x+327,z+713),51);
    sound(blade,west*.017,65.28+.92*sin(.66*t),pan(-324-x,-696-z)*.627,.411);
    sound(home,west*(.11+.057*sin(3.11*t)),157+18*cos(.311*t),pan(-348-x,-714-z)*.71);
    const w=(x+179.5)/54.2,v=(z+750.76)/92.4;
    const shore=h*near(abs(hypot(w,v)-1),.273);
    sound(basin,shore*(.062+.027*sin(2.091*t)+.017*sin(3.274*t)),435+112*sin(.573*t),pan(-179.5-x,-750-z)*.643,.317);
    sound(reed,shore*(.012+.007*sin(.863*t)),1619+349*cos(t*.6),pan(-189-x,-813-z)*.776,.26);
    const high=place==='crown'||place==='deck'&&z< -550;
    sound(tower,high?.007+.017*(.5+.5*cos(.61*t)):0,493+63*sin(.412*t),sin(.14*t)*.68,.54);
    const crossed=(a,b,i)=>a<i&&b>=i;
    if(continuous&&active&&last>0){
       const strike=(n,phase)=>crossed(last,t,Math.floor((t-phase)/n)*n+phase);
       if(west>.13&&strike(8.36,1.347)){
          const a=pan(-323-x,-696-z);
          for(let j=0;j<3;j++){
             note(103+j*71,.035*west,.534,at+.222*j,a);
             rustle(767,.471,.117*west,.287,at+.192*j,a)
          }
       }
       const glass=h*near(hypot(x-26.5,z+700),33);
       if(glass>.146&&strike(6.81,2.45)){
          rustle(3272,1.16,.024*glass,.816,at,.419,.262);
          note(1307,.015*glass,.127,at+.188,.132,792);
          bell(1174.63,.011*glass,at+.559,-.11)
       }
       if(high&&strike(16.415,3.221)){
          note(587.33,.011,2.256,at,.671,585.34,.273);
          bell(880,.008,at+.372,-.29)
       }
    }
    if(s.time-old<.489&&s.time>=old&&old>=0){
       hardware(p,pan,at,s,shift);
       const crossedU=q=>crossed(old,s.time,s.time-s.u+q);
       if(crossedU(11.571)&&scale>.068){
          bell(587.33,.026*scale,at,LR);bell(659.26,.024*scale,at+.139,LR)
       }
       if(crossedU(13.452)&&ride&&(s.north||dawn))broadcast(s.north?'out':'reverse',.789);
       if(crossedU(.328)&&ride){
          if(!s.north&&s.load)broadcast(s.load===crew?'west':'east',.84);
          if(s.north&&dawn)broadcast('north',.829)
       }
       if(crossedU(1.568)&&scale>.083){
          rustle(1470,1.114,.098*scale,.471,at,LR);
          note(186,.044*scale,.16,at,LR,94)
       }
    }
    old=s.time;active=true;last=t;
    return !!playing.name&&at<playing.until
 }
 return {tick,hush,stop,field,status:()=>({...playing,notices:{...notices},seconds:max(0,playing.until-ac.currentTime)})}
}

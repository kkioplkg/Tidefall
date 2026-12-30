import {oarWater} from './oar-water.js';
import {listening} from './quay-sound.js';
import {banks} from './layout.js';
import {reachStudy} from './wind/edition.js';
import {cape} from './coast.js';
import {clamp,ease} from './weather.js';
const {floor,sin,min,max,abs,PI}=Math;
// Local, non-musical ambience. Audio is created only by a user gesture.
export function soundscape(notice){
 let oars,deck,c,master,soft,river,undertow,skim,rain,roll,low,step,buffer,on=false,previous=0,lastStep=-10,nextThunder=-1,clock=-10;
 function source(hz,q,type,loop,out){
    const n=c.createBufferSource(),bi=c.createBiquadFilter(),g=c.createGain();
    n.buffer=buffer;n.loop=loop;
    bi.type=type;bi.frequency.value=hz;bi.Q.value=q;g.gain.value=0;
    n.connect(bi).connect(g).connect(out);
    return {n,g:g.gain,bi}
 }
 function band(hz,q,type='lowpass'){
    let z=source(hz,q,type,true,master);
    z.n.start(c.currentTime,Math.random()*7);
    return z
 }
 function init(){
    if(c)return;
    c=new AudioContext();
    const d=12;
    buffer=c.createBuffer(2,d*c.sampleRate,c.sampleRate);
    for(let i of [0,1]){
       const a=buffer.getChannelData(i);for(let j=0;j<a.length;j++)a[j]=Math.random()*2-1
    }
    master=c.createGain();master.gain.value=0;
    const squeeze=c.createDynamicsCompressor();squeeze.threshold.value=-14;
    master.connect(squeeze).connect(c.destination);
    deck=listening(c,master);oars=oarWater(c,master);
    soft=band(342,.398);river=band(713,.672,'bandpass');rain=band(1780,.658,'bandpass');
    low=band(110,.701);roll=band(260,.809);
    undertow=band(192,.711);skim=band(1610,.544,'bandpass');
 }
 const smooth=(param,n,t=.42)=>param.setTargetAtTime(n,c.currentTime,t);
 function toggle(){
    try{
       init();
       if(!on)c.resume().catch(()=>{on=false;oars?.stop();notice('浏览器暂未允许播放声音。')});
       on=!on;smooth(master.gain,on?.635:0,.08);
       if(!on){nextThunder=-1;deck.stop();oars.stop()}
       notice(on?'环境声已开启':'环境声已关闭');return on
    }catch{notice('此浏览器没有可用的环境声。');return false}
 }
 function event(hz,power,decay,kind='lowpass',hold=.008){
    let {n,g}=source(hz,.696,kind,false,master);
    const t=c.currentTime;
    n.playbackRate.value=.94+Math.random()*.13;
    g.setValueAtTime(.0001,t);g.linearRampToValueAtTime(power,t+hold);
    g.exponentialRampToValueAtTime(.0001,t+decay);
    n.start(t,Math.random()*2);n.stop(t+decay+.05)
 }
 function mix(q,r,t,flash){
    if(!on)return;
    oars.mix(r.rowing,q);
    deck.check(r.p.place);
    const k=floor(r.steps/1.426);
    if(k!==lastStep&&r.mode==='walk'&&r.moving){
       event(242,.178,.181);
       event(q.wet>.374?1971:1001,.0173,.096,'bandpass')
    }
    lastStep=k;
    if(flash>.072&&previous<.011&&nextThunder<0)nextThunder=t+2.41;
    if(!q.storm)nextThunder=-1;
    previous=flash;
    if(nextThunder>0&&t>nextThunder){
       nextThunder=-1;event(98,r.shield?.57:1.271,6.24,'lowpass',.137);
       event(207,r.shield?.138:.36,3.318,'lowpass',.047)
    }
    if(t-clock<.16&&clock<=t)return;
    clock=t;
    const p=r.p,[a,b]=banks(p.z),shore=1-clamp(max(a-p.x,p.x-b,p.y-5)/38);
    const outdoor=1-r.shield*.77;
    smooth(soft.g,(.054+.019*q.breeze+.018*sin(t*.72))*outdoor);
    // Two different shoals break a little out of phase. A broader low
    // wash arrives first. The fine hiss follows, then falls away on land.
    const coast=(1-ease(64,704,Math.hypot(p.x-cape.x+39,p.z-cape.z+82)))*(1-ease(51,269,p.y));
    const behind=ease(cape.z+6,cape.z+164,p.z);
    const west=reachStudy?ease(-2960,-3390,p.x)*ease(-3580,-4030,p.z)*ease(211,11,p.y)*(.72+.088*sin(p.x*.016+p.z*.018)):0;
    const harbour=max(west,coast*(1-.71*behind))*outdoor;
    const crest=phase=>clamp(.465+.31*sin(t*.896+phase+.621*sin(t*.319))+.286*sin(t*1.329+phase*.613));
    const foamy=crest(-.74);
    smooth(undertow.g,harbour*(.094+.137*crest(0)+q.front*.114),.203);
    smooth(river.g,(shore*(.024+.007*sin(t*1.117))+.037*harbour*crest(-.31))*outdoor,.26);
    smooth(skim.g,harbour*(.006+.037*foamy*foamy),.248);
    smooth(skim.bi.frequency,1190+760*foamy,.206);
    smooth(rain.g,q.rain*(.061+.008*sin(t*1.391))*outdoor);
    smooth(low.g,(.092+q.front*.148)*(1-r.shield*.26));
    smooth(roll.g,r.mode==='lift'?.186:0);
    smooth(soft.bi.frequency,199+q.breeze*57+.062*p.y)
 }
 function suspend(idle){if(idle)oars?.stop();if(on&&c)smooth(master.gain,idle?0:.635,.064)}
 return {toggle,mix,suspend,still(){oars?.stop()},get active(){return on},
    get elapsed(){return deck?.elapsed??-1},
    hear(space){if(!on||!deck)return false;deck.play(space);return true},
    stopTake(){deck?.stop()}
 }
}


// All times inside the almanac are *local civil minutes* from the arrival
// midnight. It is a pure, small function of the day and the resident's seed.
// No frame counters, no requests and no integration on a long jump.
const {PI,round,ceil,floor,min,max,pow,cos,sin,hypot,exp,abs,imul}=Math;
export const clamp=(x,l=0,h=1)=>max(l,min(x,h)),lerp=(a,b,x)=>a+(b-a)*x;
export const ease=(l,h,x)=>{const t=clamp((x-l)/(h-l));return t*t*(3-2*t)};
export const DAY=1440,realSeconds=7200,minutesPerSecond=DAY/realSeconds;
export const arrival=13*60+46, dawn=5*60+41, dusk=19*60+7,blueHour=dusk+22;
export const local=t=>t-DAY*floor(t/DAY);
export const date=t=>floor(t/DAY);
export const stamp=t=>{const m=floor(local(t));return String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
export const relative=(date,base)=>['今天','明天','后天'][date-base]||'第 '+(date+1)+' 天';
const hash=(seed,d,s)=>{
 let n=seed^imul(d,1779033703)^imul(s,306431063);
 n=imul(n^n>>>16,0x21f0aaad);n=imul(n^n>>>15,0x735a2d97);return (n^n>>>15)>>>0
};
const pick5=(l,h,r)=>round(lerp(l,h,r)/5)*5;
export const reaches=[
  {id:'quay',name:'旧港',x:0,z:0,delay:0},
  {id:'reach',name:'长桥',x:-44,z:-544,delay:-7},
  {id:'auric',name:'金塔',x:-350,z:-1180,delay:-15},
  {id:'cape',name:bankName,x:-2672,z:-3800,delay:-28}
];
import {bankName} from './wind/edition.js';
export const area=(x,z)=>z< -2651?'cape':z< -756?'auric':z< -352?'reach':'quay';
export const drift=(x,z)=>-7*ease(238,471,-z)-8*ease(621,884,-z)-13*ease(1984,3380,-z);
const lag=k=>typeof k==='number'?k:k==='cape'?-28:k==='auric'?-15:k==='reach'?-7:0;
export function pattern(seed,d){
 const r=n=>hash(seed,d,n)/4294967296;
 // The arrival week promises a summer shower and one photogenic evening.
 // The rest of the calendar is open ended. Geography is always respected.
 const rain=d===0||d!==1&&d!==2&&r(1)<.53;
 const kind=rain?(d===0||r(2)<.51?'storm':'shower'):'dry';
 const morning=kind==='shower'&&r(3)<.34;
 const storm=kind==='storm';
 const start=morning?pick5(402,612,r(4)):pick5(d===0?938:852,d===0?973:1004,r(4));
 const minutes=storm?pick5(42,77,r(5)):pick5(20,64,r(5));
 const end=start+minutes,peak=round(start+minutes*(.337+.168*r(6)));
 const veil=d===1?.181:d===2?.277:rain?.26+.201*r(7):r(16)<.18?.756+.15*r(7):.107+.322*r(7);
 const ripples=.062+.114*r(8);
 const dawnClear=clamp(veil+(r(9)-.6)*.277,.058,.88);
 const sunset= d===2?.972:d===0?.85:clamp(.112+.761*r(10)+.22*rain-.33*veil);
 const hue=r(11);
 const rainbow=rain&&!morning&&(d===0||r(12)<.542)&&end>951;
 const wind=1.034+1.882*r(13);
 const change=r(14)*2-1;
 const heat=round(lerp(24.8,29.4,r(15))-(veil>.75?2:0));
 const phase=2*PI*r(17),bearing=r(18),energy=storm?.899+.1*r(19):.462+.319*r(19);
 return {d,key:hash(seed,d,38),rain,storm,kind,morning,minutes,start,peak,end,veil,dawnClear,ripples,sunset,hue,rainbow,
    double:rainbow&&(d===0||r(21)>.53),wind,change,heat,phase,bearing,energy,showSunset:sunset>.69}
}
export function eventFor(day,region='quay'){
 if(!day.rain)return null;
 const k=lag(region),part=v=>DAY*day.d+v+k;
 return {start:part(day.start),peak:part(day.peak),end:part(day.end),kind:day.kind,storm:day.storm,
     bow:day.rainbow?part(day.end+8):null,double:day.double}
}
export function solar(m){
 // East over the plain at dawn. The afternoon sun is behind the south
 // embankment, allowing the rainbow to be seen over downtown.
 const phi=PI*((m<dawn?m+DAY:m)-dawn)/(dusk-dawn);
 const pos=m>=dawn&&m<=dusk?phi:PI+PI*((m<dawn?m+DAY:m)-dusk)/(DAY-(dusk-dawn));
 const altitude=.875*sin(pos);
 const az=.362, c=cos(pos),s=sin(pos)*Math.sqrt(1-.875**2);
 const sun=[-sin(az)*c-cos(az)*s,altitude,-cos(az)*c+sin(az)*s];
 const day=ease(-.153,.167,altitude);
 const shoulder=1-ease(.014,.409,abs(altitude-.032));
 const golden=shoulder*ease(-.144,.014,altitude);
 const twilight=1-ease(.015,.195,abs(altitude+.09));
 const lamps=1-ease(-.046,.139,altitude);
 return {sun,day,golden,twilight,lamps,setting:m>720}
}
const season=m=>.5+.5*cos((m-854)*2*PI/DAY);
export function calendar(seed){
 let days=new Map();
 function at(d){
    if(!days.has(d)){
       if(days.size>10)days.clear();
       days.set(d,pattern(seed,d))
    }
    return days.get(d)
 }
 function sample(t,region='quay',offset=region){
    const d=date(t),m=local(t),primary=at(d),other=at(d+(m<720?-1:1));
    // Interpolate from noon to noon, including the midnight join. Weather
    // events finish long before a day boundary; the sky has no midnight cut.
    const a=m>=720?primary:other,b=m>=720?other:primary;
    const u=ease(0,DAY,m>=720?m-720:m+720);
    const pair=n=>lerp(a[n],b[n],u);
    const solarState=solar(m);
    const {sun,day,golden,twilight,lamps}=solarState;
    const W=primary, e=eventFor(W,offset);
    const wave=(q,cut)=>q.ripples*(sin(t*.01647+q.phase+cut)*.58+cos(t*.031+cut)*.42);
    const lift=ease(dawn-44,dawn+48,m)*(1.-ease(642,772,m));
    const clear=clamp(lerp(pair('veil'),W.dawnClear,lift)+lerp(wave(a,.41),wave(b,.41),u),.06,.941);
    const evening=ease(dusk-134,dusk-50,m)*(1.-ease(dusk+31,dusk+133,m));
    const brilliance=W.sunset*evening;
    const clouds=lerp(clear,.37+.22*W.sunset,brilliance);
    const front=e?ease(e.start-166,e.start-16,t)*(1-ease(e.peak,e.end+127,t)):0;
    const dark=e?ease(e.start-49,e.start+14,t)*(1-ease(e.peak,e.end+19,t)):0;
    const curtain=e?ease(e.start-61,e.start-24,t)*(1-ease(e.end+7,e.end+53,t)):0;
    const energy=W.energy;
    const shaft=e&&t>=e.start&&t<e.end;
    const rain=e&&shaft?energy*(.03+.97*ease(e.start,e.peak,t)*(1-ease(e.peak,e.end,t)))*(.937+.063*sin(t*1.149)):0;
    const wet=e?ease(e.start,e.peak,t)*(1-ease(e.end,e.end+116,t)):0;
    const distant=e?clamp((t-e.start+54)/(e.end-e.start+100)):0;
    const bow=e?.bow!=null?ease(e.end-9,e.end+6,t)*(1-ease(e.end+10,e.end+31,t)):0;
    const cloud=lerp(clouds,.969,clamp(dark*.896+rain*.08));
    const light=day*(1-W.energy*dark*.551);
    const heat=pair('heat')-7.4*(1.-season(m))-.61*cloud-3.77*dark-.82*wet;
    const breeze=(pair('wind')+.24*sin(t*.0531)+.097*sin(t*.092))*(1+dark*1.337);
    return {seed,t,d,m,region,kind:shaft?W.kind:bow>.18?'bow':dark>.23?'building':cloud>.61?'grey':cloud>.33?'patchy':'fair',
      sun,day,light,golden,twilight,lamps:clamp(lamps+.681*dark),heat,breeze,cloud,brilliance,hue:pair('hue'),
      front,dark,curtain,rain,wet,distant,bow,double:W.double,storm:W.storm&&shaft,deck:W.storm&&front>.015,
      orientation:pair('bearing'),direction:pair('change'),summit:W.storm?front:front*.516,event:e}
 }
 function report(d,region='quay',offset=region){
    const w=at(d),e=eventFor(w,offset),near=d*DAY;
    const dry=n=>sample(near+n,region,offset).cloud>.61?'阴':sample(near+n,region,offset).cloud>.33?'多云':'晴';
    const low=round(sample(near+dawn-12,region,offset).heat),high=round(max(...[690,765,819,899,963,1000].map(n=>sample(near+n,region,offset).heat)));
    const morning=dry(549),afternoon=dry(879);
    const light=w.showSunset?'晚霞值得等':'日落 '+stamp(dusk);
    const title=e?(w.morning?'上午':'午后')+(e.storm?'雷阵雨':'阵雨'):morning===afternoon?morning:morning+'转'+afternoon;
    const window=e?stamp(e.start)+' – '+stamp(e.end):'全天无雨';
    const lines=[e&&!w.morning?'上午'+morning:e?'早些时候有阵雨':'上午'+morning,e&&!w.morning?'午后有'+(e.storm?'雷阵雨':'阵雨'):'下午'+afternoon,w.showSunset?'傍晚的霞光可能很漂亮':'日落在'+spokenTime(dusk)];
    return {d,region,e,low,high,title,light,morning,afternoon,window,lines,sunset:w.showSunset,seed:w.key}
 }
 function script(t,region='quay',offset=region){
    const q=sample(t,region,offset),{d}=q,r=report(d,region,offset),e=q.event;
    const here=reaches.find(x=>x.id===region).name;
    const lines=['这里是潮落城河岸电台。现在是'+spokenTime(t)+'。'+here+label(q)+'，气温'+round(q.heat)+'度。'];
    if(e&&t<e.start){
       lines.push('预计'+spokenTime(e.start)+'到'+spokenTime(e.end)+'有'+(e.storm?'雷阵雨':'阵雨')+'。'+(region==='quay'?(lag(offset)===0?'金塔一带会早一刻钟落雨。':'金塔一带会先落雨。'):''));
    }else if(e&&t<e.end)lines.push('雨预计到'+spokenTime(e.end)+'停。'+(e.bow?'雨后记得往河对岸看看。':''));
    else if(q.bow>.15)lines.push('雨刚停，背向太阳，看看对岸的天空。');
    else lines.push(q.m>dusk?'今晚余下的时间没有降雨。':'今天接下来没有降雨。');
    if(r.sunset&&q.m<dusk)lines.push('今天日落前后可以去旧港等一等晚霞。');
    for(let i=1;i<=2;i++){
       const f=report(d+i,region,offset);
       let l=relative(d+i,d)+'，'+f.lines[0]+'，'+f.lines[1];
       if(f.sunset)l+='，'+f.lines[2];
       lines.push(l+'。')
    }
    return lines
 }
 return {at,sample,report,script,seed}
}
export function label(q){
 return ({fair:'晴',patchy:'晴间多云',grey:'阴天',building:'云层渐厚',shower:'阵雨',storm:'雷阵雨',bow:'雨后初晴'})[q.kind]
}
export function spokenTime(t){
 const h=floor(local(t)/60),m=floor(local(t))%60;
 return h+'点'+(m===0?'整':m<10?'零'+m+'分':m+'分')
}
export function clock(initial=arrival){
 let t=initial,speed=1;
 function step(dt){if(Number.isFinite(dt)&&dt>0)t+=dt*minutesPerSecond*speed;return t}
 function jump(v){if(!Number.isFinite(v)||v<0)return t;return t=v}
 return {step,jump,get t(){return t},get rate(){return speed},set rate(v){if([0,1,6,24,60].includes(v))speed=v}}
}

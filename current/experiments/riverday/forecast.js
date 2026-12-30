import {clamp,date,DAY,local,stamp,relative,label,reaches,dawn,dusk,blueHour,spokenTime} from './weather.js';
const {abs,round,min,max,ceil,floor,sin,cos,PI}=Math;
const $=id=>document.getElementById(id);
const iconShape=(name)=>{
  const cloud='<path d="M8 21A5 5 0 1 1 9 11a7 7 0 0 1 13.6 2A4.2 4.2 0 1 1 23 21Z"/>';
  const disc='<circle cx="16" cy="16" r="6"/>'+Array.from({length:8},(_,i)=>'<path transform="rotate('+45*i+' 16 16)" d="M16 4v2.8"/>').join('');
  if(name==='night')return '<path d="M22 24C11 27 3 13 13 5c-1 10 7 15 13 12-1 3-2 5-4 7Z"/><path d="M23 4v6m-3-3h6"/>';
  if(name==='fair')return disc;
  if(name==='bow')return '<path d="M3 22a13 13 0 1 1 26 0M7 22a9 9 0 1 1 18 0M11 22a5 5 0 0 1 10 0"/>';
  if(name==='patchy')return '<g transform="translate(10,-3.3) scale(.8)">'+disc+'</g><path d="M8 25A5 5 0 1 1 9 15a7 7 0 0 1 13.6 2A4.2 4.2 0 1 1 23 25Z" fill="var(--cloud-mask,#192e40)"/>';
  if(name==='shower')return cloud+'<path d="m10 25-1 2m7-2-2 4m8-4-1 2"/>';
  if(name==='storm')return cloud+'<path d="m17 16-5 8h5l-2 6 7-9h-5Z" fill="#e5ba76" stroke="none"/>';
  return cloud
};
export function icon(q){
  return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+iconShape(q.day<.14&&q.kind==='fair'?'night':q.kind)+'</svg>'
}
export function radio(cal,now,zone,notice,offset=id=>id){
 const synth=window.speechSynthesis;
 let serial=0,voice=null,state='idle',timer,lines=[],index=0,played=false,cancelled=false,txt='',enabled=true;
 const box=$('radio'),air=$('air');
 function voiceLocal(){
    const voices=synth?.getVoices?.().filter(q=>q.localService&&/^zh([-_]|$)/i.test(q.lang))||[];
    return voices.find(q=>/Yaoyao|Huihui|普通话|China/i.test(q.name))||voices.find(q=>/cn/i.test(q.lang))
 }
 function voiceInit(){voice=voiceLocal()||null}
 voiceInit();synth?.addEventListener?.('voiceschanged',voiceInit);
 function stop(){
    ++serial;
    if(played&&synth)synth.cancel();
    played=false;clearTimeout(timer);state='idle';box.hidden=true;air.classList.remove('live');
    $('mic').setAttribute('aria-pressed','false');$('micText').textContent='播报预报';
 }
 function play(){
    stop();let n=serial;const t=now(),region=zone();
    lines=cal.script(t,region,offset(region));index=0;
    air.classList.add('live');$('mic').setAttribute('aria-pressed','true');$('micText').textContent='停止播报';
    box.hidden=false;
    state='text';
    const v=enabled&&voiceLocal();
    function next(){
       if(n!==serial)return;
       if(index>=lines.length){stop();return}
       const part=lines[index++];
       $('bulletin').textContent=part;txt=part;
       $('onair').textContent=stamp(t)+'   /   '+index+' · '+lines.length;
       let done=false;
       function finish(wait=342){
          if(done||n!==serial)return;
          done=true;clearTimeout(timer);timer=setTimeout(next,wait)
       }
       $('speaking').textContent='河岸电台　·　字幕';
       const minimum=max(3800,part.length*224);
       timer=setTimeout(()=>finish(0),minimum);
       if(v&&window.SpeechSynthesisUtterance&&index<20){
          const u=new SpeechSynthesisUtterance(part);
          u.lang=v.lang;u.voice=v;u.rate=1.02;u.pitch=.977;u.volume=.76;
          u.onstart=()=>{
             if(n!==serial||done)return;
             state='speech';$('speaking').textContent='河岸电台　·　本机语音';
             clearTimeout(timer);timer=setTimeout(()=>finish(10),minimum*2+3600)
          };
          u.onend=()=>finish();
          u.onerror=()=>{if(n===serial){state='text';$('speaking').textContent='河岸电台　·　字幕'}};
          try{played=true;synth.speak(u)}catch{}
       }
    }
    next()
 }
 const toggle=()=>{if(state==='idle')play();else stop()};
 $('hush').onclick=stop;$('mic').onclick=air.onclick=toggle;
 return {stop,toggle,get state(){return state},get line(){return txt},get voice(){return voice?.name||''},get active(){return state!=='idle'}}
}
const outlook=['今天','明天','后天'];
function graph(cal,d,id,offset){
 let rain='',shade='',light='',labels='',temp='',marks='';
 const pts=[];
 for(let i=0;i<=96;i++){
   const p=cal.sample(d*DAY+i*15,id,offset);
   const x=4*i;
   if(i<96){
     const c=p.day>.41?p.golden>.46?'#efa85e':'#94c8df':'#9a9bc3';
     light+='<rect x="'+x+'" width="4.1" height="69" fill="'+c+'" opacity="'+(.046+.129*p.day)+'"/>';
     if(p.rain>0)rain+='<rect x="'+x+'" y="'+(69-p.rain*47)+'" width="3.7" height="'+(p.rain*47)+'" fill="#8bd2ff" opacity=".72"/>'
   }
   pts.push(x+','+clamp(39-(p.heat-23)*3.67,6,63).toFixed(2));
   if(i%12===0){
      marks+='<path d="M'+x+' 0v69" opacity=".33"/>';
      labels+='<text x="'+x+'" y="86" text-anchor="'+(i===0?'start':i===96?'end':'middle')+'">'+String(i/4).padStart(2,'0')+'</text>'
   }
 }
 return '<svg class="chart" viewBox="0 0 384 90" preserveAspectRatio="none">'+light+'<g stroke="#aac3cd" stroke-width=".64">'+marks+'</g>'+rain+
 '<path d="M'+pts.join('L')+'" fill="none" stroke="#f8ce8e" stroke-width="1.68"/><g font-size="10" fill="#c3d4d7">'+labels+'</g></svg>'
}
export function almanac({cal,time,zone,notice,onJump,onDismiss,here=zone,seek=t=>time.jump(t)}){
 // Other regions have one general forecast. At the current position the
 // front moves continuously, including across district boundaries.
 const offset=region=>region===zone()?here():region;
 const box=$('weather'),minute=$('minute'),r=radio(cal,()=>time.t,()=>box.hidden?zone():id,notice,offset);
 let base=0,d=0,v=0,id='quay',m=0,selected=0,hudKey='',infoKey='';
 function open(){
    base=date(time.t);d=base;m=floor(local(time.t));id=zone();
    box.hidden=false;paint();
 }
 function hide(){box.hidden=true}
 function paint(){
    const q=cal.report(d,id,offset(id)),region=reaches.find(p=>p.id===id);
    $('radioRegion').textContent=region.name;
    $('weatherDay').textContent='第 '+(base+1)+' 日　·　'+stamp(time.t);
    $('tabs').innerHTML=outlook.map((a,i)=>{
       const f=cal.report(base+i,id,offset(id));
       return '<button type="button" data-day="'+i+'" aria-pressed="'+(base+i===d)+'"><small>'+a+'</small><b>'+f.title+'</b><span>'+f.low+'° – '+f.high+'°</span></button>'
    }).join('');
    $('districts').innerHTML=reaches.map(a=>'<button type="button" data-region="'+a.id+'" aria-pressed="'+(a.id===id)+'">'+a.name+'</button>').join('');
    $('plot').innerHTML=graph(cal,d,id,offset(id));
    let wall=q.e;
    const times=[[dawn+8,'日出'],[800,'午后']];
    if(wall){
       times.push([wall.peak-d*DAY,wall.storm?'雷雨':'阵雨']);
       if(wall.bow!=null)times.push([wall.bow-d*DAY,'看虹']);else times.push([wall.end+8-d*DAY,'雨停'])
    }
    times.push([dusk-21,'夕照'],[blueHour,'蓝调'],[1298,'入夜']);
    $('moments').innerHTML=times.sort((a,b)=>a[0]-b[0]).map(([t,a])=>'<button data-moment="'+t+'">'+a+'</button>').join('');
    $('statusline').textContent=q.window+'　·　'+q.light;
    $('regionFlag').textContent=id!==zone()?'看的是'+region.name+'的天气。跳时会留在原地。':'拖动时间轴或选下方时段，确认后才会改变时间。';
    preview(m);
    document.querySelectorAll('[data-rate]').forEach(a=>a.setAttribute('aria-pressed',+a.dataset.rate===time.rate))
 }
 function preview(n){
   m=clamp(round(n),0,1439);selected=d*DAY+m;minute.value=m;
   const u=cal.sample(selected,id,offset(id));
   $('timeSelect').textContent=stamp(m);$('condition').innerHTML=icon(u)+'<span>'+label(u)+'　'+round(u.heat)+'°</span>';
   $('wind').textContent=(u.breeze<2.6?'微风':u.breeze<4.9?'和风':'阵风')+'　'+u.breeze.toFixed(1)+' m/s';
   $('marker').style.left=100*m/1439+'%';
   $('act').textContent='前往'+outlook[d-base]+' '+stamp(m);
   minute.setAttribute('aria-valuetext',stamp(m)+' '+label(u));
   box.querySelectorAll('[data-moment]').forEach(a=>a.setAttribute('aria-pressed',m===round(+a.dataset.moment)))
 }
 function jump(t){
   r.stop();seek(t);
   const q=cal.sample(t,zone(),here());
   notice('第 '+(q.d+1)+' 日　'+stamp(t)+'　·　'+label(q)+'　'+round(q.heat)+'°',2300);
   onJump(q);hudKey='';onDismiss()
 }
 box.addEventListener('click',e=>{
    const a=e.target.closest('button');if(!a)return;
    const {day,moment,region,rate,action}=a.dataset;
    if(day!=null){d=base+(+day);paint()}
    if(region!=null){id=region;paint()}
    if(moment!=null)preview(+moment);
    if(rate!=null){
       time.rate=+rate;
       document.querySelectorAll('[data-rate]').forEach(q=>q.setAttribute('aria-pressed',q===a));
       hudKey='';
    }
    if(action==='confirm')jump(selected);
    if(action==='dismiss')onDismiss()
 });
 minute.oninput=()=>preview(+minute.value);
 function header(q){
    const k=[floor(q.t),q.region,q.kind,round(q.heat),time.rate].join(' ');
    if(k===hudKey)return;hudKey=k;
    $('outside').innerHTML=icon(q)+'<strong>'+stamp(q.t)+'</strong><span>'+label(q)+'　'+round(q.heat)+'°</span>';
    const rate=time.rate===1?'':time.rate?'　·　×'+time.rate:'　·　已暂停';
    $('dayIndex').textContent='第 '+(q.d+1)+' 日'+rate;
 }
 return {open,hide,jump,header,r,preview,get selected(){return selected},get active(){return !box.hidden}}
}


'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const video=$('film'),still=$('still'),strip=$('strip');
 const sources=window.localPrint||[];
 const items=dayScenes;
 const parts=[[0,'清晨'],[4,'街坊'],[8,'镜湖'],[15,'阵雨'],[18,'原野'],[22,'新城'],[27,'星台'],[31,'回家']];
 const n=x=>String(x).padStart(2,'0');
 const clock=m=>n(Math.floor(m/60))+':'+n(Math.floor(m%60));
 const thumb=q=>'frames/'+q.id+'.jpg';
 const byName=()=>Math.max(0,items.findIndex(q=>q.id===location.hash.slice(1)));
 const at=t=>items.findLastIndex(q=>q.start<=t+.008);
 const wrap=i=>(i+items.length)%items.length;
 let current=-1,source=0,playing=false,busy=false,blob,serial=0,seekTo=0;
 const frames=items.map((s,i)=>{
   const b=document.createElement('button');
   b.type='button';
   const tile=document.createElement('span'),img=new Image(),time=document.createElement('strong');
   tile.className='thumbnail';img.alt='';img.src=thumb(s);img.decoding='async';
   time.textContent=clock(s.start);
   tile.append(img,time);b.append(tile,document.createTextNode(s.title));
   b.title=clock(s.minute)+'　'+s.place;b.onclick=()=>choose(i);
   strip.append(b);return b
 });
 const groups=parts.map(([i,label],j)=>{
   const b=document.createElement('button'),index=document.createElement('b');
   b.type='button';index.textContent=n(j+1);
   b.append(index,document.createTextNode(label));b.onclick=()=>choose(i);
   $('parts').append(b);return b
 });
 function center(b){
    const w=strip.getBoundingClientRect(),r=b.getBoundingClientRect();
    if(r.x<w.x+.1||r.right>w.right-.1)
       strip.scrollLeft+=r.x+r.width/2-w.x-w.width/2
 }
 function update(i,hash=true){
    const s=items[i];if(!s||i===current)return;
    current=i;
    if(hash&&location.hash!=='#'+s.id)try{history.replaceState(null,'','#'+s.id)}catch{}
    $('number').textContent=n(i+1)+' / '+items.length;
    $('clock').textContent=clock(s.minute);
    $('hours').setAttribute('transform','rotate('+s.minute*.5+' 15 15)');
    $('minutes').setAttribute('transform','rotate('+s.minute*6+' 15 15)');
    $('place').textContent=s.place;$('title').textContent=s.title;
    $('copy').textContent=s.copy;$('hint').textContent=s.hint;
    const look=s.id==='orbital'?'&look=41,12,32,0.13':s.id==='homeward'?'&perch=span-approach':'';
    $('enter').href='../../../play/current.html?seed=331&at='+s.minute+look+'#'+s.stop;
    const j=parts.findLastIndex(([k])=>k<=i);
    for(let k=0;k<groups.length;k++)groups[k].setAttribute('aria-current',String(k===j));
    for(let k=0;k<frames.length;k++)frames[k].setAttribute('aria-current',String(i===k));
    center(frames[i]);still.src=thumb(s);still.alt=s.place+' · '+s.title;
    if(!playing)video.poster=thumb(s);
    $('start').setAttribute('aria-label','从「'+s.title+'」播放短片')
 }
 function choose(i){
    i=wrap(i);update(i);
    if(!playing)return;
    seekTo=items[i].start;
    if(!busy)video.currentTime=seekTo;
 }
 function sync(){
    if(!busy&&playing)update(Math.max(0,at(video.currentTime)))
 }
 function fallback(msg=''){
    ++serial;busy=false;
    if(!video.paused)video.pause();
    playing=false;video.hidden=true;video.controls=false;
    video.removeAttribute('src');video.load();
    still.hidden=false;$('notice').textContent=msg;
    if(msg){
       $('load').hidden=false;
       if(blob){
          URL.revokeObjectURL(blob);blob=null;
          sources.length=0;source=0
       }
    }
    $('start').hidden=!sources.length;$('movie').hidden=true;
    $('quality').hidden=sources.length<2;
    video.poster=thumb(items[current])
 }
 function show(t=items[current].start,run=true){
    const here=++serial;
    if(!sources[source])return;
    seekTo=t;busy=true;playing=true;$('notice').textContent='';
    $('start').hidden=true;$('movie').hidden=false;
    still.hidden=true;video.hidden=false;video.controls=true;
    video.onloadedmetadata=()=>{
       if(here!==serial)return;
       if(!Number.isFinite(video.duration)||Math.abs(video.duration-items.at(-1).end)>.4){
          fallback('片长不符。请选择《两岸初灯》的 2 分 47 秒版本。');return
       }
       video.currentTime=Math.max(0,Math.min(seekTo,video.duration-.04));busy=false;sync()
    };
    video.onerror=()=>{
       if(here!==serial)return;
       fallback('影片没有打开。可以直接看实机画面，或选择本地的《两岸初灯》。')
    };
    video.src=sources[source];
    if(run)video.play().catch(()=>{if(here===serial&&!video.error)$('notice').textContent='点画面下的播放键继续。'})
 }
 video.addEventListener('timeupdate',sync);
 video.addEventListener('seeked',sync);
 video.addEventListener('ended',()=>{if(playing)update(items.length-1)});
 $('start').onclick=()=>show();
 $('movie').textContent='看静帧';$('movie').onclick=()=>fallback();
 $('enter').onclick=()=>{if(playing)video.pause()};
 $('prev').onclick=()=>choose(current-1);$('next').onclick=()=>choose(current+1);
 $('quality').onclick=()=>{
    const was=playing&&!video.paused,t=busy?seekTo:playing?video.currentTime:0;
    source=1-source;
    $('quality').textContent=source?'切到轻量版':'切到 4K';
    if(playing)show(t,was)
 };
 $('load').onclick=()=>$('file').click();
 $('file').onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    if(blob)URL.revokeObjectURL(blob);
    blob=URL.createObjectURL(f);sources.splice(0,sources.length,blob);source=0;
    $('quality').hidden=true;$('file').value='';show()
 };
 window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target===video)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
       e.preventDefault();choose(current+(e.key==='ArrowLeft'?-1:1));
       if(strip.contains(document.activeElement))frames[current].focus({preventScroll:true})
    }else if(e.key==='Escape'&&playing){fallback()}
    else if(e.code==='Space'&&e.target===document.body&&sources.length){
       e.preventDefault();
       if(!playing)show();else if(video.paused)video.play().catch(()=>{});else video.pause()
    }
 });
 window.addEventListener('resize',()=>center(frames[current]));
 window.addEventListener('pageshow',()=>center(frames[current]));
 window.addEventListener('hashchange',()=>choose(byName()));
 update(byName(),false);fallback();
 if(sources.length){
    $('tips').textContent='左右键选镜头，空格播放。进城会暂停影片，散步进度可用 / 导出。';
    $('load').hidden=true
 }
})();
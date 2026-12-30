// A route through the offline build. Render directly from the scene.
import {start,seed} from '../current/experiments/riverday/look.mjs';
import {rail} from '../current/experiments/riverday/lens.js';
import {area,drift,calendar} from '../current/experiments/riverday/weather.js';
import {pulse} from '../current/experiments/riverday/rain.js';
import {buildSync} from 'esbuild';
import {chromium} from 'playwright-core';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
const [mode='preview',selection]=process.argv.slice(2);
const filter=selection?.split(',')||[];
if(!['list','preview','render','soundcheck','mix','join','light'].includes(mode))
   throw Error('Use list, preview, render, soundcheck, mix, join or light');
const set='two-shores',fps=30,W=3840,H=2400,preview=mode==='preview';
const root=path.resolve('qa/riverday',set),local=path.resolve('current/experiments/riverday')+path.sep;
const ff=process.env.FFMPEG||'ffmpeg';
process.env.HTML||='play/current.html';
process.env.TF_GPU||='discrete';
const digest=buf=>createHash('sha256').update(buf).digest('hex');
const renderHash=digest(fs.readFileSync(process.env.HTML));
if(seed!==331)throw Error('Use seed 331');
const cameras=JSON.parse(fs.readFileSync('design/cameras.json','utf8'));

// A day in Linn. Takes are entirely inside the playable city, in game minutes.
// view, seconds, minute, animation phase, lateral travel, dolly, rise, pan*, tilt*, zoom, label.
// * Pan/tilt in screen-width-independent degrees, with a fixed point of interest.
const shots=[
 ['bridge',6,329,18,.78,.34,.068,1.06,.34,-2.1,'旧港醒来'],
 ['farm-country',4,375,33,6,3,1.3,-1.5,.3,-1,'西坡的白杨'],
 ['farm-dawn',4,391,32,-.268,.143,.03,.85,-.37,-1,'早起的人家'],
 ['miette-window',4,452,17,-.24,.064,.015,.52,.22,-1,'烤架上的光'],
 ['court-hop',3.2,491,9.8,.22,.09,.06,-.32,-.2,-1,'上学铃响之前'],
 ['willow-cat-close',3,578,36,-.061,.021,.034,-.11,.45,0,'窗边的猫'],
 ['linn-teller',4,668,41,.059,.04,-.014,-.3,.28,-.42,'借阅处的早班'],
 ['margot-pass',4.4,695,11.8,.185,.13,.046,-.5,.43,-.62,'午餐前的橙子'],
 ['sedge-song',4,723,26,.386,.092,-.03,-2.2,.2,-.91,'镜湖的南岸'],
 ['sedge-point',3.2,734,11.26,.017,.003,.007,.36,.1,-.4,'一只蓝蜻蜓'],
 ['sedge-pair',3.8,734,14.46,-.073,.012,.033,-.7,.5,-.9,'两棵香蒲'],
 ['lake-birds',4,785,10,.23,.16,.042,1.1,.61,-.41,'水鸟'],
 ['skiff-city',5,845,27,-.63,.31,.214,2.76,1.4,-1.6,'隔湖望见的城'],
 ['borrow',4,852,43,0,0,0,0,0,0,'借一条小艇'],
 ['boat',4,852.8,47,0,0,0,0,0,0,'从船头看金塔'],
 ['port-rain-walk',3.4,978,10.6,.4,.32,-.04,-1.2,.28,0,'雨点'],
 ['pier-kid',3.4,984,10.4,.21,.11,.046,2,.5,-2,'等雨停'],
 ['bank-walk',4,992,36,.4,.28,.078,1.45,-.16,-1.3,'雨里的卵石岸'],
 ['braids',6,998,38,-1.5,1.3,.65,5.2,1.5,-2.2,'大雨之后'],
 ['wester',4.6,1016,36,1.2,.93,.31,-4,.56,-1,'长风岬'],
 ['meadow-back',5,1065,30,-.67,.72,.14,2.9,1.22,-1.28,'平原尽头'],
 ['halt-seat',4,1077,24,-.36,.23,.091,1.65,1.63,-1.4,'坐在北缝小站'],
 ['sapphire-cafe',4,1081,31,.441,.152,.08,-2.5,.5,-1.61,'街角咖啡'],
 ['east-vale',4,1088,22,-.45,.29,.04,2,.19,-2,'晚花'],
 ['plaza',5,1094,27,1.09,2.1,.75,-1,3.71,-3,'走进金塔'],
 ['lift',6,1102,52,0,0,0,0,0,0,'观光电梯'],
 ['glass-bay',5,1108,33,-.26,.15,.06,6.4,-1.2,-2.4,'向旧港看'],
 ['glass-pair',5,1159,10.58,.119,.068,.021,1.1,.2,-1,'父女俩的黄铜鳐'],
 ['glass-office-seat',4,1164,11,.14,.059,-.032,-1.7,.62,-.8,'薄荷茶和第十四层'],
 ['summit-instrument',4,1168,21,-.145,.036,.04,-.4,1.1,-1,'星台'],
 ['orbital',6,1171.47,39,0,0,0,0,0,0,'夜航'],
 ['clock-score',4,1173,10.4,.138,.103,.059,.93,-.34,-1,'树下最后一盘棋'],
 ['margot-toast',4,1174,10.4,-.09,.045,.014,-.84,.25,-1.2,'玛戈晚餐'],
 ['port-boat-hand',3,1174,10.9,.073,.027,.009,.42,.46,-.71,'小渡船亮起来'],
 ['homeward',6,1176,25,0,38,.108,0,-.59,4,'桥下的九秒'],
 ['bridge-home',5,1178,21,1.1,.83,.14,3.13,1.41,-2.73,'那盏灯是我家'],
 ['home27-lounge',5,1180,36,.38,.37,.055,-1.38,.67,-1.87,'夜归'],
 ['home27-twilight',6,1181,26,-.139,.66,.032,1.1,.37,-2,'回到窗边']
];
const takes=shots.map(([name,len,m,t,slide,dolly,rise,pan,tilt,zoom,label],i)=>{
 const key=name==='homeward'?'span-approach':name,from=cameras[key]||key;
 if(!Array.isArray(from)&&!['borrow','boat','braids','wester','lift','orbital','lantern','inland','bend'].includes(key))throw Error(name);
 return {name,len,m,t,from,slide,dolly,rise,pan,tilt,zoom,label,num:i+1,count:Math.round(fps*len)}
});
if(new Set(takes.map(s=>s.name)).size!==takes.length)throw Error('duplicate shot');
const total=takes.reduce((a,s)=>a+s.count,0),seconds=total/fps;
fs.mkdirSync(root,{recursive:true});
const pathFor=(s,ext)=>path.join(root,s.name+'.'+ext);
const read=(s,ext)=>JSON.parse(fs.readFileSync(pathFor(s,ext),'utf8'));
let id=0;
for(const s of takes){
  s.at=id/fps;id+=s.count;
  s.hash=digest(JSON.stringify([renderHash,W,H,fps,s,String(frame),String(shoot)]))
}
const fresh=s=>fs.existsSync(pathFor(s,'json'))&&read(s,'json').hash===s.hash&&fs.statSync(pathFor(s,'mp4'),{throwIfNoEntry:false})?.size>256;
function frame({s,i,prev,fps}){
   const {model,who:r,aim}=river;
   const secs=i/fps,t=s.t+secs,m=s.m+secs/5;
   const a=i/(s.count-1),u=.57*a+.43*a*a*(3-2*a)-.5;
   let v,mode='walk',shield=+['home27-lounge','home27-twilight','linn-teller','glass-bay','glass-pair','glass-office-seat','glass-guest','south-window','lift'].includes(s.name);
   if(!i){
      if(r.shoulder.enabled)r.shoulder.toggle();
      if(!r.at(s.name==='lift'?'lift':'origin'))throw Error('origin');
      r.stop();r.view();
      if(s.from==='boat'||s.from==='borrow'){
        river.time.jump(m);
        if(!r.place({x:-614.737,z:-122.0806,a:0,b:0,fov:70,shift:.491})||r.use()!=='borrow')throw Error('minnow');
        const n=s.from==='boat'?469:216;
        for(let j=0;j<n;j++)r.update(1/60,t+(j-n)/60,0,1,0,false);
        if(s.from==='boat')r.switchEye()
      }
   }
   if(s.from==='boat'||s.from==='borrow'){
     for(let j=prev+1;j<=i&&j>0;j++)for(let n=0;n<2;n++)r.update(1/(fps*2),s.t+(j-1+(n+1)/2)/fps,0,1,0,false);
     if(!r.rowing||r.rowing.home)throw Error('boat');mode='rowing';v=r.view()
   }else if(s.from==='lift'){
     v=river.commute(r.p,true,5.762+secs,model.game);mode='lift'
   }else if(s.name==='homeward'){
     const k=aim(...s.from);
     // Approach the arch with the same heading as the free-flight entrance.
     // Ease the final metres until we are looking out along the river.
     const h=a*(1.27+.46*a-.73*a*a),d=s.dolly*h;
     v={...k,x:k.x-Math.sin(k.a)*d,z:k.z-Math.cos(k.a)*d,y:k.y+s.rise*h,
        b:k.b+h*s.tilt*Math.PI/180,fov:k.fov+s.zoom*h};
     mode='air'
   }else if(s.from==='orbital'){
     const dt=(m-1172)*5,ax=413.14-43.716*dt,az=-1847.1+5.31*dt;
     v=aim(538-25*dt,721+2.57*dt,-1707+6.36*dt,ax+9*dt+2,768-dt,az,53,.251)
   }else{
     const {sin,cos,PI}=Math;
     const k=Array.isArray(s.from)?aim(...s.from):river.marks.find(n=>n.id===s.from).pose;
     const x=k.x+u*(s.slide*cos(k.a)-s.dolly*sin(k.a)),z=k.z-u*(s.slide*sin(k.a)+s.dolly*cos(k.a)),y=k.y+u*s.rise;
     if(Array.isArray(s.from))v=aim(x,y,z,...s.from.slice(3));
     else v={...k,x,y,z};
     v.a-=u*s.pan*PI/180;v.b+=u*s.tilt*PI/180;v.fov+=u*s.zoom;
   }
   if(!v||!Number.isFinite(v.y))throw Error(s.name);
   const stat=river.draw(v,m,t);
   const canvas=document.getElementById('world');
   if(canvas.width!==innerWidth||canvas.height!==innerHeight)throw Error('Resolution '+canvas.width+'x'+canvas.height);
   const jpeg=canvas.toDataURL('image/jpeg',.988).split(',')[1];
   const record={v,i,m,t,mode,shield,steps:0,moving:false,draws:stat.draws};
   // Store both actual blade tips after animation, alongside the image.
   if(mode==='rowing'){
      const {age,phase,pull,spread,a,pan,bow,tilt,bladeTips}=r.rowing;
      if(bladeTips?.length!==2)throw Error('Missing blade tips');
      record.rowing={age,phase,pull,spread,a,pan,bow,tilt,bladeTips:bladeTips.map(({x,y,z})=>({x,y,z}))}
   }
   return {jpeg,record}
}

async function shoot(){
 const width=preview?1056:W,height=preview?660:H;
 process.env.WIDTH=width;process.env.HEIGHT=height;
 const {p,dir,report,finish}=await start(preview?set+'-preview':set,'?still&seed=331',{viewport:{width,height}});
 try{
   report.sourceHash=renderHash;
   for(const k of filter)if(!takes.some(s=>s.name===k))throw Error('Unknown take '+k);
   for(const s of takes){
     if(filter.length&&!filter.includes(s.name))continue;
     if(!preview&&fresh(s)&&!filter.length){console.log(s.name,'cached');continue}
     const begin=Date.now(),trace=[],tmp=pathFor(s,'writing.mp4');
     const proc=preview?null:spawn(ff,['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-an',
        '-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p'+
          (s.name==='bridge'?',fade=t=in:s=0:n=23':s===takes.at(-1)?',fade=t=out:s='+(s.count-39)+':n=38':''),'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
        '-c:v','libx264','-threads','5','-crf','15','-preset','fast','-g',String(fps*2),'-movflags','+faststart',tmp],{windowsHide:true,stdio:['pipe','ignore','inherit']});
     const done=proc&&once(proc,'close');
     let pipeError;
     if(proc)proc.stdin.on('error',err=>{pipeError=err});
     done?.catch(()=>{});
     const list=preview?[0,Math.floor(s.count/2),s.count-1]:Array.from({length:s.count},(_,i)=>i);
     let prev=-1;
     try{
       for(let i of list){
          const {jpeg,record}=await p.evaluate(frame,{s,i,prev,fps});
          if(!jpeg||report.issues.length)throw Error('Invalid render: '+s.name);
          prev=i;trace.push(record);
          const binary=Buffer.from(jpeg,'base64');
          if(preview)fs.writeFileSync(path.join(dir,s.name+'-'+trace.length+'.jpg'),binary);
          else if(pipeError)throw pipeError;
          else if(!proc.stdin.write(binary))await Promise.race([once(proc.stdin,'drain'),done.then(()=>{throw Error('Encoder exited early')})]);
       }
     }finally{if(proc)proc.stdin.end()}
     if(proc){
        const [code]=await done;
        if(pipeError)throw pipeError;
        if(code!==0)throw Error(s.name+' exited '+code);
        fs.renameSync(tmp,pathFor(s,'mp4'));
        fs.writeFileSync(pathFor(s,'json'),JSON.stringify({...s,trace}))
     }
     report.snapshots.push({...s,trace:[trace[0],trace.at(-1)]});
     console.log(s.num,s.name,s.at,s.len,(Date.now()-begin)/1000)
   }
 }finally{await finish()}
}
if(preview||mode==='render')await shoot();
else if(mode==='list')console.log(seconds,total,takes.map(s=>s.name+'@'+s.at).join(' '));


// Schedule the game's actual environmental mixer into a local offline buffer.
// A virtual audio clock lets us schedule all cues, including thunder, per frame.
// This is environmental audio only. No song or live device is sampled.
const audioPath=path.join(root,'shore.pcm'),rate=48000;
const hashMix=()=>digest(JSON.stringify([takes.map(s=>s.hash),digest(fs.readFileSync(local+'ears.js')),digest(fs.readFileSync(local+'oar-water.js')),rate,String(mix),digest(fs.readFileSync(local+'quay-sound.js'))]));
const matchMix=()=>fs.existsSync(audioPath)&&fs.statSync(audioPath).size===seconds*rate*4&&fs.existsSync(audioPath+'.json')&&JSON.parse(fs.readFileSync(audioPath+'.json')).hash===hashMix();
async function mix(test=false){
 const cal=calendar(seed),cues=[];
 for(const s of takes){
   const frames=test?Array.from({length:s.count},(_,i)=>({v:rail,m:s.m+i/(fps*5),i,t:s.t+i/fps,mode:s.from==='lift'?'lift':'walk',moving:s.from==='walk',steps:i/24*1.38,shield:0})):read(s,'json').trace;
   if(frames.length!==s.count)throw Error('Invalid shot length');
   for(let {v,m,i,t,mode,moving,steps,shield,rowing} of frames){
      const q=cal.sample(m,area(v.x,v.z),drift(v.x,v.z));
      cues.push({at:s.at+i/fps,take:s.name==='homeward'&&i===0,r:{p:{place:'echo',x:v.x,y:v.y,z:v.z},mode,moving,steps,shield,rowing},q:{breeze:q.breeze,storm:q.storm,rain:q.rain,wet:q.wet,front:q.front},flash:pulse(q,t)})
   }
 }
 const {text:source}=buildSync({entryPoints:[local+'ears.js'],define:{__TIDEFALL_REACH__:'true',__TIDEFALL_WIND__:'true'},bundle:true,write:false,platform:'browser',format:'iife',globalName:'TidefallAudio',minify:true}).outputFiles[0];
 const b=await chromium.launch({channel:process.env.BROWSER||'chrome',headless:true,args:['--mute-audio']});
 const out=test?audioPath+'.preview':audioPath;
 try{
    const p=await b.newPage({offline:true});
    await p.addScriptTag({content:source});
    const levels=await p.evaluate(async({cues,rate,seconds})=>{
       const ac=new OfflineAudioContext(2,seconds*rate,rate);let now=0,gen=621;
       const virtual=new Proxy(ac,{get(t,k){
         if(k==='currentTime')return now;
         if(k==='resume')return ()=>Promise.resolve();
         const v=Reflect.get(t,k,t);return typeof v==='function'?v.bind(t):v
       }});
       window.AudioContext=function(){return virtual};
       Math.random=()=>{gen=Math.imul(gen,1664525)+1013904223|0;return (gen>>>0)/4294967296};
       const m=TidefallAudio.soundscape(()=>{});
       if(!m.toggle())throw Error('audio');
       for(const x of cues){now=x.at;if(x.take)m.hear('echo');m.mix(x.q,x.r,x.at,x.flash)}
       const buffer=await ac.startRendering(),L=buffer.getChannelData(0),R=buffer.getChannelData(1);
       let peak=0,sum=0;const block=[];
       for(let i=0;i<L.length;i++){
          peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));sum+=(L[i]*L[i]+R[i]*R[i])*.5;
          if(i%rate===rate-1){block.push(10*Math.log10(sum/rate));sum=0}
       }
       if(!(peak>.0001))throw Error('silent');
       const gain=Math.min(.84/peak,Math.pow(10,(-30-block.slice().sort((a,b)=>a-b)[Math.floor(block.length*.4)])/20));
       const interleave=new Int16Array(L.length*2);
       for(let i=0;i<L.length;i++){
           const fade=Math.max(0,Math.min(1,i/(rate*.55),(L.length-i)/(rate*1.42)));
           const k=32766*gain*fade*fade*(3-2*fade);
           interleave[i*2]=Math.round(L[i]*k);interleave[i*2+1]=Math.round(R[i]*k)
       }
       window.pcm=new Uint8Array(interleave.buffer);
       return {peak,gain,bytes:pcm.length,seconds,db:block.map(a=>+(a+20*Math.log10(gain)).toFixed(1))}
    },{cues,rate,seconds});
    const fd=fs.openSync(out,'w');
    try{
      for(let offset=0;offset<levels.bytes;offset+=1024*1024){
        const piece=await p.evaluate(i=>{
           let s='';for(let k=0;k<1048576;k+=16384)s+=String.fromCharCode(...pcm.subarray(i+k,i+k+16384));
           return btoa(s)
        },offset);
        fs.writeSync(fd,Buffer.from(piece,'base64'))
      }
    }finally{fs.closeSync(fd)}
    if(fs.statSync(out).size!==seconds*rate*4)throw Error('truncated audio');
    console.log('stereo',levels);fs.writeFileSync(out+'.json',JSON.stringify({hash:hashMix(),...levels},null,2))
 }finally{await b.close()}
}
function encode(opts){
 const proc=spawnSync(ff,['-nostdin','-hide_banner','-loglevel','error','-y',...opts],{cwd:root,windowsHide:true,stdio:['ignore','ignore','inherit']});
 if(proc.status!==0)throw Error('ffmpeg code '+proc.status)
}
function join(){
 if(!takes.every(fresh)||!matchMix())throw Error('Check source files first');
 const files=takes.map(s=>`file '${s.name}.mp4'`);
 const list=path.join(root,'sequence.txt'),meta=path.join(root,'chapters.txt');
 fs.writeFileSync(list,files.join('\n')+'\n');
 let entries=takes.map(s=>[s.at,s.label]);
 fs.writeFileSync(meta,';FFMETADATA1\ntitle=潮落城 · 两岸初灯\nartist=TIDEFALL\n'+entries.map(([t,name],i)=>`[CHAPTER]\nTIMEBASE=1/1000\nSTART=${Math.round(t*1000)}\nEND=${Math.round((entries[i+1]?.[0]||seconds)*1000)}\ntitle=${name}\n`).join(''));
 encode(['-f','concat','-safe','0','-i',path.basename(list),'-f','s16le','-ar',String(rate),'-ac','2','-i',audioPath,'-f','ffmetadata','-i',meta,'-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','208k','-movflags','+faststart',path.join(root,'tour.mp4')]);
 console.log('Tour',total,seconds,fs.statSync(path.join(root,'tour.mp4')).size);
}
if(mode==='soundcheck')await mix(true);
else if(mode==='mix'||mode==='join'){
 if(!takes.every(fresh))throw Error('Missing takes: '+takes.filter(s=>!fresh(s)).map(s=>s.name).join(', '));
 if(!matchMix()||mode==='mix')await mix();
 if(mode==='join')join()
}else if(mode==='light'){
 if(!fs.existsSync(path.join(root,'tour.mp4')))throw Error('Join the print first');
 encode(['-threads','4','-i','tour.mp4','-map','0:v:0','-map','0:a:0','-map_chapters','0','-map_metadata','0',
  '-vf','scale=1920:1200:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','19','-threads','6',
  '-preset','medium','-g','60','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart','light.mp4'])
}

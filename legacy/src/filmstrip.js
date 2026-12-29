import {gates,region} from './north-plan.js';
import {onRing} from './waterfront-plan.js';
import {atRainCourt} from './rain-plan.js';
import {inScales,pressDesk} from './weigh-plan.js';
import {addresses} from './addresses.js';
export function northernPhoto(p,level){
 if(p&&level==='arcWorks')return {title:'金塔双环机廊',en:'ARC WORKS'};
 if(!p||level!=='deck'&&level!=='crown'&&(level!=='ground'||p.z>=-516.35))return;
 if(level==='ground'&&Math.abs(p.x-pressDesk.x)<5.778&&Math.abs(p.z-pressDesk.z)<3.165)return {title:'潮落早报',en:'LOW TIDE'};
 if(level==='ground'&&inScales(p.x,p.z))return {title:'旧过磅厅',en:'WEIGH HOUSE'};
 if(level==='ground'&&atRainCourt(p.x,p.z))return {title:'金塔雨庭',en:'RAIN COURT'};
 let nearest=null,d=15.72;
 for(const gate of gates)if(gate.level===level&&gate.id!=='raincourt'&&gate.id!=='weigh'&&gate.id!=='press'){
    const r=Math.hypot(p.x-gate.x,p.z-gate.z);
    if(r<d){nearest=gate;d=r}
 }
 if(nearest)return {title:nearest.title,en:nearest.label};
 if(level==='crown')return {title:'金塔天台',en:'MERIDIAN 80'};
 if(level==='deck')return {title:'金塔观景环廊',en:'MERIDIAN 62'};
 if(onRing(p.x,p.z))return {title:'金塔环岛',en:'MERIDIAN ISLE'};
 const q=region(p.x,p.z);
 return {title:q.name,en:q.en}
}
const key='tidefall.frames.1',size=10;
const valid=url=>typeof url==='string'&&url.length<790000&&/^data:image\/(jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(url);
const simple=s=>typeof s==='string'&&s.length<42;
export function filmstrip($,open){
 let frames=[];
 try{
   const data=JSON.parse(localStorage.getItem(key)||'[]');
   if(Array.isArray(data))frames=data.filter(i=>i&&valid(i.src)&&simple(i.title)&&simple(i.en)&&Number.isSafeInteger(i.id)&&i.id>=10).slice(0,size);
 }catch{}
 let serial=Math.max(9,...frames.map(i=>i.id));
 const album=$('album'),note=$('mapHint');
 function store(canvas,p,legend,level,mark=0){
    // Compress a separate contact print. P always gives the full-size PNG.
    const plate=document.createElement('canvas'),s=Math.min(1,1120/Math.max(canvas.width,canvas.height));
    plate.width=Math.round(canvas.width*s);plate.height=Math.round(canvas.height*s);
    plate.getContext('2d').drawImage(canvas,0,0,plate.width,plate.height);
    const src=plate.toDataURL('image/webp',.88);
    if(!valid(src))return '胶片写入失败　·　P 可另存原尺寸';
    const q=addresses.filter(a=>a.level===level).map(a=>[Math.hypot(a.x-p.x,a.z-p.z),a]).sort((a,b)=>a[0]-b[0])[0];
    let en='TIDEFALL',title=legend;
    const north=northernPhoto(p,level);
    if(mark===4){title='南窗 · 父女合影';en='ARUN & LARK'}
    else if(level==='air'&&mark){title=mark===1?'去信 · 金塔':'回信 · 旧港';en=mark===1?'AIR MAIL  /  NORTH':'AIR MAIL  /  SOUTH'}
    else if(level==='air'){title='空港航线';en='KESTREL 09'}
    else if(level==='ferry'){title='早班船';en='STARLING 04'}
    else if(level==='train'){title='环线列车';en='TIDAL 03'}
    else if(p.noctua){title='夜枭 04 · 双环机廊';en='NOCTUA 04'}
    else if(p.drawer){title='17 室 · 床头柜';en='SOUTH QUAY'}
    else if(p.civic){title='两岸铸图 · 潮议厅';en='MERIDIAN 60'}
    else if(p.scope){title='金塔望远镜';en='MERIDIAN 62'}
    else if(north){title=north.title;en=north.en}
    else if(q&&q[0]<6.2){title=q[1].label;en=title}
    else if(p.z< -290)en='DOWNTOWN';
    else if(p.z< -70)en='ESTUARY';
    else if(p.y>24)en='ABOVE THE PORT';
    else en='EMBANKMENT';
    const match=frames.find(i=>i.src===src);
    if(match)return '这张已经在胶卷里了';
    frames.unshift({src,title,en,id:++serial,...(mark?{mark}:{})});frames.length=Math.min(size,frames.length);
    try{localStorage.setItem(key,JSON.stringify(frames))}
    catch{return '底片只留在这次游戏中　·　P 可另存到本机'}
    if(mark)return title+'　·　已留在胶卷　/　可去 PAPER MOON 盖戳';
    return '已留影　'+title+'　·　M 我的相册　/　随身胶卷'
 }
 function flip(text,fn){
   const b=document.createElement('button');b.id='switchRoll';b.className='mono';
   b.textContent=text;b.onclick=fn;album.append(b)
 }
 function index(back){
   flip('随身胶卷　 '+frames.length+' / '+size+'　 ↗',()=>show(back))
 }
 function show(back){
   $('count').textContent='已留影　'+frames.length+' / '+size;
   note.innerHTML='随身胶卷保留最近十张。离开地标后按 I 定格，按 R 留影。<br>在 PAPER MOON 可以把它们冲印成明信片。';
   const buttons=Array.from({length:size},(_,i)=>{
     const frame=frames[i];
     const b=document.createElement('button'),cap=document.createElement('span');
     const n=document.createElement('small');
     n.textContent=String(i+1).padStart(2,'0');cap.append(n);
     if(frame){
       const img=new Image();img.src=frame.src;img.alt=frame.title;b.append(img);
       cap.append(frame.title);
       b.onclick=()=>open(frame.src,frame.title+'　/　随身胶卷　·　点击返回');
     }else{
       b.className='spare';b.disabled=true;
       if(!i)cap.append('I 定格　R 留影')
     }
     b.append(cap);return b
   });
   album.replaceChildren(...buttons);
   flip('↙　 返回地标相册',back);
 }
 return {store,index,get frames(){return [...frames]}}
}

import daybook from '../assets/workshop/daybook.json';
import {riverStops} from './river-stops.js';
import {stylus} from './edition.js';
import {gates} from './north-plan.js';
import {addresses} from './addresses.js';
import {thumbnails} from './place-plates.js';

// Spawn on the matching walkable layer, including rooms over other streets.
// Angles use the same north convention as the in-game compass.
const views={
 brass:[.738,-.228,62],steps:[.0698,.036,63],forum:[.824,.042,67],glass:[-.067,.109,63],seat:[.782,-.246,61],
 model:[1.571,.132,68],plot:[-1.58,.142,74],hours:[0,-.084,65],dial:[-.765,.097,69],room:[1.431,-.081,68],voice:[-1.482,-.053,67],fare:[1.343,-.012,60],bowl:[2.318,-.094,64],
 deck:[-2.808,-.301,66],bridge:[.228,.025,63],pond:[.692,.023,68],
 north:[0,.15,66],rail:[0,0],halo:[1.05,.028,67],arcade:[.23,.076,62],garden:[Math.PI,-.14],
 lantern:[-Math.PI/2,.128,65],nocturne:[Math.PI/2,.147,65],taxi:[Math.PI,.2,65],
 sol:[-2.895,-.149,64],clock:[Math.PI,.021],loft:[1.58,-.19],grand:[.077,-.239],
 flicker:[.08,-.314],quay:[0,.15],train:[Math.PI,.04],moth:[2.51,.034],
 vinyl:[-Math.PI/2,-.127],iris:[Math.PI/2,.022],ferry:[-1.41,.012],paper:[Math.PI,-.225],
 coffee:[Math.PI,-.21],supper:[.23,-.038],gate:[Math.PI,.051],letter:[0,-.177],
 roof:[0,.097,62],flight:[Math.PI,.119]
};
export function transfers(model,stations,trip,go){
 const points=new Map();
 function custom(id,label,title,x,z,a,b,fov=61,level='ground',photo){
   points.set(id,{id,label,title,x,z,a,b,fov,level,photo:photo||id})
 }
 for(const q of addresses){
    const [a=0,b=.016,fov=59]=views[q.id]||[q.a,q.b,q.fov];
    custom(q.id,q.label,q.title,q.x,q.z,a,b,fov,q.level,q.id)
 }
 for(const [id,i] of [['port',0],['square',9],['orrery',1],['terrace',2],['radio',5],['nadir',8]]){
   const p=stations[i];custom(id,p.en,p.title,p.x,p.z,p.a,i===9?.238:p.b,i===0?57:p.fov||60,p.level)
 }
 const river=riverStops(model);
 for(const q of river)points.set(q.id,q);
 custom('willow','INES','金柳树下',-161.912,-505.621,1.884,-.491,55);
 custom('eclipse','UMBRA','日蚀仪',-142.414,-495.3,0,.24,66);
 custom('record',stylus.label,'金塔唱片角',-183.41,-543.86,0,-.41,62,'deck','record');
 const sections=[
   ['金塔与蓝塔','MERIDIAN',['steps','bridge','forum','brass','glass','deck','record','seat','room','hours','voice','dial','bowl','model','plot']],
   ['主城','DOWNTOWN',['square','north','pond','eclipse','willow','arcade','rail','halo','flicker','taxi','garden','loft','grand','clock','nocturne','lantern','sol']],
   ['旧港与南环','SOUTHSIDE',['port',...river.map(q=>q.id),'terrace','orrery','roof','ferry','fare','quay','letter','coffee','paper','train','vinyl','iris','radio','moth','nadir','gate','supper','flight','lunartaxi','orrerytaxi']],
   ['环岛与湖区','NORTH',gates.map(s=>s.id)]
 ];
 const el=document.getElementById('stops');
 let chosen=-1;
 function list(id=chosen<0?0:chosen){
   chosen=id;
   const [cn,en,group]=sections[id];
   for(const b of document.querySelectorAll('#stopTabs button'))b.setAttribute('aria-pressed',Number(b.dataset.section)===id);
   const fragment=document.createDocumentFragment();
   for(const name of group){
     const q=points.get(name),b=document.createElement('button');
     b.type='button';b.dataset.go=name;
     const at=q.level==='arcWorks'?'04F':q.level==='dryRoof'||q.level==='seedRoof'?'RF':q.level==='crown'?'80F':q.level==='deck'?'62F':q.level==='forum'?'60F':q.level==='bridge'?'08F':'';
     if(at)b.dataset.floor=at;
     const src=daybook[q.photo]||thumbnails[q.photo];
     const pic=src?new Image():document.createElement('i');
     if(src){pic.src=src;pic.alt=''}else pic.textContent=({riverwalk:'↗',aurora:'A',table:'☾',steps:'02',forum:'60',brass:'⌖',glass:'◒',seat:'12',room:'17',voice:'◉',hours:'7B',dial:'FM',bowl:'08',fare:'04',square:'00',eclipse:'◐',willow:'06',port:'01',nadir:'09',orrery:'02',terrace:'03',radio:'06'})[name]||'◇';
     const title=document.createElement('span'),sub=document.createElement('small');
     title.textContent=q.title;sub.textContent=q.label;title.append(sub);b.append(pic,title);
     b.onclick=()=>go(name);fragment.append(b)
   }
   el.replaceChildren(fragment);el.setAttribute('aria-label',cn+' / '+en);el.scrollTop=0
 }
 sections.forEach(([cn,en],i)=>{
   const b=document.createElement('button');b.type='button';b.dataset.section=i;
   b.textContent=cn;b.onclick=()=>list(i);document.getElementById('stopTabs').append(b)
 });
 function resolve(q){
   const {x,z,a,b,fov}=q;
   for(let i=0;i<7;i++){
     const n=i===0?1:8*i;
     for(let j=0;j<n;j++){
       const X=x+.29*i*Math.cos(2*Math.PI*j/n),Z=z+.29*i*Math.sin(2*Math.PI*j/n);
       if(!trip.allowed(X,Z))continue;
       const y=trip.height(X,Z);
       if(!Number.isFinite(y)||model.people.actors.some(s=>!s.train&&Math.abs(s.y+1.77-y)<1.21&&(s.x-X)**2+(s.z-Z)**2<.54))continue;
       return {x:X,y,z:Z,a,b,fov,upright:true}
     }
   }
 }
 return {points,list,resolve}
}

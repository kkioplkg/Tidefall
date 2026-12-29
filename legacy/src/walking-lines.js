// A public walk is a list of real doorways. Photos, positions, collisions
// and individual directions all come from the same place guide as M and Q.
// Nothing in a walk can change a timetable, speak to an NPC, or vote.
import {walks} from './walk-book.js';
export {walks};
const pad=n=>String(n).padStart(2,'0');
export function surveyWalk(row,reverse,routing,catalog){
 const entries=row.stops.slice();
 if(reverse)entries.reverse();
 const points=entries.map(({at,look},i)=>{
    const p=catalog.get(at);
    if(!p||p.level!=='ground'||p.z> -500||!p.travel)throw Error('Unknown northern stop in '+row.id+': '+at);
    const soundHint=i===0&&row.id==='dry'?'V 切换声音　·　':'';
    return {...p,hue:row.hue,walkNo:i+1,look:soundHint+look}
 });
 const line=[points[0]],floor=routing.floor('ground',points[0]);
 let length=0;
 for(let i=1;i<points.length;i++){
   const q=points[i],leg=floor.solve(points[i-1],q);
   if(!leg.length)throw Error('No footpath to '+q.id+' in '+row.id);
   for(const next of leg){
     const last=line.at(-1);
     length+=Math.hypot(next.x-last.x,next.z-last.z);
     line.push(next)
   }
 }
 const path=line.map(q=>[q.x,q.z]),X=path.map(p=>p[0]),Z=path.map(p=>p[1]);
 const bounds=[Math.min(...X)-62,Math.min(...Z)-32,Math.max(...X)+62,Math.max(...Z)+32];
 return {id:row.id,title:row.title,en:row.en,hue:row.hue,points,path,bounds,length,reverse}
}
function button(label,fn,css=''){
 const e=document.createElement('button');
 e.type='button';e.textContent=label;e.onclick=fn;e.className=css;return e
}
export function walkPicker(root,route,change,edit){
 root.textContent='';root.style.setProperty('--route',route.hue);
 const keys=document.createElement('nav');
 keys.className='walkMenu';keys.setAttribute('aria-label','选择散步路线');
 for(const [i,q]of walks.entries()){
    const b=button(q.title,()=>change(q.id,false));
    b.dataset.walk=q.id;b.style.setProperty('--hue',q.hue);
    b.setAttribute('aria-pressed',String(q.id===route.id));
    const n=document.createElement('i');n.textContent=pad(i+1);b.prepend(n);keys.append(b)
 }
 root.append(keys);
 if(edit){
    const pen=button('＋  路线工坊',edit);pen.id='walkEdit';
    if(walks.length>5){
       keys.classList.add('more');root.append(pen);
       const selected=keys.querySelector('[aria-pressed=true]');
       if(selected){
          const box=keys.getBoundingClientRect(),row=selected.getBoundingClientRect();
          keys.scrollTop+=row.top-box.top-(box.height-row.height)/2
       }
    }else keys.append(pen)
 }
 const label=document.createElement('div');label.className='walkMeta';
 label.textContent=route.en+'　/　'+route.points.length+' 站　·　约 '+Math.round(route.length)+' m';
 const back=button(route.reverse?'切回正向　⇄':'反向走　⇄',()=>change(route.id,!route.reverse));
 back.id='walkReverse';label.append(back);root.append(label)
}
export function walkActions(target,route,now,open,choose){
 const active=now?.walk?.id===route.id&&now.walk.reverse===route.reverse;
 if(active){
   const cont=button('继续走　↗',()=>open('resume'),'chartHot');
   cont.id='walkContinue';
   const end=button('结束散步',()=>open('end'));
   end.id='walkEnd';target.append(cont,end);
 }else{
   const start=button('传送到起点　↗',()=>open('start',route),'chartHot');
   start.id='walkStart';target.append(start);
   const here=button('从这里步行',()=>open('here',route));
   here.id='walkHere';target.append(here)
 }
 const details=button('详情',choose,'chartMore');
 target.append(details)
}

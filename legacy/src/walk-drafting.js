// The print plate and the route editor share all geometric data. Zoom and pan
// stay local to the work table. The game is paused behind its map.
import {seaChart,reliefReady} from './sea-chart.js';
import {printStops} from './walk-book.js';
const {min,max,round,hypot}=Math;
const clamp=(n,a,b)=>min(b,max(a,n));
const areas={all:[-407,-931,111,-506],west:[-405,-921,-201,-654],east:[-141,-910,108,-650],
             lake:[-278,-893,-75,-614],ring:[-300,-678,-94,-501]};
export function draftingTable(el,env,choose){
 const ctx=el.getContext('2d');
 const wall=el.parentElement;
 const points=[...printStops.keys()].map(id=>env.catalog.get(id)).filter(Boolean);
 const ids=points.map(r=>r.id);
 let selected='',hover='',hue='',sheet=null,detail='all',drag=null,ticket=0,dead=false;
 let cx=0,cz=0,zoom=1,survey=null;
 function redraw(){
    if(dead||!selected||el.clientWidth<20||el.clientHeight<20)return;
    const w=el.clientWidth,h=el.clientHeight;
    const a=min(2,window.devicePixelRatio||1);
    if(el.width!==round(w*a)||el.height!==round(h*a)){el.width=round(w*a);el.height=round(h*a)}
    ctx.setTransform(el.width/w,0,0,el.height/h,0,0);
    const visit=new Map(sheet.points.map(q=>[q.id,q]));
    const record={...env,nav:null,transport:false,level:'ground',player:env.player,
       points:points.map(q=>visit.get(q.id)||q),focus:selected,main:ids,hover,zoom,cx,cz,
       page:'workshop',stroll:{...sheet,hue,en:'STUDIO'}};
    survey=seaChart(ctx,w,h,record);
    el._survey={...survey,cx,cz};
    if(!detail)for(const b of wall.parentElement.querySelectorAll('[data-frame][aria-pressed=true]'))b.setAttribute('aria-pressed','false');
    wall.querySelector('[data-mag=plus]').disabled=zoom>9.975;
    wall.querySelector('[data-mag=minus]').disabled=zoom<.347
 }
 function plan(){if(!dead&&!ticket)ticket=requestAnimationFrame(()=>{ticket=0;redraw()})}
 function limit(){
    cx=clamp(cx,-399,102);cz=clamp(cz,-923,-516);zoom=clamp(zoom,.341,10)
 }
 function fit(id){
    detail=id;
    for(const b of wall.parentElement.querySelectorAll('[data-frame]'))b.setAttribute('aria-pressed',String(b.dataset.frame===id));
    const [x,z,u,v]=id==='line'&&sheet?.points.length>1?sheet.bounds:areas[id]||areas.all;
    cx=(x+u)/2;cz=(z+v)/2;
    zoom=min((el.clientWidth-33)/(u-x),(el.clientHeight-51)/(v-z));
    limit();redraw()
 }
 function mag(n,x=0,z=0){
    const ratio=1/zoom;zoom*=n;limit();
    cx+=x*(ratio-1/zoom);cz+=z*(ratio-1/zoom);
    detail='';limit();plan()
 }
 function hit(x,y){
    const hits=survey?.hits.filter(({r,id})=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]&&ids.includes(id))||[];
    const distance=({r})=>hypot(x-.5*(r[0]+r[2]),y-.5*(r[1]+r[3]));
    const pin=hits.filter(h=>h.pin).sort((a,b)=>distance(a)-distance(b))[0];
    return (pin&&distance(pin)<9.2?pin:hits.find(h=>!h.pin)||pin)?.id
 }
 function pos(e){
    const r=el.getBoundingClientRect();
    return [e.clientX-r.left,e.clientY-r.top]
 }
 const get=k=>wall.querySelector('[data-mag='+k+']');
 get('plus').onclick=()=>mag(1.38);get('minus').onclick=()=>mag(1/1.38);
 get('frame').onclick=()=>fit(sheet?.points.length>1?'line':'all');
 for(const b of wall.parentElement.querySelectorAll('[data-frame]'))b.onclick=()=>fit(b.dataset.frame);
 el.onwheel=e=>{
    if(e.ctrlKey||e.altKey)return;
    e.preventDefault();
    const [x,y]=pos(e);
    mag(Math.exp(-clamp(e.deltaY,-185,185)*.00265),x-el.clientWidth/2,y-el.clientHeight/2)
 };
 el.onpointerdown=e=>{
    if(e.button!==0||drag)return;
    const [x,y]=pos(e);
    drag={id:e.pointerId,x,y,cx,cz,k:zoom,active:false};el.setPointerCapture(e.pointerId)
 };
 el.onpointermove=e=>{
    const [x,y]=pos(e);
    if(drag&&drag.id===e.pointerId){
       if(drag.active||hypot(x-drag.x,y-drag.y)>4.5){
          drag.active=true;detail='';hover='';el.style.cursor='grabbing';
          cx=drag.cx+(drag.x-x)/drag.k;cz=drag.cz+(drag.y-y)/drag.k;limit();plan()
       }
       return
    }
    const id=hit(x,y)||'';
    if(hover!==id){hover=id;plan()}
    el.style.cursor=id?'pointer':'grab'
 };
 el.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const active=drag.active;drag=null;el.style.cursor='grab';
    if(!active){const q=hit(...pos(e));if(q)choose(q,false)}
 };
 el.onpointercancel=()=>{drag=null;el.style.cursor='grab'};
 el.onmouseleave=()=>{if(hover){hover='';plan()}};
 el.onkeydown=e=>{
    if(e.key==='+'||e.key==='=')mag(1.38);
    else if(e.key==='-')mag(1/1.38);
    else if(e.key==='Home')fit('all');
    else if(e.key.startsWith('Arrow')){
       detail='';cx+=((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*54/zoom;
       cz+=((e.key==='ArrowDown')-(e.key==='ArrowUp'))*54/zoom;limit();plan()
    }else return;
    e.preventDefault()
 };
 const watcher=new ResizeObserver(()=>{if(detail)fit(detail);else plan()});
 watcher.observe(el);
 Promise.resolve(reliefReady).then(plan);
 return {
   fit,
   update(id,walk,colour,center=false){
      selected=id;sheet=walk;hue=colour;
      const pt=env.catalog.get(id);
      if(center&&pt&&(Math.abs(pt.x-cx)*zoom>el.clientWidth*.5-50||Math.abs(pt.z-cz)*zoom>el.clientHeight*.5-44)){
         cx=pt.x;cz=pt.z;detail=''
      }
      plan()
   },
   destroy(){dead=true;watcher.disconnect();if(ticket)cancelAnimationFrame(ticket)}
 }
}

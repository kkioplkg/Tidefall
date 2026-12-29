import daybook from '../assets/workshop/daybook.json';
import {riverStops} from './river-stops.js';
import {northPlan} from './auric-map.js';
import {terminalPlan} from './nadir-map.js';
import {addresses} from './addresses.js';
import {thumbnails} from './place-plates.js';
import {seaChart,reliefReady} from './sea-chart.js';
import {floorChart,forumBounds,forumFit,forumStops,forumKey,forumTarget,forumLift} from './floor-chart.js';
import {walkStudio} from './walk-studio.js';
import {walks,surveyWalk,walkPicker,walkActions} from './walking-lines.js';
import {districts} from './north-plan.js';
import {gatePad,padKeys} from './docks.js';
import {translated} from './line-twelve.js';
const {min,max,floor,abs,hypot,round}=Math;
const clamp=(x,a,b)=>min(b,max(a,x)),tau=Math.PI*2;
const $=k=>document.getElementById(k);
const data=addresses.map(a=>({...a,hue:districts.find(d=>d.id===a.ward)?.color||(a.z< -280?'#f8be7f':'#8fc4e5')}));
const split=x=>x?x.split(' '):[];
const plot=(id,title,sub,bounds,main,more='')=>({id,title,sub,bounds,main:split(main),list:split(main+' '+more).filter(Boolean)});
const pages=[
 plot('city','全城','TIDEFALL',[-402,-932,151,165],'lakeside glasshouse rivet lookout seam steps p0 p8 table','midriver riverwalk sail keel orchard parallax sundrop hoist ribs haven gardenarc rain liftgate gauge weigh raincourt press crown astrolabe zenview lockcurve returns quays bloom north bowl pond rail taxi deck p9 p1 p2 p3 p4 p5 p6 p7'),
 plot('river','过河','OLD QUAY   /   AURORA',[-82,-308,178,29],'p0 riverwalk midriver postbench aurora table','guestbook'),
 plot('island','金塔环岛','MERIDIAN ISLE',[-291,-690,-48,-390],'liftgate gauge weigh raincourt lockcurve narrows hearth returns steps bowl north','arcworks press lakeside pond deck lookout crown astrolabe bridge forum seat brass glass room hours dial voice arcade rail taxi clock halo garden'),
 plot('forum','潮议厅','MERIDIAN   /   ASSEMBLY   60',[],forumStops),
 plot('lake','湖与两岸','STARMERE',[-403,-991,104,-562],'lakeside sail keel orchard vine ember boathouse petalwalk gardenarc harp rain seam rivet glasshouse haven','parallax sundrop hoist ribs bellows tern reedjetty returns quays bloom crocus liftgate hearth lockcurve cascade crownway rivettaxi seamtaxi bloomtaxi'),
 plot('walks','漫步','WALKS',[],''),
 plot('banks','邻里','BANK HOUSES',[-297,-927,-49,-684],'echo folds gear wash drying kitchen skylight planter sown match','haven gardenarc harp rain seam vine ember'),
 plot('tower','观景廊','MERIDIAN  /  62',[-281,-643,-99,-487],'lookout sunarc quayarc rustarc ascend crown zenview deck','astrolabe model plot arcworks liftgate'),
 plot('story','04:53','NIGHT SHIFT',[-365,-894,68,-431],'lookout rivet glasshouse seam returns bowl','press liftgate hours room voice'),
 plot('flight','航线','KESTREL  /  09',[-381,-913,142,169],'taxi lunartaxi flight orrerytaxi rivettaxi bloomtaxi seamtaxi'),
 plot('port','旧港','SOUTH QUAY',[-153,-85,155,161],'p0 p1 p2 p3 p4 p5 p6 p7 p8','quay ferry fare letter coffee paper moth vinyl iris roof train supper gate flight'),
 plot('ward','金塔街巷','DOWNTOWN',[],''),
 plot('terminal','候机厅','NADIR',[],'')
];
const storyNames={lookout:'01   北窗',rivet:'02A   打卡机',glasshouse:'02B   灯箱',seam:'03   试排',returns:'04   回执',bowl:'05   热餐窗'};
const addressKey={p0:'port',p1:'orrery',p2:'terrace',p3:'moth',p4:'vinyl',p5:'radio',p6:'roof',p7:'train',p8:'nadir',p9:'square'};
const help={
 river:'金线从旧港通到旅店。放大旅店，看通往邮车站和茶座的小路。',
 forum:'东南换乘梯　E 上 62 层，G 下 08 层。',city:'沿长廊去右岸，搭浮空车去金塔，过北桥进公园。',island:'环岛可步行一周。西桥通铆湾，北桥通星见湖。',lake:'地标图案标出建筑。选中望点传送到街边，沿虚线方向看地标。',
 walks:'点编号看沿途风景。传送到起点或从脚下出发，沿箭头自由走，N 结束。',
 banks:'七间铺子，两座屋顶。洗衣间和插枝房门外，E 沿楼梯上楼。',tower:'62 层外廊可步行一整圈。G 俯瞰全城。乘梯上 80 层，出门朝北是望湖长桥。',story:'两张班单的顺序由你决定。U 打开采声包。',flight:'按 E 登机。飞行中 5 环游金塔，空格就近降落。',port:'在数字地标附近按 R 收录风景，在相册中查看。',
 ward:'点击街巷编号或地名看详情。穿过北街钟下通道可到金塔环岛。',terminal:'东北侧玻璃电梯通往起降坪。上楼后到跨线连桥看起飞。'
};
const controls='<div id="chartZoom"><button id="chartUp" title="放大地图" aria-label="放大地图">＋</button><button id="chartDown" title="缩小地图" aria-label="缩小地图">−</button><button id="chartHome" title="显示整个区域" aria-label="显示整个区域">⤢</button><button id="chartLocate" title="回到角色所在位置">定位</button></div>';
function button(t,f,cls=''){
 const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;if(cls)b.className=cls;return b
}
function child(root,tag,t,cls){
 const e=document.createElement(tag);if(t!=null)e.textContent=t;if(cls)e.className=cls;root.append(e);return e
}
function mapLocal(el,{model,player,nav,level,select,menu,close},downtown){
 const c=el.getContext('2d'),hits=[],step=nav?.step,info=model.scene.userData;
 el.width=downtown?888:1180;el.height=830;
 el.setAttribute('aria-label',downtown?'金塔主城区步行图':'南环候机厅楼层图');
 const path=(a,color,size=2,fill=null)=>{
   c.beginPath();for(let [x,y] of a)c.lineTo(x,y);
   if(fill){c.closePath();c.fillStyle=fill;c.fill()}
   if(size){c.strokeStyle=color;c.lineWidth=size;c.stroke()}
 };
 const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()};
 function type(s,x,y,color,size=20,center=false,font='Bahnschrift'){
   c.fillStyle=color;c.font=size+'px '+font+', Microsoft YaHei';c.textAlign=center?'center':'left';c.fillText(s,x,y)
 }
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 c.lineJoin='round';c.lineCap='round';
 (downtown?northPlan:terminalPlan)({c,player,step,nav,level,data:info,model,box,type,dot,path,hits,close,select,menu});
 function hit(e){
   const b=el.getBoundingClientRect(),k=min(el.clientWidth/el.width,el.clientHeight/el.height);
   const x=el.width*.5+(e.clientX-b.left-b.width*.5)/k,y=415+(e.clientY-b.top-b.height*.5)/k;
   return hits.find(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h)
 }
 el.onmousemove=e=>el.style.cursor=hit(e)?'pointer':'auto';
 el.onclick=e=>hit(e)?.do()
}

export function chart(el,model,stations,player,marks,jump,nav,level,select,travel,route,tab='',routing,stroll){
 const area=el.parentElement,menu=$('wardLinks'),panel=$('chartDocket'),tabs=$('chartTabs');
 const instant=model.scene.userData.atlasCity.shift.read(),self=model.shuttle.active;
 const boat=model.scene.userData.atlasCity.lake.launch;
 const afloat=boat.active,heading=boat.pose();
 const inPort=level==='gallery'||level==='terminal';
 const ward=level==='ground'&&player.y<19&&player.z<=-395&&player.z>=-515.99&&player.x>=-223&&player.x<=-51;
 let walkId=nav?.walk?.id||walks[0].id,reverse=nav?.walk?.reverse||false;
 const chooseStart=()=>{
    if(self)return 'flight';
    if(afloat)return 'lake';
    if(inPort)return 'terminal';
    if(level==='ground'&&(model.scene.userData.aurora?.place(player)||model.scene.userData.landingWalk.allowed(player.x,player.z)||river.some(q=>Math.hypot(q.x-player.x,q.z-player.z)<3.3)))return 'river';
    if(nav?.walk&&level==='ground'&&player.z< -500)return 'walks';
    if(level==='forum')return 'forum';
    if(ward&&nav?.step?.path?.some(q=>q.z < -515.9))return 'island';
    if(ward)return 'ward';
    if(level==='arcWorks')return 'island';
    if(level==='deck'||level==='crown')return 'tower';
    if(level==='dryRoof'||level==='seedRoof')return 'banks';
    if(data.some(a=>(a.bank||a.id==='match')&&hypot(a.x-player.x,a.z-player.z)<9.37))return 'banks';
    if(player.x>45&&player.z> -625&&player.z< -567)return 'lake';
    if(instant.tracking&&!instant.signed&&player.z< -584)return 'story';
    return player.z> -121?'port':player.z> -391?'city':player.z< -636?'lake':'island'
 };
 const river=riverStops(model);
 const catalog=new Map([...data,...river].map(a=>[a.id,a]));
 stations.forEach((p,i)=>{
    const id='p'+i;
    catalog.set(id,{...p,level:p.level||'ground',label:p.en,id,photo:addressKey[id],pin:i,story:p.note,hue:marks.has(i)?'#83ebd4':'#ffc287'})
 });
 // The east and west floating piers are separate from the two shoreline
 // observation points. Give each berth its own pin at the actual dock.
 const all=pages.filter(s=>(s.id!=='walks'||routing&&stroll)&&(s.id!=='terminal'||inPort)&&(s.id!=='forum'||level==='forum'));
 const indoor=()=>page?.id==='forum';
 const title=q=>indoor()&&q.id==='forum'?forumLift:q.title;
 let savedFloor=null;
 const zoomRange=()=>indoor()?[base*.78,base*5.4]:[min(.271,base*.8),11];
 let page=null,state=null,bounds=[],last='',frame=0,W=0,H=0,view=null,base=0,drag=null;
 
 const remove=()=>{
   el.onpointerdown=el.onpointerup=el.onpointermove=el.onpointercancel=null;
   el.onkeydown=el.onwheel=el.onmousemove=el.onclick=el.onmouseleave=null;
   el.style.cursor='';drag=null;if(frame)cancelAnimationFrame(frame);frame=0
 };
 el._clean?.();
 function revealFloorPoint(){
    if(!indoor()&&page?.id!=='walks')return;
    const list=$('chartPoints'),b=list.querySelector('[aria-pressed=true]');
    if(!b||!list.clientHeight)return;
    const l=list.getBoundingClientRect(),r=b.getBoundingClientRect();
    list.scrollTop+=min(0,r.top-l.top)+max(0,r.bottom-l.bottom)
 }
 const watcher=new ResizeObserver(()=>{
    if(page&&!area.hidden&&area.classList.contains('regional')){draw();revealFloorPoint()}
 });
 el._clean=()=>{watcher.disconnect();remove()};
 const hint=()=>help[page.id]+(page.id==='ward'||page.id==='terminal'?'':'　拖动平移，滚轮缩放。');
 function draw(reset=false){
    if(!state||!area.classList.contains('regional')||area.hidden)return;
    const w=el.clientWidth,h=el.clientHeight;
    if(w<6||h<6)return;
    const density=min(2.7,max(1.6,window.devicePixelRatio||1));
    const c=el.getContext('2d');
    const [x,z,r,t]=bounds,newScale=indoor()?forumFit(w,h,bounds):min((w-50)/(r-x),(h-46)/(t-z));
    if(reset||!base){
       state.cx=(x+r)/2;state.cz=(z+t)/2;state.zoom=newScale
    }else if(w!==W||h!==H)state.zoom*=newScale/base;
    W=w;H=h;base=newScale;
    const X=round(w*density),Y=round(h*density);
    if(el.width!==X||el.height!==Y){el.width=X;el.height=Y}
    c.setTransform(X/w,0,0,Y/h,0,0);
    view=(indoor()?floorChart:seaChart)(c,w,h,state);
    const [lo,hi]=zoomRange();
    $('chartUp').disabled=state.zoom>=hi-.01;
    $('chartDown').disabled=state.zoom<=lo+.001;
    el.dataset.sheet=page.id;el.dataset.stops=view.labels.map(q=>q.id).join(' ');
    el.dataset.when=String(instant.time);
    el._survey={...view,cx:state.cx,cz:state.cz,itinerary:state.stroll?.path}
 }
 function repaint(){
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})
 }
 const contain=()=>{
    const k=state.zoom;
    if(indoor()){
       state.cx=clamp(state.cx,bounds[0],bounds[2]);state.cz=clamp(state.cz,bounds[1],bounds[3]);return
    }
    state.cx=clamp(state.cx,-404-W*.12/k,155+W*.12/k);
    state.cz=clamp(state.cz,(page?.id==='lake'?-991:-929)-H*.12/k,159+H*.12/k)
 };
 function locate(){
    state.cx=player.x;state.cz=player.z;state.zoom=max(indoor()?base*1.72:1.18,state.zoom);contain();draw()
 }
 function reset(){draw(true)}
 function zoom(f,x=W*.5,y=H*.5){
   const k=state.zoom,K=clamp(k*f,...zoomRange());
   state.cx+=(x-W*.5)*(1/k-1/K);state.cz+=(y-H*.5)*(1/k-1/K);state.zoom=K;
   contain();draw()
 }
 const pos=e=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 const hit=([x,y])=>{
    if(!view)return;
    const hits=view.hits.filter(({r})=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]);
    if((page?.id!=='lake'&&page?.id!=='walks'&&page?.id!=='river')||hits.length<2)return hits[0]?.id;
    // A launch and its shore stop are just 5 m apart. When their click
    // areas meet, use the closest centre instead of the drawing order.
    const d=({r})=>hypot(x-(r[0]+r[2])/2,y-(r[1]+r[3])/2);
    const nearest=hits.filter(h=>h.pin).sort((a,b)=>d(a)-d(b))[0];
    if(nearest&&d(nearest)<8.5)return nearest.id;
    return (hits.find(h=>!h.pin)||nearest)?.id
 };
 function point(id,centre=false){
    if(id==='locate'){locate();return}
    const walk=state.stroll;
    const item=walk?state.points.find(p=>p.id===id):catalog.get(id);
    if(!item)return;
    state.focus=id;
    const doc=$('chartChoice');doc.replaceChildren();doc.style.setProperty('--hue',item.hue);
    const photo=child(doc,'div',null,'chartPhoto'),src=daybook[id]||thumbnails[item.photo||id]||(indoor()&&id==='brass'?thumbnails.forum:null);
    if(src)child(photo,'img').src=src;
    const caption=child(photo,'div',null,'chartName');
    child(caption,'small',walk?String(item.walkNo).padStart(2,'0')+'   /   '+item.label:page.id==='flight'&&item.airNo?'K  /  '+item.airNo+'　　'+item.label:item.label);
    child(caption,'h2',title(item));
    child(doc,'p',walk?item.look:page.id==='river'&&id==='p0'?'站在铁栏前，按 K 看第二个尖顶下的窗。想亲自过去，沿铁栏往右走，找到通向北埠的木栈道。':item.story||item.note);
    const choices=child(doc,'div',null,'chartActions');
    if(walk){
       walkActions(choices,walk,nav,stroll,()=>select(id));
    }else{
    const pin=item.pin!=null,airKey=item.airNo;
    if(self&&airKey){
       choices.append(button('自动领航　'+airKey,()=>{travel('pilot-'+airKey)},'chartHot'))
    }
    const slip=id==='tern'?1:id==='reedjetty'?2:0;
    if(afloat&&slip){
       const moored=heading.phase==='tied'&&heading.dock===slip-1;
       const b=button(moored?'在这里上岸':'领航到'+(slip===1?'南':'北')+'栈桥',()=>travel(moored?'boat-exit':'boat-'+slip),'chartHot');
       b.id='sailHere';choices.append(b)
    }
    const direct=button(pin?'前往地标　↗':'直接传送　↗',()=>pin?jump(item.pin):travel(id),self&&airKey||afloat&&slip?'':'chartHot');
    direct.id='chartGo';choices.append(direct);
    if(item.river||id==='p0'&&page.id!=='river'){
       if(page.id!=='river')choices.append(button('过河路线',()=>{pageAt('river');point(id)}));
       else if(item.z< -220){
          const zoomed=state.zoom>base*1.41;
          const detail=button(zoomed?'查看全程':'放大旅店',()=>{
             if(state.zoom>base*1.41)reset();
             else{
                state.cx=108;state.cz=-260;
                state.zoom=clamp(min((W-113)/64,(H-47)/63),base*1.542,11);
                contain();draw()
             }
             point(id)
          });detail.id='hotelPlan';choices.append(detail)
       }
    }else if(!pin){
       if(!self&&!afloat)choices.append(button(nav?.id===id?'取消指路':'步行指路',()=>route(id),'chartWalk'));
       choices.append(button('详情',()=>select(id),'chartMore'))
    }else if(catalog.has(item.photo))choices.append(button('地点手册',()=>select(item.photo)));
    }
    for(const b of $('chartPoints').children)b.setAttribute('aria-pressed',String(b.dataset.point===id));
    revealFloorPoint();
    if(centre&&W){
       const x=(item.x-state.cx)*state.zoom,y=(item.z-state.cz)*state.zoom;
       const underKeys=indoor()&&x>W*.5-175&&y<63-H*.5;
       if(abs(x)>W*.5-65||abs(y)>H*.5-37||underKeys){state.cx=item.x;state.cz=item.z;contain()}
    }
    draw()
 }
 function enable(){
   $('chartLocate').onclick=locate;$('chartUp').onclick=()=>zoom(1.38);$('chartDown').onclick=()=>zoom(1/1.38);$('chartHome').onclick=reset;
   el.onwheel=e=>{if(e.ctrlKey||e.altKey)return;e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-180,180)*.00264),...pos(e))};
   el.onpointerdown=e=>{
      if(e.button!==0)return;
      const [x,y]=pos(e);
      drag={x,y,px:state.cx,pz:state.cz,k:state.zoom,active:false,id:e.pointerId};el.setPointerCapture(e.pointerId)
   };
   el.onpointermove=e=>{
      const [x,y]=pos(e);
      if(drag&&drag.id===e.pointerId){
         if(drag.active||hypot(x-drag.x,y-drag.y)>4.5){
            drag.active=true;el.style.cursor='grabbing';state.hover='';
            state.cx=drag.px+(drag.x-x)/drag.k;state.cz=drag.pz+(drag.y-y)/drag.k;contain();repaint()
         }
         return
      }
      const id=hit([x,y])||'';
      el.style.cursor=id?'pointer':'grab';
      if(id!==state.hover){state.hover=id;repaint()}
   };
   el.onpointerup=e=>{
      if(drag&&drag.id===e.pointerId){
         const acted=drag.active;drag=null;el.style.cursor='grab';
         if(!acted){const id=hit(pos(e));if(id)point(id)}
      }
   };
   el.onpointercancel=()=>{drag=null;el.style.cursor='grab'};
   el.onmouseleave=()=>{if(!drag&&state?.hover){state.hover='';repaint()}};
   el.onkeydown=e=>{
     if(e.key==='+'||e.key==='=')zoom(1.36);
     else if(e.key==='-')zoom(1/1.36);
     else if(e.key==='Home')reset();
     else if(e.key==='l'||e.key==='L')locate();
     else if(e.key.startsWith('Arrow')){
       const x=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0,y=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;
       state.cx+=45*x/state.zoom;state.cz+=45*y/state.zoom;contain();repaint()
     }else return;
     e.preventDefault();e.stopPropagation()
   }
 }
 function pageAt(key){
    const p=all.find(q=>q.id===key)||all[0];
    if(indoor()&&base&&state)savedFloor={cx:state.cx,cz:state.cz,ratio:state.zoom/base,focus:state.focus};
    page=p;remove();W=H=base=0;state=null;view=null;el._survey=null;el.dataset.sheet=p.id;el.dataset.stops='';
    const local=p.id==='ward',terminal=p.id==='terminal',regional=!local&&!terminal;
    for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.chart===p.id));
    area.classList.toggle('ward',local);area.classList.toggle('regional',regional);
    area.classList.toggle('terminal',terminal);panel.hidden=!regional;
    menu.hidden=!local;menu.replaceChildren();$('chartZoom').hidden=!regional;
    $('chartZoom').style.flexDirection=indoor()?'row':'';
    el.tabIndex=regional?0:-1;
    $('mapHint').textContent=area.dataset.tip=hint();
    if(!regional){
       watcher.disconnect();
       const q=local&&!ward?{...player,x:9999,z:9999}:player;
       return mapLocal(el,{model,player:q,nav:local&&!ward?null:nav,level,select,menu,close:()=>pageAt('city')},local)
    }
    const walk=p.id==='walks'?surveyWalk(walks.find(r=>r.id===walkId)||walks[0],reverse,routing,catalog):null;
    panel.classList.toggle('onWalk',!!walk);
    bounds=walk?walk.bounds:indoor()?forumBounds(model.scene.userData.observatory.halls.forum):p.bounds;
    const order=walk?walk.points:p.list.map(id=>catalog.get(id)).filter(Boolean);
    const goal=heading.to>=0?heading.to:1-heading.from;
    const enrolled=walk&&nav?.walk?.id===walk.id&&nav.walk.reverse===walk.reverse;
    const active=walk?(enrolled?order[nav.walk.index]:order[0]):indoor()&&catalog.get(savedFloor?.focus||forumTarget(nav))||
       afloat&&order.find(q=>q.id===(goal?'reedjetty':'tern'))||
       order.find(q=>q.id===nav?.id)||
       order.find(q=>instant.tracking&&instant.next.includes(q.id))||
       (level==='forum'&&order.filter(q=>q.level===level)
          .sort((a,b)=>hypot(a.x-player.x,a.z-player.z)-hypot(b.x-player.x,b.z-player.z))[0])||
       order.find(q=>q.level===level&&hypot(q.x-player.x,q.z-player.z)<9.386)||
       order[0];
    state={model,stations,player,marks,level,nav,page:p.id,main:walk?order.map(q=>q.id):p.main,stroll:walk,points:order,focus:active.id,transport:self,hover:''};
    el.setAttribute('aria-label',p.title+'地图。拖动平移，滚轮缩放。也可以用地点列表选择。');
    $('chartKicker').textContent=p.sub;
    if(walk){
       const switchWalk=(id,back=false)=>{walkId=id;reverse=back;pageAt('walks')};
       walkPicker($('chartKicker'),walk,switchWalk,()=>walkStudio(
          {model,stations,player,marks,level,catalog,routing,nav},walk.id,switchWalk))
    }
    const dock=$('chartPoints');dock.replaceChildren();dock.scrollTop=0;
    for(const q of order){
       const key=gatePad(q.id),badge=q.pin!=null?String((q.pin+1)%10):q.level==='deck'?'62':q.level==='crown'?'80':q.level==='bridge'?'08':q.level==='forum'?'60':q.ward==='rivet'?'W':q.ward==='bloom'?'E':q.ward==='shift'?'N':q.z< -392?'M':'S';
       const b=button('',()=>point(q.id,true));b.dataset.point=q.id;
       if(p.id==='flight'){
          const i=key;
          if(i!=null)q.airNo=padKeys[i]
       }
       const text=p.id==='story'&&storyNames[q.id];
       child(b,'i',p.id==='river'?String(order.indexOf(q)+1).padStart(2,'0'):walk?String(q.walkNo).padStart(2,'0'):indoor()?forumKey(q.id):p.id==='flight'?q.airNo:text?text.slice(0,2):(q.level==='arcWorks'?'04':q.level==='dryRoof'||q.level==='seedRoof'?'RF':q.bank||badge));
       child(b,'span',title(q));
       b.style.setProperty('--hue',q.hue);b.title=q.label;
       if(instant.tracking&&instant.next.includes(q.id))b.classList.add('objective');
       dock.append(b)
    }
    const r=$('chartEvent');
    const run=instant.event,arrival=instant.arrivals===2?'两批均已签收':instant.arrivals?'首批已到':instant.first?translated[instant.first]+'先发':'北缝与金塔';
    const toward=run.speed<.04?(run.north?'北缝停靠':'南站停靠'):(run.north?'驶往金塔':'驶往北缝');
    r.textContent=nav?.step?'步行　'+round(nav.step.d)+' m　·　'+(catalog.get(nav.id)?.title||nav.step.goal):'12　'+toward+'　·　'+arrival;
    r.onclick=()=>{if(nav){select(nav.id);return}pageAt('story');point(run.north?'seam':'returns',true)};
    if(walk){
       r.textContent=enrolled?'正在前往　'+(nav.walk.index+1)+' / '+order.length+'　'+active.title:'从'+order[0].title+'走到'+order.at(-1).title;
       r.onclick=()=>{reset();point(active.id)}
    }else if(!nav&&(key==='port'||key==='river')){
       r.textContent=key==='port'?'沿右岸长廊去旅店':'回到旧港地图';r.onclick=()=>pageAt(key==='port'?'river':'port')
    }else if(indoor()&&!nav){
       r.textContent='金塔环岛　查看各层入口';r.onclick=()=>pageAt('island')
    }else if(indoor()&&nav){
       const next=forumTarget(nav)!==nav.id?'经换乘梯　':'';
       r.textContent=(nav.step?'步行　'+round(nav.step.d)+' m　·　':'指路中　')+next+(catalog.has(nav.id)?title(catalog.get(nav.id)):'东南换乘梯')
    }
    point(active.id);
    watcher.observe(el);enable();draw(true);
    if(indoor()&&savedFloor&&base){
       state.cx=savedFloor.cx;state.cz=savedFloor.cz;state.zoom=base*savedFloor.ratio;draw()
    }
    const token=el._clean;reliefReady.then(()=>{if(token===el._clean)repaint()})
 }
 if(!$('chartZoom'))area.insertAdjacentHTML('beforeend',controls);
 tabs.replaceChildren(...all.map(({id,title})=>{
    const b=button(title,()=>pageAt(id));b.dataset.chart=id;return b
 }));
 pageAt(tab||chooseStart());
 return {page:pageAt,draw:()=>{draw();$('mapHint').textContent=hint()},destroy:()=>el._clean?.()}
}

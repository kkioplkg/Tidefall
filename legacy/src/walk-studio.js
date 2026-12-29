// The walk table works in the single-file build, including offline. Saved
// walks belong to the player. Only an explicit JSON download leaves the page.
import {draftingTable} from './walk-drafting.js';
import {surveyWalk} from './walking-lines.js';
import {thumbnails} from './place-plates.js';
import {printStops,walks,freshId,isLocal,keepWalk,forgetWalk} from './walk-book.js';
import {maxWalk,maxFile,readWalk,decodeDraft} from './walk-schema.js';

const colours=[['#92e7df','青碧'],['#ffd793','灯芯'],['#b4d9ff','霁蓝'],['#eabfff','月藤'],['#ffa6a0','铜叶']];
const panels=[['all','全图'],['ring','环岛'],['west','西堤'],['lake','星见湖'],['east','晴棚']];
const template=`
  <header class="wsHead">
    <div class="wsBrand"><small>TIDEFALL　 /　FIELD NOTES</small><h2 id="wsTitle">路线工坊</h2></div>
    <select id="wsSource" aria-label="新建路线、复制范例或编辑自己的路线"></select>
    <button id="wsImport">导入 JSON</button>
    <input hidden id="wsFile" type="file" accept=".json,application/json">
    <button id="wsClose" autofocus>返回地图　×</button>
  </header>
  <div class="wsBody">
    <section class="wsLeft" aria-label="地图选点">
      <nav id="wsTabs" aria-label="取景区域"></nav>
      <div class="wsMap">
        <canvas id="wsCanvas" tabindex="0" aria-label="拖动地图，滚轮缩放，点击地名或用下方列表选地点"></canvas>
        <div class="wsZoom">
          <button data-mag="plus" aria-label="放大">＋</button>
          <button data-mag="minus" aria-label="缩小">−</button>
          <button data-mag="frame" aria-label="查看整条路线" title="查看整条路线">⌖</button>
        </div>
      </div>
      <div class="wsStop">
        <img id="wsPicture" alt=""><div><select id="wsPlace" aria-label="选取地点"></select>
        <p id="wsFact"></p></div>
        <button id="wsAdd">＋ 加入路线</button>
      </div>
    </section>
    <section class="wsRight" aria-label="编辑路线">
      <div class="wsInfo">
        <label>路线名<input maxlength="14" id="wsName" autocomplete="off"></label>
        <label>英文简称<input maxlength="18" id="wsLabel" title="显示在地图角落" autocomplete="off"></label>
      </div>
      <div class="wsLegend"><div id="wsHue" role="group" aria-label="路标颜色"></div><b id="wsMetres"></b></div>
      <div class="wsShelf">
        <ol id="wsList" aria-label="已选各站"></ol>
        <div id="wsStart"><b>第一站，去哪里？</b><p>点图上的地名，选「加入路线」。<br>再添一站，就能在地图上试走。</p></div>
      </div>
      <label id="wsEdit">沿途提示<span id="wsCurrent"></span>
        <textarea id="wsLook" rows="3" maxlength="84" spellcheck="false"></textarea>
      </label>
      <div class="wsNotice"><span id="wsStatus" role="status"></span><button hidden id="wsDelete">移除路线</button></div>
      <div class="wsActions"><button id="wsExport">导出 JSON</button><button id="wsSave">保存到漫步　↗</button></div>
    </section>
  </div>`;

let paused=null;
const addButton=(where,text,fn,label=text)=>{
  const btn=document.createElement('button');
  btn.type='button';btn.textContent=text;btn.onclick=fn;
  if(label!==text){btn.title=label;btn.setAttribute('aria-label',label)}
  where.append(btn);return btn
};
const filled=n=>String(n).padStart(2,'0');
const copyRow=row=>({...row,stops:row.stops.map(s=>({...s}))});
const empty=()=>({id:freshId(),title:'我的漫步',en:'FIELD NOTES',hue:colours[0][0],stops:[]});
const first=q=>(q.story||q.title).split(/(?<=[。！？])/)[0].slice(0,84);

export function walkStudio(env,start,switchWalk){
  if(document.getElementById('walkStudio'))return;
  const d=document.createElement('dialog');
  d.id='walkStudio';d.setAttribute('aria-labelledby','wsTitle');
  d.innerHTML=template;
  document.body.append(d);
  const el=id=>d.querySelector('#ws'+id);
  const {routing,catalog,nav}=env;
  const origin=el('Source'),place=el('Place'),pick=el('Add'),list=el('List'),field=el('Look');
  const name=el('Name'),label=el('Label'),save=el('Save'),remove=el('Delete');
  const memories=new Map();
  let route,edition='',at='',key='',sheet,armed=false,job=0,table,shortLived='';
  const locked=id=>nav?.walk?.id===id;
  const where=()=>route.stops.findIndex(p=>p.at===at);
  function sources(){
     origin.replaceChildren(new Option('＋　新建路线',''));
     for(const own of [true,false]){
        const group=document.createElement('optgroup');
        group.label=own?'我的漫步':'复制一条范例';
        for(const q of walks)if(isLocal(q.id)===own){
           const fork=!own||locked(q.id);
           group.append(new Option((fork?'复制　':'编辑　')+q.title,q.id))
        }
        if(group.children.length)origin.append(group)
     }
     for(const [id,r]of memories)if(id.startsWith(':'))origin.append(new Option('草稿　'+r.route.title,id));
     origin.value=key
  }
  function info(message,isError=false){
     el('Status').textContent=message;
     el('Status').classList.toggle('error',isError)
  }
  function clear(){
     armed=false;remove.textContent='移除路线';
     if(route.stops.length>=2)info(edition?'保存会更新本机的这条漫步。':'保存到本机，或导出一份给朋友。');
     else info('可选 2 至 '+maxWalk+' 站，每站只停一次。')
  }
  function focus(id,center=true){
     at=id;place.value=id;
     const q=catalog.get(at),i=where();
     const src=thumbnails[q.photo||at];
     el('Picture').hidden=!src;
     if(src){el('Picture').src=src;el('Picture').alt=q.title}
     el('Fact').textContent=first(q);
     pick.textContent=i<0?'＋ 加入路线':'移除第 '+(i+1)+' 站';
     pick.classList.toggle('included',i>=0);
     pick.disabled=i<0&&route.stops.length>=maxWalk;
     field.value=i<0?'':route.stops[i].look;
     field.placeholder=i<0?'加入后可以改写这一站的提示。':'写一件想让人看见的小事。';
     field.disabled=i<0;el('Current').textContent=i<0?'':'　/　'+filled(i+1)+'　'+q.title;
     for(const row of list.children)row.classList.toggle('current',row.dataset.place===id);
     const row=list.children[i];
     if(row){
        const bin=list.parentElement;
        const y=row.getBoundingClientRect().top-bin.getBoundingClientRect().top;
        if(y<0||y>bin.clientHeight-row.offsetHeight)bin.scrollTop+=y-(bin.clientHeight-row.offsetHeight)/2
     }
     table.update(at,sheet,route.hue,center);
     clear()
  }
  function measure(raw){
     return raw.stops.length?surveyWalk(raw,false,routing,catalog):{path:[],points:[],length:0}
  }
  function order(stops,id){
     const next={...route,stops};
     try{sheet=measure(next)}catch{info('两站之间没有通路，请换个地点。',true);return}
     route=next;stamp(id)
  }
  function drop(i){
     const a=route.stops.slice(),q=a.splice(i,1)[0];
     order(a,q.at)
  }
  function swap(i,j){
     const a=route.stops.slice();
     [a[i],a[j]]=[a[j],a[i]];order(a,a[j].at)
  }
  function paint(){
     d.style.setProperty('--line',route.hue);
     if(sheet)for(const pt of sheet.points)pt.hue=route.hue;
     const box=el('Hue');box.replaceChildren();
     const pool=colours.slice();
     if(!pool.some(([color])=>color===route.hue))pool.push([route.hue,'原色']);
     for(const [color,desc]of pool){
        const b=addButton(box,'',()=>{route.hue=color;paint();table.update(at,sheet,color);clear()},desc);
        b.style.setProperty('--spot',color);b.setAttribute('aria-pressed',String(color===route.hue))
     }
  }
  function stamp(id,center=true){
     list.replaceChildren();
     const size=route.stops.length;
     el('Start').hidden=size>0;
     el('Metres').textContent=size+' 站　/　'+(size<2?'—':'约 '+Math.round(sheet.length)+' m');
     save.disabled=el('Export').disabled=size<2;
     for(const [i,stop]of route.stops.entries()){
        const li=document.createElement('li'),q=catalog.get(stop.at);
        li.dataset.place=q.id;
        const b=addButton(li,q.title,()=>focus(q.id));
        const n=document.createElement('span');n.textContent=filled(i+1);b.prepend(n);
        addButton(li,'↑',()=>swap(i,i-1),'上移'+q.title).disabled=i===0;
        addButton(li,'↓',()=>swap(i,i+1),'下移'+q.title).disabled=i===size-1;
        addButton(li,'×',()=>drop(i),'移除'+q.title);
        list.append(li)
     }
     focus(id,center)
  }
  function remember(){
     if(route)memories.set(key,{route,edition,at})
  }
  function load(id){
     const stored=memories.get(id);
     const original=walks.find(q=>q.id===id);
     const valid=original&&isLocal(id)&&!locked(id);
     const data=stored?.route||(original?copyRow(original):empty());
     edition=stored?stored.edition:valid?id:'';
     if(edition&&locked(edition))edition='';
     if(!edition&&original&&data.id===id)data.id=freshId();
     key=id;route=data;sheet=measure(data);
     sources();name.value=data.title;label.value=data.en;
     remove.hidden=!edition;save.textContent=edition?'更新漫步　↗':'保存到漫步　↗';
     paint();stamp(stored?.at||data.stops[0]?.at||'vine',false);
     table.fit(data.stops.length>1?'line':'all');
     if(original&&!valid)info(locked(id)?'正在走的路线会另存一份。':'可自由改写，原路线会保留。')
  }
  function finish(id,keep=false){
     if(!d.isConnected)return;
     if(keep){
        remember();paused={memories,key,start}
     }else paused=null;
     job++;table.destroy();d.close();d.remove();
     if(id)switchWalk(id);
     document.getElementById('walkEdit')?.focus({preventScroll:true})
  }
  function perform(fn){
     try{const q=readWalk(route,printStops);measure(q);fn(q)}
     catch(e){info(e.message,true)}
  }

  for(const [id,text]of panels)addButton(el('Tabs'),text).dataset.frame=id;
  for(const q of printStops.values())place.append(new Option(q.title,q.id));
  table=draftingTable(el('Canvas'),env,focus);

  d.onkeydown=d.onkeyup=e=>e.stopPropagation();
  d.oncancel=e=>{e.preventDefault();finish('',true)};
  el('Close').onclick=()=>finish('',true);
  name.oninput=()=>{route.title=name.value;clear()};
  label.oninput=()=>{route.en=label.value;clear()};
  place.onchange=()=>focus(place.value);
  origin.onchange=()=>{job++;remember();load(origin.value)};
  field.oninput=()=>{if(where()>=0)route.stops[where()].look=field.value;clear()};
  pick.onclick=()=>{
     const i=where();
     if(i>=0)drop(i);
     else if(route.stops.length<maxWalk)order([...route.stops,{at,look:first(catalog.get(at))}],at)
  };
  el('Export').onclick=()=>perform(q=>{
     const a=document.createElement('a');
     const url=URL.createObjectURL(new Blob([JSON.stringify(q,null,2)+'\n'],{type:'application/json'}));
     a.href=url;a.download='Tidefall-'+q.id+'.json';a.click();
     setTimeout(()=>URL.revokeObjectURL(url),10000);
     info('可把导出的文件发给朋友，在这里导入试玩。')
  });
  el('Import').onclick=()=>el('File').click();
  el('File').onchange=async e=>{
     const f=e.target.files?.[0];if(!f)return;e.target.value='';
     const token=++job;
     try{
        if(f.size>maxFile)throw Error('仅支持 32 KB 以内的路线文件');
        const raw=await f.text();
        if(token!==job)return;
        const q=decodeDraft(raw,printStops);measure(q);
        if(walks.some(r=>r.id===q.id))q.id=freshId();
        remember();const id=':'+token;
        memories.set(id,{route:q,edition:'',at:q.stops[0].at});
        load(id);info('已读入一份副本。确认路线后可保存到本机。')
     }catch(e){if(token===job)info(e.message,true)}
  };
  save.onclick=()=>perform(q=>{
     const result=keepWalk(q,!!edition);
     if(result.durable||shortLived===result.id){finish(result.id);return}
     shortLived=result.id;
     route.id=result.id;edition=route.id;key=route.id;sources();remove.hidden=false;
     save.textContent='查看漫步　↗';
     info('浏览器未允许存储，刷新前请导出。',true)
  });
  remove.onclick=()=>{
     if(!edition)return;
     if(!armed){armed=true;remove.textContent='确认移除';info('只移除本机的这条漫步。');return}
     if(!forgetWalk(edition))info('仅本次页面生效。',true);
     finish(walks[0].id)
  };
  d.showModal();
  if(paused&&start===paused.start){
     for(const [k,v]of paused.memories)memories.set(k,v);
     job=memories.size;load(paused.key)
  }else load(isLocal(start)?start:'')
}

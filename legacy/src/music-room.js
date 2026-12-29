import * as T from 'three';
import {recital,parts} from './moth-score.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const black=m=>[1,3,6,8,10].includes(m%12);
const beds=[
 {x:-133.236,y:13.59,z:-403.121,a:Math.PI/2,gap:.02685,name:'RIVER LOFT',seated:{x:-132.23,z:-403.121,a:Math.PI/2}},
 {x:-130.744,y:13.59,z:-436.821,a:0,gap:.02783,name:'LUMEN',seated:{x:-130.744,z:-435.42,a:0}},
 {x:-19.289,y:0,z:20.1675,a:-Math.PI/2,gap:.028,name:'MOTH'}
];
const labels='awsedftgyhujkolp;'.toUpperCase().split('');
const keyNames=labels.map(v=>v===';'?'Semicolon':'Key'+v);
// A short melody split between the two sides of the river.
const song=[[48,67],[],[55,64],[60],[62],[59],[55,67],[],[45,69],[52],[57,72],[],[60,71],[57,67],[52],[],
 [41,65],[],[48,69],[53],[60,72],[],[53,74],[57],[43,71],[],[50,67],[55,64],[60,62],[59],[55,67],[],
 [48,72],[55],[60,76],[],[64,79],[60],[55,74],[],[45,69],[52],[57,72],[60],[64,76],[60,71],[57],[],
 [41,69],[],[48,65],[53],[57,62],[],[60,64],[53],[43,67],[50],[55,62],[59],[48,55,60,64],[],[],[]];
const letters=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const name=m=>letters[m%12]+(Math.floor(m/12)-1);

export function keyboard(scene){
 const mat=new T.MeshBasicMaterial({color:0xffffff}),geo=new RoundedBoxGeometry(1,1,1,1,.077);
 const groups=beds.map((b,index)=>{
   const stage=index===2,count=stage?84:88,low=stage?24:21;
   const keys=new T.InstancedMesh(geo,mat,count);
   keys.name=b.name+' · hammers';keys.frustumCulled=false;keys.userData.animated=true;
   scene.add(keys);
   const dims=[],v=new T.Vector3(),scale=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),m=new T.Matrix4(),tint=new T.Color();
   keys.position.set(b.x,b.y,b.z);keys.rotation.y=b.a;
   for(let midi=low,white=0;midi<low+count;midi++){
     const ebony=black(midi),x=(white-(stage?24:25.5)-(ebony?.5:0))*b.gap;
     dims.push([x,(stage?1.215:index?.861:.846)+(ebony?.027:0),(stage?0:index?.754:.345)-(ebony?.051:0),ebony]);
     if(!ebony)white++;
   }
   const weight=new Float32Array(count).fill(-1),down=new Set();
   function draw(dt,p,t=0){
    keys.visible=Math.hypot(p.x-b.x,p.y-b.y,p.z-b.z)<36;
    if(!keys.visible&&(!down.size||stage))return;
    if(stage){
      down.clear();
      const step=(t*recital.bpm/60)%32;
      for(const part of parts)for(const ev of part){
        const d=(step-ev.beat+32)%32;
        if(d<Math.min(.43,ev.dur))for(const n of ev.notes)down.add(n);
      }
    }
    let changed=false;
    for(let j=0;j<count;j++){
     const to=down.has(j+low)?1:0;
     if(weight[j]===to)continue;
     changed=true;
     let w=stage||weight[j]<0?to:weight[j]+Math.min(1,(to?27:21)*dt)*(to-weight[j]);
     if(Math.abs(w-to)<.02)w=to;
     weight[j]=w;
     const [x,y,z,ebony]=dims[j];
     m.compose(v.set(x,y-w*.009,z),q.setFromEuler(e.set(.069*w,0,0)),scale.set(ebony?.015:b.gap-.0019,.038,ebony?.132:.234));
     keys.setMatrixAt(j,m);
     tint.set(ebony?0x25212b:0xe3cba7).multiplyScalar(ebony?.58:.61);
     if(stage){tint.r+=w*.26;tint.g+=w*.068;tint.b+=w*.125}
     else {tint.g+=w*.54;tint.b+=w*.38}
     keys.setColorAt(j,tint);
    }
    if(changed){keys.instanceMatrix.needsUpdate=true;keys.instanceColor.needsUpdate=true}
   }
   draw(1,keys.position);
   return {keys,draw,down}
 });
 let last=0;
 return {groups,tick(t,camera){
   const dt=Math.abs(t-last);last=t;
   for(let g of groups)g.draw(dt,camera.position,t);
 }};
}

// Keyboard and pointer input share a note gate. Sound, key travel and the
// visual key legend all start and stop on the same event.
export function musicRoom(model,audio,hide){
 const sheet=document.getElementById('musicRoom'),guide=document.getElementById('keyGuide');
 const title=document.getElementById('roomName'),songLabel=document.getElementById('demoTitle'),symbol=document.getElementById('rootNote');
 const held=new Map(),sustain=new Set(),auto=new Map();
 let room=-1,root=60,cycle=null,pedal=false,begin=0,camera=null,prev=null;
 const buttons=[];
 for(let i=0,n=0;i<labels.length;i++){
   const b=document.createElement('button'),upper=black(i);
   b.textContent=labels[i];b.className=upper?'sharp':'natural';
   b.style.left=((n-(upper?.313:0))*10)+'%';if(!upper)n++;
   guide.appendChild(b);buttons.push(b);
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press('touch'+e.pointerId,root+i)};
   b.onlostpointercapture=e=>release('touch'+e.pointerId);
 }
 function refresh(){
   if(room<0)return;
   const marks=model.music.groups[room].down;
   symbol.textContent=name(root)+' – '+name(root+labels.length-1);
   songLabel.textContent=cycle!==null?'停止示范':'听《回潮》';
   document.getElementById('damper').classList.toggle('held',pedal);
   for(let i=0;i<labels.length;i++){
    buttons[i].classList.toggle('held',marks.has(root+i));
    buttons[i].title=name(root+i);
   }
 }
 function press(id,midi,amp=1){
   if(room<0||held.has(id))return;
   const off=audio.strike(midi,amp,room===1);held.set(id,{midi,off});
   model.music.groups[room].down.add(midi);refresh();
 }
 function release(id){
   const rec=held.get(id);if(!rec)return;
   held.delete(id);
   if(pedal)sustain.add(rec.off);else rec.off();
   if(![...held.values()].some(a=>a.midi===rec.midi))model.music.groups[room]?.down.delete(rec.midi);
   refresh()
 }
 function stopPedal(){pedal=false;for(let off of sustain)off();sustain.clear();refresh()}
 function stopDemo(){cycle=null;for(let id of auto.keys())release(id);auto.clear();refresh()}
 function demo(){
   if(cycle!==null){stopDemo();return}
   cycle={next:0,count:0};refresh()
 }
 function releaseAll(){
   stopPedal();stopDemo();
   for(let id of [...held.keys()])release(id);
 }
 function change(amount){
   releaseAll();root=Math.max(36,Math.min(84,root+amount));refresh()
 }
 function enter(index,p,t){
   if(room>=0)return;
   room=index;root=60;begin=t;prev={...p};
   const b=beds[room];
   camera={...b.seated,y:b.y+1.318,b:-.453,fov:59,upright:false};
   if(!audio.on)audio.toggle();
   title.textContent=b.name+'   /   '+(room?'三角钢琴':'立式钢琴');
   sheet.hidden=false;hide(true);refresh()
 }
 function leave(){
   if(room<0)return;
   releaseAll();room=-1;sheet.hidden=true;hide(false);
 }
 function view(t){
   if(room<0)return;
   let h=Math.min(1,Math.max(0,(t-begin)/.69));h=h*h*(3-2*h);
   if(h===1)return camera;
   const p=prev,q=camera,w=1-h;
   return {x:w*p.x+h*q.x,y:w*p.y+h*q.y,z:w*p.z+h*q.z,b:w*p.b+h*q.b,
     a:p.a+h*Math.atan2(Math.sin(q.a-p.a),Math.cos(q.a-p.a)),fov:w*(p.fov||57)+h*q.fov}
 }
 function key(code,isDown){
   if(!isDown){
     if(code==='Space')stopPedal();else release(code);return
   }
   const i=keyNames.indexOf(code);
   if(i>=0)press(code,root+i);
   if(code==='Space'){pedal=true;refresh()}
   if(code==='Enter')demo();
   if(code==='KeyZ'||code==='KeyX')change(code==='KeyZ'?-12:12);
   if(code==='Escape')leave();
 }
 function tick(t){
   for(const [id,end] of auto)if(t>=end){release(id);auto.delete(id)}
   if(cycle&&cycle.next<=t){
     if(cycle.count>=song.length){cycle=null;refresh();return}
     const step=cycle.count++;
     for(const m of song[step]){
       const id='demo'+step+'-'+m;
       press(id,m,m<60?.64:.91);
       auto.set(id,t+(m<60?1.27:step===60?1.67:.542));
     }
     cycle.next=t+.281+(step%2?-.011:.011);
   }
 }
 document.getElementById('leaveRoom').onclick=leave;
 document.getElementById('demo').onclick=demo;
 document.getElementById('lower').onclick=()=>change(-12);
 document.getElementById('higher').onclick=()=>change(12);
 const damper=document.getElementById('damper');
 damper.onpointerdown=e=>{e.preventDefault();damper.setPointerCapture(e.pointerId);pedal=true;refresh()};
 damper.onlostpointercapture=stopPedal;
 return {enter,leave,tick,view,key,releaseAll,get active(){return room>=0},state:()=>({room,root,pedal,demo:cycle?.count??-1,notes:[...held.values()].map(v=>v.midi)})};
}

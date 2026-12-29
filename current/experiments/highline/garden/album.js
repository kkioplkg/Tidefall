import * as T from 'three';
import {B,globeTable,display} from './book-plan.js';
import {ground} from './plan.js';
import {frame} from '../detail.js';
import {applyFold,parts,buildTime,paperMaterial} from './paper.js';
const {PI,sin,cos,min,max,hypot,abs,atan2}=Math;
const smooth=t=>(t=min(1,max(0,t)),t*t*(3.-2.*t));
export const tableFrame=frame(...B.at(...globeTable.slice(0,2)),B.a+globeTable[4]);
export const plinth=ground+.024+.753+.005+.059;
export const letters=[
 '扉页　·　小满，外婆当年带来两把椅子。一把给自己，一把给第一个来敲门的人。',
 '铅笔字　·　我的第一本借书证，地址栏写的是“桥下第二个花箱”。那时这里还没起街名。',
 '夹在第七页的票根　·　转去外环的船还要三年才回来。窗台的柠檬交给你，果子随便摘。',
 '蓝墨水　·　我的助手列了十七条去港口的近路。我带它走了最远的那条，正好穿过整座花市。',
 '末页　·　屋顶留给了冬园。他们说，让海那边来的人一进港，就看见一树开着花的梨。'
];
const dangle=(a,b)=>atan2(sin(b-a),cos(b-a));
export function sight(t){
   const q=smooth((t-.21)/3.081),v=smooth((t-3.42)/6.069);
   const angle=-.61+.868*smooth((t-.711)/11.926)+.062*sin((t-2.3)*.441);
   const r=1.045+.46*v;
   const [x,y,z]=tableFrame.p(sin(angle)*r,plinth+.803-.086*q-.076*v,cos(angle)*r);
   const [u,h,b]=tableFrame.p(-.029,plinth+.09+.169*q+.074*v,0);
   const a=atan2(x-u,z-b);
   return {x,y,z,a,b:atan2(h-y,hypot(x-u,z-b)),fov:53.2-1.39*q,upright:false}
}
export function theatre(add,context,parent){
 if(!parent)return;
 const group=new T.Group(),objects={};
 group.name='Sonnet · A tower in a book';
 parent.add(group);
 group.position.set(tableFrame.x,plinth,tableFrame.z);
 group.rotation.y=tableFrame.a;
 const material=paperMaterial();
 for(let {name,g} of parts()){
    const o=add(g,{role:'paper theatre',kinetic:true,parent:group,material});
    if(o){
       o.userData.meridianShadow=false;o.userData.animated=true;
       objects[name]=o
    }
 }
 let entered=null,focus=null,turn=0,progress=.0,elapsed=0,id=0;
 function position(t){
    if(!entered)return 0;
    const u=t-entered.t;
    const k=entered.forward?1:-4.63;
    return max(0,min(buildTime,entered.at+max(0,u)*k))
 }
 function opened(){return !!entered?.forward}
 function state(){
   return {progress,elapsed,open:opened(),focus:!!focus,letter:id}
 }
 function release(){focus=null}
 function show(t,period=t){
    progress=max(0,min(buildTime,t));elapsed=period;
    return applyFold(objects,progress,period)
 }
 function reset(){entered=null;progress=elapsed=0;focus=null;turn=0;show(0)}
 function tick(t,camera){
    const {x,y,z}=camera.position;
    group.visible=abs(x-tableFrame.x)<16.8&&abs(z-tableFrame.z)<17.9&&y<10.691;
    if(!group.visible||!parent.visible)return;
    if(entered&&t<entered.t-.178){reset();return}
    const q=entered?Math.max(0,t-entered.t):0;
    const k=position(t);
    if(k===0&&!entered&&progress===0)return;
    const next=turn+q*(opened()?1:-1.072);
    show(k,next);
    if(entered&&!opened()&&k<=0)reset()
 }
 function prompt(p){
    if(p.y>7.181||p.y<5.705)return null;
    const {x,z}=p;
    if(hypot(x-tableFrame.x,z-tableFrame.z)<1.937)
       return ['paperStage',opened()?'合上立体书　·　移动可退出近看':'展开立体书　·　穿云的金塔'];
    const [u,v]=B.at(display[0],display[1]);
    if(abs(x-u)<2.21&&abs(z-v)<1.99)
       return ['readSonnet',id?'翻看下一页　·　旧书上的留言':'读一页　·　旧书上的留言'];
    return null
 }
 function use(p,t,op){
    if(op==='readSonnet'){
       const line=letters[id];
       id=(id+1)%letters.length;
       return {line,open:false,read:true}
    }
    const k=position(t),forward=!opened();
    entered={t,forward,at:k};turn=elapsed;
    if(forward){
       focus={t,a:p.a,b:p.b,x:p.x,z:p.z,fov:p.fov,was:null}
    }else release();
    return {line:forward?'只要把这本书立起来，你就能看见我住的地方。':'藏书票上写着　·　借到下一个晴天。',open:forward}
 }
 function view(p,camera,t,eligible){
    if(!focus)return camera;
    const a=t-focus.t;
    if(!eligible||abs(dangle(p.a,focus.a))>.037||abs(p.b-focus.b)>.037||abs(p.fov-focus.fov)>.61||
        hypot(p.x-focus.x,p.z-focus.z)>.049||p.y>6.562||a<-.021){
        release();return camera
    }
    const next=sight(a+entered.at);
    // Start at the pedestrian eye, including when approaching from behind.
    // A short ease-in preserves player control, without moving the body.
    let t0=smooth(a/.687);
    if(t0<1){
       focus.was??={x:p.x,y:p.y,z:p.z,a:p.a,b:p.b,fov:p.fov};
       const was=focus.was;
       next.a=was.a+dangle(was.a,next.a)*t0;
       for(let n of ['x','y','z','b','fov'])next[n]=was[n]+(next[n]-was[n])*t0
    }
    return {...next,listener:camera.listener||p}
 }
 reset();context.steps?.push(tick);
 return {group,objects,show,position,state,prompt,use,view,reset,release}
}

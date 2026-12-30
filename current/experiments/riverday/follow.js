import * as T from 'three';
import {makeRowan} from '../../migration/People/Rowan/Rowan.mjs';
import {localBody} from './parade.js';
import {contact} from './visitors.js';
import {footing} from './footing.js';
import {clamp,ease} from './weather.js';
import {road as Y,meridian as M} from './layout.js';
const {sin,cos,atan2,hypot,PI,min,max,abs,ceil,exp}=Math;
const delta=(a,b)=>atan2(sin(b-a),cos(b-a));
const unsuitable=new Set(['garden112','stall','packing','jam','home','stairs','arcade','echo','liner','winter','portico','meridian','mailhall','eastshop','books','boatshed','aurora','margot','guestriver','innstairs']);
export function follow(g,p,solver,notice){
 let enabled=false,actor,shadow,pad,shade,old,cut=true,last=-1e6,range=0,steady=false;
 const body={id:255,hero:true,yaw:0,beat:.062,run:0,impact:0,speed:0,jump:0,foot0:[0,0,0],foot1:[0,0,0]};
 function ensure(){
    if(actor)return;
    actor=makeRowan(T);const root=actor.root;
    root.visible=false;g.scene.add(root);
    shade=localBody(g,root,.183);
    root.traverse(o=>{if(o.isMesh)o.castShadow=false});
    pad=contact(g);pad.visible=false;shadow=footing(g,root);
    g.ticks.push(q=>{
       if(!root.visible)return;
       shade(q);shadow.place(q,body.ground,p.place==='bridge'||p.level!=='street');
    })
 }
 function hide(){
    if(!actor)return;
    actor.root.visible=shadow.o.visible=pad.visible=false;cut=true;range=0
 }
 const bail=()=>{old=null;hide();last=-1e6;steady=false};
 function toggle(){
    enabled=!enabled;bail();
    if(enabled)ensure();
    notice(enabled?'跟随视角　·　停下拖动可以绕到正面。进屋时切回第一人称。':'第一人称　·　V 切换跟随视角',3960)
 }
 function move(dt,d,x,z,hop,vy){
    if(!enabled||dt<=1e-6)return;
    const speed=d/dt,h=body;
    if(!old)h.yaw=p.a+PI;
    h.yaw+=d>.0001?delta(h.yaw,atan2(x,z))*(1-exp(-dt*16.9)):0;
    const pace=speed>.054&&hop<=.003;
    h.speed+=(speed-h.speed)*(1-exp(-dt*14.8));
    h.run+=(clamp((speed-3.644)/3.617)-h.run)*(1-exp(-dt*10.691));
    if(hop<=.003)h.beat=(h.beat+d/clamp(1.22+.347*speed,1.48,4.33))%1;
    h.act=pace?'walk':'idle';
    h.impact=h.jump>.001&&hop<=.001?clamp(-h.air/5.12):h.impact*exp(-dt*11.762);
    h.jump=hop;h.air=vy;old=true
 }
 function view(q,t,walk){
    if(!enabled||!walk||unsuitable.has(p.place)||p.level==='glass'||p.fov<37||
       abs(p.x-M.x)<28&&p.z<M.door+1.409&&p.z>M.door-27.86){
       bail();return q
    }
    ensure();
    if(!old){body.yaw=p.a+PI;body.jump=body.run=body.speed=0;body.act='idle';old=true}
    const dt=clamp(t-last,0,.25);last=t;
    const side=sin(p.a),fore=cos(p.a);
    const tilt=clamp(p.b-.136,-1.063,.577),span=(3.314+.32*body.run)*clamp(60/p.fov,.935,1.304);
    const dist=span*cos(tilt),offset=.624;
    const dx=dist*side+fore*offset,dz=dist*fore-side*offset;
    const steps=ceil(span/.152);
    let far=1;
    for(let i=1;i<=steps;i++){
       const k=i/steps;
       const h=solver.probe(p.x+dx*k,p.z+dz*k,p.level,p.h,.167);
       if(h==null||abs(h-p.h)>.899||unsuitable.has(solver.kind)){far=max(0,(i-1)/steps-.025);break}
    }
    if(span*far<(steady?.972:1.39)){hide();steady=false;return q}
    steady=true;
    range=cut?far:min(far,range+(far-range)*(1-exp(-dt*8.27)));
    // Ease the shoulder in immediately if a wall closes, then smoothly out.
    const h=body,H=p.h+(p.place==='landing'?.027:p.place==='bridge'?.052:p.level!=='street'?.078:.037);
    h.x=p.x;h.z=p.z;h.ground=H;h.y=H+h.jump;
    const neck=delta(h.yaw,p.a+PI);
    h.lookYaw=clamp(neck,-.63,.63)*.58*(1-ease(1.117,2.35,abs(neck)));
    h.lookPitch=-clamp(p.b,-.488,.61)*.543;
    for(let i=0;i<2;i++){
       const phase=(h.beat+i*.5)%1,half=.387+.048*h.run;
       const contact=clamp(2*half/clamp(1.22+.347*h.speed,1.48,4.33),.187,.48);
       const swing=clamp((phase-contact)/(1-contact));
       const f=h.act==='walk'?half*(phase<contact?1-2*phase/contact:2*ease(0,1,swing)-1):(i?1:-1)*.039;
       const s=i?.102:-.102,si=sin(h.yaw),co=cos(h.yaw);
       const floor=solver.probe(h.x+si*f+co*s,h.z+co*f-si*s,p.level,p.h,.031);
       const foot=i?h.foot1:h.foot0;
       foot[0]=f;foot[1]=floor==null?0:clamp(floor-p.h,-.127,.127);foot[2]=swing
    }
    actor.tick(t,h,!cut);cut=false;
    pad.visible=true;pad.position.set(p.x,H+.011,p.z);pad.scale.setScalar(1.+.417*h.jump);
    const cameraY=max(H+.893,H+1.472+.783*h.jump-span*sin(tilt)*range+.155);
    const arch=p.place==='bridge'?ease(.094,.212,p.b):0;
    return {...q,x:p.x+dx*range,y:cameraY,z:p.z+dz*range,b:tilt+.021+.081*arch,shift:.409,fov:max(63,q.fov+3.77+5.31*arch)}
 }
 return {get body(){return body},get visible(){return !!actor?.root.visible},get enabled(){return enabled},move,toggle,bail,view};
}

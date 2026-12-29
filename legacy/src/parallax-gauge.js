// The control changes focal length and orientation only. Walk off the pin,
// and the far ring slides behind the mask by ordinary perspective.
import {station as s,still,angle,bearing,glass} from './parallax-plan.js';
const {cos,sin,atan2,abs,hypot,round,min,max}=Math;
const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)};
export function vernier(){
 let aim=null,changedAt=null,active=false,cleared=false,initial=65,beat=-1,hit=false,phase=0,zero=0,held=0,release=0;
 const near=p=>hypot(p.x-s.x,p.z-s.z)<1.917&&abs(p.y-s.eye)<.251;
 function prompt(t,p){
    if(!active)return '举起校准尺　·　朝东望合环庭';
    if(p&&abs((p.x-s.x)*sin(bearing)+(p.z-s.z)*cos(bearing))>1.16)
       return '收尺　·　往靴印中央靠一步';
    return hit?'收尺　·　两道环已经对正':'收尺　·　左右挪一步试试'
 }
 function focus(p,t){
    if(active){
       exit(p);
       return {say:cleared?'望潮棚对面，早船表的指针拨向了青色。棚下还有人在等船。':'顺着地上的铜线找到靴印，站到正中再试试。'}
    }
    active=true;initial=p.fov;beat=t;hit=false;
    const dx=p.x-still.x,dz=p.z-still.z;
    const a=atan2(dx,dz)-p.a;
    aim={turn:atan2(sin(a),cos(a)),tilt:atan2(still.y-p.y,hypot(dx,dz))-p.b,
         zoom:28-initial,progress:0};
    return {say:'把远处的青环放进四道金刻线　·　A 和 D 微调，E 收尺'}
 }
 function exit(p){
    if(!active)return false;
    active=false;hit=false;aim=null;
    if(p)p.fov=initial;
    return true
 }
 function measure(p,t,ground){
    if(!active)return;
    if(!ground||!near(p))return exit(p)?'release':null;
    // Add only this frame's focus delta. Walking never cancels the
    // optics. A small mouse or key correction survives the entire turn.
    const progress=ease((t-beat)/.946),inc=progress-aim.progress;
    const ahead=1-aim.progress;
    const da=p.a-bearing+aim.turn*ahead,db=p.b-angle+aim.tilt*ahead;
    const yaw=abs(atan2(sin(da),cos(da)));
    if(yaw>.204||abs(db)>.184||p.fov+aim.zoom*ahead>=39){
       exit(p);return 'lookAway'
    }
    p.a+=aim.turn*inc;p.b+=aim.tilt*inc;
    p.fov=max(28,p.fov+aim.zoom*inc);
    aim.progress=progress;
    // Compare the rays themselves. Merely being on the centre line
    // is insufficient if the eye is too far along the plate.
    const pointX=p.x-glass.x,pointZ=p.z-glass.z;
    const horizontal=atan2(pointX,pointZ)-atan2(p.x-still.x,p.z-still.z);
    const vertical=atan2(glass.centre-p.y,hypot(pointX,pointZ))-
       atan2(still.y-p.y,hypot(p.x-still.x,p.z-still.z));
    const error=hypot(horizontal*cos(angle),vertical);
    const ok=error<.0093&&p.fov<39&&yaw<.162&&abs(db)<.143&&progress===1;
    if(ok&&!hit){
       if(!cleared)changedAt=t;
       hit=true;cleared=true;return 'register'
    }
    if(!ok&&hit){hit=false;return 'lost'}
 }
 // Ease to the nearest engraved quarter, then take up the lost motion
 // when the surveyor lets go. Both movements are continuous in scene time.
 function cycle(t){
    if(hit){
      if(!held){held=t;zero=round(phase*4)*.25;release=phase}
      phase=release+(zero-release)*ease((t-held)/1.214)
    }else{
      if(held){held=0;release=phase-t/96}
      phase=t/96+release
    }
    return phase
 }
 const dial=t=>changedAt==null?0:Math.PI*5/9*ease((t-changedAt-.378)/1.537);
 return {dial,id:'parallax',at:[s.x,s.z],near,prompt,focus,exit,measure,cycle,
    state:()=>({active,hit,phase,cleared}),get cleared(){return cleared},get active(){return active}}
}

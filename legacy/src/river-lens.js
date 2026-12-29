import {roomPoint,storey} from './aurora-plan.js';

// The glass points into the actual bay. Keep the player's position, photo
// mode and the clock intact, including when the ferry crosses the picture.
export function riverLens(){
  const north=roomPoint(0,-.05);
  let view=null;
  function angles(p){
    return {a:p.a,b:p.b,fov:p.fov??57,upright:p.upright};
  }
  function release(){
    if(!view)return;
    Object.assign(view.p,view.start);
    view=null
  }
  function moveTo(p,to,back){
    const from=angles(p),d=to.a-from.a;
    const turn=Math.atan2(Math.sin(d),Math.cos(d));
    view={p,from,turn,to,start:view?.start||from,back,age:0,held:false,
      duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:(back?.62:.882)+Math.abs(turn)*.185};
    advance(0)
  }
  function toggle(p){
    if(view&&!view.back){moveTo(p,view.start,true);return false}
    const x=north.x-p.x,z=p.z-north.z;
    moveTo(p,{a:-Math.atan2(x,z),b:Math.atan2(storey+1.56-p.y,Math.hypot(x,z)),fov:6.72,upright:p.upright},false);
    return true
  }
  function manual(){if(view&&!view.back)view.held=true}
  function advance(dt){
    if(!view||view.held)return;
    const v=view,{to,from,p}=v;
    const blend=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
    const f=v.duration?Math.min(1,(v.age+=dt)/v.duration):1;
    const r=blend(v.back?(f-.14)/.86:f/.783);
    const z=blend(v.back?f/.775:(f-.19)/.81);
    p.a=from.a+v.turn*r;
    p.b=from.b+(to.b-from.b)*r;
    p.fov=from.fov*(to.fov/from.fov)**z;
    if(f===1){
      if(v.back)release();
      else{Object.assign(p,to);v.held=true}
    }
  }
  function wheel(delta){
    if(!view||view.back)return false;
    const v=view;
    if(!v.held){v.age=v.duration;advance(0)}
    v.p.fov=Math.max(1.54,Math.min(18,v.p.fov*Math.exp(Math.sign(delta)*.122)));
    return true
  }
  return {get open(){return !!view},toggle,release,manual,advance,wheel}
}

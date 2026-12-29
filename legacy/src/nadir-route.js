import {fixture} from './nadir-lounge.js';
import {level,loft,gateX} from './nadir-room.js';
import {first,last,rise,run} from './nadir-gallery.js';
const {abs,hypot,min,max,PI}=Math;
const clamp=x=>max(0,min(1,x));
const ramp=(s,a,b)=>{const u=clamp((s-a)/(b-a));return u*u*(3-2*u)};
const lane=x=>abs(abs(x)-8.012)<1.086;
const end=last+.406;
const whole=(x,z)=>abs(x)<13.162&&z>130.589&&z<155.38;
const inBox=(x,s,u,v,w,d)=>abs(x-u)<w*.5+.357&&abs(s-v)<d*.5+.357;
// Stairs have two landings and one continuous walking height. The strip
// beyond the last step is present on both floors, allowing a diagonal
// stride or a sprint across a floor change without a teleport.
function lower(x,z){
 if(!whole(x,z))return false;
 const u=-x,s=z-130,q=abs(x);
 if(fixture(u,s,false)||hypot(x,s-7.2)<2.481)return false;
 if(abs(q-8.012)<1.83&&s>first-.345&&s<last+1.107)return lane(x)&&s<end+.52;
 for(const [v,w] of [[5.26,1.04],[5.26,6.51],[10.27,12.39],[9.957,19.021],[9.957,24.384]]){
   if(hypot(q-v,s-w)<.672)return false;
 }
 if(inBox(u,s,8.813,3.784,5.839,2.713))return false;
 return true
}
function upper(x,z){
 if(!whole(x,z))return false;
 const u=-x,s=z-130,q=abs(x);
 if(fixture(u,s,true))return false;
 if(s<end&&!lane(x)&&q<10.222&&s>6.44)return false;
 if(s<end-.43&&q<10.222&&s>6.44)return false;
 if(s<6.7&&q<5.314||s>21.716&&q<5.59)return false;
 return true
}
function height(x,z,high=false){
 const s=z-130,stair=lane(x)&&s>=first-.175&&s<=end+.52;
 return level+1.8+(high?loft:stair?max(0,min(loft,(s-first+.155)*rise/run)):0)
}
function next(site,x,z){
 if(!lane(x))return site;
 if(site==='terminal'&&z-130>=end&&z-130<end+.52)return 'gallery';
 if(site==='gallery'&&z-130<end&&z-130>=end-.43)return 'terminal';
 return site;
}
export function entry(passes){
 let call=null,upstairs=false;
 const ground={x:gateX,z:126.64},door={x:gateX,z:131.977};
 function op(p,site,t){
   const at=(x,z,r)=>hypot(p.x-x,p.z-z)<r;
   if(site==='ground')return at(ground.x,ground.z,1.746)?['terminal','上楼  ·  南环候机厅']:null;
   const act=passes.op(p,site,t);
   if(act)return act;
   if(site==='terminal'&&at(door.x,door.z,1.92))return ['terminal','下楼  ·  返回起降坪'];
   return null;
 }
 function travel(v,up=true){
    // The cabin opens on opposite sides at street and gallery level.
    const u=up?v:1-v;
    const h=ramp(u,.279,.673);
    const street=ramp(u,0,.112)-ramp(u,.171,.262);
    const concourse=ramp(u,.689,.774)-ramp(u,.911,1);
    return {h,street,concourse}
 }
 function ride(v,up){
    const u=up?v:1-v,{h}=travel(v,up);
    const initial=ramp(u,.061,.19),arrive=ramp(u,.734,.932);
    const z=ground.z+(128.48-ground.z)*initial+(door.z-128.48)*arrive;
    const lean=Math.sin(PI*ramp(u,.171,.795));
    const focus=ramp(u,.785,1),from=1-ramp(u,0,.16);
    const view=ramp(u,.134,.391)-ramp(u,.517,.862);
    call={u:v,up};
    return {x:gateX,y:level*h+1.8,z,a:up?PI-2.312*view-.938*focus:.119*focus+.186*lean,
       b:up?.024+.219*focus-.19*lean:.021+.076*lean+.03*from,fov:57+7*lean}
 }
 function state(){return call?travel(call.u,call.up):{h:upstairs?1:0,street:0,concourse:0}}
 function reset(site){call=null;upstairs=site==='terminal'||site==='gallery'}
 const landing=(x,y,z)=>{
   if(!whole(x,z))return;
   const a=lower(x,z)?abs(height(x,z)-y):Infinity,b=upper(x,z)?abs(height(x,z,true)-y):Infinity;
   if(min(a,b)<3.4)return a<b?'terminal':'gallery';
 };
 return {passes,allowed:lower,upper,height,op,next,ride,state,reset,landing,ground,door}
}

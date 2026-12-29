import * as T from 'three';

// Local appearance, independently adjustable from Oros and from the ferry,
// the concerts and the story clock. A normal visit opens at the rail in blue.
export const moments=[
 {id:'first',label:'晨曦',time:'06:22',hour:6+22/60,dir:[.591,.139,-.803],day:.58,street:.53,home:.41,dome:1.63,tint:[1.37,1.11,.96]},
 {id:'noon', label:'午后',time:'13:15',hour:13.25,dir:[-.327,.779,.537],day:1,street:.08,home:.12,dome:2.34,tint:[1.03,1.079,1.071]},
 {id:'honey',label:'日落',time:'18:07',hour:18+7/60,dir:[-.155,.081,-.984],day:.527,street:.69,home:.72,dome:1.47,tint:[1.84,.85,.494]},
 {id:'blue',label:'蓝调',time:'18:51',hour:18.85,dir:[-.369,-.143,-.919],day:0,street:1,home:1,dome:1,tint:[1,1,1]},
 {id:'deep',label:'深夜',time:'23:38',hour:23+38/60,dir:[.293,-.714,.637],day:0,street:.914,home:.511,dome:.33,tint:[1,1,1]}
];
const N=moments.length,wrap=p=>(p%N+N)%N,clamp=n=>Math.min(1,Math.max(0,n));
const smooth=n=>n*n*(3.-2.*n);
const resolve=id=>typeof id==='string'?moments.findIndex(f=>f.id===id):id;
const fmt=n=>String(n).padStart(2,'0');
export const sunUniforms=`
 uniform vec4 lightBand;
 uniform vec3 sunPosition;
 uniform float sunWeight,lampFraction,houseLights;
`;
export function sunlight(scene,hemi,sun){
 const band=new T.Vector4(0,0,0,0),pos=new T.Vector3(),lower=new T.Color(),upper=new T.Color(),tint=new T.Color();
 const uniforms={lightBand:{value:band},sunPosition:{value:pos},sunWeight:{value:0},lampFraction:{value:1},houseLights:{value:1}};
 const indoorColor=[1,1,1];
 let current=3,target=3,blend=null,auto=false;
 let day=0,street=1,lit=1,interior=1,hours=18.85;
 function state(){
    const i=wrap(Math.round(current)),q=moments[i],minutes=Math.floor(hours*60+.01)%1440;
    return {id:q.id,index:i,label:q.label,auto,changing:!!blend,value:current,selected:target,
       hours,time:fmt(Math.floor(minutes/60))+':'+fmt(minutes%60),
       day,street,lit,band:band.toArray(),sun:pos.toArray()}
 }
 function apply(moment){
    const goal=moment==null?current:resolve(moment);
    const u=wrap(goal>=0?goal:3),i=Math.floor(u),j=(i+1)%N;
    const a=moments[i],b=moments[j],k=smooth(u-i),h=1-k;
    const gain=index=>(i===index?h:0)+(j===index?k:0);
    band.set(gain(0),gain(1),gain(2),gain(4));
    pos.fromArray(a.dir).multiplyScalar(h);
    pos.x+=b.dir[0]*k;pos.y+=b.dir[1]*k;pos.z+=b.dir[2]*k;pos.normalize();
    day=uniforms.sunWeight.value=a.day*h+b.day*k;
    street=uniforms.lampFraction.value=a.street*h+b.street*k;
    lit=uniforms.houseLights.value=a.home*h+b.home*k;
    interior=a.dome*h+b.dome*k;
    hours=(a.hour*h+(b.hour+(j===0?24:0))*k)%24;
    for(let n=0;n<3;n++)indoorColor[n]=a.tint[n]*h+b.tint[n]*k;
    // Some districts use standard physically based materials. Keep the
    // directional lamp and the hemisphere in the same frame as the sky.
    const {x:e,y:m,z:s,w:n}=band;
    const warm=e*.58+s,shadow=n*.71;
    upper.set(0xc5d6ff).lerp(tint.set(0xe2f0ff),m).lerp(tint.set(0xffd8b8),warm);
    lower.set(0xb68f9d).lerp(tint.set(0xc5b69e),m).lerp(tint.set(0xe79870),warm);
    hemi.color.copy(upper);hemi.groundColor.copy(lower);hemi.intensity=1.1+.58*day-shadow;
    sun.color.set(0xffe4cc).lerp(tint.set(0xfff9db),m).lerp(tint.set(0xffaf6f),warm);
    sun.intensity=1+.53*day-.48*n;
    sun.position.set(-6,9,-5).lerp(tintDirection.copy(pos).multiplyScalar(13),clamp(day*1.92));
    scene.fog.color.set(0x55445f).lerp(tint.set(0xb6ccde),m).lerp(tint.set(0xb08d81),e+.94*s).lerp(tint.set(0x243550),n);
    scene.userData.innPortraitLight=street;
 }
 const tintDirection=new T.Vector3();
 function choose(id,snap=false){
    const value=resolve(id);
    if(value==null||value<0||!Number.isFinite(value))return state();
    target=wrap(value);auto=false;
    const dist=wrap(target-current+N*.5)-N*.5;
    if(snap||Math.abs(dist)<1e-4){current=target;blend=null}
    else blend={start:current,delta:dist,elapsed:0,duration:1.877+.567*Math.abs(dist)};
    apply();return state()
 }
 function step(d=1){return choose(wrap(Math.round(auto?current:target)+d))}
 function toggle(){auto=!auto;blend=null;target=current;return state()}
 function advance(dt){
    if(blend){
      const q=clamp((blend.elapsed+=dt)/blend.duration);
      current=wrap(blend.start+blend.delta*smooth(q));
      if(q===1){current=target;blend=null}
    }else if(auto)current=target=wrap(current+dt/139.2);
    apply()
 }
 apply();
 return {state,apply,choose,advance,step,toggle,uniforms,indoorColor,
   get hours(){return hours},get day(){return day},get street(){return street},get lit(){return lit},get interior(){return interior}}
}

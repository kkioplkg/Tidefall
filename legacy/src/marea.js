import * as T from 'three';
const {sin,cos,PI,acos,asin,atan2,hypot}=Math;
const period=420,tau=2*PI,limb=acos(.544);
const a0=atan2(.31519,.73312),e0=atan2(-.60266,hypot(.31519,.73312));
const e1=atan2(.3348,hypot(.274,.9017)),a1=atan2(.274,.9017);
const mean=.218,swing=.366,initial=asin((e0+limb-mean)/swing);
const progress=p=>((p-initial)/tau*period+period)%period;
const presets=[
  ['晨弧',0],['高悬',progress(PI*.5)],['西沉',progress(PI-.028)],
  ['落下',progress(PI*1.5)],['初升',progress(1.973*PI)]
];
const place=(target,az,el)=>target.set(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
export function ephemeris(){
  const axis=new T.Vector3(),satellite=new T.Vector3();
  const uniforms={planet:{value:axis},sibling:{value:satellite},skyAge:{value:0}};
  let elapsed=0,rate=1,fixed=-1,blend=null,rendered=0,bearing=a0,elevation=e0,phase=initial;
  let gauge=null,pad=null;
  // Radians to the upper, visible edge of Oros. The camera carriage,
  // the Atlas trunnions and the sky use a single apparent orbit.
  function limbAt(age=elapsed){
     const a=initial+tau*age/period;
     return {phase:a,bearing:a0+.209*(cos(a)-cos(initial)),height:mean+swing*sin(a)}
  }
  function apply(age=elapsed){
    rendered=age;const edge=limbAt(age);phase=edge.phase;
    // A simplified apparent path as seen from this latitude. The observer's
    // clock can change without moving the cars, dialogue timers or ferry.
    bearing=edge.bearing;
    elevation=edge.height-limb;
    place(axis,bearing,elevation);
    const s=phase-initial;
    place(satellite,a1+.409*sin(s*2.0)+.271*(cos(s)-1),e1+.241*sin(s*2.+.447)-.241*sin(.447)-.183*(1.-cos(s)));
    uniforms.skyAge.value=age;
  }
  function select(i){
    const id=(i+presets.length)%presets.length;
    const final=presets[id][1];
    const nearest=final+period*Math.round((elapsed-final)/period);
    if(id===0&&Math.abs(nearest-final)>.01){
      // The matching frame includes both original longitudes.
      elapsed=final;blend=null
    }else blend={u:0,start:elapsed,end:nearest};
    fixed=id;rate=0;paint();return presets[id][0]
  }
  function change(by){
    const n=fixed===-1?presets.reduce((prev,q,i)=>{
      const distance=x=>Math.abs(Math.sin((elapsed-presets[x][1])*PI/period));
      return distance(i)<distance(prev)?i:prev
    },0):fixed;
    return select(n+by)
  }
  function drive(speed){rate=speed;blend=null;fixed=-1;paint()}
  let next=0;
  function advance(dt){
    if(blend){
       const v=blend.u=Math.min(1,blend.u+dt/1.656),a=v*v*(3-2*v);
       elapsed=blend.start+(blend.end-blend.start)*a;
       if(v>=1)blend=null
    }else elapsed+=dt*rate;
    if(gauge&&(next-=dt)<=0){paint();next=.177}
  }
  function status(){
    return {age:elapsed,rendered,rate,phase,changing:!!blend,period,fixed,
      rim:(elevation+limb)*180/PI,azimuth:bearing*180/PI,moon:asin(satellite.y)*180/PI,direction:axis.toArray(),sat:satellite.toArray()}
  }
  function paint(){
    if(!gauge)return;
    if(!gauge.isConnected){gauge=pad=null;return}
    const current=status(),d=current.rim;
    gauge.textContent=(d<0?'地平线下':d<5?'近地平线':cos(phase)>=0?'上升段':'下沉段')+
       '　/　弧顶 '+d.toFixed(1)+'°　·　'+(rate===0?(blend?'调整中':'已暂停'):rate===1?'7 分钟一周':'快速移时 × 8');
    for(let b of pad.querySelectorAll('button')){
       const on=b.dataset.preset!=null?Number(b.dataset.preset)===fixed:rate===Number(b.dataset.speed);
       b.setAttribute('aria-pressed',on);b.classList.toggle('noted',on)
    }
  }
  function panel(area,button){
    const group=document.createElement('div');
    group.className='ephemeris';
    gauge=document.createElement('div');group.appendChild(gauge);area.appendChild(group);pad=group;
    for(let [i,q] of presets.entries())button(group,'phase'+i,q[0],()=>select(i)).dataset.preset=i;
    for(let [text,value] of [['自动',1],['加速',8],['暂停',0]])button(group,'rate'+value,text,()=>drive(value)).dataset.speed=value;
    paint()
  }
  apply();
  return {advance,change,drive,panel,uniforms,status,apply,limbAt,get phase(){return phase},get rate(){return rate}}
}

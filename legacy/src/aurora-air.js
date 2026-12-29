// Unpitched sounds only. The existing radio and region scores stay independent.
// Each source is located in metres and panned from the listener's own bearing.
import {soundBeds} from './aurora-ambience.js';
import {local,worldPoint,roomPoint,storey} from './aurora-plan.js';
import {mailRail,postRun,westStop,mailPeriod} from './quay-mail-plan.js';
const {sin,cos,abs,sqrt,hypot,max,min,PI,floor}=Math;
export function quietRooms(p){
 if(p.z< -293||p.z> -264||p.x<83||p.x>124)return false;
 const q=local(p.x,p.z);
 return q.z<1.14&&q.z> -18.32&&q.x> -22.4&&q.x<4.147&&p.y<17
}

export function rightBankAir(ac,output,noise,now){
 const beds=soundBeds(ac,output,noise);
 let bank=null,report={},last=-1,hush=1;
 let impacts=0,flips=0,switched=0;
 const place=(x,y,z)=>({x,y,z}),atHotel=(u,y,v)=>({...worldPoint(u,v),y});
 const nightStand=roomPoint(-1.258,-.11);
 const cups=[-14.241,19.693].map(x=>atHotel(x,-.502,5.192));
 const lift=place(westStop,.073,-237),entry=atHotel(0,.15,1.082);
 const fountains=[-1,1].flatMap(s=>[9.22,15.354].map(z=>atHotel(s*4.22,-.702,z)));
 function bus(){
   const out=ac.createGain();
   out.gain.value=.94;out.connect(output);return {out,parts:new Map()}
 }
 function bandpass(hz,q){
   const eq=ac.createBiquadFilter();eq.type='bandpass';
   eq.frequency.value=hz;eq.Q.value=q;return eq
 }
 function source(id,hz,q){
   if(bank.parts.has(id))return bank.parts.get(id);
   const src=ac.createBufferSource(),eq=bandpass(hz,q),g=ac.createGain(),side=ac.createStereoPanner();
   g.gain.value=0;src.buffer=noise;src.loop=true;
   src.connect(eq).connect(g).connect(side).connect(bank.out);
   src.start(now(),((bank.parts.size+1)*1.911)%noise.duration);
   const part={src,eq,g,side};
   bank.parts.set(id,part);return part
 }
 function locate(p,q){
   const x=q.x-p.x,z=q.z-p.z,d2=x*x+z*z+(q.y-p.y)**2;
   return {pan:min(.96,max(-.96,(x*cos(p.a)-z*sin(p.a))/sqrt(1.629+x*x+z*z))),d2}
 }
 function loop(id,az,hz,q,volume,at,r=.105){
   const item=source(id,hz,q);
   item.g.gain.setTargetAtTime(volume,at,r);
   item.side.pan.setTargetAtTime(az,at,.083);
   item.eq.frequency.setTargetAtTime(hz,at,.137)
 }
 function tap(hz,q,gain,at,length,pan,attack=.003,amount=0){
   if(!bank||gain<.00021)return;
   const src=ac.createBufferSource(),eq=bandpass(hz,q),g=ac.createGain(),side=ac.createStereoPanner();
   g.gain.value=.00001;side.pan.value=min(.986,max(-.986,pan));src.buffer=noise;
   g.gain.setValueAtTime(.00001,at);
   g.gain.exponentialRampToValueAtTime(gain+.00001,at+attack);
   g.gain.exponentialRampToValueAtTime(.00001,at+length);
   if(amount)eq.frequency.setTargetAtTime(hz*amount,at+attack,length*.21);
   src.connect(eq).connect(g).connect(side).connect(bank.out);
   src.start(at,((at*13.123+hz*.15713)%4.37+4.37)%4.37);
   src.stop(at+length+.012);impacts++
 }
 function hand(type){
   if(!bank)return;
   const a=now()+.007;
   if(type==='card'){
     flips++;
     if(beds.rustle(a,hush,bank.out))return;
     tap(3873,.648,.047*hush,a+.044,.227,-.28,.029,.46);
     tap(1294,.951,.086*hush,a+.105,.329,-.132,.043,2.11);
     for(let j=0;j<9;j++){
       const v=j/9;
       tap(3178+1423*sin(v*PI),1.337,.035*hush*(1-.41*v),a+.224+j*.056,.136,-.213+v*.479,.017,.71);
     }
     tap(773,.91,.133*hush,a+.837,.143,.11);
     tap(1738,.82,.062*hush,a+.878,.182,.172);
   }else{
     switched++;
     tap(1732,2.7,.119*hush,a,.07,-.114);tap(491,3.89,.213*hush,a+.015,.124,-.142);
     tap(2933,5.1,.068*hush,a+.031,.065,-.085);
   }
 }
 function release(){
   if(!bank)return;
   const at=now();
   bank.out.gain.setTargetAtTime(0,at,.037);
   for(const {src} of bank.parts.values())src.stop(at+.279);
   bank=null;last=-1
 }
 function tick(p,t,at,where,duck=1){
    beds.mix(p,t,at,where,duck);
    const d=hypot(max(0,84-p.x,p.x-144),max(0,-289-p.z,p.z+231),max(0,p.y-17));
    if(where!=='ground'||d>27||!Number.isFinite(d)||p.film||duck<.001){release();return}
    bank??=bus();
    const indoor=quietRooms(p),m=local(p.x,p.z),door=locate(p,entry);
    const room=indoor&&p.y>storey-.46&&abs(m.x+18.2465)<4.09&&m.z> -4.81;
    const dry=indoor?room?.138:.247:1;
    const near=q=>1/(1+.049*q.d2);
    const run=postRun(t),rail=locate(p,place(run.x,.037,mailRail)),chute=locate(p,lift);
    const carSpeed=abs(postRun(t+.16).x-postRun(t-.16).x)/.32;
    const motion=min(1.04,carSpeed/4.85);
    const hiss=abs(sin(run.open*PI));
    const inRange=(1-min(1,d/27))*duck;
    hush=inRange;
    const car=inRange*dry/(1+.0081*rail.d2);
    // The stairwell's return grille and light through the stair fan.
    const hall=inRange*(indoor?room?.29:1:.133*near(door));
    loop('gallery',.241,209+21*sin(.269*t),.821,.048*hall,at,.285);
    loop('vent',-.58,663+31*sin(.716*t),.798,.019*hall,at,.257);
    const wet=fountains.map(source=>locate(p,source));
    const water=inRange*dry;
    let pool=0,left=0;
    for(let i=0;i<4;i++){
      const q=wet[i],s=.102*water*near(q)*(.893+.13*sin(t*.91+i*.397)+.068*sin(t*3.119+i));
      loop('spray'+i,q.pan,3112+641*sin(t*.47+i),1.29,.527*s,at);
      left+=q.pan*s;pool+=s
    }
    loop('basin',left/(.0001+pool),738+14*sin(t*5.4),.71,pool*.706,at);
    loop('low',rail.pan,109+103*motion,1.487,.234*car*motion,at);
    loop('track',rail.pan,317+171*motion,2.811,.231*car*motion*(1+.18*sin(run.x*6.79)),at);
    loop('air',rail.pan,1324+119*motion,1.243,.058*car*(motion+1.81*hiss),at);
    const rollers=.067*min(1,abs(postRun(t+.06).offset-postRun(t-.06).offset)*43);
    loop('load',chute.pan,557+114*sin(t*11.18),1.238,rollers*inRange*dry*near(chute),at);
    const continuous=t>=last&&t-last<.293&&last>=0;
    const crossed=(when,period)=>continuous&&floor((t-when)/period)>floor((last-when)/period);
    if(continuous){
      if(crossed(.0,1)&&room){
         const c=locate(p,{...nightStand,y:storey+1.286}),k=near(c)*inRange;
         tap(floor(t)%2?1036:1461,5.67,.086*k,at,.083,c.pan);
         tap(2714,9.76,.041*k,at+.02,.075,c.pan);
      }
      for(let i=0;i<4;i++){
        const k=i<2?0:1,offset=(i%2?1.174:7.559)+3.706-(k?12.63:1.47);
        if(!crossed(offset,k?29.33:27.13))continue;
        const pos=locate(p,cups[k]),w=near(pos)*inRange*dry;
        tap(680,1.1,.131*w,at,.081,pos.pan);
        tap(4282,21,.117*w,at+.008,.117,pos.pan);
        tap(3011,17,.081*w,at+.038,.26,pos.pan+.053)
      }
      for(let t0 of [.06,2.685,5.818,11.41,16.462,24.612,27.094]){
        if(!crossed(37.16+t0,mailPeriod))continue;
        tap(161,1.363,.401*car,at,.25,chute.pan);
        tap(787,2.801,.143*car,at+.011,.119,chute.pan);
        tap(1009,6.409,.071*car,at+.117,.248,chute.pan)
      }
      if(carSpeed>.2&&floor(run.x/1.731)!==floor(report.x/1.731)){
        tap(221,2.836,.146*car*motion,at,.162,rail.pan);
        tap(819,3.12,.059*car*motion,at+.04,.124,rail.pan)
      }
      if(report.door!=null&&((report.door>18.8)!==(door.d2>18.8))&&p.y<2){
        tap(738,1.37,.146*inRange,at,.486,door.pan,.079,.374)
      }
    }
    report={inside:indoor,room,x:run.x,phase:run.phase,door:door.d2,pool,car,pan:rail.pan};
    last=t
 }
 return {tick,off(){release();beds.off(now())},hand,ready:beds.ready,state:()=>({beds:beds.state(),live:!!bank,impacts,flips,switched,...(bank?report:{})})}
}

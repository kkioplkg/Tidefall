import archive from '../assets/workshop/quay-air.json';
import {mailPeriod,postRun,mailRail} from './quay-mail-plan.js';
import {packetPose,ferrySpeed} from './river-life-route.js';
import {local} from './aurora-plan.js';

const {abs,sin,cos,max,min,hypot}=Math;
const fade=(x,a,b)=>{const q=max(0,min(1,(x-a)/(b-a)));return q*q*(3-2*q)};
// Two private, non-musical stereo field effects generated for this place.
// Decoding is deferred until the visitor explicitly enables sound.
export function soundBeds(ac,output,noise){
 const motor={buffer:noise,band:1.614},wake={buffer:noise,band:.741},ship={};
 const beds={terrace:{},waterside:{},paper:{},wheels:{}};
 const ready=Promise.all(Object.keys(beds).map(async id=>{
    try{
       const bin=atob(archive[id]);
       const data=new Uint8Array(bin.length);
       for(let i=0;i<data.length;i++)data[i]=bin.charCodeAt(i);
       beds[id].buffer=await ac.decodeAudioData(data.buffer);
       return true
    }catch{return false}
 })).then(v=>v.every(Boolean));
 let report={voices:0,water:0,pan:0};
 function retire(a,at){
    if(!a.node)return;
    a.gain.gain.setTargetAtTime(0,at,.043);a.node.stop(at+.337);a.node=null
 }
 function play(a,at,volume,pan,low,speed){
    if(!a.buffer)return;
    if(volume<.00071){retire(a,at);return}
    if(!a.node){
       const node=a.node=ac.createBufferSource(),gain=a.gain=ac.createGain();
       const filter=a.filter=ac.createBiquadFilter(),side=a.side=ac.createStereoPanner();
       filter.type=a.band?'bandpass':'lowpass';filter.Q.value=a.band||.521;filter.frequency.value=low;
       gain.gain.value=0;side.pan.value=pan;node.playbackRate.value=speed;
       node.buffer=a.buffer;node.loop=a.seek==null;
       node.connect(filter).connect(gain).connect(side).connect(output);
       node.start(at,a.seek??((at*speed+.731)%node.buffer.duration))
    }
    a.filter.frequency.setTargetAtTime(low,at,.219);
    a.gain.gain.setTargetAtTime(volume,at,.154);
    a.side.pan.setTargetAtTime(pan,at,.108);
    a.node.playbackRate.setTargetAtTime(speed,at,2.32)
 }
 function off(at){
   retire(beds.terrace,at);retire(beds.waterside,at);retire(motor,at);retire(wake,at);retire(beds.wheels,at);
   report={voices:0,water:0,pan:0}
 }
 function mix(p,t,at,where,duck){
   const {x,y,z,a}=p;
   if(p.film||where!=='ground'||z< -297||z>18||y>26||duck<.001){off(at);return}
   const {x:u,z:v}=local(x,z),dx=(u>3.8?19.693:-14.241)-u,dz=5.192-v;
   const d=hypot(dx,dz,1.11*(y-.02));
   const outside=fade(v,-.274,2.365),up=fade(y,6.4,14.66),room=up*(1-outside);
   const facing=((dx*cos(a+.116)-dz*sin(a+.116))/max(2.1,d));
   const pan=.537*facing*fade(d,.77,2.61);
   // The garden fills up in the evening. The open upper window carries
   // some muffled voices from below while the stone lobby is quieter.
   const hour=p.supperHour??18.85;
   const time=.095+.513*fade(hour,6.1,11.42)+.392*fade(hour,14,18.8)-.72*fade(hour,21.08,23.99);
   const life=.932+.06*sin(.344*at)+.046*cos(.744*at);
   const voices=duck*life*max(.094,time)*(.041+.92*outside+.252*room)*.772*
       (1-fade(d,18.7,31.06))/(1+.0079*d*d);
   const h=max(0,y-.682);
   const inlet=fade(z,-263,-238)*(1-fade(z,-.81,11.41))*(1-fade(abs(x),145,165));
   const shore=(1-fade(d,22,39))*(.048*room+.054*outside);
   const overRail=fade(x,80,100)*(1-fade(z,-216,-203));
   const water=duck*max(shore,inlet*(1-.742*overRail))*(.289+.027*sin(.503*at))/(1+.041*h);
   play(beds.terrace,at,voices,pan,870+7521*outside/(1+.00386*d*d)+700*room,.993+.011*sin(.0327*at));
   play(beds.waterside,at,water,-.217*sin(a-.17),869+inlet*2723,.893+.026*cos(.0673*at));
   // Follow the packet's real position and speed. Propulsion stops
   // with the hull at the pier. The wake trails behind it.
   let ferry=0,speed=0,az=0;
   if(inlet>0){
      packetPose(t,ship);
      const sx=ship.x-x,sz=ship.z-z,r=hypot(sx,sz,ship.y+1.42-y);
      speed=min(1,ferrySpeed(t)/4.58);
      ferry=duck*inlet*(1-fade(r,47,86))*speed/(1+.00142*r*r);
      az=.88*(sx*cos(a)-sz*sin(a))/max(.37,r);
   }
   const rotation=.83+.155*sin(t*8.61)*cos(t*2.188);
   play(motor,at,.574*ferry*rotation,az,98+64*speed,.814);
   play(wake,at,.155*ferry*(.941+.079*sin(t*2.37)),az*.838,868+137*sin(t*1.53),1.062);
   // The arrival is anchored to the moving carriage. Waiting on the
   // bench, fast travelling, or enabling sound mid-arrival seeks the take.
   const train=beds.wheels,k=((t-30.205)%mailPeriod+mailPeriod)%mailPeriod;
   let carriage=0;
   if(k<(train.buffer?.duration||0)&&x>43&&z< -182&&z> -292){
      const rail=postRun(t),sx=rail.x-x,sz=mailRail-z;
      const dist=hypot(sx,sz,y-.023);
      const azimuth=.858*(sx*cos(a)-sz*sin(a))/max(.221,dist);
      carriage=duck*(1-fade(dist,31,54))*(.126+.874*outside)/(1+.00438*dist*dist);
      if(train.node&&abs(k-train.seek-(at-train.heard))>.214)retire(train,at);
      train.seek=k;train.heard=at;
      play(train,at,.659*carriage,azimuth,1421+outside*5105,1)
   }else retire(train,at);
   report={voices,water,pan,ferry,az,carriage}
 }
 function rustle(at,volume,group){
    const buffer=beds.paper.buffer;if(!buffer||!group)return false;
    const src=ac.createBufferSource(),gain=ac.createGain(),side=ac.createStereoPanner();
    src.buffer=buffer;src.playbackRate.value=.703;
    side.pan.value=-.122;side.pan.setTargetAtTime(.081,at+.41,.248);
    gain.gain.value=.198*volume;
    src.connect(gain).connect(side).connect(group);src.start(at);
    return true
 }
 function state(){return {...report,available:Object.values(beds).every(x=>!!x.buffer),layers:Number(!!beds.terrace.node)+Number(!!beds.waterside.node)+Number(!!motor.node)+Number(!!wake.node)+Number(!!beds.wheels.node)}}
 return {mix,rustle,off,state,ready}
}

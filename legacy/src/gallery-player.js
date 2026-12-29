// The listener can leave the horn, look at the family photo, or mute the sound.
// A new source resumes from elapsed city time after a still or map visit.
import {stylus} from './edition.js';
export function galleryPlayer(ac,mix,encoded,failed){
  const volume=ac.createGain(),pan=ac.createStereoPanner(),filter=ac.createBiquadFilter();
  filter.type='lowpass';filter.Q.value=.45;filter.frequency.value=9300;
  volume.gain.value=0;filter.connect(volume).connect(pan).connect(mix);
  let source=null,start=0,buffer=null,loading=true,error=false,power=0;
  const bytes=Uint8Array.from(atob(encoded),v=>v.charCodeAt(0));
  ac.decodeAudioData(bytes.buffer).then(decoded=>{buffer=decoded;loading=false}).catch(()=>{
    error=true;loading=false;failed()
  });
  function release(){
    const s=source;if(!s)return;
    source=null;
    const t=ac.currentTime;
    s.fader.gain.cancelScheduledValues(t);s.fader.gain.setTargetAtTime(0,t,.015);
    s.node.stop(t+.099);
  }
  function tick(p,phase,at){
    if(!buffer||phase<0||phase>=stylus.duration){release();return}
    if(!source||Math.abs(phase-(at-start))>.21){
      release();
      const node=ac.createBufferSource(),fader=ac.createGain();
      fader.gain.value=0;node.buffer=buffer;node.connect(fader).connect(filter);
      node.onended=()=>{node.disconnect();fader.disconnect();if(source?.node===node)source=null};
      start=at-phase;node.start(at,phase);
      fader.gain.setTargetAtTime(1,at,.028);source={node,fader}
    }
    const x=-183.42-p.x,z=-545.04-p.z,d=Math.hypot(x,z,p.y-243.98);
    const c=Math.cos(p.a),s=Math.sin(p.a),facing=(-s*x-c*z)/Math.max(1,d);
    const angle=(c*x-s*z)/Math.max(d,1.9);
    pan.pan.setTargetAtTime(.76*angle,at,.058);
    power=.86*(.96+.04*facing)/(1+(d/8.21)**2);
    volume.gain.setTargetAtTime(power,at,.11);
    filter.frequency.setTargetAtTime(3140+10010*(.776+.224*facing)/(1+d/7),at,.103);
  }
  return {tick,release,state:()=>({loaded:!!buffer,loading,error,playing:!!source,seconds:buffer?.duration||0,offset:source?ac.currentTime-start:null,power:source?power:0,pan:pan.pan.value})}
}

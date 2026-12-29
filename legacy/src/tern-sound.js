// Near-field foley only. A shrouded pump, blades in aerated water,
// two sheets of spray, and rubber on the pile when the spring goes taut.
const {sin,cos,min,max,hypot,abs}=Math;
export function ternSound(ac,bus,noise,now){
    let pipes=null,prev='',dry=0,jet=0,water=0,bump=0,count=0;
    let last=-12;
    const side=[];
    function off(t=now()){
        if(pipes){
           for(const {src,amp,pan} of pipes){
              amp.gain.setTargetAtTime(0,t,.032);
              src.stop(t+.227);src.onended=()=>pan.disconnect()
           }
           pipes=null
        }
        side.length=0;prev='';jet=water=bump=0;dry=0
    }
    function on(t){
       pipes=[95,362,1208,1902,176].map((f,i)=>{
           const src=ac.createBufferSource(),harm=ac.createBiquadFilter(),amp=ac.createGain(),pan=ac.createStereoPanner();
           src.loop=true;src.buffer=noise;harm.type='bandpass';harm.frequency.value=f;
           harm.Q.value=[3.22,12.62,.821,.697,2.31][i];amp.gain.value=0;
           src.connect(harm);harm.connect(amp);amp.connect(pan);pan.connect(bus);
           src.start(t,(t+i*1.1114)%noise.duration);
           return {src,harm,amp,pan}
       });
    }
    function tick(p,t,at,level,reduction){
       const q=p.launch;
       if(!q||level!=='ground'||!reduction||p.film){off(at);return}
       const u=p.x-q.x,v=p.z-q.z,d=hypot(u,v,(p.y??6)-5.33);
       const gain=reduction*min(1,max(0,(20-d)/12.6))/(1+.0061*d*d);
       if(gain<.008){off(at);return}
       const dt=min(.113,max(0,at-last));last=at;
       if(prev&&prev!==q.phase&&((q.phase==='tied'&&prev==='in')||q.phase==='off')){
           bump=q.phase==='tied'?1:.673;count++
       }else bump*=Math.exp(-dt*11.43);
       prev=q.phase;
       const drive=abs(q.motor),k=min(1,abs(q.speed)/6.5);
       const passing=q.phase==='in'||q.phase==='off';
       const wheel=sin(q.revs*6.283);
       jet=gain*(drive*.697+k*.318+(passing?.108:0));
       water=gain*min(1,k*1.124+(passing?.259:0));
       dry=q.phase==='tied'&&bump<.003?dry+dt:0;
       if(dry>.544){if(pipes)off(at);return}
       if(!pipes&&q.phase==='tied'&&bump===0)return;
       if(!pipes)on(at);
       const bow=sin(q.a),st=cos(q.a),X=cos(p.a),Z=-sin(p.a);
       const levels=[.195*jet*(1+.124*wheel),.096*jet,.064*water,.057*water,.642*gain*bump];
       const tune=[98+148*k,219+446*drive+22*k,892+924*k+51*sin(2.476*t),1170+1222*k+96*cos(t*2.119),114+151*bump];
       for(let j=0;j<pipes.length;j++){
         const {harm,amp,pan}=pipes[j],jet=j<2;
         const l=jet?2.31:j===4?0:-.814,r=jet?0:j===4?-1:j===2?-1.18:1.18;
         const x=l*bow+r*st-u,z=l*st-r*bow-v;
         const a=side[j]=.786*(x*X+z*Z)/max(.94,hypot(x,z));
         const g=j===2||j===3?1+(j===2?1:-1)*(.214*sin(t*5.18)+q.helm*.192):1;
         amp.gain.setTargetAtTime(levels[j]*g,at,j===4?.014:.077);
         harm.frequency.setTargetAtTime(tune[j],at,.071);
         pan.pan.setTargetAtTime(a,at,.063)
       }
    }
    return {tick,off,state:()=>({live:!!pipes,jet,water,bump,count,pan:side.slice()})}
}

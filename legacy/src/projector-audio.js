// Two different acoustic sources: reel transport at the chair and a
// slightly delayed speaker above the shop. Keep both tied to the gate.
export function openAir(ac,bus,reel){
 const channels=[];
 let offset=-1e5;
 function release(at){
   for(const c of channels){
      c.level.gain.setTargetAtTime(0,at,.016);c.source.stop(at+.16)
   }
   channels.length=0;offset=-1e5
 }
 function start(buffer,at,s,delay=0){
    const source=ac.createBufferSource(),level=ac.createGain(),pan=ac.createStereoPanner();
    source.buffer=buffer;level.gain.value=0;
    source.connect(level);level.connect(pan);pan.connect(bus);
    source.start(at+delay,s);
    channels.push({source,level,pan});
 }
 function place(c,p,q,vol,span,at){
    const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,q.y-p.y,dz);
    const pos=(dx*Math.cos(p.a)-dz*Math.sin(p.a))/Math.max(1,d);
    c.level.gain.setTargetAtTime(vol/(1+(d/span)**2),at,.055);
    c.pan.pan.setTargetAtTime(pos*.87,at,.067)
 }
 function tick(p,t,at,projector){
    const f=projector?.frame(t);
    if(!f?.active||p.film||f.age>=f.length){if(channels.length)release(at);return}
    const slot=reel.screen();
    if(!slot.buffer||f.age<0)return;
    const s=f.age+(f.age>=f.length-3.5?(5-f.count)*4.6:0);
    if(Math.abs(offset+at-s)>.147||!channels.length){
       release(at);offset=s-at;
       start(slot.buffer,at,s,.039);start(slot.motor,at,s)
    }
    place(channels[0],p,projector.cloth,1.04,18,at);
    place(channels[1],p,projector.booth,1.92,4.4,at)
 }
 return {tick,active:()=>!!channels.length}
}

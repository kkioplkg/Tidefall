// Bounce only the requested score off the render thread. No network and no
// autoplay. On a second screening, reuse the in-memory stereo buffers.
export function reelPlayer(ac,activity,city){
  const bank=[{},{},{},{}];
  let source=null,take=null,current=-1,ducked=false;
  const available=typeof __TIDE_REEL__!=='undefined'&&typeof Worker!=='undefined';
  const fade=(node,target,t,decay)=>node.gain.setTargetAtTime(target,t,decay);
  function stop(t){
    if(!source)return;
    fade(take,0,t,.009);
    source.stop(t+.096);source=null;take=null;
  }
  function end(t=ac.currentTime){
    stop(t);
    if(ducked){fade(city,1,t,.083);ducked=false}
  }
  function request(id){
    const slot=bank[id];
    if(slot.buffer||slot.worker||!available||slot.failed)return;
    const url=URL.createObjectURL(new Blob([__TIDE_REEL__],{type:'text/javascript'}));
    const clean=()=>{slot.worker?.terminate();slot.worker=null};
    const fail=()=>{clean();slot.failed=true};
    try{
      slot.worker=new Worker(url);
      slot.worker.onmessage=({data})=>{
        try{
          const audio=ac.createBuffer(2,data.L.length,data.rate);
          audio.copyToChannel(data.L,0);audio.copyToChannel(data.R,1);
          if(data.motor){
            slot.motor=ac.createBuffer(1,data.motor.length,data.rate);
            slot.motor.copyToChannel(data.motor,0);
          }
          slot.buffer=audio;clean()
        }catch{fail()}
      };
      slot.worker.onerror=fail;
      slot.worker.postMessage(id);
    }catch{fail()}
    finally{URL.revokeObjectURL(url)}
  }
  function mix(p,t,at){
    const id=p.reel||0,slot=bank[id];
    if(!p.film||slot.failed||!available){end(at);return false}
    if(id!==current){stop(at);current=id}
    if(!ducked){fade(city,0,at,.045);ducked=true}
    if(!slot.buffer){request(id);return true}
    if(p.freeze){stop(at);return true}
    if(source&&Math.abs(t-at-source.offset)<.115)return true;
    stop(at);
    source=ac.createBufferSource();source.buffer=slot.buffer;
    take=ac.createGain();take.gain.value=0;
    source.connect(take);take.connect(activity);
    fade(take,.83,at,.033);
    source.offset=t-at;
    source.start(at,Math.max(0,Math.min(t,slot.buffer.duration-.001)));
    return true
  }
  function status(id=current){
    const slot=bank[id]||{};
    return {id,prepared:!!slot.buffer,active:!!source&&current===id,
      failed:!available||!!slot.failed,seconds:slot.buffer?.duration||0}
  }
  return {mix,status,end,screen(){
     request(2);return bank[2]
  }}
}

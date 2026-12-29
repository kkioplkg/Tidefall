// City materials draw to a linear target, then the post pass grades it.
// Warming against the default framebuffer would build a different shader key.
import {WebGLRenderTarget,HalfFloatType} from 'three';
export async function prepareCity(model){
 const {renderer,scene,camera}=model;
 const entry=renderer.getRenderTarget();
 const scratch=new WebGLRenderTarget(2,2,{type:HalfFloatType});
 let ready;
 try{
   renderer.setRenderTarget(scratch);
   ready=renderer.compileAsync(scene,camera)
 }finally{
   renderer.setRenderTarget(entry);scratch.dispose()
 }

 // The five atlases first seen over the north bank took up to 50 ms each
 // to upload on the first pass. Use the actual material references, shared
 // by all levels of detail. Leave the rest of the indoor art demand-loaded.
 const textures=new Set();
 for(const [name,slot] of [
    ['Downtown · tenant glass'],
    ['Meridian · observation car','atlas'],
    ['Vesper & Graft · customs houses','type'],
    ['DOWNTOWN · HALO 03','shade'],
    ['03 · album sleeves & library indices']
 ]){
   scene.getObjectByName(name)?.traverse(({material})=>{
     const map=slot?material?.uniforms?.[slot]?.value:material?.map;
     if(map?.isCanvasTexture)textures.add(map)
   })
 }
 for(const map of textures)renderer.initTexture(map);
 await ready;
 // Three r180 defers the first status query and the enumeration of uniforms
 // until a program is bound. Do these once before the simulation starts.
 for(const shader of renderer.info.programs){
   shader.getUniforms();
   shader.getAttributes()
 }
 model.flightPacing=flightPacing(renderer.getContext())
}

// A long queue postpones both the turn and the next manual steering input.
// Check the older of two flight frames without waiting on the driver.
// While the queue is full, leave the UI responsive and let the next tick
// advance by real elapsed time. Never apply this to stills or film capture.
function flightPacing(gl){
 const pending=[];
 let last=0;
 gl.canvas.addEventListener('webglcontextlost',()=>{pending.length=0});
 return {
   ready(){
     if(pending.length<2)return true;
     if(performance.now()-last<60&&gl.getSyncParameter(pending[0],gl.SYNC_STATUS)===gl.UNSIGNALED)return false;
     gl.deleteSync(pending.shift());
     return true
   },
   submitted(){
     const token=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
     if(token)pending.push(token);
     last=performance.now()
   },
   clear(){
     while(pending.length)gl.deleteSync(pending.pop())
   }
 }
}

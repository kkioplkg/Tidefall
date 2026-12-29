// Take the frame once before the WebGL drawing buffer is discarded.
// Encoding in a dedicated worker keeps the desktop compositor responsive
// even while a 3840 × 2400 print and a second render compete for idle time.
function encoder(){
 self.onmessage=async({data})=>{
   try{
    const c=new OffscreenCanvas(data.width,data.height);
    const ctx=c.getContext('2d',{willReadFrequently:true,alpha:false});
    ctx.putImageData(data,0,0);
    const png=await c.convertToBlob({type:'image/png'});
    self.postMessage({png})
   }catch(e){self.postMessage({error:String(e)})}
 }
}
export async function printFrame(plate){
 const copy=plate.getContext('2d',{willReadFrequently:true,alpha:false});
 let worker,url,timer;
 try{
   const image=copy.getImageData(0,0,plate.width,plate.height);
   url=URL.createObjectURL(new Blob(['('+encoder.toString()+')()'],{type:'application/javascript'}));
   worker=new Worker(url);
   return await new Promise((resolve,reject)=>{
     worker.onmessage=({data})=>data.png?.size?resolve(data.png):reject(Error(data.error));
     worker.onerror=e=>{e.preventDefault();reject(Error('PNG renderer'))};
     timer=setTimeout(()=>reject(Error('timeout')),3300);
     worker.postMessage(image,[image.data.buffer]);
   })
 }catch(e){
   const canvas=document.createElement('canvas');canvas.width=plate.width;canvas.height=plate.height;
   canvas.getContext('2d',{alpha:false}).drawImage(plate,0,0);
   const b=atob(canvas.toDataURL('image/png').split(',')[1]);
   const raw=new Uint8Array(b.length);for(let i=0;i<b.length;i++)raw[i]=b.charCodeAt(i);
   return new Blob([raw],{type:'image/png'})
 }finally{
   clearTimeout(timer);
   if(worker)worker.terminate();if(url)URL.revokeObjectURL(url)
 }
}

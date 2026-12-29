import {movieFile} from './dawn-mp4.js';
const fps=24,rate=48000;
const avc=w=>({codec:w>2000?'avc1.640034':'avc1.640032',width:w,height:w*5/8,framerate:fps,bitrate:w>2000?42000000:13500000,hardwareAcceleration:'prefer-software',latencyMode:'quality',avc:{format:'avc'}});
const aac={codec:'mp4a.40.2',numberOfChannels:2,sampleRate:rate,bitrate:192000};
export const canEncode=()=>['AudioEncoder','AudioData','VideoEncoder','VideoFrame','OffscreenCanvas'].every(id=>typeof globalThis[id]==='function');
function packet(track,chunk,metadata){
 const data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);
 const d=metadata?.decoderConfig?.description;
 if(d){
    const config=new Uint8Array(d);
    if(track.config&&(track.config.length!==config.length||track.config.some((x,i)=>x!==config[i])))throw Error('Changed MP4 sample description');
    track.config=config.slice()
 }
 track.sizes.push(data.length);track.pending.push(data)
}
function join(track,n){
 if(n<=0||n>track.pending.length)throw Error('Missing media packets');
 const payload=new Blob(track.pending.splice(0,n));
 track.chunks.push({count:n,payload})
}
async function trackSound(clip,seconds,check){
 const first=(90-seconds)*rate,last=seconds*rate;
 const a={sizes:[],pending:[],chunks:[]};
 let fault=null;
 const encoder=new AudioEncoder({output:(chunk,meta)=>{
    try{
      if(a.sizes.length<Math.ceil(last/1024))packet(a,chunk,meta)
    }catch(e){fault=e}
 },error:e=>{fault=e}});
 try{
   encoder.configure(aac);
   for(let n=0;n<last;n+=1024){
      const count=Math.min(1024,last-n),data=new Float32Array(2*count);
      for(let i=0;i<2;i++)data.set(clip.pcm[i].subarray(first+n,first+n+count),i*count);
      const frame=new AudioData({format:'f32-planar',numberOfChannels:2,sampleRate:rate,numberOfFrames:count,
           timestamp:Math.round(n*1e6/rate),data});
      try{encoder.encode(frame)}finally{frame.close()}
      if(encoder.encodeQueueSize>40)await new Promise(r=>setTimeout(r,4));
      if(fault)throw fault;
      check()
   }
   await encoder.flush();
   if(fault)throw fault;
   if(a.sizes.length!==Math.ceil(last/1024))throw Error('Wrong AAC length');
   let prev=0;
   for(let j=1;j<=seconds;j++){
      const stop=Math.ceil(j*rate/1024);join(a,stop-prev);prev=stop
   }
   return a
 }finally{if(encoder.state!=='closed')encoder.close()}
}
function subtitles(g,caption,w,h){
 const size=w/56;
 g.font='500 '+size+'px "Microsoft YaHei UI","Noto Sans SC",sans-serif';g.textBaseline='middle';g.textAlign='center';
 const width=g.measureText(caption).width+size*1.27,y=h*.897;
 g.fillStyle='#0108129c';g.fillRect((w-width)/2,y-.799*size,width,size*1.546);
 g.fillStyle='#fff7e9';g.fillText(caption,w/2,y)
}
const release=()=>new Promise(ok=>setTimeout(ok,0));
// Only ever retain compressed packets. There is one full size surface and
// a bounded number of video frames in flight. No desktop capture or files.
export async function renderDawn({clip,width,seconds,cc,signal,frame,progress}){
 if(![1920,3840].includes(width)||![12,90].includes(seconds))throw Error('Invalid export');
 const check=()=>{if(signal.aborted)throw new DOMException('Rendering cancelled','AbortError')};
 const config=avc(width),w=width,h=config.height;
 if(!canEncode()||!(await AudioEncoder.isConfigSupported(aac)).supported)throw Error('Unsupported encoder');
 // Some Windows encoders accept the configuration, then apply the same
 // low rate at both resolutions. Prefer the full-rate path when present.
 if(!(await VideoEncoder.isConfigSupported(config)).supported){
   delete config.hardwareAcceleration;
   if(!(await VideoEncoder.isConfigSupported(config)).supported)throw Error('Unsupported picture format')
 }
 check();progress(0,'正在编排双声道配乐');
 const sound=await trackSound(clip,seconds,check);
 const v={sizes:[],pending:[],chunks:[],sync:[],offsets:[],w,h};
 const target=new OffscreenCanvas(w,h),g=target.getContext('2d',{alpha:false});
 let fault=null,seen=new Set();
 const out=new VideoEncoder({error:e=>{fault=e},output:(chunk,meta)=>{
   if(fault||signal.aborted)return;
   try{
      const stamp=Math.round(chunk.timestamp*fps/1e6);
      if(seen.has(stamp)||stamp<0||stamp>=seconds*fps)throw Error('Video timestamp');
      seen.add(stamp);v.offsets.push((stamp-v.sizes.length)*2000);
      if(chunk.type==='key')v.sync.push(v.sizes.length+1);
      packet(v,chunk,meta);
      if(v.pending.length===fps)join(v,fps)
   }catch(e){fault=e}
 }});
 const ts=i=>Math.round(i*1e6/fps),total=seconds*fps;
 let lastScene='',yielded=performance.now(),at=yielded;
 const cv=()=>{check();if(fault)throw fault};
 try{
   out.configure(config);
   for(let i=0;i<total;i++){
      cv();
      if(performance.now()-yielded>58){await release();yielded=performance.now()}
      while(out.encodeQueueSize>=4){await new Promise(r=>setTimeout(r,4));cv()}
      const t=90-seconds+i/fps;
      const {surface,fade,caption,shot,name}=frame(t,w,h);
      if(surface.width!==w||surface.height!==h)throw Error('Invalid render size');
      g.drawImage(surface,0,0);
      if(cc&&caption)subtitles(g,caption,w,h);
      if(fade<1){g.fillStyle='rgba(6,9,19,'+(1-fade)+')';g.fillRect(0,0,w,h)}
      const img=new VideoFrame(target,{timestamp:ts(i),duration:ts(i+1)-ts(i),alpha:'discard'});
      try{out.encode(img,{keyFrame:i%48===0||shot!==lastScene})}finally{img.close()}
      if(!(i%6)||lastScene!==shot)progress((i+1)/total,name,i,at);
      lastScene=shot
   }
   await out.flush();cv();
   if(v.sizes.length!==total||seen.size!==total)throw Error('Missing pictures');
   progress(1,'正在封装 MP4');return movieFile(seconds,v,sound)
 }finally{
   if(out.state!=='closed')out.close();
   target.width=target.height=1
 }
}

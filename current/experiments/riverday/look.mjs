import {chromium} from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {aim,rail} from './lens.js';
import {area,calendar,blueHour,arrival,dusk} from './weather.js';
const env=process.env;
export const seed=+(env.SEED||331);
const cal=calendar(seed);
const all={
 dock:rail,hill:aim(0,7,3,190,850,-1600,73,0),heights:aim(-351,634,-1153,-52,637,0,78,0),
 sky:aim(0,5,1,300,505,-1100,59,0),town:aim(0,6,3,-20,15,-160,62),
 back:aim(0,5,15,0,244,480,70,0),low:aim(0,12,14,-35,167,-740,56,.92),
 ...(env.POSES?JSON.parse(env.POSES):{})
};
const {PI,round}=Math;
export function preset(a){
 if(Array.isArray(a))return aim(...a);
 return a
}
export function when(id,pose){
 const {e}=cal.report(0,area(pose.x,pose.z));
 return ({dawn:340,rise:372,morn:588,noon:723,afternoon:arrival,build:e.start-56,before:e.start-23,flood:e.peak,rain:e.start+12,
   clear:e.end+53,bow:e.bow,gold:dusk-31,set:dusk-6,blue:blueHour,dark:1260,night:1360,fair:1440+734,apricot:2*1440+dusk-14})[id]??+id
}
export async function start(rev,query='?still',opts={}){
 if(!/^[a-zA-Z0-9._-]+$/.test(rev)||rev.includes('..'))throw Error(rev);
 const dir=path.resolve('qa/riverday',rev);
 fs.mkdirSync(dir,{recursive:true});
 const file=pathToFileURL(path.resolve(env.HTML||'qa/riverday/walk.html')).href;
 const width=+(env.WIDTH||1152),height=+(env.HEIGHT||round(width/1.6));
 const b=await chromium.launch({channel:env.BROWSER||'chrome',headless:true,args:['--enable-gpu',...(env.TF_GPU==='discrete'?['--force-high-performance-gpu']:[]),'--mute-audio','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 const p=await b.newPage({offline:true,viewport:{width,height},...opts});
 const report={rev,width,height,seed,file,query,issues:[],snapshots:[]};
 const err=s=>{console.error(s.slice(-1041));report.issues.push(s)};
 p.on('console',m=>{if(m.type()==='error')err(m.text());if(m.type()==='warning'&&!/WebGL warning|ReadPixels|GL Driver|automati.*fallback/i.test(m.text()))console.log('!',m.text().slice(0,200))});
 p.on('pageerror',e=>err(e.stack||e.message));
 p.on('requestfailed',r=>err(r.url().slice(0,140)));
 async function finish(){
    fs.writeFileSync(dir+'/report.json',JSON.stringify(report,null,2));await b.close();
    if(report.issues.length)process.exitCode=1
 }
 try{
   await p.goto(file+query,{timeout:90000});
   await p.waitForFunction(()=>window.river?.ready||document.querySelector('#problem:not([hidden])'),null,{timeout:60000});
   report.device=await p.evaluate(()=>{let m=river.model.engine.getContext();return m.getParameter(m.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL)});
   if(report.issues.length)throw Error('see issues')
 }catch(error){await finish();throw error}
 return {p,b,finish,report,dir,width,height}
}
export async function images(rev,keys){
 const {p,b,report,finish,dir,width,height}=await start(rev,'?still&seed='+seed);
 try{
   if(env.RES)await p.evaluate(([w,h,q])=>river.model.resize(w,h,q),[width,height,+env.RES]);
   if(env.BEFORE)await p.evaluate(env.BEFORE);
   for(let k of keys){
      const [pose,whenKey='blue',t='31']=k.split('=');
      if(!all[pose]||!/^[-a-zA-Z0-9+.=]+$/.test(k))throw Error(k);
      const v=preset(all[pose]),m=when(whenKey,v);
      const {jpg,...stats}=await p.evaluate(({v,m,t})=>{
         const st=performance.now(),frame=river.draw(v,m,+t);
         const jpg=document.getElementById('world').toDataURL('image/jpeg',.971).split(',')[1];
         return {jpg,frame,ms:Math.round(performance.now()-st)}
      },{v,m,t});
      fs.writeFileSync(dir+'/'+k+'.jpg',Buffer.from(jpg,'base64'));
      report.snapshots.push({k,v,m,t,stats});console.log(k,stats.ms,stats.frame.draws,(stats.frame.triangles/1e6).toFixed(2));
      if(report.issues.length)break
   }
   if(env.AFTER)console.log(await p.evaluate(env.AFTER))
 }finally{await finish()}
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)await images(process.argv[2],process.argv.slice(3));


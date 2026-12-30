// Inspect every short interval of the route with the actual renderer,
// rather than inferring pop-in from the list of meshes alone.
import {start} from '../look.mjs';
import assert from 'node:assert/strict';
const {p,report,finish,dir}=await start(process.argv[2]||'reach-flow','?still&seed=331&warm');
try{
 report.changes=await p.evaluate(async rate=>{
   const {who:r,model}=river;
   const c=document.getElementById('world'),small=document.createElement('canvas');
   const width=188,height=116;small.width=width;small.height=height;
   const ctx=small.getContext('2d',{willReadFrequently:true,alpha:false});
   const round=x=>Math.round(x*1000)/1000;
   const close=(a,b)=>Math.abs(a-b)<1.e-4;
   const info=[],g=model.game,route=[],meshes=g.lod;
   let before,locations=[],prev=[],clock=performance.now(),frames=0,air=0;
   model.resize(776,485,1);
   r.at('origin',true);r.scenic();const end=r.cruise.duration*rate;
   for(let i=0;i<=end;i++){
      const t=i/rate,scene=5+t;
      if(i)for(let n=0;n<6;n++)r.update(1/(rate*6),scene);
      const view=r.view(),stats=river.draw(view,2174+t/5,scene);
      ctx.drawImage(c,0,0,width,height);
      const a=ctx.getImageData(0,0,width,height).data;
      const row={t,draw:stats.draws,k:Math.round(stats.triangles*.001)};
      if(before){
         let delta=0,flashes=0,light=0;
         for(let j=0;j<a.length;j+=4){
            const y=(a[j]+2*a[j+1]+a[j+2])*.25;
            const diff=Math.abs(y-(before[j]+2*before[j+1]+before[j+2])*.25);
            light+=y;delta+=diff;
            if(diff>53)flashes++
         }
         row.delta=round(delta/(width*height));row.drops=round(flashes/(width*height));row.bright=round(light/(width*height));
         let changed=[];
         for(let j=0;j<meshes.length;j++){
            const {o,cut,hide}=meshes[j];if(prev[j]!==o.visible)changed.push((o.visible?'+':'-')+o.userData.role+'@'+cut);
         }
         row.changes=[...new Set(changed)];
         info.push(row);
         if((i%rate)===0)locations.push([t,round(view.x),round(view.y),round(view.z),round(view.a),round(view.b)])
      }
      if(r.mode==='air')air++;
      prev=meshes.map(m=>m.o.visible);before=a;frames++;
      if(i===0)clock=performance.now();
      if(i%(rate*10)===0)await new Promise(ok=>setTimeout(ok,1))
   }
   const peak=info.slice().sort((a,b)=>b.delta-a.delta).slice(0,10);
   const anomalies=info.filter((q,j,v)=>j>0&&j<v.length-1&&(q.delta>Math.max(2.6,2.14*(v[j-1].delta+v[j+1].delta)*.5)||q.drops>.25||q.bright<8));
   const dest=river.marks.find(m=>m.id==='lantern').pose;
   return {rate,frames,clock:(performance.now()-clock)/1e3,air,peak,anomalies,info,locations,finish:close(r.p.z,dest.z)&&close(r.p.x,dest.x)&&r.mode==='walk'}
 },+(process.env.SAMPLE||5));
 const {peak,anomalies,finish:arrived,clock,frames}=report.changes;
 assert(report.changes.info.every(row=>Number.isFinite(row.draw)&&row.draw>0),'missing WebGL draw statistics');
 console.log(frames+' frames in '+clock+'s',peak.map(q=>[q.t,q.delta]),'anomalies',anomalies.slice(0,8));
 assert(arrived);assert.equal(anomalies.length,0);assert(!report.issues.length)
}finally{await finish()}

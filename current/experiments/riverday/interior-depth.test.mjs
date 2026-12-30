// Verify bytes from the WebGL framebuffer, before JPEG and resizing.
// Set TF_TIMINGS to an even sample count for optional paired GPU timings.
// All timings are observations, never gates on other people's hardware.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {start} from './look.mjs';

const count=Number(process.env.TF_TIMINGS||0);
assert(Number.isInteger(count)&&count>=0&&count%2===0);
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const cameras=JSON.parse(fs.readFileSync('design/cameras.json','utf8'));
const frames=[
 ['lobby',2174,2],['meridian-bell',1169,1],['meridian-return',984,0],
 ['home27-notes',2174,2],['home27-lounge',1169,0],['home27-before',1169,1],
 ['linn-register',2174,2],['linn-nightdesk',1380,0],['linn-teller',984,1],
 ['inn-desk',1169,2],['inn-window',2174,1],['inn-room',2174,0],
 ['plaza',1169,2],['door',2174,0],['meridian-stoop',723,1],['east-flank',1169,2],
 ['east-vale',984,1],['passage-spill',1169,2],['arbor-porch',2174,2],['west-mews',1169,0,false],
 ['bridge',1169,2,false],['miette-front',452,0,false],['sedge-point',2174,1,false],
 ['glass-bay',2174,2,false],['north-window',984,0,false],['summit-lens',1169,2,false]
];
const views=frames.map(([key,m,q,covered=true])=>{
 assert(cameras[key],key);
 return {key,m,q,covered,args:cameras[key]}
});
const {p:page,report,finish}=await start('interior-depth','?still&seed=331');
try{
 report.samples=await page.evaluate(async({views,count})=>{
    const {model,draw,aim}=river,{engine,game:g,scene}=model,api=g.nearDepth;
    const check=(ok,msg)=>{if(!ok)throw Error(msg)};
    const supported=engine.capabilities.reversedDepthBuffer&&!engine.capabilities.logarithmicDepthBuffer;
    check(!!api.enabled===!!supported,'depth capability gate');
    const gl=engine.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
    const a=new Uint8Array(w*h*4),b=new Uint8Array(a.length),pixel=new Uint8Array(4);
    const ext=count&&gl.getExtension('EXT_disjoint_timer_query_webgl2');
    const read=dst=>gl.readPixels(0,0,dst===pixel?1:w,dst===pixel?1:h,gl.RGBA,gl.UNSIGNED_BYTE,dst);
    const rows=[];
    if(!supported)return {supported:false,rows};
    const root=scene.getObjectByName('Indoor depth');
    const position=new Set(g.list.filter(o=>o.material===g.wall).map(o=>o.geometry.attributes.position));
    check(root.children.length===api.source&&root.children.length>0,'selected city shells');
    for(const c of root.children){
       check(!c.castShadow&&c.layers.mask===1&&c.material.colorWrite===false,'depth only');
       check(position.has(c.geometry.attributes.position),'position data must remain shared')
    }
    const pair=async(v,minute,t,flag)=>{
       api.enabled=flag;
       const query=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,query);
       draw(v,minute,t);gl.endQuery(ext.TIME_ELAPSED_EXT);read(pixel);
       try{
          for(let i=0;i<12;i++){
             await new Promise(r=>requestAnimationFrame(r));
             if(gl.getQueryParameter(query,gl.QUERY_RESULT_AVAILABLE)){
                if(!gl.getParameter(ext.GPU_DISJOINT_EXT))return gl.getQueryParameter(query,gl.QUERY_RESULT)/1e6;
                break
             }
          }
          return null
       }finally{gl.deleteQuery(query)}
    };
    for(const {args,key,m,q,covered} of views){
       model.resize(w,h,q);
       const v=aim(...args);
       api.enabled=false;draw(v,m,12);read(pixel);
       const off=draw(v,m,12);read(a);
       check(!api.count&&!root.visible,'previous proxies survived at '+key);
       api.enabled=true;
       const on=draw(v,m,12);read(b);
       check(covered?api.count>0:api.count===0,'unexpected coverage at '+key);
       if(!covered)check(off.draws===on.draws&&off.triangles===on.triangles,'inactive overhead at '+key);
       let changed=0;
       for(let i=0;i<a.length;i+=4){
          if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2]||a[i+3]!==b[i+3])changed++
       }
       check(changed===0,key+': '+changed+' pixels changed');
       const samples=[];
       if(ext)for(let j=0;j<count;j++){
          v.a=aim(...args).a+(j-(count-1)*.5)*.003;
          const t=12+.225*(j+1),step={};
          if(q<2){draw(v,m,t-.04);read(pixel)}
          for(const flag of j%2?[true,false]:[false,true]){
             step[flag?'on':'off']=await pair(v,m,t,flag)
          }
          samples.push(step)
       }
       rows.push({key,m,q,changed,extraDraws:on.draws-off.draws,extraFaces:on.triangles-off.triangles,samples})
    }
    api.enabled=true;
    check(gl.getError()===gl.NO_ERROR,'WebGL error');
    return {supported,source:api.source,bytes:api.bytes,rows}
 },{views,count});
 const {supported,source,bytes,rows}=report.samples;
 if(supported){
    assert.equal(rows.length,views.length);
    console.log({views:rows.length,source,bytes,pairedSamples:rows.reduce((n,row)=>n+row.samples.length,0)});
    if(count)for(const row of rows){
       const median=k=>{
          const values=row.samples.map(s=>s[k]).filter(Number.isFinite).sort((a,b)=>a-b);
          return values.length?((values[(values.length-1)>>1]+values[values.length>>1])/2).toFixed(2):'n/a'
       };
       console.log(row.key,row.q,median('off'),median('on'))
    }
 }else console.log('No reverse depth support, checked fallback only');
 assert.deepEqual(report.issues,[])
}finally{await finish()}

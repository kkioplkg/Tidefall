// 验收机位拍摄。用法（在仓库根目录）:
//   node design/tools/shots.mjs <输出目录> <机位>=<时刻> [...]
//   例: node design/tools/shots.mjs docs/work/WO-02 sapphire=fair sapphire=wet sapphire=blue
// 机位名见 design/cameras.json，格式 [眼x,眼y,眼z, 目标x,目标y,目标z, fov, shift]。
// 时刻: fair 晴午 / gold 晚霞 / blue 蓝调 / rain 阵雨 / wet 雨刚停 / dawn 清晨，或直接写分钟数。
// 环境变量: HTML 试玩文件(默认 play/current.html)  WIDTH(默认 1280)  SEED(默认 331)
//           CHROME=1 用本机桌面 Chrome，否则用无头 Chromium 的软件渲染。
// 每个机位连画两遍。前面的绘制数和面数取换位后的第一帧（含阴影、倒影刷新，和基线同口径），
// “稳定帧”是原地再画一遍的数，大约只有一半，两者不能混比。图片保存第二遍。
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);
let chromium;
try{({chromium}=require('playwright-core'))}catch{({chromium}=require('playwright'))}
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const cameras=JSON.parse(fs.readFileSync(path.join(root,'design/cameras.json'),'utf8'));
const [out,...keys]=process.argv.slice(2);
if(!out||!keys.length){console.error('用法: node design/tools/shots.mjs <输出目录> <机位>=<时刻> ...');process.exit(2)}
const env=process.env,W=+(env.WIDTH||1280),H=Math.round(W/1.6),seed=+(env.SEED||331);
const file=pathToFileURL(path.resolve(root,env.HTML||'play/current.html')).href;
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch(env.CHROME?{channel:'chrome',args:['--enable-gpu','--mute-audio']}:
 {args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio']});
const page=await browser.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});
page.on('pageerror',e=>console.log('PAGEERROR',(e.stack||e.message).slice(0,400)));
await page.goto(file+'?still&seed='+seed,{timeout:180000});
await page.waitForFunction(()=>window.river?.ready,null,{timeout:180000});
await page.evaluate(([w,h])=>river.model.resize(w,h,1),[W,H]);
let failed=0;
for(const key of keys){
 const [name,when='fair']=key.split('=');
 const v=cameras[name];
 if(!v){console.log(key,'没有这个机位');failed++;continue}
 try{
   const r=await page.evaluate(({v,when})=>{
     const pose=river.aim(...v);
     const region=pose.z< -2651?'cape':pose.z< -756?'auric':pose.z< -352?'reach':'quay';
     const e=river.cal.report(0,region).e;
     const table={fair:2174,noon:723,gold:1116,blue:1169,dawn:372,rain:e?e.peak:969,wet:e?e.end+18:1040};
     const m=table[when]??+when;
     if(!Number.isFinite(m))throw Error('未知时刻 '+when);
     const first=river.draw(pose,m,12); // 换位帧：含阴影和倒影的刷新，预算按这一帧比
     const frame=river.draw(pose,m,12); // 稳定帧：同一位置再画一遍，刷新已缓存
     return {jpg:document.getElementById('world').toDataURL('image/jpeg',.88).split(',')[1],m,draws:first.draws,triangles:first.triangles,steady:[frame.draws,frame.triangles]}
   },{v,when});
   fs.writeFileSync(path.join(out,name+'-'+when+'.jpg'),Buffer.from(r.jpg,'base64'));
   console.log(key,'分钟',r.m,'绘制',r.draws,'三角面',(r.triangles/1e6).toFixed(2)+'M','稳定帧',r.steady[0],(r.steady[1]/1e6).toFixed(2)+'M')
 }catch(e){console.log(key,'失败',e.message.slice(0,300));failed++}
}
await browser.close();
process.exit(failed?1:0);

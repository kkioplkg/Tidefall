import {bookmarkLimit} from './keepsake.js';
import {stamp} from './weather.js';

// File contents live only while this particular guide is open.
// Reject a late read if the player has closed it or chosen a different file.
const byId=id=>document.getElementById(id);
const day=t=>Math.floor(t/1440)+1;
const locationLine=({name,t})=>name+'　·　第 '+day(t)+' 日　'+stamp(t);
const help='导出文件，留住位置、时间和沿途见闻。下次在这里打开，回到同一刻。';
export function bookmarkPanel(book,restore){
 const guide=byId('guide'),box=byId('bookmark'),chooser=byId('walkFile'),status=byId('walkStatus'),preview=byId('walkPreview');
 const save=byId('saveWalk'),load=byId('loadWalk'),cancel=byId('leaveWalk'),resume=byId('resumeWalk');
 let pending='',epoch=0;
 box.hidden=false;
 function show(line,error=false){
    status.hidden=false;status.toggleAttribute('data-error',error);status.textContent=line
 }
 function clear(){
    ++epoch;pending='';chooser.value='';preview.hidden=true;
    guide.removeAttribute('data-review');byId('walkFilename').textContent='';
    byId('walkPlace').textContent='';show(help)
 }
 function report(error){
    clear();show(error.message||'没有打开书签。可以继续当前散步。',true)
 }
 function back(){
    if(preview.hidden)return false;
    clear();load.focus();return true
 }
 cancel.onclick=back;
 save.onclick=()=>{
    clear();
    try{
       const text=book.write(),where=book.inspect(text);
       const file=new Blob([text],{type:'application/json'});
       const a=document.createElement('a');
       a.href=URL.createObjectURL(file);
       a.download='Tidefall-Day'+day(where.t)+'-'+stamp(where.t).replace(/[^0-9]/g,'')+'.json';
       try{document.body.append(a);a.click()}finally{
          a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
       }
       show(locationLine(where)+'。请保留下载的 JSON 文件，下次在这里打开。')
    }catch(error){report(error)}
 };
 load.onclick=()=>{clear();chooser.click()};
 chooser.onchange=async()=>{
    const file=chooser.files?.[0];clear();
    const request=epoch;
    if(!file)return;
    if(!file.size||file.size>bookmarkLimit){
       show('请选择从潮落城导出的书签文件，大小不超过 16 KB。',true);return
    }
    show('正在核对书签…');
    let text;
    try{text=await file.text()}catch{
       if(request===epoch)show('读不到这份文件。请重新选择，当前散步已保留。',true);
       return
    }
    if(request!==epoch)return;
    try{
       const where=book.inspect(text);
       byId('walkPlace').textContent=locationLine(where);
       byId('walkFilename').textContent=file.name;
       pending=text;status.hidden=true;preview.hidden=false;guide.setAttribute('data-review','');
       cancel.focus({preventScroll:true});preview.scrollIntoView({block:'nearest'})
    }catch(error){report(error)}
 };
 resume.onclick=()=>{
    if(!pending||preview.hidden)return;
    let where;
    try{where=book.read(pending)}catch(error){report(error);load.focus();return}
    clear();restore(locationLine(where))
 };
 clear();
 return {clear,back}
}

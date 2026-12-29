// The preview shares the original dolly moves. Only the middle of the
// last reel is spliced. Its pictures, prices and captions follow the tape.
import {nightCamera,reel} from './night-camera.js';
import {register} from './timecards.js';
import notes from './night-notes.json';
import {studioChannel} from './edition.js';
import bands from './night-bands.json';
const clamp=x=>Math.max(0,Math.min(1,x));
const footage=(id,start,end)=>({...reel.find(q=>q.id===id),start,end,span:end-start});
const record=[
 {id:'bridge',title:'钢索',sim:31.074,
  from:[-155.692,32.092,-487.461,.595,.077,58],to:[-156.623,32.997,-490.167,.658,.019,52]},
 {...footage('porcelain',0,3),id:'bowl',title:'瓷碗',
  from:[-156.813,32.804,-468.822,2.395,-.133,57],to:[-157.043,32.813,-468.206,2.75,-.149,50]},
 {id:'fare',title:'船铃',sim:16.911,
  from:[47.29,-.908,-9.129,1.154,-.153,52],to:[46.932,-1.042,-10.368,1.702,-.135,46],flat:true}
];
const answers=['这回，我没按下去。','我把这三铢留给了坐早船的人。','我把这三铢留给了夜班的晚饭。'];
const goodbye=['城醒了。桥还在响。','这听起来，像到家了。','这一次，我赶上了。'];
const remind=['〔 钢索上的回声 〕','〔 两只碗叠在一起 〕','〔 开船铃 〕'];
export function storyEdit(order,vote){
 const cut=order.map((index,j)=>{
    const start=78+j*3;
    return {...record[index],start,span:3,end:start+3,index}
 });
 const clips=[...reel.filter(c=>c.end<=74.5),footage('the-window',74.5,76.37),footage('wire',76.37,78),...cut,footage('beyond',87,90)];
 const chapters=[...notes.chapters.filter(([t])=>t<76.37),[76.37,'录音间','voice'],...cut.map(c=>[c.start,c.title,c.id]),[87,'破晓','port']];
 const lines=notes.lines.filter(([t])=>t<78).map(q=>q[0]===55.56?[55.56,58.18,answers[vote]]:q);
 lines.push(...cut.map(c=>[c.start+.16,c.end-.17,
   c.id==='fare'&&vote===1?'〔 一铢的首班船 〕':c.id==='bowl'&&vote===2?'〔 五铢的热汤 〕':remind[c.index]
 ]),[87.31,89.53,goodbye[order.at(-1)]]);
 return {clips,chapters,lines,vote,order:[...order]}
}
export function personalReel(model,clip,audio,order){
 const city=model.scene.userData;
 const fixed=city.ballot.state(),story=storyEdit(order,fixed.result);
 const before={...fixed,result:0,redemption:0,copy:null,boat:5,meal:5,fare:4,bowl:8};
 const tape={bars:new Float32Array(24),running:true,size:3,elapsed:0,state:()=>({order})};
 const ballot={result:0,state:()=>ballot.result?fixed:before};
 const chapter=t=>story.chapters.findLast(q=>q[0]<=t)||story.chapters[0];
 const sheet=t=>story.clips.find(q=>t<q.end)||story.clips.at(-1);
 const code=t=>story.lines.find(q=>t>=q[0]&&t<q[1])?.[2]||'';
 const details=t=>{
    const [start,name,place]=chapter(t),camera=sheet(t);
    return {start,cut:camera.start,name,place,caption:code(t),shot:camera.id,price:t>=57.421?fixed.result:0}
 };
 function show(t,offline=false){
    const camera=sheet(t),q=nightCamera(model,t,camera);
    const shiftBook=register();
    if(camera.id==='forty-seven'){
       const trigger=camera.sim+.343;
       shiftBook.press(2,trigger);shiftBook.run(trigger)
    }
    q.montage={...q.montage,shiftBook};
    ballot.result=t>=57.421?fixed.result:0;tape.elapsed=t;
    for(let i=0;i<24;i++)tape.bars[i]=clip.envelope[Math.floor(t*100)+i-23]||0;
    // No event loop runs during a draw. The real ticket, receiver and
    // original field-tape order are put back even if the renderer throws.
    const actual={ballot:city.ballot,receiver:city.receiver,tape:city.tape};
    try{
       city.ballot=ballot;
       // The console appears at 64.25 seconds, before any splices. For
       // offline frames use the spectrum measured at that point of the mix.
       city.receiver=offline?()=>({levels:bands[Math.round(clamp((t-64)*36/143)*143)],dial:studioChannel}):audio.spectrum;
       city.tape=tape;
       const fade=clamp(t/.72)*clamp((90-t)/.94);
       model.draw(q,q.sim,0,!!q.figure);
       return fade
    }finally{Object.assign(city,actual)}
 }
 return {story,details,show,prices:{fare:fixed.fare,bowl:fixed.bowl}}
}

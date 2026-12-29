// Night Window · 96 BPM, eight bars. Source for both the instrument voice
// and the two wrists on MOTH's stage. Pitches are in semitones (MIDI).
export const recital={title:'Night Window',bpm:96,meter:4};
export const changes=[
 [38,50,53,57,60,64],[41,53,57,60,64,67],[36,48,52,55,59,62],[43,50,53,57,59,64],
 [38,50,53,57,60,64],[34,46,53,57,60,65],[36,48,52,55,59,62],[43,50,53,57,59,64]
];
const lead=[
 [69,72,76,74,72],[72,69,67,69,76],[71,74,76,79,74],[69,71,67,64,67],
 [69,72,76,81,79],[77,76,72,69,65],[67,71,74,79,83],[81,79,76,71,69]
];
const accents=[[0,.77,1.55,2,3.33],[.08,1,1.76,2.54,3.5],[0,.78,1.51,2.34,3.53],[0,1.26,1.76,2.52,3.27]];
export const parts=[[],[]];
for(let i=0;i<8;i++){
 const [bass,l,k,m,h,top]=changes[i];
 const bar=i*4,mel=lead[i],times=accents[i%4];
 for(let [at,notes,dur] of [[0,[l,k,m],1.35],[1.54,[k,m,h],.69],[2.78,[k,m,top],1.19]]){
  parts[0].push({beat:bar+at,notes,dur});
 }
 for(let j=0;j<5;j++)parts[1].push({beat:bar+times[j],notes:[mel[j]],dur:[1.1,.81,.74,1.57,.72][j]});
}
const lane=note=>(note-65)*.0163;
const mean=a=>a.reduce((x,y)=>x+lane(y),0)/a.length;
const ease=t=>(t=Math.max(0,Math.min(t,1)),t*t*(3-2*t));
export function performancePose(t,hand){
 const at=((t*recital.bpm/60)%32+32)%32,score=parts[hand];
 let j=score.findIndex(e=>e.beat>at);
 if(j<0)j=0;
 const prev=score[(j+score.length-1)%score.length],next=score[j];
 const dt=(at-prev.beat+32)%32,to=(next.beat-at+32)%32;
 const slide=ease((.34-to)/.35);
 const x=(1-slide)*mean(prev.notes)+slide*mean(next.notes);
 const h=ease((dt-.16)/.24)*(1-ease((.14-to)/.14));
 return {x:hand?Math.max(.066,x):Math.min(-.066,x),lift:h*(.026+.022*Math.sin(Math.PI*slide)),tap:1-h}
}

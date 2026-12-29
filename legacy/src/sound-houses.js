// Two little neighbourhood recordings. All pitches and both performances live
// here. Cache the struck strings per sample rate, never the listener's choice.
const {sin,PI,max,min,exp,round}=Math,tau=PI*2;
const songs=[
  // The third triplet of the lock bell always lands a little late.
  {name:'窗沿上的雨',tempo:81,notes:[
    [50,57,60,65,69,76,74,69],[46,53,60,65,69,72,69,67],
    [43,50,58,62,69,70,69,62],[45,52,55,62,64,69,72,76],
    [38,50,57,64,65,76,74,77],[41,48,57,60,67,76,72,69],
    [43,50,58,62,65,69,67,62],[50,53,57,60,64,69,65,64]
  ]},
  {name:'桥下的影子',tempo:102,notes:[
    [36,48,55,59,64,67,71,74],[40,47,55,62,66,69,71,67],
    [33,45,55,60,64,76,74,71],[38,45,54,60,62,69,67,62],
    [35,47,55,62,64,67,71,74],[40,50,55,59,64,76,79,78],
    [36,48,55,59,62,76,74,67],[31,43,54,59,62,69,67,62]
  ]}
];
export const sideName=side=>songs[side].name;
export function mixSide(side,rate=24000){
 const song=songs[side],beat=60/song.tempo,N=round((32*beat+2.26)*rate);
 let seed=13473+side*277;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296-.5;
 const left=new Float32Array(N),right=new Float32Array(N);
 const sounds=new Map(),wave=Float32Array.from({length:16384},(_,i)=>sin(tau*i/16384));
 function mallet(key,at,amp,pan,soft=false){
    const id=key+(soft?128:0);
    if(!sounds.has(id)){
       const f=440*2**((key-69)/12),w=f*tau/rate;
       const count=round(rate*(soft?2.91:2.14)),v=new Float32Array(count);
       // Pair of slightly out-of-tune sympathetic strings, a damped plate
       // at the onset and the release of the felt.
       let gain=1,click=1,fast=1;
       const tail=exp(-(soft?1.64:2.1)/rate),fall=exp(-8.4/rate),tap=exp(-112/rate);
       for(let i=0;i<count;i++){
          const u=16384/tau*(w*i+.041*wave[(i*23*16384/(tau*rate))&16383]);
          const fundamental=wave[u&16383]+.46*wave[(u*1.0021+522)&16383];
          const upper=.36*wave[(2.004*u)&16383]+.173*fast*wave[(4.028*u+928)&16383];
          v[i]=(.59*(fundamental+upper*(soft?.43:1))*gain*min(1,i/(rate*(soft?.062:.008)),(count-i)/127)+random()*click*(soft?.01:.171));
          click*=tap;gain*=tail;fast*=fall
       }
       sounds.set(id,v)
    }
    const v=sounds.get(id),start=round(at*rate),l=(1-pan)*amp,r=(1+pan)*amp;
    for(let j=0,n=min(v.length,N-start);j<n;j++){
       left[j+start]+=l*v[j];right[j+start]+=r*v[j]
    }
 }
 const rhythms=side?[[0,0],[1,.83],[2,1.52],[3,2.13],[1,2.78],[4,3.25]]:[[0,0],[1,.64],[2,1.1],[3,1.753],[2,2.52],[4,3.467]];
 for(const [i,bar]of song.notes.entries()){
   const t=.218+4*beat*i;
   for(const [index,b]of rhythms)mallet(bar[index],t+beat*b+.017*random(),index?.104:.148,(index%2?-.126:.11),index<2);
   for(let k=0;k<3;k++){
      const offset=(side?[.276,1.66,2.746]:[.11,1.621,2.903])[k];
      if(i===7&&k===2)continue;
      mallet(bar[5+k],t+beat*offset,.129-k*.009,.241*sin(i+1.376*k));
      if(k===0)mallet(bar[4],t+beat*offset+.052,.057,-.217,true)
   }
   if(side&&i!==7){
     mallet(bar[0],t+beat*2.5,.072,-.1);
     const bpm=beat*rate;
     for(let j=0;j<8;j++){
       const n=round(t*rate+j*.5*bpm+(j%2?bpm*.089:0));
       let previous=0;
       for(let k=0;k<rate*.085;k++){
         const r=random(),a=(r-previous)*(.027+(j%4===2?.065:0))*exp(-k*73/rate);
         left[n+k]+=a;right[n+k]+=a*(j%2?.7:1.17);previous=r
       }
     }
   }
 }
 const a=round(beat*.716*rate),b=round(beat*.534*rate);
 let L=0,R=0,peak=0;
 for(let i=0;i<N;i++){
   L+=.36*((right[i-a]||0)-L);R+=.39*((left[i-b]||0)-R);
   const f=min(1,i/332,(N-i-1)/(rate*.854));
   const hiss=random()*.00161;
   const l=left[i]=(left[i]+.229*L+hiss)*f;
   const r=right[i]=(right[i]+.263*R+hiss)*f;
   peak=max(peak,Math.abs(l),Math.abs(r))
 }
 return {name:song.name,rate,left,right,peak,duration:N/rate}
}

export function houseAudio(ac,output,now){
 const cache=[];
 let live=null;
 function stop(){
   if(!live)return;
   const {tone,out}=live;
   const t=now();
   out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(0,t,.044);
   tone.stop(t+.263);live=null
 }
 function play(side,near){
   stop();
   if(side<0)return;
   if(!cache[side]){
     const {left,right,rate}=mixSide(side);
     const buf=ac.createBuffer(2,left.length,rate);
     buf.copyToChannel(left,0);buf.copyToChannel(right,1);
     cache[side]=buf
   }
   const tone=ac.createBufferSource(),out=ac.createGain();
   tone.buffer=cache[side];tone.connect(out);out.connect(output);out.gain.value=0;
   const at=now()+.029;
   out.gain.setTargetAtTime(.533,at,.104);
   tone.start(at);live={side,at,near,tone,out};
   tone.onended=()=>{if(live?.tone===tone)live=null;tone.disconnect();out.disconnect()}
 }
 function tick(p,place){
   if(live&&(place!=='ground'||p.film||!live.near(p)))stop();
   return !!live
 }
 const read=()=>live?{side:live.side,elapsed:max(0,now()-live.at),length:live.tone.buffer.duration}:{side:-1,elapsed:0,length:0};
 return {stop,play,tick,read}
}

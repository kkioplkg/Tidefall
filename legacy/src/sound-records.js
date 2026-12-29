// Three original eight-bar sides for the listening room. The groove is
// rendered into an in-memory stereo loop, so game FPS never clocks a note.
import {recital,changes,parts} from './moth-score.js';
export const sleeves = [
  {title:'01 · Amber Run', bpm:100, meter:4},
  {title:'02 · Soft Orbit', bpm:72, meter:3},
  {title:'03 · Glass Current', bpm:125, meter:4}
];

// A small wavetable plus reusable instrument samples keep the synthesis
// independent of AudioContext sample rate and external audio files.
const RATE=24000, CYCLE=16384, MASK=CYCLE-1;
let wave;
export function press(ac,side) {
  const {meter,bpm}=side===3?recital:sleeves[side],beat=60/bpm,n=Math.round(8*meter*beat*RATE);
  const left=new Float32Array(n),right=new Float32Array(n),cache=new Map();
  wave??=Float32Array.from({length:CYCLE},(_,i)=>Math.sin(i*2*Math.PI/CYCLE));
  let state=0x314159+17*side;
  const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2147483648-1);
  function patch(kind,key,len){
    const code=kind+':'+key+':'+len;
    if(cache.has(code))return cache.get(code);
    const samples=new Float32Array(Math.round(len*RATE));
    const dp=440*Math.pow(2,(key-69)/12)*CYCLE/RATE;
    let phase=0,env=1,sub=1,tone=1,old=0,lp=0;
    let decay=.33,body=.37,attack=.007,release=.056;
    if(kind==='cloud'){attack=.57;release=.84;decay=5.41}
    if(kind==='bass'){attack=.005;release=.079;decay=.58}
    if(kind==='reed'){attack=.031;release=.14;decay=.64}
    if(kind==='keys'){attack=.008;release=.22;decay=.65}
    if(kind==='prism'){attack=.014;release=.42;decay=1.29;body=.51}
    if(kind==='pulse'){attack=.004;release=.065;decay=.21}
    if(kind==='kick'){attack=.0017;release=.026;decay=.107;body=.028}
    if(kind==='snare'){attack=.0013;release=.023;decay=.061;body=.018}
    if(kind==='hat'){attack=.0009;release=.018;decay=.024;body=.012}
    const a=1/(attack*RATE),r=1/Math.min(len*RATE*.43,release*RATE);
    const ev=Math.exp(-1/(RATE*decay)),et=Math.exp(-1/(RATE*body));
    for(let j=0;j<samples.length;j++){
      let v;
      if(kind==='kick'){
        phase+=(47+122*tone)*CYCLE/RATE;
        v=wave[phase&MASK]+.115*tone*rand();
      }else if(kind==='hat'||kind==='snare'){
        const x=rand(),h=x-old;old=x;
        lp+=.46*(h-lp);
        phase+=(151+64*tone)*CYCLE/RATE;
        v=kind==='hat'?h*.52:.97*lp+.38*wave[phase&MASK]*tone;
      }else if(kind==='cloud'){
        phase+=dp;
        v=.59*wave[phase&MASK]+.32*wave[(phase*1.0037)&MASK]+.22*wave[(phase*2.001)&MASK];
      }else if(kind==='bass'){
        phase+=dp;
        v=wave[phase&MASK]+.32*tone*wave[(phase*2)&MASK]+.15*tone*wave[(phase*3)&MASK];
      }else if(kind==='reed'){
        phase+=dp;
        sub+=4.16*CYCLE/RATE;
        const bend=phase+wave[sub&MASK]*76;
        v=.91*wave[bend&MASK]+.18*wave[(2*bend)&MASK]+.23*wave[(3*bend)&MASK]+.083*wave[(5*bend)&MASK];
      }else{
        phase+=dp;
        const fm=kind==='pulse'?3191:kind==='prism'?1373:755;
        const index=kind==='prism'?2.006:kind==='pulse'?3.004:1.004;
        const bend=phase+fm*tone*wave[(phase*index)&MASK];
        v=wave[bend&MASK]+(.22+.19*tone)*wave[(phase*2.002)&MASK]+.1*tone*wave[(phase*4.031)&MASK];
      }
      samples[j]=v*env*Math.min(1,j*a,(samples.length-j)*r);
      env*=ev;tone*=et;
    }
    cache.set(code,samples);return samples;
  }
  const note=(kind,key,at,duration,strength,pan=0)=>{
    const p=patch(kind,key,duration*beat);
    const l=strength*Math.sqrt(1-pan),r=strength*Math.sqrt(1+pan);
    let i=(Math.round(at*beat*RATE)+n)%n;
    for(let j=0;j<p.length;j++){left[i]+=l*p[j];right[i]+=r*p[j];if(++i===n)i=0}
  };
  const kick=(at,a=1)=>note('kick',0,at,.73,a);
  const snare=(at,a=1)=>note('snare',0,at,.64,a,.09);
  const hat=(at,a,pan)=>note('hat',0,at,.27,a,pan);
  for(let bar=0;bar<8;bar++){
    const t=bar*meter,s=bar%4;
    if(side===3){
      const tones=changes[bar];
      for(let hand=0;hand<2;hand++)for(const e of parts[hand])if(e.beat>=t&&e.beat<t+4){
        for(let i=0;i<e.notes.length;i++)note(hand?'prism':'keys',e.notes[i],e.beat+i*.009,e.dur,hand?.31:.165,hand?.21:-.19);
      }
      for(let j=1;j<5;j++)note('cloud',tones[j],t-.31+j*.019,4.9,.093,j%2?-.46:.46);
      for(const [at,offset,level] of [[0,0,.52],[1.56,12,.214],[2.27,0,.38],[3.5,7,.229]]){
        note('bass',tones[0]+offset,t+at,.717,level);
        kick(t+at,.89*level)
      }
      for(let j=0;j<8;j++)hat(t+j*.5+(j%2?.043:0),j%2?.124:.041,j%2?.56:-.56);
      for(const i of [1,3])snare(t+i+.018,.251);
      if(bar===3||bar===7)note('reed',tones[4]+12,t+2.15,2.57,.115,-.48);
    } else if(side===0){
      // Amber Run. Half-open backbeats and a descending electric melody.
      const chord=[[38,53,57,60,64],[41,52,57,60,65],[36,52,55,59,62],[43,50,55,59,64]][s];
      for(let j=1;j<5;j++)note('keys',chord[j],t+.016*j,2.19,.194,.37*(j%2?1:-1));
      for(let j=0;j<8;j++){
        const at=t+j*.5+(j%2?.028:0);
        const key=chord[0]+([0,0,12,0,0,12,7,12][j]);
        if(j!==3)note('bass',key,at,.425,j%2?.174:.359);
        hat(at+.013,j%2?.222:.097,j%2?.36:-.36);
      }
      for(const q of [0,1.5,2,3.5])kick(t+q,q%1?.48:.76);
      snare(t+1,.58);snare(t+3,.53);
      const lead=[[69,72,76],[77,76,72],[67,71,74],[69,67,64]][s];
      for(let j=0;j<3;j++)note('reed',lead[j],t+[.47,1.75,2.53][j],j===1?.57:1.09,.194,j===1?.25:-.21);
      if(bar>=4)note('keys',chord[4]+12,t+3.26,1.1,.109,.44);
    } else if(side===1){
      // Soft Orbit. Slow waltz, brushed pad and two crossing glass voices.
      const chord=[[38,54,57,61,64],[42,52,57,61,68],[35,50,54,57,64],[43,50,59,62,66]][s];
      for(let j=0;j<5;j++){
        note('cloud',chord[j],t-.41+j*.041,4.85,j===0?.27:.124,[0,-.57,.37,-.31,.61][j]);
      }
      const bells=[[76,81,78],[73,68,76],[74,71,64],[67,71,69]][s];
      for(let j=0;j<3;j++){
        const q=[.09,1.5,2.34][j];
        note('prism',bells[j],t+q,3.29,j===0?.219:.124,j%2?.45:-.31);
        if(bar>=4&&j!==1)note('keys',bells[j]-12,t+q+.83,1.68,.119,.37);
      }
    } else {
      // Glass Current. Syncopated FM stabs and swung sixteenths.
      const arp=[[40,52,59,62,66],[36,55,59,64,67],[43,55,62,66,69],[38,54,57,64,69]][s];
      kick(t,.77);kick(t+.756,.38);kick(t+2.28,.69);kick(t+3.54,.55);
      snare(t+1,.71);snare(t+3,.77);
      if(bar%2)snare(t+2.823,.25);
      for(let j=0;j<16;j++){
        const at=t+j*.25+(j%2?.041:0);
        if(j%4!==0)hat(at,j%4===2?.316:.102,j%2?.44:-.36);
        if([0,2,5,7,8,11,14].includes(j)){
          note('bass',arp[0]+(j===7||j===14?12:0),at,j===8?.602:.355,j%2?.27:.38);
          const k=1+((bar+j*3)%4);
          note('pulse',arp[k]+(j%2?12:0),at+.092,.437,.188,j%2?.44:-.4);
        }
      }
      for(let i=1;i<=4;i++)note('keys',arp[i],t+(bar%2?1.48:.51),.952,.114,i%2?.33:-.47);
      if(s===3)note('reed',69,t+2.24,1.688,.202,-.11);
    }
  }
  // Circular cross-taps wrap tails around the first beat instead of fading
  // the whole master at the loop seam. No live delay lines accumulate.
  const buf=ac.createBuffer(2,n,RATE),L=buf.getChannelData(0),R=buf.getChannelData(1);
  const d1=Math.round(.751*beat*RATE),d2=Math.round(1.343*beat*RATE);
  const wet=side===1?.263:side===2?.166:.104;
  let sum=0;
  for(let i=0;i<n;i++){
    const a=i>=d1?i-d1:i+n-d1,b=i>=d2?i-d2:i+n-d2;
    const l=left[i]+wet*(right[a]+.57*left[b]),r=right[i]+wet*(left[b]+.57*right[a]);
    L[i]=l;R[i]=r;sum+=l*l+r*r;
  }
  const scale=.157/Math.sqrt(sum/(2*n));
  for(let i=0;i<n;i++){
    const l=L[i]*scale,r=R[i]*scale;
    L[i]=l/(1+.71*l*l);R[i]=r/(1+.71*r*r);
  }
  return buf;
}


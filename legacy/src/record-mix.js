// Shared 48 kHz master for the film, the WAV and the optional radio cut.
// The saved edition contains three small indices, no audio or credentials.
import bed from '../assets/score/night-bed.json';
import {master,pcmEnvelope} from './field-sound.js';
const {sin,PI}=Math;
const rate=bed.rate,lead=bed.start*rate;
export function readAudio(track){
 const data=document.getElementById('score-'+track.id)?.textContent;
 if(!data)throw Error('Missing embedded cue '+track.id);
 if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(data).buffer;
 const decoded=atob(data),bytes=new Uint8Array(decoded.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=decoded.charCodeAt(i);
 return bytes.buffer
}
export function assemble(base,order){
 if(order.length!==3||new Set(order).size!==3||!order.every(i=>[0,1,2].includes(i)))throw Error('Incomplete tape');
 const field=master(order),pcm=[];
 const fadeIn=bed.attack*rate,fadeOut=bed.release*rate;
 for(let c=0;c<2;c++){
    const out=base.getChannelData(c).slice(0,bed.seconds*rate);
    if(out.length!==bed.seconds*rate)throw Error('Cannot conform backing');
    for(let i=0;i<field.n;i++){
      const amp=i<fadeIn?sin(i/fadeIn*PI*.5):i>field.n-fadeOut?sin((field.n-i)/fadeOut*PI*.5):1;
      out[lead+i]+=field.pcm[c][i]*amp*bed.gain;
    }
    if(bed.sourceCue){
       // The local district session is a loop. Ease its tail out at the
       // end of a 90 s personal cut, leaving its original buffer intact.
       const fade=Math.round(rate*2.4);
       for(let j=0;j<fade;j++)out[out.length-1-j]*=sin(j/fade*PI*.5);
    }
    pcm.push(out)
 }
 return pcmEnvelope(pcm)
}
export const backing=async()=>{
 // Use the master rate even when the user's device is set to 44.1 kHz.
 const decoder=new OfflineAudioContext(2,1,rate);
 const result=await decoder.decodeAudioData(readAudio({id:bed.sourceCue||'bed'}));
 if(result.sampleRate!==rate||result.numberOfChannels!==2||result.length<bed.seconds*rate)throw Error('Unexpected channel layout');
 return result
};

export const validOrder=v=>Array.isArray(v)&&v.length===3&&[0,1,2].every(j=>v.includes(j));
export async function needle(ctx,order){
 const clip=assemble(await backing(),order);
 const buffer=ctx.createBuffer(2,clip.n,clip.rate);
 for(let i=0;i<2;i++)buffer.copyToChannel(clip.pcm[i],i);
 return buffer
}

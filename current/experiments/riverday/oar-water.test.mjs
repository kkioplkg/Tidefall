// A small AudioNode spy. Full acoustic QA uses OfflineAudioContext outside the game.
import assert from 'node:assert/strict';
import {oarWater} from './oar-water.js';

const sources=[],pan=[],buffers=[];
const param={setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}};
const node=()=>({connect(to){return to},gain:{...param},Q:{},frequency:{...param}});
const c={currentTime:0,createGain:node,
 createBuffer(ch,n,rate){
    assert.equal(ch,1);const samples=new Float32Array(n);buffers.push(samples);
    return {getChannelData:()=>samples,duration:n/rate}
 },
 createBufferSource(){
    const v={...node(),playbackRate:{},start(t,x){this.startAt=t;assert(x>=0&&x<12)},stop(t){this.end=t}};
    sources.push(v);return v
 },
 createStereoPanner(){const p={...node(),pan:{}};pan.push(p.pan);return p}
};
const water=oarWater(c,node());
assert.equal(buffers.length,0);
const s={phase:'lake',spread:1,pull:1,a:0,pan:0,bow:true,tilt:0,
   bladeTips:[{x:-2,y:0,z:0},{x:2,y:0,z:0}]};
function frame(t,l,r,q={}){
 c.currentTime=s.age=t;
 s.bladeTips[0].y=l;s.bladeTips[1].y=r;
 return water.mix(s,q)
}
assert.equal(frame(0,.14,.14),0);
assert.equal(frame(.05,-.04,.14),1);
assert.equal(frame(.05,-.04,.14),0);
assert.equal(frame(.09,-.06,-.02),2);
assert(pan[0].value<-.5&&pan[1].value>.5);
assert.equal(frame(.11,-.06,-.02,{rain:.04}),0);
assert(sources.every(v=>v.end<=.12));
assert.equal(frame(.15,-.06,-.02),0); // no new attack while submerged
s.pan=Math.PI;
assert.equal(frame(.24,.14,.12),0);
assert.equal(frame(.28,-.02,-.02),3);
assert(pan[2].value>.5&&pan[3].value<-.5);
c.currentTime=.31;water.stop();water.stop();
assert(sources.every(v=>v.end<=.32));
assert.equal(frame(.39,-.02,-.02),0);
s.home=true;frame(.43,.14,.14);frame(.48,-.02,-.02);
s.home=false;frame(.52,.14,.14);frame(.58,-.03,-.03,{storm:true});
s.pull=0;frame(.63,.14,.14);frame(.68,-.02,-.02);
s.pull=1;frame(.71,.14,.14);frame(1.3,-.02,-.02);
assert.equal(sources.length,4);
assert.equal(buffers.length,8);
for(const b of buffers){
 assert.ok(b.some(v=>Math.abs(v)>.02)&&b.every(v=>Math.abs(v)<1));
 assert.ok(b.subarray(-240).every(v=>v===0))
}
console.log('MINNOW catches, gaze, mute, weather and return OK')

// Night Window / Two Banks. The same 36 bars play in the real-time tour
// and the film. A worker runs the instrument bank, never the render loop.
import {press} from './sound-records.js';
import {changes,recital} from './moth-score.js';
export function mixReel(rate=24000){
 const {PI,floor,round,sin,cos,min,max,abs,exp,tanh,sqrt}=Math;
 const beat=60/recital.bpm,bar=4*beat,seconds=bar*36,n=round(rate*seconds);
 const L=new Float32Array(n),R=new Float32Array(n),tau=PI*2;
 let state=845572;
 const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2147483648-1);
 const clamp=x=>x<0?0:x>1?1:x;
 const ease=x=>(x=clamp(x),x*x*(3-2*x));
 const cycle=16384,tab=Float32Array.from({length:cycle},(_,i)=>sin(tau*i/cycle)),wave=x=>tab[(x|0)&16383];
 const hz=k=>440*2**((k-69)/12);
 // The sustained voices separate into a wide stereo pair at high register.
 function voice(kind,key,start,dur,volume,pan=0){
   const k0=round(start*rate),end=min(n,round((start+dur)*rate));
   const bell=kind==='bell',piano=kind==='felt',pad=kind==='pad',bass=kind==='sub',pluck=kind==='pulse';
   const f=hz(key)*cycle/rate,slip=f*(bass?.00036:piano?.00082:pad?.0023:.00132);
   const attack=pad?.88:bass?.076:bell?.022:piano?.005:.01;
   const tail=pad?1.58:bass?.291:pluck?.209:.57;
   const l=volume*sqrt(1-pan),r=volume*sqrt(1+pan);
   const w=cycle/rate,vary=.25*random();
   const decay=exp(-(pad?0:bass?.354:piano?.997:bell?1.31:5.073)/rate);
   let env=1;
   for(let i=max(k0,0);i<end;i++){
     const j=i-k0,t=j/rate,a=env*min(1,t/attack)*min(1,(dur-t)/tail);
     env*=decay;
     let p=f*j,wide=slip*j;
     const pulse=wave(.197*j*w+pan*8192);
     let mono,cross;
     if(pad){
       p+=164*wave(.366*j*w+vary*cycle);
       mono=.52*wave(p)+.133*wave(2*p+553*pulse)+.062*wave(3*p+1307*pulse)+.044*wave(4*p);
       cross=.43+.064*pulse;
     }else if(bass){
       mono=.76*wave(p)+.247*wave(2*p)+.079*wave(3*p);
       cross=.09;
     }else if(piano){
       mono=.612*wave(p)+.246*wave(2.001*p)+.156*wave(3.002*p)+env*(.108*wave(4.01*p)+.069*wave(5.017*p));
       mono+=max(0,1-t*33)*random()*.028;cross=.246
     }else{
       const fm=bell?wave(2.003*p):wave(1.002*p);
       mono=.6*wave(p+1697*fm*env)+.23*wave(p*1.999)+env*(.127*wave(3*p)+.106*wave(4.008*p));
       cross=.245;
     }
     L[i]+=l*a*(mono+cross*wave(p-wide));
     R[i]+=r*a*(mono+cross*wave(p+wide+152));
   }
 }
 function drum(type,at,volume,pan=0){
   const kick=type===0,snare=type===1,duration=kick?.417:snare?.302:.143;
   const start=round(at*rate),end=min(n,start+round(rate*duration));
   let lo=0,hi=0;
   for(let i=start;i<end;i++){
     const t=(i-start)/rate,q=random();lo+=.238*(q-lo);hi+=.719*(q-hi);
     const drum=kick?sin(tau*(49*t+2.15*(1-exp(-34*t))))*exp(-11.24*t):
        snare?(1.69*(hi-lo)+.5*sin(tau*(152*t+.75*(1-exp(-19*t))))*exp(-23*t))*exp(-15.034*t):
        (q-hi)*exp(-34*t);
     const v=volume*drum*min(1,t*780,(duration-t)*40);
     L[i]+=v*(1-pan);R[i]+=v*(1+pan)
   }
 }
 // A low D returns after the last exterior. Each arc has its own voicing.
 const reprise=[
  [34,46,53,57,60,65],[36,48,52,55,59,62],[38,50,53,57,60,64],[41,48,53,57,60,65],
  [34,46,53,57,60,65],[36,48,52,55,59,62],[38,50,53,57,60,64],[38,50,53,57,62,64],
  [34,46,53,57,60,65],[36,48,52,55,59,62],[38,50,53,57,60,64],[38,50,53,57,60,64]
 ];
 for(let i=0;i<36;i++){
   const chord=i<24?changes[i%8]:reprise[i-24],t=i*bar;
   const club=i>=8&&i<12,flight=i>=18&&i<26;
   const strength=club?.22:flight?1.1:i<4?.78:i>=32?.83:.94;
   voice('sub',chord[0]-(chord[0]>40?12:0),t-.023,bar+.226,.087*strength);
   for(const j of [1,2,3,4,5]){
     const trans=j===1&&i%4===3?12:0;
     voice('pad',chord[j]+trans,t-.68+(j%3)*.104,bar+1.98,(.036-(j-1)*.0016)*strength,[0,-.26,.36,-.56,.21,.53][j]);
   }
   if((i>=4&&i<8)||(i>=12&&i<27)){
      const climb=i===17||i===18,level=flight?1:i<8?.44:.65;
      const arp=i%2?[2,3,4,3,5,3,2,4]:[1,3,5,2,3,4,5,4];
      for(let j=0;j<8;j++){
        const st=t+j*.5*beat;
        const vol=level*(.024+.011*cos(PI*j*.5));
        voice('pulse',chord[arp[j]]+(j%4===0?0:12),st,.72,vol,.43*sin(1.31*j+i));
        if(climb||flight)drum(2,st+.02,j%2?.115:.057,j%2?.51:-.51);
      }
      if(i>=12&&i!==17){
         drum(0,t,.154*level);
         drum(0,t+beat*(i%2?2.55:2),.103*level);
         for(let off of [1,3])drum(1,t+beat*off+.013,.075*level,-.117);
         if(flight)drum(0,t+beat*1.55,.062);
      }
   }
 }
 // The melodic cell from the keyboard solo returns on felt piano in Lumen.
 const cues=[
  [0,.85,[69,null,72,null,76,74,null,69]],[2,.78,[71,null,74,76,null,71,69,null]],
  [4,.57,[69,72,76,null,77,null,76,72]],[6,.62,[67,71,null,74,76,null,71,67]],
  [12,.88,[69,null,72,null,77,76,72,null]],[14,.76,[67,71,74,null,76,71,69,67]],
  [16,.89,[69,null,72,null,76,null,77,79]],[18,1,[79,null,76,74,71,null,69,67]],
  [20,1.15,[81,null,76,null,77,76,72,null]],[22,1.26,[79,76,74,null,76,null,71,67]],
  [24,1.07,[77,null,76,72,71,null,67,64]],[26,.87,[69,null,76,74,72,null,69,null]],
  [28,.93,[65,69,72,null,76,null,74,71]],[30,1,[69,72,76,null,74,72,69,null]],
  [32,.82,[77,null,76,null,74,71,67,null]],[34,.94,[69,72,76,null,74,null,null,null]]
 ];
 for(const [barNo,vol,part] of cues)part.forEach((key,j)=>{
   if(!key)return;
   const t=barNo*bar+j*beat+(j%2?.016:0)+.018;
   const piano=barNo>=26&&barNo<=32;
   voice(piano?'felt':'bell',key,t,3.55,vol*(piano?.079:.054),sin(j+barNo)*.184);
   if(barNo>=18&&barNo<26)voice('pad',key-12,t-.163,2.18,.051,-.29);
   if(j===2&&barNo%4===0)voice('bell',key+12,t+beat*.75,2.43,.016,.55);
 });
 for(const [j,key] of [50,57,64,69,76].entries())voice('felt',key,85+j*.096,4.44,.048,-.38+j*.157);

 // At the club, use the actual eight-bar take played in the game. The
 // door opens the filter and does not restart the band at the cut.
 const mock={createBuffer(ch,length,sampleRate){
   const a=Array.from({length:ch},()=>new Float32Array(length));
   return {length,sampleRate,getChannelData:i=>a[i]};
 }};
 const tape=press(mock,3),a=tape.getChannelData(0),b=tape.getChannelData(1);
 const leftTap=round(.75*beat*rate),rightTap=round(1.25*beat*rate);
 const leftRoom=round(.089*rate),rightRoom=round(.137*rate);
 const bed=(t,begin,end,up=.64,down=.88)=>ease((t-begin)/up)*ease((end-t)/down);
 const pass=(t,center,scale)=>1/(1+((t-center)/scale)**2);
 // Subtle pressure changes and a curved Doppler sweep at the platform,
 // then a four-engine chord on the lift and the leading edge of the hull.
 let aL=0,aR=0,dL=0,dR=0,cL=0,cR=0,mL=0,mR=0,motor=0,rail=0,wind=0,volume=0;
 for(let i=0;i<n;i++){
    const t=i/rate;
    if(i>=leftTap)L[i]+=.19*R[i-leftTap];
    if(i>=rightTap)R[i]+=.175*L[i-rightTap];
    if(i>=rightRoom){L[i]+=.103*L[i-leftRoom];R[i]+=.107*R[i-rightRoom]}
    if(t>17&&t<32.5){
      const tap=(t*tape.sampleRate)%tape.length,j=floor(tap),k=(j+1)%tape.length,f=tap-j;
      const open=ease((t-19.85)/2.38);
      const gain=bed(t,17.2,32.5,4.55,2.68)*(.404+.281*open);
      const filter=1-exp(-tau*(420+11000*open)/rate);
      mL+=filter*(a[j]+f*(a[k]-a[j])-mL);
      mR+=filter*(b[j]+f*(b[k]-b[j])-mR);
      L[i]+=gain*mL;R[i]+=gain*mR;
    }
    const water=bed(t,-1.2,13.7,1.66,3.25)+bed(t,83.76,91,2.8,1);
    const swell=.646+.224*wave(t*.182*cycle)+.117*wave(t*.53*cycle);
    const train=bed(t,29.2,40.76,.99,1.2),platform=pass(t,30.7,.94);
    const ship=bed(t,43.7,65.97,3.02,1.38),engine=ship*(.72+.28*sin(t*2.94)),passby=pass(t,54.76,.54);
    const speed=1-ease((t-30.85)/3.88)+ease((t-34.55)/.413);
    const lift=bed(t,44.56,50.1,2.46,2.31);
    const jet=bed(t,49.18,65.41,1.1,1.74);
    motor+=(58.3+18.7*lift+28.9*jet+sin(.4*t))*cycle/rate;
    rail+=(77+51*speed+41*platform)*cycle/rate;
    wind+=(137+27*passby+28*jet)*cycle/rate;
    const run=ship*(.022*wave(motor)+.012*wave(motor*2.013)+.005*wave(wind*2.006));
    const line=train*(.011+.027*speed)*(.66*wave(rail)+.34*wave(rail*2.005));
    const wide=(.019+.246*engine+.21*platform+.198*passby+.162*lift+.073*water*swell);
    const breath=.007+.077*water*swell+.035*train*speed+.016*jet;
    const d=24000/rate;
    const w1=random(),w2=random();
    aL+=d*.074*(w1-aL);aR+=d*.077*(w2-aR);
    cL+=d*.019*(aL-cL);cR+=d*.019*(aR-cR);
    dL+=d*.37*(w1-dL);dR+=d*.36*(w2-dR);
    const atten=sqrt(d);
    const preL=L[i]+run+line+((aL-cL)*wide+(dL-aL)*breath)/atten;
    const preR=R[i]+run+line+((aR-cR)*wide+(dR-aR)*breath)/atten;
    const master=.913*ease(t/.81)*ease((seconds-t)/2.3);
    const peak=max(abs(preL),abs(preR));
    volume+=((peak>volume?148:7)/rate)*(peak-volume);
    const gain=1.83/(1+max(0,volume-.25)*1.01);
    L[i]=master*tanh(preL*gain);
    R[i]=master*tanh(preR*gain);
 }
 return {L,R,rate,seconds};
}

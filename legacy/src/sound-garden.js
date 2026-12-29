const clamp=(x,l,h)=>Math.max(l,Math.min(x,h));
const tones=[523.251,659.255,783.991];
export function gardenScore({note,bell,rustle}){
 let run=null;
 function start(kind,id,t){
   const cues=[];
   const add=(dt,play)=>cues.push([dt,play]);
   const key=tones[id],press=kind==='press'||kind==='key'||kind==='gift';
   if(press){
     add(0,(a,p,v)=>{
       note(498,.022*v,.11,a,p,308,.002);
       rustle(1517,2.7,.147*v,.092,a,p);
       note(key*1.5,.026*v,.314,a+.065,p,key*1.47,.008)
     });
     if(kind==='press'){
       for(let i=0;i<8;i++)add(.09+i*.062,(a,p,v)=>{
         note((263+i*19),.021*v,.116,a,p,211,.002);
         rustle(914+240*i,.92,.059*v,.124,a,p,.003)
       });
       add(.27,(a,p,v)=>rustle(3377,.81,.106*v,.513,a,p,.102));
       add(.78,(a,p,v)=>{
         note(164,.066*v,.219,a,p,95,.006);
         rustle(248,.79,.23*v,.156,a,p);
         bell(key,.034*v,a+.096,p)
       });
       add(1.604,(a,p,v)=>rustle(3688,1.21,.089*v,.367,a,p,.043))
     }
     if(kind==='gift')for(let i=0;i<5;i++){
       add(.22+i*.212,(a,p,v)=>bell([392,523.25,659.25,783.99,1046.5][i],.038*v,a,p*.51+i*.24-.51))
     }
   }else{
     const start=kind==='again'?1.177:2.391;
     if(kind==='sow'){
       add(0,(a,p,v)=>rustle(716,.86,.166*v,.377,a,p,.036));
       for(let i=0;i<3;i++)add(.287+i*.181,(a,p,v)=>note(1276+i*164,.034*v,.22,a,p,704,.004));
       add(.442,(a,p,v)=>rustle(2849,.89,.071*v,1.395,a,p,.323))
     }
     for(let i=0;i<9;i++){
       const at=start+Math.pow(i*.441,1.103);
       add(at,(a,p,v)=>{
          const tune=[key,key*1.497,1046.5,783.99,659.25,523.25,880,1046.5,key][i];
          bell(tune,.033*v*(i===0?1.42:1),a,clamp(p+.313*Math.sin(i*2.399),-.83,.83));
          if(i<6)rustle(2246+i*316,1.321,.051*v,.475,a,p,.143)
       })
     }
   }
   run={cues,start:t,x:press?-154.961:-142.842-.958*id,i:0};
 }
 function tick(p,t,at,loc){
   if(!run||p.film)return;
   const {cues,start,x}=run,age=t-start;
   if(age<-.1||age>8||loc!=='ground'){run=null;return}
   const dx=x-p.x,dz=-396.05-p.z,d=Math.hypot(dx,dz);
   const pan=clamp((dx*Math.cos(p.a)-dz*Math.sin(p.a))/Math.max(3,d),-.91,.91);
   const amp=1/(1+(d/7.36)**2)*clamp((29-d)*.125,0,1);
   while(run.i<cues.length&&cues[run.i][0]<age+.046){
     const [sec,fn]=cues[run.i++];
     if(amp>.003&&age-sec<.159)fn(at+Math.max(.001,sec-age),pan,amp)
   }
   if(run.i===cues.length)run=null
 }
 return {start,tick,clear:()=>{run=null}}
}

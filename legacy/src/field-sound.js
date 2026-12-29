// An entirely local collection of physical sound sketches. This does not
// request an input device. The exact PCM used for the lamp bank also
// travels into the downloadable stereo master.
const rate=48000,samples=rate*3,TAU=2*Math.PI;
const {sin,cos,exp,abs,min,max,sqrt,pow}=Math;
export const soundStops=[
 {id:'bridge',label:'钢索',title:'蓝塔八层连桥',place:'bridge',cue:'桥上传来远车声'},
 {id:'bowl',label:'瓷碗',title:'蓝塔热餐窗',place:'bowl',cue:'两只碗轻轻叠了一下'},
 {id:'fare',label:'船铃',title:'旧港票亭',place:'fare',cue:'开船前的两声铃'}
];
const library=new Map();
function sketch(code){
 if(library.has(code))return library.get(code);
 const channels=[new Float32Array(samples),new Float32Array(samples)];
 let seed=123871+2411*code;
 const noise=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648-1);
 const pan=(i,s,p)=>{
   channels[0][i]+=sqrt((1-p)*.5)*s;channels[1][i]+=sqrt((1+p)*.5)*s
 };
 function resonator(t,metal,p,partial,k=1){
    const start=t*rate|0;
    for(let [freq,duration,volume] of partial){
      const end=min(samples,start+Math.floor(rate*duration*6.919)),w=TAU*freq*k/rate;
      const detune=1+(noise()*.8+.5)*.00089;
      const decay=exp(-1/(rate*duration)),hit=exp(-1/(rate*.00263));
      let q=1,a=1,v=0,vel=0;
      const fundamental=2*cos(w),loss=.99993;
      for(let j=0;j<end-start;j++){
        const strike=j<104?noise()*exp(-j*.0263)*w:0;
        const x=(fundamental*v-vel+strike)*loss;
        vel=v;v=x;
        const y=code===1?.45*sin(j*w)+.217*sin(j*w*detune)+.204*x:.77*sin(j*w)+.23*sin(j*w*detune)+.112*x;
        pan(j+start,y*q*(1-a)*volume*metal,p);
        q*=decay;a*=hit
      }
    }
 }
 const china=[[236,.013,.224],[652,.026,.223],[1227,.051,.277],[2172,.039,.211],[3139,.034,.139],[4711,.044,.112],[6389,.018,.097]];
 const bowl=[[283,.017,.196],[433,.031,.311],[861,.092,.184],[1480,.161,.143],[2592,.048,.176],[4234,.054,.137]];
 const bell=[[294,.762,.326],[587,.934,.25],[881.3,.738,.247],[1215,.66,.121],[1559,.31,.164],[2033,.24,.11],[2620,.14,.063],[4424,.047,.062]];
 let fr=0,rolling=0,wind=0,drum=0,ash=0,chain=0;
 for(let i=0;i<samples;i++){
   const t=i/rate,n=noise(),u=t-1.34,d=Math.sqrt(u*u+.114);
   fr+=.351*(n-fr);rolling+=.039*(fr-rolling);wind+=.009*(rolling-wind);
   drum+=.00324*(wind-drum);ash+=.182*(n-ash);chain+=.0049*(noise()-chain);
   const space=wind-drum;
   if(code===0){
     // Distant contact on a bridge joint and a commuter pod moving left to right.
     const h=.312/d,phase=TAU*87*(t-.0741*d);
     const c=sin(phase)+.31*sin(2*phase+.19)+.253*sin(4.1*phase);
     const thrum=sin(t*TAU*49.27)*.046+sin(t*TAU*98.54)*.013;
     pan(i,(.263*c+1.869*space+.441*rolling+.051*ash)*h,.887*u/d);pan(i,thrum+.843*chain,-.234)
   }else if(code===1){
     const burst=exp(-((t-.592)**2)*26)+.659*exp(-((t-1.96)**2)*91);
     const boil=(fr-rolling)*(.015+.084*burst)+rolling*.156+space*.114;
     pan(i,boil+(.021+.388*burst)*sin(76*TAU*t)*drum,-.529);
     pan(i,.041*(1+.51*burst)*ash+.031*sin(t*TAU*116.317)*(.49+burst),.661)
   }else{
     const surf=.47+.24*sin(t*4.917)+.19*cos(t*1.184);
     pan(i,(1.41*space+.322*rolling+.076*ash)*surf,-.601);
     pan(i,.634*chain+.052*sin(TAU*(t*64.22+.076*cos(t*4.23))),.381)
   }
 }
 if(code===0){
   for(let i=0;i<5;i++){
     const t=.234+i*.554,p=(i-2)*.316,a=.126+.35*exp(-abs(i-2));
     for(const dt of [0,.067])resonator(t+dt,a,p,[[96,.101,.551],[142,.104,.337],[386,.053,.174],[294,.334,.109]],1+noise()*.03)
   }
   resonator(.776,.431,-.409,[[73.5,1.07,.31],[147.2,.526,.256],[296.3,.47,.116],[589,.131,.063]])
 }else if(code===1){
   resonator(.319,.148,.226,china,1.246);
   resonator(.397,.096,.217,china,1.19);
   resonator(.695,.379,.349,china,.973);
   resonator(.791,.218,.316,bowl,.97);
   resonator(1.208,.671,-.158,bowl);
   resonator(1.243,.521,-.088,china,.94);
   resonator(1.389,.272,-.18,bowl,.99);
   resonator(1.982,.223,-.396,china,.794);
   resonator(2.168,.45,-.341,bowl,1.24);
   resonator(2.271,.309,-.362,china,1.087)
 }else{
   resonator(.237,.481,.342,bell,.996);
   resonator(.979,.629,.392,bell,1.009);
   for(let i=0;i<8;i++)resonator(.13+i*.309+noise()*.076,.05+abs(noise())*.057,noise()*.651,[[640,.047,.083],[244,.09,.32],[891,.033,.125]],1.21+.56*noise())
 }
 // Early reflections and a lightly damped, stereo return.
 for(const [ch,s] of channels.entries()){
   const a=ch?1707:2089,b=ch?3401:4339,c=ch?6089:6983;
   let tail=0;const decay=code===1?.17:.264;
   for(let i=0;i<samples;i++){
     const l=(s[i-a]||0)*.23+(s[i-b]||0)*.171+(s[i-c]||0)*decay;
     tail+=.362*(l-tail);
     const dry=s[i]+tail;
     s[i]=Math.tanh(dry*1.314)*min(1,i/2251,(samples-1-i)/(code===2?12531:7101))
   }
 }
 let rms=0,peak=0;
 for(const s of channels)for(const v of s){rms+=v*v;peak=max(peak,abs(v))}
 const gain=min(.8/peak,(code===1?.059:.086)/sqrt(rms/(samples*2)));
 for(const s of channels)for(let i=0;i<samples;i++)s[i]*=gain;
 library.set(code,channels);return channels
}
export function master(cues){
 const n=cues.length*samples;
 const pcm=[new Float32Array(n),new Float32Array(n)];
 for(const [k,code] of cues.entries()){
    const a=sketch(code);for(let c=0;c<2;c++)pcm[c].set(a[c],k*samples)
 }
 return pcmEnvelope(pcm)
}
export function pcmEnvelope(pcm){
 const n=pcm[0].length;
 const envelope=new Float32Array(Math.ceil(n/(rate/100)));
 for(let i=0;i<envelope.length;i++){
    let level=0;
    for(let j=i*480;j<(i+1)*480;j++)level+=pcm[0][j]**2+pcm[1][j]**2;
    envelope[i]=min(1,pow(level/959,.272)*2.416)
 }
 return {pcm,n,rate,envelope}
}
export function tapeBytes(cues){
 return pcmBytes(master(cues))
}
export function pcmBytes({n,pcm}){
 const bytes=new Uint8Array(n*4+44),v=new DataView(bytes.buffer);
 const str=(offset,t)=>{for(let i=0;i<t.length;i++)v.setUint8(offset+i,t.charCodeAt(i))};
 const short=(i,x)=>v.setInt16(i,x,true),uint=(i,x)=>v.setUint32(i,x,true);
 str(0,'RIFF');uint(4,bytes.length-8);str(8,'WAVE');str(12,'fmt ');uint(16,16);
 short(20,1);short(22,2);uint(24,rate);uint(28,rate*4);short(32,4);short(34,16);
 str(36,'data');uint(40,4*n);
 for(let i=0;i<n;i++){
    short(44+i*4,Math.round(pcm[0][i]*32767));short(46+i*4,Math.round(pcm[1][i]*32767))
 }
 return bytes
}

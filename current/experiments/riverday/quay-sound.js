// A short sound-effects study for the listening bench. Waterfront wash,
// wheels on two bridge joints, two bowls, the last mooring bell. No score,
// sample files, microphone or network access. Generate once per listener.
export const seconds=9;
const {PI,sin,cos,exp,sqrt,abs,min,max}=Math;
const tau=2*PI;
export function quayTake(rate=24000){
 const n=seconds*rate,L=new Float32Array(n),R=new Float32Array(n);
 let seed=53721;
 const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
 const fade=t=>min(1,max(0,t));
 function add(i,u,gain,pan){
    const s=u*gain;
    L[i]+=s*sqrt(.5-.5*pan);
    R[i]+=s*sqrt(.5+.5*pan)
 }
 // Resonances are inharmonic and die away independently. The second
 // object damps the first on contact.
 function impact(at,pan,power,duration,modes){
    const start=Math.round(at*rate),end=min(n,start+Math.round(duration*rate));
    for(let [f,w,k]of modes){
       const drag=exp(-1/(k*rate)),a=drag*cos(tau*f/rate),b=drag*sin(tau*f/rate);
       let x=1,y=0;
       for(let i=start;i<end;i++){
          const v=x*a-y*b;y=x*b+y*a;x=v;
          const gain=min(1,(i-start)/22,(end-i)/115);
          add(i,y,w*power*gain,pan)
       }
    }
    for(let i=start;i<min(end,start+rate*.042);i++){
       add(i,noise(),.213*power*exp(-(i-start)/(rate*.0067)),pan)
    }
 }
 let wash=0,wind=0,rumble=0,steam=0,aft=0,close=0,broad=0;
 const ring=new Float32Array(1024);
 for(let i=0;i<n;i++){
    const t=i/rate,u=noise(),b=noise();
    wind+=.049*(u-wind);wash+=.212*(u-wash);aft+=.118*(b-aft);
    close+=.042*(b-close);broad+=.009*(b-broad);
    const wave=(.54+.21*sin(2.57*t+1.2*sin(1.335*t))+.19*sin(5.57*t));
    const shore=(.039+.055*wave)*(wash-wind)+wind*.042;
    ring[i&1023]=shore;
    L[i]+=shore+.013*broad;
    R[i]+=.61*ring[(i-361)&1023]+.074*(aft-close)*wave+.022*close;
    // The car moves away across the listener, leaving a soft low tail.
    const p=(t-2.33)*1.27,range=sqrt(1+p*p),pan=.83*p/range;
    const motion=fade((t-.22)/.631)/(1+p*p*.36);
    rumble+=.025*(wind-rumble);steam+=.18*(u-steam);
    add(i,(.232*rumble+.151*wind+.017*(steam-wash)+.046*close),motion,pan);
    const r=.38*sin(t*10.31)+.62*sin(t*11.71);
    add(i,rumble,.139*motion*(1+.194*r),pan)
 }
 for(let [t,pan,k]of [[1.338,-.69,.48],[1.44,-.66,.352],[2.249,.036,.638],[2.356,.058,.43],
    [2.879,.512,.707],[2.991,.561,.355],[3.736,.706,.36],[3.843,.777,.316]]){
    impact(t,pan,k,.413,[[94,.113,.057],[146,.056,.079],[341,.051,.032],[710,.021,.022],[1673,.019,.014]])
 }
 const pottery=[[618,.376,.067],[1083,.35,.138],[1874,.259,.087],[3237,.226,.039],[3991,.12,.102]];
 impact(4.262,-.462,.112,.477,pottery);
 impact(4.403,-.428,.188,.757,pottery.map(([f,w,k])=>[f*.974,w,k]));
 impact(4.648,-.408,.076,.318,[[158,.322,.041],[211,.24,.061],[1287,.21,.039]]);
 // One cast bell and its reflection under the span.
 const brass=[[361,.275,.573],[721,.39,.49],[886,.317,.53],[1517,.126,.273],[1955,.161,.182],[2866,.117,.196],[4509,.083,.076]];
 impact(6.226,.462,.154,2.65,brass);
 impact(6.324,-.24,.037,2.477,brass);
 impact(6.451,-.612,.018,2.28,brass.slice(0,4));
 let peak=.001;
 const v=new Float32Array(rate*2);
 for(let i=0;i<n;i++){
    // A little of the concrete abutment returns from the other bank.
    const gain=fade(i/(.175*rate))*fade((n-1-i)/(.522*rate));
    const a=(L[i]+.17*v[(i+v.length-1736)%v.length])*gain;
    const b=(R[i]+.214*v[(i+v.length-1083)%v.length])*gain;
    v[i%v.length]=(L[i]+R[i])*.5;
    L[i]=a;R[i]=b;peak=max(peak,abs(a),abs(b))
 }
 for(let i=0;i<n;i++){L[i]*=.439/peak;R[i]*=.439/peak}
 return [L,R]
}

// Use the game's existing master fader. Muting, leaving the room and
// returning to the title all stop this copy of the take.
export function listening(c,out){
 let saved,voice;
 const rate=24000;
 function stop(){
    if(!voice)return;
    const now=c.currentTime,{node,level}=voice;
    level.gain.cancelScheduledValues(now);
    level.gain.setTargetAtTime(0,now,.017);
    node.stop(now+.102);voice=null
 }
 function play(space){
    stop();
    if(!saved){
       const channels=quayTake(rate);
       saved=c.createBuffer(2,seconds*rate,rate);
       channels.forEach((v,k)=>saved.copyToChannel(v,k))
    }
    const node=c.createBufferSource(),level=c.createGain();
    node.buffer=saved;node.connect(level).connect(out);
    level.gain.value=.551;
    const now=c.currentTime;
    voice={node,level,space,now};
    node.onended=()=>{
       node.disconnect();level.disconnect();
       if(voice?.node===node)voice=null
    };
    node.start(now)
 }
 return {play,stop,
    check(place){if(voice&&place!==voice.space)stop()},
    get elapsed(){return voice?min(seconds,c.currentTime-voice.now):-1}
 }
}

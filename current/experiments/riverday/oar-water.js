// The first splash pushes a little air underwater. Short irregular bubble
// bursts run behind the initial wash. Each cached voice has its own seed.
function spray(c,id){
 const rate=24000,n=rate*.45,tau=2*Math.PI;
 const samples=c.createBuffer(1,n,rate),data=samples.getChannelData(0);
 let seed=7714+id*4789;
 function rnd(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}

 let deep=0,body=0,fizz=0;
 const decay=6+rnd()*3.8;
 const grain=.095+rnd()*.113,roll=5.14+rnd()*3.66;
 // A widening entry, then a softer crest as water rolls over the edge.
 for(let i=0;i<rate*.378;i++){
    const t=i/rate,noise=rnd()-.5;
    deep+=.04*(noise-deep);body+=grain*(noise-body);fizz+=.56*(noise-fizz);
    const wet=(1-Math.exp(-t*59))*Math.exp(-t*decay);
    const rush=t<.027?0:Math.sin(Math.min(1,(t-.027)*roll)*Math.PI)**2;
    data[i]=((body-deep)*(.562*wet+.165*rush)+(fizz-body)*(.028*wet+.033*rush))*Math.min(1,(.378-t)*74)
 }
 // A loosely scattered trail: different radii and lifetimes.
 for(let i=0;i<143;i++){
    const t=.011+(.294*rnd()**1.384);
    const hz=(161+2214*rnd()**2.43)*(1+1.06*t);
    const decay=(117+hz*.087)*(.73+.57*rnd());
    const power=(.022+.049*rnd())*(1.064-t*2.02);
    const start=Math.floor(t*rate),count=Math.min(n-start,Math.floor(7*rate/decay));
    let phase=0;
    for(let j=0;j<count;j++){
       const x=j/rate;
       phase+=tau*hz*(1+5.92*x)/rate;
       data[start+j]+=power*Math.sin(phase)*(1-Math.exp(-1300*x))*Math.exp(-x*decay)
    }
 }
 return samples
}

export function oarWater(c,out){
 const {min,max,sin,cos,hypot,sqrt}=Math;
 const dry=[false,false],height=[0,0],last=[-1,-1],voice=[null,null];
 let age=-1,seed=9721,warm=0;
 const prints=[];
 function next(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 function stop(){
    if(age<0)return;
    age=-1;
    const t=c.currentTime;
    for(let k=0;k<2;k++){
       const v=voice[k];
       if(v&&v.end>t){
          v.gate.gain.setValueAtTime(v.level,t);
          v.gate.gain.linearRampToValueAtTime(0,t+.007);
          v.src.stop(t+.009)
       }
       voice[k]=null
    }
 }
 function catchWater(k,s,pt,slope){
    const t=c.currentTime,a=s.a+s.pan,r=s.bow?.656:-6.989;
    const d=hypot(pt.x+r*sin(a),pt.z+r*cos(a),s.bow?1.302:2.396+max(0,-s.tilt)*3.931);
    const force=min(1,slope*.65),reach=min(1,sqrt(2.6/d));
    const level=.129*(.19+.81*force)*(.52+.48*s.pull)*reach*(.93+.14*next());
    const src=c.createBufferSource(),gate=c.createGain();
    const pan=c.createStereoPanner?.();
    src.playbackRate.value=.962+.083*next();
    const id=Math.floor(8*next());
    src.buffer=(prints[id]??=spray(c,id));
    gate.gain.value=level;
    if(pan){
       pan.pan.value=max(-.87,min(.87,.92*(pt.x*cos(a)-pt.z*sin(a))/d));
       gate.connect(pan).connect(out)
    }else gate.connect(out);
    src.connect(gate);
    voice[k]={src,gate,end:t+.417,level};
    src.onended=()=>{
       src.disconnect();gate.disconnect();pan?.disconnect();
       if(voice[k]?.src===src)voice[k]=null
    };
    src.start(t,0);src.stop(t+.417)
 }
 function mix(s,q){
    // Let the boat warm one sound per frame while slipping its moorings.
    if(s&&warm<8){prints[warm]??=spray(c,warm);warm++}
    if(!s?.bladeTips||s.phase!=='lake'||s.home||s.safe||s.spread<.93||s.pull<.17||q.storm||q.rain>.0018){
       stop();return 0
    }
    const dt=s.age-age;
    if(age<0||dt<0||dt>.3){
       stop();age=s.age;
       for(let k=0;k<2;k++){
          height[k]=s.bladeTips[k].y;dry[k]=height[k]>.05;last[k]=-1
       }
       return 0
    }
    if(!dt)return 0;
    age=s.age;
    let hits=0;
    for(let k=0;k<2;k++){
       const pt=s.bladeTips[k];
       if(pt.y>.05)dry[k]=true;
       if(dry[k]&&pt.y<=0){
          dry[k]=false;
          if(age-last[k]>.42){
             catchWater(k,s,pt,(height[k]-pt.y)/dt);last[k]=age;hits|=1<<k
          }
       }
       height[k]=pt.y
    }
    return hits
 }
 return {mix,stop}
}
// The north watch, heard between announcements. All durations are seconds.
// No running oscillators. The first visit to each sound makes a short stereo
// buffer from air pressure, damped metal modes and contact impulses.
const {PI,sin,cos,abs,exp,max,min,round,imul,sqrt}=Math;
const tau=PI*2,rate=24000;
const shapes={wash:3.548,wake:2.671,stay:2.413,port:4.733,rotor:2.308,reed:1.282,shutter:2.741};
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

export function towerFoley(ac,kind,index){
  const n=round(shapes[kind]*rate);
  const dry=new Float32Array(n);
  let seed=185191*n+73997*index+54321;
  const random=()=>((seed=(imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const rand=(a,b)=>a+(b-a)*random();

  // A breath through a gap, or the same noise through a physical resonance.
  // The narrower filter is driven by turbulent noise, never by a fixed pitch.
  function blow(t,seconds,level,low,high,rise=.297,rough=.43,width=0){
    const off=round(t*rate),length=min(n-off,round(seconds*rate));
    const c=1-exp(-tau*high/rate),b=1-exp(-tau*low/rate);
    const k=exp(-PI*width/rate),v=tau*low/rate;
    const feedback=2*k*cos(v),loss=k*k,drive=3.19*sqrt(1-k)*sin(v);
    const open=1/(length*rise),close=1/(length*(1-rise));
    let u=0,z=0,wind=0;
    for(let i=0;i<length;i++){
      const a=2*random()-1;
      wind+=.00147*(a-wind);
      if(width){
        const next=feedback*u-loss*z+a*drive;
        z=u;u=next
      }else{
        u+=c*(a-u);z+=b*(u-z)
      }
      const env=smooth(min(i*open,(length-1-i)*close));
      dry[off+i]+=level*env*max(.21,1+rough*wind*29)*(width?u:u-z)
    }
  }

  // A pair of complex rotations integrates the damped, slightly bending
  // partials of a plate, spring, bearing or trapped bubble.
  function mode(t,hz,level,decay,bend=0,attack=.0016){
    const off=round(t*rate),length=min(n-off,round(rate*decay*5.66));
    if(length<3)return;
    const phase=random()*tau,dp=tau*hz/rate,step=bend*dp/length;
    const c=cos(step),s=sin(step),fall=exp(-1/(decay*rate));
    let x=level*cos(phase),y=level*sin(phase),u=fall*cos(dp),v=fall*sin(dp);
    for(let i=0;i<length;i++){
      const w=x*u-y*v;
      y=y*u+x*v;x=w;
      const a=c*u-s*v;
      v=c*v+s*u;u=a;
      dry[i+off]+=y*smooth(i/(attack*rate))*min(1,(length-i-1)/31)
    }
  }
  function contact(t,vol,f,tail=.038){
    blow(t,.028,vol*.65,718,5034,.089);
    blow(t+.001,.061,vol*.78,98,583,.146);
    mode(t+.001,f,vol*.411,tail,-.007);
    mode(t+.002,f*1.631,vol*.25,tail*.811,.004);
    mode(t,f*3.371,vol*.114,tail*.671,-.002)
  }

  if(kind==='wash'){
    // A short gust catches the upper lip of the glass. A second veil of
    // air leaks out of the inner joint with a different time constant.
    const f=[1,.829,1.248][index];
    blow(.027,3.368,.693,86,417,.379,.82);
    blow(.106,2.814,.344,391,1460,.438,.62);
    blow(.248,2.144,.053,389*f,0,.427,.71,63);
    blow(.548,1.146,.028,914*f,0,.27,.47,195);
    blow(1.259,2.073,.142,931,3300,.46,.67);
    for(let i=0;i<5;i++)blow(.41+random()*2.21,rand(.257,.644),.085,1661,4117,.389,.51)
  }else if(kind==='wake'){
    // Receding water in a hollow tide gate, followed by a few pockets
    // of air. A sheltered basin, without the white crest of an ocean wave.
    const q=[.842,1.01,1.134][index];
    blow(.017,2.531,.607,48,186,.319,.8);
    blow(.089,1.876,.084,122*q,0,.34,.34,31);
    for(let a=0;a<3;a++){
      const start=.071+a*.597+random()*.266;
      const amount=[.72,1,.52][a];
      blow(start,.556,.262*amount,213,1031,.283,.65);
      for(let i=0;i<13;i++){
        const t=start+rand(.027,.493);
        const hz=rand(142,341)*q;
        blow(t,.134,.073*amount,697,3390,.228);
        mode(t,hz,.112*amount,rand(.012,.047),rand(.08,.487));
        for(let j=0;j<5;j++){
          mode(t+random()*.066,hz*rand(1.63,8.36),amount*rand(.019,.116),rand(.003,.013),rand(.08,.43))
        }
      }
    }
    if(index===0)contact(1.172,.22,157,.093)
  }else if(kind==='stay'){
    // Wind drives a tensioned bundle. The local saddle slips twice,
    // leaving a short, uneven creak at the upper attachment.
    const f=[127,163,208][index];
    blow(.014,2.307,.382,62,557,.479,.68);
    blow(.043,2.063,.106,f,0,.464,.28,8.7);
    blow(.269,1.914,.047,f*2.046,0,.486,.63,15.6);
    blow(.427,1.493,.044,f*3.047,0,.341,.72,12.42);
    blow(.869,1.164,.026,f*5.167,0,.361,.41,26.76);
    const at=rand(.78,1.14),drag=rand(.23,.51);
    for(let i=0;i<10;i++){
       const t=at+drag*(i/10)**1.68;
       const vol=(1-i*.068)*rand(.053,.157);
       contact(t,vol,f*1.649+rand(-9,4),.037);
       mode(t,f*4.378,vol*.214,.089,-.004)
    }
    contact(at+drag+.126,.126,214,.061)
  }else if(kind==='port'){
    // Prop wash carries over the harbour. The body is noisy and diffuse.
    // A pair of coloured metal knocks comes back across the water.
    const f=index?89.37:119.83;
    blow(.046,4.471,.725,39,481,.315,.41);
    blow(.094,4.164,.098,f,0,.31,.174,6.7);
    blow(.189,3.061,.094,f*1.992,0,.287,.184,9.41);
    blow(.461,2.417,.053,f*3.037,0,.43,.31,14.91);
    blow(1.143,2.918,.129,321,1084,.543,.73);
    for(const [t,amp] of [[1.437,.367],[1.523,.144],[2.013,.23],[2.493,.094]]){
      blow(t,.369,amp,81,448,.139);
      mode(t,161.686,amp*.388,.183,-.018,.033);
      mode(t,352.17,amp*.14,.093,.004,.024)
    }
  }else if(kind==='rotor'){
    // Planetarium bearing. The wheel relaxes between consecutive teeth.
    const stress=[.766,1,.614][index];
    blow(.01,2.247,.309,169,1127,.273,.517);
    blow(.072,2.046,.049,171,0,.48,.257,21);
    blow(.196,1.758,.032,749,0,.311,.52,64);
    const pitch=rand(.88,1.057);
    for(const at of [.019,.019+tau/(.0831*72)]){
      const a=stress*(at<1?.845:.446);
      contact(at,a*.692,243*pitch,.046);
      contact(at+.037,a*.273,361*pitch,.038);
      mode(at+.013,1361*pitch,a*.144,.069,-.004);
      blow(at+.061,.858,a*.057,492*pitch,0,.343,.443,39);
      blow(at+.012,.526,.241*a,861,3521,.315);
      for(let j=0;j<8;j++)contact(at+.127+.031*j+random()*.011,a*rand(.014,.097),rand(306,491),.025)
    }
  }else if(kind==='reed'){
    const f=[519,667,444][index]*rand(.977,1.009);
    const at=.043;
    blow(.008,.334,.091,1237,2871,.318);
    contact(at,.276,193,.048);
    mode(at,f,.263,.117,-.007,.008);
    mode(at,f*1.018,.111,.184,-.009,.01);
    mode(at+.002,f*2.733,.146,.057,.006);
    mode(at,f*4.348,.061,.042,.004);
    blow(at,.568,.031,f*1.907,0,.153,.515,34);
    if(index!==1){
      const t=rand(.35,.535);
      contact(t,.083,271,.024);
      mode(t,f*1.005,.058,.074,-.004)
    }
  }else{
    // Release, linked slats, felt stop. The wheel loses its load over the
    // last 350 ms. Keep the sharper contacts in gaps between PA syllables.
    contact(.027,.518,251,.043);
    contact(.088,.341,389,.026);
    mode(.035,894,.164,.118,-.006);
    blow(.049,2.563,.396,135,509,.341,.284);
    blow(.147,2.414,.129,718,2573,.287,.621);
    blow(.236,2.306,.036,468,0,.346,.437,47);
    for(let i=0;i<19;i++){
      const u=(i+.37)/19;
      const t=.104+2.237*u+rand(-.017,.018);
      const v=(.293+.65*sin(PI*u))*rand(.099,.272);
      contact(t,v,rand(328,463),.033);
      mode(t+.016,1109+i*8,v*.234,.038,.011);
      blow(t,.145,.519*v,382,1843,.236)
    }
    for(const [t,a] of [[.911,.504],[1.587,.459],[2.381,.571]]){
      contact(t,a,187,.087);
      contact(t+.032,a*.427,326,.054);
      mode(t+.002,674,.156*a,.094,-.006);
      // The rod reaches the small brass stop ahead of the heavy louvre.
      // Its few bright modes clear the existing low wind around the tower.
      mode(t+.003,1217,.364*a,.043,-.011);
      mode(t+.006,2181,.251*a,.024,.014);
      mode(t+.018,3287,.173*a,.017,.007)
    }
    blow(2.367,.35,.416,53,377,.415);
    contact(2.566,.276,181,.061);
    contact(2.689,.141,146,.041)
  }

  // Sparse early reflections. Short reflection taps stay inside the buffer,
  // so a muted game never leaves a live room tail or an attached delay line.
  let peak=0;
  for(let i=0;i<n;i++)peak=max(peak,abs(dry[i]));
  const stereo=ac.createBuffer(2,n,rate),scale=.82/max(.0001,peak);
  const width=kind==='port'?1.832:(kind==='reed'||kind==='shutter') ? .685 : 1;
  for(let c=0;c<2;c++){
    const out=stereo.getChannelData(c);
    const a=round((c?911:604)*width),b=round((c?1383:1691)*width);
    let low=0;
    for(let i=0;i<n;i++){
      low+=.243*(dry[i]-low);
      out[i]=(out[i]+scale*dry[i])*min(1,(n-i-1)/169);
      if(i+a<n)out[i+a]+=scale*low*.283;
      if(i+b<n)out[i+b]-=scale*low*.151
    }
  }
  return stereo
}

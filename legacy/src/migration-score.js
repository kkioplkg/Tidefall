// Spring Tides • for four harbour bells, felted keys, nylon harp and bowed
// strings. The field sounds are built here too; no recorded samples.
export function mixMigration(rate=24000){
 const {abs,PI,sin,cos,tanh,round,min,max,sqrt,exp}=Math;
 const seconds=90,n=rate*seconds,L=new Float32Array(n),R=new Float32Array(n);
 const beat=.75,bar=beat*3,turn=16384,inc=turn/rate,pi2=2*PI;
 const table=Float32Array.from({length:turn},(_,i)=>sin(pi2*i/turn));
 const w=p=>table[p&16383],hz=k=>440*2**((k-69)/12);
 const limit=v=>v<0?0:v>1?1:v;
 const fade=x=>(x=limit(x),x*x*(3-2*x));
 let seed=20261214;
 const noise=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2147483648-1);
 // Paired courses. Slightly different hammer position and tuning by key.
 function sing(type,key,at,d,g,pan=0){
   const arch=type==='bow',low=type==='basso',harp=type==='harp';
   const r=hz(key),f=r*inc,p=.09*noise()+pan;
   const begin=round(at*rate),end=min(n,begin+round(d*rate));
   const pl=g*sqrt(1-p),pr=g*sqrt(1+p);
   const c=turn*noise(),slope=low?.17:arch?.028:harp?2.17:.71+key*.004;
   const decay=exp(-slope/rate),tension=exp(-(1.72+slope*2)/rate);
   const attack=arch?min(.819,d*.3):low?.112:harp?.004:.007;
   const tail=min(.51*d,arch?1.086:low?.38:harp?.257:.549);
   const detune=arch?.00279:low?.00041:harp?.00062:.00094;
   const satin=1.00043+(key-58)*.000014;
   const split=f*detune,body=arch?.41:low?.25:.28;
   let env=1,top=1,pressure=0;
   for(let i=begin;i<end;i++){
     const j=i-begin,t=j/rate,a=env*fade(t/attack)*fade((d-t)/tail);
     const h=j*inc,breath=w(.42*h+c);
     let phase=f*j,extra=split*j;
     let mid,sideL,sideR;
     if(arch){
       const flex=w(h*4.96+c);
       phase+=163*breath+32*flex;
       const s=phase+355*w(1.42*h+c),q=phase+422*w(1.56*h-c);
       mid=.489*w(phase)+.198*w(2*phase)+.099*w(3*s)+.098*w(4*phase)+.052*w(5*q)+.046*w(6*s)+.026*w(7*phase)+.031*w(8*q);
       pressure+=.29*(noise()-pressure);
       mid=mid*(.9+.09*breath)+pressure*.013;
       sideL=body*(w(s-extra)+.312*w(2*(s-extra)+88));
       sideR=body*(w(q+extra)+.288*w(2*(q+extra)-91));
     }else{
       if(low){
         phase+=37*w(h*4.07);
         mid=.714*w(phase)+.26*w(2*phase)+.156*w(3*phase)+.057*w(4*phase+240);
       }else if(harp){
         mid=.645*w(phase)+.238*w(phase*2.001)+.147*w(phase*3.003)+top*(.17*w(phase*4.002)+.18*w(phase*5.016)+.089*w(phase*7.027)+.094*w(phase*9.006));
       }else{
         mid=.596*w(phase)+.282*w(phase*2*satin)+.107*w(phase*3.005)+top*(.168*w(phase*4.015)+.043*w(phase*6.025)+.048*w(phase*8.047));
       }
       mid+=.061*max(0,1-t*32)*noise();
       sideL=body*w(phase+extra);sideR=body*w(phase-extra);
     }
     L[i]+=a*pl*(mid+sideL);R[i]+=a*pr*(mid+sideR);
     env*=decay;top*=tension;
   }
 }
 // The bridge harmony reaches the relative major at the lift. Both parts
 // land on the open fifth when the little ray surfaces.
 const D=[38,50,57,60,64,65],B=[34,46,53,57,60,65],F=[41,48,53,57,60,67];
 const C=[36,48,55,60,62,64],G=[31,43,50,57,58,65],A=[33,45,52,55,61,64];
 const E=[40,52,55,58,62,65],F1=[33,45,53,57,60,65],S=[33,45,52,55,62,64];
 const open=[38,50,57,62,64,69];
 const score=[
  D,D,B,G,S,
  D,B,F1,G,C,D,B,E,A,
  D,D,G,B,F,C,D,B,A,
  B,C,F,F1,G,B,F,C,
  G,S,B,C,D,B,S,open,open
 ];
 const tune=[
   // bar, pickup in half-beats, pitch, sustain in beats
   [5,0,69,2],[5,4,67,.79],[6,0,65,2],[6,4,62,.88],
   [7,1,60,1.35],[7,4,57,.7],[8,0,58,1.37],[8,3,62,1.33],
   [9,0,64,.84],[9,2,67,.74],[9,4,69,1.1],[10,1,65,1.3],[10,4,62,1.57],
   [11,3,57,.84],[11,5,60,.39],[12,0,62,2.63],[13,0,61,1.5],
   [16,0,65,1.82],[16,4,67,.82],[17,0,69,2.21],[17,5,72,.4],[18,0,74,2.49],
   [19,0,72,1.15],[19,3,67,.86],[19,5,64,.42],[20,0,65,2.45],
   [21,0,62,1.2],[21,3,60,.92],[21,5,58,.35],[22,0,57,1.99],
   [23,0,62,3.4],[24,1,64,.94],[24,3,67,1.4],[25,0,72,2.47],[26,0,69,2.1],
   [26,5,65,.43],[27,0,67,1.82],[27,4,69,1.07],[28,0,70,2.49],[28,5,69,.43],
   [29,0,67,1.32],[29,3,69,1.42],[30,0,64,1.9],[30,4,60,.93],
   [31,0,58,2.93],[32,0,57,1.78],[32,4,60,.88],[33,0,62,1.1],
   [33,3,65,1.44],[34,0,67,1.66],[34,4,72,1.07],[35,0,76,2.79],
   [36,0,69,2.13],[36,4,65,1.19],[37,1,64,1.76],[38,0,62,4.72]
 ];
 for(const [i,off,key,s] of tune){
   const t=i*bar+.5*beat*off;
   const legato=i>=23&&i<33;
   sing('felt',key,t+.018+.012*noise(),s*beat+.83,legato?.078:.105,.097);
   if(legato||i>=33)sing('bow',key-12,t-.143,s*beat+.83,.057,-.12);
   if(i===5||i===18||i===25||i===35||i===38)sing('harp',key+12,t+.042,1.7,.032,-.52);
 }
 for(const [i,c] of score.entries()){
   const t=bar*i,quiet=i<5,coffee=i>6&&i<14,full=i>=23&&i<38;
   if(i!==39){
     const b=quiet?.052:coffee?.069:full?.108:.089;
     sing('basso',c[0],t,i===38?4.49:2.59,b,-.024);
     sing('felt',c[1],t+.013,3.18,b*.66,-.18);
   }
   if(!coffee&&i!==39){
     for(const [j,k] of [2,3,5].entries()){
       if(!j&&i===32)continue;
       sing('bow',c[k]-(k===5&&c[5]>66?12:0),max(0,t-.35+.148*j),i===38?5.33:3.57,
          (quiet?.025:full?.044:.03)*[1,.92,.69][j],[-.53,.58,.165][j]);
     }
   }
   if(quiet||i===14||i===32||i===39)continue;
   const cycle=i%2?[1,3,4,5,3,2]:[1,2,3,4,5,3];
   for(let j=1;j<6;j++){
     if(!full&&j%2&&(!coffee||j!==5))continue;
     if((i===13||i===37||i===38)&&j>=3)continue;
     const voice=cycle[j],k=c[voice]+(full&&j===4&&i%2===0?12:0);
     sing(coffee?'felt':'harp',k,t+(.5*j+.018*noise())*beat,coffee?1.78:1.5,
       (full?.053:coffee?.046:.041)*(j%2?.81:1),(.18*voice-.62)*(i%2?-1:1));
   }
   if(coffee)sing('harp',c[2],t+1.505,.935,.056,.29);
 }
 // Modal resonances, steam, paper and the little electric carriage.
 function tone(at,f,d,attack,loss,g,pan,endF=f){
   const b=round(at*rate),e=min(n,round((at+d)*rate));
   const dl=g*sqrt(1-pan),dr=g*sqrt(1+pan),mult=exp(-loss/rate);
   let p=0,v=1;
   for(let i=b;i<e;i++){
     const t=(i-b)/rate,q=t/d;
     p+=inc*(f+(endF-f)*q);
     const a=w(p)*v*fade(t/attack)*fade((d-t)/min(.216,d*.28));
     v*=mult;L[i]+=dl*a;R[i]+=dr*a;
   }
 }
 function air(at,d,attack,loss,lp,hp,g,pan){
   const b=round(at*rate),e=min(n,round((at+d)*rate));
   const dl=g*sqrt(1-pan),dr=g*sqrt(1+pan);
   const f=1-exp(-pi2*lp/rate),h=1-exp(-pi2*hp/rate),mult=exp(-loss/rate);
   let lo=0,slow=0,v=sqrt(rate/24000);
   for(let i=b;i<e;i++){
     const t=(i-b)/rate;lo+=f*(noise()-lo);slow+=h*(lo-slow);
     const a=(lo-slow)*v*fade(t/attack)*fade((d-t)/min(.519,d*.52));
     v*=mult;L[i]+=dl*a;R[i]+=dr*a;
   }
 }
 // Times of the individual hammers match the EPOCH escapement.
 for(let i=0;i<38;i++){
   tone(i*.3,i%2?871:1086,.092,.002,67,.034,i%2?.35:-.35,514);
   air(i*.3,.1,.003,45,5300,1600,.044,i%2?.43:-.43);
 }
 for(const [i,t] of [.48,1.68,2.88,4.08,5.28,6.48,8.28,10.08].entries()){
   const f=hz([76,69,65,62,65,69,76,62][i]),pan=i%2?-.31:.31;
   air(t,.108,.003,42,5407,2189,.097,pan);
   for(const [ratio,amp,loss] of [[.502,.035,1.02],[1,.089,.87],[1.193,.016,2.58],[1.506,.021,1.69],[2.011,.042,2.39],[2.69,.014,8.66],[3.04,.009,9],[4.043,.008,11]])
     tone(t,f*ratio,4.17,.006,loss,amp,pan,f*ratio*.9993);
 }
 air(15.23,2.52,.94,.63,2379,193,.022,.4);
 for(const k of [17.58,18.26,19.1,23,26.525,29.16,30.7]){
   air(k,.27,.015,9,4972,2187,.028,-.27);
   tone(k,1493,.37,.004,16,.013,.47);
   tone(k+.044,733,.27,.005,12,.026,.406);
 }
 const tray=9*bar+1.228;
 air(tray+.56,.912,.197,.68,865,279,.087,.34);
 tone(tray+.521,251,.583,.078,1.1,.023,.356,469);
 tone(tray+.984,469,.493,.067,.9,.015,.243,134);
 air(tray+1.388,.295,.017,9,1771,112,.094,.011);
 for(const [d,f,p] of [[1.391,796,-.05],[1.438,1362,.22],[1.51,1523,.19]]){
   tone(tray+d,f,.651,.005,7.6,.035,p);
   tone(tray+d,f*2.711,.294,.003,17,.017,p)
 }
 for(const k of [25.092,25.747,43.48,46.054])air(k,.613,.19,2.4,7549,2294,.023,-.37);
 // Mooring: brass whistle, plank, wake and a distant engine on the far bank.
 for(const [t,d,p,g] of [[31.66,.793,.34,.8],[36.63,1.236,-.4,.66]]){
   for(const [f,v,q] of [[146.83,.096,0],[147.16,.036,.022],[220.33,.04,.051],[292.92,.043,.006],[440.8,.012,.038],[587.74,.006,.009]]){
     let phase=0;
     for(let j=0;j<rate*(d+.46);j++){
       const s=j/rate,i=round((t+q)*rate)+j;
       phase+=inc*f*(.951+.049*fade(s/.209)-.034*fade((s-d+.115)/.425));
       const value=w(phase)*g*v*fade(s/.19)*fade((d+.32-s)/.4);
       L[i]+=value*sqrt(1-p);R[i]+=value*sqrt(1+p)
     }
   }
   air(t,d+.4,.216,.96,741,216,.04,p);
 }
 for(const t of [35.851,36.872,51.991,53.14,54.63,55.721]){
   air(t,.409,.028,6.8,1305,193,.045,.33);
   tone(t,148,.239,.006,21,.072,.35,73)
 }
 tone(37,52,13.67,2.1,.14,.034,.35,81);
 tone(56.25,164,4.5,.79,.21,.019,-.22,191);
 air(56.25,4.41,.736,.094,1188,135,.041,-.27);
 for(const t of [75.33,77.87,84.176,85.85])tone(t,1165,.66,.033,4.8,.018,.48,1161);
 // Playback of the last leap runs at .568 speed. Time the contact transient
 // before the diffuse spray; its tail carries over the cut to the skyline.
 for(const [t,p,g] of [[79.143,.263,.87],[81.025,-.222,1],[81.192,-.199,.53],[83.94,.355,.753]]){
   air(t,.874,.032,3.11,636,71,.267*g,p);
   air(t+.035,1.46,.129,1.98,2834,418,.106*g,p);
   air(t+.074,1.78,.127,1.76,6711,3523,.037*g,p);
   tone(t,86,.409,.018,7,.047*g,p,42);
   for(let j=0;j<76;j++){
     const d=.062+1.168*noise()**2,f=724+613*noise(),side=.71*noise();
     const gain=g*(.96+.31*noise())/(1+3.1*d);
     tone(t+d,f,.076,.0016,68,.028*gain,side,f*1.77);
     air(t+d,.149,.003,27,f*2.12,f*.388,.113*gain,side);
   }
 }
 for(const [a,b] of [[10.83,16.3],[30.63,46.59],[73.6,89.6]]){
   for(let s=a;s<b;s+=.867+.426*noise()){
     const p=.76*noise();
     air(s,2.699,.808,.53,417,81,.057,p);
     air(s+.58,2.141,.46,.83,4148,1228,.0108,p);
   }
 }
 // Diffuse cross-feedback. Unequal lengths keep the strokes distinct in mono.
 const taps=[.0297,.0413,.083,.137,.193,.233].map(x=>round(x*rate));
 let wetL=0,wetR=0,level=0;
 const e=.49*24000/rate;
 for(let i=0;i<n;i++){
   if(i>taps[5]){
     const l=.121*R[i-taps[0]]+.14*L[i-taps[2]]+.127*R[i-taps[4]];
     const r=.116*L[i-taps[1]]+.15*R[i-taps[3]]+.116*L[i-taps[5]];
     wetL+=e*(l-wetL);wetR+=e*(r-wetR);
     L[i]+=wetL;R[i]+=wetR;
   }
   const peak=max(abs(L[i]),abs(R[i]));
   level+=(peak-level)*(peak>level?118:6)/rate;
   const gain=2.06/(1+max(0,level-.149)*1.69);
   const master=.801*fade(i/(.387*rate))*fade((n-i)/(2.246*rate));
   L[i]=master*tanh(L[i]*gain);R[i]=master*tanh(R[i]*gain)
 }
 return {L,R,rate,seconds};
}

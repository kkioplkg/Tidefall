// Starmere wind pavilion. One physical array of brass tongues in D major
// pentatonic. The player's keys, the neighbours and the animation all use
// the same ascending zero-based index. All clocks are seconds from onset.
const pieces=['风过水面','东岸有回声','灯影归来'];
const semitones=[-7,-5,-3,0,2,5,7,12];
const pitch=semitones.map(k=>440*2**(k/12));
const duration=20;
const tau=2*Math.PI;

// Each row is onset, vibrating time, tongue, velocity and optional answer.
// The first four knocks recall the clock in Bells on the Water. The far
// bank replies an octave higher, then the third player folds the line down.
const playing=[
 [
  [.131,2.38,0,.87],[1.714,1.95,1,.74],[3.234,2.49,3,.93],[5.269,2.42,2,.79],
  [6.570,.72,4,.53,1],[6.912,1.04,5,.57,1],[7.621,1.62,6,.53,1],
  [8.763,1.96,3,.50,1],[9.719,1.92,0,.58],[10.194,.71,2,.57],
  [10.720,1.84,4,.68],[11.682,1.72,3,.77],[12.180,.84,6,.39,1],
  [12.663,1.87,1,.62],[13.409,1.57,5,.54,1],[14.128,1.86,3,.71],
  [14.623,1.41,7,.43,1],[15.673,1.69,6,.49,1],[16.340,1.84,5,.59,1],
  [17.249,1.99,0,.59]
 ],
 [
  [.114,2.27,5,.72,1],[.774,1.36,3,.49],[1.276,1.82,4,.63,1],
  [2.299,1.91,6,.68,1],[2.752,1.96,1,.57],[3.819,1.78,5,.60,1],
  [4.246,1.56,2,.52],[4.680,2.10,3,.76],[5.799,.82,1,.51],
  [6.156,1.94,0,.77],[7.865,.79,2,.53],[8.069,1.37,3,.65],
  [8.660,1.44,4,.67],[9.369,1.56,5,.62,1],[10.127,1.35,6,.71,1],
  [10.791,1.58,7,.58,1],[11.203,1.70,3,.69],[11.755,1.61,5,.53,1],
  [12.310,1.78,2,.68],[13.991,2.06,4,.62,1],[14.711,1.69,3,.64],
  [15.406,.76,1,.53],[15.930,1.71,5,.51,1],[16.635,2.26,0,.69],
  [17.341,1.84,3,.49,1]
 ],
 [
  [.142,1.91,7,.55,1],[.789,1.31,6,.57,1],[1.223,1.76,5,.66,1],
  [2.103,1.69,4,.62,1],[2.881,2.06,3,.75],[4.114,1.94,1,.64],
  [4.874,2.23,0,.78],[5.720,1.36,4,.51,1],[6.488,1.39,3,.58,1],
  [7.895,2.14,2,.73],[8.384,1.72,5,.52,1],[9.111,1.72,4,.62,1],
  [9.846,1.47,3,.59,1],[10.904,1.92,0,.76],[11.920,1.95,1,.68],
  [13.183,1.84,3,.81],[13.862,.82,7,.36,1],[14.521,1.79,2,.67],
  [15.068,1.07,6,.43,1],[15.683,1.59,5,.59,1],[16.408,1.83,3,.59],
  [17.224,2.02,0,.62]
 ]
];

function integer(value,low,high,label){
 if(!Number.isInteger(value)||value<low||value>high)throw new RangeError(label);
}

export function score(side){
 integer(side,0,2,'side');
 const notes=playing[side].map(([t,d,bar,velocity,reply])=>({
   t,d,bar,hz:pitch[bar],velocity,answer:!!reply
 }));
 return {name:pieces[side],duration,notes}
}

// A damped second-order resonator. The initial conditions encode phase.
// This is also used for the low sympathetic response of the pavilion.
function partial(x,rate,hz,amp,decay,phase=0){
 if(hz>=rate*.46)return;
 const step=tau*hz/rate,fall=Math.exp(-1/(rate*decay));
 const a=2*fall*Math.cos(step),b=fall*fall;
 let u=amp*Math.sin(phase),v=amp*Math.sin(phase-step)/fall;
 const end=Math.min(x.length,Math.ceil(decay*rate*7));
 for(let i=0;i<end;i++){
   x[i]+=u;
   const next=a*u-b*v;
   v=u;u=next;
 }
}

function smooth(x){return x*x*(3-2*x)}

// The lower strings have a broad beating fundamental. Higher glasses give
// way to the soundboard quickly. The detuned partials live for one attack.
function tongue(key,rate){
 const f=pitch[key],x=new Float32Array(Math.ceil(rate*2.88));
 const ring=1.014-.039*key,shine=1-.062*key;
 partial(x,rate,f,.691,1.17*ring);
 partial(x,rate,f*(1.0037-.00021*key),.221,.974*ring,.493);
 partial(x,rate,f*.5,.148,.93*ring,.34);
 partial(x,rate,f*2.0019,.274*shine,.893*ring,.066);
 partial(x,rate,f*3.007,.092*shine,.361,-.39);
 partial(x,rate,f*1.483,.089,.134,.616);
 partial(x,rate,f*2.681,.148*shine,.318,-.347);
 partial(x,rate,f*4.052,.136*shine,.252,.97);
 partial(x,rate,f*5.376,.093*shine,.177,-.933);
 partial(x,rate,f*7.327,.059*shine,.156,.38);

 // Soft felt contact, two band edges with different memory.
 let seed=0x9ace+key*79,hi=0,lo=0,envelope=.149*shine;
 const a=1-Math.exp(-tau*2810/rate),b=1-Math.exp(-tau*477/rate);
 const damping=Math.exp(-1/(.038*rate));
 for(let j=0;j<rate*.225;j++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   hi+=a*(seed/2147483648-1-hi);lo+=b*(hi-lo);
   x[j]+=(hi-lo)*envelope;envelope*=damping
 }
 // A second pickup catches the edge of the glass. Its distance from
 // the bridge changes with each hand, revealing longer, higher modes.
 const rim=new Float32Array(x.length);
 partial(rim,rate,f*1.196,.097,.386,-.23);
 partial(rim,rate,f*2.009,.233*shine,1.07*ring,1.98);
 partial(rim,rate,f*2.999,.184*shine,.714,.822);
 partial(rim,rate,f*3.961,.126*shine,.481,-.249);
 partial(rim,rate,f*5.884,.075*shine,.301,.269);
 return {x,rim}
}

function strike(l,r,rate,{x,rim},note){
 const {t,d,bar,velocity,answer}=note;
 const offset=Math.round(rate*t);
 const frames=Math.min(l.length-offset,x.length,Math.round((d+.26)*rate));
 const touch=.5+.5*Math.cos(t*2.791+bar*1.143);
 const detail=answer ? .73+.33*touch : .16+.473*touch;
 const onset=rate*((answer ? .014 : .0036)+.009*(1-velocity)+touch*.0071);
 const release=rate*Math.min(.572,.34*d+.052);
 const pan=Math.max(-.674,Math.min(.674,(bar-3.5)*.109+(answer ? .198 : -.111)));
 const gl=.209*velocity*Math.sqrt(1-pan),gr=.209*velocity*Math.sqrt(1+pan);
 // Slightly different damping and stereo position on returning strokes.
 const loss=Math.exp(-(1-velocity)*.53/rate);
 let gain=1;
 for(let i=0;i<frames;i++){
   const u=i<onset?i/onset:(frames-i)<release?(frames-i)/release:1;
   const sample=(x[i]+rim[i]*detail)*gain*smooth(u);
   l[i+offset]+=gl*sample;r[i+offset]+=gr*sample;
   gain*=loss
 }
}

// The breeze catches a few of the sounding wires. Each swell has a quiet
// root an octave down, a displaced upper string, and its own moving air.
// [onset, span, root, upper string, pressure, lateral position]
const gusts=[
 [[.21,5.719,0,3,.82,-.32],[3.453,4.709,2,5,.57,.39],
  [6.224,4.929,4,6,.43,.47],[9.368,5.788,0,4,.69,-.37],
  [12.372,4.359,1,3,.52,.27],[15.503,4.06,3,5,.48,-.38]],
 [[.184,4.684,4,6,.56,.47],[2.364,5.719,1,3,.55,-.32],
  [5.942,4.643,0,2,.81,-.57],[8.265,4.486,3,5,.74,.47],
  [11.032,4.737,2,4,.57,-.18],[14.077,5.613,0,3,.81,.15]],
 [[.068,5.067,3,6,.69,.32],[1.766,4.819,1,4,.41,-.58],
  [4.617,5.609,0,3,.72,-.26],[7.532,4.673,2,4,.58,.52],
  [10.462,5.471,0,1,.73,-.38],[13.122,4.712,3,6,.44,.36],
  [15.317,4.316,0,3,.59,.029]]
];

function breeze(l,r,rate,side){
 let state=0x3727ed1+side*436;
 const x=new Float32Array(Math.ceil(5.8*rate));
 const a=1-Math.exp(-tau*977/rate),b=1-Math.exp(-tau*342/rate);
 for(const [t,d,base,top,strength,pan] of gusts[side]){
   const start=Math.round(rate*t),n=Math.round(rate*d),f=pitch[base]*.5;
   const voice=x.subarray(0,n);
   voice.fill(0);
   partial(voice,rate,f,.89,6.7);
   partial(voice,rate,f*1.00388,.33,5.027,2.08);
   partial(voice,rate,f*2.001,.226,4.849,.24);
   partial(voice,rate,f*3.009,.141,4.361,1.185);
   partial(voice,rate,pitch[top]*.501,.371,5.367,.47);
   partial(voice,rate,pitch[top]*.4984,.183,6.24,1.47);
   const gl=.048*strength*Math.sqrt(1-pan),gr=.048*strength*Math.sqrt(1+pan);
   const fadeIn=1/(.33*n),fadeOut=1/(.49*n);
   let hi=0,lo=0;
   for(let j=0;j<n;j++){
     state=(Math.imul(1664525,state)+1013904223)>>>0;
     hi+=a*(state/2147483648-1-hi);lo+=b*(hi-lo);
     const air=(hi-lo)*.341;
     const v=(x[j]+air)*smooth(Math.min(1,j*fadeIn,(n-1-j)*fadeOut));
     l[start+j]+=v*gl;r[start+j]+=v*gr
   }
 }
}

// A four-delay scattering junction gives each stroke quiet late reflections.
// Damping before the junction makes the tails darker as they recede.
function reflections(l,r,rate,solo){
 const delay=t=>new Float32Array(Math.round(rate*t));
 const a=delay(.04371),b=delay(.05713),c=delay(.06943),d=delay(.08329);
 let i=0,j=0,k=0,h=0,u=0,v=0,w=0,z=0;
 const fall=1-Math.exp(-tau*2349/rate);
 const feedback=solo ? .324 : .388,wet=solo ? .118 : .148;
 for(let n=0;n<l.length;n++){
   const x=l[n],y=r[n];
   u+=fall*(a[i]-u);v+=fall*(b[j]-v);
   w+=fall*(c[k]-w);z+=fall*(d[h]-z);
   a[i]=x+feedback*(u+v+w+z);
   b[j]=y+feedback*(u-v+w-z);
   c[k]=.72*y+feedback*(u+v-w-z);
   d[h]=-.78*x+feedback*(u-v-w+z);
   l[n]=x+wet*(u+z-.5*v+.46*w);
   r[n]=y+wet*(v+w+.53*u+.47*z);
   if(++i===a.length)i=0;if(++j===b.length)j=0;
   if(++k===c.length)k=0;if(++h===d.length)h=0
 }
 if(!solo){
   // Two distant reflections, each taken only once, on the opposite bank.
   const dl=Math.round(.4147*rate),dr=Math.round(.6591*rate);
   for(let n=l.length-1;n>=dl;n--){
     l[n]+=.149*r[n-dl];r[n]+=.058*r[n-dl];
     if(n>=dr){l[n]+=.052*l[n-dr];r[n]+=.123*l[n-dr]}
   }
 }
}

// Every ending meets every beginning on the same sympathetic D and A.
// The two modes cancel each other's slope right at the junction. This lets
// a note ring across a boundary even on an unanticipated change of player.
function threshold(l,r,rate){
 const length=Math.round(1.87*rate),n=l.length;
 const f=pitch[0]*.5,g=pitch[3]*.5;
 const step=tau/rate;
 const a=2*Math.cos(f*step),b=2*Math.cos(g*step);
 let u=0,v=Math.sin(f*step),w=0,z=Math.sin(g*step);
 for(let j=0;j<length;j++){
    const x=(u-w*f/g)*.0187*smooth(1-j/length);
    l[j]+=x;r[j]+=x*.914;
    if(j>0){l[n-j]-=x;r[n-j]-=x*.914}
    const next=a*u-v;v=u;u=next;
    const other=b*w-z;z=w;w=other
 }
}

function finish(l,r,rate,solo){
 const tail=Math.round(rate*(solo ? .308 : 1.24));
 const end=l.length-1;
 for(let j=0;j<tail;j++){
   const x=smooth(j/tail);
   l[end-j]*=x;r[end-j]*=x
 }
 if(!solo)threshold(l,r,rate);
 // Leave headroom for a player pressing all eight manual keys together.
 const gain=solo ? .67 : 1,width=solo ? .082 : .188;
 let peak=0;
 for(let i=0;i<l.length;i++){
   const air=(l[i]-r[i])*width;
   l[i]=(l[i]+air)*gain;r[i]=(r[i]-air)*gain;
   peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]))
 }
 return {left:l,right:r,rate,duration:l.length/rate,peak}
}

export function mixHarp(side,rate=24000){
 integer(rate,16000,96000,'rate');
 const part=score(side),length=Math.round(part.duration*rate);
 const left=new Float32Array(length),right=new Float32Array(length);
 const voices=[];
 for(const note of part.notes){
   const {bar}=note;
   voices[bar]??=tongue(bar,rate);
   strike(left,right,rate,voices[bar],note)
 }
 breeze(left,right,rate,side);
 reflections(left,right,rate,false);
 return {...finish(left,right,rate,false),name:part.name}
}

export function pluck(bar,rate=24000){
 integer(bar,0,7,'bar');
 integer(rate,16000,96000,'rate');
 const length=Math.round(3.5*rate);
 const left=new Float32Array(length),right=new Float32Array(length);
 strike(left,right,rate,tongue(bar,rate),{t:0,d:2.26,bar,velocity:.87,answer:false});
 reflections(left,right,rate,true);
 return finish(left,right,rate,true)
}

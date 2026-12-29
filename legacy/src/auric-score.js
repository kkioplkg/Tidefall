// Blue Paper / 六次经过. A little nocturne for the two ends of line 11.
// Twenty-four quarter notes per one-way trip. The station clock is even,
// but the car passes the eccentric dial before/after beat 12 on alternate
// runs. The upper voice follows those *actual* moments rather than the grid.
import {ink} from './sixth-page.js';
import {lap} from './crosstown.js';
import {auricSeconds as seconds,crossings} from './auric-film.js';

const {min,max,sin,round,floor,pow,sqrt,exp,abs,tanh,PI}=Math;
const pitches=Array.from({length:128},(_,k)=>440*pow(2,(k-69)/12));
const rise=x=>(x=max(0,min(1,x)),x*x*(3-2*x));
const W=65536,tab=Float32Array.from({length:W},(_,i)=>sin(i*2*PI/W));
const sine=x=>tab[x&65535];
const keys=[
 // bass, tenor, alto, colour, ninth. Open voicing leaves the tram audible.
 [38,45,54,61,64],[37,45,52,59,64],[35,42,50,57,61],
 [31,43,54,57,62],[40,47,55,62,66],[33,45,52,59,62],
 [38,45,54,57,64],[42,49,52,57,61],[43,50,54,59,64],
 [35,42,50,57,62],[33,40,54,59,62],[33,45,52,59,61],
 [31,43,50,57,62],[33,40,52,59,64],[35,42,50,57,61],
 [38,45,54,61,64],[31,43,54,57,62],[42,49,52,57,64],
 [40,47,55,62,66],[33,45,52,59,62],[38,45,54,61,66],
 [37,45,52,57,64],[36,43,52,59,66],[35,42,50,57,64],
 [31,43,54,59,64],[38,45,54,61,64],[40,47,55,62,66],
 [42,49,52,57,61],[43,50,54,59,62],[33,45,52,59,64],
 [35,42,50,57,61],[31,43,50,57,62],[38,45,54,57,64],
 [33,45,52,59,62],[31,43,54,57,64],[38,45,54,61,64]
];
// Entries are beat, pitch and duration. The half-bar silences let the
// noise of the platform, the pencil, and finally the last train come through.
const tune=[
 [[1.5,69,1],[3,73,1],[4,76,2.72],[7.5,73,.54],[8,74,1.65],[10,69,1.48],[15,71,1],[16.5,69,1.4],[18.5,66,1.62],[21.5,64,1]],
 [[.5,66,.69],[1.5,69,.87],[2.5,76,.63],[3.5,74,.75],[4,73,2],[6.5,69,.84],[7.5,71,1.98],[9.5,74,1.57],[14.5,78,1],[16,76,1.39],[18,71,1.05],[19.5,69,1],[21,73,1.32]],
 [[.5,71,1.22],[2,74,.66],[3,78,2.73],[7,76,.87],[8.5,73,1.3],[10,69,1.22],[12,66,.86],[13,69,1.56],[14.5,76,2.421],[17,74,2.3],[20.5,73,1.25],[22,69,1.63]],
 [[0,67,1.41],[2.5,71,1.25],[4,74,1.09],[5.5,76,2.01],[8,78,1.28],[9.5,81,1.42],[13.5,76,.8],[15,73,1.47],[17,76,1.87],[19,78,1.03],[20.5,73,1.99]],
 [[1.5,71,2],[4,69,2],[6.5,66,1],[8,67,.5],[8.5,71,.75],[9.5,74,1.72],[14.5,69,1.53],[16,71,.95],[17.5,74,.77],[18.5,78,1.9],[21,76,2.04]],
 [[0,73,1.25],[1.5,69,.72],[2.5,66,1.29],[4,67,1.28],[6,71,1.61],[8,69,1],[9,76,1.64],[11.5,74,1.8],[15.5,69,1.25],[17,66,1.2],[19.5,64,.98],[20.5,62,2.7]]
];

export function bluePaper(rate=24000){
 const N=round(rate*seconds),buf=()=>new Float32Array(N),L=buf(),R=buf(),tail=buf();
 const unit=W/rate,beat=lap/24,bar=4*beat;
 let seed=348814,notes=0;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648-1);
 // Keep the performance seed independent of playback sample rate.
 let hiss=212165;
 const texture=()=>((hiss=(Math.imul(hiss,1664525)+1013904223)>>>0)/2147483648-1);
 const lay=(t,key,gain,dur,pan,type)=>{
    const start=round(rate*t);
    if(start>=N||t<0)return;
    const hz=pitches[key],felt=type===0,bow=type===1,bass=type===2,bell=type===3,reed=type===4;
    const length=min(N-start,round(rate*(dur+(bow?1.16:bell?2.61:felt?1.24:bass?.84:1.07))));
    const vL=sqrt(.5-.5*pan)*gain,vR=sqrt(.5+.5*pan)*gain,wet=gain*(bow?.5:bell?.73:felt?.41:bass?.09:.42);
    const attack=rate*(bow?.38:reed?.158:bass?.09:felt?.007:.003);
    const release=length-rate*dur,mod=unit*(4.699+.23*random()),drift=.00131*random();
    const speed=hz*unit,swirl=unit*(1.3+.9*random());
    const a=exp(-1/(rate*(bell?1.74:felt?1.35:bass?4:7))),b=exp(-1/(rate*(bell?.804:felt?.34:3.37))),c=exp(-1/(rate*(bell?.19:felt?.086:.73)));
    let ii=W*random(),jj=W*random(),p=0,q=0,w=0,d=1,e=1,f=1,hammer=0;
    for(let j=0;j<length;j++){
       const i=start+j;
       const vibrato=sine(ii)*rise(j/(rate*.51));
       ii+=mod;jj+=swirl;
       const dp=speed*(1+drift+(bow?.00262:reed?.00203:.00028)*vibrato);
       p+=dp;q+=dp*(bow?1.00459:felt?.998445:bass?.99728:1.0015);
       const env=rise(j/attack)*rise((length-j)/release);
       if(felt){
          // Felt, two sympathetically coupled strings and a wooden key bed.
          hammer+=.27*(texture()-hammer);
          w=d*(.64*sine(p)+.316*sine(q)+.159*sine(p*2.00031))+
          e*(.233*sine(q*3.0022)+.155*sine(p*4.0046)+.079*sine(p*5.012))+
          f*(.15*sine(q*6.021)+.075*sine(p*8.034)+.065*hammer)
       }else if(bow){
          const air=.88+.055*sine(jj)+.039*vibrato;
          w=d*air*(.48*sine(p)+.306*sine(q)+.224*sine(2*p)+.136*sine(q*3)+
             .085*sine(4*p)+.08*sine(5*q)+.035*sine(7*p))+.012*texture()*e
       }else if(bass){
          w=d*(.794*sine(p)+.187*sine(2*p)+.163*sine(q))+.114*e*sine(p*3)+.06*f*sine(4*q)
       }else if(bell){
          w=d*(.77*sine(p)+.21*sine(q))+.257*e*sine(2.73*p)+
            .127*e*sine(4.523*q)+.063*f*sine(6.83*p)+.057*f*sine(9.29*q)
       }else{
          w=d*(.61*sine(p)+.302*sine(q)+.131*sine(3*p)+.084*sine(5*p)+.048*sine(q*2))*(.88+.09*sine(jj))
       }
       const out=w*env;L[i]+=out*vL;R[i]+=out*vR;tail[i]+=out*wet;
       d*=a;e*=b;f*=c
    }
    notes++
 };
 // The bass moves in whole bars. Pianist leans ahead of the bell and
 // the bow answers a little late. A glass figure grows over the rooftops.
 const movement=[.795,.668,.993,.859,.673,.957];
 for(let j=0;j<36;j++){
   const col=keys[j],t=.113+j*bar,g=floor(j/6),v=movement[g],local=j%6;
   lay(t,col[0],.094*v,bar*.93,-.04,2);
   lay(t+.026,col[1],.048*v,bar*1.1,-.39,1);
   if(g!==1||local>2)lay(t+.086,col[2],.034*v,bar*.96,.402,1);
   if([0,1,3,4].includes(local))lay(t+.111,col[4],.027*v,bar*.83,.053,4);
   // Sparse rolled voicings. The right-hand arpeggio changes direction
   // in the opposite carriage and drops out just before the last pass.
   const pattern=[
     [[.012,1],[.11,2],[1.75,4],[2.52,3]],
     [[0,2],[.52,3],[1,4],[1.5,3],[2.48,2],[3.5,3]],
     [[0,1],[.528,2],[1.01,3],[1.51,4],[2.25,3],[3.029,2],[3.54,3]],
     [[.04,1],[.12,2],[.22,4],[1.77,3],[2.78,2]],
     [[0,2],[.08,3],[2.54,4]],
     [[.01,1],[.14,2],[1.01,3],[2.28,4]]
   ][g];
   for(const [k,m]of pattern){
     if(j===35&&k>1)continue;
     const pos=local%2===1&&g===2&&m>1?6-m:m;
     lay(t+beat*k+.018*random(),col[pos],(.052+.006*random())*v*(m===1?.8:1),1.71-k*.15,-.417+.125*m,0)
   }
   if((g===2||g===3)&&local!==5){
     lay(t+.725*beat,col[4]+12,.013,1.38,.45,3);
     if(g===2)lay(t+2.75*beat,col[3]+12,.018,1.46,-.54,3)
   }
 }
 for(let g=0;g<6;g++){
   for(const [k,p,len]of tune[g]){
     const at=.128+lap*g+k*beat+.015*random(),v=(.106+.012*random())*movement[g];
     lay(at,p,v,len*beat,-.027+.164*random(),0);
     if(len>1.38||k===0)lay(at+.064,p-12,.037,len*beat,.199,4);
     if((g===4||g===0)&&k<9)lay(at+.023,p+12,.013,.57,.61,3);
   }
   // Sun-wheel escapement and the answering note on the other bank.
   const hit=crossings[g],p=[81,78,81,85,83,81][g],side=g%2?1:-1;
   lay(hit,p,.077,1.07,side*.303,3);
   lay(hit+.36,p-12,.044,1.43,-side*.398,3);
   lay(hit+.934,[74,74,78,76,76,74][g],.061,1.08,.08,0)
 }
 lay(97.271,50,.056,1.97,-.16,0);lay(97.66,74,.038,1.664,.29,3);

 // Foley. Banded noise is high-passed at the source, not hard gated in
 // the mix. The left hand and right hand travel a different acoustic path.
 const dust=(t,len,gain,pan,lo,hi,attack,release,send=.21,stop=pan)=>{
    const start=round(rate*t),n=min(N-start,round(rate*len)),ratio=sqrt(rate/24000);
    const f=1-exp(-lo*2*PI/rate),s=1-exp(-hi*2*PI/rate);
    let m=0,b=0;
    for(let i=0;i<n;i++){
       const r=texture();m+=f*(r-m);b+=s*(r-b);
       const pos=pan+(stop-pan)*i/n;
       const v=(b-m)*gain*ratio*rise(i/(attack*rate))*rise((n-i)/(release*rate));
       L[start+i]+=v*(.77-.57*pos);R[start+i]+=v*(.77+.57*pos);tail[start+i]+=v*send
    }
 };
 function motion(t,len,speed,amp,dir,bend,base){
    const start=round(t*rate),n=min(N-start,round(rate*len));
    let p=W*random(),q=0,breath=0,air=0,res=0,wind=0;
    const dx=dir||0,ratio=sqrt(rate/24000);
    for(let i=0;i<n;i++){
      const u=i/n,a=rise(u*2.23)*rise((1-u)*2.56);
      const pan=dx*(2*rise(u)-1),rush=1.2*pow(a,3.42);
      const hz=base+speed*rise(u)+bend*(1-2*rise((u-.293)*2.43));p+=hz*unit;q+=13.134*unit;
      const w=texture();wind+=(.044*24000/rate)*(w-wind);res+=(.012*24000/rate)*(wind-res);
      breath+=(.143*24000/rate)*(w-breath);air+=(.59*24000/rate)*(w-air);
      const seam=pow(.5+.5*sine(q),13);
      const v=a*amp*((.423*sine(p)+.18*sine(p*2.004)+.124*sine(p*4.002)+.032*sine(p*6))+
        ratio*((wind-res)*(2.3+seam)+(breath-wind)*(.6+.434*rush)+(air-breath)*(.123+.183*seam)));
      L[start+i]+=v*(.75-.58*pan);R[start+i]+=v*(.75+.58*pan);tail[start+i]+=v*.159
    }
 }
 for(let j=0;j<6;j++){
   const dir=j%2?-1:1;
   if(j!==2)motion(crossings[j]-2.39,4.85,-7,[.062,.113,.087,.075,.09,.077][j],dir,9.83,92);
   const start=crossings[j]+.91;
   if(j===0||j===4||j===5){
     // The contact hiss stops at each lift, including between windows.
     for(const s of ink[j].parts){
       if(s.up)continue;
       const len=(s.b-s.a)*5.637,at=start+s.a*5.637;
       const pan=(s.A[0]/1728-.5)*1.33;
       dust(at,len,.017+.011*random(),pan,1693,6326,min(.014,len*.37),min(.022,len*.45),.151)
     }
     dust(start-.014,.091,.052,-.1,462,2800,.003,.082)
   }
 }
 for(const [a,z,v]of [[.12,3.629,.024],[8.98,16.614,.033],[39.19,41.82,.016],[67.17,81.92,.041],[92.93,99.619,.027]]){
   for(const side of [-1,1]){
     dust(a,z-a,v,side,112,1812,.863,1.386);
     dust(a,z-a,v*.338,side,1281,6531,.891,1.134);
     for(let k=a+.47;k<z-.311;k+=.263+.151*random())dust(k,.13,.014,side*.721,1197,4560,.009,.119,.5)
   }
 }
 for(const [a,z,pan]of [[16,22.15,-.2],[25.73,32,.48],[47.1,52.09,.05],[59.49,66.01,-.11],[82.3,87,.15]]){
    dust(a,z-a,.034,pan,70,613,.61,.71);dust(a,z-a,.016,-pan,509,2310,.49,.589)
 }
 // Shoes on wet paving, a cup on the table, doors, wheel noise and
 // the little percussive thrum of a lift leaving the flight stand.
 for(const t of [3.64,4.14,5.13,6.99,7.52,16.33,17.02,17.64,18.231,29.27,29.84,30.39,30.91,31.42,32.28,33.08,33.622,34.203,86.25,86.78,87.31,87.88]){
    const p=.18*random();dust(t,.131,.124,p,53,426,.005,.118);dust(t+.022,.19,.025,p,993,2762,.013,.17)
 }
 for(let t of [20.381,21.052]){lay(t,92,.022,.064,-.32,3);dust(t,.072,.032,-.39,984,5264,.002,.054)}
 for(let t of [31.16,35.51,47.61]){
    dust(t,.723,.041,.52,146,1727,.134,.167,.216,-.3);
    dust(t+.61,.132,.119,-.5,47,592,.007,.118)
 }
 lay(35.042,81,.053,.38,.31,3);lay(35.342,78,.047,.42,.23,3);
 motion(36.71,8.49,95,.087,-.19,0,67);
 motion(41.45,6,-100,.069,-.32,0,169);
 motion(48.25,3.51,-27,.079,-1,13,106);
 motion(53.787,3.24,51,.08,.387,0,71);
 for(let t=37.7;t<46.8;t+=.523){
    dust(t,.103,.068,.49,29,352,.012,.092);
    dust(t+.114,.107,.052,-.48,42,331,.011,.089)
 }
 // A decorrelated four-channel feedback delay. One low-pass pole per
 // path keeps the high brass and the soft early reflections separate.
 const taps=[.04821,.05757,.06613,.07891].map(t=>new Float32Array(round(rate*t)));
 const z=[0,0,0,0],ix=[0,0,0,0],damp=1-exp(-2*PI*4321/rate);
 let dcL=0,dcR=0,level=0;
 for(let i=0;i<N;i++){
    let total=0;
    for(let j=0;j<4;j++){z[j]+=damp*(taps[j][ix[j]]-z[j]);total+=z[j]}
    for(let j=0;j<4;j++){
       taps[j][ix[j]]=tail[i]*(j===2?-.62:.57)+.777*(z[j]-.5*total);
       if(++ix[j]===taps[j].length)ix[j]=0
    }
    const l=L[i]+.298*(z[0]+z[3])+.194*z[2]+.193*(tail[i-round(.01952*rate)]||0);
    const r=R[i]+.298*(z[1]-z[2])-.114*z[0]+.201*(tail[i-round(.03416*rate)]||0);
    dcL+=(l-dcL)*.00293*24000/rate;dcR+=(r-dcR)*.00293*24000/rate;
    const peak=max(abs(l-dcL),abs(r-dcR));
    level+=(peak-level)*(peak>level?121:3.82)/rate;
    const t=i/rate;
    const pencil=rise((t-10.16)/1.59)*rise((17.21-t)/2)+rise((t-65.925)/2.9)*rise((75-t)/2.15)+rise((t-94.2)/3.09);
    const gain=2.16*(1-.263*pencil)/(1+.72*max(0,level-.234)),entry=.893*rise(i/(rate*.69))*rise((N-i)/(rate*1.821));
    L[i]=entry*tanh(gain*(l-dcL));R[i]=entry*tanh(gain*(r-dcR))
 }
 return {L,R,rate,seconds,notes};
}

// POSTMARK · 120 bpm cue score for Lux's little mail plane. The extra
// postcard slots in the plaza each have a short, self-contained coda.
const {PI,sin,cos,exp,min,max,floor,sqrt}=Math,tau=PI*2;
const hz=m=>440*2**((m-69)/12);
export function mixMail(rate=24000,slides=0){
 const seconds=32.9+slides*4.6,num=Math.round(seconds*rate);
 const L=new Float32Array(num),R=new Float32Array(num),motor=new Float32Array(num);
 let seed=0x374327;
 const noise=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648)-1;
 function strike(t,m,strength,length,pan=0,voice=0){
   const f=hz(m),start=Math.round(t*rate),n=Math.min(num-start,Math.round(length*rate));
   const a=strength*sqrt(1-pan),b=strength*sqrt(1+pan);
   const h=tau*f/rate;
   for(let i=0;i<n;i++){
     const v=i/rate,stop=min(1,(n-i)/(.092*rate)),p=h*i;
     let y;
     if(voice===0){
       // plucked, slightly inharmonic music-box tongue
       const s=p+.0021*sin(tau*4.1*v);
       y=min(1,311*v)*exp(-v*3.84)*(sin(s)+.31*exp(-4*v)*sin(2.011*s)+.18*exp(-5*v)*sin(3.067*s)+.16*exp(-22*v)*sin(6.807*s));
     }else if(voice===1){
       const s=p+.094*sin(tau*v*5.88);
       y=min(1,v*32)*exp(-v*2.77)*(sin(s)+.195*sin(2.003*s)+.13*exp(-5*v)*sin(3.017*p));
     }else if(voice===2){
       const s=p+.013*sin(tau*4.17*v);
       y=(.42+.58*exp(-v*2))*min(1,v*6.4)*(sin(s)*.62+sin(s*1.004)*.38+.095*sin(s*2)+.096*sin(3*s));
       y*=min(1,(n-i)/(.36*rate));
     }else{
       y=min(1,88*v)*exp(-v*5)*(sin(p+.7*exp(-v*48))+.37*exp(-v*5.97)*sin(2.02*p)+.1*sin(3*p));
     }
     L[start+i]+=a*y*stop;R[start+i]+=b*y*stop;
   }
 }
 function taps(time,notes,volume=.197,pan=.08){
   let index=0;
   for(const [beat,n,len=1,g=1] of notes){
     const t=time+.5*beat;
     strike(t,n,volume*g,len*.5+.27,pan+.071*sin(index++*3.152),0);
     strike(t+.027,n-12,volume*.35*g,len*.46+.21,-pan-.16,3)
   }
 }
 const G=[43,55,59,62,69],C=[36,55,60,64,71],D=[38,54,57,62,67],
       Em=[40,55,59,64,67],Am=[45,57,60,64,71],Bm=[47,54,59,62,69];
 function bar(t,c,beats=3,gain=1,tempo=.5){
   const span=beats*tempo;
   strike(t,c[0],.185*gain,Math.min(1.1,span),-.04,1);
   if(beats===4)strike(t+2*tempo,c[0]+7,.123*gain,.85,.08,1);
   for(let j=1;j<beats;j++)if(j!==2||beats!==4)for(let i=1;i<4;i++)
       strike(t+tempo*j+i*.012,c[i],.059*gain,.48,(i-2.5)*.32,3);
   for(let i=1;i<5;i++){
      strike(t+.033*i,c[i],.049*gain,span+.23-.046*i,(i-2.5)*.28,2);
   }
 }
 // Three leader ticks, then the letter leaves the mailbox in two-beat time.
 for(const [i,m] of [76,81,83].entries()){
   strike(.8*i+.041,m,.162,.164,-.25+i*.25);
   strike(.8*i+.038,m-12,.099,.217,.1,3)
 }
 bar(2.4,G,4);bar(4.4,C,2);bar(5.4,D,2);
 taps(2.4,[[0,74,1.7],[1.5,71,.44],[2,69,.66],[2.66,71,.38],[3,74],[4,76,1.71],[6,69,.82],[7,66,.79]]);
 for(const [i,c] of [G,Em,Am,C,D].entries())bar(6.4+i,c,2,.77);
 taps(6.4,[[0,67,1.28],[1.42,71,.68],[2,76,1],[3.47,74,.46],[4.02,72,1.4],[5.41,76,.5],[6,79,.55],[6.62,76,.56],[7.14,72,.55],[8,69],[9,74,.44],[9.5,78,.49]],.166,-.13);
 // The same motif catches a waltz as the plane crosses the river.
 const flight=[G,Bm,C,D,Em,Am,C,D,G,C,Am,D];
 for(let j=0;j<flight.length;j++){
   const c=flight[j],at=11.4+1.5*j;
   bar(at,c,3,j<4?.95:j<8?1.13:.74);
   if(j<8)for(let i=0;i<3;i++){
     strike(at+i*.5+.25,c[(j+i)%4+1]+12,.039,.49,.41-.13*i);
   }
 }
 taps(11.4,[[0,79,1.5],[1.5,78,.5],[2,76],[3,74,2],[5.08,71,.85],[6,72],[7,76],[8,79],[9,81,2.1],[11.01,78,.89]],.172,.16);
 taps(17.4,[[0,71,.98],[1,74],[2,76],[3,81,1.58],[4.54,79,.5],[5,76],[6,83,1.64],[7.57,81,.53],[8,79],[9,78,1.49],[10.44,74],[11.52,69,.47]],.182,.08);
 taps(23.4,[[0,67,1.5],[1.5,71,.47],[2,74,.66],[3,76,1.71],[5,67,.77],[6,69,1],[7,72,.7],[8,76,.83],[9,74,1],[10,69,.5],[10.5,66,.8]],.171,-.12);
 for(let i=0;i<slides;i++){
   const t=29.4+i*4.6,move=[[G,Em,Am,D],[G,C,Am,D],[Em,Bm,C,D]][i%3];
   for(let k=0;k<4;k++){
     const c=move[k];bar(t+k*1.15,c,2,.69,.575);
     strike(t+1.15*k,c[3]+12,.137,.86,-.21);
     strike(t+1.15*k+.576,c[k%3+1]+12,.105,.79,.179)
   }
 }
 const end=29.4+slides*4.6;
 bar(end,G,4,.89);
 taps(end,[[0,67],[1,74],[2,71,.62],[2.58,69,.47],[3,67,2.4]],.168);
 for(let k=0;k<4;k++)strike(end+1.51+k*.087,[43,55,62,71][k],.123-k*.015,1.79-k*.087,k*.1-.16,k===0?1:0);
 // A low, narrow motor whirr and two unequal escapement sounds per frame.
 // The extra channel is placed at the machine's actual position in game.
 let lop=0,hi=0;
 for(let j=0;j<num;j++){
    const t=j/rate,edge=min(1,t/.092,(seconds-t)/.55);
    const k=(t*24)%1,q=noise();
    lop+=.37*(q-lop);hi+=.1*(lop-hi);
    const hit=exp(-12*k)+.48*exp(-15*((k+.43)%1));
    motor[j]=edge*(.014*sin(t*tau*74+.47*sin(t*5.7))+.007*sin(t*tau*119.87)+(.091*hit+.009)*(lop-hi));
 }
 for(const [wait,amount] of [[.041,.107],[.106,.114],[.159,.086],[.273,.081],[.381,.041]]){
    const delay=Math.round(wait*rate);
    for(let i=delay;i<num;i++){
       const j=i-delay;
       L[i]+=amount*R[j];R[i]+=amount*L[j]
    }
 }
 for(let i=0;i<num;i++){
    const fade=min(1,(num-i)/(rate*.39));
    L[i]=fade*.9*Math.tanh(1.1*L[i]);R[i]=fade*.9*Math.tanh(1.1*R[i]);
 }
 return {seconds,L,R,motor,rate}
}

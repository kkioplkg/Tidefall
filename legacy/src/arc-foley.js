// Narrow bands of filtered air: six blades per motor, cable, take-up wheel.
// A low level of the vehicle microphone is fed to the operator only while in use.
import {kettleSound} from './kettle-sound.js';
const {sin,cos,abs,max,min,hypot,exp}=Math;
export function arcFoley(ac,bus,noise,now){
 const tea=kettleSound(ac,bus,noise);
 let bank=null,last=0,previous=0,fall=0,grain=0,weight=0,motor=0,clicks=0;
 const pans=[];
 let count=null,drops=0;
 // A spring landing against two resonances of the brass case.
 function drop(at,p,D,pan,amount){
    const r=(D.x-p.x)**2+(D.z-p.z)**2;
    if(r>196||p.noctua.owned)return;
    const gain=amount/(1+.069*r);
    for(let i=0;i<2;i++){
        const src=ac.createBufferSource(),filter=ac.createBiquadFilter();
        const g=ac.createGain(),st=ac.createStereoPanner(),b=at+i*.021;
        src.buffer=noise;
        filter.type='bandpass';filter.frequency.value=(i?2621:583)+18*sin(D.i*2.41);
        filter.Q.value=i?5.1:3.6;st.pan.value=pan;
        g.gain.setValueAtTime(.0001,b);
        g.gain.exponentialRampToValueAtTime(gain*(i?.104:.302)+.0001,b+.002);
        g.gain.exponentialRampToValueAtTime(.0001,b+(i?.115:.163));
        src.connect(filter);filter.connect(g);g.connect(st);st.connect(bus);
        src.onended=()=>st.disconnect();
        src.start(b,((D.i+i*3)*.073)%(noise.duration*.61),.179)
    }
    drops++
 }
 function off(at=now()){
    tea.damp(at);
    if(bank)for(const {gain,src,pan} of bank){
       gain.gain.setTargetAtTime(0,at,.031);src.stop(at+.219);
       src.onended=()=>pan.disconnect()
    }
    bank=null;count=null;last=0;weight=motor=fall=grain=0;pans.length=0
 }
 function boot(at){
    bank=[4.87,8.178,11.778,1.197,4.156,4.164,1.135].map((q,i)=>{
       const src=ac.createBufferSource(),f=ac.createBiquadFilter(),gain=ac.createGain(),pan=ac.createStereoPanner();
       src.buffer=noise;src.loop=true;
       f.type='bandpass';f.Q.value=q;f.frequency.value=132;
       gain.gain.value=0;src.connect(f);f.connect(gain);gain.connect(pan);pan.connect(bus);
       src.start(at,(i*.557)%noise.duration);
       return {src,f,gain,pan}
    })
 }
 const loop=(i,at,hz,v,bal)=>{
    const c=bank[i];
    c.f.frequency.setTargetAtTime(hz,at,.059);
    c.gain.gain.setTargetAtTime(v,at,i===6?.011:.076);
    c.pan.pan.setTargetAtTime(pans[i]=bal,at,.107)
 };
 function tick(p,t,at,level,amount,orbit){
    if(!amount||p.film||level!=='arcWorks'||!p.noctua){if(bank)off(at);return}
    if(!bank)boot(at);
    const q=p.noctua,dx=cos(p.a),dz=-sin(p.a);
    const ear=(x,z)=>.826*((x-p.x)*dx+(z-p.z)*dz)/max(1.36,hypot(x-p.x,z-p.z));
    tea.tick(p,t,at,amount);
    if(p.division){
       const d=p.division;
       if(count!==null&&d.n===count+1)drop(at,p,d,ear(d.x,d.z),amount);
       count=d.n
    }
    const dt=max(.001,min(.126,at-last)),m=orbit.limbAt().height;
    // Use differences, so a stopped ephemeris quiets the cable even near the horizon.
    const rate=last?min(1.73,abs(m-previous)/dt*181):0;
    last=at;previous=m;
    weight+=(rate-weight)*(1-exp(-dt*5.13));
    const x=q.x-p.x,y=q.y-p.y,z=q.z-p.z;
    const direct=min(1,5.54/(4.328+.23*(x*x+y*y+z*z)));
    const gain=min(.92,direct+(q.owned?.145:0));
    motor=gain*amount*q.rpm;
    const pan=ear(q.x,q.z)*direct;
    const f=max(37,q.bladeRate),beat=.849+.145*sin(12.51*t);
    loop(0,at,f, .147*motor,pan);
    loop(1,at,f*2.041,.128*motor*beat,pan*.827);
    loop(2,at,f*4.117,.083*motor*(1.8-beat),pan*.901);
    loop(3,at,f*11.18,.045*motor,pan);
    let near=0,b=0;
    for(let j=0;j<2;j++){
       const X=j?-188.381:-226.929,Z=-606.089;
       const dose=amount/(1+.059*((p.x-X)**2+(p.z-Z)**2+6.16));
       const a=ear(X,Z);
       loop(4+j,at,126+37*j+rate*82,.135*dose*weight,a);
       if(dose>near){near=dose;b=a}
    }
    grain+=min(.73,rate*dt);fall*=exp(-dt*38.166);
    if(grain>1.746){grain-=1.746;fall=.246;clicks++}
    loop(6,at,1337+211*sin(t*.572),near*(fall+weight*.021),b);
 }
 return {tick,off,state:()=>({live:!!bank,motor,weight,clicks,drops,tea:tea.read(),pans:pans.slice()})}
}

// Local, interactive performance only. The route and dialogue controllers
// still own the subject, timing and location. No mutations of those records.
// Head, wrist and shoulder offsets are expressed in their original rig space.
import * as T from 'three';
import {recital} from './moth-score.js';

const {PI,sin,cos,atan2,asin,abs,hypot,exp,min,max}=Math;
const tau=2*PI;
const cap=(x,r)=>min(r,max(-r,x));
const unit=x=>min(1,max(0,x));
const mix=(a,b,k)=>a+(b-a)*k;
const fade=x=>(x=unit(x),x*x*(3-2*x));
const arc=(a,b)=>atan2(sin(b-a),cos(b-a));
const pulse=(t,center,left,right=left)=>fade(1-abs(t-center)/(t<center?left:right));
const windowed=(t,a,b,attack,release=attack)=>fade((t-a)/attack)*fade((b-t)/release);
const origin=new T.Vector3(),inverse=new T.Matrix4();
const audience=new Set(['Leni','Kitto','Nova','Remy','Mae','Dex']);
const headphones=new Set(['Orrin','Vin','Pip','Pia']);
const wave=new Set(['Iona','June','Mae','Kaia','Lark','Ash','Nova','Bryn','Yuna']);
const reserved=new Set(['Tess','Arun','Sia','Ren','Sol','Remy','Niko','Oren','Hugo','Pia','Jules']);
const explain=new Set(['Rook','Senn','Lio','Quill','Bran','Bex','Orrin','Elio','Miri','Eli']);

// Match the seated and standing pairs that already have a shared routine.
// Restrict to fixed subjects at the same level. Never track a passer-by or
// someone who walks across the line of sight. The pair keeps its own timing.
function companion(p,actors){
 if(!actors||!p.fixed||!(p.habit||p.diner&&p.chair))return null;
 let nearest=null,best=2.39;
 for(const a of actors){
  if(a===p||!a.fixed||a.private||abs(a.y-p.y)>.42)continue;
  if(p.diner?!(a.diner&&a.chair):!a.habit)continue;
  const d=hypot(a.x-p.x,a.z-p.z);
  if(d<best){best=d;nearest=a}
 }
 if(!nearest)return null;
 const {id,style,x,y,z,yaw,chair}=nearest;
 const size=.975+.045*sin(id*2.27+.78)+(style%2?.048:-.013);
 const lift=chair?chair+.791*size:1.646*size;
 const forward=(chair?.121:.063)*size;
 return {
  eye:new T.Vector3(x+sin(yaw)*forward,y+lift,z+cos(yaw)*forward),
  heading:atan2(x-p.x,z-p.z)
 };
}

// A stable cadence and preferred hand for each name. Vary the first beat,
// the way the sentence trails off and the pause before the second phrase.
function manner(p){
 let n=37;
 for(const c of p.name)n=(Math.imul(n,131)+c.charCodeAt(0))>>>0;
 const a=(n&255)/255,b=((n>>>8)&255)/255,d=((n>>>16)&255)/255;
 const warm=wave.has(p.name),quiet=reserved.has(p.name);
 const hand=p.name==='Iona'||p.name==='Rook'?-1:p.name==='June'||a>.47?1:-1;
 const energy=warm?.97:quiet?.57:.65+.31*b;
 return {
  a,b,d,hand,energy,quiet,warm,explain:explain.has(p.name),
  rhythm:quiet?3.35+.6*d:warm?4.31+.35*b:3.69+.62*a,
  phase:tau*(.41*a+.59*b),pause:1.77+.56*d,rest:3.9+.42*a,
  casual:!!(p.habit||p.diner||p.train||p.counter||p.stall),
  listener:audience.has(p.name)||headphones.has(p.name),
  live:audience.has(p.name),arm:{}
 };
}

// Only the rendered heading lags behind a greeting. A change in path, seat,
// vehicle or contact tests therefore never waits for a turning animation.
export function converse(state,p,t,dt,continuous,eye,dist,actors,film){
 const yaw=p.yaw||0,prev=state.lastYaw??yaw;
 state.lastYaw=yaw;
 if(!continuous||!eye||!p.name||p.private||dist>12.5){
  state.performance=null;
  return null;
 }
 const direct=p.act==='talk'&&p.until>t&&hypot(eye.x-p.x,eye.z-p.z)<5.6;
 let r=state.performance;
 if(!r){
  if(!direct&&!p.habit&&!p.diner&&!p.counter&&!p.stall&&!p.train&&
      !audience.has(p.name)&&!headphones.has(p.name))return null;
  r=state.performance=manner(p);
  r.friend=companion(p,actors);r.see=0;
  r.weight=direct?1:0;r.focus=0;r.talking=false;r.start=t;r.hello=-20;r.next=0;
  r.active=false;r.turn=0;r.stepTime=0;r.rate=0;
  r.yaw=prev;r.shift=0;r.take=false;r.ear=0;r.started=t;
  r.yHead=state.lastGlance??0;r.xHead=state.lastTilt??0;
 }
 const smooth=1-exp(-dt*8.7),quick=1-exp(-dt*16.2);
 r.weight=mix(r.weight,fade((12.35-dist)/3.2),smooth);
 if(direct&&(!r.active||p.until!==r.next)){
  if(!r.active){
   r.returnYaw=prev;
   r.bearing=yaw;
   // A personal stance must not change which way the person turns.
   // Fade the final angle out when greeted from directly behind.
   const margin=PI-abs(arc(r.yaw,yaw));
   r.bias=p.stall||p.counter||p.chair?0:r.hand*(.121+.137*r.b)*fade(margin/.57);
   r.route=state.move>.06;
  }
  r.take=!r.active&&t-r.hello>8.1;
  r.next=p.until;r.hello=t;r.start=t;
  r.wait=p.chair?.1:.08+.081*r.a+.094*abs(arc(r.yaw,yaw));
  r.finishing=false;
 }
 const starting=p.act==='talk'&&!r.talking;
 if(starting&&!direct)r.start=t;
 r.talking=p.act==='talk';
 if(!direct&&r.active){r.finishing=true;r.exit=t}
 r.active=direct;
 if(!direct&&r.finishing&&t-r.exit>.82&&r.focus<.001&&abs(arc(r.yaw,yaw))<.008)r.finishing=false;
 if(!direct&&!r.finishing&&!r.casual&&!r.listener){
  state.performance=null;
  return null;
 }
 const leave=direct&&r.route?fade((.81-(p.until-t))/.61):0;
 r.focus=mix(r.focus,direct?1-leave:0,direct?quick:smooth);
 const age=t-r.hello;
 const speaking=t-r.start;
 const beat=speaking-(direct?r.wait:.04);
 const wait=direct?fade((age-.027)/.19):1;
 // Eyes lead. The sternum then turns slightly ahead of the two steps.
 // On exit, remove the conversational angle before the path resumes.
 const stand=!p.chair&&(direct||r.finishing);
 const oblique=direct?r.bias:0;
 if(direct){
  const deviation=arc(r.bearing,yaw);
  r.bearing+=deviation-cap(deviation,.156);
 }
 const destination=direct?r.bearing+oblique+arc(r.bearing+oblique,r.returnYaw)*leave:yaw;
 if(stand){
  const error=arc(r.yaw,destination);
  const target=cap(8.12*error,3.62+r.energy*.52)*wait;
  r.rate=mix(r.rate,target,1-exp(-dt*22));
  const turn=cap(r.rate*dt,abs(error));
  r.yaw+=turn;
  const pressing=fade((abs(r.rate)-.57)/2.25);
  r.shift=mix(r.shift,pressing,1-exp(-dt*15));
  r.stepTime+=(abs(turn)*.62+dt*.25)*r.shift;
 }else{
  r.yaw=yaw;r.rate=0;r.shift=0;
 }
 const delta=arc(r.yaw,yaw+(p.lookYaw||0));
 r.spin=stand?delta:0;
 const open=state.talk*(.048+.024*r.b)*sin(beat*2.41+r.phase);
 const twist=cap(delta*(p.chair?.332:.42),p.chair?p.diner?.27:.455:.36)*wait*(1-leave);
 r.turn=mix(r.turn,twist+open,quick);
 // Listen between lines. At MOTH the pulse comes from the same score
 // as the keyboard player. Outside, a personal rhythm is intentionally
 // independent of any record a visitor chooses to play.
 const bpm=r.live?recital.bpm:81+r.d*18;
 const cycle=t*bpm/60+(r.live?.087*r.a:r.d);
 const count=cycle*tau;
 const still=(1-state.wrist)*(1-state.watch)*(1-state.move*.94);
 const music=r.listener?still*(1-state.talk)*(.67+.31*cos(count/17+r.phase)):0;
 if(p.name==='Orrin'){
  if(p.act!=='idle')r.started=t;
  const listening=(t-r.started)%9.712;
  const desired=windowed(listening,.46,4.27,1.06,.94)*r.weight;
  r.ear+=cap(desired-r.ear,dt*1.72);
 }
 const listen=still*(1-state.talk)*Number(r.casual);
 const accent=music*(.71*sin(count-.66)+.29*sin(count*.5));
 const listener=listen*pulse((t+r.phase)%5.81,1.23,.213,.327);
 const energy=r.energy;
 const response=state.talk*windowed(beat,-.084,.73,.36,.34);
 const beat1=pulse(beat,r.pause-.23,.39,.41),beat2=pulse(beat,r.rest+.61,.48,.65);
 const greet=direct&&r.take?response:0;
 const nod=greet*(.12*energy)*sin(beat*9.13-.64)+(.028*beat1+.036*beat2)*state.talk;
 r.rhythmTilt=r.weight*(.064*accent+.084*listener);
 r.lean=r.weight*(.031*response+.017*beat2*state.talk+.021*accent);
 r.roll=r.weight*(.02*music*sin(.5*count)+.018*state.talk*r.hand*sin(beat*2.4));
 r.headBank=r.weight*(.046*music*cos(.5*count)+r.hand*(.054*greet+.036*beat1*state.talk));
 r.nod=r.weight*(nod+.017*state.talk*sin(r.phase+beat*4.27));
 r.sideLook=r.hand*(pulse(beat,r.pause+.09,.21,.45)*.093-pulse(beat,r.rest,.32,.51)*.119);
 r.fold=r.focus*r.weight;
 if(r.friend){
  // Leave the shared sightline when the bench partner looks out to sea.
  // Return to the friend's eyes between phrases, including after a visitor.
  const drift=abs(arc(yaw+(p.lookYaw||0),r.friend.heading));
  const shared=fade((1.083-drift)/.59)*(1-.77*state.watch)*(1-state.wrist);
  r.see=mix(r.see,direct?0:shared*r.weight,smooth);
 }
 r.damping=r.weight*(r.finishing&&!r.listener&&!r.casual?1-fade((t-r.exit-.35)/.36):1);
 // The listening direction need not be the resting direction, especially
 // at the room door. Release the spine before discarding this response.
 r.shoulder=r.damping*r.turn;
 r.attend=r.damping*(1-state.move)*(1-state.watch)*(1-state.wrist);
 r.eye=eye;
 r.age=beat;
 r.dt=dt;
 r.greeting=greet;
 r.music=music*r.weight;
 r.speaking=state.talk;
 r.advance=(1-fade((abs(delta)-.76)/.98));
 r.inhale=windowed(beat,r.pause-.14,r.pause+.23,.12,.14);
 r.second=windowed(beat,r.rest-.11,r.rest+.26,.14,.18);
 r.close=direct?fade((p.until-t-.13)/.37):r.finishing&&!r.talking?0:1;
 r.film=film;
 if(film){
  const w=film.weight;
  r.shoulder=mix(r.shoulder,film.yaw,w);
  r.lean=mix(r.lean,film.lean,w);
  r.roll=mix(r.roll,film.roll,w);
  r.nod=mix(r.nod,film.nod,w);
  r.headBank=mix(r.headBank,film.bank,w);
  r.rhythmTilt*=1-w;
 }
 return r;
}

export function turnHead(r,chest,p,tilt,glance){
 // Project the actual camera into shoulder space. The eye is above and
 // ahead of the neck pivot; solve its elevation on the arc of the head.
 const u=origin.copy(r.eye).applyMatrix4(inverse.copy(chest).invert());
 const h=u.y-552,d=hypot(u.x,u.z-7);
 let turn=atan2(u.x,u.z-7);
 if(abs(r.spin)>2.49&&turn*r.spin<0)turn=-turn;
 const lift=asin(cap(110/max(190,hypot(h,d)),.858))-atan2(h,d);
 const away=cap(turn*.905,.962)+.34*r.sideLook+.019*sin(r.phase+r.age*2.33);
 const pitch=min(.408,max(-.518,lift*.88))+.031*r.inhale+.018*r.second;
 const stiffness=1-r.damping*exp(-r.dt*12.6);
 const resting=mix(glance,(p.lookYaw||0),max(.53*r.attend,.921*r.ear));
 let calm=resting,hold=tilt;
 if(r.see>.001){
  const at=origin.copy(r.friend.eye).applyMatrix4(inverse);
  const high=at.y-552,span=hypot(at.x,at.z-7);
  const level=asin(cap(110/max(190,hypot(high,span)),.858))-atan2(high,span);
  calm=mix(resting,cap(.874*atan2(at.x,at.z-7)+r.sideLook,.924),r.see);
  hold=mix(tilt,.845*level+.041*(r.inhale+r.second),r.see);
 }
 if(r.film){
  const at=origin.copy(r.film.sight).applyMatrix4(inverse);
  const high=at.y-552,span=hypot(at.x,at.z-7);
  const level=asin(cap(110/max(190,hypot(high,span)),.858))-atan2(high,span);
  calm=mix(calm,cap(.87*atan2(at.x,at.z-7),.946),r.film.weight);
  hold=mix(hold,cap(.83*level,.498),r.film.weight);
 }
 const headYaw=cap(mix(calm,away,r.fold),.973);
 const headPitch=mix(hold,pitch,r.fold)+r.rhythmTilt+r.nod;
 // Bound total gaze travel, including the turning trunk underneath it.
 const m=chest.elements,body=atan2(m[8],m[10]);
 const last=r.facing??body+r.yHead;
 const target=body+r.yHead+arc(r.yHead,headYaw)*stiffness;
 const resolved=last+cap(arc(last,target),5.63*r.dt);
 r.yHead=cap(arc(body,resolved),1.015);
 r.facing=body+r.yHead;
 r.xHead+=cap((headPitch-r.xHead)*stiffness,3.08*r.dt);
}

export function speakFace(r,head,values,k){
 const t=r.age,rate=r.rhythm,phase=t*rate+.047*sin(t*5.83+r.phase)+.118*sin(t*2.74+r.phase);
 const stress=.55+.34*sin(t*7.17+r.phase)+.11*cos(t*2.64-r.phase);
 const syllable=.5-.5*cos(tau*phase);
 // Distinct onsets and quieter link syllables. The jaw closes both at
 // punctuation and at the end, before the body turns away.
 const sounding=fade(t/.194)*(1-r.inhale)*(1-r.second)*r.close;
 const vowel=(.008+.201*syllable*(.51+.49*stress))*sounding*r.speaking;
 const voice=unit((.153+.237*r.energy+.11*stress)*r.speaking+.184*r.greeting+
              .114*r.music+.074*r.advance*(1-r.speaking));
 const talking=r.weight*r.speaking;
 values[k+5]=mix(values[k+5],vowel,talking);
 values[k+15]=mix(values[k+15],voice,r.weight);
 if(r.film){
  values[k+5]*=1-r.film.quiet;
  values[k+15]=mix(values[k+15],r.film.smile,r.film.quiet);
 }
 const focus=r.fold+(1-r.fold)*max(r.see*.88,r.film?.weight||0);
 if(focus<.0001)return;
 const at=origin.copy(r.eye).applyMatrix4(inverse.copy(head).invert());
 const dx=at.x,dy=at.y-110,dz=at.z-82;
 const yaw=atan2(dx,dz),pitch=atan2(dy,hypot(dx,dz));
 const blink=1-r.inhale*.71;
 let response=cap(yaw*12.13+r.sideLook*11.23,3.64);
 let height=cap(pitch*10.81-r.inhale*.61-r.second*.45+.018,2.15);
 if(r.see>.001){
  at.copy(r.friend.eye).applyMatrix4(inverse);
  const x=atan2(at.x,at.z-82),y=atan2(at.y-110,hypot(at.x,at.z-82));
  response=mix(cap(x*11.81+r.sideLook*8.83,3.23),response,r.fold);
  height=mix(cap(y*11.41-r.inhale*.52,1.78),height,r.fold);
 }
 if(r.film){
  at.copy(r.film.sight).applyMatrix4(inverse);
  const x=atan2(at.x,at.z-82),y=atan2(at.y-110,hypot(at.x,at.z-82));
  const w=r.film.weight*(1-r.fold);
  response=mix(response,cap(x*13.7,3.46),w);
  height=mix(height,cap(y*13.1,2.14),w);
 }
 const factor=focus*(1-exp(-r.dt*35.2));
 // Keep iris offset in mm independent of the residual eyelid expression.
 r.gazeX=mix(r.gazeX??0,response*blink,factor);
 r.gazeY=mix(r.gazeY??0,height,factor);
 values[k+6]=mix(values[k+6],r.gazeX/(1.83-.64*values[k+15]),focus);
 values[k+7]=mix(values[k+7],r.gazeY/2.05,focus);
}


// An open palm, a smaller inward beat and a returning hand form a phrase.
// All angles are local to the upper arm, forearm and palm. Keeping those
// three joints separate preserves their lengths through the cross-fade.
function gesture(r,p,s){
 if(p.stage||p.diner&&p.chair||r.speaking<.0001)return null;
 const a=r.arm,t=r.age,wave=s===r.hand?Number(r.active&&r.warm&&r.take)*windowed(t,-.091,1.14+.24*r.b,.44+.077*r.d,.48):0;
 const main=s===r.hand,quiet=r.quiet;
 const first=windowed(t,-.09,r.pause+.24,.49,.56);
 const last=windowed(t,r.rest+.21,6.39,.59,.77);
 const second=windowed(t,r.pause+.16,r.rest+.17,.47,.51);
 const stress=pulse(t,.46,.31,.36)+pulse(t,r.pause-.41,.49,.51)+pulse(t,r.rest-.36,.39,.32)+pulse(t,5.07,.47);
 const tell=r.explain,other=tell?.34:quiet?.061:.21;
 const give=main?first+(.29+.52*r.b)*second+.88*last:
    (.76+.24*r.b)*second+other*first+(tell?.66:.16)*last;
 const beat=.803+.097*sin(t*4.75+r.phase)+.149*stress+.018*sin(t*9.1);
 const h=r.advance*r.close*unit(give*beat*(r.energy*.49+.53));
 const up=main?first+last*.81:second;
 const near=unit((quiet?.74:.41)*first+.67*last)*(main?1:.17);
 const spread=unit(up-.38*near);
 const seated=!!p.chair,counter=p.counter||p.stall;
 const resting=seated||counter;
 const wide=(.12+.24*r.d)*spread;
 const v=wave*r.advance*(resting?.66:1);
 const offer=(tell&&main&&!resting)?r.advance*r.close*windowed(t,.47,r.pause+.18,.48,.52):0;
 a.blend=r.speaking*r.weight;
 a.ux=mix(resting?-.491-.212*h:.035-.683*h,-.952,v);
 a.uy=s*mix(-.105-.17*h+.079*spread,.165,v);
 a.uz=s*mix(.161+h*(.076+wide*(resting?.24:.69)),.143,v);
 a.ex=mix(resting?-1.23-.51*h:-.47-1.53*h,-2.123,v);
 a.ey=-s*mix(.157+.207*h+.164*near,-.106,v);
 const waveBeat=sin(t*(9.81+2.74*r.d)+r.phase*.47);
 a.ez=s*mix(-.024+.082*h*sin(t*2.11+r.phase),.02+.119*waveBeat,v);
 const present=(.79+.57*spread-.43*near)*h;
 a.twist=s*mix(.047+present,-.932-.18*r.a,v);
 a.px=mix(.021+.081*stress-.153*h,-.071+.193*waveBeat,v);
 a.py=s*mix(-.026-.142*h-.121*near,-.038,v);
 a.pz=s*mix(-.042-.074*h,.237,v);
 if(offer){
  a.ux=mix(a.ux,-.613,offer);
  a.uy=mix(a.uy,s*(.093+.075*sin(t*3+r.phase)),offer);
  a.uz=mix(a.uz,s*.254,offer);
  a.ex=mix(a.ex,-1.24+.11*sin(4.71*t),offer);
  a.ey=mix(a.ey,-.079*s,offer);
  a.twist=mix(a.twist,s*1.53,offer);
  a.px=mix(a.px,.22,offer);
 }
 return a;
}

// A second interaction may arrive halfway through a word. Damp the local
// joint angles, bounding the approximate travel of the hand, so a reply
// does not rewind the arm. Existing fixed-frame poses bypass this filter.
export function sleeves(prev,r,p,s,ux,uy,uz,ex,ey,ez,spin,px,py,pz){
 if(r){
  const a=gesture(r,p,s);
  if(a){
   const k=a.blend;
   ux=mix(ux,a.ux,k);uy=mix(uy,a.uy,k);uz=mix(uz,a.uz,k);
   ex=mix(ex,a.ex,k);ey=mix(ey,a.ey,k);ez=mix(ez,a.ez,k);
   spin=mix(spin,a.twist,k);px=mix(px,a.px,k);
   py=mix(py,a.py,k);pz=mix(pz,a.pz,k);
  }
  if(prev.ux!==undefined){
   const step=abs(ux-prev.ux)*.58+abs(ex-prev.ex)*.325+
    .215*(abs(ey-prev.ey)+abs(uy-prev.uy)+abs(uz-prev.uz))+.08*abs(spin-prev.spin);
   const k=mix(1,min(1-exp(-r.dt*19.8),r.dt*3.37/max(.0001,step)),r.damping);
   ux=mix(prev.ux,ux,k);uy=mix(prev.uy,uy,k);uz=mix(prev.uz,uz,k);
   ex=mix(prev.ex,ex,k);ey=mix(prev.ey,ey,k);ez=mix(prev.ez,ez,k);
   spin=mix(prev.spin,spin,k);px=mix(prev.px,px,k);
   py=mix(prev.py,py,k);pz=mix(prev.pz,pz,k);
  }
 }
 prev.ux=ux;prev.uy=uy;prev.uz=uz;prev.ex=ex;prev.ey=ey;prev.ez=ez;
 prev.spin=spin;prev.px=px;prev.py=py;prev.pz=pz;
 return prev;
}

// Orrin adjusts the right ear pad. The contact point follows his head as
// he nods. Interpolate the wrist path, then solve the two rigid arm links
// for each intermediate pose. Do not stretch the sleeve during a greeting.
const shoulder=new T.Vector3(183,446,1),down=new T.Vector3(0,-1,0);
const elbow=new T.Vector3(),goal=new T.Vector3(),wrist=new T.Vector3();
const axis=new T.Vector3(),guide=new T.Vector3(),toward=new T.Vector3();
const palmRotation=new T.Quaternion(),targetRotation=new T.Quaternion();
const turn=new T.Quaternion(),local=new T.Matrix4();
const midpoint=new T.Quaternion().setFromEuler(new T.Euler(-1.81,-.17,.15,'YXZ'));
const hold=new T.Quaternion().setFromEuler(new T.Euler(2.419,-.075,.067,'YXZ'));
function align(target,a,b,chest){
 turn.setFromUnitVectors(down,toward.subVectors(b,a).normalize());
 target.makeRotationFromQuaternion(turn).setPosition(a).premultiply(chest);
}
export function adjustPhones(chest,head,arm,fore,palm,e){
 inverse.copy(chest).invert();
 local.multiplyMatrices(inverse,head);
 targetRotation.setFromRotationMatrix(local).multiply(hold);
 goal.set(132,26,75).applyMatrix4(local);
 local.multiplyMatrices(inverse,palm);
 palmRotation.setFromRotationMatrix(local);
 wrist.setFromMatrixPosition(local).lerp(goal,e);
 const lift=4*e*(1-e);
 wrist.x+=75*lift;wrist.z+=223*lift;
 axis.subVectors(wrist,shoulder);
 const reach=min(571.995,max(51,axis.length()));
 axis.normalize();
 wrist.copy(shoulder).addScaledVector(axis,reach);
 const axial=(310*310-262*262+reach*reach)/(2*reach);
 // Follow the original elbow before transferring the load onto the
 // outside of the arm. Starting with the ear's pole would pop the elbow.
 guide.setFromMatrixPosition(fore).applyMatrix4(inverse).sub(shoulder);
 guide.addScaledVector(axis,-guide.dot(axis)).normalize();
 toward.set(.46,-1.57,-1.41+1.93*fade((e-.26)/.51));
 toward.addScaledVector(axis,-toward.dot(axis)).normalize();
 guide.lerp(toward,fade(e/.19)).normalize();
 elbow.copy(shoulder).addScaledVector(axis,axial).addScaledVector(guide,Math.sqrt(max(0,310*310-axial*axial)));
 align(arm,shoulder,elbow,chest);
 align(fore,elbow,wrist,chest);
 if(e<.53)palmRotation.slerp(midpoint,e/.53);
 else palmRotation.copy(midpoint).slerp(targetRotation,(e-.53)/.47);
 palm.makeRotationFromQuaternion(palmRotation).setPosition(wrist).premultiply(chest);
}

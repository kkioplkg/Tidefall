import {nearVertex,obscurity} from './sightline.js';
import * as T from 'three';
import {performancePose,recital} from './moth-score.js';
import {practicals} from './practicals.js';
import {outfit,fabric,dyes} from './wardrobe.js';
import {portrait,complexion} from './faces.js';
import {haircut,portraitRows} from './profiles.js';
import {converse,turnHead,speakFace,sleeves,adjustPhones} from './pilots-conversation.js';
import {windowGesture,joinElbows} from './window-arms.js';
import {screening,paperPlane} from './pilots-screening.js';

const looks=[0,1,3,6,4,7,2,5,2,7,4,1,0,3,6,5,3,4,1,0,7,2,5,6];
export const appearance=p=>p.style??looks[p.id]??(p.id%8);

const {sin,cos,max,min,acos,atan2,hypot,PI}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const columns=58;
const slots=columns*4;

// Sixteen joint transforms and six material swatches per crew member.
// The rows are shared by every batch, including reflected camera passes.
function rig(capacity,values,light){
  const actor=new T.Matrix4(),twist=new T.Matrix4(),pos=new T.Vector3(),rot=new T.Quaternion(),euler=new T.Euler(),scale=new T.Vector3();
  const bones=Array.from({length:16},()=>new T.Matrix4());
  const states=Array.from({length:capacity},(_,i)=>({
    seed:i*1.715+.5,beat:i*.731%1,f:.022*cos(i*4.02),h:.975+.045*sin(i*2.27+.78),old:-2,
    move:0,talk:0,wrist:0,watch:0,job:-1,lod:-1,arm:[{},{}]
  }));
  function joint(i,parent,x,y,z,rx=0,ry=0,rz=0){
    const m=bones[i];
    m.makeRotationFromEuler(euler.set(rx,ry,rz,'YXZ'));
    m.setPosition(x,y,z);
    m.premultiply(parent);
    return m;
  }
  // A foot moves backwards at walking speed while planted. Its return
  // arc has a raised heel, a short toe-off and a soft heel strike.
  function step(a,range,power,s,lift){
    if(a<.53){
      const term=a/.53;
      return power*range*(1.-2*term)+s*lift*(1-power);
    }
    const u=(a-.53)/.47;
    return power*range*(2*ease(u)-1)+s*lift*(1-power);
  }
  const inverse=new T.Matrix4(),ax=new T.Vector3(),tip=new T.Vector3(),dir=new T.Vector3(),pole=new T.Vector3();
  const hinge=new T.Vector3(),rotation=new T.Quaternion(),down=new T.Vector3(0,-1,0),delta=new T.Vector3();
  // Two-link solve for the player on stage. The tips trace the actual key
  // positions as the head turns and the torso sways independently.
  function playKeys(chest,t,s,b,female){
    const {x,lift}=performancePose(t,s>0?0:1);
    inverse.copy(chest).invert();
    tip.set(-19.42+.016*cos(3.7*t+s),1.297+lift,20.1675+x).applyMatrix4(inverse);
    reach(chest,s,b,female);
    joint(b+5,chest,tip.x,tip.y,tip.z,-1.437+.044*sin(12.4*t+s),s*.018,0);
    bones[b+5].multiply(twist.makeRotationY(-s*1.53));
  }
  // World-space wrists stay over the edge of the table. While a shoulder
  // follows the speaker's breath, an elbow is still free to pivot.
  function atBreakfast(p,chest,t,s,b,female,emphasis,interactive){
    // The handle and top lip of each cup sit inside the fingertips'
    // natural arc. Draw the resting hand in as the wrist settles down.
    const relax=interactive?1-clamp(emphasis):0;
    const cup=s*cos(p.yaw)<0;
    const lateral=s*(.142+.049*emphasis+.013*sin(p.id+t*1.18+s)-(interactive&&cup ? .058 : 0));
    const forward=.393+.021*cos(t*.83+p.id+s)-.058*emphasis-(interactive ? (cup ? .04 : .008) : 0);
    const lift=emphasis*(.126+.051*cos(t*3.66+s))+(female ? .027 : .033)*relax;
    const Y=cos(p.yaw),X=sin(p.yaw);
    inverse.copy(chest).invert();
    tip.set(p.x+Y*lateral+X*forward,(p.tableHeight??.827)+lift,p.z+Y*forward-X*lateral).applyMatrix4(inverse);
    reach(chest,s,b,female);
    joint(b+5,chest,tip.x,tip.y,tip.z,-1.428-.54*emphasis-.178*relax,-s*(.234+.21*emphasis),0);
    bones[b+5].multiply(twist.makeRotationY(-s*(1.53-1.19*emphasis)));
  }
  const pin=new T.Vector3(),lineTarget=new T.Vector3(),plane=new T.Vector3();
  function cameraHands(p,chest,head,s,b,female,talk){
    const palm=p.camera.place(chest,head,s,p.glass*(1-talk));
    plane.setFromMatrixPosition(palm);
    tip.copy(plane).applyMatrix4(inverse.copy(chest).invert());
    reach(chest,s,b,female,true);
    tip.applyMatrix4(chest);
    p.camera.error[+(s>0)]=tip.distanceTo(plane);
    bones[b+5].copy(palm).setPosition(tip);
  }
  function sketchHands(p,chest,s,b,talk){
    const artist=p.artist,nib=s<0;
    const angle=nib?.914-.618*clamp(artist.reach):-.374;
    const palm=joint(b+5,actor,0,0,0,nib?-1.341:-1.311,angle,.021*s);
    palm.multiply(twist.makeRotationY(nib?1.263:-1.541));
    if(nib)pin.set(72,-144,55);else pin.set(-23,-116,4);
    pin.applyMatrix4(palm).sub(plane.setFromMatrixPosition(palm));
    lineTarget.copy(nib?artist.tip:artist.hold);
    tip.copy(lineTarget).sub(pin).applyMatrix4(inverse.copy(chest).invert());
    reach(chest,s,b,true,false,true);
    palm.setPosition(plane.copy(tip).applyMatrix4(chest));
    artist[nib?'off':'rest']=plane.add(pin).distanceTo(lineTarget)
  }
  function ledgerHands(p,chest,t,s,b,talk){
    const stroke=t*.543,phase=stroke%1;
    const cycle=Math.floor(stroke)%6;
    const write=p.writing*(1-talk);
    const retract=ease(clamp((phase-.793)/.207));
    const nib=s<0;
    const u=nib?mix(-.187,-.063-.18*ease(clamp(phase/.791))*(1-retract)+.0042*sin(t*44),write):.212+.014*cos(t*.893);
    const row=.247+cycle*.035;
    const v=nib?mix(.277,mix(row,cycle===5?.247:row+.035,retract)+.0048*sin(t*42),write):.269+.029*sin(t*.498);
    const lift=.00013+.0031*Math.pow(.5+.5*cos(t*35.27),4)+.028*sin(retract*PI);
    const h=nib?1.122+mix(.092,lift,write):1.146+talk*(.085+.054*cos(t*1.977));
    lineTarget.set(p.x-u,4.6+h,-395.46-v);
    const palm=joint(b+5,actor,0,0,0,nib?-1.32:-1.442,0,0);
    palm.multiply(twist.makeRotationY(nib?1.263:-1.541));
    if(nib)pin.set(72,-144,55);else pin.set(-23,-116,4);
    pin.applyMatrix4(palm).sub(plane.setFromMatrixPosition(palm));
    tip.copy(lineTarget).sub(pin).applyMatrix4(inverse.copy(chest).invert());
    reach(chest,s,b,true);
    palm.setPosition(plane.copy(tip).applyMatrix4(chest));
    if(nib){
       p.nib={x:plane.x+pin.x,y:plane.y+pin.y,z:plane.z+pin.z,off:Math.hypot(plane.x+pin.x-lineTarget.x,plane.y+pin.y-lineTarget.y,plane.z+pin.z-lineTarget.z)};
    }
  }
  function reach(chest,s,b,female,camera=false,sketching=false,guide=null){
    ax.set(s*(female?168:183),446,1);
    dir.subVectors(tip,ax);
    const length=clamp(dir.length(),85,571.95);
    dir.normalize();
    tip.copy(ax).addScaledVector(dir,length);
    const projection=(310*310-262*262+length*length)/(2*length);
    if(sketching)pole.set(s*.876,-1.346,.241);
    else if(camera)pole.set(s*(s<0?.572:.19),-1.23,-.24);
    else if(guide)pole.fromArray(guide); // Optional work-space elbow guide, in the chest frame.
    else pole.set(s*.51,-.14,-1);
    pole.addScaledVector(dir,-pole.dot(dir)).normalize();
    hinge.copy(ax).addScaledVector(dir,projection).addScaledVector(pole,Math.sqrt(max(0,310*310-projection**2)));
    function link(i,a,c){
     const q=rotation.setFromUnitVectors(down,delta.subVectors(c,a).normalize());
     bones[i].makeRotationFromQuaternion(q).setPosition(a).premultiply(chest);
    }
    link(b+3,ax,hinge);link(b+4,hinge,tip);
    bones[b+4].multiply(twist.makeRotationY(-s*1.27));
  }
  const palmGoal=new T.Matrix4(),wristQ=new T.Quaternion(),goalQ=new T.Quaternion(),palmScale=new T.Vector3(),pinPoint=new T.Vector3();
  function teacup(q,s,b,chest,palm){
    // One palm fits around the outside of the glass. The other curls around
    // the loop. Move to each contact first, then use the same two-link solve
    // as the keyboard and the boat. All positions here are in world metres.
    const u=q.arms;
    palmGoal.makeRotationFromEuler(euler.set(-1.571,PI+(s>0?-.028:.123),0,'YXZ'));
    palmGoal.scale(scale.set(.001018,.001018,.001018));
    if(s>0)pinPoint.set(-32,-89,3);
    else pinPoint.set(17,-71,6);
    pinPoint.applyMatrix4(palmGoal);
    lineTarget.set(q.x+(s>0?-.135:.069),q.y+(s>0?.065:.066),q.z-(s>0?.002:.009)).sub(pinPoint);
    palm.decompose(plane,wristQ,palmScale);
    plane.lerp(lineTarget,u);plane.y+=.109*sin(PI*u);
    palmGoal.decompose(delta,goalQ,palmScale);
    palm.makeRotationFromQuaternion(wristQ.slerp(goalQ,u)).scale(palmScale);
    tip.copy(plane).applyMatrix4(inverse.copy(chest).invert());
    reach(chest,s,b,true,false,false,[s*.696,-1.243,-.313]);
    palm.setPosition(tip.applyMatrix4(chest));
    // Let the forearm pronate towards the hand. The hand contact stays
    // pinned while the cuff rotates about the actual elbow-to-wrist axis.
    const fore=bones[b+4];
    dir.setFromMatrixColumn(palm,0);
    const rx=ax.setFromMatrixColumn(fore,0).dot(dir);
    const rz=ax.setFromMatrixColumn(fore,2).dot(dir);
    fore.multiply(twist.makeRotationY(u*atan2(-rz,rx)))
  }
  // Leda smooths the mending on her coat. Resolve the right forearm first:
  // the contact is an actual shell button on bone 8, never a point in air.
  // Keep both solves in the same chest frame even on a breathing cycle.
  const work=new T.Matrix4(),finger=new T.Vector3(),guide=[0,0,0];
  const across=new T.Vector3(),upAxis=new T.Vector3(),sideAxis=new T.Vector3();
  function mending(chest,u,s,b,palm,t,reveal){
    inverse.copy(chest).invert();
    const left=s===1,fore=bones[b+4];
    work.multiplyMatrices(inverse,palm);
    wristQ.setFromRotationMatrix(work);
    tip.setFromMatrixPosition(work);
    if(left){
      // Left index just grazes the thread, palm down, thumb on the inside.
      upAxis.set(1,.171,.05).normalize();
      across.set(-.139,.905,-.436);
      const press=sin(3.41*t+.1);
      lineTarget.set(-49.6-1.4*(1-press*press),-188-3.7*sin(t*4.4),10.7*press).applyMatrix4(bones[8]).applyMatrix4(inverse);
    }else{
      upAxis.set(-1,.221+.043*sin(t*1.91),-.176).normalize();
      across.set(-.19,-1,-.154);
      lineTarget.set(-35+3*sin(t*2.05),215+5*cos(t*2.71)+51*reveal,259+3*cos(t*1.74)+23*reveal);
    }
    sideAxis.crossVectors(across,upAxis).normalize();
    across.crossVectors(upAxis,sideAxis);
    palmGoal.makeBasis(across,upAxis,sideAxis);
    goalQ.setFromRotationMatrix(palmGoal);
    if(left)lineTarget.sub(finger.set(-25.52,-147.68,30.12).applyMatrix4(palmGoal));
    tip.lerp(lineTarget,u);
    tip.z+=(left?84:104)*sin(PI*u);
    tip.x+=s*43*sin(PI*u);
    tip.y+=(left?217+30*u:-38)*sin(PI*u);
    // At rest recover the existing elbow, so A/B and the first moving
    // frame coincide exactly. During flexion let it swing out to the side.
    plane.setFromMatrixPosition(fore).applyMatrix4(inverse).sub(ax.set(s*168,446,1));
    dir.setFromMatrixPosition(work).sub(ax).normalize();
    plane.addScaledVector(dir,-plane.dot(dir)).normalize();
    plane.lerp(pinPoint.set(s*.92,-1.27,-.43),u).toArray(guide);
    reach(chest,s,b,true,false,false,guide);
    palm.makeRotationFromQuaternion(wristQ.slerp(goalQ,u)).setPosition(tip).premultiply(chest);
    // Pronation: the cuff faces the eyes while the hand relaxes downwards.
    // Match the previous forearm about its long axis on entry and exit.
    across.setFromMatrixColumn(work,0);
    across.lerp(left?sideAxis.set(-.16,.95,-.23):sideAxis.set(-.06,-.93+.26*reveal,-.36-.43*reveal),u);
    work.multiplyMatrices(inverse,fore);
    const rx=ax.setFromMatrixColumn(work,0).dot(across),rz=ax.setFromMatrixColumn(work,2).dot(across);
    fore.multiply(twist.makeRotationY(atan2(-rz,rx)))
  }
  function palmSwitch(q,u,s,b,female,chest,palm,mm){
    // Both hands have the thumb on the inside. Calibrate the low point
    // of the finger pad separately for the two hand meshes. The spring
    // and the wrist travel 27 mm together.
    const pitch=0.152,h=female?.906:1;
    const c=cos(pitch),d=sin(pitch);
    palmGoal.makeBasis(across.set(0,-c,d),upAxis.set(0,-d,-c),sideAxis.set(1,0,0));
    palmGoal.scale(scale.setScalar(mm));
    const contact=pinPoint.set(female?27.88:28.65,-62*h,2*h).applyMatrix4(palmGoal);
    lineTarget.set(q.deskX-.214,q.y+1.203-.027*q.down,q.deskZ-.119).sub(contact);
    palm.decompose(plane,wristQ,palmScale);
    plane.lerp(lineTarget,u);
    plane.y+=.209*sin(PI*u);
    plane.x-=.114*sin(PI*u);
    goalQ.setFromRotationMatrix(work.extractRotation(palmGoal));
    pin.setFromMatrixPosition(palm);
    palm.makeRotationFromQuaternion(wristQ.slerp(goalQ,u)).scale(palmScale);
    tip.copy(plane).applyMatrix4(inverse.copy(chest).invert());
    // Recover the pole of the resting elbow before guiding it outwards.
    const fore=bones[b+4];
    plane.setFromMatrixPosition(fore).applyMatrix4(inverse).sub(ax.set(s*(female?168:183),446,1));
    dir.copy(pin).applyMatrix4(inverse).sub(ax).normalize();
    plane.addScaledVector(dir,-plane.dot(dir)).normalize();
    plane.lerp(pinPoint.set(-.82,-1,-.22),u).toArray(guide);
    reach(chest,s,b,female,false,false,guide);
    palm.setPosition(tip.applyMatrix4(chest));
    dir.setFromMatrixColumn(palm,0);
    const rx=ax.setFromMatrixColumn(fore,0).dot(dir);
    const rz=ax.setFromMatrixColumn(fore,2).dot(dir);
    fore.multiply(twist.makeRotationY(atan2(-rz,rx)))
  }
  function pose(p,t,dist,continuous,eye,actors,projector){
    const {id,x,z,y=0,yaw=0,stride=0,speed=0,act='idle'}=p;
    const state=states[id],job=appearance(p),female=!(job%2);
    const seated=p.chair>0;
    const dt=t-state.old,reset=!continuous||dt<0||dt>.34||state.job!==job;
    const blend=reset?1:1-Math.exp(-dt*7.9);
    state.old=t;
    if(state.job!==job){dyes(values,id*slots+192,job,id,p.name);state.job=job}
    // A fixed-frame capture must ignore both the previous gesture and
    // hysteresis at LOD thresholds, even when the timestamp is unchanged.
    const last=reset?-1:state.lod;
    const lod=state.lod=dist<(last===0?4.82:4.12)?0:dist<(last===1?18:15.9)?1:2;
    const film=(p.name==='Emi'||p.name==='Lev')?
      screening(state,p,t,dt,!reset,eye,dist,actors,projector):null;
    const moving=film?1-film.quiet:1;
    const social=p.social,visit=p.visit;
    const move=state.move=visit?visit.pace:mix(state.move,act==='walk'&&speed>.005?(social?ease(clamp(speed/.63)):1):0,blend);
    const talk=state.talk=mix(state.talk,social?social.voice:act==='talk'?moving:0,blend);
    const wrist=state.wrist=mix(state.wrist,act==='wrist'?1:0,blend);
    const watch=state.watch=mix(state.watch,act==='watch'?moving:0,blend);
    const free=clamp(1-move-talk-wrist-watch),seed=state.seed;
    const size=p.hero?1.018:state.h+(female?-.013:.048),wide=p.hero?1.007:size+state.f+(job===3?.031:job===4?-.034:0);
    const mm=size*.001;
    const reply=p.hero?null:converse(state,p,t,dt,!reset,eye,dist,actors,film);
    const seam=p.name==='Leda',phase16=seam?t%16:0;
    let hem=0,mend=0,settle=0,reveal=0;
    if(seam){
      // Unwind the sequence in reverse when addressed. Only the line
      // about her cuffs keeps her hands working while she answers.
      const elapsed=t-(p.showCuff??-20);
      const explaining=elapsed>=0&&elapsed<6.64&&act==='talk';
      const goal=clamp(explaining?min(elapsed*1.32,(6.622-elapsed)*1.36):
        act==='talk'?0:min(phase16-2.4,10.04-phase16),0,2.52);
      const current=state.lift??goal,span=dt*(goal<current?1.38:1.32);
      const lift=state.lift=reset?goal:current+clamp(goal-current,-span,span);
      hem=ease(clamp(lift/1.72));
      mend=ease(clamp((lift-1.12)/1.4));
      if(explaining){
         mend*=ease(clamp((4.456-elapsed)/1.394));
         reveal=ease(clamp((elapsed-3.74)/.827))*ease(clamp((6.271-elapsed)/.871))
      }
      // A second J or a missed word can interrupt the final reveal.
      // A hand already at rest must not jump back onto the cuff.
      if(!reset&&state.mend!==undefined){
         mend=clamp(mend,state.mend-1.611*dt,state.mend+1.6*dt);
         reveal=clamp(reveal,state.reveal-2.24*dt,state.reveal+2.24*dt)
      }
      state.mend=mend;state.reveal=reveal;
      settle=ease(clamp(lift*.98))
    }
    const sitting=p.sitting;
    const duty=p.duty,press=duty?.arm||0;
    let bodyYaw=reply?.yaw??yaw;
    if(duty)bodyYaw+=press*atan2(sin(duty.angle-bodyYaw),cos(duty.angle-bodyYaw));
    rot.setFromEuler(euler.set(0,p.helm?PI:bodyYaw,0));
    if(p.helm)rot.premultiply(p.bank);
    actor.compose(pos.set(x,y,z),rot,scale.set(wide*.001,mm,mm));

    const beat=visit?visit.beat:p.hero?p.beat:(stride/(1.268*size)+state.beat)%1;
    const flight=p.hero?ease(clamp(p.jump/.39)):0;
    const walk=beat*PI*2;
    const swing=move*sin(walk),roll=move*cos(walk);
    const breath=sin(seed+t*1.71);
    const relax=sin(seed+t*.45);
    const idle=free*(.45+.52*relax);
    const look=sin(seed*.7+t*.77+1.36*cos(.71*t+seed));
    const gait=cos(seed+t*1.13);
    const chat=t*3.18+seed;
    const hand=(.47+.53*cos(chat*.55))*talk;
    // Plant the feet differently from person to person. Subtle opposing
    // rolls of the belt and clavicles transfer weight to the supporting
    // leg. Hands engaged in a task retain their exact target poses.
    const standing=!(seated||seam||p.helm||p.work||p.stage||p.treads||p.stepping||p.table||
      p.duty||p.artist||p.nursery||p.camera||p.stall||p.counter||p.coffee||p.tea||film);
    const rest=standing?(1-move)*(1-flight)*(visit?1-max(visit.sit,visit.bend):1):0,lead=cos(.62*seed)>0?1:-1;
    const easeBack=rest*(1-.57*wrist-.36*watch)*(1-.29*talk);
    const support=(.46*lead+.616*sin(seed+t*.408)+.118*breath)*easeBack;
    const open=rest*(.5+.5*cos(2.35*seed));
    const footFront=lead*(74+26*sin(.95*seed));
    const bodyTurn=easeBack*(.093*lead+.027*relax);
    // Keep both hands in front of bulky chest accessories while talking
    // and reading the watch. The elbow restores the forearm angle.
    const clearance=(talk+wrist)*(p.name==='Tess'?.295:p.name==='Orrin'?.20:p.name==='Rook'?.136:0);
    const nod=sin(chat*1.4)*.06*talk;
    const stepRange=336;
    const left=step(beat,stepRange,move,-1,32);
    const right=step((beat+.5)%1,stepRange,move,1,32);
    // Heel-contact compression keeps the pelvis inside the reach of both
    // limbs, while in double support the head is at its lowest.
    const ext=max(Math.abs(left),Math.abs(right));
    let hipY=p.hero&&!seated?940+breath*1.8-move*(60+36*cos(4*PI*beat-.268))-
       (p.stepping?60:0)-flight*51-94*p.impact:
       seated?p.chair/mm+89+breath:941-8*move+breath*1.8-69*(ext/stepRange)**2;
    // Stay within the physical reach of both legs. The world-space
    // ankle anchors themselves remain fixed while the body passes them.
    if(p.treads&&p.hero)for(const shoe of p.treads.feet){
      const [z,h]=shoe.local;
      hipY=min(hipY,94+h/mm+Math.sqrt(max(0,849**2-(z/mm)**2)))
    }
    const pulse=p.stage?sin(t*2*PI*recital.bpm/60):0;
    if(seam)hipY-=5;
    hipY-=rest*(3+1.5*open)+2*support*support;
    const hipX=(seam?-21+9*hem:0)-swing*18+idle*(12-10*rest)+support*35+(p.stage?34*sin(t*1.204):0);
    // The long bench is a little lower than the cafe cushions. Transfer
    // weight over planted ankles before extending either leg.
    if(visit){
      hipY=mix(938+breath-4*move-5*move*cos(4*PI*beat),(-.7905-y)/mm+129+breath,visit.sit);
      for(let i=0;i<2;i++){
        const foot=visit.feet[i];
        const across=foot.x/(wide*.001)-(i?96:-96)-hipX;
        hipY=min(hipY,95+foot.y/mm+Math.sqrt(max(0,848.75**2-(foot.z/mm)**2-across**2)))
      }
    }
    const run=p.hero?(.18+.82*p.run)*move:clamp((speed-1.52)*.78)*move;
    const torsoLean=.124*press+.078*hem+(p.artist?.067+.136*p.artist.pen*(1-talk):0)+(p.nursery?.078+.118*p.writing*(1-talk):0)+(p.stage?.083+.012*pulse:0)+(seated?.088:0)+move*.067+run*.142+talk*.036+wrist*.062+idle*.017;
    joint(0,actor,hipX,hipY,0,.015,-roll*.084-bodyTurn*.24,-swing*.042+.049*support);
    const tilt=visit?.056*visit.sit+.513*visit.bend:0;
    const chest=joint(1,actor,hipX,hipY+43+breath*3,0,torsoLean+(reply?.lean||0)-.016*easeBack+tilt,
      roll*.12-.13*wrist+.09*hand+.05*idle+(reply?.shoulder||0)*(1-press)+bodyTurn+(visit?.twist||0),
      swing*.031-.036*idle+talk*.019*gait+(reply?.roll||0)-(sitting?.lean||0)-.028*support);
    let headTilt=(p.lookPitch||0)+pulse*.046-.11*run+nod+.428*wrist-.119*watch+.047*gait*free-.044*move;
    let glance=clamp((p.lookYaw||0)-.093*roll-.05*wrist+.14*look*talk+.292*look*free+.46*look*watch-bodyTurn,-1.06,1.06);
    if(duty?.eye){
      headTilt=mix(headTilt,.525+.027*breath,duty.eye);
      glance=mix(glance,-.092+.024*look,duty.eye)
    }
    if(hem>0){
      headTilt=mix(headTilt,.506+.017*breath,hem);
      glance=mix(glance,-.219+.036*sin(t*2.18),hem)
    }
    if(reply){
      turnHead(reply,chest,p,headTilt,glance);
      headTilt=reply.xHead;glance=reply.yHead;
    }
    if((p.nursery||p.camera||p.artist)&&!talk){
      glance=p.lookYaw+.019*look;
      headTilt=p.lookPitch+.024*gait;
    }
    if(sitting){
      const w=sitting.amount;
      headTilt=mix(headTilt,clamp(sitting.pitch,-.46,.33)+.018*gait,w);
      glance=mix(glance,sitting.yaw+.023*look,w)
    }
    if(social){
      const r=social,listen=r.listen*ease(.5+.5*sin(.87*t+seed));
      const neighbour=states[r.other].h+(r.otherFemale?-.013:.048);
      const level=atan2((size-neighbour)*1.633+(visit?.388*(visit.peer-visit.sit):0),max(r.range,.7));
      glance=mix(glance,clamp(r.heading+r.aside-bodyTurn,-1.068,1.068)+.044*look-.064*hand,r.attend);
      headTilt=mix(headTilt,level*.85-torsoLean+.027*breath+nod+
        listen*(.022+.075*sin(t*5.26+seed))-.086*r.hello-.117*Math.abs(r.aside),r.attend)
      if(visit){
        const focus=visit.look||0;
        glance=mix(glance,visit.rail||0,focus)-visit.twist;
        glance=clamp(glance-.075*roll,-1.106,1.106);
        headTilt=mix(headTilt,-.065+.021*look,focus)-.662*tilt;
        if(visit.check){
          headTilt=mix(headTilt,.628+.021*look,visit.check);
          glance=mix(glance,.146,visit.check)
        }
      }
      if(p.cuppa){
        const {lift,sip}=p.cuppa;
        glance=mix(glance,.039*look,lift);
        headTilt=mix(headTilt,.03+.183*sin(PI*lift)-.236*sip,lift)
      }
    }
    const cup=p.hero&&p.tea&&p.warm;
    if(cup?.arms>0){
       const k=cup.arms*(1-cup.pickup*.913);
       headTilt=mix(headTilt,.259,k);glance=mix(glance,.513,k)
    }
    state.lastTilt=headTilt;state.lastGlance=glance;
    const head=joint(2,chest,0,552,7,headTilt,glance,.019*breath+.052*hand+(reply?.headBank||0)-(sitting?.lean||0)*.872+.049*support);
    // The head, close-fitting glasses and hair keep a single shared
    // transform. The nape blends back onto the unscaled collar joint.
    head.scale(scale.set(female?1.046:1.039,1.023,1.027));
    if(sitting){
      sitting.nose.set(0,110,80).applyMatrix4(head);
      sitting.sight.set(0,0,1).transformDirection(head);sitting.valid=true
    }
    joint(3,chest,0,1.9+move*cos(walk*2)*5,-3,.012*move,-swing*.021,swing*.024);

    for(let turn=0;turn<2;turn++){
      const s=turn?1:-1,b=turn?10:4,u=(beat+turn*.5)%1;
      const airborne=clamp((u-.53)/.47);
      const arc=sin(airborne*PI);
      const pivot=reply?.shift||0,phase=pivot?reply.stepTime*2*PI+s*PI*.5:0;
      let rise=move*arc*(89+34*cos(airborne*PI)+122*run)+(pivot?pivot*max(0,sin(phase))*36:0);
      let toe=move*arc*(.206+.251*cos(airborne*PI));
      let stepZ=seated?(493+44*s*cos(seed))*(p.seatedStride??1):turn?right:left;
      if(seam)stepZ-=s*48;
      if(p.hero&&!seated){
        const [z,dy,phase]=p['foot'+turn],swing=sin(PI*phase)*move;
        const jumpUp=clamp(.5+p.air/13);
        rise=mix(dy/mm+swing*((p.stepping?204:133)+142*run+57*cos(PI*phase)),
          turn?252+49*jumpUp:107+128*(1-jumpUp),flight);
        toe=mix(swing*(.231+.421*run+.262*cos(PI*phase)),turn?.51:-.126,flight);
        stepZ=mix(mix(s*32,z/mm,move),turn?-224:282,flight);
        if(p.treads){rise=dy/mm;stepZ=z/mm;toe=-.159*Math.sin(phase*PI)}
      }
      stepZ+=s*(footFront-32)*rest;
      let stanceX=(96+(1-move)*(38+14*watch+8*s*idle)-move*8-23*rest+11*open)*s;
      let stanceYaw=s*.102*(1-move)+(pivot?pivot*cos(phase)*.18:0)+.071*s*open;
      // Six short alternating footfalls turn the walker on the pavement.
      // A grounded shoe holds its world-space heading until the next step.
      if(social?.pivot){
        const u=social.pivot,sign=social.direction,offset=s===sign?0:1;
        const j=min(2,max(0,Math.floor((6*u-offset)/2)));
        const q=clamp(6*u-offset-2*j);
        const from=j?(2*j+offset-.5)/6:0,to=j===2?1:(2*j+offset+1.5)/6;
        const d=sign*3.12*(mix(from,to,ease(q))-u),x=stanceX;
        stanceX=x*cos(d)+stepZ*sin(d);
        stepZ=stepZ*cos(d)-x*sin(d);
        rise+=42*sin(PI*q);stanceYaw+=d;
      }
      let liftY=hipY+s*4.7*support;
      if(rest>.001&&!visit){
        const across=stanceX-96*s-hipX;
        const reach=95+rise+Math.sqrt(max(0,849.64**2-stepZ*stepZ-across*across));
        liftY=mix(liftY,min(liftY,reach),clamp(rest*2));
      }
      if(visit){
        const f=visit.feet[turn];
        stanceX=f.x/(wide*.001);stepZ=f.z/mm;
        liftY=hipY;rise=f.y/mm;toe=f.toe;stanceYaw=f.yaw
      }
      const gap=liftY-95-rise;
      const fall=visit?hypot(gap,stanceX-hipX-96*s):gap;
      const length=clamp(hypot(fall,stepZ),10,849.995);
      const thigh=atan2(-stepZ,fall)-acos(clamp((length*length+6800)/(858*length),-1,1));
      const bend=PI-acos(clamp((429*429+421*421-length*length)/(2*429*421),-1,1));
      const outward=(stanceX-96*s-hipX)/850;
      const upper=joint(b,actor,hipX+s*96,liftY,0,thigh,0,outward);
      if(visit){
        upper.makeRotationZ(atan2(stanceX-96*s-hipX,gap)).multiply(twist.makeRotationX(thigh));
        upper.setPosition(hipX+s*96,liftY,0).premultiply(actor)
      }
      const shin=joint(b+1,upper,0,-429,0,bend);
      if(visit)joint(b+2,actor,stanceX,95+rise,stepZ,toe,stanceYaw,0);
      else joint(b+2,shin,0,-421,0,toe-thigh-bend,stanceYaw,-outward);

      if(p.helm){
        // Solid grip in world space, including pitch, bank and the
        // actual angle of the wheel. Solve the sleeves back to the palm.
        const palm=p.helm(s,bones[b+5]);
        inverse.copy(chest).invert();
        tip.setFromMatrixPosition(palm).applyMatrix4(inverse);
        reach(chest,s,b,female,false,false,[s*.837,-1.197,-.241]);
        palm.setPosition(tip.applyMatrix4(chest));
        continue
      }
      if(p.work){
        const [x,y,z,amount,guide]=p.work(t,s);
        inverse.copy(chest).invert();tip.set(x,y,z).applyMatrix4(inverse);
        reach(chest,s,b,female,false,false,guide);
        joint(b+5,chest,tip.x,tip.y,tip.z,-1.56+.037*sin(3*t+s),-s*.184,0);
        bones[b+5].multiply(twist.makeRotationY(-s*(1.467-.48*amount)));
        continue
      }
      if(p.stage){playKeys(chest,t,s,b,female);continue}
      const sway=(turn?-1:1)*move*cos(walk-.22);
      const dominant=turn?hand:talk-hand;
      if(p.camera){cameraHands(p,chest,head,s,b,female,talk);continue}
      if(p.artist){sketchHands(p,chest,s,b,talk);continue}
      if(p.nursery){ledgerHands(p,chest,p.letterTime,s,b,talk);continue}
      if(seated&&p.diner){atBreakfast(p,chest,t,s,b,female,dominant,continuous);continue}
      if(p.cuppa){
        const hand=bones[b+5],drinking=p.cuppa.hand===s;
        p.cuppa.place(s,head,hand,mm,t,talk);
        inverse.copy(chest).invert();
        tip.setFromMatrixPosition(hand).applyMatrix4(inverse);
        reach(chest,s,b,female,false,false,[s*(drinking?1.047-.338*p.cuppa.lift:.643),-1.27,drinking?-.227+.557*p.cuppa.lift:-.181]);
        hand.setPosition(tip.applyMatrix4(chest));
        const fore=bones[b+4];
        dir.setFromMatrixColumn(hand,0);
        const rx=ax.setFromMatrixColumn(fore,0).dot(dir),rz=ax.setFromMatrixColumn(fore,2).dot(dir);
        fore.multiply(twist.makeRotationY(atan2(-rz,rx)));
        continue
      }
      if(turn&&p.delivery){
        p.delivery.place(chest,tip,t);
        reach(chest,s,b,female,false,false,[.73,-1,-1.21]);
        joint(b+5,chest,tip.x,tip.y,tip.z,0,.094,-1.537);
        continue;
      }
      let upperX=.133+.435*sway+.019*breath-.21*dominant-.154*talk-.048*watch;
      let upperY=-s*(.042+.32*talk+.19*watch);
      let upperZ=s*(.133+.047*move+.043*gait*free+.264*dominant+.14*watch);
      let elbowX=-.284-.084*move-.182*max(0,-sway)-dominant*.96-.677*talk-.542*watch+.184*talk*cos(chat+turn*2);
      let elbowY=-s*(.12+.142*idle+.48*watch+.33*dominant);
      let elbowZ=s*(.079*talk*sin(chat)+.058*watch);
      if(turn){
        upperX=mix(upperX,-.502,wrist);
        upperY=mix(upperY,-.122,wrist);
        upperZ=mix(upperZ,.138,wrist);
        elbowX=mix(elbowX,-1.767,wrist);
        elbowY=mix(elbowY,-.815,wrist);
        elbowZ=mix(elbowZ,-.076,wrist);
      } else {
        upperX=mix(upperX,-.149,wrist);
        upperY=mix(upperY,.152,wrist);
        elbowX=mix(elbowX,-1.413,wrist);
        elbowY=mix(elbowY,.748,wrist);
      }
      if(seated){
        upperX=mix(-.396-.036*cos(seed+turn),upperX,.41*talk+.52*wrist);
        upperY+=-.09*s;
        elbowX=mix(-1.105-.038*sin(t+seed),elbowX,.45*talk+.79*wrist);
        elbowY+=-.106*s;
        elbowX=min(elbowX,-1.515-upperX);
      }
      if(p.table){
        upperX-=.18;elbowX=min(elbowX,-1.66-upperX);
      }
      if((p.stall||p.counter||p.coffee)&&(reply||!talk&&!wrist)){
        // Lean on the worktop and occasionally reach to one side.
        const reach=ease(clamp(1.48*sin(seed+t*.84+s)-.17));
        const working=reply?1-wrist:1;
        upperX=mix(upperX,-.17-.44*reach,working);upperY=mix(upperY,-s*(.052+.25*reach),working);
        elbowX=mix(elbowX,-1.32+.13*reach,working);elbowY=mix(elbowY,-s*(.39+.221*sin(t*1.17+s)),working);
      }
      if(seam){upperZ+=s*.052;upperX-=.058;elbowX-=.043}
      upperX+=run*(.33*sway-.24);elbowX-=run*1.18;
      upperX-=clearance;elbowX+=clearance;
      if(p.hero&&!seated){
        upperX=mix(.19+.14*move+(.501+.255*p.run)*sway+.024*breath,turn?-.735:.678,flight);
        upperZ+=s*(.032+.146*flight+.023*run);elbowX=mix(-.248-.53*move-.54*run,-.736,flight);
        elbowY-=s*(.061+.063*run)
      }
      const easyArm=easeBack*free*(1-(social?.hello||0));
      const tuck=easyArm*(s===lead?1:0)*ease(clamp(.37+.91*sin(.49*t+.65*seed)));
      if(easyArm){
        upperX+=easyArm*(.043*s*lead-.054*s*breath)+.219*tuck;
        upperZ+=s*(easyArm*(.012*gait*s+.028)+.128*tuck)+easyArm*(.036*idle+.028*support);
        elbowX-=easyArm*(.068+.071*sin(seed+.74*t+s))+.72*tuck;
        elbowY+=s*(.048*easyArm+.126*tuck);
        elbowZ-=s*(.021*easyArm+.156*tuck);
      }
      if(social){
        // Greeting and speech have different accents. A listener rests
        // the spare hand while the other palm moves with the sentence.
        const w=s===social.hand?1:.14;
        const h=social.hello*w;
        if(s===social.hand){
          // The palm opens on an accented syllable, then relaxes back
          // below the elbow. Keep the gesture on the free side of a bag.
          const point=.5+.5*sin(chat*.66+seed);
          upperX=mix(upperX,-.17-.31*point,talk);
          upperZ=mix(upperZ,s*(.28+.108*point),talk);
          upperY=mix(upperY,-s*.145,talk);
          elbowX=mix(elbowX,-1.018-.484*point+.143*cos(chat),talk);
          elbowY=mix(elbowY,-s*(.293+.089*point),talk);
        }
        upperX=mix(upperX,-.836+.072*gait,h);
        upperZ=mix(upperZ,s*.596,h);
        elbowX=mix(elbowX,-1.804,h);
        elbowZ=mix(elbowZ,s*.31*sin(7*t+seed),h);
        elbowY=mix(elbowY,-s*.148,h);
        if(s!==social.hand){
          upperX=mix(upperX,.124,talk*.811);
          upperZ=mix(upperZ,s*.136,talk*.756);
          elbowX=mix(elbowX,-.293,talk*.859);
        }
      }
      let pose=sleeves(state.arm[turn],reply,p,s,upperX,upperY,upperZ,elbowX,elbowY,elbowZ,
        (turn?-1.61:.30)*wrist+s*dominant*.44-s*.187*tuck,.047+.26*dominant*cos(chat+turn)-.104*wrist+.502*tuck,
        -.377*s*talk-.35*s*wrist-s*.086*tuck,s*(.107*tuck+.02*easyArm-.071-.155*dominant));
      if(social&&s===social.hand){
        pose.spin=mix(pose.spin,s*(.692+.654*sin(chat*.62)),talk);
        pose.py=mix(pose.py,-s*(.11+.097*gait),talk);
        pose.pz=mix(pose.pz,s*(.085+.083*breath),talk);
        pose.spin=mix(pose.spin,-s*1.17,social.hello);
        pose.px=mix(pose.px,-.134+.094*cos(7.4*t+seed),social.hello);
      }
      if(duty){
         // Keep the far hand out of the bell while explaining the line.
         // The near arm leaves the seam of the coat before the button.
         const guard=turn?.869:.766+.234*press;
         const q=pose=Object.assign(state.stooped??={},pose);
         q.ux=mix(q.ux,.118,guard);q.uy=mix(q.uy,-s*.046,guard);q.uz=mix(q.uz,s*.173,guard);
         q.ex=mix(q.ex,-.302,guard);q.ey=mix(q.ey,-s*.13,guard);q.ez*=1-guard;
         q.spin*=1-guard;q.px=mix(q.px,.049,guard);q.py*=1-guard;q.pz=mix(q.pz,-s*.071,guard);
      }
      if(settle>0){
         // A stable starting pose keeps the wrists on the same side
         // of the bend while the listener turns to face the speaker.
         const joint=pose=Object.assign(state.raised??={},pose);
         joint.ux=mix(joint.ux,.072,settle);joint.uy=mix(joint.uy,-s*.042,settle);joint.uz=mix(joint.uz,s*.19,settle);
         joint.ex=mix(joint.ex,-.326,settle);joint.ey=mix(joint.ey,-s*.16,settle);joint.ez*=1-settle;
         joint.spin*=1-settle;joint.px=mix(joint.px,.047,settle);joint.py*=1-settle;joint.pz=mix(joint.pz,-s*.071,settle)
      }
      if(sitting)windowGesture(sitting,pose,s);
      const arm=joint(b+3,chest,s*(female?168:183),446,1,pose.ux,pose.uy,pose.uz);
      const fore=joint(b+4,arm,0,-310,0,pose.ex,pose.ey,pose.ez);
      // Pronation is local to the forearm. Rotating at the elbow instead
      // would aim the back of the display at its wearer.
      fore.multiply(twist.makeRotationY(pose.spin));
      const palm=joint(b+5,fore,0,-262,0,pose.px,pose.py,pose.pz);
      if(easyArm>.001){
        // A narrow jacket can rest a hand against the thigh, a long coat
        // needs another fold's worth of clearance. Work in thigh space
        // so the hand follows the shifting hips while the elbow relaxes.
        inverse.copy(upper).invert();
        const coat=job===2||job===6;
        tip.set(-24*s,-142,6).applyMatrix4(palm).applyMatrix4(inverse);
        const radius=coat?112:86;
        const side=hypot(tip.x+s*11,(tip.z+6)*(coat?.69:.83));
        tip.setFromMatrixPosition(palm).applyMatrix4(inverse);
        const wristSpan=hypot(tip.x+s*11,(tip.z+6)*(coat?.69:.83));
        const angle=clamp(max((radius+17-side)*.00161,(radius+26-wristSpan)*.00189),0,.131)*easyArm;
        if(angle>0){
          joint(b+3,chest,s*(female?168:183),446,1,pose.ux,pose.uy,pose.uz+s*angle);
          joint(b+4,arm,0,-310,0,pose.ex,pose.ey,pose.ez);
          fore.multiply(twist.makeRotationY(pose.spin));
          joint(b+5,fore,0,-262,0,pose.px,pose.py,pose.pz)
        }
      }
      if(visit&&visit.sit>0){
        // The hands follow the knees as he leans out of the seat, then
        // release in an outward arc. Aim the elbow behind the sleeve.
        const w=ease(clamp(visit.sit*1.31));
        palm.decompose(plane,wristQ,palmScale);
        const glance=s>0?visit.check:0;
        palmGoal.makeRotationFromEuler(euler.set(-1.257-.208*glance,-s*(.127+.917*glance),0,'YXZ'));
        palmGoal.multiply(twist.makeRotationY(-s*1.273));
        palmGoal.setPosition(s*133-75*glance,hipY+121+4*sin(t*.88+s)+191*glance,278+18*s+32*visit.bend);
        palmGoal.premultiply(actor).decompose(lineTarget,goalQ,palmScale);
        plane.lerp(lineTarget,w);
        plane.x+=s*.131*sin(PI*w);
        palm.makeRotationFromQuaternion(wristQ.slerp(goalQ,w)).scale(palmScale);
        tip.copy(plane).applyMatrix4(inverse.copy(chest).invert());
        reach(chest,s,b,female,false,false,[s*.717,-1.079,-.741]);
        palm.setPosition(tip.applyMatrix4(chest));
        dir.setFromMatrixColumn(palm,0);
        const rx=ax.setFromMatrixColumn(fore,0).dot(dir);
        const rz=ax.setFromMatrixColumn(fore,2).dot(dir);
        fore.multiply(twist.makeRotationY(atan2(-rz,rx)))
      }
      if(turn?mend>0:hem>0)mending(chest,turn?mend:hem,s,b,palm,t,reveal);
      if(press>0&&!turn)palmSwitch(duty,press,s,b,female,chest,palm,mm);
      if(cup?.arms>0)teacup(cup,s,b,chest,palm);
      if(sitting)joinElbows(sitting,t,s,chest,arm,fore,palm);
      if(turn&&reply?.ear>.0001)adjustPhones(chest,head,arm,fore,palm,reply.ear);
      if(film){
        paperPlane(film,states[film.other.id]?.viewer,t,dt,s,upper,chest,arm,fore,palm);
        if(!turn&&!film.emi){film.sleeve.copy(arm);film.stamp=t}
      }
    }
    // Keep the driver's hands and torso fully posed while the head
    // stays behind the near clip of the first-person camera.
    if(p.atWheel)bones[2].makeScale(.000001,.000001,.000001).setPosition(eye);
    // Matrices are stored as affine rows to save one texture fetch.
    for(let b=0,k=id*slots;b<16;b++,k+=12){
      const m=bones[b].elements;
      values[k]=m[0];values[k+1]=m[4];values[k+2]=m[8];values[k+3]=m[12];
      values[k+4]=m[1];values[k+5]=m[5];values[k+6]=m[9];values[k+7]=m[13];
      values[k+8]=m[2];values[k+9]=m[6];values[k+10]=m[10];values[k+11]=m[14];
    }
    const k=id*slots+216;
    values[k]=x;values[k+1]=y;values[k+2]=z;values[k+3]=size;
    // Offsets remain deterministic on reversing a film frame. Lid and jaw
    // shapes are independent of walking, speaking and breathing cycles.
    const period=3.1+.31*(id%8),a=(t+state.beat*period)%period;
    values[k+4]=ease(clamp(1-Math.abs(a-.15)/(a<.15?.082:.134)));
    const syllable=.51+.32*sin(t*21+seed)+.17*cos(t*31+seed);
    values[k+5]=talk*clamp(1.27+1.25*sin(t*3.78+seed))*syllable*.238;
    values[k+6]=.76*look+.19*Math.tanh(5*sin(5.3*t+seed));
    values[k+7]=.15*gait-.67*wrist-.11*talk-.72*hem;
    if(p.train){
      // Fixed saloon strip over the central aisle. The outside pools of
      // light remain stationary as the passengers move through the city.
      values.set([x,14.96,64.246,1,.872,.946,1.06,1],k+8);
    }else light(values,k+8,x,y+(seated?1.08:1.38),z);
    values[k+15]=p.hero?-p.jump:talk;
    if(social){
      values[k+6]*=1-.83*social.attend;
      values[k+7]-=social.attend*.091;
      if(visit?.check){
        values[k+6]*=1-visit.check;values[k+7]-=.737*visit.check
      }
      values[k+15]=min(1,.331*social.attend+.827*talk+.471*social.hello)
      if(p.cuppa){
        values[k+7]-=.492*p.cuppa.lift;
        values[k+5]=mix(values[k+5],.028,p.cuppa.sip)
      }
    }
    if(reply)speakFace(reply,head,values,k);
    if(sitting){
       if(sitting.speaking)values[k+5]=clamp(1.19+1.177*sin(t*3.78+seed))*syllable*.229;
       values[k+6]=mix(values[k+6],.09*look,sitting.amount);
       values[k+7]=mix(values[k+7],.079*gait,sitting.amount);
       values[k+15]=min(1,sitting.smile)
    }
    return job*3+lod;
  }
  return pose;
}

function contact(poses){
  const g=new T.InstancedBufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));
  g.setIndex([0,2,1,0,3,2]);
  const m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{poses:{value:poses}},
    vertexShader:`
      uniform highp sampler2D poses;
      attribute float seat;
      ${nearVertex}
      varying vec2 pt,hip,head,L,R,kL,kR;
      varying float lLift,rLift,power;
      vec3 joint(int col){
        return vec3(texelFetch(poses,ivec2(col,int(seat)),0).w,texelFetch(poses,ivec2(col+1,int(seat)),0).w,texelFetch(poses,ivec2(col+2,int(seat)),0).w);
      }
      vec2 project(vec3 p,vec3 light,vec3 center){
        vec2 offset=(p.xz-light.xz)*clamp((p.y-center.y)/max(1.6,light.y-p.y),0.,.86);
        offset*=min(1.,1.69/(length(offset)+.001));
        return (p.xz-center.xz)+offset;
      }
      void main(){
        closePass=nearCover;
      vec4 center=texelFetch(poses,ivec2(54,int(seat)),0);
        vec4 key=texelFetch(poses,ivec2(56,int(seat)),0);
        center.y+=min(0.,texelFetch(poses,ivec2(57,int(seat)),0).a);
        vec3 l=joint(18),r=joint(36);
        L=l.xz-center.xz;R=r.xz-center.xz;
        kL=project(joint(15),key.xyz,center.xyz);
        kR=project(joint(33),key.xyz,center.xyz);
        hip=project(joint(0),key.xyz,center.xyz);
        head=project(joint(6),key.xyz,center.xyz);
        lLift=l.y-center.y;rLift=r.y-center.y;
        power=key.w;
        pt=position.xz*2.26;
        gl_Position=projectionMatrix*viewMatrix*vec4(center.xyz+vec3(pt.x,.016,pt.y),1.);
      }
    `,fragmentShader:`
      varying float closePass;
      varying vec2 pt,hip,head,L,R,kL,kR;
      varying float lLift,rLift,power;
      float capsule(vec2 a,vec2 b,float radius,float falloff){
        vec2 v=b-a;
        float t=clamp(dot(pt-a,v)/(dot(v,v)+.0001),0.,1.);
        vec2 d=pt-a-v*t;
        return exp(-dot(d,d)/(radius*radius+.0001))*(1.-t*falloff);
      }
      float contact(vec2 p,float h){
        vec2 d=pt-p;
        return exp(-dot(d,d)*55.)*(1.-smoothstep(.095,.209,h));
      }
      void main(){
        float left=max(capsule(L,kL,.135,.15),capsule(kL,hip,.163,.23));
        float right=max(capsule(R,kR,.135,.15),capsule(kR,hip,.163,.23));
        float body=capsule(hip,head,.264,.53);
        float caster=max(max(left,right),body)*(.27+.37*power);
        float occlusion=.37*exp(-dot(pt,pt)*4.31)+.76*(contact(L,lLift)+contact(R,rLift));
        gl_FragColor=vec4(.002,.001,.004,(1.-closePass)*clamp(occlusion+caster,0.,.96)*(1.-smoothstep(1.88,2.25,length(pt))));
      }
    `
  });
  return new T.Mesh(g,m);
}

export function pilots(scene,capacity=portraitRows){
  const array=new Float32Array(slots*capacity);
  const rows=new T.DataTexture(array,columns,capacity,T.RGBAFormat,T.FloatType);
  rows.magFilter=rows.minFilter=T.NearestFilter;
  const material=fabric(rows,scene.userData.spill),faces=complexion(rows,scene.userData.spill);
  const root=new T.Group();
  root.name='Neighbours · Tidefall';root.userData.animated=true;
  scene.add(root);
  const batches=[],hairBank=[];
  function add(mesh,name){
    mesh.frustumCulled=false;mesh.visible=false;mesh.name=name;
    const ids=new T.InstancedBufferAttribute(new Float32Array(capacity),1);
    ids.setUsage(T.DynamicDrawUsage);
    mesh.geometry.setAttribute('seat',ids);
    root.add(mesh);
    const cover=new T.InstancedBufferAttribute(new Float32Array(capacity),1);
    cover.setUsage(T.DynamicDrawUsage);
    mesh.geometry.setAttribute('nearCover',cover);
    const batch={mesh,g:mesh.geometry,ids,cover};
    batches.push(batch);
    return batch;
  }
  for(let style=0;style<8;style++)for(let lod=0;lod<3;lod++){
    const batch=add(new T.Mesh(outfit(style,lod),material),'Streetwear '+style+' · LOD '+lod);
    const [skull,hair]=portrait(style,lod,{split:true});
    hairBank.push(hair);
    const head=batch.head=new T.Mesh(skull,faces);
    head.name='Portrait '+style+' · LOD '+lod;head.visible=head.frustumCulled=false;
    head.geometry.setAttribute('seat',batch.ids);head.geometry.setAttribute('nearCover',batch.cover);root.add(head);
  }
  const locks=hairBank.map((g,i)=>add(new T.Mesh(g,faces),'Hair '+Math.floor(i/3)+' · LOD '+i%3));
  const feet=add(contact(rows),'Crew · contact');
  const pose=rig(capacity,array,practicals(scene));
  const visibility=new Float32Array(capacity);
  function push(batch,id){
    const i=batch.g.instanceCount++;
    batch.ids.array[i]=id;
    batch.cover.array[i]=visibility[id];
  }
  const staged=Array.from({length:capacity},()=>({box:new T.Box3(),contact:new T.Box3(),batch:0,hair:0,id:0,feet:false}));
  let size=0;
  const finish=()=>{
    for(const b of batches){
      b.mesh.visible=b.g.instanceCount>0;
      if(b.mesh.visible){b.ids.needsUpdate=true;b.cover.needsUpdate=true}
      if(b.head){b.head.visible=b.mesh.visible;b.head.geometry.instanceCount=b.g.instanceCount}
    }
  };
  // Clothing, contact shadow, face and hairstyle are filtered together.
  // Each reflection has its own frustum. All passes share one pose texture.
  scene.userData.frameCrowd=(camera,f,behind)=>{
    const p=camera.position;
    if(p.z> -377||p.z< -554||p.x< -235||p.x> -40)return;
    for(const b of batches)b.g.instanceCount=0;
    for(let i=0;i<size;i++){
       const a=staged[i];
       if(a.feet&&f.intersectsBox(a.contact)&&!behind(a.contact))push(feet,a.id);
       if(!f.intersectsBox(a.box)||behind(a.box))continue;
       push(batches[a.batch],a.id);
       push(locks[a.hair],a.id);
    }
    finish()
  };
  return function animate(t,camera,actors,continuous=true){
    if(faces.uniforms.clock)faces.uniforms.clock.value=t;
    const eye=camera.position;
    const zoom=clamp(Math.tan((camera.fov||57)*Math.PI/360)/.543,.15,1.03);
    const a=camera.rotation.y,dx=-sin(a),dz=-cos(a);
    const cone=clamp(zoom*.543*(camera.aspect||1.6)+.24,.42,2.9);
    const bank=Math.abs(camera.rotation.x);
    for(const item of batches)item.g.instanceCount=0;
    let count=0;
    const figure=scene.userData.figure;
    if(figure?.tea)figure.warm=scene.userData.atlasCity.kettle.status(t);
    material.uniforms.archiveSeat.value=figure?.archive?figure.id:-1;
    material.uniforms.cupSeat.value=figure?.tea&&figure.warm.arms>.902?figure.id:-1;
    material.uniforms.pilotSeat.value=figure?.helm?figure.id:-1;
    // The forecourt extras are visual-only. Keep their poses out of the
    // contact list and all conversation partner searches.
    const extra=scene.userData.innCast;
    const extras=extra&&extra.length&&capacity>extra.at(-1).id&&
      (actors.at(-1)?.id??-1)<extra[0].id?extra.length:0;
    const total=actors.length+extras;
    for(let k=0;k<total+(figure?1:0);k++){
      const p=k===total?figure:k<actors.length?actors[k]:extra[k-actors.length];
      if(p.cuppa&&!p.cuppa.visible)continue;
      if(count>=capacity)break;
      if(p.id<0||p.id>=capacity||!Number.isInteger(p.id))continue;
      const dist=hypot(p.x-eye.x,p.z-eye.z,(p.y||0)+1-eye.y);
      if(dist*(camera.userData?.lodScale||1)>115)continue;
      const x=p.x-eye.x,z=p.z-eye.z,front=x*dx+z*dz,side=Math.abs(x*dz-z*dx);
      // Planar reflections can see below the camera, so only reject outside
      // the shared horizontal field and keep a margin for tilting and motion.
      if(bank<1&&side>cone*(front+bank*(Math.abs(p.y-eye.y)+8))+3.78)continue;
      visibility[p.id]=obscurity(eye,figure,p);
      const batch=pose(p,t,dist*zoom,continuous,eye,actors,scene.userData.lastRow);
      const a=staged[count],s=dist<46?1.23:1.056;
      a.id=p.id;a.batch=batch;a.hair=(p.social?.hair??haircut(p.id,Math.floor(batch/3)))*3+batch%3;a.feet=dist<46&&!p.helm&&!(p.hero&&p.stepping);
      if(a.feet){
        a.contact.min.set(p.x-2.34,p.y-.157,p.z-2.34);
        a.contact.max.set(p.x+2.34,p.y+.197,p.z+2.34)
      }
      a.box.min.set(p.x-s,p.y-.17,p.z-s);
      a.box.max.set(p.x+s,p.y+2.439,p.z+s);
      push(batches[batch],p.id);
      push(locks[a.hair],p.id);
      if(a.feet)push(feet,p.id);
      count++;
    }
    rows.needsUpdate=!!count;size=count;
    finish()
  };
}


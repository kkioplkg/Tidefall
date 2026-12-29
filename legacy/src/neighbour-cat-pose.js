import * as T from 'three';

export const site={x:-171.74,y:4.6,z:-428.09};
export const station={x:site.x,z:-426.28};
export const locations={
  chair:[-.548,.509,.047],mat:[-.546,.018,.868],
  runner:[.564,.018,.868],case:[.608,.871,-.051]
};
const {abs,sin,cos,PI,sqrt,atan2,hypot,max,min}=Math;
const {chair,mat,runner}=locations,caseTop=locations.case;
const clamp=(x,l=0,h=1)=>max(l,min(h,x));
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b);
const window=(t,a,b,k)=>smooth(t,a,a+k)*(1-smooth(t,b-k,b));
const mix=(a,b,f)=>a+f*(b-a);
const turn=(a,b)=>atan2(sin(b-a),cos(b-a));
const cycle=84;
export const bones=39;
export function route(t){
  const u=t-cycle*Math.floor(t/cycle);
  const p={u,x:chair[0],y:chair[1],z:chair[2],yaw:.10,
    crouch:0,air:0,rising:0,tilt:0,pace:0,step:0,seat:1,groom:0,rest:0,stationary:true};
  function here(pos,yaw){
    [p.x,p.y,p.z]=pos;p.yaw=yaw;
  }
  function walk(a,b,start,duration){
    const k=clamp((u-start)/duration);
    const r=k*k*(3-2*k);
    p.x=mix(a[0],b[0],r);p.z=mix(a[2],b[2],r);
    p.pace=4*k*(1-k);p.step=2.82*r;
  }
  function jump(a,b,start,over,yaw){
    const high=max(a[1],b[1])+over;
    const up=sqrt((high-a[1])/4.905),down=sqrt((high-b[1])/4.905);
    const tau=u-start,duration=up+down,k=clamp(tau/duration);
    here(a,yaw);
    p.x=mix(a[0],b[0],k);p.z=mix(a[2],b[2],k);
    p.y=high-4.905*(k*duration-up)**2;
    p.air=sin(k*PI);
    p.rising=b[1]>a[1]?p.air:0;
    const spring=window(tau,-.39,.064,.188),catching=window(tau,duration-.074,duration+.396,.139);
    p.tilt=sin(k*PI)*clamp((k*duration-up)*3.31,-.69,.644);
    p.crouch=.81*spring+catching;
  }
  if(u<18.5){
    p.groom=window(u,6.1,13.94,.759);
    p.seat=1-smooth(u,17.32,18.23);
    p.yaw*=p.seat;p.stationary=u<17.3;
  }else if(u<20.1){
    jump(chair,mat,19,.089,0);p.seat=0;p.stationary=false;
  }else if(u<32.9){
    const a=smooth(u,20.77,22.203),b=smooth(u,24.88,26.16),c=smooth(u,30.96,32.66);
    here(mat,PI*.5*a-(PI*.5+.35)*b-(PI-.35+.049)*c);
    walk(mat,runner,22.23,2.492);
    p.pace=max(p.pace,.41*max(sin(a*PI),sin(b*PI),sin(c*PI)));
    p.step+=1.14*a+1.23*b+1.79*c;
    p.seat=window(u,26.05,31.2,.67);
    p.stationary=u>26.33&&u<30.78;
  }else if(u<34.67){
    jump(runner,caseTop,33.47,.147,-PI-.049);p.seat=0;p.stationary=false;
  }else if(u<56.83){
    const a=smooth(u,34.791,36.838),b=smooth(u,54.794,56.493);
    here(caseTop,mix(-PI-.049,-.207,a)-1.28*b);
    p.seat=window(u,36.6,54.94,.83);
    p.pace=.46*max(sin(a*PI),sin(b*PI));p.step=(a+b)*2.43;
    p.groom=window(u,44.166,50.12,.76);
    p.stationary=u>36.914&&u<54.113;
  }else if(u<58.73){
    jump(caseTop,chair,57.37,.303,-1.487);p.seat=0;p.stationary=false;
  }else{
    const a=smooth(u,58.91,60.37);
    p.yaw=mix(-1.487,.10,a);p.pace=.39*sin(a*PI);p.step=1.89*a;
    p.seat=smooth(u,60.2,61.44);
    p.rest=window(u,63.2,80.7,1.72);
    p.stationary=u>61.543;
  }
  return p;
}

export function poseRig(){
  const mats=Array.from({length:bones},()=>new T.Matrix4());
  const euler=new T.Euler(),delta=new T.Vector3(),rot=new T.Quaternion(),scale=new T.Vector3();
  const up=new T.Vector3(0,1,0),V=(x,y,z)=>new T.Vector3(x,y,z);
  const eye=new T.Vector3(),nose=new T.Vector3(),paws=Array.from({length:4},()=>new T.Vector3());
  const target=new T.Vector3(),foot=new T.Vector3();
  function rigid(k,x,y,z,a=0,b=0,c=0){
    return mats[k].makeRotationFromEuler(euler.set(b,a,c,'YXZ')).setPosition(x,y,z);
  }
  function link(k,from,to,span){
    delta.subVectors(to,from);
    const len=max(1,delta.length());
    rot.setFromUnitVectors(up,delta.normalize());
    return mats[k].compose(from,rot,scale.set(1,len/span,1));
  }
  function hinge(from,to,arm,leg,dir){
    const delta=to.clone().sub(from),d=clamp(delta.length(),abs(arm-leg)+.01,arm+leg-.1);
    delta.normalize();
    const along=(arm*arm-leg*leg+d*d)/(2*d);
    // Keep the bend in the sagittal plane. An aim-only pole would flip the
    // elbow when the paw passes the shoulder on the way to the muzzle.
    const pole=V(0,dir*delta.z,-dir*delta.y).normalize();
    return from.clone().addScaledVector(delta,along).addScaledVector(pole,sqrt(max(0,arm*arm-along*along)));
  }
  function solve(p,t,focus,hello,observe,age=0){
    const {u,air,tilt,crouch,seat,pace}=p;
    const act=hello*p.seat,rest=p.rest*(1-clamp(.084*observe+act)),wash=p.groom*(1-act);
    const beat=sin(t*2.211),gait=p.step*2*PI;
    const bob=pace*5.17*cos(gait*2-.3);
    const arch=seat*(1-rest);
    const hip=V(sin(gait)*7*pace,232-124*seat+10*rest-71*crouch+bob+32*air,-119+38*seat+16*rest);
    const chest=V(-sin(gait)*8*pace-6*wash,254-15*seat-124*rest-86*crouch+
      3.1*beat-bob+17*air,119-67*seat+28*rest+13*air);
    for(const point of [hip,chest]){
      point.applyAxisAngle(new T.Vector3(1,0,0),tilt);
      point.z-=207*sin(tilt);
    }
    const curve=atan2(hip.y-chest.y,chest.z-hip.z);
    rigid(0,hip.x,hip.y,hip.z,0,curve*.849);
    rigid(1,chest.x,chest.y,chest.z,0,curve*.849);
    const comb=.5+.5*sin(7.91*t+.571);
    const lookYaw=turn(p.yaw,atan2(focus.x-p.x,focus.z-p.z));
    const watch=clamp(observe+act)*(1-rest)*(1-smooth(abs(lookYaw),1.35,2.78));
    const lookY=-atan2(focus.y-p.y-.302,hypot(focus.x-p.x,focus.z-p.z));
    const gaze=(1-pace)*(1-air);
    const yaw=mix(.306*sin(t*.718)+.166*sin(t*1.427),clamp(lookYaw,-1.073,1.073),watch)*gaze*(1-wash);
    const pitch=mix(-.058+.093*sin(t*.974)+.088*rest,clamp(lookY,-.892,.52),watch)*gaze*(1-wash)+tilt*.664;
    const tiltHead=.041*sin(t*1.143)+act*(.193+.041*beat)-wash*.063;
    const head=V(chest.x+21*sin(yaw)+34*wash,chest.y+67+22*arch-18*rest-51*wash+
      6*comb*wash-19*act+3.42*sin(1.73*t)-19*air,chest.z+73-29*arch+19*rest+20*wash+15*air+20*act);
    const skull=rigid(3,head.x,head.y,head.z,yaw-.193*wash,pitch+wash*(.383+.211*comb),tiltHead);
    const top=head.clone().add(V(0,-21,-11));
    const low=chest.clone().add(V(0,12,3));
    link(2,low,top,92);
    for(let side=0;side<2;side++){
      const s=side?1:-1;
      const twitch=sin(27.6*t+side)*max(0,sin(2.38*t+side*2.94)-.793);
      rigid(4+side,s*49,45,-8,s*(.226+.143*sin(t*1.674+side)-.089*watch),
        -.075+twitch+.028*beat,-s*(.135+.137*rest)).premultiply(skull);
    }
    rigid(6,chest.x+(head.x-chest.x)*.34,chest.y+34-8*rest,chest.z+(head.z-chest.z)*.32,0,.307+.188*rest);
    rigid(7,0,-14,69,0,-.33+.178*sin(gait)*pace,.048*sin(t*3.71)).premultiply(mats[6]);
    const lick=wash*smooth(comb,.24,.9);
    rigid(8,0,-43-11*lick,71+21*lick,0,-.31*lick).premultiply(skull).scale(scale.setScalar(max(.0001,lick)));
    eye.set(0,11,71).applyMatrix4(skull);
    nose.set(0,-22,103).applyMatrix4(skull);
    const pats=act*window(age,.37,3.89,.634)*(.5-.5*cos((age-.34)*4.172));
    for(let j=0;j<4;j++){
      const s=j%2===0?-1:1,fore=j<2,b=fore?9+j*3:15+(j-2)*4;
      const phase=gait-(fore?PI*.5:0)+(s<0?0:PI);
      const stepping=max(0,sin(phase))*pace;
      const z0=fore?121-23*seat+99*rest:-119+114*seat;
      const reach=fore?100:-87;
      const toeY=19+2.5*pace+42*stepping+(fore?59:81)*air+53*abs(tilt)+(fore?86:0)*p.rising;
      const z=z0-cos(phase)*pace*97+reach*air-(fore?94:0)*p.rising;
      foot.set(s*(fore?44-8*seat+21*rest:62+12*seat),toeY,z);
      if(fore&&s>0){
        target.copy(nose).add(V(9+4*comb,-17+13*comb,12));
        foot.lerp(target,wash);
        foot.y+=pats*64;foot.z+=pats*37;
      }
      if(fore&&s<0)foot.y+=10*act*(1-pats);
      const pivot=(fore?chest:hip).clone().add(V(s*(fore?44:54),-8,0));
      if(fore){
        const elbow=hinge(pivot,foot,121,125,-1);
        elbow.y=max(36,elbow.y);
        elbow.x+=s*(8+14*rest);
        link(b,pivot,elbow,121);link(b+1,elbow,foot,125);
        rigid(b+2,foot.x,foot.y,foot.z,s*.07,air*.574+(s>0?-1.034*wash-.894*pats:0),0);
      }else{
        const hock=foot.clone().add(V(0,66-49*seat-29*air,-24-55*seat-48*air));
        const knee=hinge(pivot,hock,116,119,1);
        knee.x+=s*(18+6*seat);
        link(b,pivot,knee,116);link(b+1,knee,hock,119);link(b+2,hock,foot,69);
        rigid(b+3,foot.x,foot.y,foot.z,s*.087,.622*air);
      }
      paws[j].copy(foot);
    }
    // A flexible tail falls to the side of the hip, then describes a loose
    // hook around the forepaws. Travelling waves reach the white tip last.
    const origin=hip.clone().add(V(-13,32,-62)),points=[];
    for(let j=0;j<16;j++){
      const f=j/15;
      const curlY=max(39,origin.y-181*f+16*sin(PI*f));
      const curled=V(origin.x-158*sin(2.378*f),curlY+5*sin(f*7.98+t*2.27),
        origin.z+272*f*f-59*sin(f*PI*1.95));
      const sway=.24*sin(t*2.4-3.17*f)+.101*sin(t*4.73-f*8);
      const k=f<.64?f/.64:(f-.64)/.36;
      const arc=(a,b,c,d)=>a*(1-k)**3+3*k*(1-k)**2*b+3*k*k*(1-k)*c+k**3*d;
      const lifted=V(origin.x+(f<.64?arc(0,11,32,48):arc(48,66,92,82))+93*sway*f,
        origin.y+(f<.64?arc(0,54,133,213):arc(213,274,268,214)),
        origin.z+(f<.64?arc(0,-91,-123,-108):arc(-108,-94,-41,-14)));
      const pt=curled.lerp(lifted,1-seat);
      pt.z-=151*f*air;pt.y-=182*f*air;
      pt.x+=38*sway*f*f+28*act*f*f*sin(t*4.675-f*4.863);
      pt.y+=f*f*(19*sin(3.214*t-f*4.143)+15*act);
      pt.y=max(39,pt.y);
      points.push(pt);
    }
    for(let i=0;i<15;i++)link(23+i,points[i],points[i+1],27);
    const blink=max(smooth(cos(1.483*t+.543*sin(2.144*t)),.983,1),
      smooth(cos(t*1.129+1.85),.994,1));
    const eyes=max(blink,.72*wash,.967*rest,act*window(age,.34,1.69,.449));
    return {eyes,gazeX:clamp(.31*sin(t*1.467)+.933*watch*lookYaw,-1,1),
      gazeY:clamp(-watch*lookY+.146*sin(t*2.531),-.74,1),eye,paws};
  }
  return {mats,solve};
}

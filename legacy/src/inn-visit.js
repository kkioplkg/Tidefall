import * as T from 'three';
import {bench,mailRail,mailPeriod,postRun} from './quay-mail-plan.js';

// Two neighbours on the apron. The postal service keeps its exact clock,
// but the walk home is a little early or late from one service to the next.
const {min,max,sin,cos,atan2,abs,hypot,PI}=Math;
const cap=v=>max(0,min(1,v));
const mix=(a,b,u)=>a+(b-a)*u;
const ease=(t,a=0,b=1)=>(t=cap((t-a)/(b-a)),t*t*(3-2*t));
const span=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
const arc=(a,b)=>atan2(sin(b-a),cos(b-a));
const around=t=>((t-10)%mailPeriod+mailPeriod)%mailPeriod+10;
const ankleLine=bench.z+.444,place=bench.x+1.309;
const sample=new T.Vector3();
const route=points=>new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)));
// Cruise at a nearly constant speed with a quiet first and last step.
function progress(t,a,b,r=.91){
  const x=max(0,min(t-a,b-a)),tail=b-a-x;
  return x<r?x*x/(2*r*(b-a-r)):tail<r?1-tail*tail/(2*r*(b-a-r)):(x-r*.5)/(b-a-r)
}

// Stops are authored in world space. A body's projected path may curve
// around a pier, but during support each boot stays at its own anchor.
function steps(p,pose,segments,side){
  const v=p.visit={feet:[{},{}],beat:0,pace:0,sit:0,bend:0,twist:0};
  const at=(t,i)=>{
    const pt=pose(t,{}),s=i?1:-1;
    const x=s*(side?.116:.124),z=s*(side?.026:-.031);
    return {x:pt.x+x*cos(pt.yaw)+z*sin(pt.yaw),z:pt.z+z*cos(pt.yaw)-x*sin(pt.yaw),yaw:pt.yaw+.081*s}
  };
  // Plan a turn with separate load-bearing contacts for heel and toe.
  // Shorten the inside foot's rotation before it can tread on its mate.
  function clearToe(a,b,s){
    const ax=sin(a.yaw),az=cos(a.yaw),bx=sin(b.yaw),bz=cos(b.yaw);
    for(let j=0;j<4;j++){
      let worst=0;
      for(const r of [-.056,0,.053,.105,.155]){
        const x=a.x+r*ax-b.x,z=a.z+r*az-b.z;
        const h=max(-.056,min(.155,x*bx+z*bz));
        const dist=hypot(x-h*bx,z-h*bz);
        if(dist<.144)worst=max(worst,.144-dist);
      }
      if(!worst)return;
      a.x+=s*az*worst;a.z-=s*ax*worst
    }
  }
  const bars=segments.map(([start,end,n,lead=0,pivot])=>{
    const len=(end-start)/n;
    const last=[at(start,0),at(start,1)],rows=[];
    for(let j=0;j<n;j++){
      const foot=(j+lead)&1;
      const from=last[foot],to=at(j>=n-2?end:start+(j+1.48)*len,foot);
      if(pivot&&j<4){
        // Side-step past the brass armrest and into the aisle. He retraces
        // these contacts when settling back at the same place on the bench.
        const marks=[[107.738,-239.736,1.109],[107.756,-239.514,1.348],
                     [108.216,-239.836,1.716],[108.319,-239.663,1.882]];
        [to.x,to.z,to.yaw]=marks[pivot>0?j:3-j]
      }
      if(j<n-2)clearToe(to,last[1-foot],foot?1:-1);
      else if(j===n-2)clearToe(last[1-foot],to,foot?-1:1);
      const reach=hypot(to.x-from.x,to.z-from.z)+.218*abs(arc(from.yaw,to.yaw));
      rows.push({foot,from,to,other:last[1-foot],rise:min(.085,.022+.049*reach)});
      last[foot]=to;
    }
    return {start,end,n,len,rows}
  });
  const previous={},ahead={};
  return (u,pace)=>{
    pose(u,p);
    const bar=bars.find(a=>u<=a.end)||bars.at(-1);
    const j=cap((u-bar.start)/(bar.end-bar.start))*bar.n;
    const index=min(bar.n-1,j|0),a=bar.rows[index],phase=j-index;
    const spring=cap((phase-.027)/.908),f=ease(spring);
    const lift=sin(spring*PI)*pace;
    pose(u-.027,previous);pose(u+.027,ahead);
    p.speed=hypot(previous.x-ahead.x,previous.z-ahead.z)/.054*pace;
    const turn=abs(arc(previous.yaw,ahead.yaw))/.054*pace;
    p.act=p.speed>.04?'walk':'idle';
    v.pace=cap(.874*p.speed+.136*turn)*ease(min(j,bar.n-j)/1.32);
    v.beat=(phase+(a.foot?0:1))*.5;
    for(let i=0;i<2;i++){
      const k=v.feet[i],step=a.foot===i;
      const x=step?mix(a.from.x,a.to.x,f):a.other.x;
      const z=step?mix(a.from.z,a.to.z,f):a.other.z;
      const yaw=step?a.from.yaw+arc(a.from.yaw,a.to.yaw)*f:a.other.yaw;
      const dx=x-p.x,dz=z-p.z;
      k.x=dx*cos(p.yaw)-dz*sin(p.yaw);
      k.z=dx*sin(p.yaw)+dz*cos(p.yaw);
      k.y=step?lift*a.rise:0;
      k.toe=step?lift*(.247-.4*f):0;k.yaw=arc(p.yaw,yaw)
    }
    // Ground changes by just a few millimetres from limestone to tile.
    p.y=-1.25+.005*ease(-p.z,245.6,247.1);
  }
}

export function visit(scene,c,d,pair){
  const stand=route([[place,ankleLine],[107.562,-239.717],[107.858,-239.716],[108.235,-239.777],[108.533,-240.063]]);
  const fromEast=route([[121.148,-240.787],[119.087,-240.349],[115.244,-239.853],[111.766,-239.89],[110.053,-239.963]]);
  // The pair briefly separate at the green copper column on the corner.
  const west=route([[108.533,-240.063],[108.606,-240.448],[108.653,-241.144],
    [108.167,-242.646],[105.932,-245.783],[103.421,-248.833],[102.78,-250.04]]);
  const east=route([[110.053,-239.963],[110.075,-240.392],[110.139,-241.282],
    [109.682,-243.348],[107.192,-246.394],[104.891,-248.784],[104.117,-249.847]]);
  function trace(t,r,bag=false){
    const along=progress(t,49.125,61.48)-progress(t,73.64,86.933);
    const together=progress(t,42.182,44.438,.609)-progress(t,89.383,91.517,.67);
    const towards=progress(t,30.962,43.734)-progress(t,89.922,102.745);
    // Match the outer traveller's longer arc. Midway through the
    // crossing their shoulders are abreast, within a quiet glance.
    if(t>=49.125&&t<=86.933)(bag?east:west).getPointAt(bag?along+.071*sin(PI*along)**2:along,sample);
    else if(bag)fromEast.getPointAt(towards,sample);
    else stand.getPointAt(together,sample);
    r.x=sample.x;r.z=sample.z;
    if(bag){
      // She turns away from the window, then walks behind the sorting bay.
      const depart=span(t,29.118,31.253,102.148,104.484);
      r.yaw=1.063-2.538*depart-.153*span(t,36.5,41.261,47.581,48.55)
        +(-1.93*ease(t,47.601,49.626)+.965*ease(t,50.328,53.419)
          +.671*ease(t,60.894,62.659)+2.516*ease(t,71.689,73.912)
          -.831*ease(t,83.832,85.478)-1.589*ease(t,86.287,87.88))
        +3.236*span(t,88.615,90.327,102.106,104.484)+.198*ease(t,102.106,104.484);
    }else{
      const onBench=1-span(t,40.537,42.049,91.598,93.126);
      r.z-=.474*onBench;
      r.yaw=1.712*span(t,42.182,43.673,89.791,91.371)
         -.211*span(t,43.173,44.373,48.35,49.413)-.211*span(t,86.95,87.761,89.424,90.196)
         +.878*ease(t,48.234,49.46)+1.161*ease(t,49.548,52.117)
         -2.111*ease(t,60.559,62.494)-1.006*ease(t,72.403,73.605)
         -1.073*ease(t,83.774,86.126)+2.151*ease(t,86.432,87.941);
    }
    return r
  }
  const walkC=steps(c,trace,[[42.182,44.56,6,1,1],[48.15,62.75,28,1],[72.323,88.09,28],[89.26,91.594,6,0,-1]]);
  const walkD=steps(d,(t,p)=>trace(t,p,true),
     [[29.04,43.942,28],[47.567,62.77,29],[71.643,88.121,29,1],[88.58,104.601,30,1]],true);
  const one={},two={};
  const schedule=t=>around(t-2.342*sin((t-41)*.0152)-.875*sin((t-41)*.0347));
  let last=-1,lag=0;
  function clock(t,camera,playing){
    const dt=t-last;last=t;
    const player=scene.userData.listener||scene.userData.figure||camera.position;
    if(!playing||dt<0||dt>.33)lag=0;
    let pace=1;
    if(playing&&dt>0&&dt<=.33){
      const then=schedule(t-lag-dt);
      // If a visitor stops in the single-file gap, let them pass. The
      // couple yield together instead of taking a shortcut through brass.
      if(abs(player.y+.34)<1.29&&player.x>100&&player.x<123&&player.z< -237&&player.z> -252){
        for(const bag of [false,true]){
          trace(then,one,bag);trace(around(then+.411),two,bag);
          const range=hypot(player.x-one.x,player.z-one.z);
          const future=hypot(player.x-two.x,player.z-two.z);
          if(range>future+.004)pace=min(pace,ease(range,.806,1.231));
        }
      }
      lag=pace<1?lag+dt*(1-pace):max(0,lag-dt*(then<27?.82:.082))
    }
    return {u:schedule(t-lag),pace}
  }
  return (t,camera,playing)=>{
    const {u,pace}=clock(t,camera,playing);
    walkC(u,pace);walkD(u,pace);
    const a=c.visit,b=d.visit;
    a.sit=1-span(u,40.622,42.065,91.657,93.159);
    a.bend=span(u,40.043,40.88,41.009,42.018)+span(u,91.767,92.751,93.076,93.933);
    c.noBlock=a.sit>.44;
    const train=postRun(t);
    const watch=ease(train.phase,80.37,85.267)+1-ease(train.phase,.54,3.598);
    a.check=span(u,17.125,17.96,19.258,20.139);
    b.look=span(u,13.222,15.84,21.345,23.576);
    b.rail=-.787+.089*sin(.73*t);
    const meet=span(u,38.394,40.638,47.733,49.892);
    const walk=span(u,52.006,53.242,58.192,60.553)+span(u,75.852,77.412,81.164,82.609);
    const chat=span(u,60.433,62.472,71.595,73.528);
    const goodbye=span(u,85.928,87.773,89.377,90.817);
    const hearC=windowed(u,44.02,45.694)+windowed(u,55.227,57.176)+windowed(u,64.581,67.9)+windowed(u,78.184,80.25);
    const hearD=windowed(u,46.004,47.787)+windowed(u,52.431,54.761)+windowed(u,62.389,64.243)+windowed(u,68.57,71.211)+windowed(u,76.026,77.938);
    const focus=meet+chat+goodbye;
    pair(c,d,c.yaw,hearD,hearC,span(u,42.462,43.212,43.694,44.279)+.56*windowed(u,87.463,89.312),cap(focus+.916*walk));
    pair(d,c,d.yaw,hearC,hearD,span(u,40.054,40.914,42.176,43.187)+.88*windowed(u,87.932,89.72),cap(focus+.849*walk));
    // Recognise the car by looking along the rails. A beat later look
    // beyond it at the person with the bread. Return through the eyes
    // before the shoulders come around.
    a.look=max(a.sit*watch*(1-meet),0);
    a.rail=atan2(train.x-c.x,mailRail-c.z);
    a.twist=.262*a.look+.292*meet*a.sit+.214*walk*Math.sign(c.social.heading);
    b.twist=.174*walk*Math.sign(d.social.heading);
    a.peer=b.sit;b.peer=a.sit;
    c.social.aside=-.49*span(u,66.872,67.61,68.853,69.491);
    d.social.aside=.474*span(u,67.343,68.241,69.451,70.216);
  }
}
function windowed(t,a,b,r=.4){
  return span(t,a,a+r,b-r,b)
}

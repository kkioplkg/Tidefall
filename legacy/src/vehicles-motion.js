import * as T from 'three';
import {models} from './vehicles-body.js';
import {Hull,TYRE,LIGHT,LIGHT_RED,LIGHT_AMBER,LIGHT_GREEN,CROSS} from './vehicles-material.js';
import {portals} from './vehicles-portals.js';

const period=15.25,link=95,loop=link*5,limit=loop*.5;
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
const mod=(x,n)=>((x%n)+n)%n;
const wrap=x=>mod(x+limit,loop)-limit;
const phase=t=>mod(t-24.65,period);
const signalAt=t=>phase(t)<8.8?'green':phase(t)<10.24?'amber':'red';

export function createFleet() {
  const cars=[];
  const paint=[0x436070,0xa06c35,0x5d4163,0x994344,0x587a79,0x4a536d,0x715f6b,0x416b8d,0x454459,0x85695a];
  const team=[[.13,1.8,3.4],[3.1,1.13,.21],[.15,2.2,1.93],[2.88,.26,.71]];
  // A fixed vehicle identity for each departure. No frame-by-frame RNG.
  for(const d of [-1,1])for(const lane of [0,1])for(let k=0;k<5;k++){
    if(lane===1&&(k===2||k===(d===1?0:3)))continue;
    const id=cars.length;
    const type=[0,2,1,1,0,2,0,1,0,1,2,0,1,2,1,0][id];
    const spec=models[type], lag=.18+((id*11+5)%13)*.073+(lane===1?1.34:0);
    const color=type===1?([0xd4934f,0xae7338][id%2]):paint[(id*7+2)%paint.length];
    cars.push({id,type,spec,lag,lane,d,k,paint:new T.Color(color),team:team[type===1?1:(id*3)%4],
      z:64+d*(lane?4.48:1.548),s:0,x:0,v:0,brake:0,dist:0});
  }
  return cars;
}

// Piecewise analytic travel for offline captures. A render farm may visit
// frames out of order, including during the braking and stationary phases.
function scheduled(car,t){
  const clock=t-24.65-car.lag;
  const cycle=Math.floor(clock/period),t0=mod(clock,period);
  const accel=2.94+.18*(car.id%3),decel=3.32,move=11.09+.21*(car.id%4);
  const cruise=link/(move-.5*(accel+decel)),rest=move-t0;
  const offset=t0<accel?.5*t0*t0*cruise/accel:
    rest>decel?(t0-.5*accel)*cruise:rest>0?link-.5*rest*rest*cruise/decel:link;
  car.s=wrap((cycle+car.k)*link-4.73-car.spec.L+offset);
  car.x=car.d*car.s;
  car.v=cruise*clamp(Math.min(t0/accel,rest/decel),0,1);
  car.brake=rest<decel?.87:0;
  car.dist=(cycle+car.k)*link+offset;
}
export function driver(cars){
  let last=-Infinity,wasPlaying=false;
  const blocked=(x,z)=>wasPlaying&&cars.some(c=>Math.abs(x-c.x)<c.spec.L+.49&&Math.abs(z-c.z)<c.spec.W+.39);
  function step(t,dt,p) {
    const light=signalAt(t);
    for(const c of cars) {
      const {L,W}=c.spec;
      const vmax=11.47+(c.id%3)*.58+c.lane*.45;
      const dist=mod(-c.s-3.55-L,link);
      let target=vmax,limit=Infinity;
      const follow=(gap,buffer,speed=0)=>{
        const free=Math.max(0,gap-buffer);
        limit=Math.min(limit,free);
        target=Math.min(target,Math.sqrt(speed*speed+2*3.52*free));
      };
      // Measure from the physical line, leaving a buffer instead of
      // modulo-wrapping a stopped vehicle across the line on a rounding error.
      const remaining=10.24-phase(t);
      const brakeNow=remaining<2.42 && dist>Math.max(0,c.v*(remaining-.18))
        && dist>c.v*c.v/10.75;
      if(light==='red'||phase(t)<c.lag||brakeNow)follow(dist,1.18);
      for(const leader of cars){
        if(leader===c||c.z!==leader.z)continue;
        const gap=mod(leader.s-c.s,loop)-leader.spec.L-L;
        follow(gap,1.53,leader.v);
        target=Math.min(target,Math.max(0,(gap-1.53)*.93+.31*leader.v));
      }
      const dx=(p.x-c.x)*c.d, lateral=Math.abs(p.z-c.z);
      // Yield before the front bumper reaches a pedestrian. Once the
      // nose is already across the path the pedestrian must wait for
      // this car to clear. Stopping it there deadlocks both participants.
      if(lateral<W+1.52&&dx>=L+.49&&p.y<3.3)follow(dx-L,1.1);
      const v=c.v+clamp(target-c.v,-6.87*dt,3.95*dt);
      c.step=Math.max(0,Math.min(limit,(v+c.v)*.5*dt));
      c.nextV=Math.min(v,c.step/dt+.001);
      c.brake+=((c.nextV<c.v-.003||v<.18?1:0)-c.brake)*(1-Math.exp(-dt*14));
    }
    for(const c of cars) {
      c.s=wrap(c.s+c.step);c.x=c.s*c.d;c.dist+=c.step;c.v=c.nextV;
    }
  }
  function update(t,cam,playing) {
    const dt=t-last;
    if(!playing||!wasPlaying||dt<0||dt>.38){
      for(const c of cars) {
        scheduled(c,t);
        if(!playing)continue;
        // Resuming after a cut can put the observer where a car was
        // scheduled. Yield behind them before the next movement sample.
        const x=(cam.x-c.x)*c.d, gap=c.spec.L+1.12;
        if(Math.abs(cam.z-c.z)<c.spec.W+1.06&&Math.abs(x)<gap&&cam.y<3.3){
          c.s=cam.x*c.d-gap;c.x=c.s*c.d;c.v=0;c.brake=1;
        }
      }
    } else if(dt>0){
      const steps=Math.ceil(dt*90);
      for(let i=1;i<=steps;i++)step(last+dt*i/steps,dt/steps,cam);
    }
    wasPlaying=!!playing;last=t;return signalAt(t);
  }
  return {blocked,update};
}

export function junctions(){
  const h=new Hull();
  portals(h);
  const graph=0x222533,trim=0x5a6078;
  for(const x of [-95,0,95])for(const d of [-1,1]){
    const xx=x+3.93*d,z=64+3.0*d;
    h.box(xx,8.749,z,.119,2.48,.127,trim);
    h.rail([xx,9.66,64+1.53*d],[xx,7.79,z],.047,graph);
    h.box(xx,7.614,z,.141,.124,2.67,trim);
    h.box(xx,7.243,z,.312,.588,1.841,graph);
    h.end(xx-.159*d,7.243,z,1.73,.496,-d,0x10101d,TYRE);
    for(let i=0;i<3;i++){
      const color=[[5.92,.046,.015],[4.62,1.81,.084],[.057,3.96,1.48]][i],slot=[LIGHT_RED,LIGHT_AMBER,LIGHT_GREEN][i];
      const zz=z+(i-1)*.565*d;
      h.box(xx-.224*d,7.455,zz,.211,.06,.457,graph);
      const pt=(a,r)=>[xx-.171*d,7.229+Math.sin(a)*r,zz+Math.cos(a)*r];
      for(let j=0;j<14;j++)h.tri(pt(j*Math.PI/7,.166),pt((j+1)*Math.PI/7,.166),pt(0,0),color,slot);
    }
    // The lower stripe faces pedestrians, without adding posts at the kerb.
    h.box(xx,6.921,z,.362,.061,1.493,[.04,2.12,1.28],CROSS);
    h.box(xx,7.244,z+d*.938,.211,.047,.025,[.19,.63,.84],LIGHT);
  }
  return h;
}

// Combined soft ground shadows, underglow, light cones and headlamp haloes.
// The surface shader reflects actual car meshes. These overlays are emitted
// only into the direct view to avoid double-counting those reflections.
export function carLights(count){
  const g=new T.BufferGeometry(),points=[],aux=[],indices=[];
  function plane(tag,x,y,z,w,h){
    const base=points.length/3;
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      points.push(x,y,z);aux.push(tag,u*w,v*h);
    }
    indices.push(base,base+1,base+2,base,base+2,base+3);
  }
  plane(0,0,.024,0,1,1);
  for(const s of [-1,1]){
    plane(1,1,0,s,1,1);plane(2,-1,0,s,1,1);
    plane(3,1,0,s,1,1);plane(4,1,0,s,1,1);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('aux',new T.Float32BufferAttribute(aux,3));g.setIndex(indices);
  for(const [k,dim] of [['dims',4],['under',3]]){
    g.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(dim*count),dim));
  }
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
    vertexShader:`
      attribute vec3 aux,under;
      attribute vec4 dims;
      varying vec2 q;
      varying vec3 tint;
      varying vec4 specs;
      varying float tunnel;
      flat varying int mode;
      void main(){
        mode=int(aux.x+.01); q=aux.yz;
        specs=dims;tint=under;
        vec3 p=position;
        if(mode==0){
          p.xz=vec2((q.x*.5+.5)*15.-dims.x-2.1,q.y*3.7);
          q=p.xz;
        } else{
          p.x*=dims.x+.067;p.z*=dims.y-.376;p.y=dims.z;
          if(mode>=3){
            float l=(q.x*.5+.5);
            p.x+=l*6.31;p.y-=l*.47;
            if(mode==3)p.y+=q.y*(.048+.29*l);
            else p.z+=q.y*(.174+.69*l);
          }
        }
        vec4 wp=instanceMatrix*vec4(p,1.);
        tunnel=1.-smoothstep(154.,183.,abs(wp.x));
        vec4 pos=viewMatrix*wp;
        if(mode==1||mode==2)pos.xy+=q*vec2(.87,.52);
        gl_Position=projectionMatrix*pos;
      }`,
    fragmentShader:`
      varying vec2 q;
      varying vec3 tint;
      varying vec4 specs;
      varying float tunnel;
      flat varying int mode;
      void main(){
        if(cameraPosition.y<0.)discard;
        float lengthX=specs.x,width=specs.y;
        vec3 c=vec3(0.);
        float a=0.;
        if(mode==0){
          vec2 b=abs(q)-vec2(lengthX-.24,width-.04);
          float ao=length(max(b,vec2(0.)));
          a=.79*exp(-6.8*ao*ao);
          float u=q.x-lengthX;
          float low=abs(q.y)-width;
          float run=smoothstep(-.63,.94,u)*(1.-smoothstep(4.34,10.28,u));
          float w=.47+.166*max(u,0.);
          float lateral=abs(q.y)-(width-.33);
          float beam=exp(-1.52*lateral*lateral/(w*w));
          c+=vec3(.157,.192,.264)*beam*run;
          c+=tint*.086*exp(-low*low*8.)*(1.-smoothstep(.79,1.36,abs(q.x)));
          c+=vec3(.324,.009,.016)*exp(-1.5*pow(abs(q.x+lengthX+.18),2.)-3.3*lateral*lateral)*(.35+.75*specs.w);
        } else if(mode==1||mode==2){
          float r=dot(q,q);
          float power=.214*exp(-179.*r)+.043*exp(-22.*r)+.014*exp(-4.6*r);
          c=power*(mode==1?vec3(2.91,3.81,4.91):vec3(4.8,.047,.024)*(.22+specs.w));
          c+=vec3(.13,.15,.19)*exp(-6.*abs(q.x)-58.*abs(q.y))*float(mode==1);
        } else {
          float l=q.x*.5+.5;
          c=vec3(.16,.204,.28)*exp(-7.*l-3.6*q.y*q.y)*(1.-l);
        }
        gl_FragColor=vec4(c,a)*tunnel;
      }`
  });
  const m=new T.InstancedMesh(g,material,count);m.name='Low beams and contact shadows';m.frustumCulled=false;m.renderOrder=2;
  return m;
}

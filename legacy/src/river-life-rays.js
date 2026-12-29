import * as T from 'three';
import {noise} from './sky.js';
import {loft} from './river-life-loft.js';
import {school,traverse} from './river-life-route.js';

const {PI,sin,cos,exp,pow,sqrt,hypot,atan2}=Math;
const span=4.28;

// The silhouette follows the proportions of Lark's brass model upstairs.
// The animal has a cambered shoulder, blunt nose, and a thin, flexible
// trailing edge. Mantle thickness is shared by the gill and fin sockets.
function planform(x,t,side){
  const u=Math.abs(x)/span,d=sqrt(1-u);
  const front=1.574-.758*u-1.364*u*u+.181*sin(4.3*u);
  const aft=front-(3.319-1.63*u)*d+.178*sin(PI*u*2.16);
  const bone=.14*(1-t)*d-.09+.088*sin(PI*t)*d;
  const half=(.126+.302*exp(-23*u*u))*d*pow(Math.max(0,sin(PI*t)),.54);
  return [x,bone+side*half,front+(aft-front)*t];
}
function mantle(detail){
  const {pipe,bulb,geometry,sheet}=loft();
  const n=detail?10:5,part=id=>[id,0,0,0];
  const ivory=part(3),pupil=part(4),iris=part(5),velvet=part(6),pearl=part(7);
  for(const side of [1,-1]){
    const chord=v=>.5-.5*cos(PI*v);
    sheet(detail?60:32,detail?22:10,(u,v)=>{
      const w=u*2-1;
      return planform(w*(.86+.14*w*w)*span,chord(v),side);
    },(u,v)=>[side,chord(v),0,0],side<0);
  }
  // Both cephalic lobes curl inwards into a pair of small feeding sails.
  for(const s of [-1,1]){
    const horn=[[.42,.009,1.186],[.513,.051,1.371],[.56,.093,1.573],
      [.573,.156,1.802],[.558,.233,2.013],[.504,.332,2.161],[.445,.423,2.234],
      [.414,.467,2.272],[.394,.487,2.283]];
    pipe(horn.map(([x,y,z])=>[x*s,y,z]),
      [[.163,.109],[.191,.134],[.15,.109],[.13,.079],[.119,.084],
        [.098,.087],[.066,.062],[.044,.031],[.002,.002]],
      (u,v)=>[2,v,s,0],n+2);
    pipe(horn.slice(2).map(([x,y,z],j)=>[s*(x-.058*(1-j/6)),y-.058*(1-j/6),z+.073*(1-j/6)]),
      [.029,.03,.028,.025,.021,.017,.002],ivory,5);
    bulb([s*.774,.141,1.328],[.214,.139,.193],velvet,n,detail?7:4);
    bulb([s*.851,.15,1.447],[.12,.091,.098],iris,n,detail?7:4);
    bulb([s*.876,.146,1.465],[.104,.072,.093],pupil,n,detail?7:4);
    if(detail)bulb([s*.911,.189,1.534],[.019,.018,.016],pearl,7,5);
    // Small ventral fins narrow into the base of the whip tail.
    pipe([[s*.234,-.058,-1.292],[s*.285,-.094,-1.567],[s*.281,-.115,-1.768],
      [s*.238,-.172,-1.927],[s*.221,-.21,-1.987]],
      [[.116,.054],[.152,.061],[.1,.048],[.044,.018],[.004,.002]],velvet,n);
  }
  const lip=[],mouth=[];
  for(let j=-7;j<=7;j++){
    const u=j/7,z=1.575-.019*u*u;
    mouth.push([u*.548,.044+.024*u*u,z-.005]);
    lip.push([u*.524,-.007+.045*u*u,z-.014]);
  }
  pipe(mouth,[.009,.018,.029,.036,.039,.044,.045,.046,.045,.044,.039,.036,.029,.018,.009],pupil,n);
  pipe(lip,.021,ivory,n);
  if(detail)for(let i=0;i<5;i++){
    const line=[],r=[];
    for(let j=-6;j<=6;j++){
      const u=j/6;
      const p=planform(u*(.524+.033*i),.197+.077*i+.048*u*u,-1);
      line.push(p);r.push(.005+.023*sqrt(Math.max(0,1-u*u)));
    }
    pipe(line,r,velvet,5);
  }
  pipe([[0,.115,-.818],[0,.239,-1.074],[0,.304,-1.226],[0,.304,-1.392],
    [0,.173,-1.532],[0,.021,-1.722]],
    [[.11,.131],[.094,.189],[.063,.175],[.046,.093],[.044,.047],[.001,.002]],velvet,n);
  const tail=[],r=[];
  const count=detail?37:19;
  for(let j=0;j<=count;j++){
    const f=j/count;
    tail.push([0,-.054-.073*sin(4.3*f),-1.171-4.868*f]);
    r.push(.013+.036*(1-f)+.102*exp(-f*9.3));
  }
  pipe(tail,r,(u,v)=>[8,v,0,0],n);
  bulb([0,.011,-6.039],[.029,.033,.076],pearl,6,5);
  const g=geometry();
  // Keep the whole animal inside its bounds at maximum wing extension,
  // even when the tail is still in the water and the head has cleared it.
  g.boundingSphere.set(new T.Vector3(),7);
  return g;
}

const vertexShader=`
attribute vec4 finish;
uniform vec3 spine[21];
uniform vec4 motion[3];
uniform float clock;
varying vec4 coat,cue;
varying vec3 P,N,L;
varying float height;
float phase,glide;

// Interpolate the span as an arc, rather than stretching a frozen sheet.
// The pressure wave runs from the shoulder to the tip, then to the rear.
float slope(float u,float chord){
  float arm=smoothstep(.09,.52,u);
  float stroke=phase-2.32*u-.74*chord;
  float load=sin(stroke)+.122*sin(2.*stroke-.82);
  float glideAngle=.58-.89*u+.41*sin(3.41*u+.11*phase);
  return arm*mix(.088+.84*load,glideAngle,glide*.89);
}
vec2 stepAt(float u,float chord){
  float a=slope(u,chord);return vec2(cos(a),sin(a));
}

void main(){
  cue=motion[gl_InstanceID];
  phase=cue.x;glide=cue.z;
  vec3 p=position,n=normal;
  float w=abs(p.x),u=w/4.28,side=sign(p.x);
  float chord=abs(finish.x)==1.?mix(finish.y,.5,smoothstep(.75,1.,u)):0.;
  vec2 arc=(5.*stepAt(u*.11270167,chord)+8.*stepAt(u*.5,chord)+5.*stepAt(u*.88729833,chord))*(w/18.);
  vec2 edge=stepAt(u,chord);
  p.xy=vec2(side*(arc.x-position.y*edge.y),arc.y+position.y*edge.x);
  n.xy=mat2(edge.x,side*edge.y,-side*edge.y,edge.x)*n.xy;
  p.y+=.057*sin(phase+p.z*.73)*(1.-.64*glide);
  float tail=-position.z;
  if(tail>1.13){
    float k=clamp(tail/1.054,0.,5.999);
    int ix=7*gl_InstanceID+int(k);
    vec3 s=mix(spine[ix],spine[ix+1],fract(k));
    p+=smoothstep(1.13,2.21,tail)*(s+vec3(0.,0.,tail));
    p.x+=.015*tail*tail*sin(1.626*clock-.914*tail);
    p.y+=.008*tail*tail*sin(2.316*clock-.964*tail);
  }
  mat4 frame=modelMatrix*instanceMatrix;
  P=(frame*vec4(p,1.)).xyz;
  N=mat3(frame)*n;L=position;coat=finish;
  height=P.y+4.;
  vec3 eye=cameraPosition-P;
  float range=length(eye),above=cameraPosition.y+4.;
  vec3 seen=P;
  if(above>0.&&height<0.){
    // Flat air-water interface: Snell's law converts true to apparent
    // depth. At grazing angles the body lies almost on the surface.
    float c=clamp(above/range,0.,1.);
    float apparent=c*inversesqrt(.778+c*c);
    float ripples=sin(8.42*P.z+2.*P.x-clock*3.)+.39*sin(16.*P.z+8.*P.x+clock*7.);
    seen.xz+=smoothstep(0.,.31,-height)*vec2(.053*ripples,.057*sin(3.*P.x-clock));
    seen.y=-4.+height*apparent+.037*ripples*smoothstep(0.,.27,-height);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(seen,1.);
  if(above>0.){
    // Water writes opaque depth. Move only the interpolated depth of the
    // submerged surface to its ray/sea intersection. Preserve x/y/w so
    // the shore, ferry and pier still occlude it normally.
    float bias=min(.67,.031+.00000134*range*range)+.047*exp(min(0.,height)*1.43);
    if(seen.y< -4.+bias){
      float ratio=(above-bias)/(cameraPosition.y-seen.y);
      gl_Position.z+=projectionMatrix[3][2]*(1./max(.08,ratio)-1.);
    }
  }
}`;

const fragmentShader=noise+`
uniform float clock;
varying vec4 coat,cue;
varying vec3 P,N,L;
varying float height;
float sq(float x){return x*x;}
float line(float d,float w){
  float f=.49*fwidth(d)+.0001;
  return (1.-smoothstep(w-f,w+f,abs(d)))*min(1.,2.*w/f);
}
float spots(vec2 p,float r){
  vec2 cell=floor(p);
  vec3 seed=texture2D(randMap,(cell+.5+cue.w*9.)/256.).xyz;
  vec2 w=fract(p)-.5-.61*(seed.xy-.5);
  float d=length(w),f=.39*length(fwidth(p))+.001;
  float size=r*(.41+seed.z);
  return (1.-smoothstep(size-f,size+f,d))*min(1.,size/f)*(.5+.5*seed.z);
}
void main(){
  float animal=cue.w,visibility=cue.y,glide=cue.z;
  bool mirror=cameraPosition.y< -4.;
  if(mirror&&height<0.)discard;
  vec3 n=normalize(N),eye=cameraPosition-P;
  float range=length(eye);
  vec3 v=eye/max(range,.001);
  float rim=1.-max(0.,dot(n,v));
  float x=abs(L.x),u=x/4.28,t=coat.y,id=coat.x;
  vec3 gold=vec3(1.,.572,.186),phosphor=mix(vec3(.089,.939,1.16),vec3(.24,.743,1.23),animal*.42);
  vec3 pearl=vec3(.563,.925,1.21);
  float pulse=.823+.177*sin(clock*2.19+L.z*2.22-u*3.6+animal);
  float sheen=.036;
  vec3 c=vec3(.016,.058,.103),emit=vec3(0.);
  if(abs(id)==1.){
    float grain=noise(L.xz*20.)*.21+noise(L.xz*5.6)*.43+.36*noise(L.xz*1.86);
    float stripe=.069+.09*sin(u*3.1)+.16*exp(-sq((u-.23)*8.))+.058*(grain-.5);
    float trail=.856-.114*u+.033*sin(u*22.+animal)+.09*(grain-.5);
    float fleck=spots(vec2(x+L.z*.175,L.z)*7.7,.127);
    float dense=spots(L.xz*17.1+1.7,.112);
    float rays=sin((x-.083*sin(t*4.+u*2.)-.19*t)*32.);
    float light=.082+.15*grain+.049*rays;
    float leading=line(t-.028,.021);
    float trailing=line(t-.963,.018);
    float mask=exp(-sq((t-stripe)*7.1))+exp(-sq((t-trail)*12.1));
    float chevron=exp(-sq((u-.041-.16*pow(1.-t,2.))*19.));
    float field=smoothstep(.015,.171,u);
    if(id>0.){
      c=mix(vec3(.011,.015,.064),vec3(.021,.172,.262),light+.38*mask+.11*chevron);
      c+=phosphor*(.071*mask+.047*chevron+.079*(1.-field)*grain);
      emit+=phosphor*(line(t-stripe,.0071)*.59+line(t-trail,.004)*.46)*field;
      emit+=mix(phosphor,pearl,grain)*fleck*(.23+mask*2.14+.81*chevron);
      emit+=pearl*dense*(.094+mask*.48);
      vec2 coin=vec2(x*4.72+.21*sin(13.*x),13.*(t-trail+.074)+.5);
      float jewels=spots(coin,.253)*exp(-sq(coin.y-.5)*4.);
      emit+=gold*(2.31*jewels+.36*line(t-.164*u-.44,.013)*fleck);
      sheen=.079;
    }else{
      float porcelain=1.-smoothstep(.21,.97,u+.09*grain);
      c=mix(vec3(.057,.219,.32),vec3(.39,.591,.612),porcelain*(.86+.26*grain));
      c*=1.-.27*fleck-.16*dense;
      c+=phosphor*(.096*mask+.11*chevron);
      emit+=phosphor*(.77*fleck+.059*(.5+.5*rays))*field;
      emit+=gold*line(t-stripe,.007)*field;
    }
    emit+=phosphor*(.71*leading+.53*trailing)*field;
    emit+=gold*line(t-.082-.024*grain,.008)*field*(.34+.64*grain);
    emit+=phosphor*pow(u,6.)*(.31+.29*grain);
  }else if(id==2.){
    c=mix(c,vec3(.36,.614,.69),t);
    emit+=gold*.54*pow(t,5.)+phosphor*.36*t*t;
  }else if(id==3.){c=vec3(.311,.54,.558);emit=phosphor*.41;}
  else if(id==4.){c=vec3(.003,.005,.018);sheen=.47;}
  else if(id==5.){c=vec3(.118,.061,.022);emit=gold*1.19;}
  else if(id==6.){c=vec3(.027,.092,.123);}
  else if(id==7.){emit=pearl*2.24;}
  else if(id==8.){
    emit=phosphor*(.078+.14*rim+.39*t*t);
    emit+=pearl*line(sin(33.*t+1.1*sin(16.*t)),.189)*.407*t;
  }
  vec3 key=normalize(vec3(-.569,.701,-.44));
  c*=.54+.53*max(dot(n,key),0.);
  c+=vec3(.36,.749,1.)*sheen*pow(max(dot(n,normalize(v+key)),0.),28.)*3.;
  c+=mix(phosphor,pearl,.6)*(.125+.075*glide)*rim*rim*rim;
  c+=emit*pulse*(1.+.21*glide);
  float wet=smoothstep(-.09,.08,-height);
  float depth=max(-height,0.);
  float alpha=1.;
  if(wet>0.){
    float incident=clamp(abs(v.y),0.,1.);
    float w=noise(P.xz*vec2(1.36,7.1)+clock*vec2(.316,-1.79));
    float b=noise(P.xz*vec2(3.,11.)-clock*vec2(.531,-.411));
    float caustic=.79+.313*w+.154*b+.311*exp(-sq((w+b-1.)*11.));
    float trans=.31+.657*smoothstep(.014,.57,incident);
    alpha=mix(1.,trans*exp(-.49*depth)*(.91+.17*w),wet);
    c=mix(c,c*vec3(.31,.84,1.16)*caustic+phosphor*.122,wet);
  }
  if(alpha*visibility<.004)discard;
  c=mix(c,vec3(.074,.047,.091),.44*(1.-exp(-range*range*.000001)));
  gl_FragColor=vec4(c,alpha*visibility);
}`;

export function animals(parent,randMap){
  const high=mantle(true),low=mantle(false);
  const before={},after={},sample={},pose={},p=new T.Vector3(),inverse=new T.Quaternion();
  const spine=Array.from({length:7*school.length},()=>new T.Vector3());
  const motion=school.map(()=>new T.Vector4());
  const uniforms={clock:{value:0},motion:{value:motion},spine:{value:spine},randMap:{value:randMap}};
  const material=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,
    transparent:true,depthTest:true,depthWrite:true});
  const fish=new T.InstancedMesh(low,material,school.length),body=new T.Object3D();
  fish.name='Migration · mother, companion and calf';
  fish.instanceMatrix.setUsage(T.DynamicDrawUsage);
  fish.visible=false;fish.renderOrder=1;parent.add(fish);
  return (c,time,camera)=>{
    fish.count=0;
    let scale=Infinity;
    for(let i=0;i<school.length;i++){
      const size=school[i];
      if(!c||traverse(c,i,time,pose).opacity<=0)continue;
      const slot=fish.count++;
      body.position.set(pose.x,pose.y,pose.z);
      body.scale.setScalar(size);
      scale=Math.min(scale,body.position.distanceTo(camera.position)/size);
      traverse(c,i,time-.056,before);traverse(c,i,time+.056,after);
      const dy=(after.y-before.y)/.112;
      body.rotation.set(-atan2(dy,c.speed),pose.yaw,pose.roll,'YXZ');
      body.updateMatrix();
      fish.setMatrixAt(slot,body.matrix);
      inverse.copy(body.quaternion).invert();
      // Tail sections follow the previous centreline by *arc length*,
      // including the change in vertical speed at entry. Neither the
      // physics nor the wake depends on the playback frame rate.
      p.copy(body.position);
      let cursor=time,rate=hypot(c.speed,dy);
      for(let j=1;j<7;j++){
        const length=size*1.054;
        let step=length/rate;
        traverse(c,i,cursor-step,sample);
        const delta=hypot(sample.x-p.x,sample.y-p.y,sample.z-p.z);
        step*=length/Math.max(delta,.01);
        cursor-=step;rate=length/step;
        traverse(c,i,cursor,sample);
        p.set(sample.x,sample.y,sample.z);
        spine[7*slot+j].copy(p).sub(body.position).applyQuaternion(inverse).multiplyScalar(1/size);
      }
      motion[slot].set(pose.age*(3.247+.273*i)+1.35+2.516*i,pose.opacity,pose.gliding,i);
    }
    fish.visible=fish.count>0;
    if(!fish.visible)return;
    fish.geometry=scale*Math.tan(camera.fov*PI/360)<15.83?high:low;
    uniforms.clock.value=time;
    fish.instanceMatrix.needsUpdate=true;
    fish.computeBoundingSphere();
  };
}

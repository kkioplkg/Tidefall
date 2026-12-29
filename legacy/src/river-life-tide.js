import * as T from 'three';
import {random,noise} from './sky.js';
import {school,hang,traverse,sailing,cruisingSpeed,ferrySpeed,sea} from './river-life-route.js';

const {cos,sin,sqrt,abs,exp,max,min,hypot}=Math;
const smooth=(x,l,h)=>T.MathUtils.smoothstep(x,l,h);

// Each surface strip follows the trajectory that produced it. This is
// important at the hairpin and when a telescope jumps forward in time.
// The small luminous crests sit just above opaque sea depth. The physical
// spray follows ballistic world trajectories and uses its own true depth.
const vertexShader=`
attribute vec4 shape,details;
attribute vec3 flow;
varying vec4 wake,parameters;
varying vec3 P;
void main(){
  wake=shape;parameters=details;
  vec4 mv=viewMatrix*vec4(position,1.);
  P=position;
  if(cameraPosition.y< -4.){
    gl_Position=vec4(3.,3.,3.,1.);return;
  }
  if(shape.z==3.||shape.z>=5.){
    vec2 d=(mat3(viewMatrix)*flow).xy;
    float speed=length(d);
    vec2 direction=d/max(.001,speed);
    float r=details.y;
    vec2 move=shape.xy*vec2(r,r+min(.137,speed*details.z));
    mv.xy+=mat2(direction.y,-direction.x,direction.x,direction.y)*move;
    gl_Position=projectionMatrix*mv;
  }else{
    // A centimetre of real wave height avoids coplanar striping near the
    // hull. Add a small depth allowance for the distant observation lens.
    mv.xyz+=viewMatrix[1].xyz*.016;
    gl_Position=projectionMatrix*mv;
    gl_Position.z-=.00000073*gl_Position.w;
  }
}`;
const fragmentShader=noise+`
uniform float clock;
varying vec4 wake,parameters;
varying vec3 P;
float sq(float x){return x*x;}
float bell(float d,float w){return exp(-sq(d/w));}
void main(){
  float kind=wake.z,gain=parameters.x;
  vec2 q=wake.xy;
  vec3 glow=vec3(0.),cyan=vec3(.071,.67,.973);
  vec3 surf=vec3(.628,.939,1.144);
  if(kind==3.||kind>=5.){
    float r=dot(q,q);if(r>1.)discard;
    if(kind==3.){
      glow=mix(cyan,surf,parameters.w)*(.21*exp(-r*2.54)+1.21*exp(-r*8.6));
    }else if(kind==5.){
      float n=noise(P.xz*2.319+q*1.831+clock*.52);
      glow=surf*exp(-r*3.21)*(.21+.79*n);
    }else{
      float n=noise(q*2.57+P.xz*.362+vec2(.31*clock,-.28*clock));
      float puff=noise(q*6.6+n+vec2(-clock*.42,P.z*.326));
      glow=mix(vec3(.916,.619,.389),vec3(.431,.592,.761),parameters.w);
      glow*=exp(-r*3.7)*(.092+.811*n+.701*puff)*(1.-smoothstep(.62,1.,r));
    }
  }else{
    float a=noise(P.xz*vec2(1.7,3.87)+clock*vec2(-.32,.72));
    float b=noise(P.xz*7.17+clock*vec2(.21,-.68));
    float c=noise(P.xz*16.31+clock*vec2(-.632,-.417));
    float froth=smoothstep(.36,.77,.33*a+.37*b+.30*c);
    float jitter=.21*(a-.5)+.125*(b-.5)+.061*(c-.5);
    if(kind==1.){
      // The approach is a diffuse, refracted arc with a two-ended wake.
      // The particles don't become white foam until the actual breach.
      float x=abs(q.x),age=q.y;
      float band=.562+.163*smoothstep(-.24,1.51,age)+.051*sin(6.*age);
      float path=x-band+.24*jitter;
      float swirl=bell(path,.067+.037*age);
      float thread=bell(path,.016+.017*age);
      float halo=bell(x,.573+.093*age);
      float pulse=bell(age-.31,.47);
      glow=cyan*(.093*halo*pulse+.082*swirl+.196*thread*froth+.027*halo);
      glow*=.74+.59*a;
    }else if(kind==2.){
      float age=wake.w,scale=parameters.y;
      q/=scale;
      q.y-=min(1.8,age*(parameters.z>0.?1.43:.92));
      float d=length(q*vec2(.676,1.119));
      float width=.163+.033*age;
      float r=.433+1.46*(1.-exp(-3.2*age))+1.273*age;
      float angle=q.x/max(.21,d);
      float edge=d-r+jitter*(1.+.33*age)+.119*sin(8.*angle+1.44*q.y);
      float lead=bell(edge,width),inside=bell(edge+.423+.123*age,width*.828);
      float next=bell(edge+1.06+.282*age,width*.77);
      float seam=bell(edge,width*.29)+.63*bell(edge+.476+.118*age,width*.26);
      float wash=bell(d/(r+.13),.84)*exp(-1.326*age);
      float disturbed=(.523+.52*a)*(.16+.84*froth);
      glow=cyan*(.056*bell(edge,.672)+.196*wash+.12*lead+.054*inside);
      glow+=surf*disturbed*(.48*lead+.29*inside+.124*next+.211*seam+1.014*wash);
    }else{
      // A low displacement hull leaves a bow wave, two oblique pressure
      // crests and a patch of turbulent water astern. Keep the last one
      // attached to the route, even around the bends behind the terminal.
      float x=abs(q.x),d=q.y;
      float halfWidth=2.047*sqrt(smoothstep(-8.386,-3.04,d));
      float front=halfWidth+.234*max(d+3.45,0.);
      float w=x-front+jitter*(1.29+.024*d);
      float crossing=.479*max(d-5.64,0.);
      float crease=.097+.014*(d+8.);
      float contact=bell(w,crease);
      float low=bell(w+.559,.77*crease);
      float pressure=(.51*contact+.314*low+.221*bell(w-.71,crease*.71));
      float roll=bell(x-.54-crossing+jitter,.08+crease);
      float churn=bell(x,1.01+.09*d)*smoothstep(6.27,8.773,d)*exp(-.124*max(d-8.,0.));
      float warm=bell(x-2.34,.931)*bell(d+.53,4.418);
      float bow=bell(d+5.917,2.42)*bell(w-.026,.343);
      float braid=.694+.306*sin(2.42*d-clock*3.7+4.057*abs(w)+a*3.);
      glow=vec3(.091,.193,.274)*pressure;
      glow+=vec3(.309,.454,.621)*(.062+.97*froth)*braid*(pressure+1.32*churn+.454*roll*smoothstep(6.,8.,d)+.94*bow);
      glow+=vec3(.191,.082,.021)*warm*(.27+.73*a)*(.71+.29*sin(6.4*d+a*3.741));
      // A sub-pixel foam filament disappears when seen from above the
      // harbour. Keep its physical width in the close pass.
      float high=smoothstep(75.,246.,cameraPosition.y);
      float lace=bell(w,crease+.476)*(.49+.51*braid);
      glow+=high*vec3(.247,.482,.61)*(.617*lace+.311*churn+.282*roll+.75*bow);
      glow*=1.-smoothstep(2.117+.28*(d+8.48),2.88+.286*(d+8.48),x);
    }
  }
  gl_FragColor=vec4(glow*gain,1.);
}`;

// All splash, spray and wake geometry for one source uses a single draw.
// Pool capacity is fixed and only the live prefix is uploaded to the GPU.
function pool(parent,name,material,count){
  const g=new T.BufferGeometry(),mesh=new T.Mesh(g,material);
  const stride=14,data=new T.InterleavedBuffer(new Float32Array(count*4*stride),stride);
  data.setUsage(T.DynamicDrawUsage);
  const attr=(name,d,offset)=>g.setAttribute(name,new T.InterleavedBufferAttribute(data,d,offset));
  attr('position',3,0);attr('shape',4,3);attr('details',4,7);attr('flow',3,11);
  const index=[];
  for(let i=0;i<count;i++)index.push(4*i,4*i+1,4*i+2,4*i,4*i+2,4*i+3);
  g.setIndex(index);g.setDrawRange(0,0);
  g.boundingSphere=new T.Sphere();
  mesh.name=name;mesh.visible=false;mesh.renderOrder=2;parent.add(mesh);
  const d=data.array;
  let used=0;
  function vertex(x,y,z,u,v,kind,age,gain,a=0,b=0,c=0,vx=0,vy=0,vz=0){
    d[used++]=x;d[used++]=y;d[used++]=z;d[used++]=u;d[used++]=v;
    d[used++]=kind;d[used++]=age;d[used++]=gain;
    d[used++]=a;d[used++]=b;d[used++]=c;
    d[used++]=vx;d[used++]=vy;d[used++]=vz;
  }
  function spray(x,y,z,kind,gain,r,blur,tint,vx,vy,vz){
    vertex(x,y,z,-1,-1,kind,0,gain,r,blur,tint,vx,vy,vz);
    vertex(x,y,z, 1,-1,kind,0,gain,r,blur,tint,vx,vy,vz);
    vertex(x,y,z, 1, 1,kind,0,gain,r,blur,tint,vx,vy,vz);
    vertex(x,y,z,-1, 1,kind,0,gain,r,blur,tint,vx,vy,vz);
  }
  function finish(x,z,r){
    mesh.visible=used>0;
    if(!used)return;
    g.boundingSphere.center.set(x,sea,z);
    g.boundingSphere.radius=r;
    g.setDrawRange(0,used*6/(4*stride));
    data.clearUpdateRanges();data.addUpdateRange(0,used);data.needsUpdate=true;
    used=0;
  }
  return {vertex,spray,finish};
}
function ribbon(pool,kind,a,b){
  const {vertex}=pool;
  vertex(a.x-a.u,sea,a.z-a.v,-a.w,a.coord,kind,0,a.gain);
  vertex(a.x+a.u,sea,a.z+a.v, a.w,a.coord,kind,0,a.gain);
  vertex(b.x+b.u,sea,b.z+b.v, b.w,b.coord,kind,0,b.gain);
  vertex(b.x-b.u,sea,b.z-b.v,-b.w,b.coord,kind,0,b.gain);
}

function droplets(){
  const rand=random(67291);
  return Array.from({length:283},(_,j)=>{
    const s=rand()-.5,lateral=2*s;
    const mist=j%6===0;
    return {mist,lateral,z:1.76*(rand()-.5),vx:3.42*lateral+1.841*(rand()-.5),
      vy:(1.2+5.41*rand())*(mist?.415:1),vz:1.76+4.22*rand(),age:.283*rand()-.147,
      radius:mist?.307+.559*rand():.018+.067*rand(),light:.29+rand(),tint:.331+.619*rand()};
  });
}

export function waterMotion(parent,randMap){
  const clock={value:0};
  const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{clock,randMap:{value:randMap}},
    depthTest:true,depthWrite:false,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide});
  material.forceSinglePass=true;
  const river=pool(parent,'First light · twin wake',material,90);
  const foam=pool(parent,'Migration · spindrift',material,1290);
  const drops=droplets(),pose={};
  let old={},next={};
  function advance(pool,kind,j){
    if(j)ribbon(pool,kind,old,next);
    const q=old;old=next;next=q;
  }
  function plume(c,i,time){
    const size=school[i];
    for(let j=0;j<=29;j++){
      const age=j*.103-.379;
      traverse(c,i,time-age,pose);
      const h=pose.y-sea;
      const width=size*(5.13+1.041*age);
      next.x=pose.x;next.z=pose.z;
      next.u=cos(pose.yaw)*width;next.v=-sin(pose.yaw)*width;
      next.w=1;next.coord=age;
      next.gain=pose.opacity*exp(min(0,h)*.472)*(1-smooth(h,-.41,.23))*
        smooth(age,-.379,-.043)*(1-smooth(age,.08,2.599));
      advance(foam,1,j);
    }
  }
  function breach(c,i,time,kind){
    const size=school[i],peak=c.members[i][2];
    if(!peak)return;
    const tc=c.time+c.members[i][0]+kind*hang(peak);
    const t=time-tc;
    if(t<-.24||t>4.918)return;
    traverse(c,i,tc,pose);
    const l=sin(pose.yaw),r=cos(pose.yaw);
    const age=max(0,t+.164),radius=(4.51+age*2.129)*size;
    const gain=smooth(age,0,.241)*(1-smooth(t,.142,4.918))*exp(-.47*age)*size;
    function point(a,b){
      const u=a*radius,v=b*radius;
      foam.vertex(pose.x+u*r+v*l,sea,pose.z-u*l+v*r,u,v,2,age,gain,size,kind);
    }
    point(-1,-1);point(1,-1);point(1,1);point(-1,1);
    if(t>1.78)return;
    const lift=sqrt(size)*(kind>0?1:.886);
    for(const d of drops){
      const a=t-d.age-.088*abs(d.lateral);
      if(a<=0)continue;
      const vy=d.vy*lift,h=vy*a-4.905*a*a;
      if(h<=0)continue;
      const vx=d.vx*size,vz=(d.vz-(kind>0?1.237:0))*size;
      const u=d.lateral*3.22*size+a*vx;
      const v=d.z*size+a*vz;
      const strength=d.light*smooth(h,0,.13)*smooth(a,0,.037);
      foam.spray(pose.x+u*r+v*l,sea+h,pose.z-u*l+v*r,d.mist?5:3,
        strength*(d.mist?.079:1.481),d.radius*size,d.mist?0:.013,d.tint,
        r*vx+l*vz,vy-9.81*a,-l*vx+r*vz);
    }
  }
  function shoal(c,time,worldTime){
    clock.value=worldTime;
    if(!c){foam.finish(0,0,0);return}
    for(let i=0;i<school.length;i++){
      plume(c,i,time);
      breach(c,i,time,-1);
      breach(c,i,time,1);
    }
    traverse(c,0,time,pose);
    foam.finish(pose.x,pose.z,88);
  }
  const p=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
  function packet(time,x,z,yaw,stack){
    const u=sin(yaw),v=cos(yaw);
    const turning=smooth(x,68,82)*smooth(-z,68,87);
    for(let i=0;i<=61;i++){
      const d=i*.681-8.48;
      // The ribbon starts at the real stern, which swings outwards on a
      // bend. Blending a straight segment into the bow track creates a
      // cusp, so replay the *stern's* history instead.
      let tx=u,tz=v;
      if(d<=5.21){
        next.x=x-d*u;next.z=z-d*v;
      }else{
        const s=time-(d-7.79)/cruisingSpeed;
        sailing(s,p);sailing(s,a,-4.374);sailing(s,b,4.374);
        const dx=b.x-a.x,dz=b.z-a.z,span=max(.01,hypot(dx,dz));
        tx=dx/span;tz=dz/span;
        const blend=smooth(d,5.21,11.11);
        next.x=(x-d*u)*(1-blend)+(p.x-7.79*tx)*blend;
        next.z=(z-d*v)*(1-blend)+(p.z-7.79*tz)*blend;
        tx=u*(1-blend)+tx*blend;tz=v*(1-blend)+tz*blend;
      }
      const width=2.88+.286*(d+8.48);
      next.u=width*tz;
      next.v=-width*tx;
      next.w=width;next.coord=d;
      const drive=ferrySpeed(time-max(d-7.79,0)/cruisingSpeed);
      next.gain=smooth(d,-8.48,-7.19)*(1-smooth(d,.31,31.83-15.4*turning))*smooth(drive,.017,3.65);
      advance(river,4,i);
    }
    // Thin condensation dissipates in the slipstream. Keep it below
    // the orbital flight lanes and avoid a billboard-sized cloud.
    const t=clock.value;
    for(let j=0;j<21;j++){
      const age=(t*.423+j/21)%1;
      if(age<=0)continue;
      const swirl=sin(t*1.745-age*10.341);
      const distance=age*8.59;
      const drift=.126*swirl+age*(.671+.33*cos(age*4.217+t*.713));
      const x0=stack.x-u*distance+v*drift;
      const z0=stack.z-v*distance-u*drift;
      const h=stack.y+1.831*sqrt(age)+age*(.339*swirl+.563);
      const power=.047*(1-smooth(age,.044,.971))*smooth(age,0,.13);
      river.spray(x0,h,z0,6,power,.429+1.246*sqrt(age),0,Math.min(1,.411+age*2.12),.01,1,.01);
    }
    river.finish(x,z,42);
  }
  return {shoal,packet};
}

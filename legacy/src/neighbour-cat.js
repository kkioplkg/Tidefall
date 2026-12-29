import * as T from 'three';
import {neighbourSeat} from './neighbour-cat-stage.js';
import {site,station,bones,route,poseRig} from './neighbour-cat-pose.js';
import {coat} from './neighbour-cat-mesh.js';

const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
function pelt(rig){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{skin:{value:rig.mats},blink:{value:0},gaze:{value:new T.Vector2()},lightMix:{value:0}},
    vertexShader:`
    uniform mat4 skin[${bones}];
    uniform float blink;
    attribute vec3 joint,closing;
    attribute vec4 pigment;
    attribute vec2 detail;
    varying vec3 W,N,local;
    varying float height;
    varying vec4 colour;
    varying vec2 uvEye;
    void main(){
      int a=int(joint.x),b=int(joint.y);
      vec3 base=position+blink*closing;
      local=position;
      if(a==0&&b==1)base.z-=222.*joint.z;
      vec3 p=base,q=base;
      if(a>=23){
        p.y-=27.*float(a-23);q.y-=27.*float(b-23);
      }
      vec4 P=mix(skin[a]*vec4(p,1.),skin[b]*vec4(q,1.),joint.z);
      height=P.y;
      vec3 n=mix(mat3(skin[a])*normal,mat3(skin[b])*normal,joint.z);
      W=(modelMatrix*P).xyz;
      N=normalize(mat3(modelMatrix)*n);
      colour=pigment;uvEye=detail;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,
    fragmentShader:`
    uniform vec2 gaze;
    uniform float blink,lightMix;
    varying vec3 W,N,local;
    varying vec4 colour;
    varying float height;
    varying vec2 uvEye;
    float dotLight(vec2 p,vec2 q,float r){return 1.-smoothstep(.31*r,r,length(p-q));}
    float hash(vec2 p){
      vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    float velvet(vec2 uv){
      vec2 p=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);
      return mix(mix(hash(p),hash(p+vec2(1.,0.)),f.x),mix(hash(p+vec2(0.,1.)),hash(p+1.),f.x),f.y);
    }
    void main(){
      vec3 n=normalize(N),v=normalize(cameraPosition-W);
      if(dot(n,v)<0.)n=-n;
      float fr=pow(max(0.,1.-dot(n,v)),2.53);
      float kind=colour.a;
      vec3 base=colour.rgb;
      vec3 L=vec3(-172.837,6.084,-427.84)-W;
      vec3 R=vec3(-170.941,6.277,-428.31)-W;
      vec3 warm=vec3(1.,.612,.301)*1.69/(.94+dot(L,L));
      vec3 blue=vec3(.087,.457,1.57)*1.739/(.51+dot(R,R));
      L=normalize(L);R=normalize(R);
      float nl=max(.0,dot(n,L)),nr=max(.0,dot(n,R));
      vec3 light=mix(vec3(.063,.054,.073),vec3(.346,.348,.431),n.y*.5+.5);
      light+=warm*(.16+nl*.91)+blue*(.09+1.157*nr);
      light+=vec3(.149,.113,.091)*max(.0,n.z);
      // Light scattered from the blue wool pad under the projector.
      vec2 beam=(W.xz-vec2(-171.124,-428.16))*vec2(2.47,2.68);
      float spill=exp(-dot(beam,beam))*smoothstep(5.275,5.59,W.y);
      light=mix(light,light*vec3(.381,.823,1.34)+
        vec3(.03,.226,.693)*(.769+.516*n.z),spill);
      vec3 rim=warm*nl+blue*nr+vec3(.114,.137,.171);
      vec3 c=base*light;
      if(kind<2.5){
        vec2 st=vec2(local.x*.86+local.z*.523,local.y*.21+local.z*.08);
        float strand=velvet(st*1.343+velvet(st*.22));
        float broad=velvet(st*.274);
        c*=.793+.264*strand+.113*broad;
        c+=rim*(.066+.097*strand)*fr;
        if(kind>1.5)c=c*.757+rim*.041;
      }else if(kind<3.5){
        c+=rim*(fr*.126+.065*pow(max(0.,dot(normalize(L+v),n)),19.));
      }else if(kind<5.5){
        c+=rim*(.113+.577*fr)+.773*pow(max(0.,dot(n,normalize(v+L))),42.);
        if(kind>4.5)c+=base*(.97+1.54*lightMix);
      }else{
        float side=kind>6.5?1.:-1.;
        vec2 p=vec2(side*uvEye.x,uvEye.y)-gaze*vec2(.19,.22);
        float r=length(p),a=atan(p.y,p.x+.00001);
        vec3 iris=kind>6.5?vec3(.663,.319,.057):vec3(.081,.476,.429);
        float streak=.154*sin(41.*a+3.4*r)+.103*sin(73.*a+1.1*r)+.091*cos(122.*a-.92*r);
        iris*=.876+streak+.174*(1.-r)-.791*p.y;
        iris=mix(iris,vec3(.053,.041,.031),smoothstep(.862,1.119,r));
        float pupil=length(p*vec2(1.949-.194*lightMix,1.348));
        iris=mix(vec3(.003,.006,.014),iris,smoothstep(.945,1.036,pupil));
        c=iris*(.48+.421*light)+vec3(.069,.122,.173)*smoothstep(.05,1.,p.y);
        c+=vec3(.117,.258,.37)*dotLight(p,vec2(.356,.476),.358);
        c+=vec3(2.01,1.751,1.446)*dotLight(p,vec2(-.271,.337),.154);
        c+=vec3(.92,1.43,2.16)*dotLight(p,vec2(.417,.223),.082);
        c+=.59*fr*rim;
        c=mix(c,vec3(.013,.011,.019),smoothstep(.58,.884,blink));
      }
      c*=.231+.769*smoothstep(-7.,73.,height);
      gl_FragColor=vec4(c,1.);
    }`
  });
}
export function neighbourCat(scene,block=()=>{}){
  const stage=neighbourSeat(scene,block);
  const rig=poseRig(),material=pelt(rig),uniforms=material.uniforms;
  const cat=new T.Mesh(coat(),material);
  cat.scale.setScalar(.001);cat.name='Flicker · Last row';
  cat.userData.animated=true;scene.add(cat);
  // Only the route clock stops. Blink, purr, whiskers and paw run in real
  // time for the whole greeting, even just before the jump to the rug.
  let since=-Infinity,offset=0;
  function localTime(t){
    if(t<since)return t;
    return t-offset-Math.min(4.14,t-since);
  }
  function position(t){
    const p=route(localTime(t));
    return {x:site.x+p.x,y:site.y+p.y+.233,z:site.z+p.z};
  }
  function near(p,t){
    const q=position(t),s=localTime(t);
    return Math.hypot(p.x-q.x,p.z-q.z)<2.56&&Math.abs(p.y-q.y)<2.13&&
      p.z>site.z-.2&&(route(s).stationary||route(s-.16).stationary)&&(t<since||t-since>4.36);
  }
  function greet(p,t){
    if(!near(p,t))return false;
    const s=localTime(t);
    offset=t-s+(route(s).stationary?0:.16);
    since=t;return true;
  }
  scene.userData.cat={name:'Flicker',home:station,near,position,greet};
  return (t,camera,playing=false)=>{
    if(playing&&t<since){since=-Infinity;offset=0}
    const eye=camera.position,q=route(playing?localTime(t):t),dt=t-since;
    const x=site.x+q.x,y=site.y+q.y,z=site.z+q.z;
    const d=Math.hypot(eye.x-x,eye.y-y,eye.z-z);
    const range=d*(camera.userData.lodScale||1);
    cat.visible=range<27;
    if(!cat.visible){stage(t,camera,q);return}
    const mesh=cat.geometry,n=mesh.userData.nearCount;
    if(range<7.6)mesh.setDrawRange(0,n);
    else mesh.setDrawRange(n,mesh.index.count-n);
    const attention=playing&&dt>=0?smooth(dt,0,.37)*(1-smooth(dt,3.29,4.13)):0;
    let watch=playing?(1-smooth(d,2.53,4.67)):0;
    const focus={x:eye.x-site.x,y:eye.y-site.y,z:eye.z-site.z};
    const screen=scene.userData.lastRow;
    if(screen&&playing&&screen.light.value>0){
      const s=screen.frame(t).age;
      const k=screen.light.value*(
        smooth(s,10.78,11.51)*(1-smooth(s,16.23,17.31))+
        smooth(s,23.4,24.6)*(1-smooth(s,27.6,28.68)))*(1-attention);
      // Lux's letter crosses the square. Nudge attention only while
      // seated, leaving takeoff, landing and paws on their original path.
      const shift=s<20?4.6-9.2*smooth(s,11.4,17.4):4.48-3.22*smooth(s,23.6,26);
      const at=screen.cloth,f=1.8/(at.z-site.z);
      focus.x+=((at.x+shift-site.x)*f-focus.x)*k*q.seat;
      focus.y+=(q.y+.312+(at.y-site.y)*f-focus.y)*k*q.seat;
      focus.z+=(1.8-focus.z)*k*q.seat;
      q.rest*=1-k;q.groom*=1-k;watch=Math.max(watch,k*q.seat)
    }
    const state=rig.solve(q,t,focus,attention,watch,attention>0?dt:0);
    stage(t,camera,q,state);
    cat.position.set(x,y,z);cat.rotation.y=q.yaw;
    uniforms.blink.value=state.eyes;
    uniforms.gaze.value.set(state.gazeX,state.gazeY);
    uniforms.lightMix.value=attention;
  };
}

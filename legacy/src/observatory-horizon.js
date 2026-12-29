import * as T from 'three';
import {random} from './sky.js';

// Aerial detail on existing roofs. A scaled building in a distant view is a
// different problem from a chair or a car: keep overdraw, texture memory
// and the number of render submissions small at telescope magnifications.
const skin=/*glsl*/`
  attribute vec2 profile;
  varying vec3 p,axis,local,finish,extent;
  varying vec2 code;
  uniform float time;
  void main(){
    mat3 m=mat3(instanceMatrix);
    extent=vec3(length(m[0]),length(m[1]),length(m[2]));
    vec4 wp=instanceMatrix*vec4(position,1.);
    p=wp.xyz;
    axis=normalize(m*(normal/max(.00001*vec3(1.),extent*extent)));
    local=position*extent;
    code=profile;
    finish=instanceColor;
    gl_Position=projectionMatrix*viewMatrix*wp;
  }
`;
const paint=/*glsl*/`
  varying vec3 p,axis,local,finish,extent;
  varying vec2 code;
  uniform float time,gain;
  float hash(vec2 p){
    vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
    r+=dot(r,r.yzx+33.33);
    return fract((r.x+r.y)*r.z);
  }
  void main(){
    vec3 V=cameraPosition-p;
    float d=length(V),power=code.x,mode=code.y;
    float edge=abs(axis.y);
    float f=max(.009,length(fwidth(p)));
    if(gain<.999&&hash(floor(gl_FragCoord.xy))>gain)discard;
    float key=hash(floor(p.xz*.213));
    vec3 normal=normalize(axis);
    vec3 v=V/max(.01,d);
    vec3 c=finish*(.251+.161*normal.y+.143*dot(normal,vec3(-.69,.52,.39)));
    float sheen=pow(max(.0,dot(reflect(-v,normal),normalize(vec3(-.41,.639,-.68)))),11.);
    c+=vec3(.052,.112,.183)*sheen*(.65+.35*key);
    c+=vec3(.136,.067,.033)*exp(-abs(v.y-.43)*7.)*max(.0,dot(normal,vec3(.0,.27,-.29)));
    if(mode>.5&&mode<1.5&&edge>.7){
      vec2 q=local.xz/extent.xz;
      float r=length(q),fan=cos(atan(q.x,q.y)*7.+time*4.+4.*r);
      c*=.32+.53*step(.15,fan)*(1.-smoothstep(.17,.66,f));
      if(r>.385||r<.12)c+=vec3(.065,.051,.045);
    }else if(mode>1.5&&mode<2.5){
      vec2 pos=vec2(abs(normal.x)>.7?local.z:local.x,local.y);
      vec2 tile=(pos+vec2(13.,31.))*vec2(.513,.316);
      float glow=hash(floor(tile)+floor(p.xz*.09));
      vec2 q=abs(fract(tile)-.5);
      float mask=1.-smoothstep(.246-.069*f,.312+.137*f,max(q.x,q.y));
      c*=.42+.39*glow;
      if(edge<.61)c+=finish*(.092+glow*glow*glow)*mask*power;
      power=.0;
    }else if(mode>2.5&&mode<3.5){
      float slat=mix(local.y*4.41,local.x*1.67,step(.71,edge));
      c*=.61+.39*smoothstep(.051,.16,abs(fract(slat)-.5));
      if(edge>.7)c+=vec3(.006,.026,.047)*(.8+.2*key);
    }else if(mode>3.5&&mode<4.5){
      float variation=hash(floor(p.xz*vec2(.591,1.13)));
      vec2 seam=abs(fract(p.xz*vec2(.591,1.13))-.5);
      c*=.56+.36*variation+.19*key;
      c*=1.-.29*smoothstep(.48-.16*f,.5+.16*f,max(seam.x,seam.y));
      float z=abs(p.z+361.1);
      c+=vec3(.33,.132,.042)*exp(-.93*z-.361*abs(mod(p.x+2.7,6.24)-3.12));
    }else if(mode>4.5&&mode<5.5){
      c=finish*(.32+.37*axis.y+.152*key);
      c+=vec3(.052,.025,.01)*max(.0,-axis.y+.16);
    }else if(mode>5.5&&mode<6.5){
      power*=.61+.46*smoothstep(.53,.95,sin(time*1.87+p.x*.16));
    }else if(mode>6.5&&mode<7.5){
      vec2 v=local.xz/extent.xz;
      float l=length(v);
      if(l>.478)discard;
      c=vec3(.027,.021,.035)+finish*.73*exp(-l*l*23.)*power;
      power=.0;
    }
    c+=finish*power;
    vec3 fog=mix(vec3(.101,.047,.053),vec3(.062,.043,.089),smoothstep(3.,74.,p.y));
    gl_FragColor=vec4(mix(fog,c,exp(-max(.0,d-8.)*.000857)),1.);
  }
`;

const colors=[0x344359,0x54424a,0x2c2b39,0x474357,0x453e46,0x473c41];
const ink=0x181926,slate=0x3f495c,pale=0x828b91,metal=0x635560,glass=0x2a4e69;
const brass=0xad8157,frost=0x7bc3fa,pearl=0xffd89c,honey=0xffaf57,mint=0x76e7d6;
const sides=[-1,1],tau=Math.PI*2;
const fan=1,windows=2,louvre=3,brick=4,leaf=5,beacon=6,spill=7;
function tools(root,clock,gain){
  const material=new T.ShaderMaterial({vertexShader:skin,fragmentShader:paint,uniforms:{time:clock,gain}});
  const m=new T.Matrix4(),q=new T.Quaternion(),r=new T.Euler(),a=new T.Vector3(),v=new T.Vector3(),c=new T.Color();
  let drawing=true;
  const center=new T.Vector3(),turns=new T.Quaternion();
  function turn(x=0,z=0,n=0){
    center.set(x,0,z);turns.setFromEuler(r.set(0,n*Math.PI*.5,0));
  }
  function part(g,name){
    const matrix=[],paint=[],profiles=[];
    let southCount=0;
    function add(x,y,z,w,h,d,col,power=0,kind=0,rotation=null){
      if(!drawing)return;
      if(Array.isArray(rotation))q.setFromEuler(r.set(...rotation));
      else if(rotation)q.setFromEuler(r.set(0,rotation,0));
      else q.identity();
      a.set(x,y+h*.5,z).sub(center).applyQuaternion(turns).add(center);
      m.compose(a,q.premultiply(turns),v.set(w,h,d));
      m.toArray(matrix,matrix.length);
      c.set(col);paint.push(c.r,c.g,c.b);
      profiles.push(power,kind);
    }
    function finish(){
      if(!paint.length)return;
      g.setAttribute('profile',new T.InstancedBufferAttribute(new Float32Array(profiles),2));
      const o=new T.InstancedMesh(g,material,paint.length/3);
      o.name='Meridian · '+name;
      o.instanceMatrix.array.set(matrix);
      o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(paint),3);
      // No point on the mirrored sightline from these inland roofs
      // reaches the river. Keep only the opposite skyline in that pass.
      const full=o.count;
      o.onBeforeRender=(renderer,scene,camera)=>{o.count=camera.position.y< -4?southCount:full};
      o.onAfterRender=()=>{o.count=full};
      o.computeBoundingSphere();root.add(o);
      matrix.length=paint.length=profiles.length=0;
    }
    add.finish=finish;
    add.shore=()=>{southCount=paint.length/3};
    return add;
  }
  const b=part(new T.BoxGeometry(),'aerial details');
  const core=part(new T.CylinderGeometry(.5,.5,1,8),'intakes');
  const crown=part(new T.IcosahedronGeometry(.5),'back gardens');
  const rng=random(225102),pick=a=>a[Math.floor(rng()*a.length)];
  function plant(x,y,z,size){
    b(x,y,z,.173,1.73*size,.174,metal);
    for(let i=0;i<4;i++){
      const a=6.283*i/3+.53,d=i===3?.0:.521;
      const h=size*(1.71+(i===3?.59:.0));
      crown(x+Math.cos(a)*size*d,y+h*.5,z+Math.sin(a)*size*d,size*1.664,h*.811,size*1.621,
        pick([0x375850,0x396655,0x47735e,0x586952,0x497780]),.0,leaf,a);
    }
  }
  function air(x,y,z,r){
    b(x,y,z,2.41*r,.919*r,2.57*r,metal,0,louvre);
    b(x,y+.882*r,z,2.54*r,.208*r,2.74*r,pale);
    core(x,y+1.04*r,z,2.143*r,.32*r,2.143*r,0x37384a,.0,fan);
  }
  return {b,core,plant,air,rng,pick,turn,enabled(flag){drawing=flag},
    shore(){b.shore();core.shore();crown.shore()},
    finish(){b.finish();core.finish();crown.finish()}};
}

// A private garden, a drying loft and a boiler room use the same
// footprint as the utility blocks but have different roof profiles.
function roof(kit,x,y,z,type,c,hue){
  const {b,core,plant,air,pick,rng}=kit;
  if(type===4){
    b(x,y,z,12.45,.37,13.361,0x523c3a,0,brick);
    for(const s of sides){
      b(x+s*5.721,y+.36,z,1.21,.713,12.97,slate);
      for(let i=-2;i<=2;i++)plant(x+s*5.721,y+1.02,z+i*2.477,.78+.26*rng());
      b(x+s*5.05,y+.773,z,.133,.107,10.489,honey,.54);
    }
    core(x,y+.316,z-1.631,6.679,.49,6.679,c);
    core(x,y+.704,z-1.631,6.031,.426,6.031,brass);
    core(x,y+1.11,z-1.631,5.633,.152,5.633,0x2e7078,.37);
    for(let j=0;j<10;j++){
      const a=tau*j/10;
      b(x+Math.sin(a)*3.33,y+.799,z-1.631+Math.cos(a)*3.33,.191,.351,.31,pearl,1.31);
    }
    b(x,y+.369,z+5.062,8.67,2.615,2.65,ink);
    b(x,y+2.873,z+5.017,9.551,.422,3.671,metal);
    b(x,y+.966,z+5.082,8.181,1.597,2.716,hue,.79,windows);
    b(x,y+2.86,z+3.142,7.891,.113,.125,pearl,.826);
  }else if(type===5){
    b(x-.295,y,z,11.677,1.791,12.759,c,0,louvre);
    for(let j=-1;j<=1;j++){
      b(x+j*3.67,y+2.212,z,4.086,.493,13.072,slate,.0,louvre,[0,0,.358]);
      b(x+j*3.67,y+1.713,z,3.832,.609,12.697,metal);
      b(x+j*3.67+1.857,y+2.002,z,.168,1.184,12.119,hue,.517,windows);
      b(x+j*3.67+1.898,y+3.113,z,.143,.149,12.659,pale);
    }
    b(x-5.877,y+1.714,z,.75,1.573,13.081,metal);
    for(let j=0;j<5;j++)b(x-5.873,y+3.272,z-5.24+j*2.55,.51,.279,1.89,hue,.587);
  }else{
    b(x-1.851,y,z-1.71,9.738,1.719,8.986,0x313041,0,louvre);
    b(x-1.851,y+1.648,z-1.71,9.934,.191,9.212,metal);
    for(let i of sides){
      const height=2.87+rng()*3.64;
      const cx=x-1.768+i*2.416;
      core(cx,y+1.802,z-1.928,3.791,height,3.791,c,.0,louvre);
      for(let k of [.11,.37,.91])core(cx,y+1.83+height*k,z-1.928,3.941,.214,3.941,k>.6?brass:slate);
      core(cx,y+1.758+height,z-1.928,3.813,.197,3.813,metal);
      core(cx,y+1.879+height,z-1.928,3.218,.189,3.218,ink);
      for(let k of sides)b(cx+1.769*k,y+1.874+height,z-1.928,.251,.261,.326,0xff5044,1.48,beacon);
    }
    for(let j=0;j<3;j++){
      b(x+5.008+j*.641,y,z+1.08,.451,.664,11.794,metal);
      b(x-.61,y,z+4.959+j*.681,11.471,.664,.436,metal);
    }
    b(x-.61,y+.62,z+5.629,11.391,.094,.156,pale);
  }
}

// Distinct low roof uses are deliberately asymmetric. The bridge runs at
// +31.28 between two service yards; its vertical clearance remains intact.
function yards(scene,plan,kit){
  const {b,core,plant,air,pick,rng}=kit;
  const industry=scene.getObjectByName('Railyards');
  if(!industry?.userData.roofPlots)return;
  const skip=()=>{};
  for(const [x,y0,z,w,h,d,active] of industry.userData.roofPlots){
    // Keep the same random draws for retired lots. The skyline behind
    // them and the roofs under the gallery retain their original seeds.
    // Also suppress the compound roof, core, fan and plant builders.
    // Keep their pseudo-random choices to leave other terraces unchanged.
    kit.enabled(active);
    const b=active?kit.b:skip,air=active?kit.air:skip;
    const y=y0+h*.5-.061;
    if(z< -539||z>8||x< -352||x>338)continue;
    if(Math.abs(w-15.2)<.01&&d===17&&y>5){
      // Some blocks are entirely under other buildings.
      if(z===-497&&x===-197||z===-523&&x>=-217&&x<=-177)continue;
      const c=pick(colors),hue=pick([frost,honey,pearl]);
      const shaft=plan.path.from(x,z);
      const edge=Math.abs(shaft[0])<12&&z< -500;
      const narrow=Math.abs(shaft[0])<12;
      const district=(x+457)/20+4*(-419-z)/26;
      const type=edge?2:Math.floor(district*2.521)%7;
      kit.turn(x,z,edge?0:Math.floor(4*rng()));
      if(type>3){
        roof(kit,x,y,z,narrow?4:type,c,hue);
      }else{
        const t=edge?2.312:2.55+1.72*rng();
        const offset=edge?2.766:-2.38;
        b(x+offset,y,z-2.13,8.616,t,6.433,c);
        b(x+offset,y+t-.903,z-2.13,8.726,.612,6.577,type%2?hue:pale,.121,louvre);
        b(x+offset,y+t-.159,z-2.13,9.036,.37,6.976,metal);
        if(type===1||type===3){
          b(x+offset,y+t+.157,z-2.075,7.68,.558,6.094,slate,0,louvre,[.161,0,0]);
          for(let j=-1;j<=1;j++){
            b(x+offset+2.389*j,y+t+.156,z-2.075,2.271,.673,5.464,glass,.101,louvre,[.161,0,0]);
          }
        }else{
          air(x+offset-1.784,y+t+.204,z-1.212,1.237);
          air(x+offset+1.543,y+t+.204,z-1.212,1.074);
        }
        if(!edge){
          if(type%2===1){
            core(x+4.628,y,z-.61,3.557,3.565,3.557,metal,0,louvre);
            for(let k=0;k<2;k++)core(x+4.628,y+1.182+k*2.287,z-.61,3.684,.208,3.684,brass);
            core(x+4.628,y+3.651,z-.61,3.273,.146,3.273,ink,0,fan);
          }else{
            for(let k=-1;k<=1;k++)b(x+4.479,y,z+1.398*k-1.152,4.156,.37,.87,slate);
            b(x+5.136,y,z-4.819,.18,4.749,.18,pale);
            b(x+5.136,y+4.716,z-4.819,.321,.422,.321,0xfe4b31,2.31,beacon);
          }
        }
        if(type===3){
          b(x,y,z+5.164,11.762,.572,1.833,metal);
          for(let j=-2;j<=2;j++)plant(x+j*2.318,y+.49,z+5.164,.924+.314*rng());
          b(x,y+.336,z+6.097,11.779,.097,.103,pearl,.927);
        }else{
          const count=type===1?3:2;
          for(let j=0;j<count;j++)air(x+5.23-j*3.412,y,z+5.057,.751+.229*rng());
          b(x-3.971,y,z+4.882,4.511,1.153,2.897,c,0,louvre);
          b(x-3.971,y+1.101,z+4.882,4.69,.151,3.04,pale);
        }
      }
      kit.turn();
      for(let s of sides){
        b(x+s*7.236,y,z,.193,.351,16.8,slate);
        b(x,y,z+s*8.151,14.635,.386,.178,c);
        if(type===s+1)b(x-.66,y+.345,z+s*8.151,10.351,.152,.176,hue,.51);
      }
      if(z< -460){
        const side=shaft[0]<0?1:-1;
        b(x+side*8.18,y-2.63,z,.291,.264,18.923,slate);
        b(x+side*8.287,y-2.571,z,.117,.101,8.729,hue,.428);
      }
      continue;
    }
    // The east quay has its own roof geometry. Secondary inland blocks
    // elsewhere have a blank strip on their western roofs.
    if(Math.abs(h-.47)>.02||w<11.91||d<9.23||rng()>.827)continue;
    const left=x-w*.311;
    if(rng()>.51){
      const c=pick(colors);
      const t=.976+2.632*rng();
      b(left,y,z,w*.246,t,d*.636,c,0,louvre);
      b(left,y+t-.31,z,w*.253,.477,d*.669,pale);
      b(left,y+t+.136,z,w*.227,.461,d*.607,glass,.241,louvre,[.051,0,0]);
      if(rng()>.34)b(left,y+t-.163,z,w*.204,.24,d*.041,pearl,1.39);
    }else{
      for(let j=-1;j<=1;j++)air(left,y,z+j*d*.253,.911+.21*rng());
    }
    if(rng()>.76){
      const corner=x+w*.376,k=z-d*.362;
      b(corner,y,k,.299,3.046,.304,slate);
      b(corner,y+3.027,k,.397,.477,.392,0xef5455,1.48,beacon);
    }
    b(x,y,z-d*.439,w*.81,.463,.231,pick(colors));
    if(rng()>.27)b(x,y+.32,z-d*.445,w*(.21+.51*rng()),.144,.292,pick([pearl,frost,mint]),.64);
  }
  kit.enabled(true);
  for(let z of [-484,-510]){
    for(let i=0;i<13;i++){
      const x=-269+i*17;
      b(x,-1.428,z,16.84,.078,4.975,ink);
      for(let s of sides){
        b(x,-1.347,z+s*2.406,16.83,.112,.212,metal);
        b(x,-1.331,z+s*2.422,9.841,.151,.218,pearl,.42);
      }
      if(i%3){
        b(x,-1.42,z+1.329,2.341,.931,1.268,pick(colors));
        b(x+1.181,-.716,z+1.221,.254,.178,.951,pearl,1.62);
      }
    }
  }
}

// At long distance the reception rooms on the square have been culled. Use
// the crown slabs' own position data to retain the mechanical skyline.
function terraces(scene,kit){
  const {b,air,pick}=kit;
  const geo=scene.getObjectByName('Faceted galleries · observatory row')?.geometry;
  if(!geo)return;
  const {position,district}=geo.attributes;
  const recessed=scene.getObjectByName('Waterline · terraces');
  const centers=[];
  // Use the same podiums up close and at altitude. In the legacy layout
  // a single random finish was consumed for each roof.
  if(recessed)for(let i=0;i<recessed.userData.sites;i++)pick(colors);
  else for(let j=0;j<position.count;j+=4){
    if(district.getX(j)<8.5||position.getY(j)!==position.getY(j+2))continue;
    const x=position.getX(j+2),z=position.getZ(j+2),y=position.getY(j+2);
    let c=centers.find(d=>Math.hypot(d.x-x,d.z-z)<4.42);
    if(!c)centers.push(c={x,y,z});
    if(y>c.y)Object.assign(c,{x,z,y});
  }
  for(let [i,{x,y,z}] of centers.entries()){
    const cold=i%3===1;
    b(x,y,z,6.321,1.356,4.431,pick(colors),0,louvre);
    b(x,y+1.24,z,6.714,.23,4.659,steelTrim(i));
    b(x,y+1.432,z,5.83,.12,3.779,glass,.07,louvre);
    for(let j=-1;j<=1;j++){
      b(x+1.931*j,y+1.53,z,.195,.206,4.046,pale);
    }
    if(!cold)for(let j of sides)air(x+4.68*j,y,z,.891);
    for(let j of sides)b(x,y+.18,z+j*3.954,8.427,.312,.264,metal);
    b(x,y+.42,z+3.954,4.579,.139,.276,cold?frost:pearl,.924);
    if(i%2===1){
      b(x-2.402,y+.194,z-1.582,.148,3.991,.164,metal);
      b(x-2.402,y+4.132,z-1.582,.347,.345,.351,0xff553e,1.618,beacon);
    }
  }
  function steelTrim(i){return i%3===0?brass:i%3===1?pale:slate}
  // Roof-height lighting returns a sense of scale to the square. Position
  // the spill under the two existing rows of lamps, outside the road lane.
  for(let z of [-412.34,-427.44]){
    for(let j=0;j<12;j++){
      const x=-219+14.8*j;
      if(Math.abs(x+151)<14||Math.abs(x+88)<8)continue;
      const sign=z< -420?1:-1;
      b(x,4.66,z+sign*1.47,7.711,.079,5.264,pearl,.249,spill);
      b(x,9.852,z+sign*1.228,.271,.187,.377,pearl,1.889);
      for(let k=0;k<3;k++){
        b(x+2.181+k*2.231,4.674,z+sign*2.827,1.171,.068,.19,brass,k===1?.816:.158);
      }
    }
  }
  for(let i=0;i<24;i++){
    const a=i*tau/24,s=Math.sin(a),t=Math.cos(a);
    b(-151+s*7.67,4.609,-420+t*7.67,.209,.077,i%6?.467:1.188,i%6?brass:pearl,i%6?.443:1.023,0,a);
  }
}

// Low relief on the old tile roofs and the narrow quay behind the viaduct.
// A thicker cap also avoids competition with sub-centimetre paving seams
// that lie within a single depth sample from the sixty-second floor.
function embankment(kit){
  const {b,air,plant,rng}=kit;
  b(-95,1.675,-369.414,121.73,.234,27.321,0x815648,0,brick);
  b(-42.43,1.675,-404.591,17.14,.213,18.63,0x574048,0,brick);
  for(let i=0;i<9;i++){
    const x=-151.331+i*13.652;
    b(x,1.902,-362.278,8.19,.036,.242,brass);
    b(x,1.902,-359.138,8.19,.036,.217,brass);
    b(x,1.922,-362.278,1.624,.051,.184,pearl,.529);
    plant(x,1.769,-365.349,1.617+.492*rng());
  }
  for(let [x,z] of [[-151,-375],[-145,-368.77],[-139,-376.41],[-114,-376],
    [-111.2,-368.652],[-51.402,-368.051],[-47.29,-375.05],[-39,-372.719]]){
    b(x,1.89,z,3.94,.532,3.137,metal);
    plant(x,2.407,z,2.222+rng());
    b(x,2.275,z+1.571,3.611,.108,.187,honey,.793);
  }
  for(let x of [-132.133,-124.864,-117.638,-60.917]){
    const z=-375.314;
    b(x,1.909,z,6.92,3.174,4.34,0x6a483f);
    b(x,2.653,z,6.471,2.024,4.531,pearl,.793,windows);
    for(let j of sides){
      b(x,5.342,z+j*1.124,7.263,.337,2.741,0x46373d,0,brick,[j*.375,0,0]);
    }
    b(x,5.927,z,7.223,.222,.287,brass);
    b(x,2.021,z+3.307,5.649,.179,.261,brass);
    b(x,2.141,z+3.307,3.417,.172,.177,pearl,.934);
  }
  for(let z of [-401.853,-409.942]){
    b(-43.357,1.887,z,11.122,2.516,6.947,metal,0,louvre);
    b(-43.357,4.38,z,11.426,.326,7.111,0x50404e);
    air(-40.186,4.70,z,1.634);
    b(-46.162,4.681,z,4.213,1.521,4.941,metal);
    b(-46.162,6.108,z,4.311,.426,5.121,pale,0,louvre);
    b(-46.162,6.496,z,3.418,.212,4.39,glass,.24);
    b(-43.357,4.429,z-3.564,7.91,.192,.213,honey,1.21);
  }
  for(let j=0;j<10;j++){
    const x=-150.871+j*10.2;
    b(x,1.861,-381.177,.247,4.023,.241,metal);
    b(x,5.812,-381.177,.782,.445,.781,pearl,2.14);
    b(x,1.891,-380.861,5.677,.117,3.923,honey,.226,spill);
  }
}

// Inside the existing footprint, outboard of the mechanical penthouses.
// Long warm ribbons, lit meeting rooms and aircraft beacons are larger
// than one pixel in the deck scopes even at a kilometre's distance.
function south(scene,kit){
  const {b,core,pick,rng}=kit;
  for(const [index,t] of (scene.userData.towers||[]).entries()){
    const {x,z,w,d,bespoke,add,bottom,height}=t;
    if(bespoke||z<0||w<10||d<8||height<21)continue;
    const hue=pick([honey,frost,pearl,mint,0xe07f65]);
    const y=bottom+height;
    const a=x-(add>0?.1*w:0),u=(add>0?.64:.89)*w,v=(add>0?.74:.85)*d;
    const span=add>0?add:3;
    const top=y+span;
    for(let j of sides){
      b(a+j*u*.414,top-.263,z-v*.211,.573,.756,v*.517,slate);
      if(rng()>.46)b(a+j*u*.414,top+.483,z-v*.211,.431,.237,v*.49,hue,.811);
    }
    if(add>7.5){
      const h=top-3.736,z0=z-v*.5;
      b(a,h+.089,z0-.22,u*.798,1.627,.244,hue,.837,windows);
      b(a,h+1.754,z0-.21,u*.831,.196,.526,metal);
      b(a,h+.071,z0-.21,u*.825,.221,.559,slate);
      for(let j=-2;j<=2;j++)b(a+j*u*.191,h+.31,z0-.36,.183,1.334,.183,pale);
      if(index%4===0)b(a,h+1.798,z0-.49,u*.619,.166,.171,hue,1.681);
    }
    if(index%3!==2){
      const h=top+.498;
      const dx=a+u*.237,dz=z+v*.178;
      b(dx,h-.289,dz,u*.293,1.664,v*.447,metal,0,louvre);
      b(dx,h+1.361,dz,u*.309,.321,v*.47,pale);
      b(dx,h+1.599,dz,u*.281,.266,v*.404,glass,.114,louvre);
      core(dx,h+1.77,dz,1.87,.65,1.87,slate,0,fan);
      core(dx,h+2.364,dz,.781,.267,.781,hue,1.11,beacon);
    }
    if(add>0&&index%3===1){
      b(x+w*.374,y-.09,z-d*.296,w*.15,1.992,d*.331,0x39546b,.382,windows);
      b(x+w*.374,y+1.83,z-d*.296,w*.164,.263,d*.365,pale);
    }
    if(add>4&&[2,11,17,23,30,35,42].includes(index)){
      const px=a-u*.197,pz=z+v*.15;
      const lift=3.628+2.927*rng();
      b(px,top+.334,pz,4.518,lift,5.446,slate,.0,louvre);
      b(px,top+.36,pz,4.17,lift-.34,5.603,hue,.72,windows);
      b(px,top+lift+.227,pz,4.736,.345,5.824,metal);
      b(px,top+lift+.28,pz-2.932,3.271,.24,.223,hue,1.069);
      for(let s of sides){
        b(px+s*2.237,top+.399,pz-2.787,.311,lift,.437,pale);
        b(px+s*2.237,top+1.21,pz-3.011,.159,lift-.97,.141,hue,1.43);
      }
      const mast=lift*.788;
      core(px,top+lift+.45,pz,.572,mast,.572,slate);
      core(px,top+lift+mast+.42,pz,.491,.557,.491,0xff5547,2.441,beacon);
    }
  }
}

// Optional distance lights and roof furniture never contribute to the
// navigation mesh. They are resolved only from above the northern cut.
export function upperView(root,scene,plan,clock){
  const support=new T.Group();
  support.name='Meridian · above the quay';
  support.userData.animated=true;
  root.add(support);
  const gain={value:0};
  const ops=tools(support,clock,gain);
  south(scene,ops);
  ops.shore();
  yards(scene,plan,ops);
  terraces(scene,ops);
  embankment(ops);
  ops.finish();
  const windowBox=new T.Box3(new T.Vector3(-186.58,242.23,-529.61),new T.Vector3(-174.87,249.85,-526.32));
  const volume=new T.Matrix4(),frustum=new T.Frustum();
  return camera=>{
    const eye=camera.position;
    gain.value=T.MathUtils.smoothstep(eye.y,11.4,29)*T.MathUtils.smoothstep(-eye.z,384,441);
    support.visible=gain.value>.001;
    // No exterior detail can be seen from the gallery except through its
    // real glazing. Test the entire aperture, including the curved cheeks.
    if(support.visible&&eye.y>243&&eye.y<246&&eye.z< -529.66&&camera.projectionMatrix){
      volume.compose(eye,camera.quaternion,camera.scale).invert().premultiply(camera.projectionMatrix);
      frustum.setFromProjectionMatrix(volume);
      if(!frustum.intersectsBox(windowBox))support.visible=false;
    }
  };
}

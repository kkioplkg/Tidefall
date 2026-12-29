import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {boulevard} from './south-homes.js';
import {balconies} from './south-verandas.js';
import {observatory,studio,aquarium,bridge,conservatory,tea} from './skyhomes-decor.js';

// Windows on the flight lane. Heights are the actual floor and underside of
// the lintel. Offset is measured to screen right looking into a bay. The
// gallery has two opposing openings, and only one set of floors / fittings.
const windows=[
  [115,4,55.49,61.43,14.48,-.32,5.51,observatory],
  [4,4,32.74,38.72,15.51,.21,5.92,studio],
  [5,6,32.72,35.51,13.78,.08,4.36,aquarium],
  [105,4,45.73,48.46,12.15,-.33,4.15,conservatory],
  [191,4,65.31,71.12,7.81,.45,7.84,bridge],
  [191,0,65.31,71.12,7.81,-.45,7.84,null]
];

const vertex=/*glsl*/`
  attribute vec3 ink;
  uniform float elapsed;
  attribute vec3 tag;
  uniform mat4 joint[16];
  varying vec3 p,n,rgb,wp,eye;
  varying vec2 mat,skin;
  void main(){
    mat4 m=joint[int(tag.z+.5)];
    vec3 q=position;
    skin=q.xy;
    if(tag.x>9.5&&tag.x<11.5){
      float swim=elapsed*7.82+tag.z*4.3;
      q.z+=.38*max(0.,-q.x)*sin(swim+3.*q.x);
    }else if(tag.x>11.5){
      float k=fract(elapsed*.127+tag.y);
      q.x+=.034*sin(19.1*k+tag.y*67.);
      q.y+=.524+1.87*k;
    }
    p=(m*vec4(q,1.)).xyz;
    n=mat3(m)*normal;
    rgb=ink;mat=tag.xy;
    vec4 w=modelMatrix*vec4(p,1.);
    wp=w.xyz;
    eye=(cameraPosition-wp)*mat3(modelMatrix);
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`;
const fragment=/*glsl*/`
  uniform vec4 lamps[6],footprints[9];
  uniform vec3 outputRGB[6],ambient;
  uniform vec3 size;
  varying vec3 p,n,rgb,wp,eye;
  varying vec2 mat,skin;
  float dot2(vec2 v){return dot(v,v);}
  float stroke(float x,float w,float a){
    return 1.-smoothstep(max(.0,w-a),w+a,abs(x));
  }
  // A rotating ephemeris, etched into the star reader's backlit glass.
  vec3 chart(vec2 u){
    float r=length(u),a=atan(u.y,u.x+.0001),f=max(.0006,fwidth(r)*.58);
    float k=elapsed*.041;
    float major=stroke(r-.916,.005,f)+stroke(r-1.,.009,f);
    float dial=stroke(fract(a*19.099)-.5,.134,max(.032,f*19.));
    float division=stroke(fract(r*4.)-.5,.011,f*4.);
    vec3 v=vec3(.006,.026,.047)+vec3(.003,.038,.07)*(1.-smoothstep(.14,1.14,r));
    v+=vec3(.08,.351,.441)*(major+.18*division+dial*stroke(r-.957,.036,f));
    for(int i=0;i<3;i++){
      float h=float(i);
      vec2 c=vec2(cos(k+h*2.094),sin(k+h*2.094));
      vec2 s=vec2(dot(u,c),dot(u,vec2(c.y,-c.x)));
      float t=k*(2.3+h*.9)+h*4.1;
      float d=length(s-vec2(.824*cos(t),.305*sin(t)));
      v+=vec3(.089,.249,.373)*stroke(length(s*vec2(1.,2.70))-.824,.003,f);
      v+=vec3(1.51,.671,.19)*(1.-smoothstep(.009,.028+f,d));
    }
    vec2 q=u*9.;
    float r0=length(fract(q)-.5);
    v+=vec3(.531,.68,.92)*step(.76,h2(floor(q)))*stroke(r0,.039,.016+f*5.);
    return v+vec3(1.1,.546,.136)*exp(-r*r*43.);
  }
  vec3 current(vec2 u,float t){
    float k=.64*sin(10.9*u.x+sin(u.y*7.+t))+.31*cos(17.*u.y+cos(9.7*u.x-t));
    return vec3(.064,.41,.526)*pow(max(.0,1.-abs(k)),5.)*.43;
  }
  void main(){
    vec3 N=normalize(n),V=normalize(eye);
    float kind=mat.x,power=mat.y;
    float fres=pow(1.-clamp(dot(N,V),.0,1.),4.);
    vec3 c=rgb;
    vec2 panel=abs(N.y)>.67?p.xz:abs(N.z)>.67?p.xy:p.zy;
    vec2 aa=max(vec2(.001),fwidth(panel));
    float grain=mix(h2(floor(panel*161.)),.5,smoothstep(.003,.014,max(aa.x,aa.y)));
    float shine=.071;
    if(kind>.5&&kind<1.5){
      // Walnut veneer and solid parquet. Cuts follow the grain.
      float g=sin(panel.x*24.+sin(panel.y*1.9+panel.x*7.));
      c*=.79+.107*g+.18*grain;
      if(abs(N.y)>.6){
        vec2 seams=panel*vec2(4.1,.77);
        seams.y+=.34*floor(seams.x);
        c*=1.-.31*max(stroke(fract(seams.x)-.5,.009,aa.x*3.3),stroke(fract(seams.y)-.5,.003,aa.y*.59));
      }
    }else if(kind>1.5&&kind<2.5){
      c*=.8+.31*grain;shine=.012;
    }else if(kind>2.5&&kind<3.5){
      // Woven textile with two narrow rows of offset chevrons.
      float u=abs(fract(panel.x*2.16)-.5);
      float h=fract(panel.y*4.38-u);
      c+=vec3(.157,.058,.029)*stroke(h-.43,.051,.041+aa.y*3.8);
      c*=.69+.41*grain;shine=.008;
    }else if(kind>3.5&&kind<4.5){
      c=chart((p.xy-vec2(-2.23,3.21))*.475);power=1.;
    }else if(kind>4.5&&kind<5.5){
      vec2 u=(p.xy-vec2(-2.46,3.56))*.625;
      float r=length(u);
      vec3 sun=mix(vec3(.154,.014,.028),vec3(.882,.267,.047),.58+.36*u.y);
      float shelf=stroke(fract(u.y*13.)-.5,.12,.063+aa.y*6.);
      float halo=1.-smoothstep(.912,.937,r);
      c=mix(vec3(.039,.01,.017),sun,halo*(1.-.89*shelf*step(u.y,.0)));
      c*=.22+.78*smoothstep(.553,.567,length(u-vec2(.39,.33)));
      c+=vec3(.36,.126,.057)*stroke(r-1.,.005,.005+aa.x*.42);
      power=.78;
    }else if(kind>5.5&&kind<6.5){
      vec2 level=p.xy*vec2(13.1,24.);
      float height=.812+.057*sin(floor(level.x)*1.71+elapsed*5.4)+.039*cos(elapsed*8.75-floor(level.x));
      c*=step(fract(level.x),.81)*step(fract(level.y),.72)*step(p.y,height);
    }else if(kind>6.5&&kind<7.5){
      float u=clamp(.4*(p.y-.36),.0,1.);
      c=mix(vec3(.008,.031,.064),vec3(.039,.198,.235),u);
      c+=current(p.xy*.483,elapsed*.36)*u;
      c+=vec3(.009,.076,.111)*u*sin(p.x*3.132+sin(elapsed*.52));
      power=.96;
    }else if(kind>7.5&&kind<8.5){
      shine=.37;
    }else if(kind>8.5&&kind<9.5){
      c+=current(p.xz*.42,elapsed*.38)*.74;
    }else if(kind>9.5&&kind<11.5){
      float stripe=sin(73.*skin.x+4.71*skin.y);
      c*=.78+.14*stripe+.08*grain;
      c+=vec3(.046,.132,.168)*pow(1.-abs(N.z),2.);
      shine=.137;
    }else if(kind>12.5){
      float time=elapsed*.662;
      vec3 caustic=current(p.xz*.597,time);
      float wave=sin(p.x*2.68+time*1.7+cos(p.z*1.78-time*.911));
      float ripples=wave*.064+.039*sin(11.79*p.z+time+.49*wave);
      vec3 R=reflect(-V,normalize(vec3(ripples,1.,wave*.064)));
      float strips=stroke(fract(R.x*3.39+R.y*.433)-.5,.091,.063);
      c=vec3(.014,.132,.153)+caustic*.436+.16*fres*vec3(.51,.862,.94)+
        strips*smoothstep(.43,.83,R.y)*vec3(.583,.427,.283);
      shine=.84;
    }else if(kind>11.5){
      c=vec3(.027,.137,.192)+vec3(.143,.444,.567)*fres;
      power=.44;shine=.94;
    }
    vec3 sum=ambient*(.87+.36*N.y)+vec3(.017,.038,.064)*max(.0,N.z);
    vec3 glint=vec3(.0);
    for(int j=0;j<6;j++){
      vec3 l=lamps[j].xyz-p;
      float d=dot(l,l),att=1./(1.+d*lamps[j].w);
      vec3 L=l*inversesqrt(max(.0001,d));
      float diffuse=max(.0,dot(N,L));
      vec3 e=outputRGB[j]*att;
      sum+=e*(.08+.96*diffuse);
      glint+=e*(shine+.16*fres)*pow(max(.0,dot(reflect(-L,N),V)),21.);
    }
    float contact=1.;
    if(p.y<.08&&N.y>.87){
      for(int i=0;i<9;i++){
        vec4 pad=footprints[i];
        vec2 delta=(p.xz-pad.xy)*pad.zw;
        contact*=1.-.729*exp(-dot2(delta)*.922);
      }
    }
    vec3 toWall=vec3(size.x-abs(p.x),min(p.y,size.y-p.y),size.z+p.z);
    vec3 occ=exp(-max(vec3(.0),toWall)*4.58)*(1.-abs(N));
    contact*=1.-min(.78,.49*dot(occ,vec3(1.)));
    vec3 col=(c*sum+glint)*contact+c*power;
    float rim=max(.0,min(size.x-abs(p.x),min(p.y,size.y-p.y)));
    col*=1.-.22*exp(-2.4*rim);
    gl_FragColor=vec4(haze(col,wp.y,length(eye)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function clearGlass(){
  return new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec3 world,dir;
      void main(){
        world=position;dir=normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec3 world,dir;
      void main(){
        vec3 n=normalize(dir),eye=normalize(cameraPosition-world);
        float grazing=pow(max(0.,1.-abs(dot(n,eye))),2.4);
        vec3 r=reflect(-eye,n);
        float a=dot(r,vec3(.46,.034,.888))+.37*r.y;
        float glow=pow(max(0.,1.-abs(.823-a)),9.);
        float band=.3+.7*smoothstep(.31,.8,sin(a*45.+.21));
        vec3 glass=mix(vec3(.014,.044,.073),vec3(.071,.156,.25),.5+.49*eye.y);
        glass+=vec3(.073,.117,.159)*glow*(.45+.41*band);
        gl_FragColor=vec4(glass,.093+.327*grazing+.044*glow);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

// Curved, double-skinned leaf or fish body. A shared low-resolution cage
// takes the place of hundreds of scaled unit spheres.
function pod(shape){
  const vertices=[],index=[];
  for(let j=0;j<shape.length;j++){
    const [y,w,z,d]=shape[j],start=j*4;
    vertices.push(-w,y,z,0,y,z+d,w,y,z,0,y,z-d);
    if(j>0)for(let side=0;side<4;side++){
      const a=start+side,b=start+(side+1)%4;
      index.push(a-4,b-4,b,b,a,a-4);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setIndex(index);g.computeVertexNormals();
  return g;
}
function kit(){
  const pool=[],keep=g=>(pool.push(g),g);
  const box=keep(new T.BoxGeometry()),ball=keep(new T.SphereGeometry(1,8,5));
  const smoothBall=keep(new T.SphereGeometry(1,14,9));
  const small=keep(new T.SphereGeometry(1,6,4));
  const leaf=keep(pod([[-1,.015,0,.022],[-.32,.986,.35,.42],[.51,.768,.89,.25],[1,.01,1.6,.012]]));
  const fish=keep(pod([[-1,.022,0,.015],[-.81,.523,.117,.13],[-.66,.144,0,.16],
    [-.18,.697,0,.81],[.26,1.,0,1.],[.71,.776,.029,.838],[1,.113,.032,.146]]));
  const fin=keep(pod([[-1,.026,0,.02],[-.17,.84,0,.21],[1,.017,.57,.02]]));
  const rods=new Map(),rings=new Map();
  const cylinder=(ratio,sides)=>{
    const key=ratio+'/'+sides;
    if(!rods.has(key))rods.set(key,keep(new T.CylinderGeometry(ratio,1,1,sides)));
    return rods.get(key);
  };
  const circle=ratio=>{
    if(!rings.has(ratio))rings.set(ratio,keep(new T.TorusGeometry(1,ratio,4,ratio>.048?14:24)));
    return rings.get(ratio);
  };
  return {box,ball,small,smoothBall,leaf,fish,fin,cylinder,circle,dispose(){for(const g of pool)g.dispose()}};
}

// Solids in a room form one indexed mesh. Each articulated ornament carries
// a joint index. Seeking the film updates only the few joint transforms.
function room(config,shared,group,people,elapsed,common){
  const {name,center,yaw,width:w,height:h,depth:d,furnish,bank}=config;
  const gallery=furnish===bridge,outside=furnish===tea;
  const broad=[],indices=[],pos=[],norm=[],ink=[],tag=[],details=[];
  const shadow=Array.from({length:9},()=>new T.Vector4(-99,-99,1,1));
  const lights=Array.from({length:6},()=>new T.Vector4(0,0,0,1));
  const energy=Array.from({length:6},()=>new T.Vector3(0,0,0));
  const joints=Array.from({length:16},()=>new T.Matrix4());
  const motions=[];
  const ambient=new T.Vector3(.071,.067,.089);
  const a=new T.Vector3(),v=new T.Vector3(),C=new T.Color(),Y=new T.Vector3(0,1,0);
  const transform=new T.Matrix4(),N=new T.Matrix3(),euler=new T.Euler(),quat=new T.Quaternion();
  let lampCount=0,shadeCount=0,joint=0,stage=0;
  const gear=(g,x,y,z,u,b,vv,c,k=0,power=0,rot=null)=>{
    if(rot?.isQuaternion)quat.copy(rot);
    else if(rot)quat.setFromEuler(euler.set(...rot));
    else quat.identity();
    transform.compose(a.set(x,y,z),quat,v.set(u,b,vv));
    N.getNormalMatrix(transform);C.set(c);
    const offset=pos.length/3,P=g.attributes.position,n=g.attributes.normal;
    for(let j=0;j<P.count;j++){
      a.fromBufferAttribute(P,j).applyMatrix4(transform);
      v.fromBufferAttribute(n,j).applyNormalMatrix(N);
      pos.push(a.x,a.y,a.z);
      norm.push(v.x*32767,v.y*32767,v.z*32767);
      ink.push(C.r,C.g,C.b);tag.push(k,power,joint);
    }
    // Long sight lines still need a lit, solid room behind the glass.
    // Preserve wall art, slabs and the silhouettes of the larger furniture.
    const dest=stage===0||(stage===1&&g===shared.box&&Math.max(u,b,vv)>.93)?broad:indices;
    if(g.index){for(let i of g.index.array)dest.push(offset+i)}
    else for(let j=0;j<P.count;j++)dest.push(offset+j);
  };
  const b=(...args)=>gear(shared.box,...args);
  const orb=(...args)=>gear(Math.max(args[3],args[4],args[5])<.16?shared.small:shared.ball,...args);
  const rounded=(...args)=>gear(shared.smoothBall,...args);
  const tube=(points,r,c)=>{
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const g=new T.TubeGeometry(path,14,r,7,false);
    gear(g,0,0,0,1,1,1,c,2);g.dispose();
  };
  const leaf=(...args)=>gear(shared.leaf,...args);
  const fish=(...args)=>gear(shared.fish,...args);
  const fin=(...args)=>gear(shared.fin,...args);
  const soft=(x,y,z,w,h,d,c,r=.076,rot=null)=>{
    const g=new RoundedBoxGeometry(w,h,d,1,r);
    gear(g,x,y,z,1,1,1,c,2,0,rot);g.dispose();
  };
  const rod=(p,q,r,c,k=8,power=0,r2=r,sides=r<.06?5:8)=>{
    const axis=v.fromArray(q).sub(a.fromArray(p)),length=axis.length();
    quat.setFromUnitVectors(Y,axis.normalize());
    a.lerp(v.fromArray(q),.5);
    gear(shared.cylinder(r2/r,sides),a.x,a.y,a.z,r,length,r,c,k,power,quat);
  };
  const disk=(x,y,z,r,h,c,k=0,power=0,rot=null,segments=16)=>
    gear(shared.cylinder(1,segments),x,y,z,r,h,r,c,k,power,rot);
  const ring=(x,y,z,r,size,c,power=0,rot=null)=>
    gear(shared.circle(size/r),x,y,z,r,r,r,c,8,power,rot);
  const bind=(fn,draw)=>{
    joint=motions.push(fn);
    if(joint>=joints.length)throw Error('Joint limit: '+name);
    draw();joint=0;
  };
  const lamp=(x,y,z,color,gain,radius)=>{
    if(lampCount>=lights.length)throw Error('Too many lights in '+name);
    lights[lampCount].set(x,y,z,1/(radius*radius));
    C.set(color);
    energy[lampCount++].set(C.r*gain,C.g*gain,C.b*gain);
  };
  const shade=(x,z,rx,rz)=>shadow[shadeCount++].set(x,z,1/rx,1/rz);
  const world=(x,z)=>[center[0]+x*Math.cos(yaw)+z*Math.sin(yaw),center[2]+z*Math.cos(yaw)-x*Math.sin(yaw)];
  const resident=(style,x,z,heading,chair,end,offset=0)=>{
    if(bank&&(Math.abs(x)>w*.5||z>0||z< -d||end&&(Math.abs(end[0])>w*.5||end[1]>0||end[1]<-d)))throw Error('Resident beyond glazing '+name);
    const [X,Z]=world(x,z);
    const station={style,x:X,y:center[1]+offset,z:Z,yaw:yaw+heading};
    if(chair!=null)station.chair=chair;
    if(end)station.end=world(...end);
    people.push(station);
  };
  const A={b,soft,orb,rounded,tube,leaf,fish,fin,rod,disk,ring,bind,lamp,shade,resident,ambient,w,h,d,bank,
    detail:fn=>details.push(fn)};
  const metal=0x232538,arch=0x343341;
  if(!outside){
    b(0,-.073,-d/2,w+.18,.146,d+.09,0x795044,1);
    b(0,h+.051,-d/2,w+.12,.102,d+.11,0x42343a,1);
    if(!gallery)b(0,h*.5,-d-.044,w+.13,h+.22,.102,0x4b3541,2);
    for(const s of [-1,1]){
      b(s*(w/2+.042),h*.5,-d/2,.092,h+.08,d,0x493842,2);
      b(s*(w/2-.079),h*.5,-.157,.246,h+.12,.37,arch,8);
    }
    if(!gallery){
      // Recessed apartment door on the left return, away from each desk.
      const x=-w/2,z=furnish===observatory?-2.07:furnish===studio?-4.39:-2.79;
      b(x+.027,1.107,z,.07,2.214,1.19,metal,8);
      b(x+.068,1.082,z,.037,2.164,1.062,0x75463d,1);
      b(x+.091,.039,z,.012,.029,1.036,0xffbd73,0,.56);
      b(x+.108,.973,z+.404,.038,.168,.083,metal,8);
      b(x+.153,.996,z+.334,.061,.038,.214,0xdda057,8);
    }
    for(const z of gallery?[0,-d]:[0]){
      if(gallery)b(0,h*.5,z,w+.047,.12,.129,metal,8);
      b(0,h+.011,z,w+.16,.187,.16,metal,8);
      b(0,.042,z,w+.18,.127,.159,metal,8);
      const count=(!gallery&&h>4)?4:Math.round(w/2.46);
      for(let j=1;j<count;j++)b((j/count-.5)*w,h*.5,z,.051,h,.078,arch,8);
    }
  }
  // The architectural shell stays present at every distance. Small fittings
  // have a separate draw range in the same buffer.
  stage=1;
  furnish(A);
  const shell=broad.length,coarse=broad.length+indices.length;
  stage=2;
  for(const fn of details)fn();
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Int16BufferAttribute(norm,3,true));
  g.setAttribute('ink',new T.Float32BufferAttribute(ink,3));
  g.setAttribute('tag',new T.Float32BufferAttribute(tag,3));
  g.setIndex(broad.concat(indices));
  g.computeBoundingSphere();g.boundingSphere.radius+=1;
  if(bank){
    g.computeBoundingBox();
    const {min,max}=g.boundingBox;
    if(min.y<-.18||max.y>h+.213||min.z< -d-.173||max.z>.217||Math.max(max.x,-min.x)>w*.5+.284)
       throw Error('Fittings beyond room '+name+' '+[w,h,d,...min.toArray(),...max.toArray()].map(u=>u.toFixed(3)).join(','))
  }
  const m=new T.ShaderMaterial({
    uniforms:{elapsed,joint:{value:joints},lamps:{value:lights},outputRGB:{value:energy},
      footprints:{value:shadow},ambient:{value:ambient},size:{value:new T.Vector3(w*.5,h,d)}},
    vertexShader:vertex,fragmentShader:common+fragment
  });
  const mesh=new T.Mesh(g,m);mesh.name=name;
  mesh.position.fromArray(center);mesh.rotation.y=yaw;
  mesh.userData.lod=[shell/3,coarse/3,g.index.count/3];
  group.add(mesh);
  return function update(t,camera){
    const eye=camera?.position;
    const dist=eye?eye.distanceTo(mesh.position):0;
    const front=eye?(eye.x-center[0])*Math.sin(yaw)+(eye.z-center[2])*Math.cos(yaw):1;
    const visibleBand=dist*Math.tan((camera?.fov||57)*Math.PI/360)/.543;
    mesh.visible=outside?visibleBand<97:(gallery||front>=-.14);
    if(!mesh.visible)return;
    g.setDrawRange(0,visibleBand>153?shell:visibleBand>67?coarse:g.index.count);
    if(visibleBand<=153)for(let j=0;j<motions.length;j++)motions[j](joints[j+1],t);
  };
}

export function skyHomes(scene,root,elapsed,common){
  const batch=new T.Group();batch.name='Lit windows · inner quay';
  // Interior props are inside the original envelope. Keep the animated batch
  // out of the roof map so the flight envelope remains exactly unchanged.
  batch.userData.animated=true;root.add(batch);
  const glass=[],normal=[],plots=[],people=[];
  scene.userData.skyhomes=people;
  const deckPeople=scene.userData.southWindows=[];
  const visits=new Set(),verandas=scene.userData.verandas=[];
  const elevations=[...windows,...boulevard];
  function cut(id,side,p,q,r,emit){
    const openings=elevations.filter(a=>a[0]===id&&a[1]===side&&a[2]>=p[1]&&a[3]<=r[1]).sort((a,b)=>a[2]-b[2]);
    if(!openings.length)return false;
    const dx=q[0]-p[0],dz=q[2]-p[2],len=Math.hypot(dx,dz);
    const point=(u,y)=>[p[0]+u/len*dx,y,p[2]+u/len*dz];
    const rect=(u,v,y,h)=>{if(h-y>.0001&&v-u>.0001)emit(point(u,y),point(v,y),point(v,h),point(u,h),u,v)};
    let sill=p[1];
    const N=[dz/len,0,-dx/len];
    for(const plan of openings){
      const [,,floor,ceiling,width,offset,depth,furnish,title,style]=plan;
      const a=(len-width)*.5-offset,b=a+width;
      if(a<0||b>len||floor<sill||ceiling>r[1])throw Error('Room beyond facade '+[id,side,title,a,b,len,floor,sill,ceiling,r[1]].join('/'));
      if(visits.has(plan))throw Error('Window cut twice '+[id,side,title].join('/'));
      visits.add(plan);
      rect(0,len,sill,floor);rect(0,a,floor,ceiling);rect(b,len,floor,ceiling);
      sill=ceiling;
      const A=point(a,floor),B=point(b,floor),C=point(b,ceiling),D=point(a,ceiling);
      for(const pt of [B,A,D,B,D,C]){glass.push(...pt);normal.push(...N)}
      if(furnish){
        const bay={
          name:'Sky homes · '+(title||({115:'Star loft',4:'Listening room',5:'Reef',105:'Greenhouse',191:'Reading gallery'})[id]),
          center:point((a+b)*.5,floor),yaw:Math.atan2(N[0],N[2]),width,height:ceiling-floor,depth,
          furnish,bank:!!title,style,wall:id,side
        };
        plots.push(bay);
        if(style)verandas.push(bay)
      }
    }
    rect(0,len,sill,r[1]);return true;
  }
  function finish(){
    const t=scene.userData.towers[14];
    plots.push({name:'Sky homes · Rooftop tea',center:[t.x+1.22,48.79,t.z+1.74],
      yaw:0,width:6.25,height:2.91,depth:4.19,furnish:tea});
    if(visits.size!==elevations.length)throw Error('Uncut window '+elevations.filter(q=>!visits.has(q)).map(q=>q[8]||q[0]).join(', '));
    for(const bay of scene.userData.cabins||[]){
      const {center:[x,y,z],width,height,yaw}=bay;
      const dx=Math.cos(yaw)*width*.5,dz=-Math.sin(yaw)*width*.5;
      const A=[x-dx,y,z-dz],B=[x+dx,y,z+dz],C=[x+dx,y+height,z+dz],D=[x-dx,y+height,z-dz];
      const N=[Math.sin(yaw),0,Math.cos(yaw)];
      for(const pt of [B,A,D,B,D,C]){glass.push(...pt);normal.push(...N)}
      plots.push(bay);verandas.push(bay)
    }
    const shared=kit(),ticks=plots.map(p=>room(p,shared,batch,p.bank?deckPeople:people,elapsed,common));
    ticks.push(balconies(scene,root,verandas,elapsed));
    shared.dispose();
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(glass,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
    const panes=new T.Mesh(g,clearGlass());panes.name='Inner quay · laminated glass';batch.add(panes);
    return (t,camera)=>{for(const update of ticks)update(t,camera)};
  }
  return {cut,finish};
}


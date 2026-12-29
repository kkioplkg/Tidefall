import * as T from 'three';
import {ink} from './lettering.js';
import {noise,grainTex,random} from './sky.js';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const X=V(1),Y=V(0,1),Z=V(0,0,1);
const tau=Math.PI*2,pi=Math.PI,cos=Math.cos,sin=Math.sin;
const add=(p,a,h)=>p.clone().addScaledVector(a,h);
const at=(p,x,y,z)=>p.clone().add(V(x,y,z));
const mix=(p,q,t)=>p.clone().lerp(q,t);
const bronze=0xb5713e,bronze2=0x754338,brass=0xe2ad61,bright=0xffd491;
const gun=0x363749,iron=0x191d2e,black=0x0d1221,chrome=0x8798b2,silver=0xb7ccdf;
const lapis=0x183f55,cobalt=0x18304a,sea=0x176773,blue=0x64c9fe,ice=0xa8fdff;
const gold=0xffae4e,iris=0xb789fc,coral=0xfd6956,mint=0x49ffda;

function fabricated(uniforms){
  return new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,
    vertexShader:`
      attribute vec4 finish;
      varying vec4 metal;
      varying vec3 p,n;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;n=mat3(modelMatrix)*normal;
        metal=finish;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:noise+`
      uniform float clock,west,east;
      varying vec3 p,n;
      varying vec4 metal;
      vec3 shine(vec3 L,vec3 N,vec3 V,vec3 hue,float power){
        float len=length(L);L/=max(len,.001);
        float k=max(0.,dot(N,L));
        float shine=pow(max(dot(N,normalize(V+L)),0.),power);
        return hue*(k*.22*metal.rgb+shine*(.33+metal.rgb))/(1.+.46*len*len);
      }
      void main(){
        vec3 N=normalize(n),V=cameraPosition-p;
        float d=length(V);V/=max(.0001,d);
        if(dot(N,V)<0.)N=-N;
        bool antique=p.x<0.;
        float signal=antique?west:east;
        vec3 R=reflect(-V,N);
        vec2 st=p.xy+p.z*vec2(.347,.563);
        float close=1.-smoothstep(4.,19.,d);
        float grain=noise(st*vec2(14.,187.))-.5;
        float tarnish=noise(st*4.23)*.53+.28*noise(st*38.)+.19*noise(st*118.);
        float f=pow(1.-max(.0,dot(N,V)),3.);
        vec3 paint=metal.rgb;
        if(antique&&paint.r>paint.b*1.9)
          paint=mix(paint,vec3(.013,.089,.07),.53*smoothstep(.57,.83,tarnish));
        float gloss=exp(-abs(R.y-.05)*9.)*mix(.13,.53,noise(st*3.5));
        vec3 env=mix(vec3(.019,.012,.025),vec3(.067,.091,.149),smoothstep(-.46,.75,R.y));
        env+=vec3(.31,.118,.043)*gloss;
        float sun=max(dot(N,vec3(-.59,.66,-.46)),0.);
        vec3 c=paint*(.11+.28*sun+.11*N.y)*(.82+.31*tarnish+.24*close*grain);
        c+=env*(.09+.58*f+.61*paint);
        c+=mix(paint,vec3(.73,.84,1.),.49)*pow(max(.0,dot(R,vec3(-.59,.66,-.46))),25.)*.49;
        if(antique){
          c+=shine(vec3(-90.+sign(p.x+90.)*3.28,2.75,-40.4)-p,N,V,vec3(6.6,3.2,.91),13.);
          c+=shine(vec3(-90.,4.36,-43.9)-p,N,V,vec3(1.9,5.4,7.2),22.);
          c+=vec3(.069,.03,.007)*exp(-abs(length(p.xy-vec2(-90.,3.51))-4.47)*6.);
        }else{
          vec3 L=vec3(96.+sign(p.x-96.)*3.14,10.84,p.z+mod(-p.z+2.,4.)-2.);
          c+=shine(L-p,N,V,vec3(.53,2.45,3.46),37.);
          c+=shine(vec3(96.,7.17,-35.45)-p,N,V,vec3(2.12,.78,2.38),33.);
        }
        float power=metal.a;
        if(power>0.)c=paint*power;
        if(power<-.5){
          float pulse=.59+.41*cos(2.41*clock+(.79*p.y+.43*p.z));
          c=mix(paint*(.23+1.13*pulse),vec3(.19,1.37,.86)*(1.42+.31*pulse),signal);
        }
        float haze=1.-exp(-max(.0,d-5.)*.00218);
        gl_FragColor=vec4(mix(c,vec3(.085,.057,.139),haze),1.);
      }
    `
  });
}

// One indexed mesh for each moving mechanism. Joints are in world metres
// until assembly, then moved into the coordinate frame of their bearing.
function parts(root,material,lod){
  let pos=[],norm=[],colors=[],idx=[];
  const cache=new Map();
  function face(a,b,c,d,col,power=0,normal=null){
    if(!cache.has(col))cache.set(col,new T.Color(col).toArray());
    const tint=cache.get(col);
    const base=pos.length/3;
    const n=normal||V().subVectors(b,a).cross(V().subVectors(c,a)).normalize();
    if(!normal&&n.lengthSq()<.5)n.subVectors(c,a).cross(V().subVectors(d,a)).normalize();
    for(const [j,p] of [a,b,c,d].entries()){
      pos.push(p.x,p.y,p.z);colors.push(...tint,power);
      const u=normal?normal[j]:n;
      norm.push(u.x,u.y,u.z);
    }
    idx.push(base,base+1,base+2,base,base+2,base+3);
  }
  const axis=v=>V().crossVectors(v,Math.abs(v.y)>.91?Z:Y).normalize();
  function tube(a,b,r,col,power=0,sides=8,r2=r,cap=true){
    const w=V().subVectors(b,a).normalize(),u=axis(w),v=V().crossVectors(u,w);
    const radial=t=>V().addScaledVector(u,cos(t)).addScaledVector(v,sin(t));
    let n=radial(0);
    for(let j=1;j<=sides;j++){
      const h=radial(tau*j/sides);
      const p=add(a,n,r),q=add(a,h,r),s=add(b,n,r2),t=add(b,h,r2);
      face(p,q,t,s,col,power,[n,h,h,n]);
      if(cap){
        const i=pos.length/3;
        pos.push(...p.toArray(),...q.toArray(),...a.toArray(),...s.toArray(),...t.toArray(),...b.toArray());
        for(let k=0;k<6;k++){norm.push(w.x,w.y,w.z);colors.push(...cache.get(col),power)}
        idx.push(i,i+1,i+2,i+3,i+4,i+5);
      }
      n=h;
    }
  }
  function join(low,high,col,power=0,cap=false){
    for(let j=0;j<4;j++){
      const k=(j+1)%4;
      face(low[j],low[k],high[k],high[j],col,power);
    }
    if(cap){face(...low,col,power);face(...high,col,power)}
  }
  function square(p,u,v,w,d){
    return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>add(p,u,i*w*.5).addScaledVector(v,j*d*.5));
  }
  function beam(a,b,w,d,col,power=0,right=null){
    const dir=V().subVectors(b,a).normalize();
    const up=right||axis(dir),v=V().crossVectors(up,dir).normalize();
    join(square(a,up,v,w,d),square(b,up,v,w,d),col,power,true);
  }
  function box(x,y,z,w,h,d,col,power=0){
    const p=V(x,y,z);
    beam(add(p,Y,-h*.5),add(p,Y,h*.5),w,d,col,power,X);
  }
  function knob(p,r,col,power=0,n=12){
    const point=(t,l)=>V(cos(t)*cos(l),sin(l),sin(t)*cos(l));
    for(let k=0;k<n;k++)for(let j=0;j<n/2;j++){
      const a=k*tau/n,b=(k+1)*tau/n,u=j*tau/n-pi/2,v=(j+1)*tau/n-pi/2;
      const normals=[point(a,u),point(b,u),point(b,v),point(a,v)];
      face(...normals.map(h=>add(p,h,r)),col,power,normals);
    }
  }
  // Rectangular cross section rings are also used for the bevels and teeth.
  function arc(p,u,v,r,w,d,col,power=0,A=0,B=tau,count=64){
    const n=V().crossVectors(u,v).normalize();
    const radial=a=>add(u.clone().multiplyScalar(cos(a)),v,sin(a));
    let prev;
    for(let j=0;j<=count;j++){
      const dir=radial(A+(B-A)*j/count);
      const current=square(add(p,dir,r),dir,n,w,d);
      if(prev)join(prev,current,col,power);
      if((j===0||j===count)&&B-A<tau-.001)face(...current,col,power);
      prev=current;
    }
  }
  function flush(name,pivot=V(),limit=0,moving=false){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
    geo.setAttribute('finish',new T.Float32BufferAttribute(colors,4));
    geo.setIndex(idx);geo.translate(-pivot.x,-pivot.y,-pivot.z);
    geo.computeBoundingSphere();
    const mesh=new T.Mesh(geo,material);
    mesh.position.copy(pivot);mesh.name=name;mesh.userData.animated=moving;
    root.add(mesh);
    if(limit)lod.push([mesh,geo.boundingSphere.center.clone().add(pivot),limit]);
    pos=[];norm=[];colors=[];idx=[];
    return mesh;
  }
  return {face,tube,square,join,box,beam,arc,knob,flush};
}

// Brass inlay on the wood planks. A circular ephemeris turns inside the
// stationary compass rose. The eastern deck carries a spectrometer scale.
function inlay(root,uniforms,western){
  const g=western?new T.PlaneGeometry(7.14,59.63):new T.PlaneGeometry(7.88,20.77);
  g.rotateX(-pi*.5);
  if(western)g.translate(-90,.031,-30);
  else g.translate(96,6.031,-28.48);
  const m=new T.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 p;
      void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}
    `,
    fragmentShader:noise+`
      varying vec3 p;
      uniform float clock,west,east;
      float line(float d,float w,float a){return (1.-smoothstep(max(0.,w-a),w+a,abs(d)))*min(1.,w*1.68/a);}
      float tick(float u,float n){return abs(fract(u*n+.5)-.5)/n;}
      void main(){
        float d=distance(cameraPosition,p);
        bool antique=p.x<0.;
        vec2 t=p.xz+(antique?vec2(90.,43.):vec2(-96.,30.));
        float x=abs(t.x);
        vec3 V=normalize(cameraPosition-p);
        float a=max(.0003,length(fwidth(t))*.41);
        float r=length(t),theta=atan(t.y,t.x+.00001);
        float angle=theta/6.2831853+.5;
        float grain=noise(p.xz*vec2(4.,175.));
        float dark=noise(p.xz*vec2(.49,8.));
        float sheen=pow(1.-clamp(V.y,0.,1.),3.);
        vec3 mint=vec3(.12,1.,.69),ice=vec3(.16,.66,.99),gold=vec3(1.,.53,.13);
        vec3 c=vec3(0.);
        if(antique){
          float plank=tick(p.z-.001,1./.342);
          float joint=tick(p.x+floor(-p.z/.342)*1.81,.286);
          float seam=line(min(plank,joint),.005,a);
          c=vec3(.048,.019,.014)*(.53+.67*grain+.5*dark);
          c+=vec3(.022,.025,.057)*sheen;
          c+=gold*.028*exp(-.78*abs(x-3.5));c*=1.-.71*seam;
          float screw=line(length(vec2(x-3.36,plank-.08)),.018,a);
          c+=vec3(.093,.084,.051)*screw;
          c+=gold*(line(x-3.23,.016,a)*.44+line(x-3.14,.007,a)*.27);
          c+=gold*line(x-3.01,.075,a)*line(tick(p.z,1./.342),.007,a)*.22;
          if(r<3.56){
            vec3 dial=mix(vec3(.003,.009,.022),vec3(.017,.051,.073),.56*dark+.44*grain);
            dial+=vec3(.015,.047,.066)*sheen;
            vec3 brass=gold*(.44+.17*dark);
            float rings=line(r-3.43,.022,a)+line(r-3.21,.009,a)+line(r-3.15,.012,a);
            rings+=line(r-2.44,.013,a)+line(r-1.91,.011,a)+line(r-.72,.016,a)+line(r-.59,.038,a);
            float index=line(tick(angle,120.)*r*6.283,.01,a)*line(r-3.315,.051,a);
            index+=line(tick(angle,24.)*r*6.283,.017,a)*line(r-3.28,.129,a);
            float pointer=line(tick(angle,8.)*r*6.283,.12*(1.-min(1.,r/2.83))+.005,a);
            pointer*=step(.75,r)*(1.-smoothstep(2.81,2.89,r));
            float scan=angle-.011*clock;
            float sector=fract(scan*2.);
            dial+=brass*(rings+index+.77*pointer);
            dial+=ice*.13*pow(sector,12.)*step(r,.72+2.39);
            dial+=ice*(.22*line(tick(scan,18.)*r*6.283,.009,a)*line(r-1.83,.23,a)
              +.43*line(r-2.66,.016,a)*step(.43,fract(scan*7.)));
            float ecliptic=length(t*vec2(.97,1.32)+vec2(.41,.27));
            dial+=brass*line(ecliptic-2.48,.011,a);
            float spark=length(t-vec2(cos(clock*.162)-.21,.82*sin(clock*.162)-.128)*2.05);
            dial+=vec3(.81,.94,1.)*(.94*line(spark,.044,a)+.22*exp(-16.*spark));
            dial+=mix(gold,mint,west)*(.74+.34*cos(clock*1.61))*line(r-.354,.023,a);
            c=mix(c,dial,1.-smoothstep(3.46,3.53,r));
          }
        }else{
          vec2 slab=vec2(tick(t.x,1./1.31),tick(t.y,1./.75));
          c=vec3(.014,.021,.044)*(.52+.38*grain+.25*dark)+sheen*vec3(.023,.049,.084);
          c*=1.-.59*line(min(slab.x,slab.y),.005,a);
          float b=.5+.5*cos(t.y*.75+clock*1.63);
          float edge=x-2.63-.39*cos(t.y*.41);
          c+=ice*line(edge,.012,a)*(.29+.37*b);
          c+=ice*.062*exp(-abs(edge)*4.);
          c+=vec3(.096,.119,.152)*line(x-3.53,.081,a)*line(tick(t.y,9.),.013,a);
          c+=ice*line(x-1.76,.083,a)*line(tick(t.y,.667),.009,a)*.53;
          c+=ice*line(x-.157,.011,a)*line(tick(t.y,.21),.334,a)*(.13+.38*b);
          c+=mix(ice,mint,east)*line(x-3.69,.054,a)*line(tick(t.y,.333),.16,a)*.57;
        }
        gl_FragColor=vec4(mix(c,vec3(.075,.049,.097),1.-exp(-d*.0022)),1.);
      }
    `
  });
  const mesh=new T.Mesh(g,m);mesh.name=western?'Brass ephemeris':'Glass scale';
  root.add(mesh);
}

// Print directly from the city's letter outlines. The two enamel badges
// use an armillary sphere and a split ray as their respective makers' marks.
function enamel(root){
  const canvas=document.createElement('canvas');
  canvas.width=2048;canvas.height=768;
  const g=canvas.getContext('2d');
  function line(points,color,w=3){
    g.beginPath();for(let [x,y] of points)g.lineTo(x,y);
    g.lineWidth=w;g.strokeStyle=color;g.stroke();
  }
  function circle(x,y,r,c,w=0,aspect=1,theta=0){
    g.beginPath();g.ellipse(x,y,r,r*aspect,theta,0,tau);
    if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}
    else{g.fillStyle=c;g.fill()}
  }
  const tiles=[
    ['ORRERY','TIDAL OBSERVATORY','parallel'],['LUNAR','REFRACTION GALLERY','arcade'],
    ['WEST   04','SIDEREAL TIME','mono'],['EAST   02','LUNAR SPECTRUM','mono'],
    ['ASTROLABE','TIDE  /  PHASE','narrow'],['SELENE','SPECTRAL OPTICS','parallel']
  ];
  tiles.forEach(([name,sub,font],j)=>{
    const east=j%2===1;
    const hue=east?'#89edff':'#ffc274',paper=east?'#d9fbff':'#fff2c9';
    const bg=east?'#061325':'#191520';
    g.save();g.translate(j%2*1024,Math.floor(j/2)*256);
    g.fillStyle=bg;g.fillRect(0,0,1024,256);
    for(let row of [18,238])line([[20,row],[1004,row]],hue,3);
    if(east){
      for(let k=0;k<5;k++){
        line([[34,160+k*10],[131,48+k*10],[223,115+k*10]],k===4?'#c989ff':hue,8);
      }
      circle(166,178,18,paper);
    }else{
      circle(134,127,81,hue,4);circle(134,127,81,paper,3,.34,-.61);
      circle(134,127,81,hue,3,.34,.94);circle(134,127,21,paper);
      circle(205,89,9,hue);circle(95,56,8,hue);
    }
    ink(g,font,name,611,101,88,paper,632,8);
    ink(g,'mono',sub,611,189,33,hue,631,12);
    g.restore();
  });
  const pos=[],uv=[],indices=[];
  function print(i,p,u,v,w,h){
    const k=pos.length/3;
    for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      pos.push(...add(p,u,w*a*.5).addScaledVector(v,h*b*.5).toArray());
      uv.push(((i%2)*1024+(a>0?1022:2))/2048,1-(Math.floor(i/2)*256+(b>0?2:254))/768);
    }
    indices.push(k,k+1,k+2,k,k+2,k+3);
  }
  function finish(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const mesh=new T.Mesh(g,new T.MeshBasicMaterial({map}));
    mesh.name='Enamel plates';root.add(mesh);
  }
  return {print,finish};
}

function telescope(f,p,west){
  const {tube,arc,knob}=f;
  const tint=west?bronze:chrome,trim=west?brass:ice;
  const pos=h=>add(p,Y,h);
  for(let [y,d,a,b,c,s] of [[0,.13,.432,.404,iron],[.13,.13,.391,.308,tint],
    [.26,.72,.23,.113,cobalt],[.43,.047,.223,.229,trim,.77],[.97,.21,.151,.191,tint],
    [1.18,.073,.189,.184,black],[1.25,.044,.191,.19,trim,-1]]){
    tube(pos(y),pos(y+d),a,c,s,18,b);
  }
  const p0=pos(1.5);
  const dir=west?V(-.38,.23,-1).normalize():V(-.53,.197,-1).normalize();
  const axis=V().crossVectors(dir,Y).normalize(),up=V().crossVectors(axis,dir);
  const center=t=>add(p0,dir,t);
  for(let s of [-1,1]){
    const q=add(p0,axis,s*.237);
    tube(pos(1.12),q,.073,tint,0,10);
    tube(q,add(q,axis,s*.122),.132,tint,0,16);
    tube(add(q,axis,s*.13),add(q,axis,s*.141),.061,trim,.76,12);
  }
  for(let [a,b,r,R,c,w] of [[-.71,-.544,.087,.106,black],[-.544,-.423,.107,.176,tint],
    [-.423,.163,.177,.22,lapis],[.163,.664,.221,.274,gun],[.664,.779,.292,.29,tint],[.779,.84,.292,.274,iron]]){
    tube(center(a),center(b),r,c,w,18,R);
    arc(center(a),axis,up,r+.009,.022,.038,tint,0,0,tau,18);
  }
  tube(center(.832),center(.846),.227,sea,.71,20);
  arc(center(.842),axis,up,.207,.021,.029,ice,1.61,0,tau,20);
  arc(center(.6),axis,up,.282,.023,.025,trim,.89,0,tau,20);
  knob(center(-.719),.063,ice,.62,8);
  for(let j=0;j<9;j++){
    const k=j*tau/9;
    const radial=axis.clone().multiplyScalar(cos(k)).addScaledVector(up,sin(k));
    tube(add(center(.22),radial,.233),add(center(.52),radial,.27),.012,tint,0,5,.009,false);
  }
}

function orrery(ctx){
  const {f,block,print,updates,root,uniforms}=ctx;
  const {face,box,beam,tube,arc,knob,flush}=f;
  const P=V(-90,3.625,-43),pt=(a,r,z=0)=>at(P,r*cos(a),r*sin(a),z);
  const begin=-.623,end=pi-begin;
  const arc1=(r,w,d,z,c,p=0)=>arc(add(P,Z,z),X,Y,r,w,d,c,p,begin,end,84);
  inlay(root,uniforms,true);
  arc1(4.663,.368,.46,0,bronze2);
  arc1(4.48,.078,.578,0,brass);arc1(4.836,.077,.546,0,brass);
  arc1(4.557,.047,.035,.257,bright,1.86);arc1(4.741,.012,.027,.255,gold,1.18);
  arc1(4.478,.031,.058,-.295,bright,1.21);
  arc1(4.294,.075,.106,-.224,bronze);
  for(let i=0;i<27;i++){
    const a=begin+(end-begin)*(i+.5)/27;
    beam(pt(a,4.268,-.218),pt(a,4.52,-.218),.055,.106,bronze,0,Z);
    if(i%3===1){
      const outer=sin(a)>.92?4.92:5.03;
      beam(pt(a,4.829),pt(a,outer),.181,.113,brass,0,Z);
      knob(pt(a,outer+.02),.068,bright,.84,6);
    }
  }
  for(let s of [-1,1]){
    const x=P.x+3.528*s;
    block(x-.357,x+.357,-44.64,-41.5);
    for(let [y,w,h,d,c] of [[.255,1.02,.451,3.37,iron],[.523,.958,.083,3.2,brass],
      [1.522,.879,1.934,3.02,gun],[2.49,.976,.115,3.13,bronze],[2.633,.92,.17,3.09,iron]]){
      box(x,y,-43,w,h,d,c);
    }
    for(let i=0;i<11;i++){
      const z=-44.36+i*.274;
      box(x-s*.456,1.522,z,.053,1.422,.081,bronze);
      if(i%3===0)box(x-s*.49,1.535,z,.014,.918,.029,gold,.63);
    }
    for(let k of [-1,1]){
      const dir=V(1,0,0).multiplyScalar(s),a=at(P,s*3.48,-2.93,.91*k),b=pt(s>0?.02:pi-.02,4.55,.17*k);
      beam(a,b,.247,.237,bronze,0,dir);
      beam(at(a,0,0,.193*k),at(b,0,0,.167*k),.047,.077,brass);
      box(x+s*.21,.91,-43+k*1.52,.13,.714,.08,bronze);
    }
    tube(at(P,3.7*s,0,0),at(P,4.933*s,0,0),.17,bronze,0,14,.217);
    tube(at(P,3.68*s,0,0),at(P,3.91*s,0,0),.243,lapis,0,16,.211);
    tube(at(P,3.66*s,0,0),at(P,3.71*s,0,0),.163,brass,0,14);
    tube(at(P,3.63*s,0,0),at(P,3.665*s,0,0),.095,bright,.82,12);
    tube(at(P,4.932*s,0,0),at(P,5.12*s,0,0),.278,gun,0,20);
    tube(at(P,5.12*s,0,0),at(P,5.17*s,0,0),.219,brass,0,18);
    tube(at(P,5.17*s,0,0),at(P,5.18*s,0,0),.14,ice,-1,14);
    const center=V(x,1.768,-41.402);
    tube(add(center,Z,-.242),add(center,Z,.038),.622,iron,0,36,.61);
    arc(center,X,Y,.604,.037,.27,brass,0,0,tau,44);
    arc(add(center,Z,.047),X,Y,.552,.02,.047,gold,1.37,0,tau,44);
    for(let i=0;i<10;i++){
      const dir=V(cos(i*tau/10),sin(i*tau/10),0);
      const a=add(center,dir,.596);
      tube(add(a,Z,.114),add(a,Z,.161),.023,gun,0,6);
    }
    for(let j=0;j<3;j++){
      const p=at(center,(j-1)*.278,.721,0);
      box(p.x,p.y,p.z,.211,.054,.13,iron);
      box(p.x,p.y,p.z+.071,.167,.022,.034,j===1?ice:bright,j===1?-1:.83);
    }
    box(x,.859,-41.425,1.214,.347,.123,bronze);
    print(s<0?0:2,V(x,.859,-41.356),X,Y,1.171,.292);
    box(x,.602,-41.341,.731,.043,.054,bright,-1);
    const p=at(P,s*3.52,-3.3,3.33);
    for(let j of [-1,1]){
      const r=at(p,0,0,j*.67);
      tube(r,add(r,Y,1.13),.069,bronze,0,8,.052);
      knob(add(r,Y,1.16),.098,bright,1.16,8);
    }
    // Diagonal deck braces tie the projecting instrument to the driven piles.
    for(let j of [-1,1]){
      const edge=V(x+.41*s,-.45,-43+1.55*j);
      beam(edge,at(edge,.48*s,-3.75,0),.342,.36,gun);
      beam(at(edge,.48*s,-3.42,0),at(edge,-.72*s,.45,1.89*j),.176,.23,bronze);
      box(x+.69*s,-1.37,-43+1.55*j,.33,.094,.39,gold,1.23);
    }
  }
  const scope=V(-86.74,.031,-37.28);
  telescope(f,scope,true);block(scope.x-.357,scope.x+.357,scope.z-.66,scope.z+.77);
  // Mooring lanterns and the service tubes along the old piles.
  for(let s of [-1,1]){
    const x=-90+3.89*s;
    for(let j=0;j<10;j++){
      const z=-1-6*j;
      box(x,.22,z,.212,.41,.221,bronze2);
      box(x,.418,z,.196,.046,.195,brass);
      box(x,.927,z,.173,.22,.152,lapis);
      box(x,1.093,z,.188,.06,.18,brass);
      if(j%2===0)box(x,1.14,z,.128,.061,.128,bright,1.86);
      if(j===9)continue;
      beam(V(x,-.49,z),V(x,-2.81,z-6),.126,.128,bronze);
      beam(V(x,-2.81,z),V(x,-.49,z-6),.112,.116,gun);
    }
  }
  flush('Orrery · fluted brass cradle');
  // Reading scale and raised rack on the stationary arch.
  for(let j=0;j<=176;j++){
    const a=begin+(end-begin)*j/176;
    const major=j%8===0;
    beam(pt(a,4.604,.251),pt(a,major?4.789:4.686,.251),.046,major?.035:.016,
      major?bright:brass,major?1.52:.31,Z);
    if(j%2===0){
      beam(pt(a,4.853,-.054),pt(a,4.923,-.054),.136,.089,bronze,0,Z);
      beam(pt(a,4.605,-.244),pt(a,4.714,-.244),.058,.025,brass,0,Z);
    }
  }
  flush('Orrery · degree scale',P,74);
  // A concentric yoke with a horizontal journal. Swinging around the X axis
  // leaves a permanent gap beneath it even at either end of its travel.
  const yoke=(r,w,d,z,c,p=0)=>arc(add(P,Z,z),X,Y,r,w,d,c,p,-.49,pi+.49,80);
  yoke(4.062,.219,.156,0,lapis);yoke(3.945,.043,.192,0,brass);
  yoke(4.185,.061,.196,0,bronze);yoke(4.09,.039,.036,.094,ice,1.42);
  yoke(4.09,.039,.036,-.094,blue,1.46);
  for(let j=0;j<38;j++){
    const a=-.43+(pi+.86)*j/37;
    const b=pt(a,4.018,.106);
    if(j%4===0)knob(b,.041,bright,1.67,6);
    else beam(pt(a,3.96,.1),pt(a,4.046,.1),.038,.022,brass,.63,Z);
  }
  const swing=flush('Orrery · tilting ecliptic',P,0,true);
  updates.push(t=>swing.rotation.x=.239+.088*sin(t*.29));
  // Inboard escapements turn in opposite directions in their glass cases.
  for(let s of [-1,1]){
    const center=V(P.x+3.528*s,1.768,-41.292);
    for(let [r,w,d,c] of [[.438,.053,.094,brass],[.36,.042,.095,bronze],[.132,.084,.139,brass]]){
      arc(center,X,Y,r,w,d,c,0,0,tau,36);
    }
    for(let j=0;j<30;j++){
      const dir=V(cos(j*tau/30),sin(j*tau/30),0);
      beam(add(center,dir,.452),add(center,dir,.51),.071,.054,bronze,0,Z);
      if(j%5===0){
        beam(add(center,dir,.13),add(center,dir,.432),.062,.049,brass,0,Z);
        knob(at(add(center,dir,.399),0,0,.049),.023,bright,.87,6);
      }
    }
    tube(add(center,Z,-.18),add(center,Z,.119),.09,gun,0,12);
    tube(add(center,Z,.119),add(center,Z,.147),.069,ice,-1,12);
    const dial=flush('Orrery · escapement',center,84,true);
    updates.push(t=>dial.rotation.z=s*(.187*t+.017*sin(8*t)));
  }
  // Post-mounted travelling planets on the tilted ecliptic. Their paths are
  // bounded arcs, keeping the aperture's lower arc open for pedestrians.
  for(let i=0;i<3;i++){
    const R=[.236,.182,.096][i];
    const center=at(P,0,3.934,.148);
    knob(center,R,i===0?gold:i===1?blue:brass,i===0?1.46:.39,14);
    beam(add(center,Y,.086),at(center,0,.324,-.158),.033,.036,bronze);
    const axis=V(.271,.43,.861).normalize();
    arc(center,X,axis,R*1.58,.036,.028,i===1?ice:brass,i===1?1.42:0,0,tau,24);
    if(i===0){
      arc(center,X,Y,R*1.15,.018,.025,bright,1.28,0,tau,26);
      for(let j=0;j<14;j++){
        const v=V(cos(j*tau/14),sin(j*tau/14),0);
        beam(add(center,v,.248),add(center,v,.334),.014,.024,bright,.86);
      }
    }
    const moon=flush('Orbiting planets',P,134,true);
    updates.push(t=>{
      moon.rotation.set(swing.rotation.x,0,(i-1)*1.046+.28*sin(t*.46+i*2.12));
    });
  }
  const rng=random(9408),origin=V(-90,.044,-43);
  for(let j=0;j<12;j++){
    let last;
    for(let n=0;n<5;n++){
      const a=(j+.08+n*.19)*tau/12;
      const r=.96+rng()*2.06;
      const q=at(origin,cos(a)*r,0,sin(a)*r);
      const w=.018+rng()*.038;
      face(...f.square(q,X,Z,w,w),ice,n===0?2.3:1.06);
      if(last)beam(q,last,.004,.008,ice,.33,Y);
      last=q;
    }
  }
  const map=flush('Constellation plate',origin,68,true);
  updates.push(t=>map.rotation.y=-.043*t);
}

// The refraction gallery uses free-standing pairs of blades. Each has a
// curved lower chord that splits into two tapered sails at its shoulder.
function terrace(ctx){
  const {f,block,print,root,uniforms}=ctx;
  const {face,box,beam,tube,arc,knob,flush}=f;
  const shell=[],uv=[],idx=[];
  function glass(a,b,c,d,s,t,u,v){
    const i=shell.length/3;
    for(let p of [a,b,c,d])shell.push(...p.toArray());
    uv.push(s,t,u,t,u,v,s,v);
    idx.push(i,i+1,i+2,i,i+2,i+3);
  }
  inlay(root,uniforms,false);
  const deck=z=>Math.min(-z/3,6);
  const metal=(p,q,w,d,col,gain=0)=>beam(p,q,w,d,col,gain,Z);
  function blade(side,j){
    const z=-2.88-j*3.69;
    const level=deck(z);
    const height=3.47+2.94*sin(j*.349)+1.27*cos(j*.965+side*.93)+.31*j;
    const point=(r,y,depth)=>V(96+side*r,level+y,z+depth);
    const reach=1.13+.82*sin(j*.61+side*.63);
    const length=.68+1.59*(.5+.5*cos(j*.97+side*.55));
    const h=Math.max(3.8,height);
    const pts=[
      point(5.06,-.42,0),point(5.33,1.1,-.11),point(5.71+reach*.46,h*.473,-.47),
      point(5.31+reach*.69,h*.74,-.73),point(3.49+reach*.78,h*.911,-1.13),
      point(length,h,-1.74)
    ];
    if(j===0||j===1){
      pts[4]=point(5.2,h*.91,-1.63);
      pts[5]=point(4.54,h+1.26,-2.92);
    }
    const curve=new T.CatmullRomCurve3(pts);
    const at=(u,v,s=0)=>{
      const p=curve.getPoint(u);
      const dr=curve.getTangent(u);
      const n=V(side*dr.y,-side*dr.x,0).normalize();
      p.addScaledVector(n,s+v*(.184+.611*sin(u*pi))*(.72+u));
      p.z+=v*(.48+1.06*sin(u*pi)+.72*u);
      return p;
    };
    const tone=j%3===1?iris:blue;
    const clips=16;
    let last;
    for(let k=0;k<=clips;k++){
      const u=k/clips,p=at(u,0);
      const h=.42-.27*u+.16*sin(pi*u);
      const c=[at(u,0,h*.5),at(u,.174,h*.17),at(u,.15,-h*.43),at(u,-.082,-h*.46)];
      if(last)f.join(last,c,j%2?chrome:0x8a98ad);
      if(k===0||k===clips)face(...c,chrome);
      last=c;
      if(k===clips)break;
      const v=(k+1)/clips;
      const b=at(v,0);
      const A=at(u,0,-h*.58),B=at(v,0,-h*.58);
      metal(A,B,.089,.064,cobalt);
      metal(at(u,-.037,-h*.692),at(v,-.037,-h*.692),.046,.031,tone,.87);
      if(k%4===0)metal(at(u,.14,h*.08),at(v,.14,h*.08),.054,.046,ice,.74);
      if(k>=2){
        const aux=u=>-.82*sin((u-.125)*pi/.875);
        const U=aux(u),W=aux(v);
        const a=at(u,U),d=at(v,W);
        metal(a,d,.082,.11,lapis);
        metal(at(u,U,-.055),at(v,W,-.055),.046,.033,ice,.78);
        if(k%3===0&&k<15)beam(p,a,.035,.06,chrome);
        glass(p,b,d,a,u,0,v,1);
      }
    }
    const root=pts[0];
    box(root.x,level+.252,z,.407,1.34,.72,cobalt);
    box(root.x+side*.077,level+.89,z,.59,.13,.83,silver);
    box(root.x+side*.077,level+.73,z,.616,.085,.86,tone,1.04);
    box(root.x+side*.24,level+.11,z,.076,.82,.21,chrome);
    // Cantilevered side of the staircase and underdeck outriggers.
    const lower=point(5.09,-level-3.78,.48);
    beam(point(5.17,.11,.1),lower,.21,.37,gun);
    const lengthY=Math.min(4.4,level+2.78);
    beam(point(5.37,.68,-.28),point(5.32,-lengthY,.56),.074,.107,silver);
    if(j>0)beam(point(5.38,1.04,0),point(5.08,-lengthY,3.48),.148,.197,chrome);
    if(j>4)beam(point(5.13,-.44,-.17),point(3.09,-2.59,-.18),.32,.37,iron);
    knob(point(5.469,.386,.46),.091,ice,j===9?-1:1.03,8);
    return at;
  }
  for(let side of [-1,1]){
    let previous=null;
    for(let j=0;j<10;j++){
      const current=blade(side,j);
      if(previous){
        for(let u of [.255,.637]){
          const a=previous(u,0),b=current(u,0);
          tube(a,b,.043,chrome,0,6,.043,false);
          if(j>2&&u>.5){
            const c=previous(.57,.13),d=current(.712,.13);
            tube(c,d,.021,gun,0,6,.021,false);
          }
        }
        // The stained sections gather into a long, gradually changing cusp.
        if(j>2){
          for(let k=7;k<16;k++){
            const u=k/16,v=(k+1)/16;
            const a=previous(u,.12),b=previous(v,.12);
            const c=current(v,.131),d=current(u,.131);
            glass(a,b,c,d,u,0,v,1);
          }
          tube(previous(1,0),current(1,0),.063,chrome,0,8,.052,false);
          if(j%2===1){
            const P=previous(1,0),Q=current(1,0);
            beam(at(P,0,-.08,0),at(Q,0,-.08,0),.037,.037,ice,1.22);
          }
        }
      }
      previous=current;
    }
    for(let i=0;i<6;i++){
      const z=-18.34-i*3.38,x=96+side*5.011;
      const a=V(x,5.09,z);
      if(i<5)beam(a,at(a,0,-2.51,-3.38),.21,.21,gun);
      box(x,5.21,z,.37,.25,3.46,chrome);
      box(x+.136*side,5.27,z,.152,.056,2.88,ice,.67);
    }
    for(let j=0;j<12;j++){
      const z=-.76-1.48*j,h=deck(z),x=96+side*5.037;
      box(x,h*.5-.27,z,.139,h+.52,1.41,j%3?gun:lapis);
      box(x+.091*side,h-.27,z,.057,.068,1.33,blue,.68);
      box(x+.091*side,-.39,z,.066,.089,1.35,chrome);
      if(j%2)box(x+.08*side,h*.5-.25,z,.044,.49*h,.092,ice,.42);
    }
    // The outer tips fold forward at the open end to frame the sky.
    const k=side===1?1:0;
    const arcPoint=t=>V(96+side*(4.65+.86*sin(t*pi)-2.19*t*t),6+5.7*t+1.7*sin(t*pi*.83),-37.3-.9*t);
    for(let j=0;j<18;j++){
      const p=arcPoint(j/18),q=arcPoint((j+1)/18);
      const w=.36-.24*j/18;
      metal(p,q,w,w*.6,chrome);
      metal(at(p,-side*.14,.01,.08),at(q,-side*.14,.01,.08),.049,.045,k?iris:ice,.84);
      if(j===17)knob(q,.091,ice,-1,8);
    }
    box(96+side*4.641,6.551,-37.31,.523,.96,.633,iron);
    box(96+side*4.641,7.073,-37.31,.556,.113,.657,silver);
    box(96+side*4.641,7.024,-37.31,.561,.047,.664,ice,-1);
  }
  // One set of optical instruments on each side. The western one points
  // along the line to the golden observatory; the eastern one reads spectra.
  const instrument=V(92.51,6.031,-37.47);
  telescope(f,instrument,false);
  block(91.96,93.02,-38.2,-36.66);
  for(let s of [-1,1]){
    const x=96+s*4.35,z=-18.72;
    box(x,6.71,z,.61,1.35,.66,gun);
    box(x,7.37,z,.82,.114,.76,silver);
    box(x,7.51,z,1.26,.38,.24,lapis);
    print(s>0?3:1,V(x,7.51,z+.127),X,Y,1.21,.305);
    box(x,7.151,z+.386,.43,.043,.061,ice,-1);
    block(x-.29,x+.29,z-.34,z+.34);
  }
  const sensor=V(99.52,7.48,-36.917);
  const q=V(-.42,0,.91).normalize();
  const right=V(q.z,0,-q.x);
  tube(add(sensor,Y,-1.44),sensor,.19,cobalt,0,12,.133);
  for(let j=0;j<2;j++){
    arc(sensor,right,Y,.485-.108*j,.062,.125,j?blue:chrome,j?.77:0,0,tau,42);
  }
  tube(add(sensor,q,-.16),add(sensor,q,.021),.371,black,0,36);
  for(let j=0;j<16;j++){
    const mid=add(sensor,q,.045).addScaledVector(right,(j-7.5)*.036);
    const d=.059+.147*(.5+.5*sin(j*1.693))+.024*cos(j*.47);
    beam(add(mid,Y,-d),add(mid,Y,d),.026,.021,j<5?iris:j<10?blue:ice,.94,q);
  }
  knob(add(sensor,Y,.496),.084,ice,-1,10);
  block(99.09,99.97,-37.31,-36.53);
  flush('Lunar terrace · titanium pinions');

  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(shell,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();
  const glazing=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      varying vec3 p,n;
      varying vec2 st;
      void main(){
        p=position;n=normal;st=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:`
      varying vec3 p,n;
      varying vec2 st;
      uniform float clock,east;
      void main(){
        vec3 N=normalize(n),V=normalize(cameraPosition-p);
        float f=pow(1.-min(1.,abs(dot(N,V))),2.);
        float phase=st.x*5.8+.33*p.z+.24*clock;
        float waves=.5+.5*sin(phase+.57*sin(st.y*6.28+clock*.21));
        float w=st.y+.083*sin(st.x*9.+clock*.141);
        float glints=pow(max(0.,cos(w*56.55+phase)),26.);
        vec3 blue=vec3(.023,.237,.43),mauve=vec3(.251,.103,.417);
        vec3 c=mix(blue,mauve,waves)+vec3(.19,.51,.63)*f;
        c+=vec3(.036,.093,.127)*glints;
        float scan=pow(.5+.5*cos(phase*1.4),18.);
        c+=mix(vec3(.18,.42,.78),vec3(.04,.97,.62),east)*scan*.31;
        float seam=1.-smoothstep(.0,.023,min(st.y,1.-st.y));
        gl_FragColor=vec4(c,.16+.24*f+.12*glints+.17*seam+.16*scan);
      }
    `
  });
  const panes=new T.Mesh(geo,glazing);
  panes.name='Lunar · coated prism shells';root.add(panes);
}

export function observatories(scene,block){
  const root=new T.Group();root.name='Tidal instruments';scene.add(root);
  const uniforms={randMap:{value:grainTex()},clock:{value:0},west:{value:0},east:{value:0}};
  const updates=[],lod=[],material=fabricated(uniforms);
  const f=parts(root,material,lod);
  const {print,finish}=enamel(root);
  const ctx={root,uniforms,updates,f,block,print};
  orrery(ctx);
  terrace(ctx);
  finish();
  return (time,camera)=>{
    uniforms.clock.value=time;
    const signals=scene.userData.signals;
    uniforms.west.value=signals?.includes('W')?1:0;
    uniforms.east.value=signals?.includes('E')?1:0;
    for(let update of updates)update(time);
    if(camera){
      const scale=camera.userData?.lodScale||1;
      for(let [o,p,r] of lod)o.visible=camera.position.distanceToSquared(p)*scale*scale<r*r
    }
  };
}

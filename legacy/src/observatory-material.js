import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// All stationary surfaces in a hall share one indexed buffer. The two pairs
// of sliding doors and the moving car are animated without per-frame rebuilds.
export const STEEL=0,WOOD=1,STONE=2,BRASS=3,LINEN=4,MARBLE=5,CEILING=6,
  GRILLE=7,PRINT=8,LCD=9,TENS=10,ONES=11,FLUID=12,FOIL=13,MOSAIC=14;
export const navy=0x111c30,black=0x111421,ink=0x202438,carbon=0x292735,
  indigo=0x32435b,steel=0x758da0,alloy=0xb9c9db,brass=0xc59052,bronze=0x916644,
  honey=0xffb056,pearl=0xffe0ae,ice=0x8eecfe,azure=0x59a7ef,jade=0x4bcbab,
  pearlBlue=0xc7e7ff,wood=0x844434,ruby=0xcc535c,orchid=0xe48b94,slate=0x394358;
export const sides=[-1,1],TAU=Math.PI*2,point=([x,z],h)=>[x,h,z];
export const off=([x,y,z],a,b,c)=>[x+a,y+b,z+c];
const vertex=/*glsl*/`
  uniform vec2 doors;
  uniform vec4 flex;
  uniform float time;
  attribute vec3 ink;
  attribute vec3 tag;
  varying vec3 wp,loc,normalV,dye;
  varying vec2 st,meta;
  void main(){
    vec3 q=position;
    if(abs(tag.z)>.1){
      q.x+=abs(tag.z)>1.5?.5*tag.z*doors.y:tag.z*doors.x;
    }
    if(flex.x< -100.){
      vec2 r=q.xz-flex.xy;
      float fin=abs(dot(r,flex.zw)),s=dot(r,vec2(-flex.w,flex.z));
      float omega=time*.889-fin*.77+.41*s;
      float gain=smoothstep(.12,4.43,fin)*(1.-smoothstep(247.36,249.72,q.y));
      q.y+=.819*gain*sin(omega);
      q.xz-=.126*gain*(1.+cos(omega))*sign(dot(r,flex.zw))*flex.zw;
    }
    vec4 world=modelMatrix*vec4(q,1.);
    wp=world.xyz;loc=q;
    normalV=mat3(modelMatrix)*normal;
    dye=ink;st=uv;meta=tag.xy;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`;
const base=/*glsl*/`
  uniform float time,level,deck;
  uniform vec3 axis,direction;
  uniform vec4 lamps[8],shade[24];
  uniform int shadeCount;
  uniform vec3 watts[8];
  uniform sampler2D atlas;
  varying vec3 wp,loc,normalV,dye;
  varying vec2 st,meta;
  float hash(vec2 p){
    vec3 x=fract(p.xyx*vec3(.119,.103,.0961));
    x+=dot(x,x.yzx+17.71);
    return fract((x.x+x.y)*x.z);
  }
  float noise2(vec2 p){
    vec2 a=floor(p),w=fract(p);w=w*w*(3.-2.*w);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),w.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),w.x),w.y);
  }
  float stroke(float r,float w,float f){
    return 1.-smoothstep(max(.0,w-f),w+f,abs(r));
  }
  float repeatLine(float x,float s,float a){
    return stroke(fract(x+.5)-.5,s,a);
  }
  vec3 mist(vec3 c,float d){
    float t=max(.0,d-8.);
    return mix(c,vec3(.078,.047,.079),1.-exp(-t*(.00164+.00000163*t)));
  }
`;
const fragment=base+/*glsl*/`
  void main(){
    vec3 eye=cameraPosition-wp;
    float d=length(eye),k=meta.x,power=meta.y;
    vec3 V=eye/max(d,.001),N=normalize(normalV);
    if(dot(V,N)<.0)N=-N;
    vec3 R=reflect(-V,N);
    float near=1.-smoothstep(8.,64.,d);
    vec2 tile=abs(N.y)>.62?loc.xz:(abs(N.x)>.62?loc.zy:loc.xy);
    vec2 aa=max(.0001*vec2(1.),fwidth(tile)*.6);
    float f=max(aa.x,aa.y);
    float grain=(hash(floor(tile*143.))-.5)*(1.-smoothstep(.002,.018,f));
    float fres=pow(1.-clamp(dot(N,V),0.,1.),3.);
    vec2 corridor=vec2(dot(loc.xz-axis.xz,vec2(direction.z,-direction.x)),dot(loc.xz-axis.xz,direction.xz));
    vec3 base=dye;
    float chrome=.19,gloss=25.;
    if(k>7.5&&k<11.5){
      vec2 uv=st;
      if(k>9.5){
        float n=mod(floor((level+.07)/(k>10.5?1.:10.)),10.);
        uv.x+=n*.0625;
      }
      vec4 paint=texture2D(atlas,uv);
      base=mix(dye,paint.rgb,paint.a);
      chrome=.035;
      power*=.12+.88*paint.a;
      if(k>8.5){
        float scan=repeatLine(st.y*714.,.13,.039+fwidth(st.y)*467.);
        base*=1.-.13*scan*near;
        base+=vec3(.009,.019,.021);
      }
    }else if(k<.5){
      base*=.91+.126*grain+.088*noise2(tile*vec2(3.,239.));
      chrome=.42;gloss=47.;
    }else if(k<1.5){
      float grain1=noise2(tile*vec2(1.49,173.)+sin(tile.y*4.3+tile.x*.742)*2.64);
      float grain2=noise2(tile*vec2(.63,41.));
      base*=.51+.42*grain1+.31*grain2+.31*grain;
      chrome=.081;
    }else if(k<2.5){
      base*=.58+.34*noise2(tile*3.8)+.34*grain;
      chrome=.075;
    }else if(k<3.5){
      float tarnish=smoothstep(.42,.72,noise2(tile*12.)+.18*grain);
      base=mix(dye,dye*vec3(.73,.64,.57),tarnish)*(.96+.137*grain);
      chrome=.77;gloss=71.;
    }else if(k<4.5){
      // Resolve the warp and weft only when there are enough pixels,
      // then fade into the softer yarn grain on the far side of the room.
      float fibre=1.-smoothstep(.00037,.00174,f);
      float speck=mix(grain,.77*noise2(tile*689.)-.385,fibre);
      vec2 yarn=(tile-floor(tile*.125)*8.)*vec2(3284.,4531.);
      float rib=sin(yarn.x+.237*cos(yarn.y*.174))*sin(yarn.y);
      base*=.819+.295*speck+.148*noise2(tile*37.)+.114*rib*fibre;
      chrome=.019;gloss=18.;
    }else if(k<5.5){
      float vein=noise2(tile*vec2(.823,.452)+noise2(tile*2.36)*.147);
      float line=stroke(vein-.43,.008,.007+f);
      float veinNoise=noise2(tile*4.62);
      base=base*(.56+.48*vein+.297*grain+.16*veinNoise)+vec3(.041,.034,.039)*line;
      vec2 joint=tile*.667;
      float edge=max(repeatLine(joint.x,.002,aa.x),repeatLine(joint.y,.002,aa.y));
      base*=1.-edge*.49;
      chrome=.341;gloss=53.;
    }else if(k<6.5){
      vec2 size=vec2(1.274,2.48);
      vec2 q=tile/size;
      float seam=max(repeatLine(q.x,.006,aa.x),repeatLine(q.y,.004,aa.y));
      base*=.91+.21*grain-.49*seam;
      chrome=.07;
    }else if(k<7.5){
      float y=tile.y*15.4;
      float slat=repeatLine(y,.235,aa.y*15.);
      base*=.72-.55*slat+.046*grain;
      chrome=.189;
    }else if(k>11.5&&k<12.5){
      vec2 uv=tile*1.57;
      float a=sin(uv.x*7.5+sin(uv.y+time*1.3)*2.+time*.94);
      float b=cos(uv.y*6.74+sin(uv.x*1.42-time));
      N=normalize(N+.073*vec3(a,.0,b));
      base+=vec3(.027,.159,.204)*pow(max(.0,1.-abs(a+.589*b)),5.);
      vec2 basin=tile-vec2(-179.6,-538.19);
      float r=length(basin);
      float depth=1.-smoothstep(.28,2.34,r);
      float wave=cos(15.65*r+.26*a+.19*b-time*1.94);
      base*=.71+.29*depth;
      base+=vec3(.041,.186,.207)*pow(max(.0,wave),8.)*depth;
      base+=vec3(.131,.061,.023)*stroke(r-1.94+.072*wave,.014,f);
      chrome=.89;gloss=86.;
    }else if(k>12.5&&k<13.5){
      float r=.5+.5*cos(R.x*5.+R.z*3.+sin(wp.y*3.));
      base*=.54+.17*grain+.41*r;
      chrome=.73;gloss=28.;
      base+=vec3(.057,.189,.211)*fres;
    }else if(k>13.5&&k<14.5){
      float phase=length(tile-vec2(-179.6,-538.19));
      float ring=repeatLine(phase*.596,.006,f*.57);
      base*=.43+.38*noise2(tile*5.2)+.39*grain;
      base+=vec3(.23,.117,.046)*ring;chrome=.317;gloss=47.;
      base+=vec3(.004,.051,.063)*exp(-2.17*abs(phase-2.43));
      float angle=atan(tile.y+538.19,tile.x+179.6);
      float track=stroke(phase-3.032,.137,f)*repeatLine(angle*7.639,.034,.086);
      base+=vec3(.12,.072,.024)*track;
    }
    vec3 reflection=mix(vec3(.057,.025,.034),vec3(.028,.097,.164),smoothstep(-.71,.681,R.y));
    reflection+=vec3(.156,.087,.053)*exp(-abs(R.y-.082)*5.4);
    vec3 fill=mix(vec3(.081,.053,.096),vec3(.36,.427,.544),.5+.5*N.y);
    vec3 spec=reflection*(.136+.778*fres);
    vec3 at=loc;
    if(axis.y>.1){
      float z=mod(corridor.y+.5*axis.y,axis.y)-.5*axis.y;
      at=vec3(corridor.x,loc.y-deck,z);
    }
    for(int i=0;i<8;i++){
      vec3 p=lamps[i].xyz-at;
      float D=dot(p,p);
      vec3 l=p*inversesqrt(max(.0001,D));
      vec3 w=watts[i]/(1.+D*lamps[i].w);
      float lambert=max(.0,dot(l,N));
      fill+=w*(.042+.913*lambert);
      spec+=w*pow(max(.0,dot(R,l)),gloss)*(.24+.41*fres);
    }
    float occlusion=1.;
    if(loc.y<deck+.152&&N.y>.71){
      for(int j=0;j<24;j++){
        if(j>=shadeCount)break;
        vec2 delta=(loc.xz-shade[j].xy)*shade[j].zw;
        occlusion*=1.-.821*exp(-dot(delta,delta));
      }
      if(axis.y>.1)occlusion*=.46+.54*smoothstep(.0,.611,2.32-abs(corridor.x));
    }
    float ankle=1.-smoothstep(.0,.344,abs(loc.y-deck));
    occlusion*=1.-.471*ankle*(1.-abs(N.y));
    if(k>14.5){
      float stepD=length(wp.xz-cameraPosition.xz);
      power*=.22+2.59*(1.-smoothstep(.72,3.413,stepD));
    }
    vec3 c=(base*fill+spec*chrome)*occlusion+base*power;
    gl_FragColor=vec4(mist(c,d),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
const clear=base+/*glsl*/`
  void main(){
    vec3 ray=cameraPosition-wp;
    vec3 V=normalize(ray),N=normalize(normalV),R=reflect(-V,N);
    float fres=pow(1.-min(1.,abs(dot(V,N))),2.4);
    float strip=pow(max(.0,1.-abs(.47-R.y-.19*R.x)),29.);
    float light=pow(max(.0,cos(27.*R.x+14.*R.z)),11.);
    float sweep=smoothstep(.12,.84,R.y);
    vec3 c=dye*(.099+.164*sweep);
    c+=vec3(.181,.174,.145)*strip*(.66+.47*light);
    float edge=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
    float seam=1.-smoothstep(.0,.007,edge);
    float alpha=meta.y*(.073+.355*fres+.091*strip+.157*seam);
    gl_FragColor=vec4(c,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function workshop(root,clock,atlas){
  const cache=new Map(),geometry=(id,make)=>{
    if(!cache.has(id))cache.set(id,make());
    return cache.get(id);
  };
  const cube=geometry('box',()=>new T.BoxGeometry());
  const m=new T.Matrix4(),q=new T.Quaternion(),n=new T.Matrix3();
  const a=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),up=new T.Vector3(0,1,0);
  const rot=new T.Euler(),color=new T.Color();
  const ticks=[];
  function craft(name,y,cutoff=245,repeat=null){
    const group=new T.Group();group.name=name;
    group.userData.animated=true;root.add(group);
    const lamps=Array.from({length:8},()=>new T.Vector4(0,0,0,1));
    const watts=lamps.map(()=>new T.Vector3());
    const shades=Array.from({length:24},()=>new T.Vector4(-961,-923,1,1));
    const uniforms={time:clock,doors:{value:new T.Vector2()},level:{value:0},deck:{value:y},flex:{value:new T.Vector4()},
      atlas:{value:atlas},lamps:{value:lamps},watts:{value:watts},shade:{value:shades},shadeCount:{value:0},
      axis:{value:repeat?new T.Vector3(repeat.x,repeat.period,repeat.z):new T.Vector3()},
      direction:{value:repeat?new T.Vector3(repeat.nx,0,repeat.nz):new T.Vector3(0,0,1)}};
    let hinge=0,count=0,beds=0,lod=0;
    const batches=Array.from({length:2},()=>({
      pos:[],norm:[],uv:[],tint:[],tag:[],indices:[],near:[]
    }));
    const lamp=(x,h,z,c,power=1,radius=1.8)=>{
      if(count>=8)throw Error(name+' too many lamps');
      lamps[count].set(x,h,z,1/(radius*radius));
      color.set(c);watts[count++].set(color.r*power,color.g*power,color.b*power);
    };
    const shade=(x,z,u,r)=>{
      if(beds>=shades.length)throw Error(name+' too many contact shadows');
      shades[beds++].set(x,z,1/u,1/r);
      uniforms.shadeCount.value=beds;
    };
    function vertexData(b,power,code,U,V){
      b.pos.push(a.x,a.y,a.z);b.norm.push(v.x*32767,v.y*32767,v.z*32767);
      b.uv.push(U,V);b.tint.push(color.r,color.g,color.b);b.tag.push(code,power,hinge);
    }
    function shape(g,x,h,z,W,H,D,c,power=0,code=0,rotation=null){
      const b=batches[0];
      if(rotation?.isQuaternion)q.copy(rotation);
      else if(Array.isArray(rotation))q.setFromEuler(rot.set(...rotation));
      else if(rotation)q.setFromAxisAngle(up,rotation);
      else q.identity();
      m.compose(a.set(x,h,z),q,v.set(W,H,D));
      n.getNormalMatrix(m);
      const first=b.pos.length/3,verts=g.attributes.position,ns=g.attributes.normal;
      color.set(c);
      for(let i=0;i<verts.count;i++){
        a.fromBufferAttribute(verts,i).applyMatrix4(m);
        v.fromBufferAttribute(ns,i).applyNormalMatrix(n);
        vertexData(b,power,code,0,0);
      }
      const idx=lod?b.near:b.indices;
      if(g.index){for(let k of g.index.array)idx.push(first+k)}
      else for(let i=0;i<verts.count;i++)idx.push(first+i);
    }
    const box=(...args)=>shape(cube,...args);
    const round=(x,h,z,W,H,D,r,c,power=0,code=LINEN,rotation=null)=>{
      const g=geometry([W,H,D,r].join('|'),()=>new RoundedBoxGeometry(W,H,D,1,r));
      shape(g,x,h,z,1,1,1,c,power,code,rotation);
    };
    const orb=(x,h,z,W,H,D,c,power=0,code=0,rotation=null,k=10)=>{
      const g=geometry('orb'+k,()=>new T.SphereGeometry(1,k,Math.ceil(k*.618)));
      shape(g,x,h,z,W,H,D,c,power,code,rotation);
    };
    function post(p,P,r,c,power=0,code=0,r2=r,k=8){
      const len=v.fromArray(P).sub(a.fromArray(p)).length();
      if(len<.001)return;
      q.setFromUnitVectors(up,v.normalize());a.lerp(v.fromArray(P),.5);
      if(k===4&&r===r2){box(a.x,a.y,a.z,r*2,len,r*2,c,power,code,q);return}
      const g=geometry('post'+k+'-'+r2/r,()=>new T.CylinderGeometry(r2/r,1,1,k));
      shape(g,a.x,a.y,a.z,r,len,r,c,power,code,q);
    }
    const drum=(x,h,z,r,H,c,power=0,code=0,k=24,r2=r)=>
      post([x,h-H/2,z],[x,h+H/2,z],r,c,power,code,r2,k);
    const hoop=(x,h,z,r,t,c,power=0,code=0,rotation=[Math.PI/2,0,0],sides=36)=>{
      const g=geometry('hoop'+t/r+'-'+sides,()=>new T.TorusGeometry(1,t/r,5,sides));
      shape(g,x,h,z,r,r,r,c,power,code,rotation);
    };
    const wire=(pts,r,c,power=0,code=STEEL,k=16)=>{
      const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),k,r,6);
      shape(g,0,0,0,1,1,1,c,power,code);g.dispose();
    };
    function quad(p,P,Q,R,c,power=0,code=0,uv=null,glazed=false){
      const b=batches[glazed?1:0],first=b.pos.length/3,idx=lod?b.near:b.indices;
      const [U,V,W,H]=uv||[0,0,1,1];
      a.fromArray(p);v.fromArray(P).sub(a);w.fromArray(R).sub(a);v.cross(w).normalize();
      color.set(c);
      for(let [pos,u,s] of [[p,U,V],[P,W,V],[Q,W,H],[R,U,H]]){
        a.fromArray(pos);vertexData(b,power,code,u,s);
      }
      idx.push(first,first+1,first+2,first,first+2,first+3);
    }
    function skin(p,P,lo,hi,c,power=0,code=0,uv=null,glazed=false){
      quad(point(p,lo),point(P,lo),point(P,hi),point(p,hi),c,power,code,uv,glazed);
    }
    function glass(p,P,lo,hi,c=0x77bdee,density=1){
      skin(p,P,lo,hi,c,density,0,null,true);
    }
    function floor(loop,h,c,code=0,down=false){
      const b=batches[0],first=b.pos.length/3,idx=lod?b.near:b.indices;
      color.set(c);v.set(0,down?-1:1,0);
      for(let [x,z] of loop){a.set(x,h,z);vertexData(b,0,code,0,0)}
      const ts=T.ShapeUtils.triangulateShape(loop.map(([x,z])=>new T.Vector2(x,z)),[]);
      for(let [i,j,k] of ts)idx.push(i+first,j+first,k+first);
    }
    function span(p,P,h,H,D,c,power=0,code=0){
      const x=P[0]-p[0],z=P[1]-p[1];
      box((p[0]+P[0])/2,h,(p[1]+P[1])/2,Math.hypot(x,z),H,D,c,power,code,Math.atan2(-z,x));
    }
    const sign=(p,P,h,H,id,gain=1.3,code=LCD)=>{
      const rect=atlas.userData.tiles[id];
      if(!rect)throw Error('Unknown tile '+id);
      skin(p,P,h-H*.5,h+H*.5,black,gain,code,rect);
    };
    const push=(h,fn)=>{hinge=h;fn();hinge=0};
    const detail=fn=>{lod=1;fn();lod=0};
    function finish(vertexProgram=vertex){
      const layer=[];
      for(const [j,b] of batches.entries()){
        if(!b.pos.length)continue;
        const g=new T.BufferGeometry();
        for(let [id,attr,z] of [['position',b.pos,3],['uv',b.uv,2],['ink',b.tint,3],['tag',b.tag,3]])
          g.setAttribute(id,new T.Float32BufferAttribute(attr,z));
        g.setAttribute('normal',new T.Int16BufferAttribute(b.norm,3,true));
        g.setIndex(b.indices.concat(b.near));
        g.computeBoundingSphere();
        g.boundingSphere.radius+=1.4;
        const material=new T.ShaderMaterial({uniforms,vertexShader:vertexProgram,fragmentShader:j?clear:fragment,
          side:T.DoubleSide,forceSinglePass:true,transparent:!!j,depthWrite:!j});
        const m=new T.Mesh(g,material);
        m.name=name+(j?' · glass':' · solid');group.add(m);
        layer.push([g,b.indices.length]);
        if(j)m.renderOrder=3;
      }
      batches.length=0;
      const focus=layer[0][0].boundingSphere;
      const eye=new T.Vector3();
      ticks.push(p=>{
        eye.copy(focus.center).applyQuaternion(group.quaternion).add(group.position);
        const d=eye.distanceTo(p)-focus.radius;
        group.visible=d<cutoff;
        if(group.visible)for(const [g,n] of layer)g.setDrawRange(0,d>54?n:g.index.count);
      });
    }
    return {box,shape,orb,post,drum,hoop,wire,round,quad,skin,glass,floor,span,sign,
      lamp,shade,push,detail,finish,uniforms,group};
  }
  function finish(){
    for(const g of cache.values())g.dispose();
    cache.clear();
    return eye=>{for(const tick of ticks)tick(eye)};
  }
  return {craft,finish};
}

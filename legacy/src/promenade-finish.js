import * as T from 'three';
import {random} from './sky.js';

const {sin,cos,PI}=Math;
const tau=2*PI,wire=0x2a2330,gilt=0xc58d56,light=0xffbe69;
export function promenadeFinish(work,scene){
  const {item,rod,beam,cable,root}=work;
  const positions=[],colours=[],indices=[],rng=random(511);
  const shadows=[],lights=[],vapour=[];
  function quad(A,B,C,D,tone,v=1){
    const p=positions.length/3,c=new T.Color(tone);
    for(const [i,a] of [A,B,C,D].entries()){
      const k=(i>1?1:.88)*v;
      positions.push(...a);colours.push(c.r*k,c.g*k,c.b*k);
    }
    indices.push(p,p+1,p+2,p,p+2,p+3);
  }
  function shade(x,z,s,t=s,p=.77){
    shadows.push([x,.009,z,s,t,p]);
  }
  function spill(x,z,size,color,power){
    const tex=scene.userData.spill;
    const ctx=tex?.image?.getContext?.('2d');
    if(!ctx)return;
    ctx.save();
    const u=(x+192)*4,v=(z+36)*4,r=size*4;
    const gradient=ctx.createRadialGradient(u,v,0,u,v,r);
    gradient.addColorStop(0,color);gradient.addColorStop(.42,color+'6a');gradient.addColorStop(1,color+'00');
    ctx.globalCompositeOperation='lighter';ctx.fillStyle=gradient;ctx.globalAlpha=power;
    ctx.fillRect(u-r,v-r,r*2,r*2);ctx.restore();
    tex.needsUpdate=true;
  }
  function shine(x,y,z,r,tone=light,level=.26){lights.push([x,y,z,r,tone,level])}
  function steam(x,y,z,r=.14){vapour.push([x,y,z,r])}
  function festoon(a,b,drop,n,tone=light){
    const f=t=>a.map((x,k)=>x+(b[k]-x)*t-(k===1?drop*4*t*(1-t):0));
    let prev=a;
    for(let i=1;i<=n;i++){
      const t=i/n,h=.045+.043*rng();
      const pt=f(t),[x,y,z]=pt;
      beam(prev,pt,.009,wire);prev=pt;
      if(i===n)break;
      beam(pt,[x,y-h,z],.009,wire);
      rod(x,y-h,z,.026,.04,gilt,0,2);
      item('dome',x,y-h-.055,z,.075,.113,.075,tone,2.98+.74*rng());
      shine(x,y-h-.058,z,.21,tone,.24);
    }
  }
  // Each panel runs from the ridge out to a scalloped hem. Sag, seam
  // tension and rolled edges are modelled on both faces of the canopy.
  function awning(x,z,w,d,y,h,n,a,b,front=.57){
    const start=x-w*.5,dw=w/n;
    const step=6;
    for(const s of [-1,1]){
      const depth=d*(s<0?front:1-front),edge=z+s*depth;
      for(let j=0;j<n;j++){
        const col=j%2?b:a;
        const pt=(i,k)=>{
          const t=i/step,u=k/5;
          return [start+dw*(j+t),y-u*h-.088*sin(u*PI)-.013*sin(t*PI)*u,z+s*u*depth];
        };
        for(let i=0;i<step;i++){
          for(let k=0;k<5;k++)quad(pt(i,k+1),pt(i+1,k+1),pt(i+1,k),pt(i,k),col,.9+.083*cos(i*PI/3));
          const bottom=i=>[start+dw*(j+i/step),y-h-.092-.086*sin(i/step*PI),edge+s*.022];
          const trim=i=>bottom(i).map((q,m)=>m===1?q+.012:m===2?q+s*.004:q);
          quad(bottom(i),bottom(i+1),pt(i+1,5),pt(i,5),col,1.07);
          quad(bottom(i),bottom(i+1),trim(i+1),trim(i),0xe5ad67,1.24);
        }
        if(!(j%3)||j===n-1)cable([pt(0,0),pt(0,2),pt(0,5)],.011,wire,0,2,6);
      }
      beam([start,y-h-.008,edge],[start+w,y-h-.008,edge],.023,gilt,0,2);
      for(let side of [-1,1]){
        const ox=x+side*(w/2-.16);
        beam([ox,y-.18,z],[ox,y-h-.036,edge],.021,wire);
        beam([ox,y-.83,z],[ox,y-h-.05,edge],.017,gilt,0,2);
      }
    }
    beam([start-.07,y,z],[start+w+.07,y,z],.03,gilt,0,2);
    for(let s of [-1,1])item('dome',x+(w*.5+.07)*s,y,z,.097,.094,.094,gilt,0,4);
  }
  function leaf(x,y,z,a,h,w,d,colour,arc=.2){
    const ca=cos(a),sa=sin(a);
    const point=(f,side)=>{
      const q=d*f,r=side*w*sin(f*PI);
      return [x+q*ca-r*sa,y+h*f+arc*sin(f*PI)-Math.abs(r)*.37,z+q*sa+r*ca];
    };
    for(let i=0;i<4;i++)for(const s of [-1,1]){
      const a=i*.25,b=a+.25;
      quad(point(a,0),point(a,s),point(b,s),point(b,0),colour,s<0?.7:1.08);
    }
  }
  function planter(x,y,z,h,r,n=17,tone=0x986247){
    rod(x,y+h/2,z,r,h,tone,0,3,null,'vent');
    rod(x,y+h-.031,z,r*.94,.06,gilt,0,2);
    rod(x,y+h+.002,z,r*.84,.018,0x2f2329);
    if(y<.1)shade(x,z,r*2.1,r*1.86);
    for(let i=0;i<n;i++){
      const a=i*2.4,b=rng()*.82+.34;
      const green=[0x45836a,0x57844d,0x82aa65,0x26664a,0x4e977f][i%5];
      leaf(x+r*.38*cos(a),y+h,z+r*.38*sin(a),a,r*(.12+rng()*2.34),r*(.09+.19*rng()),r*b*1.38,green,r*.46);
    }
  }
  function flowers(x,y,z,h,r,bundle,paper=0xe4b886){
    // Inverted kraft cone with a copper twist tie, green sepals and
    // differently coloured lobed corollas. No alpha-cutout billboard.
    const palette=[[0xe65f67,0xff9572,0xf04662],[0xf1aa4c,0xffd384,0xe58449],[0x9672cc,0xc69de4,0xe49dc9],[0xf0dbbc,0xfcefc0,0xdfbea9]];
    const colors=palette[bundle%4];
    const p=(i,t)=>[x+r*(.29+.71*t)*cos(i*tau/12),y+h*t+.021*t*sin(i*.82),z+r*(.29+.71*t)*sin(i*tau/12)];
    for(let i=0;i<12;i++)quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),paper,.79+.2*sin(i*.73));
    rod(x,y+h*.52,z,r*.715,.021,gilt,0,4);
    for(let i=0;i<9;i++){
      const a=i*2.4,s=r*(.31+rng()*.6),ly=y+h*.78;
      const pt=[x+s*cos(a),y+h+r*(.33+rng()*.97),z+s*sin(a)];
      beam([x,ly,z],pt,.005,0x40613a);
      leaf(x,ly,z,a,r*(.87+rng()*.6),r*.21,r*1.38,0x537749,.03);
      const [u,v,w]=pt,rf=r*(.22+.16*rng());
      for(let j=0;j<6;j++){
        const az=j*tau/6+i,dx=rf*cos(az),dz=rf*sin(az);
        quad([u,v,w],[u+dx*.65-dz*.43,v+rf*.18,w+dz*.65+dx*.43],[u+dx,v+rf*.66,w+dz],[u+dx*.65+dz*.43,v+rf*.18,w+dz*.65-dx*.43],colors[i%3],1.31);
      }
      item('hex',u,v+.023,w,rf*.53,.028,rf*.53,0xffd05c,.47);
    }
  }
  function finish(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colours,3));g.setIndex(indices);g.computeVertexNormals();
    const cloth=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,vertexColors:true,
      vertexShader:`varying vec3 c,n,p;
      void main(){c=color;n=normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec3 c,n,p;
      void main(){
        vec3 nn=normalize(n);if(dot(cameraPosition-p,nn)<0.)nn=-nn;
        float grain=fract(52.982*fract(dot(floor(p.xy*385.+p.z*155.),vec2(.06711056,.00583715))))-.5;
        float d=distance(cameraPosition,p);
        vec3 top=mix(vec3(.41,.57,.81),vec3(.91,.78,.61),max(0.,dot(nn,normalize(vec3(.36,.51,-.7)))));
        vec3 sun=vec3(.32,.17,.05)*(1.-.49*nn.y);
        vec3 col=c*(top+sun+grain*.14*(1.-smoothstep(1.,5.,d)));
        gl_FragColor=vec4(mix(col,vec3(.062,.073,.13),smoothstep(20.,110.,d)),1.);
      }`}));
    cloth.name='Canvas, fern leaves and stem market';root.add(cloth);
    const shadeGeo=new T.BufferGeometry(),v=[],idx=[],uv=[];
    for(const [x,y,z,rx,rz,p] of shadows){
      const start=v.length/3;
      for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        v.push(x+rx*a,y,z+rz*b);uv.push(a,b,p);
      }
      idx.push(start,start+2,start+1,start,start+3,start+2);
    }
    shadeGeo.setAttribute('position',new T.Float32BufferAttribute(v,3));shadeGeo.setAttribute('uvs',new T.Float32BufferAttribute(uv,3));shadeGeo.setIndex(idx);
    const footprints=new T.Mesh(shadeGeo,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
      vertexShader:`attribute vec3 uvs;varying vec3 mask;void main(){mask=uvs;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec3 mask;void main(){float a=mask.z*pow(max(0.,1.-dot(mask.xy,mask.xy)),2.2);gl_FragColor=vec4(.002,.001,.007,a);}`}));
    footprints.name='Promenade · soft contact';root.add(footprints);
    const coords=[],masks=[],index=[],tints=[];
    function face(x,y,z,r,tone,alpha,dance){
      const start=coords.length/3,color=new T.Color(tone);
      for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        coords.push(x,y,z);masks.push(a,b,r,dance);tints.push(color.r,color.g,color.b,alpha);
      }
      index.push(start,start+1,start+2,start,start+2,start+3);
    }
    for(const params of lights)face(...params,-1);
    for(const [x,y,z,r] of vapour)for(let i=0;i<19;i++)face(x,y,z,r,0xffe0ca,.145,i/19);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));geo.setAttribute('haze',new T.Float32BufferAttribute(masks,4));
    geo.setAttribute('tint',new T.Float32BufferAttribute(tints,4));geo.setIndex(index);geo.computeBoundingSphere();geo.boundingSphere.radius+=.8;
    const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0}},
      vertexShader:`attribute vec4 haze,tint; varying vec2 uvv;varying vec4 rgba;uniform float t;
       void main(){
         vec4 p=modelViewMatrix*vec4(position,1.);
         float r=haze.z;
         uvv=haze.xy;rgba=tint;
         if(haze.w>=0.){
           float a=fract(haze.w+t*.51+position.z*.54);
           float phase=position.x*7.+t*2.9+a*11.;
           p.x+=r*(.43*a+.25*sin(phase)*a);
           p.y+=r*3.17*a;
           uvv.y*=.74;
           r*=.18+.65*a;
           rgba.a*=sin(3.14159*a)*(1.-a*.6);
         }
         p.xy+=r*haze.xy;gl_Position=projectionMatrix*p;
       }`,
      fragmentShader:`varying vec2 uvv;varying vec4 rgba;
        void main(){float falloff=max(0.,1.-length(uvv));gl_FragColor=vec4(rgba.rgb,rgba.a*falloff*falloff);}`
    });
    const halos=new T.Mesh(geo,mat);halos.name='Hot milk · evening steam and festoon glows';root.add(halos);
    return (t,camera)=>{
      mat.uniforms.t.value=t;
      const p=camera.position,d=Math.hypot(Math.abs(p.x)-12,p.y-1,p.z-11);
      halos.visible=d<33;footprints.visible=d<38;
    };
  }
  return {shade,spill,shine,steam,festoon,awning,leaf,planter,flowers,finish};
}

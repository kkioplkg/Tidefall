import * as T from 'three';
import {theatre} from './lounge-light.js';

function materials(texture,stage=false){
  // A store is modelled in metres in its own local frame, +z pointing out
  // into the street. Per-room light probes, shadowing under shelving and rough
  // highlights are evaluated in that frame, even for the mirrored road pass.
  return new T.ShaderMaterial({
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),art:{value:texture},clock:{value:0}},
    fog:true,
    vertexShader:`
      #include <fog_pars_vertex>
      attribute vec4 finish;
      attribute vec3 lamp;
      varying vec4 vFinish;
      varying vec3 p,n,eye,vL;
      varying vec2 st;
      void main(){
        p=position;n=normal;vFinish=finish;st=uv;vL=lamp;
        eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix)-p;
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader:`
      #include <fog_pars_fragment>
      varying vec4 vFinish;
      varying vec3 p,n,eye,vL;
      varying vec2 st;
      uniform sampler2D art;
      uniform float clock;
      float hash(vec2 u){
        vec3 r=fract(u.xyx*vec3(.1322,.1543,.1155));r+=dot(r,r.yzx+19.19);
        return fract((r.x+r.y)*r.z);
      }
      float noise(vec2 v){
        vec2 i=floor(v), f=fract(v);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      vec3 luminanceAt(vec3 r, vec3 norm, vec3 dir, vec3 c, float gloss){
        float d=dot(r,r);
        vec3 l=r*inversesqrt(max(.001,d));
        float f=max(0.,dot(l,norm));
        float brdf=pow(max(0.,dot(reflect(-dir,norm),l)),mix(14.,65.,gloss));
        return c*((.115+.87*f)+gloss*brdf*1.27)/(1.+2.6*d);
      }
      ${stage?theatre:''}
      void main(){
        vec3 albedo=vFinish.rgb;
        float power=vFinish.a;
        vec3 N=normalize(n), E=normalize(eye);
        float d=length(eye);
        vec3 c;
        vec2 proj=abs(N.y)>.61?p.xz:(abs(N.x)>.61?p.zy:p.xy);
        if(st.x>=0.){
          vec4 t=texture2D(art,st);
          if(t.a<.29) discard;
          albedo*=t.rgb;
          // Etched metal / imperfect plastic light boxes.
          if(power>0.)power*=.955+.045*noise(proj*vec2(680.,39.));
        }
        // Positive variants above 10 are electronic fixtures. They share
        // the scene's playback clock for stable reflection / offline frames.
        if(power==11.){
          float bin=floor((p.x+.387)*13.);
          float peak=.45+.22*sin(clock*5.3+bin*1.33)+.19*sin(clock*7.4-bin*.56)
                         +.105*sin(clock*13.67+bin*2.15);
          power=(p.y-1.443)/.278<peak ? 1.42 : .071;
        }else if(power==12.){
          vec2 delta=vec2(abs(p.x)-1.13,p.z+2.982);
          float a=atan(delta.y,delta.x)+clock*3.49;
          float groove=sin(913.*length(delta));
          float sheen=pow(max(0.,cos(a*2.)),13.);
          power=(.027+.015*groove)+sheen*(.084+.045*groove);
        }else if(power==13.){
          float a=atan(p.y-1.986,p.x);
          power=.38+1.87*pow(.5+.5*cos(a*2.-clock*1.91),14.);
        }else if(power==14.){
          power=.38+.97*pow(.5+.5*cos(7.1*p.x+clock*7.5+1.4*p.y),4.);
        }
        ${stage?`
        if(power==15.){
          float phase=clock*2.2+p.x*9.14+p.y*3.73;
          power=.186+1.37*pow(.5+.5*sin(phase),4.);
        }else if(power==16.)power=.476+.97*pow(.5+.5*sin(clock*3.13-p.z*3.73+p.y),2.);
        else if(power==17.)power=.245+.69*pow(max(0.,cos(clock*1.7+p.y*14.+p.x*12.3)),6.);
        else if(power==18.){
          vec3 ray=reflect(-E,N);
          float sparkle=cos(ray.x*31.+ray.z*19.-clock*3.42+p.y*33.);
          power=.086+pow(max(0.,sparkle),13.)*2.31;
        }else if(power==19.){
          float g=noise(p.xy*6.51)+noise(p.xy*16.32)*.56;
          power=.85+g*.231+smoothstep(.51,2.97,p.y)*.279;
          albedo*=mix(vec3(1.,.563,.528),vec3(1.,1.,1.),smoothstep(.32,3.34,p.y));
        }
        `:''}
        if(power>0.){
          c=power*albedo;
        } else {
          float gloss=power== -1.? .94 : power== -4. ? .53 : .16;
          float facing=1.-abs(dot(N,E));
          float fleck=noise(proj*132.);
          float marbling=noise(proj*5.);
          float grit=.86+.17*fleck+.084*marbling;
          if(power== -2.) {
            // Oiled timber, narrow planks and discontinuous grain.
            vec2 z=proj*vec2(2.4,55.);
            float grain=noise(z+noise(proj*3.1)*1.2);
            grit*=.64+.44*grain+.12*noise(z*vec2(3.,8.));
          }
          if(power== -3.) {
            vec2 cells=proj*vec2(2.22,2.22);
            vec2 q=abs(fract(cells)-.5);
            float gap=smoothstep(.478,.498,max(q.x,q.y));
            grit*=(1.-.63*gap)*(.78+.28*hash(floor(cells)));
          }
          if(power== -4.){
            // Fine baked enamel with stamped seams.
            grit*=.84+.13*noise(proj*vec2(8.,120.));
          }
          vec3 tint=mix(vec3(.86,.9,1.),vL,.52);
          vec3 amb=vec3(.071,.079,.133)*(.8+.32*N.y);
          vec3 direct=amb;
          vec3 source=vec3(clamp(p.x,-3.1,3.1),2.94,.94);
          direct+=luminanceAt(source-p,N,E,tint*2.68,gloss);
          source=vec3(clamp(p.x,-2.76,2.76),2.86,-2.77);
          direct+=luminanceAt(source-p,N,E,tint*2.1,gloss);
          source=vec3(clamp(p.x,-2.89,2.89),4.11,1.33);
          direct+=luminanceAt(source-p,N,E,vL*1.33,gloss);
          for(int i=0;i<2;i++){
            float side=i==0?-1.:1.;
            source=vec3(2.56*side,2.36,-.89);
            direct+=luminanceAt(source-p,N,E,tint*2.14,gloss);
          }
          float ao=.6+.4*smoothstep(.11,.45,p.y);
          ao*=.75+.25*smoothstep(-3.61,-3.09,p.z);
          ao*=.63+.37*smoothstep(.0,.55,abs(abs(p.x)-4.36));
          if(power== -3.){
            float border=1.-smoothstep(2.29,3.56,abs(p.x));
            ao*=.63+.37*border;
          }
          if(p.y<.051) {
            float shelf=smoothstep(1.99,2.66,abs(p.x));
            ao*=1.-.71*max(shelf,1.-smoothstep(-2.72,-1.89,p.z));
          }
          c=albedo*direct*grit*ao;
          c+=pow(facing,3.)*gloss*(.045*direct+.052*vL);
          c+=gloss*vec3(.034,.048,.076)*max(0.,N.y)*grit;
          c+=gloss*direct*.054;
          ${stage?`if(p.z<.26)c=mothRig(p,N,E,gloss,power,albedo*grit);`:''}
          if(power== -1. || power== -4.){
            vec3 ray=reflect(-E,N);
            float rim=exp(-abs(ray.y-.38)*22.)*.14 + exp(-abs(ray.y+.44)*57.)*.09;
            c+=rim*mix(vL,vec3(.82,.86,1.),.36)*grit;
          }
        }
        float mist=1.-exp(-.0041*max(0.,d-9.));
        c=mix(c,vec3(.054,.035,.094),mist);
        gl_FragColor=vec4(c,1.);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

const boxFaces=[
  [0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]
];

// Tiny static mesh builder. All opaque geometry, light tubes, product decals,
// and textured signs for a storefront share a single indexed draw call.
export function createAtelier(root,tenants,texture,regions){
  const mat=materials(texture),stage=materials(texture,true);
  const cache=new Map(),levels=[];
  const colour=val=>{
    if(!cache.has(val))cache.set(val,new T.Color(val));
    return cache.get(val);
  };
  function begin(x,z,nx,id){
    const [cn,en,hue]=tenants[id];
    const V=[],F=[],N=[],UV=[],I=[],L=[];
    const lamp=colour(hue);
    let cutoff=0,shopfront=0;
    function quad(a,b,c,d,col,power=0,im=null,norm=null){
      const first=V.length/3;
      let i,j,k;
      if(norm)[i,j,k]=norm;
      else{
        const [r,s,t]=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];
        const [f,g,h]=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
        i=s*h-t*g;j=t*f-r*h;k=r*g-s*f;
        const size=Math.hypot(i,j,k);
        if(size<1e-9)return;
        i/=size;j/=size;k/=size;
      }
      const shade=colour(col);
      V.push(...a,...b,...c,...d);
      for(let jx=0;jx<4;jx++){
        N.push(i,j,k);F.push(shade.r,shade.g,shade.b,power);
        L.push(lamp.r,lamp.g,lamp.b);
      }
      if(im){
        const [a1,b1,a2,b2]=regions[im];UV.push(a1,b1,a2,b1,a2,b2,a1,b2);
      }else UV.push(-1,0,-1,0,-1,0,-1,0);
      I.push(first,first+1,first+2,first,first+2,first+3);
    }
    function box(u,y,d,w,h,t,col,p=0,tilt=0,yaw=0){
      const l=w*.5,b=h*.5,e=t*.5;
      const pts=[[-l,-b,e],[l,-b,e],[l,b,e],[-l,b,e],[-l,-b,-e],[l,-b,-e],[l,b,-e],[-l,b,-e]];
      const s=Math.sin(tilt),c=Math.cos(tilt),r=Math.cos(yaw),f=Math.sin(yaw);
      for(const a of pts){
        const k=a[1]*s+a[2]*c;
        a[1]=y+a[1]*c-a[2]*s;
        a[2]=d+k*r-a[0]*f;
        a[0]=u+a[0]*r+k*f;
      }
      for(const [a,b,c,d] of boxFaces)quad(pts[a],pts[b],pts[c],pts[d],col,p);
    }
    // Polygonal bevel around the front edge of cabinets and sign housings.
    function panel(u,y,d,w,h,t,col,p=0,bevel=.09,im=null){
      const a=w*.5,b=h*.5,r=Math.min(bevel,a*.77,b*.77);
      const points=[[-a+r,-b],[a-r,-b],[a,-b+r],[a,b-r],[a-r,b],[-a+r,b],[-a,b-r],[-a,-b+r]];
      const pt=(i,z)=>[u+points[i][0],y+points[i][1],z];
      for(let i=0;i<8;i++)quad(pt(i,d),pt(i,d-t),pt((i+1)%8,d-t),pt((i+1)%8,d),col,p);
      for(const set of [[0,1,4,5],[1,2,3,4],[5,6,7,0]]){
        const [a,b,c,e]=set;
        quad(pt(a,d),pt(b,d),pt(c,d),pt(e,d),col,p);
        quad(pt(e,d-t),pt(c,d-t),pt(b,d-t),pt(a,d-t),col,p);
      }
      if(im)card(u,y,d+.008,w-.12,h-.1,im,1.2);
    }
    function card(u,y,d,w,h,im,power=1,axis=0,col='#ffffff') {
      const cx=Math.cos(axis)*w*.5,cz=-Math.sin(axis)*w*.5;
      quad([u-cx,y-h*.5,d-cz],[u+cx,y-h*.5,d+cz],
           [u+cx,y+h*.5,d+cz],[u-cx,y+h*.5,d-cz],col,power,im);
    }
    // Rotational surfaces with optional necks, rings, stepped rims, etc.
    function lathe(u,y,d,profile,col,p=0,sides=12,axis='y'){
      const circles=profile.map(([delta,r])=>{
        const points=[];
        for(let j=0;j<sides;j++){
          const angle=j*2*Math.PI/sides,rx=Math.cos(angle)*r,rz=Math.sin(angle)*r;
          points.push(axis==='y'?[u+rx,y+delta,d-rz]:axis==='z'?[u+rx,y+rz,d+delta]:[u+delta,y-rx,d-rz]);
        }
        return points;
      });
      for(let k=1;k<circles.length;k++){
        const ring0=circles[k-1],ring1=circles[k];
        for(let j=0;j<sides;j++){
          const m=(j+1)%sides;
          if(profile[k-1][1]===0)quad(ring1[m],ring1[j],ring0[j],ring0[m],col,p);
          else quad(ring0[j],ring0[m],ring1[m],ring1[j],col,p);
        }
      }
    }
    function cylinder(u,y,d,r,h,col,p=0,axis='y',sides=10){
      lathe(u,y,d,[[-h*.5,0],[-h*.5,r],[h*.5,r],[h*.5,0]],col,p,sides,axis);
    }
    function beam(u,y,d,U,Y,D,r,col,p=0){
      const f=U-u,g=Y-y,h=D-d,mag=Math.hypot(f,g,h);
      if(mag<.0005)return;
      const aux=Math.hypot(f,g);
      const a=aux>.0001?-g/aux:1,b=aux>.0001?f/aux:0;
      const A=-h*b/mag,B=h*a/mag,C=(f*b-g*a)/mag;
      const make=(i,x,y,z)=>[x+r*(a*Math.cos(i)+A*Math.sin(i)),y+r*(b*Math.cos(i)+B*Math.sin(i)),z+r*C*Math.sin(i)];
      for(let i=0;i<6;i++){
        const k=i*Math.PI/3,k1=(i+1)*Math.PI/3;
        quad(make(k,u,y,d),make(k1,u,y,d),make(k1,U,Y,D),make(k,U,Y,D),col,p);
      }
    }
    function startFine(){cutoff=I.length}
    function finish(){
      const g=new T.BufferGeometry();
      for(const [name,arr,size] of [['position',V,3],['normal',N,3],['uv',UV,2],['finish',F,4],['lamp',L,3]]){
        g.setAttribute(name,new T.Float32BufferAttribute(arr,size));
      }
      g.setIndex(I);g.computeBoundingSphere();
      const mesh=new T.Mesh(g,id===2?stage:mat);
      mesh.position.set(x,0,z);mesh.rotation.y=nx*Math.PI/2;
      mesh.name='店铺 / '+cn;mesh.updateMatrix();mesh.matrixAutoUpdate=false;
      root.add(mesh);
      levels.push({mesh,geom:g,front:shopfront,coarse:cutoff||I.length,full:I.length,x,z,nx});
    }
    return {cn,en,hue,box,card,quad,panel,lathe,cylinder,beam,startFine,frontOnly:()=>{shopfront=I.length},finish};
  }
  function tick(time,camera){
    mat.uniforms.clock.value=stage.uniforms.clock.value=time;
    if(!camera)return;
    for(const item of levels){
      const dx=(camera.position.x-item.x)*item.nx,dz=Math.abs(item.z-camera.position.z);
      const dist=Math.hypot(dx,dz,camera.position.y-1.8);
      // From outside, the parapets hide the interiors from high angles.
      // Keep the actual shopfront and its neon, even on an oblique flyby.
      const inside=dist<62||(dx>0&&dz<32&&dist<97);
      item.mesh.visible=dist<211;
      const exterior=!inside||(dist>24&&camera.position.y>12+Math.max(0,dx)*.57);
      item.geom.setDrawRange(0,exterior?item.front:dist<43?item.full:item.coarse);
    }
  }
  return {begin,tick};
}


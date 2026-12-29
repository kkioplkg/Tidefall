import * as T from 'three';
import {random,noise} from './sky.js';

// A small hydroponic night garden. Curved ribbons and branching tubes share
// indexed patches. At distance the mesh draws a subset of the same vertices,
// so the silhouette and the pattern of light remain anchored to the deck.
const shaderVS=/*glsl*/`
  attribute vec4 traits;
  attribute vec3 dye;
  varying vec4 form;
  varying vec3 pos,n,ink;
  varying vec2 st;
  uniform float t;
  void main(){
    vec3 p=position;
    float breeze=sin(t*1.31+p.z*.74+p.x*.43)+.41*sin(p.z*2.63-t*.83);
    p.x+=.049*traits.z*breeze;
    p.z+=.024*traits.z*cos(p.x*.95-t*1.22);
    p.y+=.013*traits.z*sin(p.x*1.28+t*1.61);
    form=traits;pos=p;n=normal;ink=dye;st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`;
const shaderFS=noise+/*glsl*/`
  varying vec4 form;
  varying vec3 pos,n,ink;
  varying vec2 st;
  uniform float t;
  void main(){
    float mode=floor(form.x+.5);
    float seed=form.y;
    vec3 N=normalize(n+vec3(.00001));
    vec3 v=cameraPosition-pos;
    float dist=length(v);
    v/=max(.0001,dist);
    float edge=abs(st.x*2.-1.);
    float f=1.-clamp(abs(dot(N,v)),0.,1.);
    float lit=.43+.57*abs(dot(N,vec3(-.38,.75,-.53)));
    float r=clamp(st.y,0.,1.);
    vec2 u=vec2(edge,r);
    float grain=noise(st*vec2(87.,53.)+seed);
    float opening=1.-smoothstep(.005,.059,fwidth(st.y));
    float rim=exp(-abs(edge-1.)*31.);
    float mid=exp(-edge*47.);
    float pulse=.87+.14*sin(seed*63.+1.53*t+pos.y);
    float glow=form.w;
    vec3 colour;
    float h=max(0.,pos.y-39.45);
    if(mode<.5) {
      // Spiralled grain beneath a fine film of copper-coloured bark.
      float y=st.y*5.4;
      float seam=.5+.5*sin(st.x*56.+y*2.5+2.3*noise(vec2(st.x*6.,y)));
      float rib=pow(max(0.,seam),5.);
      float texture=noise(st*vec2(21.,8.))*grain;
      colour=ink*(.42+.27*grain+.19*seam+.31*texture)*lit;
      colour+=vec3(.101,.055,.029)*rib*opening*(.19+.73*f);
      colour+=vec3(.07,.132,.156)*f*f*(.52+.4*grain);
      colour+=vec3(.064,.089,.067)*exp(-h*.86);
    }else if(mode<1.5){
      // Veins split from the midrib at an angle. Tissue is translucent in
      // reflected light, with small bands of chlorophyll along the leaf edge.
      float veins=.5+.5*cos((r-.16*edge-.095*edge*edge)*79.+seed*3.);
      float mottled=noise(vec2(r*13.,edge*3.)+seed*.5);
      float bands=.46+.21*mottled+.16*veins*veins*opening+.17*grain;
      float shade=.42+.58*smoothstep(.0,.94,r);
      colour=ink*lit*bands*shade;
      colour+=vec3(.013,.022,.041)*(.22+.78*r);
      colour+=vec3(.096,.154,.202)*f*f*(.19+.69*r);
      colour+=ink*(rim*.48+mid*.42)*opening;
      colour+=ink*glow*(.21+.89*pow(r,3.)+.24*mid)*pulse;
      colour+=vec3(.041,.117,.085)*exp(-h*1.65)*f;
    }else if(mode<2.5){
      // Cupped, luminous petals, with a pigmented lip and a pearlescent keel.
      float rib=.5+.5*sin((edge+.29*r)*26.+seed*.53);
      float capillary=.5+.5*sin((r-.33*edge-.24*edge*edge)*85.+seed);
      float flecks=pow(max(.0,grain),5.)*smoothstep(.12,.81,r);
      float core=exp(-r*5.2);
      float fold=.31+.69*smoothstep(.1,.83,r);
      vec3 base=ink*(.16+.29*lit+.09*grain+.25*r)*fold;
      base+=ink*(.39*rim+.31*mid+.34*f*f+.21*rib+.62*flecks+.19*capillary*opening);
      colour=mix(base,vec3(1.,.473,.129),core*.74)*glow*pulse;
      colour+=vec3(.35,.41,.48)*(rim*.33+.31*f*f+.64*core)*glow;
      colour+=ink*.109*glow*(1.-edge);
    }else if(mode<3.5){
      // Pods and stamens.
      colour=ink*(.61+.89*f*f+.27*lit)*glow*pulse;
      colour+=vec3(.40,.38,.32)*glow*.44;
    }else{
      float strand=.56+.44*sin(17.*r+seed+t*1.74);
      colour=ink*(.39+.61*lit)+vec3(.09,.125,.184)*f*f;
      colour+=ink*glow*pulse*(.37+.63*strand);
    }
    colour*=.48+.52*smoothstep(.0,.23,h);
    gl_FragColor=vec4(mix(colour,vec3(.125,.082,.136),1.-exp(-max(0.,dist-14.)*.0029)),1.);
  }
`;

export function plantConservatory(root,origin,beds,randMap,clock) {
  const r=random(361339);
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const up=v(0,1,0);
  const [X,Y]=origin;
  const tau=2*Math.PI;
  const radial=(a,rad,y=0)=>v(rad*Math.cos(a),y,rad*Math.sin(a));
  const positions=[],uv=[],traits=[],dyes=[],full=[],far=[];
  const specs=new Map(),lumens=[];
  const rgb=c=>{
    if(!specs.has(c))specs.set(c,new T.Color(c).toArray());
    return specs.get(c);
  };
  const pick=arr=>arr[Math.floor(arr.length*r())];
  const color=(a,b,f)=>a.map((x,i)=>x*(1-f)+b[i]*f);
  const offset=(p,x,y,z)=>v(p.x+x,p.y+y,p.z+z);
  const add=(a,...bs)=>bs.reduce((p,b)=>p.add(b),a.clone());
  const delta=(a,b)=>b.clone().sub(a);
  function patch(w,h,mode,tint,wind,glow,point,detail=1){
    const j=positions.length/3,step=w+1,seed=r()*9;
    for(let k=0;k<=h;k++){
      const t=k/h;
      for(let i=0;i<=w;i++){
        const u=i/w;
        const p=point(u,t,k);
        positions.push(p.x,p.y,p.z);
        uv.push(u,t);
        traits.push(mode,seed,typeof wind==='number'?wind:wind(t),glow);
        dyes.push(...tint);
      }
    }
    const addFace=(out,i,k,dx,dy)=>{
      const a=j+i+k*step,b=a+dx,d=a+dy*step,c=d+dx;
      out.push(a,b,c,a,c,d);
    };
    for(let k=0;k<h;k++)for(let i=0;i<w;i++)addFace(full,i,k,1,1);
    if(detail>0){
      const dx=mode===0?Math.max(1,Math.floor(w/4)):mode===4?1:w;
      const dy=Math.max(1,Math.ceil(h*detail));
      for(let k=0;k<h;k+=dy)for(let i=0;i<w;i+=dx)addFace(far,i,k,Math.min(dx,w-i),Math.min(dy,h-k));
    }
  }
  function knot(p,size,c,power,mode=3,flex=.1){
    const C=rgb(c);
    patch(5,3,mode,C,flex,power,(u,t)=>{
      const a=tau*u,dy=-Math.cos(Math.PI*t),rx=Math.sin(Math.PI*t);
      return add(p,radial(a,rx*size,dy*size*1.11));
    },0);
  }
  // Stable material frames transported down a curved, tapering stem.
  function stem(points,rA,rB,c=0x513746,flex=.16,div=8,sides=7,mode=0,light=0,detail=.31){
    const spline=new T.CatmullRomCurve3(points);
    const path=spline.getPoints(div);
    const dir=delta(path[0],path[1]).normalize();
    let side=v(1,0,.11).cross(dir).normalize();
    const cross=[];
    for(let j=0;j<path.length;j++){
      const d=delta(path[Math.max(0,j-1)],path[Math.min(div,j+1)]).normalize();
      const b=d.clone().cross(side).normalize();
      side=b.clone().cross(d).normalize();
      cross.push([side,b]);
    }
    patch(sides,div,mode,rgb(c),a=>flex*a,light,(u,t,k)=>{
      const radius=rA+(rB-rA)*Math.pow(t,.77);
      const a=tau*u+t*.66;
      const bark=mode===0?1+.11*Math.sin(a*4+t*3.5):1;
      return path[k].clone()
        .addScaledVector(cross[k][0],Math.cos(a)*radius*bark)
        .addScaledVector(cross[k][1],Math.sin(a)*radius*bark);
    },detail);
  }
  function leaf(p,a,len,rise,bend,width,tint,glow=0,wind=.47,steps=4,detail=.48){
    const along=radial(a,1),across=radial(a+Math.PI*.5,1);
    const twist=(r()-.5)*.84,roll=(r()-.5)*1.56;
    patch(2,steps,1,rgb(tint),t=>wind*t,glow,(u,t)=>{
      const side=(u-.5)*2;
      const w=width*(.018+Math.pow(Math.max(.0,Math.sin(Math.PI*t)),.78))*(1.18-.38*t);
      const x=side*w;
      return p.clone()
        .addScaledVector(along,len*t)
        .addScaledVector(across,x*Math.cos(roll+t*twist)+len*twist*.39*t*t)
        .addScaledVector(up,rise*t+bend*Math.sin(t*Math.PI*.94)+
          x*Math.sin(roll+t*twist)+.29*w*Math.abs(side));
    },detail);
  }
  // Each inflorescence is built around its own axis, with a folded throat,
  // staggered petals, a central pollen head and a second crown on larger blooms.
  function flower(p,size,axis,c,glow=1,hero=false,wind=.25) {
    const N=axis.normalize(),u=N.clone().cross(v(.99,.03,.09)).normalize();
    const b=N.clone().cross(u).normalize(),spin=tau*r();
    const tint=rgb(c),C=color(tint,[1,.83,.64],.19);
    const count=hero?7:5;
    const rings=hero?2:1;
    for(let j=0;j<rings;j++)for(let k=0;k<count;k++){
      const a=(k+j*.46)*tau/count+spin;
      const arm=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(b,Math.sin(a));
      const side=N.clone().cross(arm);
      const length=size*(j?.66:1)*(.83+.28*r());
      const open=(.22+.36*r())+.34*j;
      patch(hero?4:2,hero?8:4,2,j?C:tint,t=>wind*(.72+.28*t),glow,(s,t)=>{
        const f=s*2-1;
        const width=length*(hero?.398:.48)*Math.pow(Math.max(.004,Math.sin(Math.PI*t)),.67);
        return p.clone()
          .addScaledVector(arm,length*(.041+t*(.78+.18*t)-.09*f*f*t))
          .addScaledVector(side,width*f+length*.16*t*t)
          .addScaledVector(N,length*(open*t+.24*Math.sin(t*Math.PI)+.13*f*f+.047*t*f)
            -.09*width*Math.abs(f)+.055*length*Math.sin(6*t+f)*t*t);
      },hero?.49:.64);
    }
    knot(add(p,N.clone().multiplyScalar(.17*size)),size*.195,0xffbd59,glow*1.74,3,wind);
    if(hero){
      for(let i=0;i<6;i++){
        const a=tau*i/6;
        const tip=p.clone().addScaledVector(u,.19*size*Math.sin(a))
          .addScaledVector(b,.19*size*Math.cos(a)).addScaledVector(N,size*(.43+r()*.18));
        stem([p,p.clone().lerp(tip,.47),tip],.006,.004,0xffbb58,wind,2,3,4,.74,0);
        knot(tip,size*.047,0xffdf8a,glow*1.84,3,wind);
      }
    }
    if(size>.084)lumens.push([p,size*(hero?4.65:4.14),color(tint,[1,.77,.51],.28),glow*(hero?.158:.10),0]);
  }


  const greens=[0x115053,0x183956,0x186869,0x36687b,0x145345,0x2e4969,0x155d65];
  const cyanFlowers=[0x5dcac9,0x4195b7,0x6cede7,0x6dbffb,0x879cff];
  const warmFlowers=[0xff8759,0xe96366,0xe86981,0xf3b478,0xf48682];
  const lilacFlowers=[0xc98afe,0xa881e9,0xe79ad7,0x9184e7,0x6dbcf2];
  function sprout(p,s,palette,short=false) {
    const n=6+Math.floor(r()*3);
    const start=tau*r();
    for(let i=0;i<n;i++){
      const a=start+i*2.39996;
      const rad=.16+.57*r(),height=(.11+.65*r())*(short?.67:1);
      leaf(p,a,s*rad,s*height,s*(.15+.21*r()),s*(.059+r()*.12),
        pick(greens),r()*.41,.23+s*.26,4,i%2?.45:0);
    }
    // Curl a thin ribbon of colour through the rosette.
    leaf(p,start+.45,s*.31,s*(short?.44:.74),s*.14,s*.037,pick(palette),.44,.51,4,.48);
  }
  function raceme(tip,len,palette,dir,wind){
    const d=radial(dir,.137);
    const a=add(tip,d,v(0,-.33*len,0));
    const b=add(tip,d.multiplyScalar(1.36),v(0,-len,0));
    stem([tip,a,b],.019,.004,0x436564,wind,5,4,4,.14,.42);
    const strand=new T.CatmullRomCurve3([tip,a,b]);
    const base=r()*tau;
    for(let j=0;j<11;j++){
      const u=(j+.29)/11;
      const p=strand.getPoint(u);
      const len2=.12+.107*(1-u);
      const angle=base+j*2.4;
      const H=radial(angle,len2,-len2*(.97+r()));
      const W=radial(angle+Math.PI*.5,.087*(1-u*.56));
      const tint=pick(palette);
      patch(2,3,2,rgb(tint),wind*u,.37+r()*.51,(s,t)=>
        p.clone().addScaledVector(H,t).addScaledVector(W,(2*s-1)*Math.sin(Math.PI*t))
         .addScaledVector(up,.056*Math.sin(t*Math.PI)),j%2?.67:0);
    }
    knot(b,.035,0xffda86,.86,3,wind);
    lumens.push([b,.29,[1,.64,.26],.086,0]);
  }
  function tree(p,hand,growth,palette,tall) {
    const trunk=0x573d4a;
    const h=growth;
    for(let i=0;i<5;i++){
      const a=i*tau/5;
      stem([offset(p,0,.58,0),add(p,radial(a,.23,.19)),add(p,radial(a,.87,-.04))],
        .161,.036,trunk,.02,4,5,0,0,.63);
    }
    const A=offset(p,-hand*.51,.24*h,.23);
    const B=offset(p,-hand*.23,.47*h,.061);
    const C=offset(p,hand*.51,.78*h,-.45);
    const D=offset(p,hand*.41,h,-.11);
    stem([offset(p,0,-.16,0),A,B,C,D],.263,.048,trunk,.15,19,11,0,0,.19);
    const n=tall?9:6;
    for(let q=0;q<n;q++){
      const a=2.39996*q+hand*.43;
      const s=q/n,H=(.48+s*.52)*h;
      const spread=(.89+r()*1.23)*(tall?1:.73);
      const start=s<.34?A:s<.73?B:C;
      const tip=add(p,radial(a,spread,H));
      const elbow=start.clone().lerp(tip,.49).add(radial(a+.68,.26,-.28));
      const local=elbow.clone().lerp(tip,.61).add(radial(a,.32,.26));
      stem([start,elbow,local,tip],.107-.053*s,.025,trunk,.19,10,7,0,0,.28);
      const upper=add(local,radial(a+1.83,.78,.24+r()*.39));
      const mid=local.clone().lerp(upper,.63).addScaledVector(up,.23);
      stem([local,mid,upper],.036,.011,0x604856,.31,4,5,0,0,.56);
      for(const end of [tip,upper]){
        // A fan of lanceolate leaves surrounds each flowering spur.
        const angle=r()*tau;
        for(let j=0;j<16;j++){
          const dir=angle+j*2.4,s=1.-j/27;
          const base=local.clone().lerp(end,.52+.48*r());
          leaf(base,dir,(.37+r()*.55)*s,r()*.47-.29,.097+r()*.19,
            .067+r()*.084,pick(greens),.11+r()*.56,.68,3,j%3===0?.63:0);
        }
        const attract=r();
        if(attract<.63){
          raceme(end,(.57+1.36*r())*(tall?1:.69),palette,a,.71);
        }else{
          flower(end,.142+.127*r(),v(r()-.62,.56,.61),pick(palette),.66+r()*.31,false,.386);
        }
        if(q%3===1){
          knot(local,.051,0xffc16f,.79);
          lumens.push([local,.42,[1,.52,.18],.127,0]);
        }
      }
    }
  }
  const palettes=[cyanFlowers,warmFlowers,lilacFlowers,cyanFlowers,warmFlowers,lilacFlowers,cyanFlowers,warmFlowers];
  beds.forEach(([dx,z,a,b],i)=>{
    const x=X+dx,hand=Math.sign(dx),palette=palettes[i],top=Y+.537;
    const front=i>5;
    if(i<4)tree(v(x-hand*.27,top,z-.371),hand,i===0?5.3:i===1?4.81:i===2?3.32:3.85,palette,i<2);
    const n=i<4?17:front?9:13;
    for(let j=0;j<n;j++){
      const phi=j*2.39996,dist=.12+.64*Math.sqrt(j/n);
      const p=v(x+a*Math.cos(phi)*dist,top-.017,z+b*Math.sin(phi)*dist+(i<2&&j===0?.38:0));
      const s=(.55+.72*r())*(1.22-.63*dist)*(front?.68:1);
      sprout(p,s,palette,front);
      const bloom=front||j%2===0||j<4;
      if(bloom){
        const rad=2.34*j+.21;
        const hero=j===0||j===4||(!front&&j===8);
        const S=(front?.28+.36*r():.79+.87*r())*(hero||front?1:.65);
        const dir=radial(rad,.19+r()*.16,S);
        const bud=add(p,dir);
        const base=p.clone().lerp(bud,.48).add(radial(rad,-.18,.051));
        stem([p,base,bud],.024,.011,0x387667,.183,6,4,4,.091,j%2?.44:0);
        const axis=v(-hand*(.31+.38*r()),.53+.59*r(),.13+.63*r());
        const size=(hero?.38+.08*r():.113+.11*r())*(front?.61:1);
        flower(bud,size,axis,pick(palette),hero?1.31:.82+r()*.39,hero,.254);
      }
    }
    // Tiny suspended pollen. Close to the flowerbeds, well below the sky.
    for(let j=0;j<42;j++){
      const u=r()*tau,radius=.15+.91*r();
      const point=v(x+Math.sin(u)*radius*a,top+.23+r()*(front?1.31:3.86),z+Math.cos(u)*radius*b);
      const tint=r()<.67?rgb(pick(palette)):[1,.82,.27];
      lumens.push([point,.028+.114*r(),tint,.38+r()*.79,1]);
    }
  });

  // A fine understory fills the margin of each bed. Pinne are paired along
  // the rachis; thin dewdrops catch the canopy colour only at grazing angles.
  function fern(p,angle,len,color){
    const B=radial(angle+Math.PI*.5,1),A=radial(angle,1);
    const ratio=.36+.49*r();
    const along=t=>p.clone().addScaledVector(A,t*len)
      .addScaledVector(up,len*(.09+.59*Math.sin(t*2.28)*ratio));
    const end=along(1);
    stem([p,along(.29),along(.71),end],.011,.004,0x468881,.18,5,3,4,.06,0);
    for(let j=0;j<9;j++){
      const t=.05+.104*j;
      const tuft=along(t);
      const size=.233*len*Math.pow(Math.sin(.39+t*2.72),.72);
      for(let k of [-1,1]){
        const spread=tuft.clone().addScaledVector(B,k*size).addScaledVector(A,size*.55);
        spread.y+=size*.45;
        patch(1,3,1,color,q=>.18*t+.18*q,.26,(u,q)=>{
          const w=.22*size*(u*2-1)*Math.sin(q*Math.PI);
          return tuft.clone().lerp(spread,q).addScaledVector(A,w)
            .addScaledVector(up,w*.44+.39*size*Math.sin(q*Math.PI));
        },0);
      }
    }
  }
  beds.forEach(([dx,z,a,b],i)=>{
    const palette=palettes[i],x=X+dx,front=i>5;
    const n=front?10:i<4?19:14;
    for(let j=0;j<n;j++){
      const phi=j*tau/n+Math.sin(j*.32)*.19;
      const p=v(x+a*.53*Math.cos(phi),Y+.536,z+b*.53*Math.sin(phi));
      const size=(.48+r()*.46)*(front?.67:1);
      fern(p,phi-.62,size,rgb(pick([0x33776c,0x356882,0x308481,0x59745f])));
      // Emerging buds at the base, in a darker shade than the fully open flowers.
      const q=add(p,radial(phi,a*.16,.015));
      const top=add(q,radial(phi,.073,.14+size*.31*r()));
      stem([q,q.clone().lerp(top,.6).addScaledVector(up,.037),top],.011,.004,
        0x306a58,.17,3,3,4,.22,0);
      knot(top,.024+r()*.036,pick(palette),.36+.52*r(),3,.17);
    }
  });
  const g=new T.BufferGeometry();
  const put=(name,src,n)=>g.setAttribute(name,new T.Float32BufferAttribute(src,n));
  put('position',positions,3);put('uv',uv,2);put('traits',traits,4);put('dye',dyes,3);
  g.setIndex(full);g.computeVertexNormals();g.computeBoundingSphere();
  const shader=new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{t:clock,randMap:{value:randMap}},
    vertexShader:shaderVS,fragmentShader:shaderFS
  });
  const shrub=new T.Mesh(g,shader);shrub.name='Aerie · starlight cultivars';root.add(shrub);
  const farGeo=new T.BufferGeometry();
  for(const k in g.attributes)farGeo.setAttribute(k,g.attributes[k]);
  farGeo.setIndex(far);farGeo.boundingSphere=g.boundingSphere;
  const low=new T.Mesh(farGeo,shader);low.name='Aerie · distant crowns';root.add(low);

  const dust=new T.ShaderMaterial({
    uniforms:{t:clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec2 q;
      varying vec3 c;
      varying float kind;
      uniform float t;
      attribute vec2 part;
      void main(){
        float id=float(gl_InstanceID)*1.932;
        vec3 p=instanceMatrix[3].xyz;
        kind=part.y;
        float power=part.x;
        float phase=id+t*.91;
        if(kind>.5){
          p.x+=.41*sin(phase*.79)+.17*sin(.47*t+id);
          p.y+=.34*cos(.74*t+id)+.12*sin(t+id);
          p.z+=.49*cos(phase*.61);
          power*=.36+.64*pow(.5+.5*cos(1.03*t+id),3.);
        }else{
          p.x+=.014*sin(t*1.31+p.z*.74+p.x*.43);
          p.z+=.008*cos(p.x*.95-t*1.22);
        }
        vec4 v=modelViewMatrix*vec4(p,1.);
        float size=instanceMatrix[0].x;
        if(kind<.5)v.z+=size*.17;
        v.xy+=position.xy*size;
        q=uv-.5;c=instanceColor*power*smoothstep(.15,.74,-v.z);
        gl_Position=projectionMatrix*v;
      }
    `,
    fragmentShader:`
      varying vec2 q;
      varying vec3 c;
      varying float kind;
      void main(){
        float r=dot(q,q);
        float a=exp(-r*24.);
        if(kind>.5)a=2.15*exp(-r*289.)+.33*exp(-r*31.);
        gl_FragColor=vec4(c,a);
      }
    `
  });
  const spots=new T.InstancedMesh(new T.PlaneGeometry(),dust,lumens.length);
  const data=[],m=new T.Matrix4(),tint=new T.Color();
  lumens.forEach(([p,size,c,power,mode],i)=>{
    spots.setMatrixAt(i,m.makeScale(size,size,size).setPosition(p));
    spots.setColorAt(i,tint.fromArray(c));data.push(power,mode);
  });
  spots.geometry.setAttribute('part',new T.InstancedBufferAttribute(new Float32Array(data),2));
  spots.name='Aerie · luminous pollen';root.add(spots);
  return camera=>{
    const d=g.boundingSphere.center.distanceToSquared(camera.position)*(camera.userData?.lodScale||1)**2;
    shrub.visible=d<42*42;low.visible=!shrub.visible;
    spots.visible=d<55*55;
  };
}


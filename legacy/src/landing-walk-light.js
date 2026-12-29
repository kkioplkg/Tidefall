import * as T from 'three';
import {half,bay} from './landing-walk-plan.js';
import {edge} from './landing-walk-metal.js';

// A repeating bay of the timber deck. The first and last rows are cast
// iron bridge joints. Mill marks, plugged bolts and the copper insets all
// run across individual boards, rather than along the length of the walk.
function cedar(){
  const image=document.createElement('canvas'),w=image.width=512,h=image.height=1024;
  const g=image.getContext('2d');
  let rng=8174;
  const rnd=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296);
  const rect=(x,y,u,v,c)=>{g.fillStyle=c;g.fillRect(x,y,u,v)};
  rect(0,0,w,h,'#1a1520');
  for(let i=0;i<32;i++){
    const y=i*32,f=rnd();
    const a=77+f*28,b=64+f*18,c=65+f*10;
    rect(0,y+1,w,30.5,'rgb('+a+','+b+','+c+')');
    rect(0,y+1,w,1.05,'#efc09555');rect(0,y+29,w,1.95,'#25192177');
    for(let j=0;j<56;j++){
      const x=rnd()*w-34,l=rnd()*234+12,r=y+rnd()*27+2,t=rnd()*2-1;
      g.beginPath();g.moveTo(x,r);
      g.bezierCurveTo(x+l*.25,r+t,x+l*.6,r-t,x+l,r+t*.62);
      g.lineWidth=.39+.88*rnd();
      g.strokeStyle=rnd()>.41?'#30192450':'#deaa7650';g.stroke()
    }
    if(i%7===4)rect(98+Math.floor(300*rnd()),y+1,1.4,30,'#201b25b9');
    for(const x of [45,467]){
      rect(x-.8,y+14.7,3.6,3.3,'#2f2431');
      rect(x,y+14.3,2.1,2.6,'#a9937c')
    }
  }
  for(const x of [0,w]){
    const s=x? -1:1;
    rect(x,0,28*s,h,'#303040');rect(x+s*29,0,2*s,h,'#d6af7d');
    rect(x+s*33,0,1*s,h,'#201b22');
    for(let i=0;i<32;i++)rect(x+7*s,i*32+9,13*s,2.1,'#16131e');
    for(let i=0;i<8;i++)rect(x+s*37,128*i+11,1.7*s,45,'#aa8563')
  }
  for(const y of [0,h]){
    const s=y? -1:1;
    rect(0,y,w,6*s,'#201b24');rect(0,y+5*s,w,2*s,'#96725a');
    for(let j=0;j<14;j++)rect(46+j*32,y+2*s,3.4,2*s,'#bc9b74')
  }
  const t=new T.CanvasTexture(image);
  t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  return t
}

export function floorboards(root,{path,A},street){
  const xyz=[],uv=[],tangent=[],idx=[];
  for(const p of path){
    const i=xyz.length/3;
    for(const d of [-half,half]){
      xyz.push(...edge(p,d,0));uv.push(d,(A-p.s)/bay);
      tangent.push(p.rx,p.rz)
    }
    if(i)idx.push(i-2,i-1,i+1,i-2,i+1,i)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('across',new T.Float32BufferAttribute(tangent,2));g.setIndex(idx);
  const shader=new T.ShaderMaterial({
    side:T.DoubleSide,fog:true,
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),street,planks:{value:cedar()}},
    vertexShader:`
      #include <fog_pars_vertex>
      attribute vec2 across;
      varying vec2 st,dir;
      varying vec3 world;
      void main(){
        st=uv;dir=across;world=position;
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader:`
      #include <fog_pars_fragment>
      varying vec2 st,dir;
      varying vec3 world;
      uniform float street;
      uniform sampler2D planks;
      float sq(float t){return t*t;}
      void main(){
        vec3 wood=texture2D(planks,vec2(.5+st.x/4.2,st.y)).rgb;
        float distanceToEdge=2.1-abs(st.x);
        float a=abs(fract(st.y+.5)-.5)*8.7317;
        float b=abs(fract(st.y+.1666667)-.5)*8.7317;
        float fade=1.-smoothstep(35.,146.,distance(cameraPosition,world));
        float warm=.59/(.53+sq(a*.77)+sq((1.82-st.x)*.64));
        float port=.34/(.45+sq(b*1.28)+sq((1.89+st.x)*1.33));
        vec3 tint=(vec3(1.,.628,.274)*warm+vec3(.57,.85,1.)*port)*street;
        vec3 eye=normalize(cameraPosition-world);
        float gloss=.021*pow(1.-abs(eye.y),2.);
        vec3 sky=vec3(.53,.52,1.)*gloss;
        vec2 n=normalize(dir);
        float lateral=dot(n,eye.xz);
        float along=dot(vec2(n.y,-n.x),eye.xz);
        float streak=1./(1.+sq(lateral*6.+cos(st.y*11.)*.18));
        // The near lanterns skim the grain. Work in distance-along-bridge
        // space so each narrow reflection follows its actual lamp on a turn.
        float slope=1./max(.17,eye.y);
        float crossSlope=lateral*slope;
        float dx=(st.x-2.03)-1.296*crossSlope;
        float ds=(st.y+1.296*along*slope/8.7317);
        float marks=clamp(wood.r*10.-.7,-.34,.58);
        float line=fract(ds+.5)-.5;
        float shine=.38/(1.+sq(dx*4.7+marks)+sq(line*14.));
        dx=st.x+2.03-1.17*crossSlope;
        line=fract(st.y+1.17*along*slope/8.7317+.1666667)-.5;
        float cool=.18/(1.+sq(dx*5.-marks)+sq(line*18.));
        float polish=clamp((1.-abs(eye.y))*(.745+marks),.0,1.);
        vec3 glaze=(shine*vec3(1.,.49,.16)+cool*vec3(.43,.73,1.))*polish;
        vec3 ambient=vec3(.388,.475,.681)+tint*1.52;
        vec3 c=wood*ambient+sky*(.69+streak)+tint*(.026+.036*streak)+glaze*fade*street;
        float post=abs(fract(st.y*3.+.5+.061*distanceToEdge)-.5)*2.91;
        c*=1.-.66*exp(-sq(distanceToEdge*2.5)-sq(post*4.3));
        c*=.38+.62*smoothstep(.03,.49,distanceToEdge);
        gl_FragColor=vec4(c*(.76+.24*fade),1.);
        #include <fog_fragment>
      }`
  });
  const deck=new T.Mesh(g,shader);
  deck.name='Oak sleepers · copper gauge lines';root.add(deck)
}

export function radiance(street){
  const xyz=[],ink=[],q=[],r=[],idx=[];
  function lamp(a,color,radius){
    const i=xyz.length/3;
    for(const v of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      xyz.push(...a);ink.push(...color);q.push(...v);r.push(radius)
    }
    idx.push(i,i+1,i+2,i,i+2,i+3)
  }
  function seal(root){
    const g=new T.BufferGeometry();
    for(const [id,array,n] of [['position',xyz,3],['tint',ink,3],['uv',q,2],['radius',r,1]])g.setAttribute(id,new T.Float32BufferAttribute(array,n));
    g.setIndex(idx);
    const m=new T.Mesh(g,new T.ShaderMaterial({
      uniforms:{street},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`
        attribute vec3 tint;
        attribute float radius;
        uniform float street;
        varying vec3 light;
        varying vec2 offset;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          light=tint*street*smoothstep(.35,1.22,-p.z)*(1.-smoothstep(67.,205.,-p.z));
          p.xy+=uv*radius;p.z+=.064;offset=uv;
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        varying vec3 light;
        varying vec2 offset;
        void main(){
          float q=dot(offset,offset);
          float v=max(0.,1.-q);
          gl_FragColor=vec4(light*(v*v/(1.+34.*q)),1.);
        }`
    }));
    m.name='Frosted lamps · over the channel';root.add(m)
  }
  return {lamp,seal}
}

// The two drinking fountains in front of the hotel. The streams, the
// disturbed surface and the flecks at the fall share the same impact point.
import * as T from 'three';
import {random} from './sky.js';
import {M,P} from './aurora-craft.js';
const {sin,cos,PI}=Math,top=-.715;
const channels=[9.2,15.35];
const surfaceVS=`
 varying vec3 at;
 void main(){at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;
const surfaceFS=`
 varying vec3 at;
 uniform float age,exterior,skyGain;
 uniform sampler2D noiseTex;
 uniform vec3 eye;
 float noise(vec2 uv){return texture2D(noiseTex,uv/256.).y;}
 float sq(float x){return x*x;}
 void main(){
    vec3 v=normalize(eye-at);
    vec2 pt=at.xz;float r=round(pt.x/2.04);
    float z=pt.y<12.?9.2:15.35;float face=z<12.?1.:-1.;
    vec2 fall=vec2(pt.x-r*2.04,pt.y-z-face*.483);
    float l=length(fall),t=age*(1.+abs(r)*.017),a=sin(l*43.-10.83*t);
    vec2 d=pt*vec2(5.,22.)+age*vec2(.3,.723);
    float w=noise(d*1.2+noise(d.yx*.3)*2.);
    vec2 s=vec2(.012*sin(6.11*pt.x+2.*age)+.025*(w-.4),.059*(w-.6));
    s+=.072*a*exp(-3.14*l)*fall/(.028+l)+.028*(vec2(noise(d*3.+w),noise(d.yx*3.-t))-.5);
    vec3 n=normalize(vec3(s.x,1.,s.y));
    vec3 reflected=reflect(-v,n);
    vec3 col=vec3(.097,.229,.262)*(.36+.21*w+.167*a*exp(-3.*l));
    vec2 q=pt*6.04+s*2.;
    float grout=max(abs(fract(q.x)-.5),abs(fract(q.y)-.5));
    col*=1.-.61*smoothstep(.474,.5,grout)*(1.-smoothstep(.026,.23,fwidth(q.y)));
    col+=vec3(.047,.18,.153)*exp(-2.*sq(fall.x))*smoothstep(.01,.57,-fall.y*face);
    float edge=smoothstep(.64,.957,abs(pt.y-z));
    col*=1.-.48*edge;
    vec3 sky=vec3(.206,.261,.402)*(.38+.32*skyGain);
    float k=-(at.z-1.15)/min(-.001,reflected.z);
    vec2 b=at.xy+reflected.xy*k;
    if(k<62.&&abs(b.x)<30.&&b.y<21.){
      vec2 wq=b/vec2(2.863,3.213)-vec2(0.,.23);
      vec2 edge=abs(fract(wq)-.5);
      float band=1.-smoothstep(.21,.32,max(edge.x,edge.y));
      float light=step(.51,noise(floor(wq)*5.21));
      if(b.y<2.6){light=1.;band=1.-smoothstep(.286,.451,edge.x);}
      sky=mix(vec3(.077,.049,.057),mix(vec3(.021,.035,.069),vec3(1.48,.673,.197)*(.63+.37*exterior),light),band);
    }
    vec3 sun=normalize(vec3(.175,.47,-.86));
    float glare=pow(max(.0,dot(reflected,sun)),131.);
    float rim=pow(1.-max(.0,dot(v,n)),3.);
    col=mix(col,sky,.16+.64*rim)+glare*.71;
    col+=vec3(.36,.56,.492)*(.7+.54*w)*exp(-9.*l);
    col+=vec3(.96,.74,.41)*pow(max(.0,sin(w*7.-.7)),10.)*(.12+.78*rim)
      *exp(-4.*sq(fall.x))*(1.-smoothstep(.14,.82,abs(fall.y)));
    gl_FragColor=vec4(col,1.);
 }`;
const jetVS=`
 attribute vec3 line;
 attribute vec3 phase;
 uniform float age;
 varying float flash,coverage;
 varying vec3 tangent,at;
 void main(){
   float u=phase.x,phi=phase.y;
   float t=age+phase.z;
   float bead=sin(28.2*u-8.61*t+3.*phi);
   float w=.0117+.009*u+.0055*bead*u;
   #ifdef SPRAY
     u=fract(phase.x+age*line.y);w=line.z;
     at=position+vec3(sin(phi)*.224*u,line.x*4.*u*(1.-u),cos(phi)*.224*u);

     gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
     gl_PointSize=clamp(w*493./max(.04,gl_Position.w),1.,4.5);
     coverage=1.-u;flash=.78+.222*sin(t*3.4+phi);
     tangent=vec3(0.,1.,0.);
   #else
     float h=line.y,side=line.z;
     float height=h*4.*u*(1.-u)+.199*(1.-u);
     tangent=normalize(vec3(.0,h*4.*(1.-2.*u)-.199,side));
     vec3 p=vec3(cos(phi),-sin(phi)*tangent.z,sin(phi)*tangent.y);
     at=position+vec3(.007*u*sin(7.*t+22.*u),height,side*(u-.517))+w*p;
     flash=.34+.34*p.z+.223*bead+.091*sin(72.*u-13.4*t);
     coverage=.84;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(at,1.);
   #endif
 }`;
const jetFS=`
 varying float flash,coverage;
 varying vec3 tangent,at;
 uniform float skyGain;
 uniform vec3 eye;
 void main(){
  float alpha=coverage;
  #ifdef SPRAY
   alpha*=1.-smoothstep(.29,.51,length(gl_PointCoord-.5));
  #endif
  vec3 v=normalize(eye-at);
  float sparkle=pow(max(.0,1.-abs(dot(tangent,v)-.13)),9.);
  vec3 c=mix(vec3(.097,.252,.256),vec3(1.,.914,.698),flash);
  gl_FragColor=vec4(c*(.57+.13*skyGain+sparkle*.61),min(.93,alpha*(.67+flash*.43)));
 }`;
export function fountains(parent,kit){
 const r=random(2185);
 const walls=kit.batch(parent);
 const jet={p:[],l:[],q:[],i:[]},spray={p:[],l:[],q:[]};
 const positions=[],indices=[];
 function stone(z,s){
    for(let i=-5;i<=5;i++){
       if(!i)continue;
       const x=Math.sign(i)*(1.555+(Math.abs(i)-.5)*1.067);
       walls.box(x,-.727,z+s*.991,1.063,.154,.195,i%3?0x978270:0xab9b84,M.stone);
       walls.box(x,-.786,z+s*1.081,1.052,.024,.036,P.brass,M.brass);
       walls.box(x,-.856,z+s*1.025,1.064,.114,.106,0x304747,M.stone);
       walls.box(x,-1.061,z+s*1.096,1.063,.286,.133,0x665a56,M.stone)
    }
    for(const a of [-1,1]){
      walls.box(a*4.224,-.947,z+s*1.161,5.331,.031,.022,P.brass,M.brass);
      walls.box(a*4.224,-.888,z+s*1.169,5.352,.016,.016,0xfcd78c,M.local,.407);
    }
    for(const x of [6.86,1.591]){
      const u=x>3?1:-1;
      walls.box(s*x,-.737,z,.18,.15,2.16,0xb18a61,M.stone);
      walls.box(s*(x+.093*u),-.921,z,.149,.388,2.245,0x5f5954,M.stone);
      for(const a of [-1,1])walls.box(s*x,-.673,z+a*.976,.124,.083,.118,P.bright,M.brass)
    }
 }
 for(const z of channels){
    for(const a of [-1,1])stone(z,a);
    const sign=z<12?1:-1;
    for(const edge of [-6.81,1.634]){
      const j=positions.length/3;
      for(const x of [edge,edge+5.176])for(const v of [-.92,.92])positions.push(x,top,z+v);
      indices.push(j,j+1,j+2,j+1,j+3,j+2)
    }
    for(let i=-3;i<=3;i++){
       if(i===0)continue;
       const x=i*2.04,s=z-sign*.517,h=.483-.073*Math.abs(i)+.013*sin(x*7.);
       walls.cyl(x,top+.026,s,.244,.094,0x385857,M.stone,1,.212,24);
       walls.cyl(x,top+.097,s,.213,.056,0x968253,M.brass,1,.158,24);
       walls.cyl(x,top+.141,s,.148,.066,P.deep,M.copper,1,.067);
       walls.cyl(x,top+.176,s,.066,.059,P.bright,M.brass);
       walls.hoop(x,top+.079,s,.201,.013,0xffda8c,M.local,.691,[PI/2,0,0]);
       for(let k=0;k<15;k++){
          let a=k*2*PI/15;
          walls.box(x+.105*sin(a),top+.143,s+.105*cos(a),.018,.018,.093,P.bright,M.brass,1,[0,a,.012])
       }
       const cols=7,run=29,off=jet.p.length/3;
       for(let k=0;k<=run;k++)for(let n=0;n<cols;n++){
          jet.p.push(x,top,z);jet.l.push(x,h,sign);jet.q.push(k/run,n*2*PI/cols,x);
          const a=off+k*cols+n,b=off+k*cols+(n+1)%cols;
          if(k<run)jet.i.push(a,a+cols,b,b,a+cols,b+cols)
       }
       for(let j=0;j<34;j++){
          spray.p.push(x,top+.003,z+sign*.483);
          spray.l.push(.027+r()**3*.107,4+r(),.008+r()*.012);
          spray.q.push(r(),r()*PI*2,r()*17)
       }
    }
 }
 walls.end('Twin rills · travertine and oxidised copper');
 function stream(data,spray){
   const g=new T.BufferGeometry();
   for(const [name,v] of [['position',data.p],['line',data.l],['phase',data.q]])g.setAttribute(name,new T.Float32BufferAttribute(v,3));
   if(data.i)g.setIndex(data.i);
   const m=new T.ShaderMaterial({uniforms:kit.uniforms,vertexShader:jetVS,fragmentShader:jetFS,transparent:true,depthWrite:false,
     side:T.DoubleSide,defines:spray?{SPRAY:1}:{}});
   const o=spray?new T.Points(g,m):new T.Mesh(g,m);
   o.name=spray?'Foam':'Arcs';o.renderOrder=2;parent.add(o)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(indices);
 const water=new T.Mesh(g,new T.ShaderMaterial({uniforms:kit.uniforms,vertexShader:surfaceVS,fragmentShader:surfaceFS}));
 water.name='Reflections in the square';parent.add(water);
 stream(jet,false);stream(spray,true)
}

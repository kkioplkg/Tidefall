import * as T from 'three';
import {M,P} from './aurora-craft.js';
import {bay,storey,ledge} from './aurora-plan.js';

const {PI,sin,cos}=Math;
export function apertures(shell,kit,lamp){
 const f=kit.batch(shell), {box,rod,cyl,ball}=f;
 const outside=1.235;
 // Limestone window surrounds stay in both levels of detail. The two side
 // lights have a narrower meeting rail than the open French casements.
 for(let i=-1;i<=1;i++){
   const u=bay+i*2.445;
   const z=outside;
   box(u,14.212,z,1.85,.111,.313,0x997356,0,.84);
   box(u,14.126,z,1.74,.079,.226,0x45332a,1,.91);
   for(const side of [-1,1]){
     const a=u+side*.75;
     box(a,14.96,z,.118,1.537,.155,0xad8864,0,.791);
     box(a+side*.067,14.952,z+.071,.031,1.57,.029,P.oxide,2);
     box(a,15.737,z,.183,.141,.23,P.base,14);
     box(a,15.787,z,.224,.049,.235,P.brass,2);
     if(i){
        box(u+side*.317,15.016,1.224,.032,1.425,.042,P.base,1);
        box(u+side*.323,15.015,1.251,.008,1.42,.012,P.bright,2)
     }
   }
   const arc=j=>[u+.76*cos(j*PI/24),15.745+.618*sin(j*PI/24),1.255];
   for(let j=0;j<24;j++){
      rod(arc(j),arc(j+1),.074,0xa58b69,0,.68,7);
      const a=arc(j),b=arc(j+1);a[2]=b[2]=1.333;rod(a,b,.011,P.bright,2,1,6);
   }
   box(u,16.361,z+.049,.186,.205,.17,0xb28d60,14);
   if(i){
     box(u,15.015,1.254,.056,1.41,.032,P.base,1);
     box(u,15.011,1.258,1.388,.045,.036,P.base,1)
   }
 }
 // Exterior cap and the stylobate. Nothing spans the open sight line.
 for(const sign of [-1,1])box(bay+3.753*sign,15.096,1.11,.53,2.949,.087,P.base,14);
 box(bay,13.955,1.151,7.632,.555,.102,0x574336,14,1.1);
 box(bay,14.091,1.178,7.984,.104,.166,P.oxide,1);
 box(bay,16.522,1.124,7.986,.219,.129,0x574336,14);
 f.end('Hotel · three arched reveals');
 const distant=new T.Group();shell.add(distant);
 const b=kit.batch(distant);
 b.box(bay,15.027,.594,8,.25,.111,P.base,0);
 b.box(bay,16.385,.981,7.75,.197,.244,P.base,1);
 for(let s=-1;s<=1;s++){
   const x=bay+s*2.445;
   b.box(x,15.28,.104,2.427,2.514,.128,s?0xf4ad68:0xffdb87,M.shade,s?.262:.863);
   b.box(x,14.052,.814,2.43,.412,.131,0x463433);
   for(const a of [-1,1]){
     b.box(x+a*.952,15.209,1.108,.457,2.385,.211,0x634735,0,.963);
     b.box(x+a*.53,15.234,.723,.206,2.03,.167,P.olive,7);
   }
   b.box(x,15.713,1.127,1.43,.055,.062,P.wood,1);
   if(!s){
     b.box(x,14.551,.46,1.44,.169,.81,P.base,1);
     b.cyl(x+.287,14.796,.55,.119,.16,0xffdaa1,M.shade,4.15,.086,10);
     b.cyl(x+.287,14.68,.55,.013,.167,P.brass,2);
     for(const a of [-1,1])b.box(x+a*.42,15.191,.862,.05,1.873,.053,P.base,1)
   }
 }
 b.end('Dining room · street silhouette');
 const bloom=new T.Mesh(new T.PlaneGeometry(7.45,7.45),new T.ShaderMaterial({
   uniforms:{gain:{value:0}},vertexShader:`
      varying vec2 lens;void main(){lens=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`
      varying vec2 lens;uniform float gain;
      void main(){float r=length(lens);float b=exp(-r*r*6.3)*(1.-smoothstep(.51,1.,r));gl_FragColor=vec4(vec3(1.,.496,.111)*b*gain,1.);}`,
   depthWrite:false,transparent:true,blending:T.AdditiveBlending
 }));
 bloom.name='Hotel · luminous aperture';bloom.position.set(bay,15.218,1.47);shell.add(bloom);
 return (d,z)=>{
    distant.visible=d>=41;
    bloom.visible=z>1.19&&d>7;
    bloom.material.uniforms.gain.value=lamp.value*(.072+.263*T.MathUtils.smoothstep(d,37,192));
 }
}

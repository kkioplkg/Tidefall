// Small brass outlets on the planted side of each pool. Two bridges
// of water crest in each crescent. The outer pair seen from the wheel
// reports the side pressure so a visitor knows when to look west or east.
import * as T from 'three';
import {lit,metal,brass,light,tin,ink,copper,either} from './north-engine.js';
import {datum} from './north-plan.js';
import {fans,rim,shells} from './mist-plan.js';
const {hypot}=Math;
export function spouts(kit,h,d){
 const src=[],dst=[],param=[],idx=[],col=[];
 const locations=[];
 for(let j=0;j<shells.length;j++){
    const bank=shells[j][0];
    for(let s of either){
       const q=(bank===0&&(j===0||j===3))?(j===3?1:2):bank;
       const inkColor=fans[q][4];
       const t=.489+s*(j%2?.231:.207);
       const [ax,az]=rim(j,t,.79),[x,z]=rim(j,t,.455);
       const [X,Z]=rim(j,t-s*.136,.204),l=hypot(x-ax,z-az),U=(x-ax)/l,V=(z-az)/l;
       const a=datum+.536;
       const advance=(k,w,H)=>[x+U*k-V*w,a+H,z+V*k+U*w];
       const glo=lit(inkColor,1.181);
       h.trim(advance(-l,0,-.071),advance(-.106,0,-.071),.148,copper);
       h.cylinder(x,a-.122,z,.113,.391,copper,metal,10);
       h.cylinder(x,a-.048,z,.148,.132,ink,metal,10);
       h.cylinder(x,a+.049,z,.135,.072,brass,metal,10);
       h.cylinder(x,a+.091,z,.089,.036,tin,metal,10);
       h.cylinder(x,a+.114,z,.063,.019,glo,light,10);
       for(let i of either){
          const b=advance(-.374,.052*i,.064),c=advance(-.259,.161*i,.101);
          d.tri(b,c,advance(-.007,.069*i,-.004),0x477666,metal);
          d.trim(c,advance(-.041,.061*i,.033),.026,brass)
       }
       locations.push({from:[x,a+.117,z],to:[X,datum+.239,Z],q,bank,j});
       const tone=new T.Color(inkColor);
       const grid=(k,m,n)=>{
          const b=src.length/3;
          for(let v=0;v<=n;v++)for(let u=0;u<=m;u++){
             const i=b+v*(m+1)+u;
             src.push(x,a+.116,z);dst.push(X,datum+.238,Z);
             param.push(u/m,v/n,k,q);
             col.push(tone.r,tone.g,tone.b,j+s*.374);
             if(u&&v)idx.push(i-m-2,i-m-1,i,i,i-1,i-m-2)
          }
       };
       grid(0,6,14);grid(1,15,1);
    }
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(src,3));
 geom.setAttribute('end',new T.Float32BufferAttribute(dst,3));
 geom.setAttribute('nozzle',new T.Float32BufferAttribute(param,4));
 geom.setAttribute('shade',new T.Float32BufferAttribute(col,4));
 geom.setIndex(idx);geom.computeBoundingSphere();geom.boundingSphere.radius+=3.44;
 const material=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,
   uniforms:{clock:kit.uniforms.time,pressure:{value:kit.api.rain.pressure}},
   vertexShader:`
    uniform float clock;
    uniform vec3 pressure;
    attribute vec3 end;
    attribute vec4 nozzle,shade;
    varying vec4 color;
    varying vec3 facing,view;
    varying vec4 shape;
    void main(){
       float u=nozzle.x*6.2831853,v=nozzle.y,p=pressure[int(nozzle.w)];
       vec3 a=end-position;
       vec3 B=normalize(vec3(a.z,0.,-a.x));
       float crest=(.733+.332*sin(2.41*clock+.39*shade.w)+.097*sin(clock*4.81+shade.w))*p;
       vec3 T=normalize(a+vec3(0.,4.*crest*(1.-2.*v),0.));
       float r=(.033+.021*p)*(.977-.361*v+.119*sin(18.*v-12.3*clock+shade.w));
       vec3 N=B*cos(u)+cross(B,T)*sin(u);
       float water=p*(.46+.54*p);
       vec3 P=mix(position,end,v)+vec3(0.,4.*crest*v*(1.-v),0.)+r*N;
       if(nozzle.z>.5){
          float phase=fract(clock*1.88+shade.w);
          N=vec3(cos(u),0.,sin(u));
          P=end+N*(.052+.136*phase+.036*v)+vec3(0.,.012+.027*v*(1.-phase),0.);
          water*=1.-phase;
       }
       color=vec4(shade.rgb,smoothstep(.002,.135,water));
       shape=vec4(v,water,nozzle.z,shade.w);
       facing=N;view=cameraPosition-P;
       gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,
   fragmentShader:`
    uniform float clock;
    varying vec4 color,shape;
    varying vec3 facing,view;
    void main(){
      float edge=1.-abs(dot(normalize(view),normalize(facing)));
      float pulse=.5+.5*sin(27.*shape.x-18.*clock+shape.w);
      float sparkle=pow(max(.0,pulse),7.);
      vec3 c=color.rgb*(.513+.789*edge+.288*shape.y)+vec3(.14,.267,.361)*(.47+sparkle+edge);
      if(shape.z>.5)c=color.rgb*1.671;
      gl_FragColor=vec4(c,color.a*(.53+.328*edge+.149*pulse)*(.414+.586*shape.y));
    }`});
 const mesh=new T.Mesh(geom,material);mesh.name='Rain garden · vaulted springs';
 mesh.renderOrder=6;mesh.userData.animated=true;
 kit.group.add(mesh);
 const rain=kit.api.rain;
 rain.springs={locations,mesh};
 mesh.visible=false;
}

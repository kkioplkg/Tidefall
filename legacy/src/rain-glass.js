// Water is emitted at the six chain heads under each collector. Each head
// has a curved sheet around the chain, a crown above the drain and rings on
// the still surface of the cistern. No screen-space particles.
import * as T from 'three';
import {datum as y} from './north-plan.js';
const {sin,cos,PI}=Math;

export function pouring(kit,tanks){
   const pos=[],dim=[],dye=[],indices=[];
   function grid(u,v,vertex){
      const offset=pos.length/3;
      for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){
         const k=offset+(u+1)*j+i;
         vertex(i/u,j/v);
         if(j&&i)indices.push(k-u-2,k-1,k,k,k-u-1,k-u-2)
      }
   }
   for(const [id,{x,z,R,H,glow,n}] of tanks.entries()){
      const c=new T.Color(glow);
      const outlet=H-.387;
      const ink=(p,kind,u,v,k)=>{
          pos.push(...p);dim.push(kind,u,v,id);
          dye.push(c.r,c.g,c.b,k)
      };
      // The float is read through the six narrow windows of the hub.
      grid(24,1,(u,v)=>{
          const a=2*PI*u;
          ink([x+.457*sin(a),y+.71+(H-1.252)*v,z+.457*cos(a)],0,u,v,id)
      });
      for(let j=0;j<n;j+=2){
          const a=2*PI*j/n+id*.113;
          const X=x+R*.743*sin(a),Z=z+R*.743*cos(a),seed=.673*j+id*3.76;
          // Parabolic spacing inserts more vertices near the chain head.
          grid(7,14,(u,v)=>ink([X,y+outlet-(outlet-.849)*v*v,Z],1,u,v,seed));
          // A short lip splays the jet as it breaks against the brass drain.
          grid(18,4,(u,v)=>ink([X,y+.865,Z],2,u,v,seed));
          const D=Math.min(.923,.24*R-.122);
          grid(1,1,(u,v)=>ink([X+D*(2*u-1),y+.707,Z+D*(2*v-1)],3,u,v,seed))
      }
   }
   const g=new T.BufferGeometry();
   for(const [key,data,n]of [['position',pos,3],['outflowData',dim,4],['hue',dye,4]])g.setAttribute(key,new T.Float32BufferAttribute(data,n));
   g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();
   g.boundingSphere.radius+=1.3;
   const mat=new T.ShaderMaterial({
     uniforms:{clock:kit.uniforms.time,pressure:{value:kit.api.rain.pressure}},
     side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,
     vertexShader:`
     uniform float clock;uniform vec3 pressure;
     attribute vec4 outflowData,hue;
     varying vec3 normalW,eye,tint;
     varying vec4 param;
     varying float seed;
     void main(){
        float k=outflowData.x,u=outflowData.y,v=outflowData.z,level=pressure[int(outflowData.w)];
        tint=hue.rgb;seed=hue.w;
        float alpha=u*6.283185307;
        normalW=vec3(sin(alpha),0.,cos(alpha));
        vec3 p=position;
        if(k==1.){
           float r=mix(.041,.164-.058*v,level);
           float x=clock*8.31+seed*17.-v*9.8;
           r*=.978+.16*sin(x+4.*alpha)+.119*cos(x*1.94-alpha*3.);
           p.xz+=normalW.xz*r;
           p.xz+=.039*sin(v*3.1416)*vec2(sin(x*.62+v),cos(v*17.-clock*3.92+seed));
        }
        if(k==2.){
           float crest=.58+.2*sin(5.*alpha+seed+clock*4.64)+.16*sin(7.*alpha-7.18*clock);
           p.xz+=normalW.xz*(.106+(.258+.204*crest)*v);
           p.y+=v*(1.-v)*1.07*crest*level-.157*v*v;
        }
        if(k==3.)normalW=vec3(0.,1.,0.);
        eye=cameraPosition-p;
        param=vec4(k,u,v,level);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
     }`,
     fragmentShader:`
     uniform float clock;
     varying vec3 normalW,eye,tint;
     varying vec4 param;
     varying float seed;
     float sq(float x){return x*x;}
     float ridge(float x,float w){return 1.-smoothstep(w,w+max(fwidth(x),.002),abs(x));}
     void main(){
        float k=param.x,u=param.y,v=param.z,level=param.w;
        vec3 V=normalize(eye),N=normalize(normalW);
        float edge=1.-abs(dot(N,V));
        float a=u*6.2831853;
        float t=clock+seed;
        vec3 pearl=mix(tint,vec3(.792,1.,.91),.54);
        if(k==0.){
           float f=.29+.592*level+.007*sin(a*4.+t*3.13)+.005*sin(a*2.-t*4.7);
           float fill=1.-smoothstep(f-.007,f+.008,v);
           float slat=sin(8.*a+v*.43)*.13;
           float shine=pow(max(0.,cos(a*3.+v*.012-.85)),18.);
           float glint=sin(125.*v-9.*t+sin(5.*a+t*.73)*2.4);
           vec3 color=tint*(.058+.061*edge+.195*sq(edge)+fill*(.367+.155*level+.072*glint+slat));
           color+=pearl*(.047+.227*shine+.051*sq(edge)+1.799*ridge(f-v,.0034));
           gl_FragColor=vec4(color,gl_FrontFacing?.873:.244);return;
        }
        float gain=smoothstep(.027,.297,level);
        if(gain<.002)discard;
        if(k<2.5){
           // A downward ripple runs faster as the individual rivulets merge.
           float q=k==1.?v*33.-clock*22.6+seed:clock*7.+v*8.;
           float w=.5+.5*sin(5.*a+q*.411+sin(q+3.*a));
           float glint=pow(w,6.);
           float broken=.66+.34*cos(a*11.+q*2.);
           float strength=.32+.461*level+.673*sq(edge);
           vec3 c=mix(tint,pearl,.196+.475*glint)*strength+.021;
           c+=pearl*(1.22*glint*broken+(k==2.?.31:.0));
           float opacity=clamp(.14+.28*sq(edge)+.13*broken+.267*glint,0.,1.);
           if(k==1.)opacity*=smoothstep(-.04,.263,level-v*.291);
           else opacity*=smoothstep(.24,.62,level)*(1.-.65*v);
           gl_FragColor=vec4(c,gain*opacity);
        }else{
           float x=length(param.yz*2.-1.);
           float envelope=smoothstep(.26,.517,x)*(1.-smoothstep(.694,1.,x));
           float glints=cos(x*32.38-t*7.58);
           float ring=pow(max(0.,glints),6.)+.261*pow(max(0.,-glints),3.);
           float alpha=envelope*ring*(.631+.27*level);
           gl_FragColor=vec4(mix(tint,pearl,.671)*(.733+.582*edge),alpha*gain);
        }
     }`
   });
   const mesh=new T.Mesh(g,mat);mesh.name='Rainfall · calibrated glass and drain currents';
   mesh.userData.animated=true;mesh.renderOrder=3;kit.group.add(mesh);
   return mesh
}

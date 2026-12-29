// Each reach is a curved pool in world space. The falling water is a
// continuous free nappe. The thin long streaks accelerate on the way down.
import * as T from 'three';
import {levels,slateBack,spill} from './upper-water-plan.js';
import {Press} from './north-engine.js';
const {sin,cos}=Math;
export function upperWater(kit){
 const g=new Press(),streams=[];
 function grid(w,n,get,col,k){
   for(let i=0;i<=n;i++)for(let j=0;j<=w;j++){
      const u=j/w,v=i/n;
      const id=g.point(get(u,v),col,k,u,v);
      const a=id-w-1;
      if(j&&i)g.f.push(a-1,a,id-1,id-1,a,id)
   }
 }
 for(const A of levels){
    const j=A.i;
    // A sheet reaches the wall below the next, smaller pond.
    const back=j===levels.length-1?()=>slateBack+.184:levels[j+1].edge;
    grid(96,3,(u,v)=>{
       const x=A.u+u*(A.v-A.u),a=A.edge(x)+.073,b=back(x)-.211;
       return [x,A.y+.012,a+(b-a)*v]
    },[A.channel,A.width,j],0);
    if(!j)continue;
    const B=levels[j-1];
    grid(36,8,(u,v)=>spill(j,u,v),[j,0,0],1);
    // Crest, landing foam, blue depth and dark break between lips.
    grid(36,2,(u,f)=>{
       const [x,,z]=spill(j,u,0);return [x,A.y+.041,z-f*.786]
    },[j,0,0],2);
    grid(36,5,(u,f)=>{
       const [x,,z]=spill(j,u,1);
       return [x+(u-.5)*f*1.153,B.y+.046+.054*sin(f*3.14),z+f*(1.587+.329*cos(u*27.577+j))-.26]
    },[j,0,0],3);
    streams.push({from:spill(j,.5,0),to:spill(j,.5,1)});
 }
 const material=new T.ShaderMaterial({
   side:T.DoubleSide,
   uniforms:{clock:kit.uniforms.time,pressure:{value:kit.api.rain.pressure}},
   vertexShader:`
     attribute vec4 tintSlot;
     varying vec4 info;
     varying vec3 world;
     varying vec2 st;
     void main(){
       info=tintSlot;world=position;st=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
   fragmentShader:`
    uniform float clock;
    uniform vec3 pressure;
    varying vec4 info;
    varying vec3 world;
    varying vec2 st;
    float rand(vec2 p){
      vec3 f=fract(vec3(p.xyx)*vec3(.1098,.1533,.1371));
      f+=dot(f,f.yzx+19.18);
      return fract((f.x+f.y)*f.z);
    }
    float noise2(vec2 uv){
      vec2 a=floor(uv),b=fract(uv);
      b=b*b*(3.-2.*b);
      return mix(mix(rand(a),rand(a+vec2(1.,0.)),b.x),mix(rand(a+vec2(0.,1.)),rand(a+1.),b.x),b.y);
    }
    float thread(float u,float w){
       float aa=max(.008,fwidth(u));
       return (1.-smoothstep(w-aa,w+aa,abs(fract(u)-.5)))*(1.-smoothstep(.18,.7,aa));
    }
    void main(){
       vec3 p=world,V=cameraPosition-p;
       float d=length(V);V/=max(d,.001);
       float v=st.y,u=st.x,t=clock,k=info.w;
       float a=dot(pressure,vec3(.58,.26,.16));
       float w=noise2(vec2(p.x*1.38,p.z*3.4-t*1.02));
       float fine=noise2(vec2(p.x*3.32,p.z*13.4-2.03*t));
       vec3 c=vec3(0.);
       if(k<.5){
          // The amber marks reflected here follow each edge of the channel.
          // No screen sampling: moving the camera cannot dislodge the current.
          float off=(p.x-info.x)/info.y;
          float spill=1.-smoothstep(.372,.71,abs(off+.047*w));
          float line=thread(p.z*.726-t*.62+w*.46,.046)*(.41+.59*w);
          float edge=pow(max(0.,1.-abs(abs(off)-.509+(w-.5)*.315)*4.),4.);
          float glint=pow(max(0.,1.-abs(abs(off)-.728+(fine-.5)*.351)*3.),6.);
          c=mix(vec3(.0041,.023,.035),vec3(.013,.117,.134),spill*(.592+.327*fine));
          c+=vec3(.084,.187,.237)*spill*(line*.38+pow(w,5.)*.84);
          c+=vec3(.05,.084,.117)*pow(1.-abs(V.y),3.)*(.61+w*.43);
          c+=vec3(.83,.336,.091)*edge*(.271+fine*.38);
          c+=vec3(.104,.317,.272)*glint*w;
          c+=vec3(.072,.088,.172)*pow(fine,4.);
          c*=.64+.36*smoothstep(0.,.47,1.-v);
       }else{
          float sweep=v*.78+v*v*.283-t*1.224;
          float twist=noise2(vec2(p.x*1.91,sweep*2.12+info.x));
          float f=noise2(vec2(p.x*3.873+info.x+twist*.776,sweep*2.457));
          float b=noise2(vec2(p.x*11.71+twist*1.22,sweep*4.871));
          float foam=noise2(vec2(p.x*1.517,v*4.834-t*1.278));
          float wet=.086+.483*f+.282*b+.146*foam;
          float lines=noise2(vec2(p.x*17.75+.811*twist,sweep*3.86))-.5;
          float mid=smoothstep(.002,.063,min(u,1.-u));
          float spark=smoothstep(.638,.92,f)*smoothstep(.421,.97,b)*(.572+.317*foam);
          float ice=smoothstep(.52,.898,twist+.235*f+.138*lines);
          if(k<1.5){
            float bend=pow(1.-v,7.)+pow(v,5.);
            float depth=.113+.613*wet+.118*ice+.214*lines;
            c=mix(vec3(.004,.052,.102),vec3(.126,.34,.457),depth);
            c+=vec3(.47,.68,.746)*(.162*spark+.381*bend*wet+.218*ice*(b*.5+.53));
            c+=vec3(.036,.134,.164)*(.641+a)*(.56*f+.38*lines);
            c*=.574+.426*mid;
          }else if(k<2.5){
            c=mix(vec3(.023,.117,.128),vec3(.269,.782,.771),wet*max(0.,1.-v));
          }else{
            c=mix(vec3(.013,.096,.121), vec3(.263,.641,.661),smoothstep(.023,.697,foam*.974+.479-.998*v)*wet);
            c+=vec3(.614,.776,.862)*max(0.,1.-v)*pow(f,3.);
          }
          c*=.777+.038*info.x+.236*a;
       }
       c=mix(c,vec3(.082,.074,.147),1.-exp(-.00088*d));
       gl_FragColor=vec4(c,1.);
    }`
 });
 const mesh=kit.add(g,'Upper garden · falling sheets and six pools',Infinity,false,{moving:true,shader:material});
 return {mesh,streams}
}

import * as T from 'three';
import {Casting} from './meridian-brass.js';
import {noise} from './sky.js';
import {transfers} from './nursery-type.js';

// The old houses face the square, opposite the river. Positive local z is
// toward the customer. The pavement boundary is z=1.12 in this frame.
export const X=-148.9,Y=4.6,Z=-395.46;
export const teal=0x145153,dark=0x112f39,iron=0x17202b,glaze=0x2e6671,copper=0xa76d49,brass=0xd3a163,
 patina=0x497573,walnut=0x572d27,lime=0xc3c675,clay=0x9f4934,burgundy=0x8b2e42,rose=0xff7773,pale=0xffcf83,
 ivory=0xffedc1,pearl=0xd7ded4,ice=0x9af6f0,cyan=0x5be2e0,mint=0x7ef6b7,leaf=0x32765b;
export const flat=1,metal=2,wood=3,ceramic=4,cloth=5,tile=6,print=7,glass=8,plant=9,petal=10,
 bark=11,blade=12,light=13,shade=14,ink=15,water=16,porcelain=17,grill=18,filament=19;
export const S=[-1,1],tau=Math.PI*2, PI=Math.PI;
const {hypot,cos,sin}=Math;
export const mix=(x,y,v)=>x+(y-x)*v;
export const lerp=(a,b,v)=>a.map((x,i)=>mix(x,b[i],v));
export const nudge=(a,x,y,z)=>[a[0]+x,a[1]+y,a[2]+z];
export const bright=(c,g=1)=>new T.Color(c).multiplyScalar(g).toArray();
export const lamp=(c,g=1)=>bright(c,g);
export class Mill extends Casting{
  // A strip with true rectangular ends. Both ends are supported at different
  // elevations, allowing roof rafters, channels and tapered I-flanges.
  beam(a,b,w,d,c,k=metal){
    const v=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize();
    const u=new T.Vector3(0,0,1);if(Math.abs(v.z)>.999)u.set(0,1,0);
    const r=u.clone().cross(v).normalize(),s=v.clone().cross(r);
    r.multiplyScalar(w*.5);s.multiplyScalar(d*.5);
    const end=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>new T.Vector3(...p).addScaledVector(r,x).addScaledVector(s,y).toArray());
    const P=end(a),Q=end(b);
    this.q(...P,c,k);this.q(...Q,c,k);
    for(let i=0;i<4;i++){const j=(i+1)%4;this.q(P[i],P[j],Q[j],Q[i],c,k)}
  }
  profile(x,y,z,w,h,d,c,k=metal,yaw=0){
    const a=cos(yaw)*w*.5,b=sin(yaw)*w*.5;
    const u=sin(yaw)*d*.5,v=cos(yaw)*d*.5;
    const pts=e=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([p,q])=>[x+p*a+q*u,y+e*h*.5,z-p*b+q*v]);
    const U=pts(1),D=pts(-1);this.q(...U,c,k);this.q(...D,c,k);
    for(let i=0;i<4;i++){const j=(i+1)%4;this.q(D[i],D[j],U[j],U[i],c,k)}
  }
  pipe(points,r,c,k=metal,n=12,sides=6,r2=r){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const frame=curve.computeFrenetFrames(n,false);
    this.skin(Array.from({length:n+1},(_,i)=>{
      const v=i/n,P=curve.getPointAt(v),R=mix(r,r2,v);
      return Array.from({length:sides+1},(_,j)=>{const a=j*tau/sides;
       return P.clone().addScaledVector(frame.normals[i],R*cos(a)).addScaledVector(frame.binormals[i],R*sin(a)).toArray()})
    }),c,k)
  }
  // Signs have their own atlas. All joinery and display glass are geometry.
  sign(id,x,y,z,w,h,gain=1,angle=0,cut=false){
    const [left,top,width,height]=transfers[id];
    const a=this.v.length/3;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      this.point([x+(u-.5)*w*cos(angle),y+(v-.5)*h,z-(u-.5)*w*sin(angle)],
          [gain,gain,gain],cut?ink:print,(left+2+u*(width-4))/2048,1-(top+2+(1-v)*(height-4))/2048)
    }
    this.f.push(a,a+1,a+2,a,a+2,a+3);
  }
  // Curved solid trim along a shallow arch, with actual reveals.
  fan(x,y,z,r,h,t,d,c,k=metal,start=0,end=PI,n=32){
    const p=(a,t,d)=>[x+(r+t)*cos(a),y+(h+t)*sin(a),z+d];
    for(let i=0;i<n;i++){
      const a=mix(start,end,i/n),b=mix(start,end,(i+1)/n);
      for(const s of S){
        const e=s*d*.5;t=Math.abs(t);
        this.q(p(a,0,e),p(b,0,e),p(b,t,e),p(a,t,e),c,k);
        const l=s===1?t:0;
        this.q(p(a,l,-e),p(b,l,-e),p(b,l,e),p(a,l,e),c,k)
      }
    }
  }
}
const vertex=`
 attribute vec4 tintSlot;
 attribute vec3 mechanism;
 uniform float minute;
 uniform vec4 tide;
 uniform vec4 life;
 varying vec4 coat;
 varying vec3 p,n,program;
 varying vec2 st;
 void main(){
   vec3 a=position;
   coat=tintSlot;
   program=mechanism;
   float slot=coat.w;
   st=uv;
   if(slot==9.||slot==10.||slot==19.){
     float wind=sin(a.x*.9+a.y*1.4+minute*.95)+.34*cos(minute*1.7+a.z*3.3);
     if(slot==9.)a.xz+=mechanism.x*vec2(wind,.65*sin(minute*.94+a.y));
     else{
       float rank=floor(st.y*.5)/256.;
       st.y=mod(st.y,2.);
       float open=smoothstep(rank,rank+.29,life.w<0.?tide.x:life.w);
       a+=mechanism*(1.-open);
       a.x+=wind*.013;
       program.x=open;
     }
   }
   if(life.w>=0.){
     // Both leaves and stem unfurl out from a fixed soil line. Each pot has
     // its own clock, including in the still camera and on a later visit.
     float h=max(0.,a.y-1.32);
     float grow=life.x;
     float sweep=(1.-grow)*grow*h;
     a.xz=life.yz+(a.xz-life.yz)*(.031+.969*grow)+sweep*vec2(.59*cos(h*4.2+grow*6.28),.344);
     a.y=1.32+h*grow;
   }
   vec4 world=modelMatrix*vec4(a,1.);
   p=vec3(-148.9-world.x,world.y-4.6,-395.46-world.z);
   n=(mat3(modelMatrix)*normal)*vec3(-1.,1.,-1.);
   gl_Position=projectionMatrix*viewMatrix*world;
 }`;
const fragment=noise+`
 varying vec4 coat;
 varying vec3 p,n,program;
 varying vec2 st;
 uniform sampler2D type;
 uniform vec4 tide;
 uniform float minute;
 uniform vec3 eye;
 float pool(vec3 d){return 1./(1.+dot(d,d));}
 float line(float v,float s){return 1.-smoothstep(0.,s,abs(v));}
 void main(){
   int k=int(coat.w+.03);
   vec3 base=coat.rgb;
   if(k==7||k==15){
     vec4 sign=texture2D(type,st);
     if(k==15&&sign.a<.135)discard;
     gl_FragColor=vec4(base*sign.rgb*(k==15?min(1.,sign.a*2.41):1.),1.);return;
   }
   if(k==13||k==19){
     float u=k==19?.13+program.x*1.89:1.;
     if(k==13&&program.y>1.5)u=.24+1.32*smoothstep(program.z,program.z+.16,tide.x);
     gl_FragColor=vec4(base*u,1.);return;
   }
   float dist=length(eye-p);
   vec3 v=(eye-p)/max(dist,.001);
   vec3 N=normalize(n+vec3(0.,.00001,.00002));
   if(dot(N,v)<0.)N=-N;
   vec3 r=reflect(-v,N);
   float rim=pow(max(0.,1.-dot(v,N)),3.);
   vec2 texCoord=p.xy+vec2(.491,.684)*p.z;
   float speck=noise(texCoord*128.)-.5;
   float L=abs(p.x)-5.1;
   float cool=1.-smoothstep(-.84,.84,p.x);
   vec3 vermilion=vec3(1.,.429,.188);
   vec3 honey=vec3(1.,.666,.324);
   vec3 fresh=vec3(.124,.82,.743);
   vec3 skylight=vec3(.27,.42,.76);
   vec3 key=mix(honey,fresh,cool);
   float spill=pool(vec3(L*.46,(p.y-3.06)*.53,(p.z+2.39)*.61));
   float edge=pool(vec3((abs(L)-3.36)*1.31,(p.y-2.59)*.86,(p.z-.405)*.96));
   float front=pool(vec3(L*.46,(p.y-2.68)*1.23,(p.z-.791)*1.37));
   float aisle=pool(vec3((abs(L)-2.88)*.89,(p.y-1.72)*.76,(p.z+4.88)*.77));
   float burst=tide.x*cool;
   vec3 A=normalize(vec3(-L,4.273-p.y,-2.15-p.z));
   vec3 B=normalize(vec3(sign(L)*3.36-L,2.965-p.y,.517-p.z));
   float direct=max(.0,dot(N,A));
   vec3 sun=vec3(.142,.127,.199)+skylight*(.39+.18*N.y)*smoothstep(-3.,.3,p.z);
   sun+=spill*(.89+1.55*direct)*mix(honey,key,.63);
   sun+=edge*(.63+1.39*max(.0,dot(N,B)))*honey+front*key*.66;
   sun+=(.44+.64*direct)*aisle*vermilion;
   sun+=burst*vec3(.19,.454,.62)*spill;
   sun*=.62+.38*smoothstep(.0,.78,p.y);
   float ao=1.-.48*smoothstep(3.9,4.99,abs(L))-.26*smoothstep(5.49,6.3,-p.z);
   vec3 col=sun*base*max(.24,ao);
   float bar=line(r.x-.63,.059)+.7*line(r.x+.458,.071)+.56*line(r.y-.29,.061)+.32*line(r.y+.72,.067);
   vec3 glint=honey*(.061+.672*bar)+key*(.102+.51*line(r.y-.08,.052))+
          vec3(1.,.93,.71)*(pow(max(0.,dot(r,A)),31.)*spill+pow(max(0.,dot(r,B)),39.)*edge);
   if(k==2||k==4||k==17){
     float oxidise=noise(texCoord*7.)*.26+speck*.17;
     if(k==2)col=col*.456+((.72-oxidise)*base+.036)*glint+rim*(.26*base+.038);
     else col+=glint*(k==4?.086:.131)+.115*rim*honey;
     col*=.95+speck*.128;
   }else if(k==3||k==11){
     vec2 wood=(abs(N.y)>.74?p.xz:texCoord);
     wood=k==11?vec2(p.x+p.z*.77,p.y)*vec2(28.,3.):wood*vec2(3.,64.);
     float grain=noise(wood+10.*noise(wood*.18));
     col*=.57+.27*speck+grain*.51;
     col+=.026*rim*honey+glint*.032;
   }else if(k==5||k==18){
     float weave=sin(p.y*568.)*cos((p.x+p.z)*424.);
     col*=.86+.13*weave+.29*speck;
     if(k==18)col*=.78+sin(p.x*121.)*sin(p.y*126.)*.23;
   }else if(k==6){
     vec2 a=abs(fract(p.xz*vec2(1.83,1.09))-.5);
     col*=mix(.58,.87+speck*.3,1.-smoothstep(.482,.497,max(a.x,a.y)));
     col+=glint*.04;
   }else if(k==8){
     // The distant diamond gate, tower mullions and moving lift are seen
     // at different angles in the facets of the two glazed fanlights.
     vec2 q=r.xy*28./max(.001,r.z)+p.xy;
     float vertical=1.-smoothstep(.012,.081,abs(fract(q.x*.346)-.5));
     float gd=abs(abs(q.x)-10.26)*1.74+abs(q.y-9.88);
     float diamond=line(gd-9.64,.44)+.46*line(gd-8.49,.31);
     float cars=pool(vec3((q-vec2(2.2,4.+mod(minute*.29,15.)))*vec2(.47,1.3),0.));
     float lift=smoothstep(.01,.49,r.z);
     col=base*.16+.082*glint+lift*(skylight*(.081+.238*max(r.y,0.)+.069*vertical)+honey*(.62*diamond+1.1*cars));
     col*=.93+.074*speck;
     gl_FragColor=vec4(col,.131+.449*rim+.052*noise(texCoord*15.));return;
   }else if(k==9||k==12){
     float vein=line(st.x-.5,.027);
     float side=line(fract(st.y*7.+abs(st.x-.5)*.56)-.5,.04);
     float tint=.44+.79*st.y+.16*st.x;
     col*=.65+.68*abs(N.y)+.38*rim;
     col*=tint*(.82+.27*vein+.13*side);
     col+=base*(.068+.29*rim+.074*side)+glint*.039;
   }else if(k==10){
     float rise=program.x;
     float end=abs(st.x-.5)*2.;
     float glow=line(end,.087)*(.88-.62*st.y)+.45*line(end-1.,.093);
     float cells=pow(abs(cos(27.*end+st.y*5.3+1.1*speck)),6.);
     float shine=.65+.36*st.y+.089*cells+.126*speck;
     float bounce=.41+.39*abs(dot(N,normalize(vec3(-.54,.82,.37))))+.32*max(0.,dot(N,v));
     col=base*shine*(.34+rise*.699+.221*rim)*bounce+base*sun*.229;
     col+=base*(.171*glow+.144*rise*line(st.y-1.,.107));
     col+=vec3(.93,.55,.37)*rise*line(st.y,.42)*.187;
     col+=vec3(.73,.77,.82)*rise*glow*.109;
   }else if(k==14){
     float shade=line(st.x,.94)*line(st.y,.94);
     gl_FragColor=vec4(.012,.011,.022,.676*shade);return;
   }else if(k==16){
     float w=noise(p.xz*21.+vec2(minute*.421,.08*minute));
     col=base*(.35+.49*w)+.168*glint+fresh*rim*.48;
   }else col*=.84+.28*noise(texCoord*11.)+.13*speck;
   col=mix(col,vec3(.075,.054,.083),1.-exp(-dist*.00142));
   gl_FragColor=vec4(col,1.);
 }`;
export function nurseryStage(scene,map,type){
 const root=new T.Group();root.name='Vesper & Graft · customs houses';root.position.set(X,Y,Z);root.rotation.y=Math.PI;scene.add(root);
 const eye=new T.Vector3();
 const U={life:{value:new T.Vector4(1,0,0,-1)},randMap:{value:map},type:{value:type},minute:{value:0},tide:{value:new T.Vector4()},eye:{value:eye}};
 const solid=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:vertex,fragmentShader:fragment});
 const clear=new T.ShaderMaterial({uniforms:U,vertexShader:vertex,fragmentShader:fragment,transparent:true,side:T.DoubleSide,depthWrite:false});
 clear.forceSinglePass=true;
 const ranges=[];
 function add(h,name,radius=220,transparent=false,order=4,life=null){
   if(!h.f.length)return;
   const g=h.bake(),o=new T.Mesh(g,transparent?clear:solid);
   if(life){
     o.material=new T.ShaderMaterial({uniforms:{...U,life:{value:life}},vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide});
     o.userData.animated=true;
   }
   o.name='Nursery · '+name;
   if(transparent){o.renderOrder=order;o.userData.animated=true}
   g.boundingSphere.radius+=.49;
   root.add(o);ranges.push({o,radius,b:g.boundingSphere});
   return o
 }
 function tick(t,cam,state){
   const u=cam.position;
   eye.set(X-u.x,u.y-Y,Z-u.z);
   U.minute.value=t;U.tide.value.copy(state);
   const scale=cam.userData.lodScale||1;
   root.visible=eye.length()*scale<340;
   if(root.visible)for(const {o,radius,b} of ranges){
      const d=o.userData.animated?eye.distanceTo(o.position.lengthSq()>.001?o.position:b.center):eye.distanceTo(b.center);
      o.visible=(d-b.radius)*scale<radius;
   }
 }
 return {root,add,tick,U}
}

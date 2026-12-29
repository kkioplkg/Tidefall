import * as T from 'three';
import {noise} from './sky.js';
import {Mill} from './nursery-base.js';

export const level=8.08,loft=6.12,gateX=11.46,center=[0,8.82,-7.2],top=15.08;
export const night=0x11202e,blue=0x183b54,black=0x0b131d,slate=0x3a5060,steel=0x9ca9ae,alum=0xc5c9bc,
  lake=0x0f5867,patina=0x13737a,tan=0x975235,cider=0xffb466,peach=0xff734e,gold=0xe7ac5d,
  plum=0xa73640,brass=0xc68744,bone=0xf2e3bf,pearl=0xfff2ce,azure=0x49c3fc,ice=0x93f9ff,green=0x63f6b7;
export const atmospheric=20,globe=21,dots=22,guide=23,glow=24,shuttle=25,thrust=26;
export class Air extends Mill{
 // Only wayfinding and small printed labels share the atlas.
   labelRect(bounds,x,y,z,w,h,gain=1,angle=0,cut=false){
     const [l,t,W,H]=bounds;
     const a=this.v.length/3;
     for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
       this.point([x+(u-.5)*w*Math.cos(angle),y+(v-.5)*h,z-(u-.5)*w*Math.sin(angle)],
         [gain,gain,gain],cut?15:7,(l+1+u*(W-2))/2048,1-(t+1+(1-v)*(H-2))/2048);
     }
     this.f.push(a,a+1,a+2,a,a+2,a+3);
   }
   shadow(x,y,z,w,d,str=.62){
     const a=this.v.length/3;
     for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]])this.point([x+u*w*.5,y+.008,z+v*d*.5],[str,str,str],14,u,v);
     this.f.push(a,a+1,a+2,a,a+2,a+3);
   }
   window(x,y,z,w,h){
     this.panel(x,y,z,w,h,1,0x285069,8);
   }
}
const vertex=`
 uniform float minute;
 attribute vec4 tintSlot;
 attribute vec3 mechanism;
 varying vec3 p,n,raw,data;
 varying vec4 coat;
 varying vec2 f;
 void main(){
    raw=position;coat=tintSlot;f=uv;data=mechanism;
    vec3 P=raw,N=normal;
    // All 72 linked belt sections and every item ride the same closed
    // racetrack. Individual slats fan out around the end rollers.
    if(mechanism.z==31.){
      bool belt=mechanism.y>0.;
      const float A=1.548,r=.912;
      const float C=3.14159265*r,L=4.*A+2.*C;
      float d=mod(mechanism.x+minute*.483+(belt?P.x:0.),L);
      float a=0.;vec2 axle;
      if(d<2.*A)axle=vec2(d-A,0.);
      else if(d<2.*A+C){
        a=(d-2.*A)/r;axle=vec2(A,0.);
      }else if(d<4.*A+C){
        a=3.14159265;axle=vec2(3.*A+C-d,0.);
      }else{
        a=3.14159265+(d-4.*A-C)/r;axle=vec2(-A,0.);
      }
      mat2 yaw=mat2(cos(a),-sin(a),sin(a),cos(a));
      P.xz=vec2(8.813,-3.784)+axle+yaw*vec2(belt?0.:P.x,P.z+r);
      N.xz=yaw*N.xz;
    }
    vec4 wp=modelMatrix*vec4(P,1.);
    p=vec3(-wp.x,wp.y-8.08,130.-wp.z);
    n=mat3(modelMatrix)*N*vec3(-1.,1.,-1.);
    gl_Position=projectionMatrix*viewMatrix*wp;
 }`;
// The concourse is at the bottom of a shaft, lit by the cooling blue
// light from the apron and by the golden coves under both galleries.
const fragment=noise+`
 uniform vec3 eye;
 uniform float minute;
 uniform vec4 timetable;
 uniform sampler2D letters;
 varying vec3 p,n,raw,data;
 varying vec4 coat;
 varying vec2 f;
 const vec3 honey=vec3(1.,.482,.157),blue=vec3(.155,.606,1.),pearl=vec3(1.,.85,.61),rust=vec3(.985,.235,.109);
 float pool(vec3 x){return 1./(1.+dot(x,x));}
 float line(float x,float w){float a=max(.0002,fwidth(x)*.72);return (1.-smoothstep(w-a,w+a,abs(x)))*min(1.,w/a);}
 float grid(float x,float d){return abs(mod(x+.5*d,d)-.5*d);}
 vec3 atlas(vec3 a,vec3 N,vec3 V,float rim){
   // Oblique, rotating polar waters. Sample in 3D to avoid a longitude
   // seam. Fleets of golden night lights follow the coast, never the sea.
   vec3 c=normalize(a);
   vec2 u=vec2(c.x+c.z*.526,c.y+c.z*.296);
   vec2 v=vec2(c.z-c.y*.56,c.x+c.y*.18);
   float sea=fb(u*4.+.36*fb(v*6.))*.66+.36*fb(v*3.1+6.);
   float land=smoothstep(.481,.509,sea);
   float surf=1.-smoothstep(.003,.044,abs(sea-.49));
   float ice=smoothstep(.79,.98,abs(c.y)+sea*.129);
   float clouds=smoothstep(.47,.72,fb(9.*u+vec2(1.,-.05)*minute*.028+fb(v*7.)));
   float day=dot(N,normalize(vec3(-.616,.37,.58)));
   float lamps=smoothstep(.64,.994,noise(u*263.+noise(v*74.)));
   float density=smoothstep(.28,.65,fb(v*13.7));
   vec3 body=mix(vec3(.005,.048,.137),vec3(.036,.32,.38),land);
   body=mix(body,vec3(.46,.73,.72),ice)+surf*vec3(.016,.21,.22);
   body=mix(body,vec3(.67,.87,.92),clouds*.79);
   vec3 col=body*(.108+.79*max(.0,day))+.06*blue*max(.0,N.x)+.41*blue*rim;
   col+=honey*lamps*(.68+4.*density)*(surf+.37*land)*max(.13,.56-day)*2.;
   col+=line(grid(c.y,.125),.0014)*blue*.083+line(c.y,.002)*pearl*.243;
   float longitude=atan(c.z,c.x);
   col+=line(grid(longitude,.39269908),.0011)*blue*.084;
   col+=pearl*pow(max(0.,dot(reflect(-V,N),normalize(vec3(-.63,.42,.55)))),32.)*.26;
   return col;
 }
 void main(){
   int k=int(coat.w+.25);vec3 b=coat.xyz;
   vec3 V=normalize(eye-p),N=normalize(n);if(dot(N,V)<0.)N=-N;
   float d=distance(eye,p),rim=pow(1.-max(0.,dot(N,V)),3.);
   vec3 R=reflect(-V,N);
   if(k==13){gl_FragColor=vec4(b,1.);return;}
   if(k==14){
     gl_FragColor=vec4(.004,.005,.009,b.x*(1.-smoothstep(.24,1.,dot(f,f))));return;
   }
   if(k==7||k==15){
     vec4 paint=texture2D(letters,f);
     if(k==15&&paint.a<.38)discard;
     gl_FragColor=vec4(b*paint.rgb,1.);return;
   }
   if(k==21){gl_FragColor=vec4(atlas(raw,N,V,rim),1.);return;}
   if(k==20){gl_FragColor=vec4(.75*blue+.16*pearl,(.01+.78*rim)*b.x);return;}
   if(k==22){gl_FragColor=vec4(b*(.08+.92*pow(.5+.5*sin(minute*2.3+data.x*.37),6.)),1.);return;}
   if(k==23){gl_FragColor=vec4(b*(.16+.84*pow(.5+.5*cos(minute*2.8+p.z*.94),7.)),1.);return;}
   vec2 q=abs(N.y)>.669?p.xz:vec2(dot(p.xz,vec2(1.,.83)),p.y);
   float grain=noise(q*127.);
   float dx=abs(p.x);
   float cove=pool(vec3((dx-6.2)*.316,grid(p.z+2.,5.1)*.36,grid(p.y-3.42,6.12)*.47));
   float spot=pool(vec3((dx-9.44)*.57,grid(p.z+2.,5.1)*.53,grid(p.y-1.86,6.12)*.32));
   float ring=pool((p-vec3(0,8.82,-7.2))*.266);
   float gate=1.-smoothstep(0.,8.,abs(p.z+26.));
   vec3 till=vec3(2.4,2.63,-19.5)-p;
   float stall=pool(till*.45);
   vec3 H=normalize(vec3(sign(p.x)*(8.4-dx),4.,1.85-mod(p.z+2.,4.)));
   float alt=smoothstep(5.45,7.,p.y);
   float height=alt*6.12;
   vec3 umbra=vec3(.069,.115,.202)+gate*blue*.26+(.23*ring+.2*cove)*blue;
   vec3 beam=pearl*(.16+cove*.404+spot*.7)*(.316+.68*max(0.,dot(N,H)));
   vec3 amb=umbra+beam+(.22*gate+.38*stall)*honey+vec3(.165,.214,.309)*max(N.y,0.);
   vec3 col=b*amb;
   // On the two upper platforms the coffee bar lamps sit lower than
   // the truss fixtures and cast a much warmer cone onto the counter.
   if(p.x< -4.61&&p.y>6.08&&p.z> -6.84){
      vec3 offset=vec3(grid(p.x+7.97,1.462),p.y-8.393,p.z+4.397);
      float shade=pool(offset*vec3(1.449,1.113,1.319))*(1.-smoothstep(-6.29,-5.34,p.x));
      col+=b*shade*pearl*.787;
   }
   float wallLine=line(grid(R.x+.13*p.x,.37),.024);
   vec3 refl=blue*(.146+.37*abs(R.y)+wallLine*.129)+pearl*(.82*line(R.y-.16,.061)+1.1*line(R.y-.63,.049)+.71*line(R.y+.33,.025));
   refl+=pearl*(.18+spot*1.64)*pow(max(0.,dot(R,H)),38.);
   refl+=blue*(1.29*pow(max(0.,dot(R,normalize(vec3(0.,.58,-1.)))),15.));
   if(k==2||k==4){
      float flake=.86+.18*grain+.07*noise(q*6.);
      col=(k==2?b*(.51*amb+.78*refl)+.029*refl:col+.063*refl)*flake;
      col+=rim*(.082*blue+.091*pearl);
   }else if(k==3){
      float wood=noise(q*vec2(3.,58.)+6.*noise(q*1.18));
      col*=.66+.15*grain+wood*.48;col+=refl*.04;
   }else if(k==5){
      col*=.73+.37*grain;col+=rim*.12*pearl;
   }else if(k==9){
      float blade=line(f.x-.5,.016);
      col=b*(.184+.82*f.y+.47*blade)*(.34+beam*1.28+ring*.5)+.087*refl*rim;
   }else if(k==6){
      vec2 cell=p.xz*vec2(.785,.48);
      float cut=max(line(grid(cell.x,1.),.0038),line(grid(cell.y,1.),.0038));
      float fleck=noise(floor(cell+.0001))*.14+.19*grain;
      float border=line(grid(p.z+1.05,2.084),.012);
      col*=.81+fleck-.53*cut;
      float h=height-p.y;
      vec3 ceiling=p+R*((5.83+h)/max(.05,R.y));
      float shine=exp(-abs(abs(ceiling.x)-5.8)*2.3)*.28+exp(-abs(abs(ceiling.x)-9.1)*3.4)*.13;
      float a=length(cross(R,vec3(0.,8.82,-7.2)-p));
      float poolLight=max(.0,dot(R,normalize(vec3(0.,8.82,-7.2)-p)));
      col+=honey*.08*border+.063*refl+pearl*shine;
      col+=poolLight*(blue*max(0.,1.-a*.289)*.196+honey*.159*exp(-abs(a-3.92)*3.4));
      float joint=abs(dx-4.48);
      col+=honey*.42*line(joint,.019)+blue*.36*line(joint-.131,.014);
      col*=.81+.24*grain;
   }else if(k==8){
      vec3 fascia=p+R*(28./max(.076,R.z));
      float stripe=line(grid(fascia.x,2.62),.114);
      float glass=.34+.39*noise(q*3.)+.19*grain;
      float street=smoothstep(-.25,.63,R.z);
      float lane=line(grid(fascia.y,4.85),.156)+.16*stripe;
      float spark=pool(vec3((fascia.xy-vec2(1.,mod(minute*1.7,40.)))*vec2(.235,.57),.1));
      col=vec3(.029,.059,.111)+.043*refl+glass*street*(.19*blue*lane+pearl*.57*spark);
      gl_FragColor=vec4(col,.101+.358*rim+.032*grain);return;
   }else col*=.87+.21*grain;
   col=mix(col,vec3(.058,.061,.105),1.-exp(-.00153*d));
   gl_FragColor=vec4(col,1.);
 }`;

export function stage(scene,map,type){
  const root=new T.Group();root.name='NADIR · South Departures';scene.add(root);
  root.position.set(0,level,130);root.rotation.y=Math.PI;
  const eye=new T.Vector3();
  const U={randMap:{value:map},minute:{value:0},letters:{value:type},timetable:{value:new T.Vector4()},eye:{value:eye}};
  const stone=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:vertex,fragmentShader:fragment});
  const clear=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false});
  clear.forceSinglePass=true;
  const ranges=[];
  function add(m,name,range=145,layer=0,moving=0,parent=root){
    if(!m.f.length)return;
    const g=m.bake(),o=new T.Mesh(g,layer?clear:stone);
    o.name='Departures · '+name;
    if(moving||layer)o.userData.animated=true;
    if(layer)o.renderOrder=layer;
    if(moving){g.boundingSphere.radius+=moving}
    parent.add(o);
    ranges.push({o,sphere:g.boundingSphere,range,dynamic:moving||parent!==root});return o;
  }
  const pos=new T.Vector3();
  function tick(t,cam){
    const a=cam.position;
    eye.set(-a.x,a.y-level,130-a.z);U.minute.value=t;
    const scale=cam.userData.lodScale||1;
    root.visible=(Math.abs(eye.z+13)-14)*scale<308&&Math.abs(eye.x)*scale<306&&eye.y*scale<249;
    if(!root.visible)return;
    for(const {o,sphere,range,dynamic} of ranges){
      if(dynamic){
        o.updateWorldMatrix(true,false);
        pos.copy(sphere.center).applyMatrix4(o.matrixWorld);
      }
      o.visible=((dynamic?a.distanceTo(pos):eye.distanceTo(sphere.center))-sphere.radius)*scale<range;
    }
  }
  return {root,add,tick,U}
}

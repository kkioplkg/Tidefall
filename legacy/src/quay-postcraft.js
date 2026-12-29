import * as T from 'three';
import {M,P} from './aurora-craft.js';
import {mailRail,platform,mailPosts} from './quay-mail-plan.js';
import {angle,local} from './aurora-plan.js';
import {random} from './sky.js';
const {PI,hypot,cos,sin}=Math;

const vert=`
 attribute vec3 paint;
 attribute vec2 param;
 varying vec3 at,N,albedo,part;
 varying vec2 props;
 void main(){
   vec4 world=modelMatrix*vec4(position,1.);
   at=world.xyz;N=mat3(modelMatrix)*normal;
   albedo=paint;props=param;part=position;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`;
// The amber pools on slate follow the moving vehicle. The surface is
// rendered in the same HDR pass as the rest of the quay and harbour.
const frag=`
 uniform float sun,night,lit,seconds,car,travel,signalLight;
 uniform sampler2D grain;
 varying vec3 at,N,albedo,part;
 varying vec2 props;
 vec3 spec;
 float polished;
 float sq(float x){return x*x;}
 vec3 amber=vec3(1.,.506,.168), milk=vec3(1.,.767,.421);
 vec3 fixture(vec3 p,vec3 n,vec3 v,vec3 col,float power,float rad){
    vec3 ray=p-at;
    vec3 l=normalize(ray);
    float g=power/(rad+dot(ray,ray));
    float ndl=max(.0,dot(l,n));
    float sh=pow(max(.0,dot(n,normalize(l+v))),mix(15.,113.,polished))*(.1+polished);
    spec+=col*sh*min(1.6,g)*(ndl+.06);
    return col*g*(.154+.846*ndl);
 }
 vec2 sample2(vec2 uv){return texture2D(grain,uv/128.).xy;}
 void main(){
   vec3 n=normalize(N),v=normalize(cameraPosition-at);
   if(dot(n,v)<0.)n=-n;
   float x=at.x,y=at.y,z=at.z;
   int id=int(props.x+.5);
   float k=props.y;
   vec3 c=albedo;
   vec2 uv=abs(n.y)>.63?at.xz:abs(n.x)>.71?at.zy:at.xy;
   vec3 dark=vec3(.024,.032,.052);
   vec3 sky=vec3(.076,.109,.192);
   float ax=abs(x-car),az=abs(z+233.58);
   bool cabin=ax<5.901&&az<1.64&&y> -1.62;
   if(id==4||id==9||id==16||id==17){
      float bge=id==4?.508+.556*night:id==9?.13+.949*night:id==16?signalLight:.66+.57*night;
      if(id==17)bge*=.93+.074*sin(seconds*8.+x*.508);
      gl_FragColor=vec4(c*(.023+k*bge),1.);return;
   }
   float metal=id==2||id==12?1.:0.;
   polished=id==2?.93:id==12?.61:id==1?.318:id==10?.48:id==13?.69:.08;
   vec2 q=sample2(uv*1.22);
   if(id==1){
      vec2 a=abs(n.y)>.7?vec2(2.,31.):vec2(2.619,40.);
      float b=sample2(uv*a+q*1.09).x;
      c*=.74+.129*b+.218*q.x+.183*abs(sin(b*8.44));
   }
   if(id==3||id==10||id==14){
      vec2 tile=uv*vec2(.9,1.78);tile.x+=mod(floor(tile.y),2.)*.5;
      vec2 edge=abs(fract(tile)-.5);
      float score=max(smoothstep(.488,.5,edge.x),smoothstep(.475,.5,edge.y));
      c*=.892+.218*sample2(floor(tile)*1.96).x;
      c*=1.-.29*score*(1.-smoothstep(14.,36.,length(cameraPosition-at)));
      c*=.863+.21*q.x+.146*sample2(36.1*uv).y;
      if(id==10){
        n=normalize(n+vec3(.058*(q.x-.5),.0,.048*(q.y-.5)));
        polished*=.793+.317*q.y;
      }
   }
   if(id==7)c*=.66+.432*sample2(uv*179.).x+.142*q.y;
   if(id==15)c*=.637+q.x*.534;
   if(id==12)c*=.86+.147*q.x;
   float wet=1.-smoothstep(-1.29,-1.203,y);
   spec=vec3(.0);
   float haze=1.-exp(-.000008*sq(length(at-cameraPosition)));
   float roof=1.-smoothstep(1.9,2.8,abs(z+239.202));
   roof*=smoothstep(99.,102.,x)*(1.-smoothstep(125.65,127.44,x));
   float cover=roof*(1.-smoothstep(1.72,2.196,y));
   vec3 env=dark+sky*(.499+.335*n.y+.263*sun)*(1.-.339*cover);
   // Venetian shades of the school archive and the green goods shelter.
   float pole=x<106.43?103.53:clamp(109.36+8.339*round((x-109.36)/8.339),109.36,126.044);
   float stall=clamp(105.18+8.339*round((x-105.18)/8.339),105.18,121.859);
   float light=.144+.873*night;
   env+=fixture(vec3(pole,1.737,-240.676),n,v,amber,1.871*light,.41);
   env+=fixture(vec3(stall,1.524,-239.176),n,v,milk,2.541*light,.576);
   float point=clamp(102.+5.5*round((x-102.)/5.5),102.,135.);
   env+=fixture(vec3(point,-.379,-235.931),n,v,amber,.432*light,.245);
   if(x<99.)env+=fixture(vec3(94.852,1.865,-236.),n,v,milk,1.99*light,.412);
   if(z> -243.9&&ax<14.){
     float end=sign(x-car)*5.732+car;
     env+=fixture(vec3(end,-.124,-234.335),n,v,vec3(1.,.522,.286),.71*light,.339);
     float cabinLight=clamp(2.12*round((x-car)/2.12),-4.24,4.24);
     float paper=1.-smoothstep(1.418,1.539,az);
     env+=fixture(vec3(car+cabinLight,1.784,-233.58),n,v,milk,(1.11+.47*night)*paper,.323);
     if(!cabin&&y<-.82){
        float spill=exp(-1.21*sq(az-1.814)-1.2*sq(max(0.,ax-4.951)));
        env+=amber*(.237+.043*sin((x-car)*5.3))*spill*night;
        env*=1.-.733*(1.-smoothstep(1.21,1.77,az))*(1.-smoothstep(4.936,5.86,ax));
     }
     if(cabin){
       env+=vec3(.098,.062,.043);
       env+=fixture(vec3(car,1.426,-234.61),n,v,vec3(.97,.613,.324),.929,.294);
     }
   }
   if(z> -230.8&&x<148.){
      float facade=-218.23-.28848*(x-105.)+step(123.,x)*1.87;
      float U=round((x-111.)/4.138)*4.138+111.;
      env+=fixture(vec3(U,1.71,facade-.71),n,v,amber,1.73*light,.736);
   }
   if(x>151.&&z> -248.)env+=fixture(vec3(171.+round((x-171.)/6.)*6.,2.793,-232.79),n,v,milk,4.24*light,.733);
   // Two reflection bands across the varnish and the curved clerestory.
   vec3 r=reflect(-v,n);
   float edge=pow(1.-clamp(dot(n,v),0.,1.),4.);
   vec3 refl=mix(vec3(.065,.039,.031),vec3(.243,.322,.478),.433+.424*r.y);
   refl+=vec3(.21,.119,.032)*smoothstep(.85,.99,cos(11.*r.x+1.3*sin(6.*r.z)))*step(-.086,r.y);
   vec3 f=mix(vec3(.044),c,metal);
   vec3 co=c*env*k*(1.-.371*metal)+f*spec*(1.093+.921*metal);
   co+=polished*mix(f,vec3(.679),edge)*refl*(.486+.56*polished);
   if(y< -1.031&&z< -235.52){
      float feet=length(vec2(x-pole,z+241.142));
      float box=length(max(vec2(0.),abs(vec2(x-115.42,z+237.11))-vec2(1.217,1.066)));
      co*=1.-.671*exp(-min(feet,box)*2.391);
      co*=1.-.59*exp(-sq((z+240.162)*1.51)-3.1*sq(max(.0,abs(x-106.12)-1.78)));
   }
   co=mix(co,vec3(.047,.038,.074),haze*.637);
   if(id==13){gl_FragColor=vec4(co+.096*refl,.132+edge*.339);return;}
   gl_FragColor=vec4(co+.0016,1.);
 }`;
export function postCraft(group,kit){
 const stage=new T.Group(),p=local(0,0);
 stage.position.set(p.x,0,p.z);stage.rotation.y=angle;stage.name='08 / River Post and the landing';
 group.add(stage);
 // Set the inverse of the hotel transform once. Positions and bearings of
 // the ramp and the railway are all measured in the city's street system.
 const u={grain:kit.uniforms.noiseTex,sun:{value:0},night:kit.uniforms.exterior,seconds:kit.uniforms.age,car:{value:115.42},travel:{value:0},signalLight:{value:0}};
 const material=clear=>new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,uniforms:u,side:T.DoubleSide,transparent:clear,depthWrite:!clear});
 const general=material(false),glass=material(true);
 function part(parent=stage,name=''){
   const g=new T.Group();g.name=name;parent.add(g);return g
 }
 function batch(parent=stage,clear=false){
   const b=kit.batch(parent),finish=b.end;
   b.end=name=>finish(name,clear?glass:general);
   return b
 }
 const plates=[];
 function sign(g,...args){
   const item=kit.sign(g,...args);plates.push(item);return item
 }
 function lightColor(){
   const b=kit.uniforms.exterior.value;u.sun.value=Math.min(1,Math.max(0,1-b));
   for(const q of plates)q.material.color.setRGB(.509+.247*b,.471+.204*b,.437+.139*b);
 }
 function update(x,direction,on){
    u.car.value=x;u.travel.value=direction;u.signalLight.value=on;
    lightColor()
 }
 return {stage,batch,part,sign,update,u}
}

// Rounded body panel with a continuous waistline and moulding.
const catalogue=new Map();
export function panel(b,x,y,z,w,h,d,r,c,m=12,k=1,turn=0){
 const key=[w,h,d,r].join('/');
 let geo=catalogue.get(key);
 if(!geo){
   const a=.5*w,q=.5*d,outline=new T.Shape();
   outline.moveTo(r-a,-q);outline.lineTo(a-r,-q);
   outline.absarc(a-r,r-q,r,-PI/2,0,false);outline.lineTo(a,q-r);
   outline.absarc(a-r,q-r,r,0,PI/2,false);outline.lineTo(r-a,q);
   outline.absarc(r-a,q-r,r,PI/2,PI,false);outline.lineTo(-a,r-q);
   outline.absarc(r-a,r-q,r,PI,1.5*PI,false);
   geo=new T.ExtrudeGeometry(outline,{depth:h,bevelEnabled:false,curveSegments:6,steps:1});
   geo.rotateX(-PI/2);geo.translate(0,-.5*h,0);catalogue.set(key,geo)
 }
 b.add(geo,x,y,z,1,1,1,c,m,k,[0,turn,0])
}

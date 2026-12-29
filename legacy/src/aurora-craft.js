// Join repeated mouldings into short static batches. All lights are local
// fixtures and obey the same material response through glass and on foot.
import * as T from 'three';
import {random} from './sky.js';
const {PI,sin,cos,atan2,hypot}=Math;
export const M={lime:0,oak:1,brass:2,floor:3,bulb:4,shade:5,signal:6,weave:7,dark:8,local:9,court:10,water:11,copper:12,door:13,stone:14,leaf:15};
export const P={cream:0xe4cda8,pale:0xf3e5c9,olive:0x375357,hart:0x16474a,teal:0x154345,deep:0x10272d,blue:0x273442,dark:0x23191a,base:0x45312b,wood:0x865136,walnut:0x663a24,brass:0xcb9759,bright:0xeab978,oxide:0x5d4734,shale:0x5b626a,red:0xa45537,verde:0x617351,opal:0xffe1af};
const vs=`
 attribute vec3 paint;
 attribute vec2 param;
 varying vec3 at,N,pigment;
 varying vec2 info;
 uniform mat4 roomMatrix;
 uniform float age;
 void main(){
   vec4 world=modelMatrix*vec4(position,1.);
   at=(roomMatrix*world).xyz;N=mat3(roomMatrix)*mat3(modelMatrix)*normal;
   pigment=paint;info=param;
   if(param.x>14.5){world.xz+=max(.0,at.y+.785)*vec2(.047,.022)*sin(age*1.86+at.x*1.69+at.z*.91); }
   gl_Position=projectionMatrix*viewMatrix*world;
 }`;
const fs=`
 varying vec3 at,N,pigment;
 varying vec2 info;
 uniform float lightLevel,age,skyGain,exterior;
 uniform vec4 shopLight;
 uniform vec3 eye;
 uniform sampler2D noiseTex;
 vec2 grain(vec2 p){return texture2D(noiseTex,p/256.).xy;}
 float sq(float n){return n*n;}
 vec3 spec;
 float rough,gloss;
 vec3 localLight(vec3 bulb,vec3 tint,float power,float fall,vec3 norm,vec3 V){
   vec3 d=bulb-at;
   float r2=dot(d,d);vec3 dir=normalize(d);
   float Nl=dot(norm,dir);
   vec3 rgb=tint*power/(fall+r2);
   float sh=pow(max(0.,dot(norm,normalize(dir+V))),12.+188.*gloss*gloss);
   spec+=min(rgb,vec3(1.3))*sh*max(.06,Nl);
   return rgb*(.17+.83*max(.0,Nl));
 }
 float halo(vec3 look,vec3 light,float size){
    return smoothstep(.0,1.,1.-(1.-max(0.,dot(look,normalize(light))))/size);
 }
 vec3 p2(vec3 p,vec3 n){return abs(n.y)>.68?p.xzy:abs(n.x)>.68?p.zyx:p.xyz;}
 void main(){
   int id=int(info.x+.5);
   vec3 n=normalize(N),v=normalize(eye-at);
   if(dot(v,n)<0.)n=-n;
   vec3 c=pigment;
   float k=info.y;
   float dist=distance(eye,at);
   vec2 uv=p2(at,n).xy;
   vec3 amber=vec3(1.,.533,.239);
   float exteriorLight=skyGain;
   bool arcade=at.y<2.216&&at.z<1.49&&at.z> -4.08&&((at.x< -5.886&&at.x> -22.495)||(at.x>4.06&&at.x<16.681));
   float trade=at.x>0.?shopLight.z:at.x< -14.07?shopLight.x:shopLight.y;
   if(id==4||id==5||id==6||id==9){
     float e=(id==5)?(.071+lightLevel*1.56):id==6?(.016+lightLevel*.93):id==9?(.413+.65*exterior):1.;
     if(id==4&&at.y>13.52&&at.z> -4.03&&at.z<.85&&abs(at.x+18.2465)<3.72)
        e*=.021+.72*smoothstep(.272,.973,lightLevel);
     if(arcade){
        if(at.z< -1.27&&at.y<.33&&abs(at.x+9.99)<.97){
          e*=.013+shopLight.w*(1.1+.17*sin(at.x*123.+age*7.113)+.13*sin(6.27*age));
        }else e*=trade;
     }
     gl_FragColor=vec4(c*k*e,1.);return;
   }
   float wet=0.;
   float metal=(id==2||id==12)?1.:0.;
   float stone=(id==3||id==10||id==14)?1.:0.;
   if(id==1){
     vec2 q=vec2(uv.x*1.72,uv.y*41.);
     if(abs(n.y)<.65&&abs(n.x)>.2)q=vec2(uv.x*38.,uv.y*1.46);
     float a=grain(q*.25).x,b=grain(q+3.*a).x;
     c*=.68+.19*a+.235*b+.142*pow(abs(sin(13.*b+.5*a)),4.);
   }else if(id==7){
     c*=.81+.18*grain(uv*202.).y+.063*sin(uv.x*120.4)*cos(uv.y*129.);
   }else if(id==11){
     float w=grain(at.xz*vec2(4.,14.)+vec2(age*.15,-age*.32)).x;
     n=normalize(n+vec3(.075*w,.0,.23*grain(at.xz*vec2(7.,31.)+w+.39*age).y-.17));
     c=mix(c,vec3(.135,.413,.419),.58*w);
   }else if(metal>.1){
     c*=.928+.09*grain(uv*84.).y;
   }else if(id!=8){
     float knot=grain(uv*1.27).x;
     float fleck=grain(uv*75.).x;
     float body=grain(uv*5.+knot).y;
     c*=.79+.117*knot+.117*body+.134*fleck;
     if(id==3||id==10){
       float r=id==3?.592:1.168;
       vec2 f=uv/r;
       f.x+=mod(floor(f.y),2.)*.5;
       float mx=max(fwidth(f.x),fwidth(f.y));
       vec2 seam=abs(fract(f)-.5);
       c*=.912+.087*grain(floor(f)).r+.05*grain(uv*31.).r;
       c*=1.-.47*smoothstep(.495-mx,.501,max(seam.x,seam.y))*(1.-smoothstep(.02,.155,mx));
       float vein=abs(sin((uv.x+uv.y*1.21)*7.+knot*3.+.333*body));
       c+=.036*smoothstep(.949,1.,vein)*stone;
       wet=body;
     }
   }
   gloss=metal>.5?.71:id==11?.91:id==1?.53:id==3?.64:id==10?.423:0.;
   rough=1.-gloss;spec=vec3(0.);
   vec3 env=vec3(.064,.072,.102)*(.86+.28*n.y);
   vec3 windowTint=vec3(.202,.282,.449);
   float x=at.x,y=at.y,z=at.z;
   float faceDay=smoothstep(-2.,1.65,z);
   float aisle=smoothstep(-2.39,1.8,-z);
   if(arcade){
      float width=x>0.?2.5068:x< -14.07?2.786:2.718;
      float center=x>0.?10.353:x< -14.07?-18.2465:-9.99;
      float u=round((x-center)/width)*width+center;
      float front=x>0.?-.359:x< -14.07?1.114:.772;
      env+=localLight(vec3(u,1.08,front-1.023),vec3(1.,.603,.277),1.31*trade,.32,n,v);
      env+=localLight(vec3(u,1.11,-1.513),vec3(1.,.473,.213),.81*trade,.432,n,v);
      env+=vec3(.105,.069,.043)*trade+windowTint*skyGain*.106;
      if(x> -12.5&&x< -7.5)env+=localLight(vec3(-9.94,-.193,-1.29),vec3(1.,.202,.032),shopLight.w*.97*(.949+.081*sin(age*11.31)),.18,n,v);
   }else if(z>1.49){
      // Local pools below the canopy, then the cooler square.
      float col=round(x/5.688)*5.688;
      vec3 src=vec3(abs(col)<.1?3.48*sign(x):col,1.56,abs(col)<.1?3.73:6.46);
      env+=localLight(src,amber,.81+.84*exterior,.31,n,v);
      env+=localLight(vec3(round(x/2.862)*2.862,1.66,2.63),vec3(1.,.68,.37),1.13,.292,n,v);
      env+=windowTint*(.15+skyGain*.322*(.59+.41*n.y));
      if(abs(x)>12.&&z<8.){
         float center=sign(x)*(14.241+5.452*round((abs(x)-14.241)/5.452));
         env+=localLight(vec3(center,1.01,5.192),vec3(1.,.651,.393),.884*exterior,.819,n,v);
         if(id==10){
            vec2 seat=vec2(x-center,abs(z-5.192));
            env*=1.-.69*exp(-.96*dot(seat,seat))-.39*exp(-8.*sq(length(seat-vec2(.0,.944))));
         }
      }
      float apron=1.-smoothstep(4.1,7.45,z);
      env+=vec3(.173,.079,.036)*apron*(.34+.66*exterior);
      if(z>7.){
        float p=min(abs(z-9.2),abs(z-15.35));
        float start=(x<0.?-1.:1.)*clamp(abs(x),1.86,6.);
        env+=localLight(vec3(start,-.731,abs(z-9.2)<abs(z-15.35)?9.2:15.35),vec3(.62,.817,.64),.183,.281,n,v);
        env+=localLight(vec3(clamp(col,-28.,28.),.86,18.92),amber,.942,.46,n,v);
        vec2 near=vec2(abs(abs(x)-max(abs(col),11.376)),abs(z-11.481));
        vec3 lightAt=vec3(sign(x)*max(abs(col),11.376)+sign(x-col)*1.941,-.332,11.481+sign(z-11.481)*1.932);
        if(abs(x)>8.4)env+=localLight(lightAt,amber,.195*exterior,.133,n,v);
        if(id==15){
           env+=vec3(.159,.139,.083)*(.8+.21*sin(23.*x-15.*z));
           env+=vec3(.323,.192,.041)*max(.0,1.-length(near-vec2(1.164,1.2)))*exterior;
           env*=.521+.56*smoothstep(-.83,-.32,y);
        }
      }
   }else if(y>12.37&&z> -6.9){
      float xd=(x+18.2465);
      float pole=round((x+18.2465)/2.445)*2.445-18.2465;
      vec3 pos=vec3(pole,15.51,-2.501);
      env+=localLight(pos,amber,.152+.94*lightLevel,.536,n,v);
      env+=localLight(vec3(-16.6,15.64,-5.126),amber,.91,.58,n,v);
      env+=windowTint*.238*exteriorLight;
      if(z> -3.996&&z<.393&&abs(xd)<3.73){
        float on=smoothstep(.195,.958,lightLevel);
        env*=vec3(.258,.317,.42)+on*vec3(.949,.617,.371);
        env+=amber*lightLevel*.146+windowTint*.043*skyGain;
      }
      if(z>.3)env+=vec3(.056,.043,.031)+.28*windowTint*skyGain;
   }else{
     // A constellation under the skylight. Wall lights follow the flights.
     vec3 ceiling=vec3(-6.36,16.5,-9.88);
     env+=localLight(ceiling,windowTint*skyGain,5.03,1.82,n,v);
     env+=localLight(vec3(-6.54,8.17,-10.31),amber,6.61,2.47,n,v);
     env+=localLight(vec3(-.28,1.531,-1.822),amber,2.44,.899,n,v);
     env+=localLight(vec3(-2.46,.469,-2.565),vec3(1.,.459,.173),.323,.194,n,v);
     env+=localLight(vec3(2.53,.167,-2.58),vec3(1.,.68,.3),.631,.17,n,v);
     float f=round(clamp((-5.-z)/9.95,.0,1.)*3.)/3.;
     float g=round(clamp((-x-1.56)/9.95,.0,1.)*3.)/3.;
     float h=round(clamp((14.95+z)/8.28,.0,1.)*3.)/3.;
     env+=localLight(vec3(1.303,.83+5.24*f,-5.-9.95*f),amber,1.354,.416,n,v);
     env+=localLight(vec3(-1.56-9.95*g,6.071+5.24*g,-17.785),amber,1.342,.413,n,v);
     env+=localLight(vec3(-14.36,11.31+4.37*h,-14.95+8.28*h),amber,1.561,.4,n,v);
     env+=localLight(vec3(-13.,15.762,-5.17),amber,.995,.434,n,v);
     env+=localLight(vec3(-18.24,15.711,-5.32),amber,1.60,.56,n,v);
   }
   vec3 R=reflect(-v,n);
   float edge=pow(1.-clamp(dot(v,n),0.,1.),4.);
   vec3 refl=mix(vec3(.026,.017,.031),vec3(.249,.319,.431),.52+.47*R.y)*skyGain;
   refl+=amber*(.38*smoothstep(.9,.996,abs(sin((R.x+R.z)*15.+R.y)))+.29*step(.753,R.y));
   vec3 co=c*env*k*(1.-.439*metal);
   if(id==10){
      float tree=max(8.98-abs(x),abs(z-11.481)-2.4);
      float pond=max(max(abs(x)-6.962,1.514-abs(x)),min(abs(z-9.2),abs(z-15.35))-1.083);
      float pole=length(vec2(x-sign(x)*max(5.688,round(abs(x)/5.688)*5.688),z-6.46));
      float occ=.362*exp(-3.*max(.0,min(tree,pond)))+.7*exp(-4.*pole);
      co*=1.-occ;
      co+=vec3(.026,.013,.007)*exterior*exp(-.315*sq(abs(x)-3.98))*exp(-.7*sq(z-8.291));
   }
   vec3 f=mix(vec3(.044),c,metal);
   co+=f*spec*(.133+gloss*2.33);
   co+=gloss*mix(f,vec3(.59),edge)*refl*(.46+.44*gloss);
   if(id==11)co+=vec3(.083,.118,.158)+refl*.37;
   if(id==13){
      gl_FragColor=vec4(.089*refl+co,.147+edge*.237);return;
   }
   co=mix(co,vec3(.066,.065,.129),1.-exp(-sq(max(.0,dist-18.)*.00116)));
   gl_FragColor=vec4(co+.0019,1.);
 }`;

const up=new T.Vector3(0,1,0);
export function auroraCraft(group,city,lamp){
 const m=new T.Matrix4();
 group.updateMatrixWorld(true);
 const noiseTex=new T.DataTexture((()=>{
   const v=new Uint8Array(256*256*4),r=random(845226);
   for(let i=0;i<v.length;i++)v[i]=r()*255;
   return v
 })(),256,256);
 noiseTex.wrapS=noiseTex.wrapT=T.RepeatWrapping;
 noiseTex.minFilter=noiseTex.magFilter=T.LinearFilter;noiseTex.needsUpdate=true;
 const uniforms={roomMatrix:{value:group.matrixWorld.clone().invert()},eye:{value:new T.Vector3()},lightLevel:lamp,shopLight:{value:new T.Vector4(1,1,1,1)},age:{value:0},skyGain:{value:1},exterior:{value:1},noiseTex:{value:noiseTex}};
 const basic=glass=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms,side:T.DoubleSide,transparent:glass,depthWrite:!glass});
 const general=basic(false),clear=basic(true);
 const library=new Map(),colors=new Map();
 const get=(name,fn)=>{if(!library.has(name))library.set(name,fn());return library.get(name)};
 const col=name=>{
    if(Array.isArray(name))return name;
    if(!colors.has(name))colors.set(name,new T.Color(name).toArray());return colors.get(name)
 };
 const boxGeometry=new T.BoxGeometry();
 const p=new T.Vector3(),n=new T.Vector3(),ns=new T.Matrix3(),q=new T.Quaternion();
 const sz=new T.Vector3(),vec=new T.Vector3();
 function batch(parent=group){
   let v=[],no=[],paint=[],param=[],index=[];
   function add(shape,x,y,z,X,Y,Z,c,mat=0,k=1,rot){
      if(!X||!Y||!Z)return;
      const rgb=col(c),pos=shape.attributes.position,norm=shape.attributes.normal,start=v.length/3;
      if(rot?.isQuaternion)q.copy(rot);else if(rot)q.setFromEuler(new T.Euler(...rot));else q.identity();
      m.compose(vec.set(x,y,z),q,sz.set(X,Y,Z));ns.getNormalMatrix(m);
      for(let i=0;i<pos.count;i++){
        p.fromBufferAttribute(pos,i).applyMatrix4(m);
        n.fromBufferAttribute(norm,i).applyMatrix3(ns).normalize();
        v.push(p.x,p.y,p.z);no.push(n.x,n.y,n.z);paint.push(...rgb);param.push(mat,k)
      }
      if(shape.index)for(let i of shape.index.array)index.push(i+start);
      else for(let i=0;i<pos.count;i++)index.push(i+start)
   }
   const box=(x,y,z,w,h,d,c=P.cream,mat=0,k=1,rot)=>add(boxGeometry,x,y,z,w,h,d,c,mat,k,rot);
   function cyl(x,y,z,r,h,c,m,k=1,rt=r,count=16,rot){
     const ratio=+Math.abs(rt/r).toFixed(4);
     add(get('lathe'+count+'/'+ratio,()=>new T.CylinderGeometry(ratio,1,1,count)),x,y,z,r,h,r,c,m,k,rot);
   }
   function ball(x,y,z,r,c,m,k=1,sides=16){
     const [a,b,d]=Array.isArray(r)?r:[r,r,r];
     add(get('sphere'+sides,()=>new T.SphereGeometry(1,sides,Math.max(5,sides>>1))),x,y,z,a,b,d,c,m,k)
   }
   function rod(a,b,r,c,m,k=1,count=8){
      const d=new T.Vector3(...b).sub(new T.Vector3(...a)),l=d.length();if(!l)return;
      cyl((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l,c,m,k,r,count,new T.Quaternion().setFromUnitVectors(up,d.normalize()))
   }
   function hoop(x,y,z,r,wire,c,m,k=1,rot,angle=PI*2,N=52){
      const t=+(wire/r).toFixed(5);
      add(get('hoop'+N+'/'+t+'/'+angle,()=>new T.TorusGeometry(1,t,6,N,angle)),x,y,z,r,r,r,c,m,k,rot)
   }
   function end(name,material=general){
     const geo=new T.BufferGeometry();
     for(const [key,data,count] of [['position',v,3],['normal',no,3],['paint',paint,3],['param',param,2]])
       geo.setAttribute(key,new T.Float32BufferAttribute(data,count));
     geo.setIndex(index);geo.computeBoundingSphere();
     const mesh=new T.Mesh(geo,material);mesh.name=name;parent.add(mesh);
     v=[];no=[];paint=[];param=[];index=[];return mesh
   }
   return {box,cyl,ball,hoop,rod,add,end}
 }
 function sign(parent,name,x,y,z,width,height,rows,turn=0,color='#ffdba2',bg='#16292b',frame=true){
    const surface=document.createElement('canvas');
    surface.width=768;surface.height=Math.min(1480,Math.max(88,Math.round(surface.width*height/width)));
    const h=surface.height,w=surface.width,c=surface.getContext('2d');
    if(bg){c.fillStyle=bg;c.fillRect(0,0,w,h)}
    if(frame){
      c.strokeStyle='#b48955';c.lineWidth=3.3;
      c.strokeRect(9,9,w-18,h-18);c.lineWidth=1.5;c.strokeRect(16,16,w-32,h-32)
    }
    c.textAlign='center';c.textBaseline='middle';
    for(const [text,f,yPos=.5,face='Georgia',colour=color] of rows){
      c.font=(face==='Georgia'?'normal ':'500 ')+Math.round(h*f)+'px '+face;
      c.fillStyle=colour;c.fillText(text,w*.5,yPos*h,w*.89)
    }
    const tex=new T.CanvasTexture(surface);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    const mat=new T.MeshBasicMaterial({map:tex,color:new T.Color(.953,.891,.797),transparent:!bg,depthWrite:!!bg,side:T.FrontSide});
    const obj=new T.Mesh(new T.PlaneGeometry(width,height),mat);
    obj.position.set(x,y,z);obj.rotation.y=turn;obj.name=name;parent.add(obj);return obj
 }
 function tick(t,p,y){
    uniforms.age.value=t;uniforms.eye.value.set(p.x,y,p.z);
    uniforms.skyGain.value=city.solar?.interior??1;
    uniforms.exterior.value=city.solar?.street??1
 }
 return {batch,sign,clear,tick,uniforms,get hours(){return city.solar?.hours??18.85}}
}

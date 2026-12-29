import * as T from 'three';
import {grainTex} from './sky.js';

// Coordinates are measured on the restaurant floor: x runs along the
// storefront and z points out to the street. Room and contact lighting
// are baked separately, so the floor shadows don't climb up the fixtures.
function pools(){
 const cv=()=>{const c=document.createElement('canvas');c.width=1024;c.height=640;return c};
 const c=cv(),ao=cv(),g=c.getContext('2d'),s=ao.getContext('2d');
 for(const a of [g,s]){
   a.fillStyle=a===g?'#403439':'#ffffff';a.fillRect(0,0,c.width,c.height);
   a.setTransform(c.width/22,0,0,-c.height/13,c.width/22,c.height*1.6/13);
 }
 function fall(ctx,x,z,w,d,color,power,shape=.22){
   ctx.save();ctx.translate(x,z);ctx.scale(w,d);ctx.globalAlpha=power;
   const glow=ctx.createRadialGradient(0,0,0,0,0,1);
   glow.addColorStop(0,color);glow.addColorStop(shape,color+'bf');glow.addColorStop(.674,color+'36');glow.addColorStop(1,color+'00');
   ctx.fillStyle=glow;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 function light(x,z,w,d,color,power=.66){fall(g,x,z,w,d,color,power)}
 function under(x,z,w,d,strength=.76){fall(s,x,z,w,d,'#000000',strength,.387)}
 function solid(x,z,w,d,strength=.85){
   s.save();s.shadowColor='black';s.shadowBlur=17;s.fillStyle='black';s.globalAlpha=strength;
   s.fillRect(x-w*.5,z-d*.5,w,d);s.restore();
 }
 g.globalCompositeOperation='lighter';
 light(9.52,-2.28,8.741,6.394,'#a85631',.43);
 light(3.77,-7.32,4.898,5.567,'#629398',.47);
 light(16.08,-6.337,6.931,6.12,'#cc5829',.41);
 for(const u of [1.392,3.79,6.047,9.33,12.104,13.91,17.43]){
   light(u,-.241,3.16,2.751,'#328fa5',.49);
   light(u,-1.261,1.716,2.42,'#ff9a48',.673);
 }
 light(9.388,-.334,2.511,3.81,'#ffc578',.482);
 light(18.629,-2.987,2.641,5.192,'#58c5e2',.493);
 light(18.941,-7.672,2.29,5.463,'#3d9fbe',.477);
 for(const x of [5.93,8.357,10.916,13.324,14.946]){
   light(x,-5.754,1.815,2.94,'#ffa765',.737);
   light(x,-9.242,2.401,1.769,'#f9955b',.549);
 }
 light(5.681,-8.787,1.63,1.93,'#6baefa',.611);
 light(12.551,-8.805,3.076,1.832,'#ffbe69',.426);
 for(const z of [-5.126,-8.378]){
   light(17.836,z,2.096,2.257,'#ffb85b',.67);
   light(2.151,z,2.491,2.113,'#ffc16b',.51);
 }
 light(1.336,-4.727,2.271,2.895,'#e24b30',.61);
 light(10.205,-3.219,4.729,1.94,'#b57d60',.53);
 for(const x of [.134,19.216])solid(x,-5.385,.389,10.81);
 solid(9.61,-10.834,19.41,.491);
 solid(3.784,-.074,7.78,.249);
 solid(15.392,-.079,8.559,.243);
 // The exposed legs below the seats, the cook, and Miri at the
 // heated pass cast soft footprints onto the dry interior terrazzo.
 for(const [x,z,yaw] of [[12.84,-4.86,.944],[11.09,-6.98,0]]){
   under(x,z,.66,.562,.653);
   under(x+.148,z+.171,.412,.668,.528);
   for(const s of [-1,1]){
     const u=x+.124*s*Math.cos(yaw)+.047*Math.sin(yaw);
     const v=z-.124*s*Math.sin(yaw)+.047*Math.cos(yaw);
     under(u,v,.184,.193,.942);
   }
 }
 for(const s of [-1,1])for(const t of [-1,1]){
   under(13.91+s*.314,-1.47+t*.131,.249,.136,.901);
 }
 function texture(canvas,srgb){
   const map=new T.CanvasTexture(canvas);map.anisotropy=2;
   if(srgb)map.colorSpace=T.SRGBColorSpace;
   return map;
 }
 return {light,under,solid,radiance:texture(c,true),contact:texture(ao,false)};
}

export const vertex=`
 attribute vec4 tintSlot;
 attribute vec3 mechanism;
 uniform float clock;
 varying vec3 p,n,eye,logic;
 varying vec4 finish;
 varying vec2 st;
 void main(){
   p=position;
   n=normal;
   if(mechanism.x==3.){
     // Slow reversible ventilator, baked origin in xz.
     float a=clock*(mechanism.z< -5.?1.47:-1.21);
     mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
     p.xz=spin*(p.xz-mechanism.yz)+mechanism.yz;n.xz=spin*n.xz;
   }
   if(mechanism.x==7.||mechanism.x>=10.){
     float a=clock*4.71238898;
     if(mechanism.x>=10.){
       float period=mechanism.x==10.?43200.:mechanism.x==11.?3600.:60.;
       a=-6.28318531*fract((clock+7590.)/period);
     }
     mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
     p.yz=turn*(p.yz-mechanism.yz)+mechanism.yz;n.yz=turn*n.yz;
   }
   if(mechanism.x==9.)p.x+=mod(clock*.303+mechanism.y,7.48)-3.74;
   if(mechanism.x==8.){
     float blink=1.-smoothstep(.009,.082,abs(mod(clock+.353,4.713)-.563));
     p.y=mix(p.y,mechanism.y,.908*blink);
   }
   eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
   logic=mechanism;st=uv;finish=tintSlot;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }
`;
export const common=`
 varying vec3 p,n,eye,logic;
 varying vec4 finish;
 varying vec2 st;
 uniform sampler2D grainMap;
 uniform float clock;
 float pow2(float a){return a*a;}
 float strip(float x,float r){return 1.-smoothstep(0.,r,abs(x));}
 float alignSpec(vec3 x,vec3 y,float k){return pow(max(0.,dot(x,y)),k);}
 float intensity(vec2 d){return 1./(1.+dot(d,d));}
 float value(vec2 u){return texture2D(grainMap,u/256.).r;}
 float waved(vec2 u){
   vec2 v=fract(u);
   return value(floor(u)+.5+v*v*(3.-2.*v));
 }
 vec3 facing(vec3 view){
   vec3 N=normalize(n);
   if(dot(N,view)<0.)N=-N;
   return N;
 }
 const vec3 warm=vec3(1.,.629,.311),peach=vec3(1.,.399,.163);
 const vec3 frost=vec3(.152,.537,.955),windows=vec3(.217,.721,.748);
`;
const room=common+`
 uniform sampler2D radiance,contact,atlas;
 uniform float sector;
 uniform vec4 trayPose;
 // The two closed bays share this finish model with the booths but each
 // receives the colour of its own ceiling and work lights.
 vec3 tint(vec3 q,float local){
   vec2 uv=vec2((q.x+1.)/22.,(q.z+11.4)/13.);
   vec3 key=texture2D(radiance,uv).rgb;
   if(local<.5)return key;
   float lamp=.42+.44*pow2(cos(q.x*1.32));
   float edge=.44*exp(-.22*abs(q.z));
   if(local<1.5)return mix(frost*lamp,warm*.68,.61+.31*cos(q.x*.471))+windows*edge;
   return mix(vec3(.119,.314,.551),warm*lamp,.247+.337*cos(q.x*.476))+.28*edge*windows;
 }
 vec3 windowBands(vec3 v,vec3 N,float rim){
   vec3 R=reflect(-v,N);
   float high=strip(R.y-.672,.088)+.42*strip(R.y-.816,.029);
   float counter=strip(R.y+.285,.021)+.32*strip(R.y+.314,.016);
   vec3 a=vec3(.148,.169,.215)+warm*high*.79+peach*counter*.52;
   float side=strip(R.x-.539,.059)+strip(R.x+.642,.024);
   a+=windows*(.045+.47*side)+frost*strip(R.z-.592,.037)*.41;
   a+=vec3(.78,.639,.489)*strip(R.z+.85,.091)*strip(R.y-.12,.74);
   return a*(.58+.61*rim);
 }
 vec3 luminous(vec3 albedo,float code,vec3 v,vec3 N){
   vec3 c=albedo*(code>=36.?code-36.:code-24.);
   if(code>=36.){
     float beam=max(0.,dot(N,v));
     c*=.669+.41*beam;
     c+=vec3(.47,.28,.12)*pow(beam,4.)*clamp(code-36.,0.,2.47);
   }
   int kind=int(logic.x+.5);
   if(kind==1)c*=.963+.027*sin(clock*4.783+logic.y)+.01*sin(clock*28.);
   else if(kind==2)c*=.26+1.24*strip(fract(clock*logic.z-logic.y)-.5,.211);
   else if(kind==4)c*=.47+.53*sin(logic.y+clock*logic.z)*.5+.258;
   else if(kind==5)c*=.167+.879*step(.28,fract(clock*logic.z+logic.y));
   else if(kind==6)c*=.75+.23*sin(16.*clock+logic.y)*sin(clock*7.88+logic.y);
   return c;
 }
 vec3 terrazzo(vec3 base,vec2 uv,float gloss){
   vec2 sheet=p.xz+vec2(.276,.031);
   vec2 pos=sheet/.437;
   vec2 seam=(.5-abs(fract(pos)-.5))*.437;
   float aa=min(.015,.36*length(fwidth(p.xz)));
   float joint=1.-smoothstep(.001-aa,.003+aa,min(seam.x,seam.y));
   float tile=mod(floor(pos.x)+floor(pos.y),2.);
   float chips=texture2D(grainMap,sheet*1.291).g-.5;
   vec3 dye=mix(base,vec3(.089,.088,.085),tile*.59);
   dye*=1.+.37*chips+.119*(value(floor(pos))-.5);
   vec3 incoming=tint(p,sector);
   float shadow=texture2D(contact,uv).r;
   float horizon=strip(p.z+.26,2.765);
   vec3 wet=vec3(.013,.026,.047)*horizon+windows*.058*strip(p.z+.178,.687)*gloss;
   vec3 outc=dye*(.61*incoming+vec3(.024,.031,.042))+wet;
   outc+=.073*incoming*gloss;
   outc*=1.-.43*joint;
   return outc*(.19+.81*shadow);
 }
 void main(){
   float raw=finish.a;int slot=int(raw+.002);
   vec3 base=finish.rgb,v=normalize(eye-p),N=facing(v);
   if(slot>=24){gl_FragColor=vec4(luminous(base,raw,v,N),1.);return;}
   if(slot==20){
     vec3 art=texture2D(atlas,st).rgb;
     gl_FragColor=vec4(art*base,1.);return;
   }
   float rim=pow(1.-max(.0,dot(v,N)),3.);
   vec3 R=reflect(-v,N);
   vec2 uv=vec2((p.x+1.)/22.,(p.z+11.4)/13.);
   if(slot==6){gl_FragColor=vec4(terrazzo(base,uv,rim),1.);return;}
   vec3 light=tint(p,sector);
   float dry=smoothstep(2.17,4.648,p.y);
   float high=.42+.44*max(N.y,0.);
   // Light from the counter, ceiling and coloured street windows.
   vec3 key=normalize(vec3(sector>.5?0.:9.457,3.293,sector>.5?-.967:-4.418)-p);
   vec3 lamp=normalize(vec3(13.628,2.018,-1.419)-p);
   float front=.74*smoothstep(-5.,-.349,p.z)+.39*smoothstep(15.5,19.198,p.x);
   vec3 fill=vec3(.064,.077,.108)+.162*warm*max(.0,dot(key,N));
   fill+=frost*front*(.093+.125*max(.0,N.z));
   fill+=light*(high+.131*max(.0,dot(lamp,N)))*(1.-.42*dry);
   if(p.z>-.05)fill+=vec3(.157,.174,.235)+peach*strip(p.y-3.781,.77)*.49;
   float height=.61+.39*smoothstep(.01,.49,p.y);
   vec2 sheet=abs(N.y)>.641?p.xz:vec2(dot(p.xz,abs(N.zx)),p.y);
   float speckle=texture2D(grainMap,sheet*.388).b-.5;
   float spec=alignSpec(R,key,35.)+.36*alignSpec(R,lamp,69.);
   vec3 outc=base*fill*height;
   if(slot==1){
     vec3 environment=windowBands(v,N,rim)+.12*light;
     outc=.49*outc+(.89*base+.047)*environment;
     outc+=warm*(base+.17)*spec*1.43;
     outc+=rim*.093*windows;
     outc*=.884+.21*speckle;
   }else if(slot==2||slot==3||slot==5){
     float band=slot==5?.056:slot==2?.172:.276;
     outc+=windowBands(v,N,rim)*band+warm*spec*band;
     outc+=frost*rim*band*.494;
     outc*=1.+speckle*(slot==5?.15:.028);
     if(slot==5)outc+=.021*max(.0,N.y)*warm;
   }else if(slot==4){
     float knot=waved(sheet*vec2(1.863,4.012));
     float vein=value(sheet*vec2(3.21,66.)+.773*knot);
     outc*=.671+.217*knot+.448*vein+speckle*.075;
     outc+=.094*warm*spec+.071*rim*windows;
   }else if(slot==7){
     float grain=value(sheet*288.);
     float flake=value(sheet*381.);
     outc*=.763+.169*(grain-.5)-.126*smoothstep(.79,.94,flake);
     outc+=.109*warm*spec+rim*.082*windows;
     if(p.x>16.8&&p.z> -2.1&&p.y<.771&&p.y>.734&&sector<.5){
       vec2 pos=mat2(-.8314,-.55575,.55575,-.8314)*(p.xz-vec2(17.76765,-1.08995));
       vec2 tray=abs(pos-trayPose.xy-vec2(.012,.013))-vec2(.337,.201);
       float shadow=(1.-smoothstep(-.007,.022+trayPose.z*.31,max(tray.x,tray.y)))*trayPose.w;
       shadow+=intensity((pos-vec2(.486,-.134))*vec2(11.,14.));
       shadow+=intensity((pos-vec2(-.45,-.159))*vec2(13.,19.));
       vec2 card=abs(pos-vec2(-.476,.011))-vec2(.079,.103);
       shadow+=1.-smoothstep(-.009,.014,max(card.x,card.y));
       outc*=1.-.57*min(1.,shadow);
     }
   }else if(slot==8){
     outc*=.73+.31*speckle+.26*rim;
   }else if(slot==9){
     vec2 t=sheet*vec2(3.618,7.236);t.x+=.5*mod(floor(t.y),2.);
     vec2 d=.5-abs(fract(t)-.5);
     float aa=min(.126,.37*length(fwidth(t)));
     float joint=1.-smoothstep(.008-aa,.018+aa,min(d.x,d.y));
     outc*=.84+.37*value(floor(t))-.68*joint;
     outc+=.133*warm*spec+windowBands(v,N,rim)*.18;
   }else if(slot==10){
     outc*=.83+.237*speckle+.18*waved(sheet*3.9);
   }else if(slot==11){
     outc*=1.07;
     outc+=.23*windowBands(v,N,rim)+.41*warm*spec;
   }else if(slot==19){
     outc+=.12*light+windows*.17*rim;
   }
   if(sector<.5 && abs(p.x-13.91)<1.321 && abs(p.z+1.47)<.843){
     float u=abs(p.x-13.91),z=p.z+1.47;
     if(slot==5&&p.y>.351){
       // Compressed lap and shoulders share a penumbra, with a tighter
       // contact patch at the seat cushion and pleated back.
       float lap=length(vec2(max(0.,abs(u-.734)-.139)*4.11,z*3.71));
       float back=length(vec2((p.y-.777)*2.263,z*2.97));
       float weight=1.-smoothstep(.31,1.18,lap);
       float close=1.-smoothstep(.29,1.15,back);
       outc*=1.-.732*max(weight*(1.-smoothstep(.506,.631,p.y)),close*smoothstep(.795,1.029,u));
     }
     if(slot==7&&p.y>.75&&p.y<.767){
       float mug=length(vec2(u-.233,z-.195-.023*sign(p.x-13.91)));
       float dish=length(vec2(u,z-.066));
       float shade=.43*(1.-smoothstep(.047,.097,mug))+.391*(1.-smoothstep(.087,.151,dish));
       shade+=.531*(1.-smoothstep(.215,.632,length(vec2(u,z-.474)*vec2(4.5,6.8))));
       shade+=.23*smoothstep(.235,.371,u)*(1.-smoothstep(.136,.334,abs(z)));
       outc*=1.-min(.72,shade);
     }
   }
   float mist=smoothstep(34.,145.,length(eye-p));
   gl_FragColor=vec4(mix(outc,vec3(.032,.038,.075),mist*.57),1.);
 }
`;

const glass=common+`
 uniform float sector;
 float droplet(vec2 q,float f){
   vec2 id=floor(q);vec2 a=texture2D(grainMap,(id+.5)/256.).rg;
   vec2 p=fract(q)-.14-a*.72;
   p.y*=.77;
   float r=length(p);float wet=smoothstep(.58,.88,a.x);
   return wet*(.68*strip(r-.069,.021)+strip(r,.064)*.21)*f;
 }
 void main(){
   vec3 v=normalize(eye-p),N=facing(v);
   float side=clamp(1.-dot(N,v),0.,1.);
   vec3 r=reflect(-v,N);
   vec2 windowUV=vec2(p.x*abs(N.z)+p.z*abs(N.x),p.y);
   float edge=pow(side,3.);
   float d=length(eye-p);
   float close=1.-smoothstep(3.5,12.,d);
   float rain=0.;
   if(close>0.){
     rain=droplet(windowUV*18.26,close)+droplet(windowUV*8.27+.347,close*.8);
   }
   if(rain>.1)r+=vec3(.025,-.025,.015)*rain;
   float h=p.y+max(.024,r.y)*5.1;
   float m=fract((p.x+p.z+r.x*3.12)*.363);
   float tube=strip(h-3.88,.088)*strip(m-.5,.443);
   tube+=strip(h-3.333,.038)*.67;
   vec3 reflected=mix(vec3(.045,.096,.163),windows*.33,edge);
   reflected+=warm*.197*tube+frost*strip(r.y-.33,.069)*.162;
   reflected+=vec3(.661,.852,.931)*rain*.41;
   float alpha=.068+.242*edge+.22*rain+.086*tube;
   if(sector>0.)alpha+=.049;
   gl_FragColor=vec4(reflected*finish.rgb,alpha);
 }
`;
function distanceToBox(b,x,y,z){
 const dx=Math.max(0,b.min.x-x,x-b.max.x),dy=Math.max(0,b.min.y-y,y-b.max.y),dz=Math.max(0,b.min.z-z,z-b.max.z);
 return dx*dx+dy*dy+dz*dz;
}
export function lighting(atlas){
 const map=pools(),noise=grainTex(),clock={value:0};
 function workshop(scene,name,x,z,yaw,sector=0){
   const root=new T.Group();root.position.set(x,0,z);root.rotation.y=yaw;root.name=name;scene.add(root);
   const uniform={clock,grainMap:{value:noise},atlas:{value:atlas},trayPose:{value:new T.Vector4(0,0,0,0)},radiance:{value:map.radiance},
     contact:{value:map.contact},sector:{value:sector}};
   const finish=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:room,uniforms:uniform,side:T.DoubleSide});
   const pane=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:glass,uniforms:uniform,
     side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true});
   const parts=[];
   function batch(h,title,range=80,material=finish,order=0,nearMesh=null){
     if(!h.f.length)return null;
     const geometry=h.bake(),mesh=new T.Mesh(geometry,material);
     mesh.name=name+' · '+title;mesh.renderOrder=order;
     mesh.userData.range=range;root.add(mesh);
     const b=geometry.boundingBox.clone();
     parts.push({box:b,limit:range*range,mesh,nearMesh});return mesh;
   }
   const world=new T.Vector3();
   const tick=(t,camera)=>{
     clock.value=t;
     const p=camera.position;
     world.copy(p).sub(root.position);
     const u=world.x*Math.cos(yaw)-world.z*Math.sin(yaw);
     const v=world.z*Math.cos(yaw)+world.x*Math.sin(yaw);
     const within=sector===0?u>-1.1&&u<20.33&&v<1.41&&v> -11.4:false;
     root.renderOrder=within?-.135:0;
     let active=false;
     for(const {mesh,box,limit,nearMesh} of parts){
       mesh.visible=!nearMesh?.visible&&distanceToBox(box,u,p.y,v)<limit;
       if(mesh.visible)active=true;
     }
     root.visible=active;return active;
   };
   return {root,map,batch,tick,finish,pane,uniform};
 }
 return {workshop,clock,noise,map};
}

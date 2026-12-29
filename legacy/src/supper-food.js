import * as T from 'three';
import {random} from './sky.js';
import {common,vertex} from './supper-light.js';
import {Craft,pi,cs,sn,clamp,ease,glaze,steel,lacquer,wool,tube,blue,teal,wine,cream,amber,
 brass,almond,porcelain,chrome,mirror} from './supper-craft.js';
import {signs} from './supper-print.js';
import {glasses,lemonade,latte} from './supper-drink.js';
import {melt,stack} from './supper-dish.js';
import {sunny} from './supper-sunny.js';

// Three orthographic depth plates travel with each tray. Their texels are
// baked directly from the meshes once, so a thin straw, the fork tines,
// chips and berries shadow one another without a scene-wide shadow pass.
function bakeTray(h){
 const W=512,H=336;
 const buffer=new Uint8Array(W*H*4);
 const vertices=h.v,tri=h.f;
 const proj=new Float32Array(vertices.length);
 for(const [channel,dx,dz] of [[0,.428,.493],[1,-.513,-.338],[2,0,0]]){
   for(let j=0;j<vertices.length;j+=3){
     const y=vertices[j+1];
     proj[j]=(vertices[j]+dx*y+.473)*W/.946-.5;
     proj[j+1]=(vertices[j+2]+dz*y+.319)*H/.638-.5;
     proj[j+2]=y*846.;
   }
   for(let i=0;i<tri.length;i+=3){
     const a=3*tri[i],b=3*tri[i+1],c=3*tri[i+2];
     const x=proj[a],z=proj[a+1],h0=proj[a+2];
     const u=proj[b],v=proj[b+1],h1=proj[b+2];
     const r=proj[c],q=proj[c+1],h2=proj[c+2];
     const det=(u-x)*(q-z)-(v-z)*(r-x);
     if(Math.abs(det)<.0001)continue;
     const l=Math.max(0,Math.ceil(Math.min(x,u,r))),R=Math.min(W-1,Math.floor(Math.max(x,u,r)));
     const t=Math.max(0,Math.ceil(Math.min(z,v,q))),B=Math.min(H-1,Math.floor(Math.max(z,v,q)));
     for(let j=t;j<=B;j++)for(let k=l;k<=R;k++){
       const w1=((k-x)*(q-z)-(j-z)*(r-x))/det;
       const w2=((j-z)*(u-x)-(k-x)*(v-z))/det;
       if(w1<0||w2<0||w1+w2>1)continue;
       const d=h0+(h1-h0)*w1+(h2-h0)*w2,offset=4*(k+W*j)+channel;
       if(buffer[offset]<d)buffer[offset]=Math.min(255,Math.round(d));
     }
   }
 }
 const map=new T.DataTexture(buffer,W,H,T.RGBAFormat);
 map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;return map;
}

const shader=common+`
 uniform sampler2D atlas,shadowPlate;
 uniform float course;
 float occlusion(vec2 dir,int channel,float radius,float bias){
   vec2 uv=(p.xz+dir*p.y+vec2(.473,.319))/vec2(.946,.638);
   float delta=texture2D(shadowPlate,uv)[channel]*.30142-p.y;
   float d=clamp(max(0.,delta)*.086+radius,.00131,.015);
   vec2 r=d/vec2(.946,.638);
   vec2 a=vec2(.661,.234)*r,b=vec2(-.234,.661)*r;
   vec4 sampleY=.30142*vec4(texture2D(shadowPlate,uv+a)[channel],texture2D(shadowPlate,uv-a)[channel],
     texture2D(shadowPlate,uv+b)[channel],texture2D(shadowPlate,uv-b)[channel]);
   float edge=bias+d*.524;
   return dot(smoothstep(vec4(bias),vec4(edge),sampleY-p.y),vec4(.198))+.208*smoothstep(bias,edge,delta);
 }
 float softBox(vec2 a,vec2 size,float radius){
   vec2 d=abs(a)-size+radius;
   return min(max(d.x,d.y),0.)+length(max(d,vec2(0.)))-radius;
 }
 vec3 reflectedRoom(vec3 r,vec3 tint){
   float horizon=strip(r.y-.118,.236);
   vec3 chrome=vec3(.12,.15,.178)+windows*strip(r.x-.424,.07)*.49+warm*strip(r.z+.69,.086)*.69;
   chrome+=warm*strip(r.y-.77,.116)*.74+peach*strip(r.y+.16,.047)*.914;
   chrome+=frost*.44*strip(r.x+.676,.061);
   chrome*=.44+.78*smoothstep(-.85,.31,r.y);
   return chrome*tint*(1.+horizon*.514);
 }
 void main(){
   vec3 base=finish.rgb,N=facing(normalize(eye-p));
   float raw=finish.a;int mat=int(raw+.002);
   vec3 V=normalize(eye-p),R=reflect(-V,N);
   float edge=1.-max(0.,dot(V,N));edge=edge*edge*edge;
   vec3 key=normalize(vec3(-.428,1.,-.493)-p*.286);
   vec3 lamp=normalize(vec3(.513,1.,.338)-p*.363);
   float bias=.0016+.0021*(1.-abs(N.y));
   float shadeA=occlusion(vec2(.428,.493),0,.00217,bias);
   float shadeB=occlusion(vec2(-.513,-.338),1,.00247,bias);
   float ao=smoothstep(bias,.011,texture2D(shadowPlate,(p.xz+vec2(.473,.319))/vec2(.946,.638)).b*.30142-p.y);
   float front=max(.0,dot(N,lamp));
   float back=max(.0,dot(N,key));
   vec3 daylight=vec3(.107,.181,.273);
   vec3 lit=daylight*(.643+.33*max(.0,N.x))+vec3(1.,.713,.46)*(.108+.702*back)*(1.-.84*shadeA)+
     vec3(.947,.803,.651)*(.081+.467*front)*(1.-.716*shadeB);
   vec2 q=abs(N.y)>.49?p.xz:p.xz*abs(N.zx)+vec2(1.,.3)*p.y;
   float speck=value(q*1233.2);
   float blot=value(q*313.9);
   float wide=waved(q*61.319);
   float wet=alignSpec(R,key,37.)*.96*(1.-shadeA)+alignSpec(R,lamp,61.)*.81*(1.-shadeB);
   float side=strip(R.x+.584,.096)*strip(R.y-.478,.667);
   float glaze=strip(R.x-.739,.034)*strip(R.y-.029,.753);
   vec3 outc=base*lit;
   if(mat>=24)outc=base*(raw-24.);
   else if(mat==20)outc=base*texture2D(atlas,st).rgb;
   else if(mat==1){
     outc=base*(.24*lit+reflectedRoom(R,vec3(1.)))+.72*wet*warm;
     outc+=.04+edge*.19*windows+glaze*.48;
   }else if(mat==2||mat==3){
     float k=mat==2?.39:.263;
     outc+=k*(wet*warm+side*windows*.39+glaze*vec3(.55,.49,.39));
     outc+=edge*daylight*.69;
   }else if(mat==4){
     float fibre=value(q*vec2(108.,2719.));
     outc*=.78+.39*fibre;
   }else if(mat==7){
     outc*=.74+.33*blot+.18*speck;
     outc+=.144*wet*warm;
   }else if(mat==8){
     outc*=.73+speck*.28;
   }else if(mat==11){
     // Distinct swirls of crema and milk, or ruby grapefruit cordial.
     float y=p.y;
     float smoke=waved(vec2(p.x*88.+p.z*74.,y*22.));
     float curl=waved(vec2(p.x*173.+p.z*148.,y*53.)+smoke*3.42);
     float swirl=smoke*.61+curl*.39;
     if(course<.5){
       vec3 lower=vec3(.596,.016,.021),upper=vec3(1.,.287,.079);
       base=mix(lower,upper,smoothstep(.013,.159,y+swirl*.029));
       base+=vec3(.32,.084,.062)*swirl*swirl;
       outc=base*(lit*.46+vec3(.44,.36,.27))+vec3(.313,.055,.022)*edge;
     }else{
       vec3 milk=vec3(.746,.532,.331),roast=vec3(.166,.046,.014);
       float s=smoothstep(.048,.115,y+swirl*.124-.046);
       base=mix(milk,roast,s)+vec3(.057,.041,.016)*curl;
       outc=base*(lit*.87+.132);
     }
     outc+=.114*wet*warm+.12*side*windows;
   }else if(mat==12||mat==18){
     // Toasted porous crust, with darker spots around individual bubbles.
     float bubble=smoothstep(.78,.93,speck)*smoothstep(.43,.71,blot);
     float warmth=.746+.157*speck+.228*wide+.079*blot;
     outc*=warmth*(1.-.437*bubble);
     outc+=vec3(.086,.042,.019)*max(.0,N.y)*(1.-blot);
     outc+=warm*(.13*wet+.076*side)*smoothstep(.26,.789,wide);
   }else if(mat==13){
     float crisp=smoothstep(.63,.91,.58*blot+.42*speck);
     outc*=.356+.62*blot+.58*wide+.31*speck;
     outc+=vec3(.287,.124,.033)*crisp*(.47+.53*front);
     outc+=warm*.46*wet*crisp;
   }else if(mat==14||mat==15){
     outc*=.738+.216*speck+.29*wide;
     outc+=.21*base*max(0.,1.-N.y);
     outc+=warm*wet*(mat==14?.18:.49)+edge*windows*.067+side*.064;
   }else if(mat==16){
     outc*=.619+.221*blot+.162*speck+.23*wide;
     outc+=vec3(.153,.108,.056)*smoothstep(.887,.964,speck);
   }else if(mat==17){
     outc=base*(.681+.261*wide+.179*speck)+warm*wet*.56+edge*.537*windows+side*.193;
   }else if(mat==21){
     vec2 pat=fract(p.xz/.012);
     float pattern=step(.5,pat.x)+step(.5,pat.y);
     outc=mix(base,vec3(.416,.047,.028),.182*pattern)*lit*(.823+speck*.221);
   }else if(mat==22){
     outc=base*(.713+.217*wide+.143*speck)+.051*warm*wet;
   }else outc*=.847+.229*speck;
   // Table, plate and tabletop shadows use separate contact heights.
   if(p.y<.031){
     float plate=length(p.xz-vec2(-.093,.018));
     float cup=length(p.xz-vec2(.221,-.078));
     float under=softBox(p.xz-vec2(.131,.011),vec2(.057,.059),.013);
     float d=1.;
     if(p.y<.0178)d*=.44+.56*smoothstep(.111,.175,plate);
     d*=.52+.48*smoothstep(.073,.124,plate);
     d*=.6+.4*smoothstep(.031,.071,cup);
     d*=.61+.39*smoothstep(-.017,.028,under);
     outc*=d;
   }
   outc*=1.-.231*ao;
   if(mat==20)outc*=.911-.204*shadeA;
   gl_FragColor=vec4(max(outc,vec3(.00021)),1.);
 }
`;
function tray(h,b){
 const c=b?blue:teal,d=b?0xb26846:brass;
 h.cushion(0,.006,0,.672,.012,.403,.034,.003,c,lacquer,7);
 h.trim(0,.016,0,.669,.401,.034,.016,d,steel,6);
 h.cushion(0,.013,0,.656,.004,.387,.032,.001,b?0xf9dfb8:0xeed4ac,21,6);
 h.cushion(0,.016,0,.645,.003,.371,.024,.0008,b?0xf7dec1:0xf6d39f,wool,6);
 h.trim(0,.0174,0,.651,.383,.024,.003,teal);
 // Thin-glazed stoneware with a contrasting pin line and a raised foot.
 const x=-.093,z=.018;
 h.turn(x,0,z,[[.01,.018],[.082,.018],[.089,.021],[.116,.023],[.148,.036],[.154,.039],
   [.154,.044],[.149,.047],[.139,.045],[.115,.032],[.094,.028],[0,.028]],
   b?0xbe5450:porcelain,glaze,58);
 h.ring(x,.045,z,.151,.00182,b?cream:teal,glaze,60,5);
 h.ring(x,.0429,z,.136,.00096,b?wine:amber,glaze,58,4);
 h.at(.259,.019,.101,-.135,()=>{
   h.box(0,0,0,.094,.002,.144,almond,wool);
   h.label(0,.0016,0,.093,.142,signs.docket,.94,0,-pi*.5);
 });
 h.at(-.281,.019,.006,-.084,()=>{
   h.cushion(0,0,0,.073,.006,.272,.004,.001,cream,wool,2);
   h.cushion(0,.004,.001,.066,.004,.262,.004,.001,0xe9efdb,wool,2);
   h.box(0,.0065,.071,.064,.001,.039,teal,lacquer);
   h.label(0,.0072,.071,.035,.035,signs.brand,1.31,0,-pi*.5);
   // Flared fork with four tapered tines.
   const x=-.012;
   h.cushion(x,.011,.046,.013,.005,.119,.006,.0018,chrome,steel,4);
   h.rail([x,.012,.018],[x,.012,-.067],.0035,chrome,steel,7);
   h.cushion(x,.011,-.066,.026,.005,.017,.006,.001,mirror,steel,4);
   for(let i=0;i<4;i++){
     const u=x+(i-1.5)*.0067;
     h.tube([[u,.012,-.068],[u,.01,-.088],[u,.015,-.109]],v=>.00225-v*.0012,chrome,steel,6);
   }
   h.cushion(.016,.011,.049,.015,.006,.114,.006,.002,chrome,steel,3);
   h.cushion(.016,.011,-.058,.013,.003,.114,.006,.001,mirror,steel,4);
 });
}
// Arrival is authored in guest coordinates. At the handoff the tray is
// already above the napkin box; slide over it, lower to the tabletop only
// once clear. An old tray traverses the same path backwards before that.
export function supperTray(a,seat,table){
 const world=a.root;
 const theta=seat.a-pi*.5;
 const baseX=seat.z-95.3+sn(theta)*.676;
 const baseZ=9-seat.x+cs(theta)*.676;
 const deliver=sunny(a,baseX,baseZ,pi+theta,table);
 const dishes=[];
 for(let i=0;i<2;i++){
   const group=new T.Group();group.name=i?'SUNDOG · Blue Hour':'SUNDOG · Solar Melt';
   group.renderOrder=-.21;
   group.position.set(baseX,table,baseZ);group.rotation.y=pi+theta;
   world.add(group);
   const h=new Craft(),crystal=new Craft();
   const rng=random(830+17*i);
   h.at(-.093,.0284,.018,-.09,()=>i?stack(h,rng):melt(h,rng));
   if(i)latte(h,crystal,rng);else lemonade(h,crystal,rng);
   // Opaque food is emitted before the paper and platter, so hidden
   // surfaces do not pay the per-fragment cost of all three light maps.
   tray(h,i===1);
   const food=new T.ShaderMaterial({uniforms:{...a.uniform,course:{value:i},shadowPlate:{value:bakeTray(h)}},vertexShader:vertex,
     fragmentShader:shader,side:T.DoubleSide});
   const solid=new T.Mesh(h.bake(),food);
   solid.name=group.name+' · tray';solid.renderOrder=-.331;
   const glass=new T.Mesh(crystal.bake(),glasses(a.uniform));
   glass.name=group.name+' · condensation';glass.renderOrder=1.633;
   group.add(solid,glass);
   dishes.push(group);
 }
 return (t,camera,choice,began,previous)=>{
   const p=camera.position,x=9-baseZ,z=95.3+baseX;
   const distance=Math.hypot(x-p.x,z-p.z,table-p.y);
   const near=distance<7.38;
   const age=t-began;
   const slot=age<.571?previous:choice;
   const pose=a.uniform.trayPose.value;
   pose.set(0,0,0,0);
   for(let i=0;i<2;i++){
     const group=dishes[i];
     group.visible=near&&i===slot;
     if(!group.visible)continue;
     const u=age<.571?clamp((age-.06)/.511):clamp((1.46-age)/.889);
     const side=ease((u-.112)/.888);
     const lift=.218*ease(u/.244)+.025*side;
     const dx=1.115*side,dz=.3*ease((u-.099)/.324);
     group.position.set(baseX-dx*cs(theta)-dz*sn(theta),table+lift,baseZ+dx*sn(theta)-dz*cs(theta));
     group.rotation.y=pi+theta;
     pose.set(dx,dz,lift,1-ease(lift/.296));
   }
   deliver(t,age,slot,pose,distance);
 };
}

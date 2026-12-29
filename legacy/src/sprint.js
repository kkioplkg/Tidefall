import * as T from 'three';
import {Hull,METAL,BODY,LIGHT,CLOTH,TYRE,GLASS,ACCENT} from './vehicles-material.js';
import {ink} from './lettering.js';
const tire=0x14131e,carbon=0x24202b,black=0x090b13,alum=0x8e8f99,bronze=0xab6d3f,polar=0xe1ded2;
const red=[3.35,.019,.004],amber=[3.65,1.59,.124],white=[2.09,3.75,4.2],aqua=[.023,2.19,2.65];
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/n,i));
const round=2*Math.PI;
function wheel(h,x,r,t,front){
 const ring=(s,profile,k,m=METAL,n=48)=>h.ring(x,r,0,s,profile,k,m,n);
 const at=(a,rad,z)=>[x+Math.cos(a)*rad,r+Math.sin(a)*rad,z];
 for(const s of [-1,1]){
  ring(s,[[r,0],[r-.005,.44*t],[r-.021,.73*t],[r-.042,.93*t],[r-.071,t],[r-.109,.98*t],[r-.122,.82*t]],tire,TYRE);
  ring(s,[[r-.062,t+.001],[r-.067,t+.002]],0x656371,TYRE);
  ring(s,[[r-.107,.945*t],[r-.094,t],[r-.1,t+.01],[r-.116,t+.012],[r-.12,t-.036],[r-.13,t-.042],[r-.13,0]],0x5c5262);
  ring(s,[[r-.094,t+.005],[r-.103,t+.011]],aqua,ACCENT);
  ring(s,[[.0,t+.053],[.045,t+.053],[.052,t+.041],[.056,t-.009],[.077,t-.019],[.078,.0]],0x50495c);
  ring(s,[[.042,t+.054],[.021,t+.054]],bronze);
  ring(s,[[.022,t+.058],[.016,t+.061],[0.,t+.062]],alum,METAL,6);
  let brake=r-.161;
  ring(s,[[brake,.8*t],[brake-.002,.8*t+.004],[brake-.044,.8*t+.004],[brake-.044,.8*t]],alum);
  for(let j=0;j<64;j++){
   const a=j*round/64;
   if(j%2===1){
    let c=a+.077;
    h.q(at(a,r-.004,.37*t*s),at(a+.014,r-.004,.37*t*s),at(c+.014,r-.023,.8*t*s),at(c,r-.023,.8*t*s),black,TYRE);
    h.q(at(a+.028,brake-.016,s*(t*.8+.005)),at(a+.087,brake-.016,s*(t*.8+.005)),at(a+.067,brake-.026,s*(t*.8+.005)),at(a+.023,brake-.026,s*(t*.8+.005)),carbon);
   }
   if(j%8===0){
    let top=r-.123;
    h.q(at(a-.21,.041,s*t*.59),at(a+.21,.041,s*t*.59),at(a+.54,top,s*(t-.034)),at(a+.41,top,s*(t-.034)),0x625566);
    h.rail(at(a,.064,s*t*.47),at(a-.23,top,s*(t-.053)),.009,0x888392);
    h.rail(at(a,.061,s*t*.62),at(a+.21,brake-.027,s*t*.78),.011,carbon);
    const label=front?polar:0x8d8892;
    h.q(at(a+.1,r-.085,s*t*1.005),at(a+.29,r-.085,s*t*1.005),at(a+.287,r-.07,s*t*1.005),at(a+.1,r-.07,s*t*1.005),label,TYRE);
   }
  }
  h.box(x-.16,r+.08,s*(t*.8+.006),.071,.145,.057,front?0xff7238:0x922b1a);
 }
 const fender=series(26,(u,i)=>{
  const a=(front?.128:.295)*Math.PI+.73*Math.PI*i/25;
  return [-1,-.87,-.65,0,.65,.87,1].map((k,j)=>at(a,r+[.004,.041,.05,.053,.05,.041,.004][j],(t+.019)*k));
 });
 h.skin(fender,0x555566,METAL);
 for(const s of [0,6])for(let j=1;j<26;j++)h.rail(fender[j-1][s],fender[j][s],.0055,0xe77237);
}
function bikeGeometry(){
 const h=new Hull();
 const skin=(sections,c,m)=>h.skin(sections.map(([x,y,z,height])=>[
   [x,y-.61*height,-z],[x,y+.24*height,-z],[x,y+.76*height,-z*.85],[x,y+.97*height,-z*.41],[x,y+height,0],
   [x,y+.97*height,z*.41],[x,y+.76*height,z*.85],[x,y+.24*height,z],[x,y-.61*height,z],
   [x,y-height,z*.73],[x,y-height,-z*.73],[x,y-.61*height,-z]
 ]),c,m);
 wheel(h,1.035,.39,.113,true);wheel(h,-.982,.434,.154,false);
 skin([[-.95,.78,.09,.029],[-.57,.646,.176,.21],[-.33,.58,.225,.365],[.14,.539,.233,.314],[.45,.52,.201,.265],[.653,.77,.116,.148],[.721,.834,.1,.042]],carbon,METAL);
 skin([[-1.275,.99,.06,.006],[-1.16,.988,.168,.058],[-.843,.972,.218,.091],[-.55,.896,.193,.063],[-.11,.84,.142,.043],[.13,.855,.08,.026]],0xeeeeee,BODY);
 skin([[-1.058,1.023,.149,.041],[-.829,1.033,.201,.067],[-.6,.962,.206,.051],[-.405,.923,.172,.038],[-.096,.901,.164,.044],[.098,.883,.143,.042]],0x33272a,CLOTH);
 skin([[-.113,.862,.093,.035],[.071,.93,.209,.128],[.313,.978,.276,.161],[.494,.953,.237,.167],[.658,.81,.152,.132],[.674,.798,.126,.037]],0xffffff,BODY);
 skin([[.512,1.023,.076,.052],[.657,1.05,.186,.154],[.799,1.013,.197,.119],[.974,.965,.123,.076],[1,.954,.097,.029]],0xfffcfa,BODY);
 skin([[.541,1.271,.094,.009],[.623,1.234,.154,.018],[.75,1.159,.166,.048],[.843,1.097,.123,.049],[.899,1.049,.108,.021]],0x162339,GLASS);
 h.box(.946,.934,0,.113,.087,.272,black);
 h.box(1.004,.961,0,.005,.014,.257,white,LIGHT);
 h.box(-1.23,.965,0,.087,.053,.247,red,LIGHT);
 h.box(-1.197,.924,0,.113,.037,.184,black);
 h.box(.318,1.136,0,.136,.011,.095,carbon);
 h.box(.316,1.144,0,.105,.007,.076,alum);
 for(let s of [-1,1]){
  const z=t=>s*t;
  for(let [f,g,r,c] of [[0,.52,.037,alum],[.45,.97,.052,bronze],[.81,1,.055,carbon],[.045,.22,.046,carbon]]){
   let p=u=>[1.035-.39*u,.39+.718*u,z(.16)];
   h.rail(p(f),p(g),r,c,METAL,12);
  }
  h.rail([.96,.41,z(.165)],[.83,.57,z(.168)],.017,0x5a536e);
  h.rail([.617,1.09,0],[.524,1.064,z(.294)],.026,alum);
  h.rail([.524,1.064,z(.294)],[.434,1.066,z(.419)],.027,carbon,CLOTH,9);
  h.rail([.553,1.071,z(.289)],[.527,1.054,z(.412)],.009,alum);
  h.rail([.593,1.081,z(.263)],[.657,1.226,z(.375)],.009,0x626577);
  h.q([.642,1.21,z(.353)],[.641,1.199,z(.47)],[.67,1.262,z(.506)],[.67,1.277,z(.356)],0x3c4e60,GLASS);
  h.rail([-.976,.428,z(.182)],[-.179,.448,z(.195)],.058,0x38364a);
  h.rail([-.978,.438,z(.184)],[-.342,.571,z(.202)],.032,alum);
  h.rail([-.734,.502,z(.131)],[-.462,.84,z(.145)],.026,alum);
  for(let j=0;j<13;j++){
    let u=j/13;
    h.rail([-.734+.272*u,.502+.338*u,z(.131+.014*u)],[-.723+.272*u,.516+.338*u,z(.131+.014*u)],.054,0xe07631,METAL,8)
  }
  h.rail([-.096,.716,z(.207)],[-.586,.87,z(.158)],.036,bronze);
  h.rail([-.42,.476,z(.197)],[-.582,.87,z(.158)],.023,alum);
  h.rail([-.151,.378,z(.19)],[-.283,.364,z(.34)],.028,0x484053);
  h.rail([-.206,.39,z(.201)],[-.704,.67,z(.184)],.021,alum);
  h.ring(-.125,.488,z(.218),s,[[0,.066],[.104,.066],[.136,.056],[.147,.025],[.148,0]],0x373846,METAL,28);
  h.ring(-.125,.488,z(.218),s,[[.061,.067],[.065,.068],[.078,.068]],aqua,ACCENT,28);
  h.ring(-.125,.488,z(.218),s,[[0,.073],[.029,.073],[.041,.07]],bronze,METAL,6);
  for(let j=0;j<6;j++){
   const a=j*Math.PI/3;
   h.ring(-.125+Math.cos(a)*.104,.488+Math.sin(a)*.104,z(.28),s,[[.0,.009],[.009,.009],[.009,.0]],alum,METAL,6);
  }
  for(let j=0;j<7;j++)h.box(.178,.379+.039*j,z(.218),.226,.017,.041,alum);
  h.q([-.21,.786,z(.211)],[.268,.666,z(.276)],[.579,.844,z(.245)],[.23,.954,z(.283)],0xf8f6ff,BODY);
  h.q([.263,.663,z(.277)],[.439,.51,z(.239)],[.564,.653,z(.251)],[.579,.843,z(.245)],0xffffff,BODY);
  h.q([-.15,.754,z(.221)],[.233,.651,z(.278)],[.233,.628,z(.269)],[-.177,.722,z(.213)],polar);
  h.rail([.443,.51,z(.244)],[.544,.637,z(.251)],.008,white,LIGHT);
  h.rail([-.976,.88,z(.154)],[-1.212,.931,z(.123)],.013,red,LIGHT);
  h.rail([1.005,.958,z(.111)],[.799,.999,z(.183)],.009,white,LIGHT);
  h.rail([-.261,.22,z(.198)],[.342,.222,z(.195)],.0095,aqua,ACCENT);
 }
 h.rail([-.28,.413,-.18],[-.417,.028,-.397],.017,alum);
 h.box(-.417,.019,-.397,.127,.024,.083,carbon);
 return h.bake()
}
function finish(){
 return new T.ShaderMaterial({side:T.DoubleSide,
  vertexShader:`
  attribute vec4 tintSlot;varying vec3 world,n,pigment;flat varying int style;
  void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;n=mat3(modelMatrix)*normal;
   pigment=tintSlot.rgb;style=int(tintSlot.w+.05);
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,
  fragmentShader:`
  varying vec3 world,n,pigment;flat varying int style;uniform vec3 coat;
  float rect(float x,float w){return 1.-smoothstep(w,w+.018,abs(x));}
  void main(){
   vec3 N=normalize(n+vec3(1.e-8)),v=normalize(cameraPosition-world);
   if(dot(N,v)<0.)N=-N;
   vec3 R=reflect(-v,N);
   float fr=pow(max(0.,1.-dot(v,N)),3.);
   float h=R.y/(abs(R.x)+.14);
   vec3 sky=mix(vec3(.023,.009,.018),vec3(.23,.39,.52),smoothstep(-.76,.9,R.y));
   vec3 hue=R.x<0.?vec3(1.94,.078,.39):vec3(2.1,.54,.09);
   sky+=hue*rect(h-.463,.085)*(.75+.25*sin(R.z*39.));
   sky+=vec3(.55,.89,1.03)*rect(h-.936,.013);
   sky+=vec3(.088,1.47,1.93)*rect(R.y+.21,.022);
   float ao=.36+.64*smoothstep(.0,.94,world.y);
   vec3 c=pigment*(style==0?coat:vec3(1.));
   c*=.16+.45*max(0.,N.y)+.24*abs(N.x);
   float spec=style==0?.34:(style==2?.52:(style==5||style==6?.025:.12));
   c+=sky*spec*(.4+2.31*fr);
   c+=vec3(1.45,.731,.57)*pow(max(0.,dot(N,normalize(v+vec3(.62,.75,-.23)))),79.)*spec*2.;
   c+=vec3(.056,.108,.217)*max(0.,dot(N,normalize(vec3(-.6,.2,-.15))))*spec;
   if(style==3||style==7)c=pigment;
   gl_FragColor=vec4(c*ao,1.);
  }`,
  uniforms:{coat:{value:new T.Color(0xff5717)}}});
}
export function sprint(scene,block){
 const root=new T.Group();root.name='Vanta • Aero 07';scene.add(root);
 root.position.set(6.37,.005,20.5);root.rotation.y=Math.PI/2+.22;
 let mesh=new T.Mesh(bikeGeometry(),finish());root.add(mesh);
 const cv=document.createElement('canvas');cv.width=768;cv.height=256;
 const g=cv.getContext('2d');g.clearRect(0,0,768,256);
 ink(g,'narrow','07',121,118,193,'#292436',204,0,{slant:.15});
 ink(g,'arcade','VANTA',472,79,65,'#151427',452,6,{slant:.25});
 ink(g,'mono','AERO   /   TYPE R',475,163,39,'#fff0c6',449,5);
 const tag=new T.CanvasTexture(cv);tag.colorSpace=T.SRGBColorSpace;tag.anisotropy=8;
 for(let s of [-1,1]){
  const decal=new T.Mesh(new T.PlaneGeometry(.308,.103),new T.MeshBasicMaterial({map:tag,transparent:true,depthWrite:false}));
  decal.position.set(.286,.852,.291*s);decal.rotation.y=s<0?Math.PI:0;root.add(decal)
 }
 const light=new T.Mesh(new T.PlaneGeometry(4,2.2),new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
  varying vec2 st;
  void main(){vec2 p=(st-.5)*vec2(4.,2.2);vec3 c=vec3(.0,.114,.16)*exp(-dot(p*p,vec2(4.1,8.5)));
   c+=vec3(.42,.02,.011)*exp(-dot(pow(abs(p+vec2(1.38,0.)),vec2(2.)),vec2(7.,12.)));
   gl_FragColor=vec4(c,1.);}
 `}));
 light.rotation.x=-Math.PI*.5;light.position.y=.006;root.add(light);
 block(5.88,6.84,19.12,21.92);
 return (time,camera)=>{root.visible=root.position.distanceToSquared(camera.position)<80*80}
}

import * as T from 'three';
import {Mill,brass,teal,metal,porcelain,light,bright,ice,S,tau,PI,nudge,mix} from './nursery-base.js';
import {sCurve} from './nursery-life.js';
import {random} from './sky.js';
const {sin,cos,pow,abs,min,max}=Math;

// The wing camber, contour and swallowtail are real. Only the veins, patches
// of lost scales and iridescent interference are expressed in the shader.
function wings(){
 const h=new Mill();
 for(let j=0;j<2;j++){
   for(let i=0;i<=32;i++)for(let q=0;q<=14;q++){
     const a=i/32,b=q/14,k=b*2-1,w=Math.sin(a*PI);
     const tail=.054*Math.exp(-204*(a-.792)**2)*b*b*b;
     const x=.003+a*(j?.097:.133)+.0038*sin(a*PI)*k-(j?tail*.027:0);
     const y=j?-.004-.055*a-k*.039*(.013+pow(w,.56))-tail:
           .013+.105*a-.044*a*a-k*(.029+.012*a)*(.021+pow(w,.622))+.029*a*a*a;
     const z=.018*w*(1-k*k*.48)+.0045*a*sin(b*4.51+a*4.12)-(j?.004:0);
     const n=h.point([x,y,z],0xffffff,j,a,b);
     if(i&&q)h.f.push(n-16,n-15,n,n-16,n,n-1)
   }
 }
 return h.bake()
}
function gauze(){
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
   attribute vec4 tintSlot;
   varying vec2 v; varying vec3 world,n; varying float lobe;
   void main(){
     v=uv;world=(modelMatrix*vec4(position,1.)).xyz;
     lobe=tintSlot.w;n=mat3(modelMatrix)*normal;
     gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,
  fragmentShader:`
   varying vec2 v; varying vec3 world,n; varying float lobe;
   float zone(float value,float r){
     float a=max(.001,fwidth(value)*.58);
     return 1.-smoothstep(r-a,r+a,abs(value));
   }
   void main(){
     vec3 eye=normalize(cameraPosition-world);
     float phase=abs(dot(normalize(n),eye));
     float span=v.x,chord=v.y;
     float stripe=span+.052*sin(chord*5.3+span*.671);
     float vein=zone(sin(3.14159*(chord*6.+.31*span*span-.2*span)),.134);
     float cell=zone(stripe-.491,.011)+zone(stripe-.681,.011);
     float edge=max(zone(chord,.039),zone(1.-chord,.058));
     edge=max(edge,zone(1.-span,.084)+zone(span,.126));
     float band=zone(stripe-.803,.076);
     vec2 p=(v-mix(vec2(.667,.276),vec2(.43,.582),lobe))*vec2(1.36,.86);
     float ocellus=length(p),circle=zone(ocellus,.119);
     float pollen=zone(ocellus-.098,.014)+zone(ocellus,.026);
     float freckle=zone(sin((chord-.08)*25.132),.453)*zone(stripe-.867,.026);
     vec3 jewel=mix(vec3(.133,.367,.637),vec3(.13,1.31,.87),.51+.48*cos(phase*5.11+span*2.9));
     vec3 body=vec3(.027,.071,.131);
     vec3 vellum=vec3(.97,.583,.213);
     vec3 c=mix(jewel*(.53+.71*phase),body,.68*clamp(edge+vein+cell,0.,1.));
     c=mix(c,vec3(.49,1.8,1.38),.81*band);
     c=mix(c,body,circle);
     c=mix(c,vellum*1.46,clamp(pollen+freckle+.28*vein,0.,1.));
     c+=vec3(.152,.63,.781)*zone(chord-.027,.034);
     gl_FragColor=vec4(c,clamp(.39+.35*(1.-phase)+edge+band+circle+.62*(vein+cell),0.,1.));
   }`
 });m.forceSinglePass=true;return m
}
function thorax(){
 const o=new Mill();
 o.sphere(0,.005,0,.011,teal,porcelain,13,1.87);
 o.sphere(0,.025,0,.008,brass,metal,12);
 for(const s of S){
   o.sphere(.0063*s,.027,.0031,.0046,bright(ice,1.19),light,9);
   o.pipe([[.004*s,.028,0],[.009*s,.044,0],[.024*s,.058,0],[.03*s,.061,0]],.00136,brass,metal,6,5,.00056);
   o.sphere(.03*s,.061,0,.00171,bright(ice,1.14),light,7,1.43);
   for(let i=0;i<3;i++)o.pipe([[.005*s,.022-i*.011,.004],[.015*s,.013-i*.013,-.008],[.024*s,.007-i*.013,-.027]],.00094,brass,metal,4,4,.00049)
 }
 for(let j=0;j<8;j++){
    o.sphere(0,-.0091-j*.0061,.0024*sin(j*.591),.0074-j*.000511,j%2?brass:teal,porcelain,9,.86);
 }
 return o
}
function pollen(stage,stars){
 const geometry=new T.BufferGeometry(),dice=random(101108),p=[],motion=[];
 for(let k=0;k<194;k++){
   const [x,y,z]=stars[k%stars.length];
   p.push(x,y,z);motion.push(dice(),dice(),dice())
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geometry.setAttribute('motion',new T.Float32BufferAttribute(motion,3));
 const mat=new T.ShaderMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,
  uniforms:{minute:stage.U.minute,tide:stage.U.tide,vHeight:{value:800}},
  vertexShader:`
   attribute vec3 motion;
   uniform float minute,vHeight;
   uniform vec4 tide;
   varying vec3 dust;
   void main(){
      float u=fract(motion.x+minute*(.128+.069*motion.y));
      float a=6.283*(motion.z+u*.35);
      vec3 q=position+vec3((.19+.25*motion.z)*sin(a),u*(1.37+motion.y),.25*cos(a));
      vec4 e=modelViewMatrix*vec4(q,1.);
      gl_Position=projectionMatrix*e;
      float k=(.003+.009*motion.y)*vHeight*projectionMatrix[1][1]/max(.1,-e.z);
      gl_PointSize=clamp(k,1.,29.);
      dust=mix(vec3(1.,.7,.18),vec3(.37,.977,1.),motion.z)*(.461+.469*cos(a*7.))*sin(3.14159*u)
          *(.216+.35*tide.x+.89*tide.y)*min(1.,k*k);
   }`,
  fragmentShader:`
   varying vec3 dust;
   void main(){
     vec2 v=gl_PointCoord-.5;
     float p=1.-smoothstep(.0,.25,dot(v,v));
     gl_FragColor=vec4(dust,p*p);
   }`
 });
 const dust=new T.Points(geometry,mat);dust.name='Vesper · drifting pollen';
 dust.renderOrder=6;dust.userData.animated=true;
 geometry.computeBoundingSphere();geometry.boundingSphere.radius+=2.6;
 const port=new T.Vector4();
 dust.onBeforeRender=r=>{mat.uniforms.vHeight.value=r.getCurrentViewport(port).w};
 stage.root.add(dust);
 return dust
}
export function glasswing(stage,tips,stars){
 const body=stage.add(thorax(),'glasswing moth',31);
 body.userData.animated=true;
 const shape=wings(),mat=gauze();
 const pair=S.map(s=>{
    const fold=new T.Mesh(shape,mat);
    fold.name='Glasswing · '+(s<0?'port':'starboard');
    fold.position.x=.003*s;fold.scale.x=s;
    fold.renderOrder=8;fold.userData.animated=true;body.add(fold);
    return fold
 });
 const dust=pollen(stage,stars);
 function tick(f,t){
   dust.visible=stage.U.eye.value.length()<54;
   const elapsed=f.age,idx=f.last;
   const ready=idx>=0;
   const lap=ready?elapsed-3.29:t+3.213;
   const contact=ready&&lap>0?sCurve(.028,2.316,lap)*(1-sCurve(5.74,7.481,lap)):0;
   const settle=ready&&lap>0?sCurve(1.93,2.582,lap)*(1-sCurve(5.12,6.01,lap)):0;
   const sway=.941*t+sin(t*.77)*.424;
   const home=-5.104+2.387*sin(sway);
   const [u,h,v]=ready?tips[idx]:[-5.1,2.119,.66];
   const x=mix(home,u+.054+.009*cos(t*.917),contact);
   const y=mix(2.385+.346*cos(2.027*sway)+.129*sin(5.144*t)+.042*cos(8.49*t),h+.123,contact)+.292*4*contact*(1-contact);
   const z=mix(.716+.128*sin(t*2.31),v+.087,contact);
   body.position.set(x,y,z);
   body.rotation.set(-.179+.147*sin(1.821*t)+.194*settle,.61*cos(sway)+.184*settle,(-.776*cos(sway)+.176*sin(2.73*t))*(1-contact)+.75*contact,'ZYX');
   const flex=mix(.128+.949*sin(t*36.393+.379*sin(t*3.)),.72+.22*sin(t*2.661),settle);
   for(const [j,w] of pair.entries()){
      const s=S[j];w.rotation.set(0,-s*flex,s*(.032*cos(t*27)*(1-settle)+.073*settle));
   }
   body.visible=stage.U.eye.value.distanceTo(body.position)<31;
 }
 return {body,tick}
}

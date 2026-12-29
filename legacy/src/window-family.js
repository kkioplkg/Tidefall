// A pair of visitors walk to the south window in the public gallery. The
// story clock advances with simulation time, never with the browser clock.
import * as T from 'three';
import {DECK,ease,mix} from './observatory-layout.js';
const {abs,atan2,cos,sin,min,max,hypot,PI}=Math;
const arc=(a,b)=>atan2(sin(b-a),cos(b-a));
const swivel=(a,b,k)=>a+arc(a,b)*k;
const clamp=(v,r)=>min(r,max(-r,v));
const pairX=-181.484,pairZ=-530.373;
const marker=[pairX,-533.43];
const tracks={
 Lark:[[-174.68,-537.851],[-173.585,-535.621],[-174.17,-533.75],[-176.75,-532.047],[-179.701,-531.531],[pairX+.301,pairZ+.055]],
 Arun:[[-187.03,-530.699],[-186.134,-531.11],[-184.907,-531.24],[-183.218,-530.966],[pairX-.301,pairZ-.109]]
};
function route(who){
 const q=new T.CatmullRomCurve3(tracks[who.name].map(([x,z])=>new T.Vector3(x,0,z)));
 const length=q.getLength(),heading=who.yaw,slow=who.name==='Arun';
 const face=u=>{const v=q.getTangentAt(u);return atan2(v.x,v.z)};
 const mark={id:who.id,daughter:!slow,amount:0,nose:new T.Vector3(),sight:new T.Vector3(),valid:false};
 return {who,heading,q,length,face,speed:slow?.832:1.239,delay:slow?5.323:.921,
   dist:0,mark,reset(){
    who.x=q.points[0].x;who.z=q.points[0].z;who.yaw=heading;who.stride=who.speed=0;who.sitting=null;who.atWindow=false
   }}
}
const point=new T.Vector3(),ray=new T.Vector3();
function visibility(r,camera,meter){
 const a=r.mark;
 if(!a.valid)return false;
 const along=ray.subVectors(camera.position,a.nose);
 if(along.length()>10.85||along.normalize().dot(a.sight)<.13)return false;
 point.copy(a.nose).applyMatrix4(camera.matrixWorldInverse);
 const depth=-point.z;
 if(depth<.46)return false;
 point.applyMatrix4(camera.projectionMatrix);
 if(abs(point.x)>.93||abs(point.y)>.9)return false;
 const x=.5+.5*point.x,y=.5-.5*point.y;
 const front=meter(x,y);
 if(abs(front-depth)<.158)return true;
 const edge=.0031;
 return min(abs(meter(x-edge,y)-depth),abs(meter(x+edge,y)-depth))<.158
}
// This icon is projected onto the inlaid floor. It can only be seen during
// the approach, so it never appears between the faces in a finished print.
function spot(scene,hall){
 const g=new T.PlaneGeometry(1.156,1.156);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{stamp:{value:0}},vertexShader:`
    varying vec2 v;
    void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    uniform float stamp;
    varying vec2 v;
    float hair(float x,float t){float w=clamp(fwidth(x),.001,.067);return 1.-smoothstep(t-w,t+w,abs(x));}
    void main(){
       float d=length(v),a=atan(v.y,v.x),arc=abs(sin(4.*a));
       vec2 q=abs(v)-vec2(.407,.269);
       float body=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.039;
       float f=hair(d-.855,.021)*smoothstep(.03,.14,arc)+hair(d-.934,.008)+hair(body,.018)+hair(d-.163,.022);
       f+=hair(length(v-vec2(.284,.162))-.017,.019);
       f+=hair(max(abs(v.x)-.153,abs(v.y-.361)-.046),.016)*step(.316,v.y);
       vec3 col=mix(vec3(1.,.638,.216),vec3(.31,.898,1.),.5+.5*sin(stamp*1.782-d*3.));
       gl_FragColor=vec4(col*1.4,(.105*(1.-smoothstep(.8,.94,d))+min(1.,f))*min(1.,stamp*1.7));
    }`});
 const dot=new T.Mesh(g,mat);dot.rotation.x=-PI/2;dot.position.set(marker[0],DECK+.023,marker[1]);dot.name='The south window · focus mark';
 dot.visible=false;dot.userData.animated=true;scene.add(dot);
 return (p,on,age)=>{
    dot.visible=!!on&&abs(p.y-DECK)<6.13&&hall.allowed(...marker)&&hypot(p.x-marker[0],p.z-marker[1])>1.19;
    mat.uniforms.stamp.value=age
 }
}
export function sitForPortrait(scene,actors){
 const gallery=scene.userData.observatory,small=gallery?.mobile,plate=gallery?.plate;
 if(!small||!plate)return;
 const pair=['Lark','Arun'].map(who=>route(actors.find(a=>a.name===who)));
 const icon=spot(scene,gallery.halls.deck);
 Object.assign(pair[1].mark,{arm:new T.Matrix4(),fore:new T.Matrix4(),stamp:-100});
 pair[0].mark.sleeve=pair[1].mark;
 let phase='rest',age=0,held='',poseTime=0,flash=0,last=0;
 const active=()=>phase!=='rest',arrived=()=>phase==='posing'||phase==='print';
 const nearSeat=p=>hypot(p.x+177.844,p.z+536.64)<2.913||pair.some(r=>hypot(p.x-r.who.x,p.z-r.who.z)<3.633);
 function can(p,t){
   return abs(p.y-DECK-1.8)<.37&&small.progress===3&&!small.active(t)&&!active()&&nearSeat(p)
 }
 function start(p,t){
   if(!can(p,t))return false;
   phase='gather';age=poseTime=flash=0;last=t;held='';
   for(const r of pair){
     r.dist=0;r.yaw=r.who.yaw;r.stride=0;r.current=0;r.wait=0;r.who.until=0;
     r.mark.valid=false
   }
   return true
 }
 function cancel(){
   if(!active())return;
   phase='rest';held='';age=poseTime=flash=0;
   for(const r of pair){r.dist=0;r.reset()}
   icon({x:0,y:0,z:0},false,0)
 }
 const close=p=>hypot(p.x-marker[0],p.z-marker[1])<1.48;
 function prompt(p,t){
   if(held)return '给 '+held+' 让一步';
   if(can(p,t))return '<kbd>G</kbd> 给父女拍合照';
   if(phase==='gather')return '跟到南窗　·　找地上的相机标记';
   if(phase==='posing'&&!close(p)&&!assist(p))return '到南窗前的相机标记处　·　按 G 取景';
   if(phase==='posing')return '<kbd>G</kbd> 帮我取景　 <kbd>R</kbd> 拍合照　 <kbd>I</kbd> 定格';
   if(phase==='print'||phase==='back')return '<kbd>K</kbd> 保存签名照　·　唱片柜上也有一张';
   return ''
 }
 function assist(p){
   if(phase!=='posing')return null;
   const d=hypot(p.x-pairX,p.z-pairZ);
   if(p.z>pairZ-1.05||d>7.62)return false;
   const aspect=innerWidth/innerHeight;
   const span=max(1.253,1.743/aspect);
   return {angle:atan2(p.x-pairX,p.z-pairZ),tilt:atan2(DECK+1.304-p.y,d),fov:max(13,min(75,360*atan2(span*.5,d-.155)/PI))}
 }
 function pose(r,t,dt,eye){
   const {who:a,mark:m}=r;
   const k=ease(poseTime,.02,1.071)*(phase==='back'?1-ease(age,0,.71):1);
   const other=pair[m.daughter?1:0].who;
   const smile=phase==='print'?ease(flash,0,.51)*(1-ease(flash,1.16,3)):0;
   const l=poseTime+(m.daughter?0:-.393);
   const wave=.5+.5*cos((l-3.4)*.791);
   const aside=(ease(l,.38,1.021)*(1-ease(l,1.372,2.047))+ease(l%12,8.36,9.1)*(1-ease(l%12,9.94,10.686)));
   const opposite=m.daughter?1:-1;
   const toFriend=atan2(other.x-a.x,other.z-a.z);
   const direction=atan2(eye.x-a.x,eye.z-a.z);
   const angle=clamp(arc(PI,direction),.863);
   const aim=swivel(PI+angle,toFriend,.827*aside);
   const height=DECK+(m.daughter?1.58:1.7);
   m.amount=k;m.smile=k*(.498+.321*wave+.137*aside+.24*smile);m.lean=k*opposite*(.066+.034*wave);
   m.yaw=clamp(arc(r.yaw,aim),.91);
   m.pitch=k*(-atan2(eye.y-height,hypot(eye.x-a.x,eye.z-a.z))*(1-aside)+(m.daughter?-.162:.17)*aside);
   m.wave=m.daughter?k*ease(l%12,3.09,3.882)*(1-ease(l%12,5.31,6.137)):0;
   m.time=l;m.flash=smile;m.speaking=a.until>t&&hypot(eye.x-a.x,eye.z-a.z)<5.6;
   m.hold=k*ease(poseTime,.92,1.927)*(phase==='back'?1-ease(age,0,.47):1);
   if(k>.001)a.sitting=m
 }
 function tick(t,play,eye){
   const show=play&&!scene.userData.film;
   icon(eye,show&&(phase==='gather'||phase==='posing'),age+poseTime);
   for(const r of pair){r.mark.valid=false;r.who.sitting=null;r.who.atWindow=false}
   if(!active())return;
   if(!show){for(const r of pair)r.reset();return}
   if(abs(eye.y-DECK-1.8)>6){cancel();return}
   // A frame rendered twice for an exposure cannot advance either route.
   const dt=min(.095,max(0,t-last));last=t;
   const chat=pair.some(({who:a})=>a.until>t&&hypot(eye.x-a.x,eye.z-a.z)<5.6);
   if(!chat)age+=dt;
   if(arrived())poseTime+=dt;
   if(phase==='print'&&!chat)flash+=dt;
   if(phase==='print'&&flash>5.82){phase='back';age=0}
   const returning=phase==='back';
   let complete=true;
   held='';
   for(const r of pair){
     const {who:a,q,length,speed}=r;
     const going=phase==='gather'||returning;
     const dir=returning?-1:1;
     const d=returning?length-r.dist:r.dist;
     const time=age-(returning?.93:r.delay);
     const rate=going&&!chat?speed*ease(time,0,.516)*min(1,Math.sqrt(max(0,(length-d)*3.11))):0;
     let along=min(length,max(0,r.dist+dir*dt*rate));
     if(abs((returning?0:length)-along)<.004)along=returning?0:length;
     const next=q.getPointAt(along/length);
     const gap=hypot(eye.x-next.x,eye.z-next.z);
     if(along!==r.dist&&gap<.852){
       const before=q.getPointAt(r.dist/length);
       if(gap<hypot(eye.x-before.x,eye.z-before.z)){
         along=r.dist;next.copy(before);r.wait+=dt;if(r.wait>.34)held=a.name
       }
     }else r.wait=0;
     a.x=next.x;a.z=next.z;a.atWindow=true;
     const v=abs(r.dist-along);r.stride+=v;r.dist=along;
     a.stride=r.stride;a.speed=dt?v/dt:r.current||0;r.current=a.speed;
     const left=returning?along:length-along;
     if(left>.0001)complete=false;
     const drive=r.face(along/length)+(returning?PI:0);
     const lens=PI;
     const arrival=returning?r.heading:lens+(r.mark.daughter?.119:-.119);
     const departure=returning?lens:r.heading;
     const target=swivel(swivel(departure,drive,ease(time,-.76,.135)),arrival,1-ease(left,.015,.83));
     if(!chat)r.yaw+=clamp(arc(r.yaw,target)*(1-Math.exp(-dt*8.1)),dt*3.826);
     a.yaw=r.yaw;a.lookYaw=a.lookPitch=0;a.act=a.speed>.03?'walk':'idle';
     if(left<.1&&!returning){a.lookYaw=.12*sin(t*.641+r.delay);a.lookPitch=-.049}
   }
   if(phase==='gather'&&complete){phase='posing';age=poseTime=0}
   if(returning&&complete){cancel();return}
   if(arrived()||returning&&age<.79)for(const r of pair)pose(r,t,dt,eye)
 }
 function proof(camera,meter){
   return phase==='posing'&&poseTime>.221&&pair.every(r=>visibility(r,camera,meter))
 }
 // Return a joint focal plane only if both noses are confirmed by the depth buffer.
 // In this shot the central pixel often points through the window into the city.
 function focalPlane(camera,meter){
   if(!proof(camera,meter))return null;
   const noses=pair.map(r=>r.mark.nose.clone().applyMatrix4(camera.matrixWorldInverse));
   const spread=abs(noses[1].z-noses[0].z);
   const middle=noses[0].lerp(noses[1],.5);
   const depth=-middle.z;middle.applyMatrix4(camera.projectionMatrix);
   return {x:.5+.5*middle.x,y:.5-.5*middle.y,depth,blur:min(7,Math.round(10*.021*depth*depth/(.075+spread)*10)/10)}
 }
 function keep(src){
   if(phase!=='posing'||!plate.keep(src))return false;
   phase='print';flash=age=0;return true
 }
 const state=()=>({phase,age,poseTime,held,flash,available:plate.available,stored:plate.stored});
 return {tick,state,can,start,cancel,assist,proof,focalPlane,keep,prompt,plate,close,
   get active(){return active()},get ready(){return phase==='posing'}}
}

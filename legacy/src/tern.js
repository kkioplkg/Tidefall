import * as T from 'three';
import {foundry} from './workshop.js';
import {wake} from './tern-wake.js';
import {berths,clamp,dist,bend} from './tern-plan.js';
import {helm} from './tern-drive.js';
import {datum} from './north-plan.js';
import {travellerId} from './walker.js';
import asset from '../assets/workshop/tern.model.json';
const {cos,sin,hypot,PI,abs,min,max,exp,round,atan2}=Math;
const tilt=-.365,axis=new T.Vector3(0,-sin(tilt),cos(tilt));
const general='<kbd>W S</kbd> 推进 / 倒车　<kbd>A D</kbd> 转舵　<kbd>空格</kbd> 制动　<kbd>X</kbd> 换视角　<kbd>5</kbd> 回正';
const handy='　<kbd>1</kbd> 南岸　<kbd>2</kbd> 北岸';
const tint={vertexShader:`
 varying vec3 w,n;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   n=mat3(modelMatrix)*normal;w=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,
 fragmentShader:`
 varying vec3 w,n;
 void main(){
   vec3 N=normalize(n),V=normalize(cameraPosition-w);
   vec3 r=reflect(-V,N);
   float rim=pow(1.-abs(dot(V,N)),3.);
   float stripe=exp(-21.*abs(r.y-.47));
   vec3 c=mix(vec3(.052,.164,.204),vec3(.5,.7,.829),rim)+stripe*vec3(.419,.282,.123);
   gl_FragColor=vec4(c,.081+rim*.309+stripe*.149);
 }`,transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true};
export function parkLaunch(kit){
 const lake=kit.api.lake,drive=helm(),waves=wake(kit.uniforms);
 const unit=foundry(asset,{name:'Tern 03',strength:1.033,day:[.372,.526,.93],tungsten:[1.38,.789,.364],ambient:[.189,.234,.32]});
 const {group,links,uniforms}=unit;
 links.Screen.material=new T.ShaderMaterial(tint);links.Screen.renderOrder=7;
 kit.group.add(group);
 let inside=false,view=null;
 let orbit=0,pitch=-.303,zoom=62,lastX=0,matrix=null;
 const driver={id:travellerId,name:'Rowan',private:true,style:0,hero:true,act:'rest',beat:.1,chair:.427,
    x:0,z:0,y:0,yaw:0,speed:0,stepping:false,treads:null,seatedStride:.914,
    stride:0,jump:0,run:0,impact:0,air:0,pitch:0,lookPitch:0,lookYaw:0};
 const point=(u,v,w)=>new T.Vector3(u,v,w).applyMatrix4(matrix);
 driver.helm=(s,wrist)=>{
     // Pilot faces -Z. Fingers sit 8 cm beyond the wrist. Each hand
     // follows a single point on the turning leather grip.
     const r=s===1?PI-.27:.27,k=r+lastX;
     const target=point(.376+.172*cos(k),.843+.172*sin(k)*cos(tilt),-.254+.172*sin(k)*sin(tilt));
     const axisAngle=(v,x)=>new T.Quaternion().setFromAxisAngle(v,x);
     const X=new T.Vector3(1,0,0);
     const pose=group.quaternion.clone()
       .multiply(axisAngle(axis,k-(s===1?PI:0)))
       .multiply(axisAngle(new T.Vector3(0,1,0),PI))
       .multiply(axisAngle(X,-PI*.5-tilt));
     wrist.makeRotationFromQuaternion(pose);
     const pin=new T.Vector3(-32*s,-89,3).multiplyScalar(.001018).applyQuaternion(pose);
     wrist.scale(new T.Vector3(.001018,.001018,.001018)).setPosition(target.sub(pin));
     return wrist
 };
 function align(q,t){
    const moving=Math.min(1,abs(q.speed)/6.5);
    const swell=.013*cos(t*1.631)+.017*sin(t*1.183+.217)+moving*.014*cos(t*3.227);
    const roll=.008*sin(t*1.184)+.008*sin(t*2.047)+q.bank*.62;
    const lean=.012*cos(t*1.66)+.014*moving+q.motor*.027;
    group.position.set(q.x,datum+swell,q.z);group.rotation.set(lean,q.a,roll,'YXZ');
    group.updateMatrix();matrix=group.matrix;
    return {roll,lean}
 }
 function animate(q,t){
    align(q,t);
    uniforms.keyPos.value.set(-1.845,3.738,-1.651).applyMatrix4(matrix);
    uniforms.fillPos.value.set(2.478,2.038,1.436).applyMatrix4(matrix);
    lastX=q.helm*.696;
    links.Wheel.quaternion.setFromAxisAngle(axis,lastX);
    links.Throttle.rotation.x=-q.motor*.622;
    links.Nozzle.rotation.y=-q.helm*.537;
    links.Impeller.rotation.z=(q.revs%1)*2*PI;
    links.Speed.rotation.z=(.746-1.492*abs(q.speed)/7)*PI;
    links.Compass.rotation.z=atan2(sin(q.a),cos(q.a));
    links.Motor.rotation.z=(.746-1.492*(q.motor*.5+.5))*PI
 }
 kit.changes.push((t,p,camera)=>{
    const q=drive.state();
    group.visible=hypot(p.x-q.x,p.y-datum,p.z-q.z)*(camera.userData.lodScale||1)<253;
    if(group.visible)animate(q,t);
    waves(q,t)
 });
 function operation(p){
    if(drive.active)return null;
    for(const q of berths){
       if(hypot(p.x-q.walk,p.z-q.z)>2.294||abs(p.z-q.z)>1.61)continue;
       const f=drive.state(),wait=f.to===q.i;
       const phrase=f.dock===q.i&&f.phase==='tied'?'借艇出发':wait?'正在前来　·　约 '+Math.max(1,Math.ceil(f.left))+' 米':f.phase==='tied'?'从对岸唤回':'驶向'+berths[f.to<0?f.from:f.to].title+'　·　靠岸后可唤回';
       return ['parkLaunch','燕鸥 03　·　'+phrase,q.i]
    }
    return null
 }
 function centre(){
    orbit=0;pitch=inside?-.417:-.282;zoom=inside?87:61
 }
 function board(i){
   const ok=drive.board(i);
   if(ok){inside=false;centre();orbit=-.221}
   return ok
 }
 function key(k){
    if(k==='KeyX'){inside=!inside;centre();return}
    if(k==='Digit5'){centre();return}
    const shore=drive.key(k);
    if(shore){view=null;return {...shore.eye,y:datum+1.8,fov:62}}
 }
 function drag(x,y){orbit+=x;pitch=clamp(pitch+y,inside?-.872:-1.205,inside?1.293:.018)}
 function wheel(s){zoom=clamp(zoom+s*.031,inside?38:34,inside?94:81)}
 function update(h,t,p,down){
    drive.step(h,down);
    if(!drive.active)return;
    if(down('ArrowUp'))drag(0,h*.946);
    if(down('ArrowDown'))drag(0,-h*.946);
    if(down('ArrowLeft'))drag(h*1.304,0);
    if(down('ArrowRight'))drag(-h*1.304,0);
    const q=drive.state(),{roll,lean}=align(q,t),a=q.a+orbit;
    const neck=.126+.044*clamp((-pitch-.443)/.31);
    const body=point(.376,.109,.191),eye=point(.376-sin(orbit)*neck,1.456,.147-cos(orbit)*neck);
    Object.assign(p,{x:q.x,y:eye.y,z:q.z,a,b:pitch,fov:zoom});
    const listener={x:eye.x,y:eye.y,z:eye.z,a,b:pitch,lakeBirds:lake.birds,launch:q};
    Object.assign(driver,{x:body.x,y:body.y,z:body.z,yaw:q.a+PI,bank:group.quaternion,atWheel:inside});
    lastX=q.helm*.696;
    if(inside){
       view={x:eye.x,y:eye.y,z:eye.z,a,b:pitch+lean*cos(orbit)*.72,roll:roll*.45,fov:zoom,listener,figure:driver};
    }else{
       const h=6.632*cos(pitch),s=sin(a),c=cos(a);
       const yaw=bend(0,orbit);
       Object.assign(driver,{lookYaw:clamp(.32*yaw+.258*q.helm,-.63,.63),lookPitch:.046+.017*sin(.69*t)});
       const y=datum+.814-sin(pitch)*6.632;
       view={x:q.x+h*s,y,z:q.z+h*c,a,b:pitch+.086,roll:0,fov:zoom,listener,figure:driver}
    }
    return view
 }
 function display($){
    const q=drive.state();
    const deg=(360-round(q.a*180/PI)%360)%360;
    const tied=q.phase==='tied',inlet=q.phase==='in';
    const moor=berths.find(b=>dist(b,q)<11.318);
    const speed=q.speed*3.6;
    $('hud').classList.remove('following');$('hud').classList.toggle('cockpit',inside);
    $('place').textContent='TERN 03　/　'+(tied?berths[q.dock].title:q.to>=0?'去'+berths[q.to].title:'星见湖');
    $('coords').textContent=String(deg).padStart(3,'0')+'°   /   '+abs(speed).toFixed(1)+' KM/H   ·   '+(q.to>=0?round(q.left)+' M  TO GO':round(q.voyage)+' M');
    $('guide').hidden=false;
    const hint=general+handy;
    if($('guide').innerHTML!==hint)$('guide').innerHTML=hint;
    $('reserve').hidden=true;$('focus').hidden=true;
    const tip=tied?'<kbd>E</kbd> 上岸　·　<kbd>W</kbd> 出发':inlet?'正在靠岸':q.phase==='off'?'松缆离岸':q.to>=0?'自动领航　·　<kbd>WASD</kbd> 接手　·　拖动环视':
       moor?'<kbd>E</kbd> 靠泊'+moor.title:q.warning;
    $('target').hidden=!tip;
    if($('target').innerHTML!==tip)$('target').innerHTML=tip
 }
 lake.launch={...drive,get active(){return drive.active},get current(){return view},
    settle(id){const b=berths.find(q=>q.id===id);if(b)drive.settle(b.i)},
    pose:drive.state,operation,key,drag,wheel,board,update,display,
    snapshot(){const q=drive.state();return {...q,inside,zoom,orbit,pitch,heading:q.a+orbit}},
    reset(){drive.reset();view=null;drive.message()}
 }
}

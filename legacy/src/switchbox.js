// A car carries one kind of load. A raised brass key is not a delivery.
// The destination register advances only when all six positions are clear.
import * as T from 'three';
import outgoing from '../assets/workshop/shunter.model.json';
import incoming from '../assets/workshop/counterbell.model.json';
import {foundry} from './workshop.js';
import {crew,consignment,unload,seconds} from './line-twelve.js';
import {platformCue} from './platform-acts.js';

export function countIn(s,n,q){
  if(!s.first)return 0;
  if(n&&s.arrivals===2||!n&&s.time>unload+seconds)return 6;
  if(n&&s.arrivals===1&&s.time<seconds)return 0;
  if(!n&&q.t<0)return s.arrivals?6:0;
  let k=0;
  for(let i=0;i<6;i++){
     const place=consignment(s.event,s.first,q.value,i).where;
     if(n?place==='car'||place==='south':place==='south')k++
  }
  return k
}
export function switchbox(kit,point){
 const {deskX:x,deskZ:z,y,n}=point;
 const source=n?outgoing:incoming,origin=[x,y+1.021,z];
 const plant=foundry(source,{name:n?'Linn · Next six':'Felix · Receipt bell',origin,
  key:[-.49,.78,.66],fill:[.83,.47,.1],lampSize:.326,strength:1.123,
  ambient:n?[.18,.221,.27]:[.223,.185,.174],
  tungsten:n?[.874,.917,1.046]:[1.54,.768,.33],day:n?[.316,.627,.941]:[.531,.817,.886]});
 kit.group.add(plant.group);
 kit.changes.push((t,p,camera)=>{
    const range=78/(camera.userData.lodScale||1);
    plant.group.visible=(p.x-x)**2+(p.y-y)**2+(p.z-z)**2<range*range
 });
 const {Palm,Coil,Indicator,ReceiptLeft,ReceiptRight,Tappet,Frame}=plant.links;
 const high=Palm.position.y,slot=ReceiptLeft?.position.y;
 const {material}=Frame;
 const counter={value:0},reverse={value:0},light={value:new T.Vector3()};
 Object.assign(material.uniforms,{countIn:counter,swap:reverse,lens:light});
 material.vertexShader='uniform float countIn,swap;uniform vec3 lens;\n'+material.vertexShader.replace('detail=finish;',`
  detail=finish;
  if(position.z>.182&&position.y>.123&&position.y<.147&&position.x<-.052){
     float number=floor((position.x+.294)*25.);
     if(number<countIn){base=lens;detail.z=.568;}
     else{base*=.33;detail.z=.009;}
  }
  if(swap>.5&&position.x<-.033&&position.x>-.046&&position.y<-.008&&position.y>-.058&&position.z<.0033){
    if(base.r>.44&&base.g<.198)base=vec3(.006,.228,.151);
    else if(base.r<.021&&base.g>.156)base=vec3(.651,.155,.023);
  }`);
 const state={...point,plant,origin};
 (kit.api.boxes??=[]).push(state);
 return s=>{
    const q=platformCue(s,n);
    state.cue=q;
    const value=q.value||s.first;
    const count=countIn(s,n,q);
    state.positions=count;
    counter.value=count;
    light.value.set(...(value===crew?[1,.544,.144]:[.109,1,.613]));
    reverse.value=s.first&&s.first!==crew?1:0;
    Palm.position.y=high-.027*q.down;
    Coil.scale.y=1-.027*q.down/.0388;
    if(n)Indicator.rotation.x=-Math.PI*.5*q.index;
    else{
       Tappet.rotation.z=q.hit;
       ReceiptLeft.visible=q.left>0;
       ReceiptRight.visible=q.right>0;
       ReceiptLeft.position.y=slot+.084*(1-q.left);
       ReceiptRight.position.y=slot+.084*(1-q.right)
    }
 }
}

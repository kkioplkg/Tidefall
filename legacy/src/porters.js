import * as T from 'three';
import {carrier} from './porter-craft.js';
import {porterLines} from './porter-ways.js';
import {datum,stamp} from './north-plan.js';
const {min,max,abs,hypot,sin,cos,PI}=Math;
const fall=(x,a,b)=>x<=a?1:x>=b?0:1-((x-a)/(b-a))**2*(3-2*(x-a)/(b-a));

// The payload never displaces a walker. The skids gain clearance in
// advance, maintaining it until even the rear shutter has passed.
// Use a round footprint while changing direction at the end of the street.
function over(q,line,people,player,eye){
   const s=sin(q.a),c=cos(q.a);
   const turn=fall(min(q.t-line.a,line.b-q.t),1.18,6.11);
   let clearance=0;
   function avoid(a,cap,human=false){
      const x=a.x-q.x,z=a.z-q.z;
      if(abs(x)>9.6||abs(z)>9.6)return;
      const across=abs(c*x-s*z),along=abs(s*x+c*z);
      const clear=fall(across,1.58,human?4.52:2.773)*fall(along,2.47,8.73);
      const gain=turn>0?clear+(fall(hypot(x,z),2.32,5.72)-clear)*turn:clear;
      clearance=max(clearance,(cap-datum+.562)*gain)
   }
   for(const a of people){
      if(abs(a.z-q.z)<9.6&&abs(a.x-q.x)<9.6&&a.y<datum+1.3&&a.y>=datum-.25)avoid(a,a.y+1.988)
   }
   if(player&&player.y>=datum+.52&&player.y<datum+6.2){
      // Above a street neither of the low interior ceilings applies. A boost
      // at the apex adds 6.93^2/(2*13.36) to 5.56^2/(2*13.36), almost 3 m.
      const jump=max(0,player.y-datum-1.8);
      avoid(player,datum+2.77+.756*jump,true);
      if(eye!==player&&eye.y>=datum+.1)avoid(eye,eye.y+.147,true)
   }
   return min(5.74,clearance)
}

export function porters(kit){
   const templates=new Map(),lines=porterLines(kit.api.streets),fleet=[];
   for(const line of lines){
      const brand=line.variant;
      for(let j=0;j<line.spacing;j++){
         const id=fleet.length,unit=new T.Group(),parts={};
         unit.name='Porter · '+line.name+' '+(j+1);unit.userData.animated=true;
         kit.group.add(unit);
         if(!templates.has(brand)){
            for(const [label,form]of Object.entries(carrier(brand))){
               if(!form.f.length)continue;
               const mesh=kit.add(form,brand+' · '+label,Infinity,label==='glass'||label==='wash',{parent:label==='wash'?kit.group:unit,moving:true});
               parts[label]=mesh
            }
            templates.set(brand,parts)
         }else{
            for(const [label,model]of Object.entries(templates.get(brand))){
               const copy=parts[label]=model.clone(false);
               (label==='wash'?kit.group:unit).add(copy)
            }
         }
         const phase=line.period*(j+stamp(0x4857,lines.indexOf(line),17)/4294967296)/line.spacing;
         fleet.push({line,id,phase,unit,parts,state:null})
      }
   }
   function update(t,camera,play,p,actors){
      const eye=camera.position,scale=camera.userData.lodScale||1;
      for(const e of fleet){
         const {line,id,phase,unit,parts}=e;
         const q=line.sample(t+phase),h=over(q,line,actors,play?p:null,eye);
         const swell=sin(t*2.78+id*2.47)+.31*sin(t*3.63+id*5.33);
         const deck=.619+.165*q.speed+.035*swell;
         const extra=max(0,h-deck);
         const y=datum+deck+extra;
         // Average the gradient across the current instant to ease a brake
         // over 530 ms, even for random seeks or when resuming a held frame.
         const before=line.sample(t+phase-.267),after=line.sample(t+phase+.267);
         const pitch=.024*(before.speed-after.speed),roll=.083*(before.bend+q.bend+after.bend)/3;
         e.state={...q,y,extra,pitch,roll};
         const r=hypot(eye.x-q.x,eye.y-y,eye.z-q.z);
         const near=r*scale<74.63;
         unit.position.set(q.x,y,q.z);unit.rotation.set(pitch,q.a,roll,'YXZ');
         unit.visible=r*scale<482;
         parts.shell.visible=near;
         if(parts.glass)parts.glass.visible=near;
         parts.far.visible=!near;
         parts.slow.visible=q.acc<-.811||q.hold!=='';
         parts.gate.position.set(0,1.049,-1.175);
         parts.gate.scale.y=1-.979*q.opened;
         parts.gate.visible=near;
         const crossing=line.axis.bridge;
         const span=crossing&&q.x>=crossing[0]-5.7&&q.x<=crossing[1]+5.7;
         parts.wash.position.set(q.x,datum+(span?.149:.038),q.z);
         parts.wash.rotation.y=q.a;
         parts.wash.visible=r<106
      }
   }
   kit.api.porters={fleet,lines,update}
}

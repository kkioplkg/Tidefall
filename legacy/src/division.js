// A hand-wound teaching copy, on the island end of the gallery.
// 47 marks on the wheel, a 14-tooth handle, one notch per night.
import {Press,slate,iron,copper,ivory,tau} from './north-engine.js';
import {arcDeck} from './north-plan.js';
import {sign} from './north-type.js';
import {foundry} from './workshop.js';
import head from '../assets/workshop/divider.model.json';
const {cos,sin,min,max,hypot,PI,floor}=Math;
const X=-182.102,Y=arcDeck.y,Z=-607.689,beat=.383,span=47*beat;
export function division(kit){
  const {group,links}=foundry(head,{name:'47 nights',origin:[X,Y,Z],yaw:PI,
      key:[-1.5,3.1,2.3],fill:[1.75,2.79,1.891],lampSize:1.15});
  kit.group.add(group);
  const h=new Press();
  sign(h,'divider',X,Y+3.164,Z-.95,2.161,PI,1.571,iron,copper);
  for(const x of [X-.906,X+.906]){
     h.box(x,Y+3.406,Z-.814,.067,.404,.115,slate);
     h.lamp(x,Y+2.811,Z-.849,.162,.043,.114,ivory,1.99);
     h.box(x,Y+2.782,Z-.863,.203,.081,.173,iron)
  }
  kit.add(h,'Arc Works / dividing head',158);
  let since=null,stop=0,offset=0;
  function state(clock){
     const t=since===null?stop:min(span,max(0,clock-since));
     const n=t/beat,j=floor(n),u=min(1,max(0,(n-j)/.743));
     const tooth=min(47,floor(n+1-.743));
     // Offset keeps the handle angle between successive trips of the wheel.
     const angle=tau*(offset+j+u*u*(3-2*u));
     return {running:since!==null&&t<span,done:t>=span,s:t,i:tooth,n:offset+tooth,
          index:angle/47,handle:-angle/14,x:X+.18,z:Z-.157}
  }
  function near(p){
     const u=X+.18-p.x,v=Z-p.z,d=hypot(u,v);
     return d<4.817&&v>1&&-(sin(p.a)*u+cos(p.a)*v)>.638*d
  }
  function use(clock){
     const q=state(clock);
     if(q.running){stop=q.s;since=null;return '停在第 '+max(1,q.i)+' 夜。'}
     if(q.done){offset=(offset+47)%658;stop=0}
     since=clock-stop;
     return stop?'接着数。':'每抢修一夜，就多锉一道。金塔 60 层，17 室的旧门框上还能摸到。'
  }
  function prompt(clock){
     const q=state(clock);
     if(q.done)return '四十七夜　·　再转一圈';
     if(!q.s)return '分度机　·　转过四十七夜';
     return (q.running?'停住':'继续')+'　·　第 '+max(1,q.i)+' 夜 / 47'
  }
  kit.changes.push((t,p,camera)=>{
     group.visible=hypot(p.x-X,p.y-Y-1.6,p.z-Z)*(camera.userData.lodScale||1)<108;
     if(!group.visible)return;
     const q=state(t);
     links.Index.rotation.z=q.index;
     links.Crank.rotation.z=q.handle
  });
  kit.api.division={state,use,near,prompt,group,links}
}

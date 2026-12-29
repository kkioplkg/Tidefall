import * as T from 'three';
import {Press,lit,metal,light,grate,clear,iron,slate,tin,ink,ivory,silver,brass,copper,either,tau} from './north-engine.js';
import {sign} from './north-type.js';
import {arcDeck} from './north-plan.js';
import noctua from '../assets/workshop/noctua.model.json';
import {foundry} from './workshop.js';
import {focusSample} from './arc-light.js';
import {noctuaFlight,roost} from './noctua-flight.js';
const {min,max,hypot,sin,cos,PI}=Math;
const {x:X,y:Y,z:Z}=roost;
const deck=arcDeck.y,cyan=0x82f8ff,cream=0xffc06d,black=0x142433,paint=0xca532b;
function perch(kit){
  const h=new Press(),f=new Press(),l=new Press();
  const y=Y-.308;
  h.box(X,y-.267,Z+.024,2.192,.276,1.685,iron,grate);
  h.box(X,y-.134,Z+.024,2.259,.066,1.716,copper);
  h.box(X,y-.074,Z+.024,2.081,.059,1.581,black);
  for(const s of either){
     h.box(X+s*.181,y-.033,Z,.145,.066,.836,slate);
     h.box(X+s*.188,y-.025,Z-.504,.136,.091,.147,brass);
     h.lamp(X+s*.94,y-.025,Z+.014,.062,.038,1.146,cyan,1.973);
     h.box(X+s*.967,y-.481,Z+.41,.179,.211,2.14,iron);
     h.trim([X+s*.966,deck-.76,-615.109],[X+s*.966,y-.462,Z-.302],.166,brass);
     h.box(X+s*.966,deck+.061,-615.45,.162,2.063,.247,slate);
     for(let j=0;j<7;j++){
        h.box(X+s*.767,y-.039,Z-.552+.179*j,.116,.022,.055,j===3?paint:tin)
     }
  }
  for(const r of [.401,.423,.6])f.turn(X,y-.031,Z,[[r,0],[r+.015,0]],r===.6?lit(cream,.918):brass,r===.6?light:metal,56,'y');
  const z=Z+1.49;
  h.box(X,deck+.832,z,1.627,.218,.356,ink);
  h.box(X,deck+.736,z,1.742,.157,.179,brass);
  h.box(X,deck+1.112,z,1.678,.152,.438,copper);
  h.box(X,deck+1.194,z,1.576,.073,.384,black);
  for(const s of either){
    const a=X+.594*s;
    h.box(a,deck+.654,z,.196,1.317,.217,slate,grate);
    h.box(a,deck+.145,z,.331,.287,.317,iron);
    h.lamp(a,deck+.766,z+.131,.046,.441,.056,cream,1.113);
    h.cylinder(a,deck+1.229,z,.106,.073,tin,metal,16);
    h.cylinder(a,deck+1.296,z,.06,.073,slate,metal,16);
    h.trim([a,deck+1.299,z],[a+.024*s,deck+1.418,z+.061],.049,brass);
    h.sphere(a+.024*s,deck+1.418,z+.061,.063,paint,metal,12);
    for(let i=0;i<3;i++){
       f.cylinder(a-s*.14,deck+1.233,z-.119+i*.114,.027,.022,i===2?lit(cream,.8):brass,i===2?light:metal,10)
    }
  }
  sign(h,'noctua',X,deck+1.384,z+.064,.812,0,2.059);
  h.box(X,deck+1.314,z-.044,.69,.226,.124,ink);
  for(let j=0;j<5;j++){
     f.lamp(X-.12+j*.06,deck+1.536,z-.001,.034,.031,.038,j?cyan:cream,1.194)
  }
  l.box(X,y-.112,Z+.893,1.683,.045,.063,lit(cyan,1.46),light);
  kit.add(h,'Noctua 04 / perch and manual yokes',284);
  kit.add(f,'Noctua 04 / landing marks',104);
  return kit.add(l,'Noctua 04 / return strip',Infinity,false,{moving:true})
}
export function lamplighter(kit,origin){
  const strip=perch(kit),flight=noctuaFlight(origin,kit.scene.userData.orbit);
  const craft=foundry(noctua,{name:'Noctua 04',key:[-.564,1.877,1.54],fill:[1.341,1.345,1.276],lampSize:.873,
    ambient:[.148,.201,.288],day:[.425,.764,1.26],tungsten:[1.217,.746,.365]});
  const {group,links,uniforms}=craft;
  const lamp=new T.Vector3(-1.064,1.312,1.756),cool=new T.Vector3(1.352,1.241,.792);
  kit.group.add(group);
  kit.changes.push((t,p,camera)=>{
     const q=flight.state();
     strip.visible=q.mode!=='pad';
     group.visible=(!q.owned||q.external)&&hypot(p.x-q.x,p.y-q.y,p.z-q.z)*(camera.userData.lodScale||1)<126;
     group.position.set(q.x,q.y,q.z);
     group.rotation.set(q.nod,q.a+PI,q.roll,'YXZ');
     links.Eye.rotation.x=-q.b-q.nod;
     for(const name of ['ForeL','AftR'])links[name].rotation.y=tau*q.fans;
     for(const name of ['ForeR','AftL'])links[name].rotation.y=-tau*q.fans;
     if(!group.visible)return;
     group.updateMatrix();
     uniforms.keyPos.value.copy(lamp).applyMatrix4(group.matrix);
     uniforms.fillPos.value.copy(cool).applyMatrix4(group.matrix)
  });
  kit.api.noctua={flight,craft,roost,near:q=>hypot(q.x-X,q.z+615.533)<2.513};
}

const labels=['全盘','金针','游标','西井','东轮','望湖','母星','试灯'];
const captions=['金塔北壁','双环仪','金针与弧高','蓝色游标','西侧配重井','东侧滑轮','星见湖','奥洛斯','检修灯排'];
const notes=['墙上的两道环，从北岸也能望见。','外圈显示弧高，内圈游标分辨升落。','长针在零线以上，奥洛斯的上缘已经升起。','向上走是升起，向下走是沉落。','两块配重一升一降，始终共用同一根索。','钢索走过的距离，正好等于轮缘滚过的弧长。','前方是星见湖，按 0 回看金塔北壁。','按 [ ] 换天象，再按 2 回望金针。'];
export function noctuaLens(model,p){
  const {noctua:{flight},lamps}=model.scene.userData.atlasCity;
  const listener={x:p.x,y:p.y,z:p.z,a:p.a,b:p.b};
  const lens={scope:true,listener};
  const state=flight.state;
  const onTarget=q=>lamps.active()&&q.owned&&!q.motion&&(q.num===8||q.num===-1);
  flight.start();
  const refresh=()=>Object.assign(lens,flight.camera(model.camera.aspect));
  function tick(dt,down){
     const v=(k,j)=>Number(!!down(k))-Number(!!down(j));
     flight.nudge(v('KeyA','KeyD'),v('KeyW','KeyS'),v('KeyC','KeyZ'),down('ShiftLeft')||down('ShiftRight'),dt);
     flight.tick(dt);refresh()
  }
  refresh();
  return {lens,labels,tick,work:true,mobile:true,floor:4,
    move:flight.move,wheel:flight.wheel,preset:flight.preset,moving:flight.toggle,
    exit:flight.close,reverse:flight.view,
    signal(){const q=state();return onTarget(q)?lamps.contact(lens,q.external):0},
    get reticle(){const q=state();return onTarget(q)&&!q.external?(focusSample(lens)>=0?2:1):0},
    get spin(){return state().auto},get index(){return state().num},
    get motion(){const q=state();return q.motion||q.auto},
    get title(){
       const q=state();
       return (q.mode==='out'?'离巢':q.num===-1?'接管':captions[q.num])+'　·　'+q.y.toFixed(1)+' m'
    },
    get note(){
       const q=state();
       if(q.mode==='out')return '正在升空　·　随时按 X 切到机载镜头';
       if(lamps.active()&&q.num===8&&q.motion)return '正移到灯排前，等准星出现后报号。';
       const feedback=lamps.guidance(lens,q.external,q.num);
       if(feedback)return feedback;
       if(q.num===-1)return 'W S 升降　A D 横移　Z C 退进　Shift 加速';
       if(q.num===2&&model.scene.userData.orbit.limbAt().height<0)return '负刻度　·　奥洛斯已经低于地平线。';
       return notes[q.num]
    }
  }
}

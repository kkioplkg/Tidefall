// Reusing the worn diffusers. The mother plant is recessed between the lamps
// and the kettle. Drying racks and the seedling face east on the way home.
import * as T from 'three';
import {Press,lit,metal,timber,light,grate,ink,iron,slate,silver,tin,ivory,brass,copper,either,tau} from './north-engine.js';
import {arcDeck} from './north-plan.js';
import {foundry} from './workshop.js';
import lampflower from '../assets/workshop/lampflower.model.json';
const {min,max,sin,cos,PI,hypot}=Math,Y=arcDeck.y;
const wood=0x854431,tea=0xa75839,leaf=0x74bd87,blue=0x285260,cream=0xffcb78,
  enamel=0x33746b,teal=0x76d4cb,rose=0xd95250,petal=0xff9752;
function bulb(f,x,y,z,r,planted=false){
   const R=([a,b])=>[a*r,b*r];
   f.turn(x,y,z,[[.37,0],[.37,.24],[.562,.371],[.88,.747],[.989,1.026],[.982,1.21],[.928,1.368],
       [.948,1.421],[.876,1.421],[.814,1.314],[.928,1.04],[.756,.747],[.456,.388],[.309,.292]].map(R),planted?enamel:blue,metal,24,'y');
   f.cylinder(x,y+r*.174,z,r*.394,r*.347,copper,metal,16);
   for(let j=0;j<4;j++)f.cylinder(x,y+r*(.05+j*.084),z,r*.437,.014,brass,metal,16);
   f.turn(x,y,z,[[.94,1.36],[.976,1.36],[.982,1.441],[.872,1.441],[.861,1.396]].map(R),ivory,metal,24,'y');
   f.turn(x,y,z,[[.998,1.107],[1.009,1.132],[1,1.182]].map(R),brass,metal,24,'y');
   for(let i=0;i<7;i++){
      const a=tau*i/7;
      const nodes=[[.411,.279],[.944,.866],[1,1.119],[.931,1.394]].map(([u,h])=>[x+r*u*sin(a),y+r*h,z+r*u*cos(a)]);
      f.pipe(nodes,.0046,brass,metal,6,4)
   }
   if(!planted)return;
   const c=y+r*1.337;
   f.cylinder(x,c,z,.893*r,.035,0x382432,timber,20);
   for(let i=0;i<12;i++){
       const a=i*2.399,h=.251+.07*(i%4),L=.296+.083*sin(i*7.13);
       const p=(t,u)=>{
          const s=sin(PI*t),d=.047+L*t,w=(.003+.067*s)*u;
          return [x+d*sin(a)+w*cos(a),c+h*t*(1-.562*t)+s*.217+.047*u*u*s,z+d*cos(a)-w*sin(a)]
       };
       const k=i%3?[0x23554f,0x377662,0x549875][i%3]:0x5b8c63;
       const tip=[p(0,0)];
       for(let j=1;j<=7;j++){
         for(const s of either)f.q(p(j/7,s),p((j-1)/7,s),p((j-1)/7,0),p(j/7,0),k,metal);
         if(!(j%2))tip.push(p(j/7,0))
       }
       f.pipe(tip,.0031,leaf,metal,6,4)
   }
   for(const s of either){
      const e=x+.087*s,u=c+(s<0?.474:.657);
      f.pipe([[x,c,z],[e-.044,c+.238,z-.061],[e,u,z]],.013,leaf,metal,8,5);
      f.turn(e,u,z,[[.022,0],[.072,.097],[.027,.204],[.004,.217]],s>0?lit(petal,.765):rose,s>0?light:metal,13,'y');
      for(let j=0;j<4;j++){
         const a=j*PI*.5;
         f.pipe([[e,u,z],[e+.074*cos(a),u+.107,z+.074*sin(a)],[e+.036*cos(a),u+.189,z+.036*sin(a)]],.0045,cream,metal,6,4)
      }
   }
}
function potting(h,d){
   const x=-212.705,z=-607.836;
   // An oak ledge cut around the steel roof stanchion.
   h.box(x,Y+.711,z,4.593,.148,1.269,wood,timber);
   for(const s of either){
      h.box(x+s*1.976,Y+.342,z,.172,.678,1.031,blue);
      h.box(x+s*1.976,Y+.043,z,.263,.08,1.104,copper);
      h.trim([x+s*1.98,Y+.155,z-.214],[x+s*1.348,Y+.684,z-.214],.087,brass)
   }
   h.box(x,Y+.723,z-.636,4.579,.062,.051,brass);
   h.box(x,Y+.804,z,4.421,.068,1.17,0x613938,timber);
   for(let i=0;i<2;i++){
      const a=x+1.72*(i?1:-1);
      const y=Y+.838;
      d.cylinder(a,y+.048,z,.34,.096,ink,metal,16);
      bulb(d,a,y+.096,z,i?.297:.329,!!i);
      const b=a+(i?-.501:.483);
      d.cylinder(b,y+.019,z+.326,.162,.038,copper,metal,16);
      for(let j=0;j<3+i;j++)
        d.turn(b,y+.027+j*.052,z+.326,[[.163,0],[.128,.013],[.144,.05],[.159,.049],[.16,0]],j===2?ivory:brass,metal,18,'y');
      for(let j=0;j<5;j++){
         const a1=x+(i?1:-1)*(.938+.205*j);
         const v=Y+1.653+.055*cos(j*1.817);
         d.pipe([[a1,-.1+Y+2.798,z+.378],[a1-.033,v+.377,z+.382],[a1,v,z+.367]],.0063,brass,metal,7,4);
         d.cylinder(a1,v,z+.367,.05,.073,copper,metal,8);
         d.turn(a1,v,z+.367,[[.03,-.042],[.079,-.113],[.059,-.203],[.016,-.218]],j===4?ivory:teal,metal,12,'y')
      }
      h.box(x+(i?1:-1)*1.547,Y+2.742,z+.368,1.334,.068,.091,brass);
      h.box(x+(i?1:-1)*2.071,Y+1.739,z+.404,.101,1.988,.102,copper)
   }
   // Retainers and cushions supporting the old glass.
   for(const s of either){
      d.trim([x+s*2.087,Y+.829,z-.384],[x+s*2.149,Y+1.077,z-.477],.039,brass);
      d.trim([x+s*2.149,Y+1.077,z-.477],[x+s*1.452,Y+1.077,z-.477],.038,copper);
      for(let j=0;j<5;j++)d.box(x+s*(1.591+j*.048),Y+1.078,z-.477,.022,.062,.066,tea)
   }
   h.cylinder(x,Y+.864,z,.388,.052,blue,metal,24);
   h.cylinder(x,Y+.896,z,.395,.017,brass,metal,24);
   return [x,Y+.9045,z]
}
function dryers(h,d){
   const x=-195.276,z=-607.968;
   h.box(x,Y+.54,z,5.037,1.061,.733,ink);
   h.box(x,Y+1.092,z,5.123,.139,1.06,wood,timber);
   h.box(x,Y+1.115,z-.532,5.072,.033,.027,brass);
   for(let i=-2;i<=2;i++)for(let j=0;j<3;j++){
       const u=x+.972*i,y=Y+.301+.275*j;
       h.box(u,y,z-.365,.922,.253,.136,(i+j)%2?tea:wood,timber);
       d.box(u,y,z-.464,.151,.048,.092,brass)
   }
   for(const s of either){
       h.box(x+s*2.488,Y+1.935,z+.307,.147,1.893,.198,blue);
       h.trim([x+s*2.488,Y+2.818,z+.307],[x+s*2.488,Y+2.818,z-.472],.088,copper);
       h.box(x+s*2.47,Y+1.249,z,.205,.127,1.128,enamel)
   }
   h.box(x,Y+2.819,z-.417,5.027,.095,.109,copper);
   h.lamp(x,Y+2.767,z-.416,4.322,.029,.061,cream,1.407);
   // Flowers are air-dried on mesh drawers. Some hooks are empty.
   const left=x+.914;
   for(const s of either){
      for(const a of either)d.box(left+s*1.039,Y+1.721,z+a*.277,.061,1.128,.061,brass)
   }
   for(let j=0;j<4;j++){
      const y=Y+1.233+j*.289;
      const w=z-.133*(j%2);
      d.box(left,y,w,2.157,.033,.721,slate,grate);
      d.box(left,y+.043,w-.372,2.172,.103,.044,wood,timber);
      d.box(left,y+.042,w-.411,.262,.043,.054,brass);
      for(const s of either)d.box(left+s*1.053,y+.052,w,.051,.102,.714,tea,timber);
      for(let k=0;k<11;k++){
         const a=left-.864+k*.174,b=w+.141*sin(3*k+j*17);
         const v=y+.036;
         d.turn(a,v,b,[[.012,0],[.077,.012],[.092,.031],[.046,.064],[.021,.065]],k%4?0xb95b38:0xd39d57,metal,6,'y');
         d.box(a+.044,v+.027,b+.024,.121,.013,.04,0x597243);
         d.sphere(a,v+.067,b,.03,k%3?tea:petal,metal,6)
      }
   }
   for(let j=0;j<18;j++){
      if(j===4||j===9||j===12)continue;
      const a=x-2.009+j*.232,y=Y+(j<8?1.934:2.278)+.086*cos(j*4.017);
      d.pipe([[a,Y+2.811,z-.391],[a+.014,Y+2.697,z-.196],[a,y,z+.082]],.007,brass,metal,5,4);
      d.cylinder(a,y+.019,z+.082,.046,.069,copper,metal,8);
      for(let i=0;i<5;i++){
          const f=i*tau/5,g=i%2?.061:.081;
          d.trim([a,y,z+.082],[a+g*cos(f),y-.21,z+.082+g*sin(f)],.018,leaf);
          d.turn(a+g*cos(f),y-.184,z+.082+g*sin(f),[[.016,0],[.034,-.079],[.017,-.123]],i%2?0xc65a3a:0xd98044,metal,7,'y')
      }
   }
   bulb(d,x-1.678,Y+1.165,z-.091,.301,true);
   for(let i=0;i<3;i++){
      const a=x-.846-.196*i;
      d.cylinder(a,Y+1.321,z-.164,.091,.304,i?enamel:blue,metal,12);
      d.cylinder(a,Y+1.481,z-.164,.083,.041,copper,metal,12);
      d.disk(a,Y+1.301,z-.249,.052,.023,ivory,metal,12)
   }
}
export function orchard(kit){
 const h=new Press(),d=new Press();
 const origin=potting(h,d);
 dryers(h,d);
 kit.add(h,'Lampflower / glass sling',144);
 kit.add(d,'Lampflower / drying trays',77);
 const {group,links,uniforms}=foundry(lampflower,{name:'Lampflower',origin,yaw:PI,
    key:[-.745,2.873,1.254],fill:[1.324,2.291,1.33],lampSize:.89,ambient:[.194,.281,.271],
    day:[.314,.671,.819],tungsten:[1.256,.732,.487],strength:.872});
 group.scale.setScalar(.84);kit.group.add(group);
 const petals=lampflower.groups.filter(({name})=>name.startsWith('Tepal')).map(item=>({
   id:Number(item.name.slice(5)),link:links[item.name],axis:new T.Vector3(...item.axis).normalize()
 }));
 const phase=()=>{
   const o=kit.scene.userData.orbit;
   // The visible disc sets in the lake. In the cool, dark part of the tide
   // the cup opens. Use the rendered phase, including stills and time-lapse.
   const altitude=o.limbAt(o.uniforms.skyAge.value).height;
   const u=max(0,min(1,(altitude+.056)/.528));
   return u*u*(3-2*u)
 };
 kit.changes.push((t,p,camera)=>{
   group.visible=hypot(origin[0]-p.x,origin[1]+1-p.y,origin[2]-p.z)*(camera.userData.lodScale||1)<96;
   if(!group.visible)return;
   const fold=phase();
   for(const {link,axis,id} of petals)
      link.quaternion.setFromAxisAngle(axis,-.537*fold*(id%2?1:.814));
   uniforms.strength.value=.773+.18*(1-fold)
 });
 kit.api.flower={group,links,phase,origin}
}

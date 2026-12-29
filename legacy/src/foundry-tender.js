// A shallow-draught maintenance launch alongside the two middle bollards.
// A single pivot is the centre of flotation. Its spring lines end on the
// actual deck cleats, not the centre of the hull.
import * as T from 'three';
import {Press,lit,metal,grate,light,timber,iron,ink,tin,slate,brass,copper,ivory,tau,either as S} from './north-engine.js';
import {bevel} from './north-plan.js';
const {sin,cos,hypot,min,max,PI}=Math;
const red=0xb65b3d,band=0xdf7452,green=0x286b63,sea=0x1b4047,cream=0xd5cc9b,glow=0xffc769,sky=0x9deafa;
const centre={x:-273.097,y:4.1435,z:-516.486},anchor=29.84/9;
function hull(h,q){
   const rib=[[-3.983,.941],[-3.791,1.289],[-2.941,1.422],[1.613,1.422],[2.672,1.217],[3.393,.791],[4.004,.169]];
   const edge=(i,k,f,y)=>{
      const [z,w]=rib[i];
      return [k*f*w,y+.153*max(0,z-2.06),z*(.926+.074*f)]
   };
   for(let i=1;i<rib.length;i++){
      for(let s of S){
         const strip=(a,b,c=iron,m=metal)=>h.q(edge(i-1,s,...a),edge(i,s,...a),edge(i,s,...b),edge(i-1,s,...b),c,m);
         strip([.603,-.581],[.918,.139],red);strip([.918,.139],[1,.743],sea);
         strip([1,.743],[1,.839],band);strip([1,.839],[.001,.839],0x7d523e,timber);
         for(const [f,y,w,c,m]of [[1,.716,.091,brass],[.98,.459,.091,lit(glow,1.381),light],[1.034,.235,.112,ink]]){
            h.trim(edge(i-1,s,f,y),edge(i,s,f,y),w,c,m)
         }
         if(i<5){
            for(let k of [i-1,i])h.trim(edge(k,s,.909,.791),edge(k,s,.909,1.526),.056,cream);
            h.trim(edge(i-1,s,.909,1.518),edge(i,s,.909,1.518),.052,cream);
            q.trim(edge(i-1,s,.909,1.164),edge(i,s,.909,1.164),.029,tin)
         }
      }
   }
   for(let i of [0,rib.length-1])h.q(edge(i,-1,.61,-.58),edge(i,1,.61,-.58),edge(i,1,1,.848),edge(i,-1,1,.848),sea);
   for(let s of S){
      h.cylinder(-.866,.974,s*3.183,.089,.297,tin,metal,8);
      h.cylinder(-.866,1.116,s*3.183,.121,.067,brass,metal,8);
      for(let k=-1;k<=1;k++){
         const a=.19+k*2.059;
         h.ring(1.417*s,.503,a,.278,.092,ink,metal,16,5,'x');
         q.trim([s*1.34,.802,a-.206],[s*1.282,1.462,a],.031,tin)
      }
   }
}
function bridge(h,q){
   const z=1.362;
   h.podium(bevel(0,z,2.207,2.401,.341),.813,.694,green);
   h.podium(bevel(0,z,2.089,2.271,.321),1.473,1.277,cream);
   h.podium(bevel(0,z,2.396,2.64,.354),2.771,.179,sea,red);
   for(let s of S){
      for(let j of S){
         const a=j*.331;
         h.box(s*1.051,2.189,z+a,.074,.739,.584,ink);
         h.lamp(s*1.074,2.186,z+a,.061,.625,.521,glow,.812);
         h.box(a,2.182,z+s*1.131,.573,.744,.081,ink);
         h.lamp(a,2.231,z+s*1.169,.481,.511,.065,glow,1.02);
         q.box(s*1.138,2.31,z+a,.047,.062,.529,brass);
         h.box(s*1.05,2.758,z+a,.117,.067,.824,brass)
      }
      h.cylinder(s*.977,2.996,z,.139,.204,iron,metal,10);
      h.sphere(s*.977,3.114,z,.119,lit(s>0?0x82ffbf:0xff5c46,1.711),light,9,1.489);
      h.trim([s*.833,2.935,z],[0,3.839,z],.056,brass)
   }
   h.cylinder(0,3.778,z,.079,1.804,iron,metal,9);
   h.trim([-.89,3.793,z],[.89,3.793,z],.073,brass);
   h.box(0,4.088,z,.682,.221,.278,cream);
   h.sphere(0,4.713,z,.107,lit(ivory,1.947),light,8);
   for(let j=0;j<2;j++){
      const X=j?.68:.293;
      h.cylinder(X,2.039,-.137,.124,2.317,iron,metal,8);
      h.cylinder(X,3.161,-.137,.148,.17,red,metal,9)
   }
   for(let a=0;a<3;a++)for(let b=0;b<(a===0?2:1);b++){
      const x=a===2?-.541:.491,z0=-2.536+(a===1?1.112:0),y=.927+.692*b;
      q.box(x,y+.279,z0,.877,.657,1.036,a===2?0x384b6f:red,grate);
      q.box(x,y+.597,z0,.891,.086,1.049,brass);
      for(let i of S)q.box(x+i*.269,y+.291,z0,.065,.682,1.079,cream)
   }
   q.cylinder(-.491,1.266,-1.343,.384,.876,green,grate,12);
   for(let j of S)q.cylinder(-.491,1.254+.316*j,-1.343,.393,.081,copper,metal,12)
}
export function foundryTender(kit){
   const h=new Press(),d=new Press();
   hull(h,d);bridge(h,d);
   const ship=kit.add(h,'West works · tender',Infinity,false,{moving:true});
   const cargo=kit.add(d,'West works · pipe cargo',Infinity,false,{moving:true,parent:ship});
   const links=S.map(s=>{
      const p=new Press();
      p.pipe([[0,0,0],[.28,-.134,0],[.63,-.152,0],[1,0,0]],.018,brass,metal,8);
      const m=kit.add(p,'West works · spring line',Infinity,false,{moving:true});
      const fixed=new T.Vector3(centre.x+s*anchor,5.059,-513.583),local=new T.Vector3(-.866,1.072,s*3.183);
      return {m,fixed,local}
   });
   const here=new T.Vector3();
   ship.rotation.order='YXZ';
   kit.changes.push((t,p,camera)=>{
      const d=hypot(p.x-centre.x,p.z-centre.z,p.y-centre.y)*(camera.userData.lodScale||1);
      ship.visible=d<302;cargo.visible=d<131;
      if(!ship.visible){for(const {m}of links)m.visible=false;return}
      ship.position.set(centre.x+.094*sin(.604*t),centre.y+.044*sin(1.832*t+.313)+.018*cos(1.1*t),centre.z+.041*sin(.957*t));
      ship.rotation.set(.021*cos(1.45*t),PI*.5+.013*sin(.692*t+.336),.027*sin(1.131*t+.441));
      ship.updateMatrix();
      for(const {m,fixed,local}of links){
         m.visible=d<103;if(!m.visible)continue;
         here.copy(local).applyMatrix4(ship.matrix);
         m.position.copy(here);here.subVectors(fixed,here);
         m.scale.x=here.length();
         m.rotation.order='YXZ';m.rotation.y=-Math.atan2(here.z,here.x);
         m.rotation.z=Math.atan2(here.y,hypot(here.x,here.z))
      }
   })
}

// The old rotary is a real part of the passage, measured in metres. Its
// glazed copy is tied to the same two callbacks as the station receipt hooks.
import * as T from 'three';
import {Press,metal,iron,timber,brass,ivory,tin,lit,light,either,copper,slate,ink,grate} from './north-engine.js';
import {sign} from './north-type.js';
import {stream} from './north-plan.js';
import {scales,pressDesk as desk} from './weigh-plan.js';
import {foundry} from './workshop.js';
import model from '../assets/workshop/low-tide.model.json';
import {frontPage} from './low-tide.js';
const X=desk.x,F=scales.floor,S=scales.south;
const {PI,sin,abs,min,max,hypot}=Math;
const pine=0x16514f,plum=0x7a3832,wood=0x743d2b,paper=0xd5be92,cream=0xffd196;
const loose=new T.PlaneGeometry(1.986,1.24125);
function paperStock(p,d,x,y,z,w,n,rng){
  p.box(x,y+.009*n,z,w,.018*n,.468,paper);
  for(let j=0;j<n;j++){
     const u=x+(.5-rng())*.038,v=y+j*.018;
     d.box(u,v+.008,z+.237,w+rng()*.016,.014,.017,j%3===0?ivory:paper);
     if(j%4===0)d.box(u+w*.12,v+.01,z+.246,w*.36,.007,.003,iron)
  }
  for(const s of either){
     const u=x+s*w*.31;
     d.box(u,y+.009*n,z+.248,.017,.018*n+.004,.01,copper);
     d.box(u,y+.018*n,z,.017,.009,.49,wood)
  }
}
function wing(p,d,side){
   const left=side<0,x=side*3.872;
   const rng=stream(left?21413:11700);
   const frame=(q,fn)=>q.place(x,0,0,0,fn);
   frame(p,()=>frame(d,()=>{
      p.box(0,1.844,.066,3.32,3.624,.142,iron,grate);
      p.box(0,1.631,.365,3.247,3.121,.46,wood,timber);
      p.box(0,1.972,.598,3.051,2.216,.05,pine);
      for(const s of either){
         p.box(1.574*s,1.772,.587,.119,3.49,.332,slate);
         p.box(1.574*s,1.769,.752,.04,3.45,.022,brass);
         for(const y of [.23,.908,2.867,3.31])p.box(1.574*s,y,.598,.172,.086,.386,copper)
      }
      p.box(0,.47,.476,3.058,.8,.773,iron);
      for(let j=0;j<5;j++){
         const u=(j-2)*.603;
         p.box(u,.482,.872,.574,.747,.073,wood,timber);
         d.box(u,.482,.916,.46,.61,.036,pine);
         d.box(u,.586,.95,.192,.078,.045,brass);
         d.box(u,.586,.977,.152,.046,.011,ivory);
         d.box(u,.419,.976,.242,.043,.062,tin);
         for(let s of either)d.box(u+.112*s,.414,.945,.025,.067,.059,brass)
      }
      p.box(0,.91,.649,3.351,.099,1.151,wood,timber);
      p.box(0,.931,1.23,3.36,.03,.028,brass);
      p.box(0,3.308,.565,3.499,.145,.928,pine);
      p.box(0,3.321,1.021,3.452,.033,.032,brass);
      p.lamp(0,3.211,.897,2.976,.044,.067,cream,2.249);
      sign(p,left?'newsday':'newstype',0,2.933,.777,1.926,0,1.451);
      if(left){
         p.box(0,1.979,.671,2.186,1.418,.112,ink);
         for(const i of either){
            p.box(0,1.979+i*.659,.742,2.082,.05,.038,brass);
            p.box(i*1.024,1.979,.742,.054,1.346,.038,brass);
            const u=1.303*i;
            for(let j=0;j<6;j++){
               const c=[plum,brass,tin][j%3];
               d.box(u,1.369+j*.217,.682,.283,.193,.131,c);
               d.box(u,1.369+j*.217,.751,.131,.063,.016,paper);
               d.box(u,1.356+j*.217,.763,.081,.008,.01,iron)
            }
         }
         for(let j=0;j<3;j++)paperStock(p,d,-.898+.906*j,.965,.886,.768,9+j*2,rng)
      }else{
         for(let i=-2;i<=2;i++){
            const x=i*.579;
            p.box(x,1.977,.705,.568,1.403,.149,ink);
            for(let j=0;j<6;j++){
               const y=1.418+.223*j,z=.801+(i===1&&j===2?.22:.011*rng());
               d.box(x,y,z-.121,.535,.202,.361,(j+i)%4===0?pine:wood,timber);
               d.box(x,y,z+.066,.242,.109,.015,brass);
               d.box(x,y+.016,z+.077,.171,.044,.014,paper);
               d.box(x,y-.024,z+.096,.121,.047,.053,iron)
            }
         }
         paperStock(p,d,-.881,.965,.894,.924,14,rng);
         paperStock(p,d,.061,.965,.873,.792,9,rng);
         for(let j=0;j<3;j++){
            const v=.694+.293*j;
            p.cylinder(v,1.143,.874,.126,.362,j===1?pine:plum,metal,18);
            d.cylinder(v,1.332,.874,.132,.03,copper,metal,18);
            d.box(v,1.126,1.003,.123,.106,.022,paper)
         }
      }
   }))
}
export function latePress(kit){
   const h=new Press(),d=new Press();
   h.place(X,F,S,PI,()=>d.place(X,F,S,PI,()=>{
      h.box(0,1.848,.032,11.436,3.691,.092,ink,grate);
      for(const s of either){
         wing(h,d,s);
         h.box(2.146*s,1.859,.252,.11,3.705,.54,copper);
         h.box(2.146*s,1.859,.518,.061,3.705,.08,brass);
         h.lamp(2.146*s,1.769,.569,.024,2.833,.026,cream,.946)
      }
      h.box(0,3.62,.528,11.52,.144,1.121,pine);
      h.box(0,3.52,.934,11.46,.032,.114,brass);
      h.lamp(0,3.489,.995,3.43,.03,.086,ivory,2.335)
   }));
   kit.solid(X,S-.656,11.583,1.343,.386,'Weigh · Low Tide press');
   kit.shadow(X,S-.791,6.298,1.139,0,.96);
   kit.pool(X,S-1.123,cream,3.381,2.452,.631);
   kit.add(h,'Low Tide · bindery',114);
   kit.add(d,'Low Tide · type drawers',43);
   const rotary=foundry(model,{origin:[X,F+.002,S],yaw:PI,name:'LT-47'});
   kit.group.add(rotary.group);
   const cover=document.createElement('canvas');cover.width=800;cover.height=500;
   const texture=new T.CanvasTexture(cover);
   texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
   const display=new T.Mesh(loose,new T.MeshBasicMaterial({map:texture,color:0xecd4bd}));
   display.name='LT-47 / Stop press';
   display.position.set(-3.872,1.979,.747);
   const copy=display.clone();copy.name='LT-47 / Loose sheet';
   copy.scale.setScalar(.412);
   rotary.group.add(display,copy);
   let started=-100,token='',cycle=0,pulled=0,pose=0,laidOut=null;
   const issueKey=s=>[s.west,s.east,s.first,s.cycle,s.arrivals,s.signed].join('.');
   function feed(t){
       const u=Math.min(1,Math.max(0,(t-started)/1.204));
       return u*u*(3-2*u)
   }
   const prop={
     id:'press',at:[X,S],
     near:p=>abs(p.x-X)<2.177&&p.z<S-1.54&&p.z>S-4.428,
     prompt:t=>t-started<.726?'早报付印中　·　E 取报':'取一份《潮落早报》　·　十二号线夜班特刊',
     use(t,audio){
         cycle+=feed(t)-1;started=t;pulled++;audio.counter('print');
         const state=kit.api.shift.read();
         return ()=>{
            const key=issueKey(state);
            if(laidOut?.key!==key){
               const page=frontPage(state);
               laidOut={key,issue:page.issue,image:page.canvas.toDataURL('image/png')}
            }
            return laidOut
         }
     },
     state:t=>({pulled,pose,token,feed:feed(t)})
   };
   kit.api.local.push(prop);
   kit.changes.push((t,p,camera)=>{
      const dist=hypot(p.x-X,p.z-S,p.y-F)*(camera.userData.lodScale||1);
      rotary.group.visible=dist<87;
      if(!rotary.group.visible)return;
      const a=feed(t),b=sin(PI*a);
      pose=t/27+(cycle+a-1)/3;
      rotary.turn(pose);
      rotary.links.Pressure.rotation.z=-.47-.309*sin(2*PI*pose*3)-b*.833;
      copy.rotation.x=-1.57+.096+b*.13;
      copy.position.set(0,1.059+b*.1,1.009+b*.249);
      if(dist<42||!token){
         const s=kit.api.shift.read();
         const issue=issueKey(s);
         if(issue!==token){
            const page=frontPage(s,.5);
            const c=cover.getContext('2d',{alpha:false});c.drawImage(page.canvas,0,0);
            texture.needsUpdate=true;token=issue
         }
      }
   })
}

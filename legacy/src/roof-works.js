import * as T from 'three';
import {Press,metal,grate,light,timber,iron,brass,copper,slate,tin,silver,ivory,pearl,ink,orange,lit,either} from './north-engine.js';
import {sign} from './north-type.js';
import {datum} from './north-plan.js';
const {PI,cos,sin,hypot,min,max}=Math;
const blue=0x86d6ff,mint=0xa0ffc7,rope=0xffb667,algae=0x366954;
const tau=2*PI;


// The blade is set on the far jamb, so its silhouette stays visible from
// the open end of the arcade. Its lower edge is above both heads.
function overDoor(h,f,c,tone){
   const x=-.942,w=1.861,z=1.526,Y=2.745;
   h.box(x,Y+.526,.284,.13,.381,.348,copper);
   h.box(x,Y+.401,z-.168,.112,.095,w+.717,brass);
   h.trim([x,Y+.62,.447],[x,Y+.409,1.671],.069,c);
   for(let j of either){
      h.box(x,Y+.321,z+j*.739,.057,.237,.058,tin);
      sign(h,f.west?'foldroof':'herbroof',x+j*.077,Y,z,w,j*PI/2,1.968,ink,copper);
      h.box(x+j*.027,Y,z+w/2+.141,.081,.543,.133,brass);
      const a=x+j*.103;
      h.trim([a,Y-.078,z+w/2+.144],[a,Y+.071,z+w/2+.144],.024,lit(tone,1.64),light);
      for(let k of either)h.trim([a,Y+.052,z+w/2+.144],[a,Y-.017,z+w/2+.144+.041*k],.027,lit(tone,1.52),light)
   }
   h.lamp(x,2.418,z,.093,.033,w-.095,tone,1.07);
   h.lamp(x,Y,z+w*.5+.223,.129,.369,.044,tone,1.316);
   // Two routes from the through walk turn in to the same mat.
   for(let k of either){
      const pts=[[3.775*k,1.869],[1.213*k,1.869],[.916*k,1.775],[.529*k,1.389],[.524*k,1.067]];
      for(let i=1;i<pts.length;i++){
          h.strip(pts[i-1],pts[i],.047,.018,.103,ink,grate);
          h.strip(pts[i-1],pts[i],.057,.013,.056,brass)
      }
      for(let i=0;i<4;i++)h.box(k*(2.311+i*.257),.062,1.869,.064,.018,.154,tin);
      for(let j=0;j<2;j++){
         h.trim([k*(1.67+j*.273),.069,1.598],[k*(1.854+j*.273),.069,1.723],.033,lit(tone,1.151),light);
         h.trim([k*(1.67+j*.273),.069,1.598],[k*(1.642+j*.273),.069,1.798],.033,lit(tone,1.151),light)
      }
   }
}
// A bronze return pipe is visible both from across the water and from
// just beside the ground floor landing. Clear the ends of both balconies.
function downspout(kit,h,f,c,tone){
   const {s,groundU,front,D,W,map}=f;
   const u=-1.493,rise=f.y-datum,B=front+.679;
   const [X,Z]=map(groundU+u,B),top=D*.5-1.511-B,tx=f.local(X,Z)[0];
   const lX=-min(W*.363,3.859)-tx;
   const down=(x,z,A,H,n)=>{
      const len=H-A;
      h.cylinder(x,A+len/2,z,.115,len,copper,metal,12);
      h.box(x+.022,A+len/2,z+.118,.028,len,.017,lit(tone,.421),light);
      for(let k=0;k<n;k++){
         const y=A+len*(k+.5)/n;
         h.cylinder(x,y,z,.168,.188,ink,grate,12);
         h.cylinder(x,y+.081,z,.174,.047,brass,metal,12);
         h.cylinder(x,y-.079,z,.174,.041,brass,metal,12);
         h.box(x,y,z-.323,.086,.197,.409,iron)
      }
   };
   const path=(a,b)=>{
      h.trim(a,b,.199,brass);
      for(let e of [a,b])h.cylinder(...e,.149,.268,copper,metal,10)
   };
   h.place(X,datum,Z,f.a,()=>{
      down(0,.153,.191,3.835,4);
      h.box(0,.274,.147,.345,.53,.346,ink,grate);
      h.cylinder(0,.574,.153,.209,.173,c,metal,12);
      h.box(0,1.81,.248,.236,.413,.224,brass);
      h.disk(0,1.849,.402,.146,.131,ink,metal,12);
      h.disk(0,1.849,.487,.108,.046,lit(tone,.823),light,12);
      h.trim([0,1.849,.519],[.062,1.902,.519],.013,ink);
      path([0,3.834,.153],[0,4.31,1.846]);
      down(0,1.846,4.31,10.911,3);
      path([0,10.927,1.846],[0,10.927,top+.538]);
      path([0,10.927,top+.538],[lX,10.927,top+.538]);
      down(lX,top+.538,10.927,rise+.544,4);
      path([lX,rise+.544,top+.538],[lX,rise+.544,top-.634]);
      down(lX,top-.634,rise+.004,rise+.543,1);
      for(const y of [4.79,7.618,10.221]){
        h.box(0,y,1.251,.111,.117,1.116,slate);
        h.trim([0,y,1.796],[0,y-.444,.752],.069,brass)
      }
   })
}

function entrance(kit,h,f,tone){
   const [x,z]=f.map(f.groundU,f.front+.679);
   const c=f.west?0x335473:0x25655e;
   downspout(kit,h,f,c,tone);
   h.place(x,datum,z,f.a,()=>{
      overDoor(h,f,c,tone);
      h.box(0,1.651,-.047,2.237,3.298,.223,iron);
      h.box(0,1.306,.069,1.852,2.583,.069,ink);
      h.box(0,.057,.536,2.184,.037,1.184,slate,grate);
      // Two arrows of solid brass set into the tiles.
      for(const i of [0,1])for(const k of either){
         h.trim([.028*k,.081,.479+i*.312],[.471*k,.081,.678+i*.312],.034,brass)
      }
      for(const s of either){
         const u=s*.453;
         h.box(u,1.302,.093,.899,2.552,.074,c);
         h.box(u,1.638,.146,.641,1.292,.057,ink,grate);
         h.lamp(u,1.638,.179,.561,1.226,.026,ivory,.49);
         h.box(u,.611,.162,.634,.584,.043,tin,metal);
         for(let j=0;j<=6;j++)h.box(u,.369+j*.081,.194,.516,.03,.027,iron);
         for(let j=0;j<4;j++)h.box(u,1.137+j*.316,.201,.594,.041,.074,brass);
         h.box(s*1.036,1.314,.112,.153,2.584,.237,brass);
         h.lamp(s*1.036,1.818,.232,.081,1.418,.037,tone,1.238);
         h.box(s*.106,1.177,.227,.059,.771,.072,brass);
         for(let k of either)h.box(s*.106,1.177+k*.306,.167,.062,.059,.131,brass)
      }
      h.box(.825,1.196,.201,.192,.451,.172,ink,grate);
      h.lamp(.825,1.271,.293,.119,.132,.022,mint,1.571);
      sign(h,f.west?'foldroof':'herbroof',0,2.941,.274,2.438,0,1.789,ink,brass);
      h.box(0,3.361,.138,2.61,.091,.745,c);
      h.lamp(0,3.317,.373,2.45,.034,.085,ivory,1.399)
   });
   kit.pool(f.door.x,f.door.z,tone,3.15,3.123,.81);
   const [X,Z]=f.map(f.groundU,f.front+.625);
   kit.solid(X,Z,.633,2.263,.363,'Stair door '+f.b.id)
}
function exit(h,f,tone){
   const x=f.stairsU+.464,z=f.stairsV+1.731;
   h.box(x,1.019,z-.134,1.296,2.019,.229,f.west?0x944e3d:0x2a7260,metal);
   h.box(x,1.411,z,.928,.713,.057,ink);
   for(let i=0;i<4;i++){
      h.lamp(x,1.168+i*.153,z+.037,.85,.127,.035,ivory,.488);
      for(const j of either)h.box(x+j*.149,1.179+i*.153,z+.051,.031,.152,.021,brass)
   }
   h.box(x,.767,z-.012,1.031,.119,.176,iron);
   h.box(x,.801,z+.071,1.021,.116,.07,brass);
   for(let j=0;j<6;j++)h.box(x,.169+j*.065,z,.851,.041,.059,iron,grate);
   sign(h,f.west?'alley42':'alley46',x,2.294,z+.138,1.771,0,1.387,ink,copper);
   for(const s of either){
      h.box(x+s*.761,1.083,z-.105,.107,2.187,.192,brass);
      h.lamp(x+s*.761,1.503,z+.003,.042,1.114,.023,tone,1.528)
   }
   h.box(x,.016,z+.522,1.926,.024,1.091,iron,grate);
   for(let i=0;i<11;i++)h.box(x-.841+i*.168,.037,z+.471,.021,.016,.771,tin);
   h.box(x,.038,z+.918,1.946,.016,.048,brass);
   // The approach from the planter runs along this blind side of the
   // stair enclosure, with the entry on its adjoining face.
   const edge=f.stairsU+1.713;
   h.place(edge,0,z-1.293,PI*.5,()=>{
      h.box(0,1.622,.039,2.341,1.273,.16,ink,grate);
      sign(h,f.west?'alley42':'alley46',.133,1.776,.26,1.832,0,1.565,iron,brass);
      for(let j=0;j<3;j++){
         const x=-.348+.373*j;
         h.box(x,1.394-j*.075,.173,.383,.065,.048,brass);
         h.box(x+.155,1.353-j*.075,.177,.058,.132,.055,brass)
      }
      h.lamp(-.634,1.186,.159,.592,.04,.041,ivory,1.511);
      h.lamp(-.893,1.271,.157,.044,.194,.057,tone,1.339);
      for(const k of either)h.trim([-.883,1.168,.174],[-.756,1.168+k*.103,.174],.042,lit(tone,1.852),light);
      h.box(0,2.196,.096,2.388,.12,.447,brass);
      h.lamp(0,2.126,.255,2.183,.043,.124,tone,1.423)
   });
   for(const a of [0,1]){
      const X=x;
      for(const k of either){
         h.trim([X,.059,z+.235+a*.257],[X+.193*k,.059,z+.414+a*.257],.034,lit(tone,1.175),light);
      }
   }
   const curve=[[edge+.704,z-1.478],[edge+.704,z+.201],[edge+.153,z+.769],[x+.927,z+.769]];
   for(let j=1;j<curve.length;j++){
      h.strip(curve[j-1],curve[j],.036,.028,.087,brass);
      h.strip(curve[j-1],curve[j],.054,.017,.027,lit(tone,.869),light)
   }
   const X=x-1.406;
   h.box(X,1.347,z-.018,.578,.832,.089,slate,grate);
   h.lamp(X,1.583,z+.043,.377,.154,.054,tone,.893);
   for(let j=0;j<4;j++){
      h.box(X-.047,1.096+j*.095,z+.041,.266,.055,.074,brass);
      h.lamp(X+.164,1.096+j*.095,z+.049,.062,.057,.073,j===1?mint:rope,1)
   }
}
function gate(kit,f,post,attach,tone){
   const {u,v}=f.control;
   const paint=f.west?0x925440:0x2f6568,drop=f.west?0:.232;
   // The front of the upright faces the stair landing. A pressure
   // column with three floats stays readable in profile from the beds.
   post.place(u,0,v,f.west?PI*.739:-PI*.837,()=>{
      post.cylinder(0,.055,0,.364,.139,iron,grate,8);
      post.cylinder(0,.321,0,.214,.606,paint,metal,16);
      for(let i=0;i<4;i++)post.cylinder(0,.171+i*.156,0,.223,.049,brass,metal,16);
      post.place(0,-drop,0,0,()=>{
      post.box(0,1.022,0,.449,1.037,.294,slate,grate);
      post.box(0,1.073,.096,.468,.649,.138,paint);
      post.cylinder(0,1.604,0,.169,.429,brass,metal,14);
      post.lamp(0,1.816,0,.178,.047,.144,ivory,1.394);
      for(const s of either){
         post.cylinder(s*.225,1.043,0,.032,.952,brass,metal,10);
         post.cylinder(s*.171,1.508,-.143,.051,.571,ink,grate,9);
         post.cylinder(s*.171,1.749,-.143,.049,.114,lit(tone,.957),light,10)
      }
      sign(post,'valve',0,1.551,.256,.791,0,1.366,ink,brass);
      post.disk(0,1.046,.234,.088,.232,copper,metal,12)
      })
   });
   const w=new Press();
   w.ring(0,0,0,.238,.031,0xdc7646,metal,32,7);
   for(let j=0;j<5;j++){
     const a=j*tau/5;
     w.trim([0,0,0],[.237*sin(a),.237*cos(a),0],.032,brass)
   }
   w.disk(0,0,0,.068,.098,tin,metal,8);
   w.disk(0,.231,.088,.039,.163,iron,metal,12);
   w.disk(0,.231,.178,.036,.031,lit(tone,1.267),light,12);
   const box=new T.Group();box.position.set(u,1.046-drop,v);box.rotation.y=f.west?PI*.739:-PI*.837;
   attach.add(box);
   const wheel=kit.add(w,'Court '+f.b.id+' · handwheel',Infinity,false,{parent:box,moving:true});
   wheel.position.z=.372;
   return q=>{wheel.rotation.z=q.open*4.622}
}

function sail(kit,f,h,g,nozzles){
   const span=f.W*.373,middle=2.044,L=7.375,H=3.336,n=12,cell=L/n,edge=middle-L/2;
   for(const u of [-span,span]){
      h.box(u,H,middle,.192,.154,L+.341,tin,metal);
      h.lamp(u,H-.084,middle,.084,.037,L-.014,rope,.854);
      for(let i=0;i<3;i++){
         const v=-.281+2.572*i;
         h.box(u,3.095,v,.148,.492,.146,brass);
         for(const k of either)h.trim([u,2.562,v],[u,3.279,v+k*.703],.056,tin)
      }
      h.box(u,H+.045,edge+.096,.344,.276,.436,copper,grate);
      h.box(u,4.092,edge+.096,.112,1.727,.114,slate);
      h.trim([u,4.931,edge+.096],[u,3.462,edge+2.122],.046,tin)
   }
   h.box(0,H,edge-.111,2*span+.3,.16,.241,brass);
   h.box(0,4.915,edge+.098,2*span+.296,.092,.13,brass);
   // A rain bar at the leading edge. Water lands in a cloth trough,
   // never on the laundry. Its shut-off precedes the folding motion.
   for(let j=0;j<31;j++){
     const u=span*(j/15.5-.97);
     h.cylinder(u,4.846,edge+.102,.027,.12,tin,metal,7);
     nozzles.push([u,4.809,edge+.102,3.429,.013,.074])
   }
   const handles=[];
   for(let i=0;i<n;i++){
      const s=new Press(),fir=i===n-1;
      s.box(0,0,-cell*.5,span*2-.104,.017,cell-.005,i%4===0||i%4===3?0xd9a05a:0x98584a,timber);
      s.box(0,0,-cell,span*2+.153,.049,.046,fir?brass:iron);
      for(let j=0;j<7;j++){
         const u=span*(j-3)*.306;
         s.box(u,.011,-cell*.5,.062,.017,cell-.064,j%2?0xb96c52:0xe2b87d);
         s.box(u,-.013,-cell*.5,.036,.017,cell-.064,brass)
      }
      for(let k of either){
         s.box(k*(span-.163),0,-cell*.5,.177,.024,cell-.022,0x276364);
         s.box(k*(span-.327),0,-cell*.5,.031,.029,cell-.057,ivory)
      }
      if(fir)s.lamp(0,-.051,-cell,span*2-.222,.039,.029,ivory,1.339);
      const mesh=kit.add(s,'FOLD · pleat '+i,Infinity,false,{moving:true,parent:g});
      mesh.frustumCulled=false;handles.push(mesh)
   }
   return q=>{
      const angle=1.393-(1.393-.063)*q.open;
      const db=cell*cos(angle),rise=cell*sin(angle);
      for(let j=0;j<n;j++){
         const k=handles[j];
         k.rotation.x=j%2?-angle:angle;
         k.position.set(0,H+.104+(j%2?rise:0),middle+.5*L-db*j)
      }
   }
}
function trays(f,h,nozzles){
   const w=f.W*.729;
   for(const s of either){
      for(let k=0;k<10;k++){
          const v=-2.41+k*.77;
          h.box(s*(w*.5-.021),3.574,v,.326,.239,.052,k%3?brass:slate)
      }
      h.box(s*(w*.5-.061),3.326,1.16,.102,.105,7.824,brass);
      for(let t of either){
         const u=s*w*.5,v=1.16+3.771*t;
         h.cylinder(u,.304,v,.14,.726,slate,grate,8);
         h.cylinder(u,.599,v,.148,.046,copper,metal,8);
         h.lamp(u,2.284,v,.191,.247,.223,mint,.724)
      }
   }
   const heads=[];
   for(let j=0;j<3;j++){
      const v=1.16+(j-1)*2.39;
      const x=j===1?0:(j-1)*w*.28,len=j===1?f.W*.68:w*.44;
      const k=j===1?.824:.883;
      for(const side of either){
        h.box(x+side*(len/2-.213),1.712,v,.066,2.19,.087,copper);
        h.box(x+side*(len/2-.213),2.358,v,.091,.079,.516,tin);
        h.box(x+side*(len/2-.213),2.867,v,.137,.851,.133,brass);
        h.box(x,.56,v+side*.738,len,.063,.043,brass);
        h.box(x,.169,v+side*.738,len,.078,.034,tin)
      }
      h.box(x,2.706,v,len-.253,.104,.122,ink,metal);
      h.lamp(x,2.654,v+.011,len-.364,.021,.072,0xbcffc4,.93);
      const count=j===1?11:5;
      for(let i=0;i<count;i++){
         const u=x+len*k*((i+.5)/count-.5);
         h.cylinder(u,2.641,v,.047,.172,tin,metal,9);
         h.cylinder(u,2.584,v,.073,.053,brass,metal,10);
         h.cylinder(u,2.541,v,.049,.038,iron,grate,10);
         for(let s of either)nozzles.push([u,2.511,v+s*.009,.683,.083,s*.278]);
         // Small enamel plant labels, clad only on the approach side.
         h.trim([u,.578,v-.576],[u,1.021,v-.731],.021,brass);
         h.box(u,.967,v-.718,.233,.138,.021,i%2?algae:slate);
         h.box(u,.997,v-.731,.17,.021,.011,ivory);
         h.box(u-.017,.947,v-.731,.135,.021,.011,brass)
      }
      heads.push([x,v])
   }
   // Readable incoming pipes run across the edge and meet every bar.
   for(const [x,v] of heads){
      h.box(0,3.359,v,w+.228,.104,.093,brass,metal);
      h.box(x,3.007,v,.091,.644,.111,copper);
      h.cylinder(x,2.931,v,.075,.143,algae,grate,10)
   }
}
function showers(kit,f,nozzles,g){
   // Delayed drops travel in short ballistic arcs. Both the flow rate
   // and the arrival at the soil are functions of simulation time.
   const part=new Press(),drops=[];
   for(let i=0;i<nozzles.length;i++){
      const [x,y,z,end,r,v]=nozzles[i];
      const count=f.west?8:7;
      for(let j=0;j<count;j++){
         const phase=((i*17.322)%1+j/count)%1;
         const a=part.v.length;
         const col=lit(j%2?0xa6dbff:0x6ebeea,j%3?1.264:.797);
         part.q([-1,0,0],[0,1,0],[1,0,0],[0,-1,0],col,light);
         part.q([0,0,-1],[0,1,0],[0,0,1],[0,-1,0],col,light);
         drops.push({a,x,y,z,end,r,v,i,j,phase})
      }
   }
   const mesh=kit.add(part,'Banks · falling water',Infinity,false,{moving:true,parent:g});
   mesh.frustumCulled=false;
   const pos=mesh.geometry.attributes.position,rest=pos.array.slice();
   pos.setUsage(T.DynamicDrawUsage);
   return (q,t,near)=>{
     mesh.visible=q.flow>.002&&near<104;
     if(!mesh.visible)return;
     let d=Math.sqrt(q.flow);
     for(const {a,x,y,z,end,r,v,i,j,phase} of drops){
        const a0=i*4.226+j*1.479;
        const k=(t*(f.west?1.941:1.719)+phase)%1;
        const u=x+sin(a0)*r*k,w=z+v*k*d*(.648+.331*cos(a0));
        const h=y+(end-y)*(.203*k+.797*k*k);
        const R=(.0054+.0032*cos(a0)**2)*d,H=(.028+.061*k)*d;
        for(let l=a;l<a+24;l+=3){
            pos.array[l]=u+R*rest[l];
            pos.array[l+1]=h+H*rest[l+1];
            pos.array[l+2]=w+R*rest[l+2]
        }
     }
     pos.needsUpdate=true
   }
}
export function roofWorks(kit,f){
   const g=new T.Group();g.name='Return · '+f.b.id;
   g.position.set(f.x,f.y,f.z);g.rotation.y=f.a;kit.group.add(g);
   const h=new Press(),fixtures=new Press(),nozzles=[];
   const tone=f.west?blue:mint;
   entrance(kit,h,f,tone);
   let crank,hood;
   fixtures.place(f.x,f.y,f.z,f.a,()=>{
      exit(fixtures,f,tone);
      crank=gate(kit,f,fixtures,g,tone);
      if(f.west)hood=sail(kit,f,fixtures,g,nozzles);
      else trays(f,fixtures,nozzles)
   });
   const pour=showers(kit,f,nozzles,g);
   kit.add(h,'Street stairs · '+f.title,141);
   kit.add(fixtures,'Roof hardware · '+f.title,342);
   kit.changes.push((t,p,camera)=>{
      const distance=hypot(p.x-f.x,p.y-f.y,p.z-f.z)*(camera.userData.lodScale||1);
      g.visible=distance<386;
      if(!g.visible)return;
      const q=f.state(t);
      crank(q);hood?.(q);pour(q,t,distance)
   })
}

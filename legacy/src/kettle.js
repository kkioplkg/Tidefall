// The night-shift tea rail. The worn cupboard and cup are from the same
// editable Blender scene. The extension, counter, canopy and berth are built here.
import * as T from 'three';
import kettle from '../assets/workshop/kettle.model.json';
import {foundry} from './workshop.js';
import {Press,lit,metal,timber,light,grate,ink,iron,slate,silver,tin,ivory,brass,copper,either,tau} from './north-engine.js';
import {teaRail,kettleMotion} from './tea-rail.js';
import {teaSurface,vapour,glassScale} from './kettle-surface.js';
import {sign} from './north-type.js';
const {x:X,y:Y,z:Z,track,end:stop,west,east}=teaRail;
const {sin,cos,PI,hypot,max,min}=Math;
const moss=0x2a5e56,pine=0x18433e,cream=0xfadca2,teal=0x99edde,
      oak=0x804030,beech=0xb87345,lightwood=0xda9c65,ox=0x9a3f31,orange=0xffb466;
function trackBed(h,d){
   const left=X+1.85,right=stop+.253,w=right-left,x=(right+left)/2;
   // The cap of the T rail is at .977 m. Wheel centres run 49 mm above it.
   for(const s of either){
      const z=track+s*.121;
      h.box(x,Y+.966,z,w,.022,.039,silver);
      h.box(x,Y+.926,z,w,.063,.017,ink)
   }
   h.box(x,Y+.91,track-.19,w,.105,.044,moss);
   h.box(x,Y+.942,track-.214,w,.008,.012,brass);
   h.box(x,Y+.811,track,w,.113,.29,iron);
   for(let j=0;j<12;j++){
      const x=left+.187+j*(w-.292)/11;
      h.box(x,Y+.882,track+.061,.046,.041,.533,brass);
      d.disk(x,Y+.911,track-.231,.018,.024,copper,metal,6);
      if(j%3===0){
         h.box(x,Y+.424,track+.083,.126,.866,.155,oak,timber);
         h.box(x,Y+.104,track+.083,.247,.203,.297,pine);
         d.box(x,Y+.292,track+.083,.162,.067,.19,brass);
         h.trim([x,Y+.377,track+.09],[x,Y+.838,track+.703],.086,copper);
         h.trim([x,Y+.557,track+.09],[x+.451,Y+.819,track+.09],.068,brass)
      }
      if(j<11)h.lamp(x+.172,Y+.806,track-.149,.229,.027,.034,j===10?teal:cream,1.03)
   }
   h.box(right-.012,Y+.958,track,.022,.146,.288,brass);
   h.box(right-.027,Y+1.013,track,.014,.028,.294,ink);
   const sx=stop-.117;
   h.box(sx,Y+.425,track+.337,.756,.816,.991,pine);
   h.box(sx,Y+.786,track+.342,.809,.102,1.064,oak,timber);
   h.box(sx,Y+.772,track-.184,.828,.023,.035,lightwood);
   for(let j=0;j<8;j++)d.box(sx-.301+.086*j,Y+.429,track-.169,.046,.482,.014,j===3?copper:iron)
}
function niche(h,d){
   // Keep the public side open: no additional railing between the bench and lake.
   const rear=-606.974;
   const centre=(west+east)/2;
   const width=east-west;
   h.box(centre,Y+1.552,rear,width,3.113,.138,pine,timber);
   for(let i=0;i<28;i++){
      const x=west+(i+.5)*(width/28);
      h.box(x,Y+1.468,rear-.09,width/28-.032,2.784,.102,i%4?moss:pine,timber);
      d.box(x,Y+2.765,rear-.152,.026,.282,.046,brass)
   }
   for(const x of [west+.112,X+2.141,-202.486,east-.104]){
      h.box(x,Y+1.564,rear-.259,.202,3.122,.187,oak,timber);
      h.box(x,Y+3.11,rear-.923,.226,.313,1.869,copper);
      for(const y of [.144,1.118,2.635])d.box(x,Y+y,rear-.258,.26,.149,.253,brass);
      h.trim([x,Y+2.437,rear-.312],[x,Y+3.191,rear-1.335],.117,brass)
   }
   h.box(centre,Y+3.017,-607.975,width+.144,.294,2.379,pine);
   h.box(centre,Y+2.871,-609.118,width+.18,.078,.136,brass);
   h.box(centre,Y+2.832,-609.05,width-.109,.053,.087,cream);
   for(let i=0;i<33;i++){
      const x=west+(i+.5)*width/33;
      h.box(x,Y+3.04,-609.185,width/33-.028,.152,.063,i%5?moss:copper);
      d.box(x,Y+2.812,-607.954,.048,.112,1.869,oak,timber)
   }
   sign(h,'third',X,Y+2.99,-609.309,2.584,PI,1.628,pine,copper);
   for(let a=0;a<3;a++){
     const x=a===0?X-1.421:a===1?-204.073:-199.943;
     h.lamp(x,Y+2.765,-607.843,a?1.561:.763,.064,.513,cream,1.58);
     h.box(x,Y+2.797,-607.843,a?1.709:.916,.061,.649,iron)
   }
   // A service hatch, a narrow work surface, and a little shelf of annealing glass.
   for(const [x,w] of [[-204.1,2.748],[-201.606,1.083]]){
      h.box(x,Y+1.648,-607.264,w,1.818,.207,ink);
      h.box(x,Y+1.663,-607.38,w-.17,1.559,.078,oak,timber);
      for(const s of either){
         h.box(x+s*(w*.5-.018),Y+1.647,-607.402,.091,1.871,.146,beech,timber);
         h.box(x,Y+1.647+.891*s,-607.399,w,.101,.156,lightwood,timber)
      }
      const num=w>1.2?3:1;
      for(let j=0;j<num;j++){
         const u=x+((j+.5)/num-.5)*(w-.167);
         for(let k=0;k<2;k++){
            const y=Y+1.282+k*.777;
            h.box(u,y,-607.436,(w-.219)/num-.079,.68,.067,k?pine:moss);
            h.lamp(u,y+.328,-607.61,(w-.219)/num-.132,.044,.192,orange,.983);
            h.box(u,y-.312,-607.577,(w-.219)/num,.081,.435,beech,timber);
            for(let l=0;l<3;l++){
               const q=u+(l-1)*.206,v=y-.261,z=-607.583;
               if((j+l+k*4)%3===0){
                  d.cylinder(q,v+.009,z,.081,.042,copper,metal,14);
                  d.turn(q,v+.029,z,[[.06,.008],[.081,.038],[.095,.189],[.074,.302],[.022,.341]],lit(l===1?cream:teal,.6),light,16,'y');
                  d.cylinder(q,v+.377,z,.045,.042,brass,metal,10)
               }else{
                  const ht=.177+.068*((k+2*l+j)%3);
                  d.cylinder(q,v+ht*.5,z,.08,ht,l%2?copper:ox,metal,14);
                  d.cylinder(q,v+ht-.021,z,.086,.041,brass,metal,14);
                  d.disk(q,v+.088,z-.081,.043,.029,cream,metal,12)
               }
            }
         }
      }
      h.box(x,Y+.475,-607.571,w-.012,.893,.964,pine,timber);
      h.box(x,Y+.979,-607.607,w+.069,.123,1.028,oak,timber);
      h.box(x,Y+1.006,-608.123,w,.028,.036,brass)
   }
}
function settle(h,d,chair){
   const x=chair.x+.392,z=chair.z,w=1.466;
   const az=z+.317;
   h.box(x,Y+.261,az,w,.452,.754,pine);
   h.box(x,Y+.401,z+.023,w,.127,.685,oak,timber);
   h.box(x,Y+.441,z-.314,w+.017,.03,.046,brass);
   for(let j=0;j<9;j++){
      const u=x+(j-4)*w/9;
      h.box(u,Y+.736,z+.338,w/9-.011,.573,.103,beech,timber);
      for(const v of [.634,.948])d.disk(u,Y+v,z+.275,.019,.023,brass,metal,8);
      h.box(u,Y+.49,z-.025,w/9-.008,.078,.638,j%2?oak:beech,timber)
   }
   for(const s of either){
      const u=x+s*(w*.5-.085);
      h.box(u,Y+.29,z-.202,.142,.514,.129,moss);
      h.box(u,Y+.719,z+.387,.102,.695,.142,brass);
      h.box(u,Y+.066,z-.201,.214,.129,.224,brass);
      if(s>0){
         h.box(u,Y+.681,z,.131,.095,.713,brass);
         h.box(u,Y+.591,z-.237,.087,.231,.116,moss)
      }
   }
   h.box(x,Y+1.035,z+.322,w+.033,.081,.157,oak,timber);
   h.box(x,Y+.788,z+.269,w-.145,.277,.07,ox,timber);
   for(let j=-2;j<=2;j++)d.disk(x+.239*j,Y+.786,z+.226,.024,.028,copper,metal,8);
   // Two lunch tins with a leather strap, at the other end of the seat.
   const a=x+.412;
   for(let j=0;j<2;j++){
      d.box(a,Y+.621+j*.18,z,.368,.176,.351,j?moss:ox);
      d.box(a,Y+.695+j*.18,z,.37,.031,.374,j?brass:silver)
   }
   for(const s of either){
      d.box(a+s*.127,Y+.716,z-.188,.032,.368,.027,ink,timber);
      d.box(a+s*.127,Y+.903,z,.032,.031,.393,ink,timber);
      d.box(a+s*.127,Y+.773,z-.204,.055,.071,.024,brass)
   }
   d.box(a,Y+.95,z,.253,.041,.068,beech,timber);
   for(const s of either)d.box(a+s*.104,Y+.923,z,.043,.091,.042,copper)
}
export function thirdKettle(kit){
 const h=new Press(),d=new Press(),api=kettleMotion();
 trackBed(h,d);niche(h,d);settle(h,d,api.seat);
 kit.add(h,'Third kettle / carriage siding',156);
 kit.add(d,'Third kettle / staff shelves',74);
 const {group,links}=foundry(kettle,{name:'Third kettle',origin:[X,Y,Z],yaw:PI,key:[-.665,3.124,1.5],
   fill:[1.944,2.71,1.145],lampSize:.972,tungsten:[1.63,1.167,.614],day:[.415,.741,.954],ambient:[.209,.26,.271]});
 const {Trolley,Cup,Valve,Surface,Needle}=links;
 const top=teaSurface(Surface),mist=vapour();
 const jet=new T.Mesh(new T.CylinderGeometry(.0091,.0054,1,10),new T.MeshBasicMaterial({color:0xf29937}));
 jet.name='Lampflower / fine stream';
 kit.group.add(group,jet,mist);
 kit.changes.push((t,p,camera)=>{
    group.visible=hypot(p.x-X-2.36,p.y-Y-1.39,p.z-Z)*(camera.userData.lodScale||1)<94;
    if(!group.visible){jet.visible=mist.visible=false;return}
    const q=api.status(t);
    Trolley.position.x=X-q.carrier;
    Cup.position.set(X-q.x,q.y-Y,Z-q.z);
    Valve.rotation.x=1.06*q.valve;
    Needle.rotation.z=q.needle;
    const level=(.031+.096*q.fill)*glassScale;
    top(q.fill);Surface.position.copy(Cup.position);Surface.position.y+=level;
    jet.visible=q.flow>.005;
    if(jet.visible){
       const roof=Y+1.373,bottom=q.y+level-.002;
       jet.position.set(X,(roof+bottom)*.5,track);
       jet.scale.set(q.flow,roof-bottom,q.flow)
    }
    mist.on(t,q)
 });
 kit.api.kettle=Object.assign(api,{links,group,jet,mist})
}

import * as T from 'three';
import {Craft,pi,S,ease,teal,lagoon,ivory,cream,almond,glaze,steel,brass,chrome,gunmetal,ink,
 coral,emit,flame,mint,blue,lacquer,matte,wool} from './supper-craft.js';
import {signs} from './supper-print.js';

// Sunny is the lift at the window end of the service conveyor. The tray
// always changes inside its closed compartment. A little children's
// drawing survives under two strips of tape on the casing.
export function sunny(a,x,z,yaw,table){
 const root=new T.Group();root.position.set(x,table,z);root.rotation.y=yaw;
 root.name='SUNDOG · Sunny';a.root.add(root);
 function moving(h,name){
   const mesh=new T.Mesh(h.bake(),a.finish);
   mesh.name='Sunny · '+name;root.add(mesh);return mesh;
 }
 const h=new Craft(),u=1.115,v=.3;
 h.at(x,table,z,yaw,()=>{
   h.cushion(u,-.405,v,.801,.599,.523,.094,.012,blue,lacquer,4);
   h.cushion(u,-.643,v,.89,.103,.61,.121,.019,gunmetal,steel,5);
   h.trim(u,-.596,v,.875,.591,.115,.017,mint,emit+1.27);
   h.cushion(u,-.206,v,.846,.341,.576,.079,.011,teal,lacquer,4);
   h.trim(u,-.153,v,.855,.583,.087,.023,chrome);
   h.cushion(u,-.032,v,.899,.072,.637,.08,.009,cream,glaze,5);
   h.box(u,.073,v,.804,.126,.593,teal,lacquer);
   h.box(u,.173,v,.798,.083,.517,ink,matte);
   h.box(u,.225,v,.803,.034,.539,gunmetal);
   h.box(u+.416,.32,v,.063,.611,.592,blue,lacquer);
   for(let s of S){
     const w=v+s*.31;
     h.cushion(u,.288,w,.847,.603,.041,.064,.009,teal,lacquer,3,'z');
     h.box(u,.269,w-s*.024,.773,.506,.026,blue,lacquer);
     h.box(u,.494,w-s*.043,.737,.023,.015,ivory,emit+1.616);
     h.box(.694,.289,w,.048,.597,.044,chrome);
     h.box(.669,.362,w,.017,.361,.018,mint,emit+1.612);
     h.box(.662,.074,w,.031,.081,.057,gunmetal);
     h.disk(.662,.073,w+.032,.026,.009,brass,steel,11);
     h.box(u,.168,w+s*.029,.687,.014,.017,chrome);
     h.box(u,.438,w+s*.029,.694,.026,.017,brass);
   }
   h.cushion(u,.594,v,.896,.11,.674,.082,.024,teal,lacquer,5);
   h.trim(u,.577,v,.903,.679,.084,.019,brass);
   // One-sided, hand-taped card, slightly crooked.
   h.at(u-.027,.298,v+.349,0,()=>{
     h.box(0,0,0,.394,.207,.009,almond,wool);
     h.label(0,0,.006,.388,.203,signs.drawing,1.169);
     for(const s of S)h.at(s*.176,.087,.007,0,()=>{
       h.box(0,0,0,.024,.092,.003,0xe4ae71,wool);
     },1,0,s*.772);
   },1,0,-.071);
   // Twin golden ears and two soft green eyes, turned towards the booth.
   h.at(u-.164,.659,v,-1.229,()=>{
     h.cylinder(0,.006,0,.121,.056,chrome,steel,14);
     h.cylinder(0,.043,0,.069,.061,gunmetal,steel,12);
     h.cushion(0,.169,0,.403,.247,.251,.107,.047,ivory,glaze,6,'z');
     h.cushion(0,.183,.104,.387,.213,.079,.097,.024,teal,lacquer,5,'z');
     h.cushion(0,.186,.138,.345,.183,.044,.086,.017,ink,glaze,6,'z');
     for(let s of S){
       h.at(.178*s,.279,-.023,0,()=>{
         h.cushion(0,0,0,.081,.181,.085,.039,.018,flame,lacquer,4,'z');
         h.cushion(0,.009,.041,.041,.108,.017,.019,.006,brass,steel,4,'z');
       },1,0,-.31*s);
       h.flash(8,.856+table,()=>h.cushion(.069*s,.197,.164,.026,.058,.017,.012,.002,mint,emit+1.81,3,'z'));
       h.cylinder(.195*s,.156,.005,.068,.045,chrome,steel,13,'x');
       h.cylinder(.216*s,.156,.005,.042,.021,coral,emit+.878,11,'x');
     }
     h.tube([[-.025,.152,.166],[0,.137,.166],[.025,.152,.166]],.005,ivory,emit+1.72,5);
   });
 });
 a.batch(h,'Sunny · service hatch',22);
 const shutter=new Craft();
 shutter.cushion(.699,.304,v,.032,.552,.594,.042,.008,lagoon,lacquer,4,'x');
 for(let j=0;j<9;j++)shutter.box(.677,.059+j*.061,v,.014,.012,.559,chrome);
 shutter.box(.674,.043,v,.044,.028,.586,gunmetal);
 shutter.box(.65,.044,v,.017,.011,.416,ivory,emit+1.231);
 shutter.label(.666,.292,v,.289,.289,signs.dog,1.131,-pi*.5);
 const door=moving(shutter,'sliding hatch');
 // An extending edge clamp slides towards the right-hand rim of the
 // tray. It closes above the table, keeping both the plate and glass level.
 const bracket=new Craft();
 bracket.box(.5,0,0,1,.031,.091,gunmetal);
 bracket.box(.5,.016,0,.981,.007,.053,chrome);
 bracket.box(.5,.019,0,.866,.004,.013,mint,emit+1.195);
 const clamp=moving(bracket,'sliding arm');
 return (t,age,slot,pose,distance)=>{
   root.visible=distance<22;
   if(!root.visible)return;
   const open=slot<0||age<0?0:age<.571?
     ease(age/.058)*(1-ease((age-.514)/.057)):
     ease((age-.571)/.105)*(1-ease((age-1.537)/.103));
   door.scale.y=1-.988*open;
   door.position.y=.018*open;
   door.visible=open<.999;
   clamp.visible=slot>=0&&pose.x<.339&&age>.029&&age<1.535;
   if(clamp.visible){
     const reach=ease((age-.029)/.036)*(1-ease((age-1.46)/.075));
     const r=.686+(.338+pose.x-.686)*reach;
     clamp.position.set(r,.018+pose.z,.131+pose.y);
     clamp.scale.x=Math.max(.001,.686-r);
   }
 };
}

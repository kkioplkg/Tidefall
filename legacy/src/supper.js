import {pi} from './supper-craft.js';
import {lighting} from './supper-light.js';
import {printed} from './supper-print.js';
import {diningShell} from './supper-shell.js';
import {booths,surface} from './supper-booths.js';
import {supperTray} from './supper-food.js';
import {kitchen} from './supper-kitchen.js';
import {terminal} from './supper-terminal.js';
import {strata} from './supper-strata.js';
import {salon} from './supper-salon.js';

// Front elevation x=9 (facing the pad), side return z=114.6. In the room
// x increases towards the landing ring and z increases towards the avenue.
const seat={x:10.652,y:1.262,z:112.692,a:2.16,b:-.27,fov:66,upright:false};
const corner={x:11.952,z:111.987},entry={x:9,z:104.63};
const menu=['熔芯芝士堡 · 西柚汽水','莓果松饼 · 冰拿铁'];
const people=[
 {name:'Niko',x:15.98,y:.04,z:106.39,yaw:-pi*.5,style:0},
 {name:'Miri',x:13.86,y:.04,z:108.14,yaw:-.627,style:2},
 {name:'Hugo',x:10.47,y:.04,z:108.47,yaw:0,style:5,chair:.472},
 {name:'Fran',x:10.47,y:.04,z:109.95,yaw:pi,style:6,chair:.472}
];

export function supper(scene,block,light){
 const env=lighting(printed());
 const a=env.workshop(scene,'SUNDOG',9,95.3,-pi*.5);
 const solid=(left,right,front,back)=>block(9+front,9+back,95.3+left,95.3+right);
 diningShell(a,solid,light);
 booths(a,solid,seat);
 kitchen(a,solid);
 salon(a,solid);
 const tray=supperTray(a,seat,surface);
 const concourse=terminal(env,scene,light);
 const gallery=strata(env,scene,light);
 let choice=-1,previous=-1,began=-Infinity;
 const near=p=>p.x>10.71&&p.x<13.445&&p.z>110.83&&p.z<114.073&&p.y<2.58&&p.y>.69&&
   Math.hypot(p.x-corner.x,p.z-corner.z)<1.612;
 function serve(t){
   previous=choice;choice=(choice+1)%menu.length;began=t;
   return menu[choice];
 }
 function reset(){previous=choice=-1;began=-Infinity}
 scene.userData.supper={near,serve,reset,seat,corner,entry,people,menu};
 return function service(t,camera){
   if(a.tick(t,camera)){
     const clip=scene.userData.montage;
     if(scene.userData.film)tray(t,camera,clip?.meal??-1,t-(clip?.served??-1),-1);
     else tray(t,camera,choice,began,previous);
   }
   concourse(t,camera);
   gallery(t,camera);
 };
}

// Fast controller and rig tests in metre space, with no UI or renderer.
import assert from 'node:assert/strict';
import * as T from 'three';
import {rowing} from './rowing.js';
import {shore,openLake} from './slipway.js';
import {calendar} from './weather.js';
import {floatBoats} from './lake-boats.js';

function openWater(){
 const [x,z]=shore(10.5,20.2),p={x,z,place:'slip',a:0,b:0};
 const g={kept:{},clock:{t:2174},calendar:calendar(331)};
 const boat=rowing(g,p,()=>{},q=>Object.assign(p,q));
 const use=()=>boat.prompt()[1]();
 let seq=31,count=0,returning=0;
 const dice=()=>{seq=seq*48271%2147483647;return seq/2147483647};
 for(let j=0;j<100;j++){
    use();
    for(let k=0;k<175;k++)boat.update(1/60,0,0,false);
    let u=0,v=1;
    for(let k=0;k<4300;k++){
       if(k%227===0){u=dice()<.68?0:2*dice()-1;v=dice()<.13?-.72:1}
       boat.update(1/42,u,v,true);
       assert(openLake(p.x,p.z),'manual track outside water');count++
    }
    use();
    for(let k=0;boat.active()&&k<18200;k++){
       boat.update(1/42,0,0,false);
       if(boat.boat?.phase==='back'){assert(openLake(p.x,p.z),'return took a shortcut');returning++}
    }
    assert(!boat.active()&&p.place==='slip'&&x===p.x&&z===p.z,'did not moor')
 }
 // Moving to the next day at the same clock time still ends the loan.
 use();boat.update(.02,0,0,false);g.clock.t+=1440;
 boat.update(.02,0,0,false);assert(boat.boat?.safe||!boat.active());
 if(boat.active())use();
 console.log('100 return trips',count,'manual steps',returning,'return steps')
}

function grip(){
 const g={scene:new T.Scene(),camera:new T.PerspectiveCamera(),ticks:[],
    water:{surface:{material:{uniforms:{skiffRings:{value:Array.from({length:12},()=>new T.Vector4())},skiffJet:{value:new T.Vector4()}}}}}};
 g.group=name=>{const o=new T.Group();o.name=name;g.scene.add(o);return o};
 g.add=(draw,{parent=g.scene})=>{const o=new T.Mesh(draw.geometry());parent.add(o);return o};
 g.skiff={x:1,z:2,a:1,cycle:0,speed:3,age:1,rings:[],bow:false,pull:1,spread:1,rate:0};
 floatBoats(g);
 const boat=g.scene.getObjectByName('Mirror Lake · MINNOW');
 let worst=0;
 for(let i=0;i<128;i++){
    let t=i*2*Math.PI/128;g.skiff.cycle=t;g.skiff.a=1+t;
    for(const tick of g.ticks)tick({light:.86,lamps:0,breeze:.646,dark:0},t);
    for(let k=0;k<2;k++){
       const oar=boat.children[k+1];
       const index=boat.getObjectByName(k?'Rowan_L_Index':'Rowan_R_Index');
       const error=index.getWorldPosition(new T.Vector3()).distanceTo(oar.localToWorld(new T.Vector3(-.599,0,0)));
       worst=Math.max(worst,error)
    }
 }
 console.log('Largest index to grip distance (mm)',Math.round(worst*1000));
 assert(worst<.036)
}
openWater();
grip();

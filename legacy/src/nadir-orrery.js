import * as T from 'three';
import {lamp,light,metal,glass,S,tau,PI} from './nursery-base.js';
import {Air,center,night,blue,slate,steel,alum,lake,patina,tan,cider,peach,gold,brass,bone,pearl,azure,ice,globe,atmospheric,dots} from './nadir-room.js';
export function armillary({add,root}){
 const [x,y,z]=center;
 const base=new Air(),dial=new Air(),h=new Air();
 // Visitors can walk up to the brass compass. The only fixed connection
 // to the suspended planet is its tapered polar bearing.
 base.cylinder(x,.106,z,2.104,.212,night,metal,72);
 base.cylinder(x,.224,z,1.906,.074,brass,metal,72);
 base.turn(x,0,z,[[1.84,.241],[1.826,.602],[1.549,.822],[.69,.841],[.59,.56],[.01,.56]],blue,metal,72,'y');
 for(const [r,Y,w,t,k]of [[1.82,.55,.041,lamp(cider,1.47),light],[1.546,.812,.054,brass,metal],
    [.735,.843,.036,lamp(ice,1.86),light],[.63,.831,.048,steel,metal],[.49,.581,.031,lamp(azure,2.18),light]]){
     base.ring(x,Y,z,r,w,t,k,72,6,'y');
 }
 base.cylinder(0,.605,z,.437,.051,lamp(ice,1.22),light,48);
 for(let i=0;i<72;i++){
    const a=i*tau/72,len=i%9===0?.568:i%3===0?.347:.181;
    const p=(r,H)=>[Math.cos(a)*r,H,z+r*Math.sin(a)];
    dial.beam(p(1.465-len,.837),p(1.465,.837),i%9===0?.041:.015,i%9===0?.042:.023,i%3===0?gold:steel);
    if(i%9===0)dial.sphere(...p(1.685,.738),.059,lamp(ice,1.342),light,9);
 }
 for(const s of S){
   // Outer frame, lifting rods and suspended index arms.
   h.rail([3.74*s,10.12,z],[3.74*s,14.34,z],.047,brass,metal,8);
   h.rail([3.03*s,11.344,z],[3.03*s,14.34,z],.027,steel,metal,6);
   h.cylinder(3.74*s,13.38,z,.146,.345,brass,metal,10);
   h.disk(3.748*s,10.128,z,.161,.35,steel,metal,12);
 }
 for(const [r,w,d,C,k]of [[4.,.078,.255,brass,metal],[3.932,.04,.27,slate,metal],
  [3.909,.027,.278,lamp(cider,1.956),light],[4.163,.019,.055,lamp(cider,1.22),light]]){
   h.band(x,y,z,r,r+w,d,C,k,112);
 }
 for(let i=0;i<120;i++){
   const a=tau*i/120,u=i%10===0,v=i%5===0;
   h.radial(0,y,z+.105,a,u?3.493:v?3.654:3.824,4.057,u?.059:v?.036:.016,.072,v?lamp(pearl,1.55):brass,v?light:metal,.053);
   if(u)h.disk(4.068*Math.cos(a),y+4.068*Math.sin(a),z+.16,.072,.127,steel,metal,12);
 }
 const axis=new T.Group();root.add(axis);
 axis.position.set(...center);axis.rotation.z=.324;
 const poles=new Air();
 poles.rail([0,-4.,0],[0,4.,0],.069,brass,metal,12);
 for(const s of S){
   poles.cylinder(0,3.647*s,0,.138,.522,slate,metal,12);
   poles.turn(0,0,0,[[.12,2.31*s],[.157,2.4*s],[.23,2.49*s],[.063,2.94*s]],gold,metal,22,'y');
   poles.sphere(0,s*3.891,0,.196,brass,metal,16);
   poles.sphere(0,s*2.503,0,.091,lamp(ice,1.204),light,14);
 }
 poles.ring(0,0,0,2.626,.036,brass,metal,106,6,'x');
 poles.ring(0,0,0,2.731,.019,lamp(ice,1.07),light,106,5,'x');
 const ball=new Air(),sky=new Air(),rings=new Air(),moon=new Air(),comet=new Air();
 ball.sphere(0,0,0,2.391,ice,globe,96);
 sky.sphere(0,0,0,2.434,[.72,.69,.64],atmospheric,72);
 for(const [r,col,k]of [[2.547,brass,metal],[2.623,lamp(pearl,1.76),light],[3.198,brass,metal],[3.242,lamp(ice,1.39),light]]){
   rings.ring(0,0,0,r,k===light?.017:.037,col,k,100,6,'y');
 }
 for(let i=0;i<48;i++){
    const a=i*tau/48;
    rings.move=[i,0,0];
    rings.sphere(Math.cos(a)*3.419,0,Math.sin(a)*3.419,i%4?.037:.068,lamp(cider,2.6),dots,7);
 }
 const orbit=new T.Group();axis.add(orbit);orbit.rotation.x=.342;
 moon.sphere(3.173,0,0,.333,gold,metal,24);
 moon.ring(3.173,0,0,.341,.021,lamp(pearl,2.28),light,28,5,'y');
 moon.sphere(-3.173,0,0,.172,lamp(peach,1.89),light,16);
 const arc=new T.Group();axis.add(arc);arc.rotation.x=-.764;arc.rotation.z=.521;
 comet.ring(0,0,0,3.55,.017,lamp(cider,1.23),light,128,5,'y');
 comet.sphere(0,0,3.554,.176,lamp(ice,1.89),light,17);
 for(let i=0;i<11;i++){
    const a=(i+1)*.045;
    comet.sphere(Math.sin(a)*3.55,0,Math.cos(a)*3.55,.064-.0042*i,lamp(pearl,1.68),light,8);
 }
 add(h,'suspended brass meridian',236);
 add(base,'compass table',145);add(dial,'engraved indices',56);
 add(poles,'polar bearing',156,0,0,axis);
 const spin=add(ball,'tidal atlas',235,0,1,axis);
 add(sky,'edge of atmosphere',190,5,1,axis);
 add(rings,'tidal gauges',178,0,.1,orbit);
 const sprite=add(moon,'twin moons',178,0,.1,orbit);
 const fast=add(comet,'courier',147,0,.1,arc);
 return t=>{spin.rotation.y=.119*t-.42;sprite.rotation.y=t*.267+.3;fast.rotation.y=-.671*t-.38}
}

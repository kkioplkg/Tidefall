import * as T from 'three';
import {sunlight} from './solar.js';
import {atmosphere,grainTex} from './sky.js';
import {pipeline} from './post.js';
import {makeSurfaces} from './surface.js';
import {postbox} from './postbox.js';
import {courier} from './courier.js';
import {flight} from './flight.js';
import {residents} from './residents.js';
import {pads,onPier,nearestPad,docks} from './docks.js';
import {inNorth,meridian,terraceY} from './meridian.js';
import {carFloor,lip} from './crosstown.js';
import {auric} from './auric.js';
import {neighbourCat} from './neighbour-cat.js';
import {stoops} from './stoops.js';
import {reedbed} from './port-reedbed.js';
import {riverLife} from './river-life.js';
import {basin} from './basin.js';
import {halt} from './halt.js';
import {skyport} from './skyport.js';
import {quay} from './quay.js';
import {transit} from './transit.js';
import {northern} from './northern.js';
import {northLand} from './north-plan.js';
import {buildSkyline} from './skyline.js';
import {buildStreets} from './streets.js';
import {departures} from './nadir.js';
import {buildCrown} from './crown.js';
import {esplanade} from './esplanade.js';
import {sprint} from './sprint.js';
import {afterglow} from './afterglow.js';
import {promenade} from './promenade.js';
import {paper} from './paper.js';
import {keyboard} from './music-room.js';
import {buildBanks} from './banks.js';
import {aurora} from './aurora.js';
import {landingWalk} from './landing-walk.js';
import {innPeople} from './inn-people.js';
export const stations=[
 {x:0,z:2.6,y:1.8,a:0,b:.165,upright:true,title:'旧港望台',en:'THE EMBANKMENT',note:'铁花尖上，金塔的航标刚刚亮起。'},
 {x:-89.15,z:-34,y:1.8,a:.16,b:.15,title:'潮汐仪',en:'THE ORRERY',note:'穿过双环，可以望见对岸的主塔。'},
 {x:96,z:-34,y:7.8,a:.393,b:.142,title:'星弧长廊',en:'LUNAR TERRACE',note:'站在廊灯尽头，等行星从云里露面。'},
 {x:0,z:7,y:1.8,a:Math.PI,b:.276,title:'余晖街',en:'AFTERGLOW',note:'穿过灯牌，左边的 LOWTIDE 可以试听唱片。'},
 {x:95,z:34,y:1.8,a:Math.PI,b:.29,title:'潮汐站',en:'TIDAL TRANSIT',note:'沿路直走到高架桥，左边的玻璃电梯通往站台。'},
 {x:-95,z:45,y:1.8,a:0,b:.118,title:'电台街',en:'RADIO STREET',note:'远航电台的招牌给归港的人指路。'},
 {x:-47.5,z:8.35,y:40.8,a:0,b:.09,level:'roof',title:'空中花园',en:'AERIE 39',note:'穿过花园看金塔，身后的电梯通往河岸。'},
 {x:91.15,z:59.72,y:14.1,a:Math.PI,b:.045,level:'platform',title:'环线站台',en:'TIDAL  /  03',note:'E 候车或上车　·　03 号车厢'},
 {x:0,z:98,y:1.8,a:Math.PI,b:.485,fov:69,upright:true,title:'南环空港',en:'NADIR',note:'南区飞行甲板　·　站在光圈内呼叫浮空车。'},
 {x:-151,z:-400,y:6.4,a:0,b:.56,fov:76,upright:true,title:'Downtown',en:'DOWNTOWN',note:'北岸金塔　·　向东到 HALO 乘玻璃电梯，或继续走向飞行甲板。'}
];
import {nightVote} from './night-vote.js';
export function world(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false,antialias:false});
 if(!renderer.extensions.has('EXT_color_buffer_float'))throw Error('需要支持 WebGL 2 浮点渲染的显卡和浏览器');
 renderer.info.autoReset=false;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(57,1,.062,2700),clock={value:0};
 scene.userData.ballot=nightVote();
 camera.rotation.order='YXZ';scene.fog=new T.FogExp2(0x55445f,.001);
 const hemi=new T.HemisphereLight(0xc5d6ff,0xb68f9d,1.1);scene.add(hemi);
 const sun=new T.DirectionalLight(0xffe4cc,1);sun.position.set(-6,9,-5);scene.add(sun);
 const solar=scene.userData.solar=sunlight(scene,hemi,sun);
 const noise=grainTex(),post=pipeline(renderer,solar);atmosphere(scene,noise,clock);basin(scene,noise);
 const walls=[],block=(x,X,z,Z)=>walls.push([x-.35,X+.35,z-.35,Z+.35]);
 const river=riverLife(scene,noise),ferry=scene.userData.ferry;
 const ticks=[reedbed(scene),quay(scene,block,!!ferry),buildBanks(scene),buildStreets(scene,block),meridian(scene,block,noise),docks(scene,noise),halt(scene,block),buildCrown(scene),departures(scene,noise,block),skyport(scene,block),esplanade(scene,block,noise),afterglow(scene),sprint(scene,block),auric(scene,noise,block),buildSkyline(scene),northern(scene,noise)];
 const expansion=scene.userData.atlasCity;
 const inn=scene.userData.aurora=aurora(scene);
 const walk=scene.userData.landingWalk=landingWalk(scene);
 ticks.push(walk.tick,inn.tick,innPeople(scene));
 if(scene.userData.observatory?.groundBlock)block(...scene.userData.observatory.groundBlock);
 const music=keyboard(scene),cafe=promenade(scene,block,noise),press=paper(scene);
 ticks.push(cafe,press.tick,river,neighbourCat(scene,block),stoops(scene));
 const traffic=transit(scene);ticks.push(traffic,music.tick);
 const maps=makeSurfaces(scene,noise,clock,walls);
 let interactive=false;
 function resize(w,h,samples=0){
  w=Math.max(32,w|0);h=Math.max(32,h|0);
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);maps.resize(w,h);post.setSize(w,h,samples);
 }
 const stairs=scene.userData.observatory?.stairs;
 const ground=(x,z)=>{
   if(z<1.1&&z> -295&&x>11){
     const path=inn.floor(x,z)??walk.floor(x,z);
     if(path!=null)return path
   }
   if(z< -443&&z> -460){
     const path=stairs?.surface(x,z);
     if(path!=null)return path
   }
   if(z< -495){const height=carFloor(x,z);if(height!=null)return height;}
   const landing=ferry?.floor(x,z);
   if(landing!=null)return landing;
   let base=northLand(x,z)?expansion.ground(x,z):inNorth(x,z)?terraceY:z<0&&x>84&&x<108?Math.min(6,-z/3):0;
   const pad=nearestPad(x,z);
   return base+(pad.d<5.32?(pad.d<4.15?.133:.078):0)
 };
 const shuttle=flight(scene),letter=courier(scene,shuttle),box=postbox(scene);
 letter.spot=box.spot;ticks.push(shuttle.render,letter.tick,box);
 // This index only narrows the list. Keep the wall bounds identical to
 // those in the movement and sight-line tests, including at cell edges.
 const tile=(i,j)=>i+128*j,buckets=new Map();
 for(const w of walls){
    for(let i=Math.floor(w[0]/8);i<=Math.floor(w[1]/8);i++)
     for(let j=Math.floor(w[2]/8);j<=Math.floor(w[3]/8);j++){
       const k=tile(i,j);if(!buckets.has(k))buckets.set(k,[]);
       buckets.get(k).push(w)
     }
 }
 function outside(x,z){
    const test=buckets.get(tile(Math.floor(x/8),Math.floor(z/8)));
    return !test||!test.some(w=>x>w[0]&&x<w[1]&&z>w[2]&&z<w[3])
 }
 const allowed=(x,z,staticOnly=false)=>{
  if(z< -443&&z> -460&&stairs?.contains(x,z))return true;
  if(ferry?.pier(x,z))return true;
  if(z<1.1&&z> -295&&x>11&&(inn.allowed(x,z)||walk.allowed(x,z)))return true;
  if(!staticOnly&&interactive&&(traffic.blocked?.(x,z)||shuttle.parked({x,z})))return false;
  for(let i=0;i<pads.length;i++){
   const p=pads[i];if(Math.abs(x-p.x-(i===2?4.37:-4.37))<.715&&Math.abs(z-p.z-1.87)<.59)return false
  }
  if(z<-38&&onPier(x,z))return true;
  if(northLand(x,z))return outside(x,z)&&expansion.allowed(x,z);
  // The south island walk overlaps the old viaduct slab. Past the lip
  // only the promenade (including its south gate) has a walking surface.
  // Do not fall through to the old slab after crossing its brass rail.
  if(inNorth(x,z))return z>=lip&&outside(x,z)&&scene.userData.auric.clear(x,z);
  if(x< -149.5||x>149.5||z>127.8)return false;
  if(z<.68&&!((z>=-59.4&&x>=-93.48&&x<=-86.52)||(z>=-38.5&&x>=91.63&&x<=100.37)))return false;
  return outside(x,z);
 };
 const people=residents(scene,ground,walls,allowed);ticks.push(people.tick);
 function draw(p,t=0,flash=0,playing=false,stream=false){
  interactive=playing;
  t=p.sim??t;
  scene.userData.film=!!p.film;
  solar.apply(p.light??(p.film?3:undefined));
  scene.userData.orbit.apply(p.skyTime??(p.film?0:undefined));
  scene.userData.figure=playing&&p.figure||null;
  scene.userData.listener=playing&&p.listener||null;
  scene.userData.montage=p.montage||null;
  scene.userData.optical=!!p.scope;
  scene.userData.cinematicShip=p.vessel||null;
  renderer.info.reset();
  const vf=p.fov||57;
  camera.userData.rack=p.rack||null;
  // Zooming through the quay telescope resolves millimetre details at
  // 285 m. Keep the near wall of the frustum beyond the ironwork only
  // when looking over the river, never while looking back at the pier.
  const across=vf<21&&p.y>1&&p.y<4&&p.z>-.01&&p.z<7&&Math.cos(p.a)>.64&&p.b>-.145;
  camera.userData.lodScale=(p.scope||p.still||across)?Math.min(1,Math.tan(vf*Math.PI/360)/.543):1;
  const edit=(p.upright&&!p.shift) ? .76*p.b*Math.exp(-Math.pow(p.b/.97,6)):0;
  const shift=p.shift||Math.tan(edit)/Math.tan(vf*Math.PI/360);
  camera.position.set(p.x,p.y,p.z);camera.rotation.set(p.b-edit,p.a,p.roll||0,'YXZ');
  // The instruments sit outside the glazing. Move the near plane out
  // in this view only, so distant window frames retain depth precision.
  const clip=p.civic?.009:p.noctua?p.clip:p.scope||across?1.85:.062;
  if(camera.fov!==vf||camera.projectionMatrix.elements[9]!==shift||camera.near!==clip){
    camera.near=clip;camera.fov=vf;camera.updateProjectionMatrix();camera.projectionMatrix.elements[9]=shift;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  }
  clock.value=t;
  for(const tick of ticks)tick?.(t,camera,playing);
  maps.reflect(renderer,camera,stream&&!p.still&&!p.scope&&!p.film);maps.main(post,camera,flash);
  return {calls:renderer.info.render.calls,tri:renderer.info.render.triangles};
 }
 return {draw,ground,shuttle,letter,people,music,cafe,press,allowed,resize,meter:post.meter,grade:post.grade,renderer,scene,camera,walls,traffic};
}

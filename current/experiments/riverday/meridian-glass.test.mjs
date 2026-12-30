// Run with Node, without a browser. Test actual scene triangles along both
// facades. A jamb covered by the next wing can look like a dark window.
import assert from 'node:assert/strict';
import * as T from 'three';
globalThis.__TIDEFALL_REACH__=true;
globalThis.__TIDEFALL_WIND__=true;
const [{towers},{skyCourts,homeHours},{pool},{air},{meridian:M},grid,{business}]=await Promise.all([
 import('./spires.js'),import('./sky-courts.js'),import('./pool.js'),import('./light.js'),
 import('./layout.js'),import('./meridian-grid.js'),import('./streetkit.js')
]);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,1.6,.087,4e4);
const engine={getSize:v=>v.set(960,600),getPixelRatio:()=>1,capabilities:{}};
const g=pool({scene,camera,key:new T.DirectionalLight(),skyLamp:new T.HemisphereLight(),
 engine,io:air().io,sky:{saved:new T.Matrix4(),surface:{texture:null}}});
g.elm={terrace:()=>{}};
const solids=towers(g);
skyCourts(g);
scene.updateMatrixWorld(true);
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<.001,`${actual} != ${expected}`);
const rooms=g.meridianRooms;
assert.equal(rooms.length,30);
assert.equal(rooms.filter(r=>r.side===4).length,24);
assert.equal(rooms.filter(r=>r.side===0).length,6);
const orders=new Set(rooms.map(r=>r.id));
for(let i=0;i<30;i++)assert.ok(orders.has(i),'missing home '+i);

const byName=key=>g.list.find(o=>o.name==='Meridian · '+key);
const outer=byName('full height lights'),{position,style,uv}=outer.geometry.attributes;
assert.ok(outer.material.transparent);
assert.equal(position.count,4*rooms.length);
const paneIDs=new Set();
for(let i=0;i<position.count;i+=4){
 const id=uv.getX(i),{F,Y,width,level}=rooms.find(r=>r.id===id);
 assert.ok(!paneIDs.has(id));
 paneIDs.add(id);
 near(Y,grid.datum+level*grid.storey);
 for(let j=0;j<4;j++){
    const L=j<2,h=j===1||j===2;
    const p=F.p((L?.5:-.5)*width,Y+(h?grid.storey:0),.017);
    const v=i+j;
    near(position.getX(v),p[0]);near(position.getY(v),p[1]);near(position.getZ(v),p[2]);
    near(uv.getX(v),id+(L?0:1));near(uv.getY(v),h?1:0);
    assert.equal(style.getX(v),77);
    assert.equal(style.getY(v),business(homeHours(id)))
 }
}

const tower=g.list.filter(o=>!o.material.transparent&&o.name.startsWith('Meridian'));
const ray=new T.Raycaster(),point=new T.Vector3();
let clear=0;
for(let {id,F,Y,width} of rooms){
 const direction=new T.Vector3(-F.w,0,-F.u);
 for(let u of [-.43,-.245,-.104,.113,.238,.43]){
    ray.set(point.set(...F.p(u*width,Y+2.137,13)),direction);
    const glass=ray.intersectObject(outer,false)[0];
    assert.ok(glass,'unsealed '+id);
    near(glass.distance,13-.017);
    const inside=ray.intersectObjects(tower,false)[0];
    assert.ok(inside&&inside.distance>13.11&&inside.distance<17.4,
      'obstruction or missing room '+id+' at '+u+' / '+inside?.object.name);
    clear++
 }
}
const {gardenFloor,gardenX,gardenZ,benchX,benchZ,civicBays}=grid;
const low=byName('street panes').geometry;
assert.equal(low.attributes.position.count,civicBays.reduce((sum,[,a,b])=>sum+b-a,0)*4);
assert.equal(g.garden112.length,6);
for(let side of [-1,1]){
 const seat=g.garden112.find(a=>a.w===2.52&&Math.sign(a.x-gardenX)===side);
 near(seat.x,gardenX+side*benchX);near(seat.z,gardenZ+benchZ);
 for(let dx of [0,-.37,.37]){
    ray.set(point.set(seat.x+dx,gardenFloor+1.254,seat.z),new T.Vector3(0,0,1));
    near(ray.intersectObject(byName('garden glass'),false)[0].distance,8.0205-benchZ);
    const first=ray.intersectObjects(tower,false)[0];
    assert.ok(!first||first.distance>8.13-benchZ,'blocked garden seat')
 }
}
const terraces=solids.filter(s=>s.id.startsWith('Formia · balcony '));
assert.equal(terraces.length,28);
assert.equal(new Set(terraces.map(a=>a.id)).size,terraces.length);
for(const s of terraces)assert.ok(s.low>20&&s.height<110&&s.P.length>=4);
const street=g.streetLights;
assert.ok(street.length>=12&&street.every(row=>row.every(Number.isFinite)),'street bulbs');
const light=byName('the brass soundings').geometry.attributes;
const rim=[];
for(let i=0;i<light.position.count;i++){
 const y=light.position.getY(i);
 if(light.style.getX(i)===2&&Math.abs(y-(M.lounge-1.804))<1.55)rim.push(y)
}
assert.ok(rim.length>0);
near(Math.max(...rim)-Math.min(...rim),.156);
console.log({clear,civicWindows:low.attributes.position.count/4,balconies:terraces.length,band:Math.max(...rim)-Math.min(...rim)});

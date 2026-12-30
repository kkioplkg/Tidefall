// Manual walking bookmarks only. File selection, download and confirmation
// belong to the guide. No storage, URL state, wall clock or game-loop hook.
import {eye} from './layout.js';
import {neighbourhood,street} from './walk.js';

export const bookmarkLimit=16*1024;
const world='Tidefall/Linn/Reach-14b',version=1,lastMinute=1e11;
const corrupt='这份散步书签不完整或已经改变，无法打开。';
const blocked='这里不能安全落脚。请在空地上使用散步书签。';
const upright=new Set(['walk','sit','postcard']);
const levels=new Set(['street','glass','summit','garden112']);
const visits=new Set(['origin','park','farm','seam','lantern','ship']);
const flags=new Set([
 'flower','postcard','concert','borrowed','shelved','returned','ledger','rowed',
 'sawTide','seenChart','viaMorrow','orris','thirdBird','lastSailing',
 'heardQuay','metRowan','keptQuay','clockShop','slowWatch','threeRoofs',
 'anchor','nights','guestbook','postroom','years','opal','vale','tidepaper',
 'assembly','airmail','westLight','schoolBed','farmWaybill','farmSketch',
 'farmPear','farmToken','farmDrawing','pearPost'
]);
const counts=new Set(['ship','brio','chess','kite','citrus','six']);
const pages=new Set(['news27','echo','bookPage']);
const integer=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
const minute=x=>Number.isFinite(x)&&x>=0&&x<lastMinute;
const record=x=>x!==null&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype;
const has=(o,key)=>Object.hasOwn(o,key);

function check(ok,line=corrupt){
 if(!ok)throw Error(line)
}

function fields(o,keys){
 check(record(o)&&Object.keys(o).length===keys.length&&keys.every(k=>has(o,k)))
}

function stationary(r){
 check(upright.has(r.mode),r.mode==='air'?'请先结束飞行，落地后再使用书签。':
    r.mode==='water'||r.mode==='rowing'?'请先靠岸或还艇，再使用书签。':'请等电梯到站，走出来再使用书签。')
}

// Detect damaged files and accidental edits. This is not authentication.
// All values, including data from a file with a valid check, are validated.
function checksum(data){
 const text=JSON.stringify(data);
 let h=2166136261;
 for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);
 return (h>>>0).toString(16).padStart(8,'0')
}

function story(k,sketch,t){
 check(record(k)&&has(k,'flower')&&has(k,'postcard')&&k.concert===false);
 for(const [key,v] of Object.entries(k)){
    if(flags.has(key))check(typeof v==='boolean');
    else if(counts.has(key))check(integer(v,1,Number.MAX_SAFE_INTEGER));
    else if(pages.has(key))check(integer(v,1,3));
    else if(key==='seeds')check(integer(v,1,7));
    else if(key==='northJar')check(integer(v,0,3));
    else if(key==='lemonWatered')check(minute(v));
    else if(key==='roomLights')check(Array.isArray(v)&&v.length===8&&v.every(n=>integer(n,-2,2)));
    else if(key==='bearings'){
       check(record(v)&&Object.keys(v).every(id=>visits.has(id)&&v[id]===true))
    }else check(false)
 }
 // Returned is a past event. A second loan can be both returned and borrowed.
 check(!k.shelved||k.borrowed);
 check(!k.viaMorrow||k.flower);
 check(!k.keptQuay||k.heardQuay&&k.metRowan);
 check(!k.farmDrawing||k.farmPear);
 check(!k.pearPost||sketch==='posted');
 // An earlier clock preset can move the date backwards, even after the
 // drawing is posted. Waiting and already posted are different states.
 check(k.farmDrawing?sketch==='posted'||
    (Number.isFinite(sketch)&&sketch<lastMinute+15&&sketch>t):sketch===null)
}

function decode(input){
 check(typeof input==='string');
 check(input.length<=bookmarkLimit&&new TextEncoder().encode(input).length<=bookmarkLimit,
    '书签文件过大。请选取从潮落城导出的散步书签。');
 const text=input.trim();
 let file;
 try{file=JSON.parse(text)}catch{throw Error(corrupt)}
 fields(file,['world','version','seed','t','pose','home','kept','sketch','check']);
 check(file.world===world&&file.version===version,'这份书签来自别的世界或版本。');
 const {check:tag,...data}=file;
 // The small single-line format gives each key one spelling and forbids
 // duplicate properties, including nested ones. Allow an outer newline.
 try{check(JSON.stringify(file)===text&&checksum(data)===tag)}catch{throw Error(corrupt)}
 return data
}

function replace(target,source){
 // Preserve identity while restoring insertion order for a stable export.
 for(const key of Object.keys(target))delete target[key];
 Object.assign(target,source)
}

function memories(g,k){
 const current=g.kept,lamps=current.roomLights,bays=current.bearings;
 g.flat.lights.clear();
 if(lamps&&k.roomLights){
    lamps.splice(0,lamps.length,...k.roomLights);
    k.roomLights=lamps
 }
 if(bays&&k.bearings){replace(bays,k.bearings);k.bearings=bays}
 replace(current,k);
 // Reading the recipe (0) is different from never having opened it.
 g.seam.pantry=k.northJar??0
}

export function keepsake(g){
 const r=g.resident,sketch=g.brio.sketch;
 let ground,prior;
 function surface(skipEdges){
    return street({...g,podiumEdges:skipEdges?[]:g.podiumEdges,
       props:g.props.map(o=>'away' in o?{...o,away:false}:o)})
 }
 // Old street bookmarks can sit just inside a newer sill, post or bench.
 // Try the wall normal first, then slide along a chamfer or a pavement edge.
 // Neither the old walkable surface nor any unrelated barrier may be crossed.
 function clearEdge(x,z,h){
    for(const e of g.podiumEdges||[]){
       const dx=x-e.x,dz=z-e.z,s=Math.sin(e.a),c=Math.cos(e.a);
       if(Math.abs(dx*c-dz*s)>e.w/2+.264||Math.abs(dx*s+dz*c)>e.d/2+.264)continue;
       prior??=surface(true);
       if(prior.probe(x,z,'street',h)!==h)return;
       const kind=prior.kind;
       for(const turn of [0,1,-1,2,-2,3,-3,4,-4]){
          const a=e.a+turn*Math.PI/8,stepX=.04*Math.sin(a),stepZ=.04*Math.cos(a);
          for(let i=1;i<=40;i++){
             const u=x+i*stepX,v=z+i*stepZ;
             if(prior.probe(u,v,'street',h)!==h||prior.kind!==kind)break;
             if(ground.probe(u,v,'street',h)===h&&ground.kind===kind)return [u,v]
          }
       }
    }
 }
 function resolve(q,reading){
    fields(q,['x','z','h','a','b','fov','shift','level']);
    let {x,z,h,a,b,fov,shift,level}=q;
    check(levels.has(level)&&[x,z,h,a,b,fov,shift].every(Number.isFinite));
    check(x>=-4720&&x<=610&&z>=-4940&&z<=341&&Math.abs(h)<1000,blocked);
    check(Math.abs(a)<=Math.PI&&Math.abs(b)<=1.52&&fov>=16&&fov<=94&&shift>=0&&shift<=1);
    // A private probe keeps preview and rejected files from mutating the
    // resident's probe. Include movable stands and parking spots even when
    // absent today. They may be present at the bookmarked hour.
    ground??=surface(false);
    let floor=ground.probe(x,z,level,h);
    if(reading&&floor===null&&level==='street'){
       const near=clearEdge(x,z,h);
       if(near){[x,z]=near;floor=ground.probe(x,z,level,h)}
    }
    check(Number.isFinite(floor)&&Math.abs(h-floor)<.0001,blocked);
    return {x,z,a,b,fov,shift,level,h:floor,y:floor+eye,place:ground.kind}
 }

 function validate(data,reading=false){
    const {seed,t,home,kept,pose}=data;
    check(Number.isSafeInteger(seed)&&seed===g.calendar.seed,'这份书签使用另一套天气，请在相同天气种子的散步中打开。');
    check(minute(t));
    fields(home,['unpacked','curtains','lamp']);
    check(typeof home.unpacked==='boolean'&&typeof home.curtains==='boolean'&&['auto','on','off'].includes(home.lamp));
    story(kept,data.sketch,t);
    const stand=resolve(pose,reading);
    const moved=stand.x!==pose.x||stand.z!==pose.z;
    const name=neighbourhood(stand)[0]+(moved?'（在原位旁落脚）':'');
    return {stand,summary:{name,t,seed}}
 }

 function write(){
    stationary(r);
    const {x,z,h,a,b,fov,shift,level}=r.save();
    const heading=Math.abs(a)>Math.PI?Math.atan2(Math.sin(a),Math.cos(a)):a;
    const pose={x,z,h,a:heading,b,fov,shift,level};
    const t=g.clock.t,note=sketch.snapshot();
    const data={world,version,seed:g.calendar.seed,t,pose,home:g.willow.state,kept:r.kept,
       sketch:typeof note==='number'&&t>=note?'posted':note};
    validate(data);
    return JSON.stringify({...data,check:checksum(data)})
 }

 function inspect(text){
    return validate(decode(text),true).summary
 }

 function read(text){
    stationary(r);
    const data=decode(text);
    const {stand,summary}=validate(data,true);
    // Everything above is read-only. load() runs the live collision test
    // before releasing a seat, telescope, letter or open book.
    check(r.load(stand),blocked);
    g.clock.jump(data.t);
    g.willow.setState(data.home);
    memories(g,data.kept);
    sketch.restore(data.sketch,data.t);
    g.bookshop.register.rest();
    g.northTea.rest();
    g.linnPour.rest();
    return summary
 }

 return {write,inspect,read}
}

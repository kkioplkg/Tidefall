import * as T from 'three';
import {air} from './light.js';
import {ease} from './weather.js';
import {makeSky} from './sky.js';
import {post} from './post.js';
import {lens} from './lens.js';
import {shadows} from './pool.js';
import {wideShadow} from './horizon.js';
import {world} from './world.js';
import {reachStudy} from './wind/edition.js';
import {surface} from './surface.js';
export function studio(canvas,anticipate=false){
 const engine=new T.WebGLRenderer({canvas,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance',antialias:false,reversedDepthBuffer:true});
 const camera=new T.PerspectiveCamera(56,1.6,.087,40000);
 engine.capabilities.logarithmicDepthBuffer=!engine.capabilities.reversedDepthBuffer;
 camera._reversedDepth=!!engine.capabilities.reversedDepthBuffer;
 const scene=new T.Scene();
 const {io,update}=air();
 io.floodLayer={value:null};io.northPath={value:null};
 if(reachStudy){
    const values=new Uint8Array(1024*1024);
    let r=1320797;
    for(let i=0;i<values.length;i++){
        r=(Math.imul(1664525,r)+1013904223)|0;
        values[i]=r>>>24
    }
    const lattice=new T.DataTexture(values,1024,1024,T.RedFormat);
    lattice.wrapS=lattice.wrapT=T.RepeatWrapping;
    lattice.minFilter=lattice.magFilter=T.LinearFilter;
    lattice.needsUpdate=true;io.grainMap={value:lattice}
 }
 const key=new T.DirectionalLight(),skyLamp=new T.HemisphereLight();
 engine.info.autoReset=false;
 scene.add(skyLamp,key,key.target);
 // Keep a single linked program for both camera layers. Only the direct
 // view samples its shadow map, the reflection keeps the soft sky light.
 if(reachStudy){skyLamp.layers.enable(2);key.layers.enable(2)}
 const sky=makeSky(io,scene),fx=post(io);
 const shadow=shadows(engine,key);
 const wide=wideShadow(engine,io);
 // Ask the driver to start linking while terrain and buildings are built.
 // No command is sent to any device beyond this tab's WebGL context.
 let queued=[];
 const early=anticipate&&reachStudy&&typeof engine.compileAsync==='function';
 if(early){
    engine.setRenderTarget(fx.full);
    queued.push(sky.prepare(engine));
    const sampleGeo=new T.BufferGeometry();
    const holder=new T.Group();
    for(let sample of [surface(io),surface(io,false,true),surface(io,true)])
       holder.add(new T.Mesh(sampleGeo,sample));
    queued.push(engine.compileAsync(holder,camera,scene).then(()=>holder));
    engine.setRenderTarget(null)
 }
 const game=world({engine,scene,io,camera,key,skyLamp,sky});
 if(reachStudy){
    const thin=surface(io,false,false,true);
    scene.traverse(o=>{if(o.isInstancedMesh&&o.material===game.wall)o.material=thin});
    game.thin=thin
 }
 wide.bind(game);
 let w=2,h=2,quality=1;
 function resize(W,H,q=1){
    w=Math.round(W);h=Math.round(H);quality=q;
    engine.setSize(w,h,false);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    fx.resize(w,h,q>1?4:0)
 }
 function paint(p,q,time=12,options={}){
    engine.info.reset();
    const l=update(q,time,options.flash||0);
    lens(camera,p);
    const k=camera.position;
    io.seaAir.value=ease(-2390,-3960,k.z)*ease(4867,1821,Math.abs(k.x+1650));
    skyLamp.color.copy(l.ambience);skyLamp.groundColor.setHex(0xf0d2b1).multiplyScalar(.199+.454*q.day);
    skyLamp.intensity=l.hemi;
    wide.update(q,l,quality);shadow(camera,l,q,time,quality);
    key.color.copy(l.beam);key.intensity=l.intensity;
    const ratio=quality>=2?.96:quality===1?.592:.39;
    const sw=Math.round(w*ratio),sh=Math.round(h*ratio);
    game.sealed=!!(game.iris.exposed(k.x,k.z)&&k.y<10.38||k.x>77&&k.x<99&&k.z>26.68&&k.z<40.66&&k.y<12.85||
       k.z< -1098&&k.z> -1118&&Math.abs(k.x+350)<27.44&&k.y<18.14);
    game.tick?.(q,time,quality);
    sky.draw(engine,camera,sw,sh,quality>=2?114:quality===1?63:39,q,time,options.flash||0);
    game.mirror?.(q,time,quality,w,h,options.sphere);
    engine.setRenderTarget(fx.full);
    if(game.views)game.views.paint(camera);else engine.render(scene,camera);
    fx.finish(engine,q,camera,quality,options.sphere);
    return {draws:engine.info.render.calls,triangles:engine.info.render.triangles,mem:engine.info.memory}
 }
 async function prepare(){
    if(!reachStudy)return;
    engine.setRenderTarget(fx.full);
    const prepared=engine.compileAsync(scene,camera);
    engine.setRenderTarget(null);
    const hints=await Promise.all([...queued,prepared]);
    // The compiler cache now has real users. Release the hint materials.
    if(early){
       for(const o of hints[1].children)o.material.dispose();
       hints[1].children[0].geometry.dispose();queued=[]
    }
 }
 return {paint,engine,scene,camera,game,resize,io,sky,fx,key,wide,prepare}
}

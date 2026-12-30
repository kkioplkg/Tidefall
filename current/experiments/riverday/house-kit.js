// Small additions are in the original flat's own metres. Use the same
// cloth, wood and baked light convention as Willow, so a kettle or book
// does not turn blue in the middle of a warm room.
import * as T from 'three';
import {Draw,frame,wood,cloth,bronze,porcelain,plant,glow,glass} from './mesh.js';
import {part} from './streetkit.js';
const {max,min,abs,exp}=Math;
const names={ [wood]:'Joinery',[bronze]:'Gilding',[cloth]:'Weave',[porcelain]:'Ceramic',[plant]:'Leaf',[glow]:'Lamp',[glass]:'Glass' };
export const pine=0x1b4243,moss=0x4d7159,coral=0xa2482c,cedar=0x7e472e,
 parchment=0xffe2b5,honey=0xc18e4e,umber=0x472921,milk=0xf9efe1,slate=0x213e4d;
export function brassRing(q,x,y,z,r,t,c=honey,segs=16){
 const arc=i=>[x+r*Math.sin(2*Math.PI*i/segs),y+r*Math.cos(2*Math.PI*i/segs),z];
 for(let i=0;i<segs;i++)q.line(arc(i),arc(i+1),t,c,bronze,5)
}
export function houseKit(p){
 const w=p.willow;
 const catalogue={};
 for(let child of w.root.getObjectByName('House').children)if(child.material)
    catalogue[child.name.slice(6)]=child.material;
 let cost=0;
 const scenery=new T.Group();
 scenery.name='Number 27';w.root.add(scenery);
 const refresh=[];
 function model(name,make,opt={}){
    const {x=0,y=0,z=0,angle=0,parent=scenery,lit,exact,near=25}=opt;
    const draw=new Draw(name);
    const q=part({p,F:frame(0,0),Y:0,tag:name,shell:draw,detail:draw,tiny:draw,glass:draw});
    make(q);
    const g=draw.geometry();
    if(!g)return;
    const o=new T.Group();
    o.name=name;o.position.set(x,y,z);o.rotation.y=angle;parent.add(o);
    let {position:pos,style,tint}=g.attributes;
    const shade=new Float32Array(pos.count*4),idx=g.index.array;
    const a=new T.Vector3();o.updateWorldMatrix(true,false);
    const basis=new T.Matrix4().copy(w.root.matrixWorld).invert().multiply(o.matrixWorld);
    // Ambient occlusion, daylight, local lamp contribution, outdoor blend.
    for(let i=0;i<pos.count;i++){
       a.fromBufferAttribute(pos,i).applyMatrix4(basis);
       const v=a.z,patio=v<.02&&!opt.sheltered,roof=a.y;
       const open=patio?.94:.265+.485*exp(-max(0,v)*.471)+.328*exp(-abs(10.1-v)*.63);
       shade[4*i]=.138+.31*exp(-abs(roof)*7);
       shade[4*i+1]=open;
       shade[4*i+2]=lit??(.212+.07*exp(-abs(roof-1.42)));
       shade[4*i+3]=patio?.796:0
    }
    g.setAttribute('color',tint);g.setAttribute('house',new T.BufferAttribute(shade,4));
    g.deleteAttribute('style');g.deleteAttribute('tint');
    const groups=new Map();
    for(let i=0;i<idx.length;i+=3){
       const key=names[style.getX(idx[i])]||'Enamel';
       if(!groups.has(key))groups.set(key,[]);
       groups.get(key).push(idx[i],idx[i+1],idx[i+2])
    }
    const order=[],materials=[];
    for(let [id,indices]of groups){
       g.addGroup(order.length,indices.length,materials.length);
       materials.push(catalogue[id]);
       for(let v of indices)order.push(v)
    }
    g.setIndex(order);cost+=order.length/3;
    const item=new T.Mesh(g,materials);
    item.name=name+' fittings';item.receiveShadow=true;
    if(exact!=null)item.userData.circuit=exact;
    o.add(item);
    if(near)refresh.push({o,r2:near**2});
    return o
 }
 const cam=new T.Vector3();
 p.ticks.push(()=>{
    if(!w.root.visible)return;
    cam.copy(p.camera.position).sub(w.root.position);
    for(let a of refresh)a.o.visible=cam.distanceToSquared(a.o.position)<a.r2
 });
 return {model,scenery,get cost(){return cost}}
}

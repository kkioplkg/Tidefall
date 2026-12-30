// Read the sill from the inside. At each brass stud in the floor, the marks
// sit on the same sight lines as real places in the city.
import {PerspectiveCamera,Vector3} from 'three';
import {Draw,linear,frame,bronze,sides,chord} from './mesh.js';
import {origin,meridian as M,eye,road} from './layout.js';
import {aim,lens} from './lens.js';
import {pond,margin} from './reserve.js';
import {deck} from './meridian.js';
import {word} from '../highline/garden/sign.js';

const {PI,hypot,abs,round}=Math,L=M.lounge;
const patina=0x203837,rim=0xbf945a,muted=0xb2956b,brass=0xe8bb77;
const brushed=linear(0xffc366,2.62),cold=linear(muted,1.18);
// The port itself has no landing field on this map. The bearing ends at
// its public gallery on the quay. Its title and distance refer to that door.
const places={
 origin:{name:'旧港桥',title:'OLD QUAY',...origin,near:(x,z,k)=>k==='rail'},
 park:{name:'镜湖',title:'MIRROR LAKE',x:pond.x,z:pond.z,
   // The path around the former river bend reaches margin 41.67. Include
   // both edges of its tread and all timber platforms on the water.
   near:(x,z,k)=>k==='boatshed'||k==='slip'||k==='boardwalk'||k==='landing'||
      (abs(x-pond.x)<302&&abs(z-pond.z)<260&&margin(x,z)<45)},
 farm:{name:'晴棚',title:'SUNNYBANK',x:-910.212,z:-155,
   near:(x,z,k)=>k==='sunnybank'||k==='packing'||k==='stall'||hypot(x+910,z+155)<49},
 seam:{name:'北缝',title:'NORTH SEAM',x:-156.977,z:-1931.326,
   near:(x,z,k)=>k==='northseam'||k==='jam'||k==='croft'||k==='orchard'||k==='halt'||hypot(x+157,z+1931)<52},
 lantern:{name:'西岬灯塔',title:'WEST LIGHT',x:-3995,z:-4326,r:37},
 ship:{name:'林恩港展厅',title:'PORT OF LINN   /   DUNE',x:-437.69,z:-1000.54,
   near:(x,z,k)=>k==='liner'||hypot(x+437.69,z+1000.54)<9}
};
const bays=[
 {x:11.63,depth:1.73,look:[-.576,-3.058,4.325,42],keys:['origin','park','farm'],label:'南窗',width:.642},
 {x:3.22,depth:1.52,look:[-.65,-1.158,-1.436,67],keys:['lantern','seam'],label:'北窗',width:.963,north:true},
 {x:-10.411,depth:1.46,look:[-.724,-1.37,1.311,49],keys:['ship'],label:'南窗西侧',width:1.281}
];
const side=(bay)=>frame(M.x+bay.x,M.z+(deck[4][1]-M.z)*(bay.north?-1:1),bay.north?0:PI);
const metres=({x,z})=>round(hypot(x-M.x,z-M.z)/10)*10;
const distance=m=>m<1000?m+' M':(m*.001).toFixed(2)+' KM';
function visit(p){
 const r=p.resident;
 if(!r||!p.kept||!p.exploring?.()||r.mode!=='walk'||r.p.level!=='street'||r.p.y>76)return;
 const {x,y,z,place}=r.p,c=p.camera.position;
 // A tour frame, a flight or an isolated camera preview leaves no trace.
 if(abs(c.y-y)>6||abs(c.x-x)>6||abs(c.z-z)>6)return;
 for(const key in places){
    if(p.kept.bearings?.[key])continue;
    const t=places[key];
    if(t.near?t.near(x,z,place):hypot(x-t.x,z-t.z)<t.r)(p.kept.bearings??={})[key]=true
 }
}

// The existing continuous brass scale is 25 cm above the gallery floor.
// At no point does the new trim project above the glass base by 10 cm.
function inlay(g,F,u,w,key,ranges){
 const site=places[key],rise=.227,run=Math.sqrt(1-rise*rise),h=.267;
 const pt=(x,t,d=0)=>F.p(u+x,L+h+t*rise+d*run,.354-t*run+d*rise);
 const patch=(x,y,W,H,d,k,m=bronze)=>{
    const P=(i,j)=>pt(x+i*W*.5,y+j*H*.5,d);
    g.polygon([P(-1,-1),P(1,-1),P(1,1),P(-1,1)],k,m)
 };
 const D=.302;
 g.box(...F.p(u,L+.257,.207),w,.016,D,rim,bronze,F.a);
 for(let s of [-1,1]){
    const x=s*w*.5;
    g.polygon([pt(x,0),pt(x,D),pt(x,D,-.06)],rim,bronze)
 }
 g.polygon([pt(-w*.5,D),pt(w*.5,D),pt(w*.5,D,-.061),pt(-w*.5,D,-.061)],muted,bronze);
 patch(0,D*.5,w,D,0,rim);
 patch(0,D*.5,w-.019,D-.016,.002,patina,0);
 for(let s of [-1,1]){
    patch(s*(w*.5-.027),D*.5,.004,D-.057,.004,rim);
    for(let i of [.034,.269])patch(s*(w*.5-.048),i,.009,.009,.005,brass);
    patch(s*w*.28,.101,w*.212,.003,.005,rim)
 }
 const start=g.p.length/3;
 const face=(t,sz,y,width)=>word(g,{p:pt},0,y,.006,t,sz,{depth:0,maxWidth:width,space:8,face:cold,mat:bronze});
 face(site.title,.092,.125,w-.119);
 face(distance(metres(site)),.048,.033,w-.142);
 patch(0,.102,.066,.006,.006,cold);
 g.polygon([pt(-.028,.243,.006),pt(.028,.243,.006),pt(0,.284,.006)],cold,bronze);
 ranges.push({start,end:g.p.length/3,key,warm:false})
}

// A downward-looking eye sees the foreground scale foreshortened. A plane
// through the eye, the landmark and screen-up intersects the sill exactly
// under that landmark, for any aspect ratio or subsequent optical zoom.
function panorama(point,F){
 const camera=new PerspectiveCamera();
 lens(camera,point);
 const up=new Vector3(0,1,0).applyQuaternion(camera.quaternion);
 const tangent=new Vector3(F.u,0,-F.w);
 const tip=new Vector3(...F.p(0,L+.337,.079)).sub(camera.position);
 return site=>{
    const normal=new Vector3(site.x,road,site.z).sub(camera.position).cross(up);
    return -tip.dot(normal)/tangent.dot(normal)
 }
}
function station(p,g,bay,ranges){
 const F=side(bay);
 const {width,depth,keys,label}=bay;
 const [x,z]=F.at(0,depth);
 const [dx,dy,dz,fov]=bay.look;
 const point=aim(x,L+eye,z,x+dx,L+eye+dy,z+dz,fov,.111);
 const sight=panorama(point,F);
 let prev=-Infinity;
 for(const key of keys){
    const t=places[key];
    const u=sight(t);
    if(u-prev<width)throw Error('Overlapping gallery engravings');
    inlay(g,F,u,width,key,ranges);prev=u
 }
 // A nail in the floor and two narrow rulings give a place to stand.
 g.stick(x,L+.08,z,.006,.082,patina,36,20);
 g.stick(x,L+.087,z,.005,.059,brass,bronze,20);
 for(let s of [-1,1])F.box(g,s*.141,L+.082,depth,.08,.005,.014,rim,bronze);
 p.sitting.push({...point,id:'glass.'+keys[0],bearing:true,label:'靠在'+label+'边看黄铜刻度',
    get message(){
       const bright=keys.filter(k=>p.kept?.bearings?.[k]);
       const names=keys.map(k=>places[k].name).join('　·　');
       if(keys[0]==='ship')return '林恩港展厅　·　沿箭头方向，地面相距两百米。展厅就在脚下，窗沿挡住了屋顶。'+(bright.length?'你去过那里，字已经亮了。':'');
       if(bright.length===keys.length)return names+'　　　你走过的地方，铜字都亮了。';
       return bright.length?names+'　　　'+bright.map(k=>places[k].name).join('、')+'的字亮了。':
          names+'　　　走过的地方，铜字会越来越亮。'
    }})
}

// A fine edge binds the cardinals and the six plates without filling the
// opening for the lift, and without adding another window-height handrail.
function border(g){
 for(const [a,b,n] of sides(deck)){
    const F=chord(a,b);
    const run=(s,e)=>g.beam(F.at(s,.325),F.at(e,.325),L+.255,.009,.026,rim,bronze);
    if(n===4){run(.296,F.len*.5-2.675);run(F.len*.5+2.675,F.len-.296)}
    else run(.296,F.len-.296);
    if(n%2||n===4)continue;
    const x=F.len*.5;
    for(let j=-3;j<=3;j++){
       const k=x+j*.057;
       g.beam(F.at(k,.313),F.at(k,.256+.009*abs(j)),L+.265,.012,j?.008:.019,patina,36)
    }
 }
}
export function bearings(p){
 const g=new Draw('Meridian · engraved bearings'),ranges=[];
 border(g);
 for(const b of bays)station(p,g,b,ranges);
 const mesh=p.add(g,{role:'gallery',cut:54,layer:false,cast:false});
 const tint=mesh.geometry.attributes.tint;
 p.ticks.push(()=>{
    visit(p);
    if(!mesh.visible)return;
    let change=false;
    for(const f of ranges){
       const on=!!p.kept?.bearings?.[f.key];
       if(on===f.warm)continue;
       f.warm=on;
       const c=on?brushed:cold;
       for(let i=f.start;i<f.end;i++)tint.setXYZ(i,...c);
       change=true
    }
    if(change)tint.needsUpdate=true
 })
}

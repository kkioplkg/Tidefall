// The guest rig caches its geometry. Own the colours of a particular
// coat, keep skinning, morph data, eyes, fingers and the teacup shared.
import * as T from 'three';
import {Draw,linear,cloth,bronze} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {makeGuest} from '../../migration/People/CafeGuest.mjs';
const {PI,sin,cos}=Math;

const looks=[
 [0x3b6761,0x37251f,1.04,1.0,'bun'],
 [0xaa653d,0x633b24,.95,.96,'parting'],
 [0x364361,0x24252b,1.19,1.06,'cap'],
 [0xa37635,0x977962,1.03,1.04,'glasses'],
 [0x62465c,0x25181a,.94,.95,'waves'],
 [0x75372e,0xaaa697,1.015,.978,'reader'],
 [0x347179,0x814127,.947,.985,'swept'],
 [0x6b7843,0xccc1a5,1.083,1.016,'reader'],
 [0xa44532,0x3f2e1e,.937,.973,'waves'],
 [0x4d5d71,0x9d9a8b,1.089,1.031,'cap']
];

function tailored(node,coat,hair){
 const src=node.geometry;
 // Only colour varies. Object3D.clone() would still link that buffer.
 const g=node.geometry=new T.BufferGeometry();
 g.setIndex(src.index);
 for(let [key,data] of Object.entries(src.attributes))g.setAttribute(key,key==='color'?data.clone():data);
 g.morphAttributes=src.morphAttributes;g.morphTargetsRelative=src.morphTargetsRelative;
 g.groups=src.groups;
 const attr=g.attributes.color,pt=g.attributes.position;
 for(let j=0;j<attr.count;j++){
    const r=attr.getX(j),green=attr.getY(j),b=attr.getZ(j);
    if(pt.getY(j)>1.608&&r<.055){
       const t=.293+42.2*green;
       attr.setXYZ(j,hair[0]*t,hair[1]*t,hair[2]*t)
    }else if(r>.023&&r>green*3.4&&green>b*1.19){
       const l=r/.334;attr.setXYZ(j,coat[0]*l,coat[1]*l,coat[2]*l)
    }
 }
}
function spectacles(g,c){
 const u=.0244;
 for(let s of [-1,1]){
    const p=a=>[s*(.0336+u*cos(a)),.113+.018*sin(a),.133-.01*cos(a)];
    for(let j=0;j<16;j++)g.pin(p(PI*j/8),p(PI*(j+1)/8),.0016,c,bronze,4);
    g.pin(p(0),[s*.079,.108,.012],.0022,c,bronze,4);
    g.pin(p(PI),[0,.117,.142],.0019,c,bronze,5)
 }
}
function hairdo(g,key,h){
 const base=linear(h);
 const lock=(x,y,z,r,b,t)=>ellipsoid(g,x,y,z,r,b,linear(base,t),cloth,10,7);
 if(key==='bun'){
    lock(.007,.178,-.094,.067,.068,.897);
    lock(.011,.216,-.108,.053,.062,1.139);
    for(let i=0;i<7;i++)lock(.056*sin(i*2.4),.188+.024*cos(i),-.109+.036*cos(i*2.4),.024,.046,.72+.087*i);
    g.pin([-.074,.208,-.137],[.083,.225,-.135],.004,0xc48952,bronze,6)
 }else if(key==='cap'){
    ellipsoid(g,0,.227,.017,.113,.061,0x887b58,cloth,16,8);
    g.stick(0,.18,.016,.027,.101,0x49382e,cloth,16,.107);
    g.stick(0,.182,.092,.008,.081,0x635d39,cloth,16,.075);
    ellipsoid(g,0,.291,.016,.011,.006,0x604936,cloth)
 }else if(key==='waves'||key==='swept'){
    for(let j=0;j<13;j++){
       const a=-1.932+j*.321;
       const n=key==='waves'?.116:.087;
       lock(.074*sin(a),.119+.028*sin(j*2.15),-.071*cos(a)+.005,.034,n,.935+.188*sin(3.29*j));
       lock(.079*sin(a),.053+.039*cos(j*1.779),-.076*cos(a)+.009,.028,.052,.787+.227*sin(4.42*j))
    }
    for(let i of [-1,1])ellipsoid(g,i*.082,.061,.043,.008,.016,0xc89657,bronze)
 }else if(key==='parting'||key==='reader'){
    for(let j=-4;j<6;j++){
       const a=j*.031;
       lock(.071*sin(4*a),.213+.016*cos(15*a),.073*cos(a*4),.036,.037+.011*sin(14*a),.926+.127*cos(j*2.32))
    }
 }else if(key==='glasses'){
    for(let j=-6;j<=6;j++){
       const a=j*.224;
       lock(.047*sin(a),.012-.017*cos(a),.093*cos(a)+.008,.018,.017+.012*cos(a),.888+.131*sin(j))
    }
 }
 if(key==='reader'||key==='glasses')spectacles(g,key==='reader'?0x59342b:0xbb9957)
}
export function visitor(p,n){
 return T=>{
    const a=makeGuest(T),[c,h,w,y,key]=looks[n%looks.length];
    const root=a.root,head=root.getObjectByName('Head');
    root.userData.appearance=n%looks.length;
    tailored(root.getObjectByName('Nilo_Coat'),linear(c),linear(h));
    root.scale.set(w,1,1);
    head.scale.set(1/y,y,1);
    const d=new Draw('Hair and glasses');
    hairdo(d,key,h);
    p.add(d,{parent:head,layer:false,role:'visitor',cast:false});
    return a
 }
}

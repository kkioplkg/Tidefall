// Ten outfits on the same three skin meshes as the migrated guest.
// All measurements refer to the standing bind pose (in metres).
import * as T from 'three';
import {Draw,cloth,linear} from './mesh.js';

const {abs,min,max,sin,cos,PI}=Math;
export const clothes=[
 // cut, fabric, knit trim, trousers, sleeves, shirt
 ['knit',0x266058,0xc27a42,0x73503a,'long',0xe0bd80],
 ['camp',0xe8c791,0xf6ddaf,0x42536c,'rolled',0x295f5e],
 ['mariner',0x283d57,0xc6d6c5,0x947357,'long',0x9e432f],
 ['worker',0x96572e,0x613e2e,0x39433f,'long',0xe2dbc0],
 ['cardigan',0x654458,0x844f62,0x313040,'long',0xeacb9e],
 ['cardigan',0x316667,0x214d50,0x67544a,'long',0xe3d8c1],
 ['camp',0x457c90,0x6c9fa0,0xd4b582,'short',0xf2dfbf],
 ['cardigan',0x73503e,0xa26c46,0x2b4445,'long',0xbfcfc0],
 ['rollneck',0xc07636,0x964f26,0x3c485c,'short',0xf2c667],
 ['worker',0x40546c,0x354553,0x85634b,'long',0x94b0b4]
];
const cache=new WeakMap();
// Curve the placket around the chest. The knitted front moves with the
// spine, leaving the neck free and the wristwatch clear of the cuffs.
function details([style,fabric,trim,pants,sleeve,shirt]){
 const d=new Draw('Flat-felled seams');
 const neck=style==='rollneck',cardi=style==='cardigan',camp=style==='camp';
 const work=style==='worker';
 const contour=[.136,.134,.131,.13,.133,.137,.139,.143,.148,.15,.146,.133,.111,.092,.056];
 const at=(x,y,h=0)=>{
    const a=max(0,min(13.999,(y-1.146)*40)),j=Math.floor(a);
    const z=contour[j]+(a-j)*(contour[j+1]-contour[j]);
    return [x,y,z-1.51*x*x+h]
 };
 const band=(lo,hi,A,B,c,h=0,n=8)=>{
    for(let j=0;j<n;j++){
       const u=j/n,v=(j+1)/n,y=t=>lo+(hi-lo)*t;
       d.polygon([at(A(u),y(u),h),at(B(u),y(u),h),at(B(v),y(v),h),at(A(v),y(v),h)],c,cloth)
    }
 };
 const button=(x,y,c=0xc49553,r=.0077)=>{
    d.pin(at(x,y,.002),at(x,y,.013),r,c,cloth,8)
 };
 if(cardi||camp||work){
    const hem=cardi?1.232:work?1.233:1.343,top=1.488;
    // Shirt under a pair of actual lapels. The small inset buttons on
    // the old jacket are removed by the cut when this neckline opens.
    const width=t=>.007+(cardi?.073:camp?.049:.061)*t;
    band(hem,top,t=>-width(t),width,shirt,.018);
    for(let s of [-1,1]){
       band(hem,top,t=>s*width(t),t=>s*(width(t)+(cardi?.017:.011)),trim,.019);
       if(camp||work){
          const w=work?.105:.094;
          d.polygon([at(.053*s,1.492,.004),at(.019*s,1.425,.013),at(w*s,1.384,.022),at(.097*s,1.466,.017)],linear(trim,1.13),cloth);
          d.polygon([at(.097*s,1.466,.017),at(w*s,1.384,.022),at(.108*s,1.407,0)],fabric,cloth)
       }
    }
    if(!cardi){
       for(let s of (work?[-1,1]:[-1])){
          const A=t=>s*(.055+.004*t),B=t=>s*(.138+.005*t);
          band(1.238,1.334,A,B,linear(fabric,.834),.001,4);
          band(1.314,1.337,A,B,trim,.006,2);
          if(work)button(.097*s,1.325)
       }
    }
    if(cardi){
       for(let i=0;i<4;i++)button(.004,1.163-i*.041,0xbf9666,.0083)
    }
 }else if(style==='mariner'){
    for(let y=1.16;y<1.393;y+=.064)
       band(y,y+.015,t=>-.146,t=>.146,trim,.002,2)
 }
 if(neck||style==='knit'||style==='mariner'){
    for(let i=0;i<22;i++){
       const at=(j,h,r)=>[r*cos(PI*j/11),h,.853*r*sin(PI*j/11)];
       const y=neck?1.56:1.513;
       d.polygon([at(i,1.476,.101),at(i+1,1.476,.101),at(i+1,y,.081),at(i,y,.081)],i%2?trim:linear(trim,.848),cloth);
       if(neck)d.polygon([at(i,1.536,.088),at(i+1,1.536,.088),at(i+1,y,.086),at(i,y,.086)],fabric,cloth)
    }
 }
 return d
}

// Append the garment to the same indexed skin. No new draw calls per
// pocket or button. The hand morph uses relative deltas, zero at the chest.
function sew(src,d,position,color,idx,spine){
 const g=new T.BufferGeometry();
 const n=position.count,k=d.p.length/3;
 const tail={position:d.p,normal:d.n,color:d.c};
 function extend(name,a){
    const data=new a.array.constructor(a.array.length+a.itemSize*k);
    data.set(a.array);
    if(name in tail)data.set(tail[name],a.array.length);
    if(name==='skinIndex'||name==='skinWeight')
       for(let i=n;i<n+k;i++)data[i*4]=name==='skinIndex'?spine:1;
    return new T.BufferAttribute(data,a.itemSize,a.normalized)
 }
 for(let [name,attr] of Object.entries({...src.attributes,position,color}))g.setAttribute(name,extend(name,attr));
 for(let [name,list] of Object.entries(src.morphAttributes))
    g.morphAttributes[name]=list.map(a=>extend('morph',a));
 g.morphTargetsRelative=src.morphTargetsRelative;
 g.setIndex(idx.concat(d.i.map(j=>j+n)));
 g.computeBoundingSphere();
 return g
}
export function dressGuest(node,id,hair){
 const src=node.geometry;
 let bank=cache.get(src);
 if(!bank)cache.set(src,bank=new Map());
 if(bank.has(id)){node.geometry=bank.get(id);return}
 const style=clothes[id],d=details(style);
 const [cut,colour,edge,trouser,sleeve,tee]=style;
 const fabric=linear(colour),trim=linear(edge),pants=linear(trouser),skin=linear(0xa6694c);
 const {skinIndex}=src.attributes,col=src.attributes.color.clone(),pt=src.attributes.position.clone();
 const names=node.skeleton.bones.map(b=>b.name),spine=names.indexOf('Spine');
 const roles=names.map(name=>name.split('_')[0]);
 const paint=(i,c,l)=>col.setXYZ(i,c[0]*l,c[1]*l,c[2]*l);
 const omit=new Set();
 for(let i=0;i<pt.count;i++){
    const role=roles[skinIndex.getX(i)],x=pt.getX(i),y=pt.getY(i),z=pt.getZ(i);
    const r=col.getX(i),green=col.getY(i),b=col.getZ(i);
    const main=r>green*3.4&&green>b*1.19;
    const band=green>.205&&r>green*1.27&&r<green*1.97;
    if(role==='Head'&&y>1.608&&r<.055)paint(i,hair,.293+42.2*green);
    if(role==='Spine'){
       if(y>1.46&&abs(x)<.079&&r>green*1.99&&!main){pigment(col,i,id);continue}
       if(abs(x)<.015&&y<1.433&&z>.105&&green>.429&&b>r)omit.add(i);
       if(abs(x)<.018&&y>1.169&&z>.085&&main)pt.setZ(i,z-.019);
       const jacket=cut==='cardigan'||cut==='worker';
       if(main||band){
          const l=main?r/.334:r/.708;
          const seam=y<1.108||y>1.477||(abs(x)<.018&&z>.098&&jacket);
          paint(i,seam?trim:fabric,l);
          const scale=cut==='camp'?1.055:cut==='rollneck'?.914:jacket?1.036:.984;
          const drop=max(0,min(1,(1.313-y)*3.483));
          pt.setX(i,x*(1+drop*(scale-1)));
          if(jacket&&y<1.18)pt.setY(i,y-.027*drop)
       }
    }else if(role==='UpperArm'||role==='Forearm'){
       if(!(main||band||r>.342&&green>.172&&r<2.04*green)){
          if(r>.162&&r>green*1.9&&green>b*1.44)pigment(col,i,id);
          continue
       }
       const end=sleeve==='short'?1.275:sleeve==='rolled'?1.102:.917;
       const exposed=y<end-.013;
       const cuff=abs(y-end)<.025||sleeve==='long'&&y<.975;
       const l=main?r/.334:r/.708;
       const sailor=cut==='mariner'&&y>1.29&&y<1.341;
       const dye=exposed?skin:(cuff||sailor?trim:fabric);
       paint(i,dye,exposed?.946+.052*l:l);
       if(exposed)pigment(col,i,id);
       const width=exposed?(y<.994?.815:.857):cuff?1.107:cut==='camp'?1.016:.949;
       const centre=(x<0?-1:1)*.185;
       pt.setX(i,centre+(x-centre)*width);
       pt.setZ(i,z*width)
    }else if(role==='Pelvis'||role==='Thigh'||role==='Calf'){
       if(b>green&&r<.062&&green<.088)paint(i,pants,min(1.152,.15+green/.04));
       else if(y>.392&&green>.367&&r>.458)paint(i,pants,1.212);
       else if(main&&role==='Calf')paint(i,trim,.9)
    }else if(role==='Hand')pigment(col,i,id);
    else if(role==='Foot'&&main)paint(i,trim,r/.33)
 }
 const idx=[],a=src.index.array;
 for(let j=0;j<a.length;j+=3)
    if(!omit.has(a[j])&&!omit.has(a[j+1])&&!omit.has(a[j+2]))idx.push(a[j],a[j+1],a[j+2]);
 const g=sew(src,d,pt,col,idx,spine);
 node.geometry=g;bank.set(id,g)
}

// Cheek width, jaw, nose bridge, chin and skin palette share one profile.
// Preserve all five relative targets (including eyelids) and the eye line.
const likeness=[
 [ .08,.027,.004, .003,1.16,1.17,1.12],
 [-.04,.115,.007, .001,.94,1.014,.98],
 [ .014,.081,-.002,.002,.7,.634,.609],
 [ .062,.014,.004,-.004,1.29,1.34,1.32],
 [ .057,-.087,.003,-.005,1.41,1.436,1.394],
 [-.06,.122,.006,-.003,1.086,1.23,1.18],
 [ .097,-.057,-.003,.003,.913,.962,.933],
 [ .031,.038,.009, .002,.841,.821,.731],
 [-.041,-.106,-.004,-.002,1.105,1.224,1.217],
 [ .074,.026,.005, .002,1.264,1.309,1.253]
];
const portraits=new WeakMap();
function pigment(c,i,k){
 const v=likeness[k];
 c.setXYZ(i,c.getX(i)*v[4],c.getY(i)*v[5],c.getZ(i)*v[6])
}
export function portrait(node,id){
 const g=node.geometry;
 let bank=portraits.get(g);
 if(!bank)portraits.set(g,bank=new Map());
 if(bank.has(id)){node.geometry=bank.get(id);return}
 const face=new T.BufferGeometry();
 for(let [name,attr]of Object.entries(g.attributes))
    face.setAttribute(name,['position','color'].includes(name)?attr.clone():attr);
 face.setIndex(g.index);
 face.morphAttributes=g.morphAttributes;face.morphTargetsRelative=g.morphTargetsRelative;
 const {position:pt,color}=face.attributes,[cheek,jaw,nose,chin]=likeness[id];
 const fall=t=>max(0,1-t*t)**2;
 for(let i=0;i<pt.count;i++){
    const x=pt.getX(i),y=pt.getY(i),z=pt.getZ(i);
    if(z>.0){
       const t=min(1,z/.071);
       const wide=cheek*fall((y-1.585)/.05)+jaw*fall((y-1.536)/.037);
       pt.setX(i,x*(1+t*wide));
       const front=nose*fall(x/.024)*fall((y-1.596)/.044);
       const low=chin*fall((y-1.52)/.036);
       pt.setZ(i,z+t*(front+low))
    }
    if(color.getX(i)>.079&&color.getY(i)>.03)pigment(color,i,id)
 }
 node.geometry=face;bank.set(id,face)
}

import * as T from 'three';
import {foundry} from './foundry.js';
import {ink} from './lettering.js';
import {random} from './sky.js';
const black=0x100f19,iron=0x383344,alloy=0x9fa8af,bronze=0xc78c4e,gun=0x51495b;
const warm=0xffad52,ice=0x80f6ff,white=0xffe5b1;
export function esplanade(scene,block,randMap){
 const {box,rod,beam,item,cable,cluster,root,flush}=foundry(scene,randMap,{name:'South Quay · cast iron & teak'});
 const rng=random(1207),z=2.12;
 const pools=[],beacons=[],tags=[];
 for(let i=-8;i<8;i++){
  const x=i*18+9;
  const id=(i+8)>>1;
  const benchX=x+(x>0?3.2:-3.2);
  const hasBench=Math.abs(benchX-96)>=7&&Math.abs(benchX+90)>=6;
  cluster('all');
  rod(x,.089,z,.285,.174,iron,0,3,null,'hex');
  rod(x,.21,z,.231,.11,black);
  rod(x,.35,z,.21,.19,gun,0,2,null,'vent');
  rod(x,.671,z,.145,.578,iron,0,2,null,'vent');
  rod(x,.987,z,.147,.146,gun,0,4);
  rod(x,2.676,z,.078,3.33,iron,0,2);
  for(let [y,r,h,col] of [[.26,.234,.022,bronze],[.497,.188,.066,bronze],[1.074,.13,.048,bronze],[1.211,.095,.043,alloy],[3.81,.098,.051,bronze],[4.11,.114,.022,bronze]]){
    rod(x,y,z,r,h,col,0,4)
  }
  rod(x,4.25,z,.129,.27,iron);
  rod(x,4.45,z,.277,.13,bronze,0,4,null,'vent');
  rod(x,4.52,z,.28,.052,gun);
  rod(x,4.913,z,.174,.756,white,3);
  rod(x,5.366,z,.343,.083,black);
  rod(x,5.405,z,.346,.032,bronze,0,4);
  rod(x,5.49,z,.226,.18,gun,0,4,null,'vent');
  rod(x,5.61,z,.102,.245,bronze,0,4,null,'vent');
  for(let m=0;m<8;m++){
    const a=m*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a);
    beam([x+dx*.211,4.51,z+dz*.211],[x+dx*.307,5.34,z+dz*.307],.016,black)
  }
  for(let j=0;j<2;j++)rod(x,4.555+j*.733,z,.227+j*.061,.03,warm,.86);
  block(x-.205,x+.205,z-.205,z+.205);pools.push([x,z]);beacons.push([x,4.934,z]);
  if(hasBench){
   const a=benchX;
   for(let u=-3;u<=3;u++){
    const y=.492+.003*u*u;
    box(a,y,4+u*.091,2.68,.053,.082,new T.Color(0x965236).multiplyScalar(.78+.38*rng()),0,1,[-u*.068,0,0]);
   }
   for(let u=0;u<5;u++){
    box(a,.61+u*.111,4.294+.026*u,2.67,.098,.061,new T.Color(0xab603a).multiplyScalar(.78+.31*rng()),0,1,[.217,0,0])
   }
   box(a,.372,3.765,2.178,.065,.064,black);
   box(a,.367,3.725,2.092,.015,.019,warm,1.85);
   for(let s of [-1,1]){
    const p=a+s*1.026;
    box(p,.053,4,.145,.095,.68,gun,0,2);
    box(p,.275,4.1,.111,.474,.128,iron,0,2,[-.56,0,0]);
    box(p,.252,3.876,.109,.45,.125,iron,0,2,[.49,0,0]);
    box(p,.43,4,.151,.077,.716,iron,0,2);
    box(p,.748,4.427,.088,.81,.091,iron,0,2,[.23,0,0]);
    box(p,1.15,4.52,.094,.031,.096,bronze,0,4)
   }
   block(a-1.39,a+1.39,3.653,4.51);
   tags.push([a,.836,4.298]);
  }
  cluster('joint'+id,23);
  for(let y of [.36,.492,.835,1.192,3.74,3.87,4.17,4.294,5.628])rod(x,y,z,y<.83?.196:y<1?.152:y<4?.101:.143,.017,y===.492?warm:bronze,y===.492?.91:0,4);
  rod(x,5.884,z,.023,.389,bronze,0,2);
  rod(x,6.065,z,.043,.074,warm,2.04);
  for(let m=0;m<12;m++){
   const a=m*Math.PI/6,dx=Math.cos(a),dz=Math.sin(a);
   rod(x+dx*.16,.682,z+dz*.16,.012,.376,bronze,0,4);
   rod(x+dx*.243,.18,z+dz*.243,.015,.079,alloy,0,2,null,'hex');
   beam([x+dx*.33,5.433,z+dz*.33],[x+dx*.051,5.68,z+dz*.051],.012,bronze,0,2);
  }
  for(let side of [-1,1]){
   rod(x+side*.085,1.63,z,.022,.751,black);
   rod(x+side*.09,1.63,z,.013,.568,ice,1.48);
   cable([[x+side*.093,3.90,z],[x+side*.167,4.105,z],[x+side*.338,4.236,z],[x+side*.248,4.448,z]],.022,bronze,0,4,11);
  }
  if(hasBench){
   const a=benchX;
   for(let side of [-1,1]){
    const p=a+side*1.201;
    const points=[[p,.402,3.866],[p,.648,3.771],[p,.715,3.812],[p,.742,4.077],[p,.782,4.319]];
    cable(points,.034,iron,0,2,14);
    box(p,.754,4.037,.086,.034,.391,bronze,0,4,[.089,0,0]);
    for(let u=-3;u<=3;u++)rod(a+side*1.033,.52+.003*u*u,4+u*.091,.012,.005,alloy,0,2);
    for(let u=0;u<5;u++)rod(a+side*1.033,.61+u*.111,4.257+.026*u,.012,.008,alloy,0,2,[Math.PI*.5,0,0]);
    for(let zd of [-.206,.21])rod(a+side*1.03,.107,4+zd,.018,.039,alloy,0,2,null,'hex');
    for(let u=0;u<5;u++)box(a+side*1.33,.61+u*.111,4.294+.026*u,.019,.096,.066,iron,0,2,[.217,0,0])
   }
  }
 }
 for(let i=-33;i<=33;i++){
  let x=i*4.5;
  cluster('all');
  box(x,.013,9,.966,.026,.149,iron);
  for(let j=-1;j<=1;j++)box(x+j*.255,.029,9,.224,.015,.056,i%4===0?warm:ice,1.77);
 }
 const tex=document.createElement('canvas');tex.width=1280;tex.height=140;
 const g=tex.getContext('2d');
 g.fillStyle='#925c31';g.fillRect(0,0,1280,140);g.fillStyle='#131222';g.fillRect(7,7,1266,126);
 g.fillStyle='#efc784';g.fillRect(33,32,11,76);
 ink(g,'mono','SOUTH QUAY',335,70,69,'#dfa769',496,8);ink(g,'arcade','PIER 07',932,70,72,'#e9c086',543,6);
 const label=new T.CanvasTexture(tex);label.colorSpace=T.SRGBColorSpace;
 const badges=new T.InstancedMesh(new T.PlaneGeometry(.639,.073),new T.MeshBasicMaterial({map:label}),tags.length);
 tags.forEach(([x,y,z],i)=>badges.setMatrixAt(i,new T.Matrix4().makeRotationY(Math.PI).multiply(new T.Matrix4().makeRotationX(-.224)).setPosition(x,y,z)));root.add(badges);
 const poolMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'varying vec2 uv0;void main(){uv0=uv; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 uv0;void main(){
   vec2 p=uv0-.5;
   float shadow=1.-exp(-302.*dot(p,p));
   float angle=atan(p.y,p.x);float lamp=1.-.092*pow(abs(cos(4.*angle)),28.);
   gl_FragColor=vec4(.111,.056,.018,exp(-15.*dot(p,p))*lamp*shadow);
 }`});
 const poolsMesh=new T.InstancedMesh(new T.PlaneGeometry(10,10),poolMat,pools.length);
 pools.forEach(([x,z],i)=>poolsMesh.setMatrixAt(i,new T.Matrix4().makeRotationX(-Math.PI*.5).setPosition(x,.004,z)));root.add(poolsMesh);
 const flareMat=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`varying vec2 q;
  void main(){q=position.xy;vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
  center.xy+=q*2.9;center.z+=.24;gl_Position=projectionMatrix*center;}`,
  fragmentShader:`varying vec2 q;
  void main(){
   vec2 k=q*vec2(1.1,.92);
   float g=.221*exp(-dot(k,k)*42.)+.016*exp(-dot(k,k)*16.);
   g+=.04*exp(-abs(q.y)*195.-abs(q.x)*4.);
   gl_FragColor=vec4(1.,.479,.213,g);}`});
 const bMesh=new T.InstancedMesh(new T.PlaneGeometry(),flareMat,beacons.length);
 beacons.forEach((p,i)=>bMesh.setMatrixAt(i,new T.Matrix4().makeTranslation(...p)));root.add(bMesh);
 return flush()
}

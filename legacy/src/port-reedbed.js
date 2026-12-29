// A low alluvial bed between the inbound packet channel and the open water.
// The taper keeps the 3 flight paths across the southern reach unobstructed.
import * as T from 'three';
import {random} from './sky.js';
import {treeRecord,buildTree} from './banks-grove.js';
import {forestBatch} from './banks-leaves.js';

const {PI,min,max,sin,cos,sqrt,pow}=Math,tau=PI*2;
export function shoal(u,q,h=0){
 const fat=sqrt(Math.max(0,1-(2*u-1)**2)),bn=sin(18.61*u+.45)+.42*sin(55.47*u);
 const width=fat*(6.26-2.04*u+.54*bn);
 const z=-42.92-10.81*u+.91*sin(4.86*u)+.703*bn+q*width;
 const x=-47.33+26.81*u+.29*q*sin(11.711*u);
 const dry=pow(max(.0,1-q*q),.485);
 return [x,-4.062+(.098+fat*(1.83-1.46*u+.14*sin(16*u)))*dry+h,z]
}

export function reedbed(scene){
 const group=new T.Group();group.name='Old Port · the alder shallows';scene.add(group);
 const sap=random(664197),noise=()=>sap()*2-1;
 const near=new T.Group();group.add(near);
 const v=[],c=[],m=[],ix=[];
 function vert(p,col,k=1,bend=0){
   v.push(...p);c.push(col[0]*k,col[1]*k,col[2]*k);m.push(bend);return m.length-1
 }
 // Submerged toes keep the bank edge continuous through all mirror clips.
 const soil=[.018,.014,.008],moss=[.019,.029,.0082];
 const L=136,N=30;
 for(let i=0;i<=L;i++)for(let j=0;j<=N;j++){
   const u=i/L,q=j*2/N-1,p=shoal(u,q,(j===0||j===N||!i||i===L)?-.411:.029*noise());
   const a=vert(p,p[1]< -3.741?soil:moss,.37+sap()*.21);
   if(i&&j)ix.push(a,a-1,a-N-1,a-N-1,a-1,a-N-2)
 }
 // Pale chipped stone and fine dark wet gravel.
 for(let i=0;i<786;i++){
   const u=sap(),q=(i%2?1:-1)*(.874+.187*sap());
   const [x,y,z]=shoal(u,q,-.084);
   const radius=.047+pow(sap(),3.4)*.452;
   const tone=[.034,.029,.03],k=(.204+sap()*.31)*(q>0?.54:.72);
   const bottom=vert([x,y-radius*.829,z],tone,.071);
   const top=vert([x+noise()*radius*.38,y+radius*(.27+sap()*.26),z+noise()*radius*.39],tone,k*1.314);
   for(let j=0;j<6;j++){
     const a=tau/6*j;
     vert([x+cos(a)*radius*(.807+.27*sap()),y+radius*(noise()*.16),z+sin(a)*radius*.751],tone,k*(.42+.67*sap()));
     const e=top+1+j,f=top+1+(j+1)%6;
     ix.push(top,f,e,bottom,e,f)
   }
 }
 // In a crosswind the stems bend by different amounts. Seed-heads sit
 // on their own stems rather than orbiting the plant.
 for(let g=0;g<663;g++){
   const f=sap(),a=(sap()>.4?1:-1)*(.53+sap()*.441);
   const [x,y,z]=shoal(f,a,-.043);
   const h=.116+(.13+.418*sap())*(1.-.56*f),color=g%3?[.013,.023,.009]:[.029,.023,.01];
   for(let i=0;i<9;i++){
     const p=tau*sap(),r=.057+.134*sap(),x1=x+.143*noise(),z1=z+.132*noise(),H=h*(.389+.811*sap()),k=.247+.381*sap();
     const dx=.09*r*sin(p),dz=.09*r*cos(p);
     const b=vert([x1-dx,y,z1+dz],color,k*.31);
     vert([x1+dx,y,z1-dz],color,k*.41);
     vert([x1+r*cos(p)*.174-dx,y+H*.61,z1+r*sin(p)*.211+dz],color,k,.292*H);
     vert([x1+r*cos(p)*.174+dx,y+H*.61,z1+r*sin(p)*.211-dz],color,k,.292*H);
     vert([x1+r*cos(p),y+H,z1+r*sin(p)],i?color:[.04,.032,.013],k*1.184,H);
     ix.push(b,b+1,b+2,b+2,b+1,b+3,b+2,b+3,b+4)
   }
 }
 const geo=new T.BufferGeometry();
 for(const [key,value,count]of [['position',v,3],['pigment',c,3],['tilt',m,1]])
   geo.setAttribute(key,new T.Float32BufferAttribute(value,count));
 geo.setIndex(ix);geo.computeVertexNormals();
 const uniforms={wind:{value:0},day:{value:0}};
 const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
   vertexShader:`attribute vec3 pigment;attribute float tilt;varying vec3 N,p,albedo;uniform float wind;
   void main(){
      N=normal;p=position;albedo=pigment;
      p.x+=tilt*(.086+.139*sin(wind*1.08+p.z*1.46+.43*p.x)+.033*sin(wind*2.41-p.x*3.93));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec3 N,p,albedo;uniform float day;
   void main(){
      vec3 n=normalize(N+vec3(.0,.00001,.0));
      float patina=dot(n,normalize(vec3(-.34,.91,.32)));
      float stripe=.5+.5*sin(12.4*p.z+sin(28.12*p.x))*cos(14.5*p.x);
      float wet=1.-smoothstep(-4.01,-3.787,p.y);
      vec3 c=albedo*(.403+.471*max(.0,patina)+.163*stripe)*(1.-.427*wet);
      c*=mix(vec3(1.31,1.084,1.17),vec3(1.605,2.107,1.218),day);
      gl_FragColor=vec4(c+vec3(.0041,.0047,.0063)*wet*pow(max(.0,n.y),4.),1.);
   }`});
 const bank=new T.Mesh(geo,material);bank.name='West water · sedges and slate';near.add(bank);
 const trees=[],bounds=new T.Box3();
 function plant(f,q,h,spec,short=false){
    const [x,y,z]=shoal(f,q,-.062);
    const tree=treeRecord(x,y,z,h,short?'shore':'edge',.382+.186*sap(),Math.floor(sap()*4294967295));
    tree.species=spec;
    tree.tint=short?[.009,.016,.008]:[.008,.014,.012];
    buildTree(tree,null,[]);
    bounds.expandByPoint(new T.Vector3(x-h,y-.4,z-h));bounds.expandByPoint(new T.Vector3(x+h,y+h*1.29,z+h));trees.push(tree)
 }
 for(const a of [[.231,-.35,6.873,0],[.306,.092,6.13,1],[.348,-.373,4.85,0],[.427,-.51,3.16,0],[.517,-.44,2.12,1]])plant(...a);
 for(let j=0;j<48;j++){
    const u=.034+sap()*.706;
    plant(u,.732*noise(),(.347+sap()*1.78)*(1.265-u*1.24),5,true)
 }
 const tick=forestBatch(group,trees,bounds,{top:5.53,mirror:0});
 return (t,camera)=>{
   uniforms.wind.value=t;
   uniforms.day.value=scene.userData.solar?.day??0;
   const p=camera.position;
   group.visible=Math.hypot(p.x+32,p.y+2,p.z+52)*(camera.userData.lodScale||1)<215;
   if(group.visible)tick(t,camera)
 }
}

// Layered plane trees, hornbeams and narrow black poplars. The distribution
// of the leaves is grown once, then shared; no image files or fetches.
import * as T from 'three';
import {Draw,rng,mix,linear,plant,slate,bronze,oct,solid,edgeLoop,grass,frame} from './mesh.js';
import {reserveSeam} from './seam-plan.js';
import {bankHeight,pathLimit} from './reserve.js';
import {names,bark,heart,grow,whiteElm,pleached} from './street-canopy.js';
import {road,banks,link} from './layout.js';
import {atmosphere} from './light.js';
const {PI,sin,cos,floor,min,max,pow,hypot,sqrt}=Math,TAU=PI*2;
const choose=(a,x,y,t)=>[a[0]+x*cos(t),a[1]+y,a[2]+x*sin(t)];
function spray(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 let c=canvas.getContext('2d');
 const random=rng(35239);
 const edge=(X,Y,r,a,lit,f)=>{
    c.save();c.translate(X,Y);c.rotate(a);c.scale(r,r*f);
    c.fillStyle='hsl(0,0%,'+lit+'%)';
    c.beginPath();c.moveTo(0,.026);c.bezierCurveTo(.207,-.426,.683,-.259,1.033,.042);
    c.bezierCurveTo(.562,.328,.299,.439,0,0);c.closePath();c.fill();
    c.fillStyle='hsl(0,0%,'+max(12,lit-14)+'%)';
    c.beginPath();c.moveTo(.021,0);c.lineTo(1.,.042);c.bezierCurveTo(.562,.328,.299,.439,.021,0);c.fill();c.restore()
 };
 c.lineCap='round';
 function shoot(x,y,a,r,n,w){
    const t=6+floor(random()*3);
    for(let i=0;i<t;i++){
       a+=(random()-.5)*.709;
       const b=r/t*(.974+.197*random());
       let X=x+cos(a)*b,Y=y+sin(a)*b;
       c.strokeStyle='#696968';c.lineWidth=w*(1.-.64*i/t);
       c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
       const v=a+(i%2?-1:1)*(.58+random()*.783);
       if(n&&i%2===0)shoot(X,Y,v,r*(.354+random()*.142),n-1,w*.433);
       if(i>0){const l=38+random()*58;
          edge(X,Y,12+random()*15,v,l,1.1);
          if(!n&&i>2)edge(x,y,9+random()*17,v+PI*.91,l*.934,.893)
       }
       x=X;y=Y
    }
 }
 for(let i=0;i<10;i++)shoot(256,263,TAU*(i+.27*random())/10,141+random()*29,2,5.74);
 const tx=new T.CanvasTexture(canvas);tx.anisotropy=4;tx.needsUpdate=true;return tx
}
const vertex=`
#include <common>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
attribute vec3 tint;
attribute vec2 style;
varying vec2 st;
varying vec3 shade,nl,wp;
varying float local,terrace;
uniform float wavePhase,wind;
void main(){
  vec4 worldPosition=modelMatrix*instanceMatrix*vec4(position,1.);
  vec3 v=worldPosition.xyz;
  float lift=smoothstep(1.93,10.3,position.y);
  float phase=.493*v.x+.327*v.z+.192*v.y;
  float ripple=.37*sin(1.063*wavePhase+phase)+.633*sin(1.604*wavePhase+phase*.683);
  worldPosition.xz+=min(7.,wind)*vec2(.0273,.0118)*lift*ripple;
  worldPosition.y+=.0631*lift*sin(5.02*wavePhase+phase*6.23);
  wp=worldPosition.xyz;st=uv;shade=tint*instanceColor;
  terrace=instanceMatrix[3].y>110.?1.-smoothstep(1.,11.,position.y):0.;
  nl=normalize(mat3(instanceMatrix)*normal);local=style.y;
  vec3 transformedNormal=normalize(mat3(viewMatrix)*nl);
  gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #include <shadowmap_vertex>
  #include <logdepthbuf_vertex>
}
`;
const frag=atmosphere+`
#include <common>
#include <packing>
#include <shadowmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
uniform bool receiveShadow;
#include <shadowmask_pars_fragment>
uniform sampler2D leaf;
varying vec2 st;
varying vec3 shade,nl,wp;
varying float local,terrace;
void main(){
  vec4 col=texture2D(leaf,st);
  float dist=length(cameraPosition-wp);
  if(col.a < .342-.121*smoothstep(18.,170.,dist))discard;
  #include <logdepthbuf_fragment>
  float sun=max(0.,dot(nl,ray)*.74+.26);
  vec3 V=normalize(wp-cameraPosition);
  float rim=pow(sat(dot(V,ray)),4.2);
  float internal=.38+.716*local;
  float v=1.;
  if(dist<134.&&cameraPosition.y>=0.)v=getShadowMask();
  vec3 ambientLeaf=ambient*(.233+.107*nl.y)*internal;
  #ifdef LINN_REACH
  v*=skyShade(wp.xz);
  #endif
  vec3 glow=sunlight*(.19+.35*sun)*(.33+.67*v)*internal;
  glow+=rim*vec3(.71,1.,.41)*sunlight*(.34+.63*local)*v;
  vec3 c=shade*(.207+col.r*col.r*1.147)*(glow+ambientLeaf+airFlash);
  if(terrace>0.){
     float t=mod(timeLocal,1440.);
     float on=smoothstep(1035.,1039.,t)*(1.-smoothstep(1346.,1350.,t));
     c+=shade*(.44+col.r)*vec3(1.,.704,.277)*terrace*.891*on*(lamps+.051);
  }
  gl_FragColor=vec4(aerial(c,V,dist,(wp.y+cameraPosition.y)*.5),1.);
}
`;
function foliage(p){
 const map=spray();
 const lit=new T.ShaderMaterial({
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.lights),...p.io,leaf:{value:map}},side:T.DoubleSide,lights:true,
    vertexShader:vertex,fragmentShader:frag
 });
 const shadow=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map,side:T.DoubleSide,alphaTest:.324});
 return {lit,shadow}
}
function stock(mode,cheaper,grove=false){
 const tree=new Draw('Linden · limbs'),green=new Draw('Linden · crown');
 const draw=rng(47+mode*1341),r=rng(2413+mode*534),high=mode===1,broad=mode===0,tall=high?1.298:1.;
 function card(P,azimuth,elev,diam,v,m,aspect=1){
    const u=cos(azimuth),w=sin(azimuth),a=cos(elev),b=sin(elev),R=diam*.5;
    const c=(i,j)=>[P[0]+R*(i*u*aspect+j*b*w),P[1]+R*a*j,P[2]+R*(i*w*aspect-j*b*u)];
    const Np=green.n.length;
    green.polygon([c(-1,-1),c(1,-1),c(1,1),c(-1,1)],v,plant,m,[[0,0],[1,0],[1,1],[0,1]]);
    const q=[P[0]*.736+u*.861,P[1]-(heart[mode]||6.591*tall)+.846+b*.931,P[2]*.74-w*.831];
    const n=max(.0001,hypot(...q));
    for(let j=Np;j<green.n.length;j++)green.n[j]=q[(j-Np)%3]/n;
 }
 if(mode>=whiteElm)return grow(mode,tree,green,card,cheaper,grove);
 if(mode===3){
    // Pollarded willows. Trace the uprights out into low arches, then
    // hang narrow sprays under each tip. The same foliage pass bends and
    // lights them in the wind as the rest of the quay.
    tree.pin([0,0,0],[.159,2.69,.142],.346,0x594a38,bark,9,.245);
    for(let i=0;i<21;i++){
       const a=i*2.399+.281*r(),t=i/20;
       const radius=(3.6+.63*r())*(1-.658*t);
       const H=5.47+t*3.291+.767*r();
       const base=[.159,2.592,.142],mid=choose(base,radius*.485,1.491+t*2.43,a);
       const tip=[radius*cos(a),H,radius*sin(a)];
       if(!cheaper){
          tree.pin(base,mid,.127,0x574638,bark,6,.083);
          tree.pin(mid,tip,.086,0x60523e,bark,5,.034)
       }
       for(let j=0;j<7;j++){
          const x=j/6,angle=a+1.74*(j%2?1:-1);
          const fork=mid.map((v,k)=>v+(tip[k]-v)*(.31+.72*x));
          const pos=choose(fork,.367+.777*r(),.513+.799*r(),angle);
          if(!cheaper)tree.pin(fork,pos,.037,0x665440,bark,5,.008);
          for(let u=0;u<(grove?1:cheaper?2:4);u++){
             if(grove&&j%2===0)continue;
             const size=grove?3.69:cheaper?2.49:1.9;
             const tint=linear(0x6d873f,.53+.61*draw()+.24*t);
             card(choose(pos,.683*draw(),draw()*.7-.484,draw()*TAU),draw()*TAU,2.21*draw()-.937,size,tint,.47+t*.33)
          }
          if(j<2||grove)continue;
          const len=1.391+r()*2.042;
          for(let k=0;k<(cheaper?1:4);k++){
             const theta=a+(draw()-.5)*.97;
             const hanging=choose(pos,.246+draw()*.733,-len*.436+(draw()-.5)*.43,theta);
             card(hanging,theta+PI*.5,.097+.176*draw(),len*1.27,linear(0x7e9b49,.567+.573*draw()),.366+t*.32,cheaper?.349:.159)
          }
       }
    }
    return {tree:tree.geometry(),green:green.geometry()}
 }
 const trunk=[[0,0,0],[.052,.377,.093],[.056,2.105,-.061],[-.162,3.26,-.053],[.217,4.49,.098],[.237,6.635,.226],[-.364,8.593,.252],[.14,10.771,.074]];
 const radius=[.503,.353,.271,.254,.207,.14,.083,.019];
 for(let j=0;j<trunk.length-1;j++){
    const pt=i=>[trunk[i][0],trunk[i][1]*tall,trunk[i][2]];
    if(cheaper&&j>3)continue;
    tree.pin(pt(j),pt(j+1),radius[j],j%3===0?0x604b39:0x574434,bark,cheaper?4:9,radius[j+1])
 }
 if(!cheaper)for(let j=0;j<7;j++){
    const v=j*TAU/7;
    tree.pin(choose([0,0,0],.141,.81,v),choose([0,0,0],.913,-.047,v),.221,0x584735,bark,6,.092)
 }
 for(let j=0;j<(high?18:15);j++){
    const u=j/(high?17:14),a=j*2.399+.37*r(),base=tall*(2.953+(high?5.834:4.913)*u);
    const width=(.91+.25*r())*(high?1.373:4.13)*pow(.043+sin((.326+.641*u)*PI),.73);
    const mid=choose([0,base,0],width*(.32+.13*r()),1.106+.23*r(),a);
    const tip=choose([0,base,0],width,(1.347+1.446*r()+u*.986)*tall,a+.206*(r()-.5));
    if(!cheaper){
       tree.pin([0,base,0],mid,.149-.049*u,0x614935,bark,7,.111-.041*u);
       tree.pin(mid,tip,.111-.041*u,0x715847,bark,6,.024)
    }
    for(let i=0;i<5;i++){
       const d=i/5,angle=a+(.47+r()*.647)*(i%2?1:-1);
       const k=mid.map((v,j)=>v+(tip[j]-v)*d);
       const pos=choose(k,(high?.39:.76)+(.18+r()*(high?.6:1.09)),r()*1.683-.014,angle);
       if(!cheaper)tree.pin(k,pos,.051-.02*d,0x5c4435,bark,5,.013);
       const e=(pos[1]/tall-3.1)/8.;
       if(grove){
           // Far groups keep the gaps between crowns. Vary the tilt so
           // the same canopy works from the hill and the tower's roof.
           if(i<2)continue;
           const w=high?2.93:4.32,dim=w*(.817+draw()*.381);
           const tint=linear(high?0x465e33:broad?0x516c36:0x476831,(.754+.571*e)*(.718+draw()*.535));
           const pos0=choose(pos,(high?.33:.67)*draw(),.681*draw()-.43,TAU*draw());
           if(i===3||i===2&&j%2===0)card(pos0,a+1.43+(draw()-.5)*1.141,i===2?.98+draw()*.417:draw()*.786-.414,dim,tint,.128+.628*e+.23*d)
        }else if(!cheaper||i%2===1){
          for(let l=0;l<(cheaper?2:6);l++){
             let tint=(high?0x4a6627:broad?0x5b7a31:0x577438);
             const z=linear(tint,(.56+.617*e)*(.718+draw()*.592));
             const P=choose(pos,(high?.43:.828)*draw(),draw()*1.417-.664,TAU*draw());
             card(P,TAU*draw(),(draw()-.5)*2.873,(high?.837:1)*(cheaper?3.797:2.166)*(.779+draw()*.653),z,min(1,max(0,.128+.628*e+.23*d)))
          }
       }
    }
 }
 return {tree:tree.geometry(),green:green.geometry()}
}
// Beyond the point where individual leaves are smaller than a pixel the
// crown is drawn as an irregular solid. Its silhouette, tint and footprint
// stay at the same world coordinate through the change of detail.
function distantStock(id){
 const g=new Draw('Linn · treetops'),R=rng(78443+id*414);
 const slender=id===1,scale=slender?1.286:1.;
 const n=slender?5:7;
 const C=slender?0x455e34:id===0?0x4c692c:0x567035;
 const h=11.59*scale;
 let rings=[];
 for(let [y,w] of [[.31,.54],[.6,1],[.884,.683]]) {
    let P=[];
    for(let j=0;j<n;j++){
       const a=TAU*(j+.246*R())/n;
       const s=(.861+.28*R())*w*(slender?2.123:5.17);
       P.push([s*cos(a),h*(y+.146*(R()-.5)),s*sin(a)])
    }
    rings.push(P)
 }
 const top=[.871*R()-.44,h*1.037,.827*R()-.427],bottom=[0,h*.185,0];
 for(let i=0;i<n;i++){
    const j=(i+1)%n;
    for(let k=0;k<4;k++){
       const P=rings[k-1],Q=rings[k];
       const c=linear(C,(.234+.213*k)*(.83+R()*.39));
       g.polygon(k===0?[bottom,Q[i],Q[j]]:k===3?[P[i],top,P[j]]:[P[i],Q[i],Q[j],P[j]],c,plant);
       const t=g.n.length-(k===0||k===3?3:4)*3;
       // Smooth the crown without making its shape spherical.
       for(let m=t;m<g.n.length;m+=3){
          const x=g.p[m],y=(g.p[m+1]/h-.576)*(slender?4.066:10.101),z=g.p[m+2];
          const u=.76/max(.1,hypot(x,y,z));
          g.n[m]=g.n[m]*.24+x*u;g.n[m+1]=g.n[m+1]*.24+y*u;g.n[m+2]=g.n[m+2]*.24+z*u
       }
    }
 }
 const B=j=>[.327*cos(TAU*j/3),-.04,.327*sin(TAU*j/3)];
 for(let j=0;j<3;j++){
    const a=B(j),b=B(j+1),lift=([x,y,z])=>[x*.468,h*.42,z*.468];
    g.polygon([a,lift(a),lift(b),b],0x524334,bark)
 }
 return {tree:g.geometry()}
}
function treesInRange(p,data,materials){
 const units=[];
 const tmp=new T.Color(),pos=new T.Vector3(0,-1e4,0);
 // A shared pool for each tree species and distance. The renderer uses a
 // bounded number of draws even with thousands of trees on the meadows.
 function batch(id,dial,stock,limit){
    const objects=[];
    for(let type of ['tree','green']){
       if(!stock[type])continue;
       const leaf=type==='green',color=leaf||dial===2;
       const o=new T.InstancedMesh(stock[type],leaf?materials.lit:p.wall,limit);
       o.instanceMatrix.setUsage(T.DynamicDrawUsage);
       if(color){o.setColorAt(0,tmp);o.instanceColor.setUsage(T.DynamicDrawUsage)}
       o.name=names[id]+' · '+dial+' '+type;
       o.count=0;o.frustumCulled=false;
       o.castShadow=dial===0;o.receiveShadow=dial<2;
       if(leaf)o.customDepthMaterial=materials.shadow;
       o.layers.enable(2);p.scene.add(o);
       objects.push(o)
    }
    return {limit,objects}
 }
 for(let id=0;id<names.length;id++){
    const group=data.filter(v=>v.id===id),n=group.length;
    if(!n)continue;
    const levels=[batch(id,0,stock(id,false),min(n,137)),batch(id,1,stock(id,true),min(n,755)),batch(id,2,reachStudy||id>=whiteElm?stock(id,true,true):distantStock(id),n)];
    units.push({group,levels})
 }
 // Fit both the direct view and its reflection. A loose margin keeps
 // screen-edge trees and near shadow casters stable between updates.
 const sight=new T.Frustum(),vp=new T.Matrix4(),rotation=new T.Quaternion();
 let last=-1,ext=-1,tilt=0,hor=0;
 const out=(x,y,z,r)=>{
    for(let i=0;i<4;i++){
       const h=sight.planes[i],n=h.normal;
       if(n.x*x+n.y*y+n.z*z+h.constant < -r)return true
    }
    return false
 };
 p.ticks.push((q,t,quality)=>{
    const point=p.camera.position;
    const cam=p.camera,M=cam.projectionMatrix.elements;
    if(quality===last&&point.distanceToSquared(pos)<23.04&&Math.abs(rotation.dot(cam.quaternion))>.99972&&Math.abs(M[5]-ext)<.019&&Math.abs(M[9]-tilt)<.023&&Math.abs(M[0]-hor)<.017)return;
    rotation.copy(cam.quaternion);ext=M[5];tilt=M[9];hor=M[0];
    sight.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    pos.copy(point);last=quality;
    const high=quality>1?88:quality?71:55,med=quality>1?277:quality?212:177;
    // Keep the silhouette of individual branches across both small bays.
    // Aerial and city views retain the original canopy budget.
    const headland=pos.z<(reachStudy?-1812:-3037)&&pos.z>-4891&&Math.abs(pos.x+2672)<(reachStudy?2516:1327)&&pos.y<274;
    const middle=headland?(quality>1?607:quality?484:327):med;
    const far=(pos.y>235?4570:quality>1?3510:2340)**2;
    for(let {group,levels}of units){
       for(let B of levels)B.n=0;
       for(let v of group){
          const dx=v.x-pos.x,dz=v.z-pos.z,dy=v.y+7*v.m-pos.y;
          const d=dx*dx+dy*dy+dz*dz;
          if(d>far)continue;
          if(d>232*232){
             const guard=31+.108*Math.sqrt(d),y=v.y+7*v.m;
             if(out(v.x,y,v.z,guard)&&out(v.x,-y,v.z,guard))continue
          }
          const s=.64+.36*min(1.36,v.m);
          let k=d<(s*high)**2?0:d<(s*middle)**2?1:2;
          let b=levels[k];while(b.n===b.limit&&k<2)b=levels[++k];
          for(let o of b.objects){
             o.setMatrixAt(b.n,v.matrix);if(o.instanceColor)o.setColorAt(b.n,v.color)
          }
          b.n++
       }
       for(let B of levels)for(let o of B.objects){
          o.visible=!!B.n;o.count=B.n;
          if(!B.n)continue;
          for(let a of [o.instanceMatrix,o.instanceColor])if(a){
             a.clearUpdateRanges();a.addUpdateRange(0,B.n*a.itemSize);a.needsUpdate=true
          }
       }
    }
 });
 p.totals.arbors=data.length;
 p.treeUnits=units
}
import {reachStudy} from './wind/edition.js';
import {verge} from './reach/path.js';
export function arboretum(p){
 const materials=foliage(p),data=[],terraces=[];
 const temp=new T.Object3D(),c=new T.Color();
 function add(x,z,m=1,id=0,y=road,light=1,spread=1,rotation,raised=false){
    if(reachStudy&&!p.seam&&reserveSeam(x,z))return;
    if(reachStudy&&z<-1827&&p.groundAt){
       const surface=p.groundAt(x,z);
       if(surface==null||surface<.53||surface<2.29&&x>banks(z)[1]&&z< -2227&&x<103)return;
       y=surface-.144
    }
    if(reachStudy&&z< -1820&&verge(x,z)<(z< -3640?1.33:2.98)+m*1.34)return;
    if(x<-101&&y===road&&x<banks(z)[0]){
       if(pathLimit(x,z))return;
       y=bankHeight(x,z);if(y<1.293)return
    }
    const a=rotation??cos(x+z*.726)*9.13;
    temp.position.set(x,y,z);temp.rotation.y=a;
    const fixed=id===pleached?0:id===whiteElm?.044:null;
    temp.scale.set(m*spread*(1.+(fixed??.13)*sin(x)),m,m*spread*(1.+(fixed??.124)*cos(z)));
    temp.updateMatrix();
    c.setHex([0xfff7be,0xd1f7ee,0xeffcff,0xf9ffa7,0xe3ffc8,0xccede4,0xeeffe7][Math.abs(floor(x*563))%7]);
    c.multiplyScalar(light*(.81+.39*(.5+.5*sin(x*z))));
    const trunk={x,z,y,id,m,matrix:temp.matrix.clone(),color:c.clone()};
    // Trees planted high up should not mark the street map or block walkers.
    if(raised){terraces.push(trunk);return}
    data.push(trunk);
    if(m>.27)p.props.push({x,z,r:m*.314+.092})
 }
 function finish(){
    treesInRange(p,data.concat(terraces),materials)
 }
 const terrace=(x,z,m,id,y,l,s,a)=>add(x,z,m,id,y,l,s,a,true);
 return {add,finish,data,terraces,terrace}
}
export function promenade(p){
 const tree=p.elm.add,g=new Draw('The green · orchard meadows'),R=rng(41693);
 // Left bank park. Leave the silhouette of the needle and the foreground
 // towers at the bend; the alders thin out near the stone bridge.
 let edge=-107;
 for(let j=0;j<192;j++){
    const z=-j*2.365-5,a=banks(z)[0],b=banks(z-2.365)[0],width=j<38?9.64:5.02;
    const pt=(x,z,q)=>[x-q,road+.07,z];
    // Grass shares the floodplain base. The old rectangular lawn was visible from the tower.
    if(j%2===0){
       const t=(.83+.566*R())*(j<62?.57:.944)*(j>=89?.248:j>73?.362:j>57?.573:j>42?.819:.966);
       // Preserve the tip of the inner bank. The grove starts behind it,
       // leaving the stone walk and a few low trees against the water.
       const sweep=Math.sin(PI*max(0,min(1,(j-31)/137)));
       const point=a-Math.max(width+R()*6+18.72*sweep*sweep,j>=53&&j<190?14.6:0);
       // Break the row where the near bank grazes the line of sight to
       // the bridge. A few low flowering trees mark the start of the bend.
       if(j<73||j>168&&j%6===0||j>=73&&j<164&&j%10===0){
          const willow=j>=38&&j<=56&&j%6===2;
          tree(point,z,willow?1.047+.086*cos(j):t,willow?3:j>108?2:0,road,willow?1:.71)
       }
       if(j%4===0&&j<88||j<61){
          tree(a-width-14-R()*6-18*sweep,z-3.146,(.806+R()*.653)*(1.-.365*sweep)*(j<62?.522:.716),2);
          if(j%6===0)tree(a-width-22-R()*7,z-1.717,.533+.228*R(),1)
       }
    }
 }
 for(let i=0;i<157;i++){
    const z=R()*178,x=-161-R()*326;
    tree(x,z,.937+.933*R(),i%4===0?1:0,road,.772)
 }
 for(let i=0;i<28;i++){
    const z=-24.6-i*15.038,x=banks(z)[1]+4.459;
    if(![7,8,15,17,19,20,21,23,24,25,26,27].includes(i)){
       const seed=R(),willow=[5,6,9,10].includes(i);
       tree(x,z,willow?1.028+.176*seed:.503+.376*seed,willow?3:i%6===1?1:0,road,willow?1.033:1,willow?.841:1);
       const h=oct(x,z,4.812,5.234,.628);
       solid(g,h,road,road+.156,0x846d53,slate,0x5a6638);
       edgeLoop(g,h,road+.161,.174,.32,0xb8ab93,slate)
    }
 }
 for(let x=-145;x<101;x+=14.93){
    if(x<-101||x>101){
       const z=16.424;
       tree(x,z,1.039+.411*R());
       const h=oct(x,z,4.42,4.42,.745);
       solid(g,h,road,road+.143,0x60503f,slate,0x564d34);
       edgeLoop(g,h,road+.158,.128,.269,0xb39878,slate)
    }
 }
 p.add(g,{role:'orchard'})
}

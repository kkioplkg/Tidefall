import * as T from 'three';
import {cutBase,onFlightLane,hasCabin} from './south-frontage.js';
import {createStorefronts} from './shops.js';
import {supper} from './supper.js';
import {makeShopGraphics,tenants,tenancies} from './shops-art.js';

// Metallic cladding, shop fittings and office windows share a single
// instanced material. Instance colour encodes a finish or a facade seed.
function cityMaterial(illumination) {
  return new T.ShaderMaterial({
    fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),spill:{value:illumination}},
    vertexShader:`
      varying vec3 wp, n, paint;
      varying vec2 uvM, wh;
      #include <fog_pars_vertex>
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        wp=p.xyz;
        vec3 dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
        wh=vec2(abs(normal.x)>.5?dim.z:dim.x,abs(normal.y)>.5?dim.z:dim.y);
        uvM=uv*wh;
        paint=instanceColor;
        vec4 mvPosition=viewMatrix*p;
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader:`
      varying vec3 wp,n,paint;
      varying vec2 uvM,wh;
      uniform sampler2D spill;
      #include <fog_pars_fragment>
      float h(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float rect(vec2 p,vec2 dim,vec2 aa) {
        vec2 t=1.-smoothstep(dim-aa,dim+aa,abs(p));return t.x*t.y;
      }
      void main(){
        vec3 eye=cameraPosition-wp;
        float d=length(eye);
        float fres=1.-min(1.,abs(dot(eye/d,n)));
        float incidence=clamp(.46+dot(n,vec3(-.16,.42,-.17)),.1,1.);
        vec3 glow=texture2D(spill,(wp.xz+vec2(192.,36.))/vec2(384.,192.)*vec2(1.,-1.)+vec2(0.,1.)).rgb;
        glow*=smoothstep(-.6,.9,wp.y)*(1.-smoothstep(5.,19.,wp.y));
        vec3 c=paint*incidence;
        vec2 aa=max(vec2(.0001),fwidth(uvM));
        vec2 closest=min(uvM,wh-uvM);
        float edge=1.-smoothstep(.004,.024+aa.x,min(closest.x,closest.y));
        float grain=h(floor(uvM*33.))-.5;
        if(paint.r>=2.){
          float seed=paint.r*73.;
          vec3 stone=mix(vec3(.017,.021,.041),vec3(.09,.076,.088),paint.g);
          c=stone*incidence;
          if(abs(n.y)<.5) {
            vec2 cell=wh/max(vec2(1.),floor(wh/vec2(1.35+paint.b*.8,3.23)+.5));
            vec2 coords=uvM/cell;
            vec2 idx=floor(coords),q=fract(coords)-.5;
            vec2 wAA=max(vec2(.0007),aa/cell);
            float group=h(vec2(floor(idx.x/3.)+seed,idx.y));
            float pick=h(idx+seed);
            float rnd=h(idx+seed*1.93);
            float facade=h(vec2(floor(uvM.x/.44),seed));
            float panel=.81+.23*h(vec2(floor(uvM.x/2.8),idx.y))+.08*facade;
            c*=panel;
            vec2 aperture=vec2(.43-.15*paint.g,.39-.115*paint.g);
            float opening=rect(q,aperture,wAA);
            float inner=rect(q+vec2(.016,.014),aperture-vec2(.03,.016),wAA);
            c*=1.-.73*opening;
            float light=smoothstep(.565,.727,.6*group+.4*pick);
            vec3 tint=mix(vec3(.23,.5,1.),vec3(1.,.51,.22),smoothstep(.32,.73,h(idx+seed*4.)*.26+group*.32+paint.b*.42));
            vec3 glass=vec3(.008,.012,.026)+vec3(.009,.012,.028)*sin(wp.y*.6+wp.x*.04);
            glass+=vec3(.028,.031,.066)*fres*fres;
            float slats=.84+.15*sin(q.y*140.)*(1.-smoothstep(.015,.05,wAA.y));
            float blind=step(q.y,.23-rnd*.47);
            float desk=1.-.78*rect(q+vec2(.23-pick*.42,.31),vec2(.16,.15*rnd+.04),wAA);
            float strip=rect(q-vec2(.0,.18),vec2(.19,.018),wAA);
            float frame=1.-.9*rect(vec2(q.x,0.),vec2(.009,1.),wAA);
            float strength=.21+.73*rnd*rnd;
            glass+=tint*light*desk*strength*(.44+q.y*.36+strip*1.3)*mix(.35*slats,1.,blind);
            c+=glass*inner*frame;
            c+=vec3(.023,.026,.038)*smoothstep(.25,.5,-q.y);
            c*=mix(.43,1.,smoothstep(.0,.24,closest.x));
            c+=vec3(.022,.018,.036)*smoothstep(8.,90.,wp.y);
          }
        } else {
          c*=1.+.24*grain*(1.-smoothstep(.02,.09,aa.x));
          c+=vec3(.010,.012,.025)*pow(fres,3.);
        }
        c+=edge*vec3(.012,.014,.02)*(.32+incidence);
        c+=glow*(.055+.17*fres*fres+.08*incidence);
        c*=.35+.65*smoothstep(.0,.7,wp.y);
        if(paint.r<2.) {
          float grime=.78+.18*h(floor(wp.xz*6.))
            +.09*sin(wp.y*3.6+.78*h(floor(wp.xz*5.)));
          c*=grime;
        }
        float m=max(0.,d-9.),up=smoothstep(5.,98.,wp.y),depth=.00057*m+.176*(1.-exp(-m*.0189));
        c=mix(mix(mix(vec3(.043,.022,.059),vec3(.077,.063,.131),up),vec3(.044,.024,.038)+.007*up,smoothstep(97.,415.,d)),c,exp(-depth));
        gl_FragColor=vec4(c,1.);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

export function buildStreets(scene,block) {
  scene.userData.towers=[];
  scene.userData.podiums=[];
  const booths=scene.userData.cabins=[];
  let seed=8791;
  const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const pick=list=>list[Math.floor(random()*list.length)];
  const root=new T.Group();root.name='南岸 · 街区';scene.add(root);
  const {map,art}=makeShopGraphics();
  scene.userData.shops=[];
  const shops=createStorefronts(scene,root,block,map,art);
  const bake=document.createElement('canvas');bake.width=1536;bake.height=768;
  const bg=bake.getContext('2d');
  bg.fillStyle='#02020a';bg.fillRect(0,0,bake.width,bake.height);
  bg.globalCompositeOperation='lighter';
  function light(x,z,r,hue,power=.64){
    const u=(x+192)*4,v=(z+36)*4,R=r*4;
    const grad=bg.createRadialGradient(u,v,0,u,v,R);
    grad.addColorStop(0,hue);grad.addColorStop(.5,hue+'55');grad.addColorStop(1,hue+'00');
    bg.fillStyle=grad;bg.globalAlpha=power;bg.fillRect(u-R,v-R,2*R,2*R);
  }
  const irradiance=new T.CanvasTexture(bake);
  irradiance.colorSpace=T.SRGBColorSpace;
  scene.userData.spill=irradiance;
  const shell=cityMaterial(irradiance);
  const neon=new T.MeshBasicMaterial();
  const smokeGlass=new T.MeshBasicMaterial({transparent:true,opacity:.071,depthWrite:false,blending:T.AdditiveBlending});
  const signMat=new T.MeshBasicMaterial({map,vertexColors:true,alphaTest:.24});
  const cube=new T.BoxGeometry(),pole=new T.CylinderGeometry(.5,.5,1,8),orb=new T.SphereGeometry(.5,10,7);
  const dark='#151624',rail='#444355',steel='#697080',wall='#353140',black='#080a10';
  const cold='#79ddff',white='#e0f5ff',hot='#ff8342',red='#ff493a',gold='#ffc978',violet='#bd8afb';
  const pos=new T.Vector3(),dir=new T.Vector3(),up=new T.Vector3(0,1,0),scale=new T.Vector3(),q=new T.Quaternion(),m=new T.Matrix4();
  const batches=new Map(),decals={p:[],uv:[],c:[]},shades=new Map();
  const colour=v=>{
    if(v?.isColor)return v;
    if(!shades.has(v))shades.set(v,new T.Color(v));
    return shades.get(v);
  };
  function shape(x,y,z,sx,sy,sz,color,intensity=0,rotation=null,kind=0){
    const zone=(kind===0 && Math.abs(x)<155 && z<130)?1+Math.floor((x+155)/78)+(z>64?4:0):0;
    const mode=(intensity<0)?2:(intensity>0?1:0);
    const key=100*kind+10*mode+zone;
    if(!batches.has(key))batches.set(key,{kind,mode,matrices:[],colors:[]});
    const b=batches.get(key);
    m.compose(pos.set(x,y,z),rotation||q.identity(),scale.set(sx,sy,sz));
    m.toArray(b.matrices,b.matrices.length);
    const tint=colour(color),power=intensity>0?intensity:1;
    b.colors.push(tint.r*power,tint.g*power,tint.b*power);
  }
  const box=shape;
  function rod(x,y,z,x2,y2,z2,r,col,power=0,square=false){
    dir.set(x2-x,y2-y,z2-z);const length=dir.length();
    if(length<.001)return;
    q.setFromUnitVectors(up,dir.normalize());
    shape((x+x2)/2,(y+y2)/2,(z+z2)/2,r,length,r,col,power,q,square?0:1);
  }
  function billboard(cx,y,cz,nx,nz,w,h,id,power=1){
    const [u0,v0,u1,v1]=art[id];
    const wx=w*nz*.5,wz=-w*nx*.5;
    for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
      decals.p.push(cx+wx*i,y+j*h*.5,cz+wz*i);
      decals.uv.push(i<0?u0:u1,j<0?v0:v1);
      decals.c.push(power,power,power);
    }
  }
  // Local U is screen-right when facing the wall. D points out to the road.
  function front(x,z,nx,nz){
    const X=(u,d)=>x+nz*u+nx*d,Z=(u,d)=>z-nx*u+nz*d;
    function b(u,y,d,w,h,t,c,p=0){
      box(X(u,d),y,Z(u,d),nx?t:w,h,nx?w:t,c,p);
    }
    function sign(u,y,d,w,h,id,p=1){billboard(X(u,d),y,Z(u,d),nx,nz,w,h,id,p)}
    function pipe(u,y,d,u2,y2,d2,r,c,p=0){
      rod(X(u,d),y,Z(u,d),X(u2,d2),y2,Z(u2,d2),r,c,p);
    }
    function cross(u,y,d,w,h,t,id,c,p){
      b(u,y+h*.52,d,t,.057,w+.11,dark);
      for(const side of [-1,1])billboard(X(u+side*(t*.5+.009),d),y,Z(u+side*(t*.5+.009),d),nz*side,-nx*side,w,h,id,p);
      b(u,y+h*.52,d*.5,.081,.089,d,steel);
      b(u,y+h*.47,d+w*.31,.037,.16,.069,c,.64);
    }
    return {X,Z,b,sign,pipe,cross,x,z,nx,nz};
  }

  // The sculpted civic buildings use their own structural envelopes above
  // the existing shops. Keep the procedural neighbourhood seed identical.
  const sculpted=new Set([1,3,4,5,6,7,8,10,13,14,15,16,19,24,25,26]);
  function tower(x,z,w,d,bottom,height,core=false){
    const underpass=core && Math.abs(x)===166 && (z===49||z===71);
    const base=underpass?20:bottom;
    const bespoke=sculpted.has(scene.userData.towers.length);
    const towerData={x,z,w,d,bottom:base,height:height+bottom-base,core,add:0,bespoke};
    scene.userData.towers.push(towerData);
    const finish=new T.Color(2+random(),random(),random());
    const tip=bottom+height,accent=pick([gold,cold,white,violet,hot]);
    const add=height>29?5+random()*height*.41:0;
    const sides=add?[random()<.57,random()<.57]:[];
    const rodLen=add?4+random()*11:0;
    const line=!add&&random()<.5;
    towerData.add=add;
    if(bespoke){
      if(core&&x===0&&z===143){
        // The check-in counter stays on the ground. Above its ceiling
        // the international concourse extends all the way to the apron.
        box(x,6.445,z,w,3.01,d,finish);
        box(x,23.58,z,w,.84,d,finish);
      }
      else if(core)box(x,12,z,w,24,d,finish);
      return;
    }
    box(x,(base+tip)/2,z,w,tip-base,d,finish);
    box(x,tip,z,w+.33,.48,d+.33,dark);
    box(x,tip+1.4,z,w*.53,3,d*.41,rail);
    if(!core){
      for(const side of [-1,1]){
        box(x+side*w*.5,bottom+height*.5,z-d*.35,.48,height,.87,wall);
        box(x+w*.23,bottom+height*.5,z+side*d*.5,.45,height,.36,dark);
      }
    }
    if(height>29){
      box(x-w*.10,tip+add*.5,z,w*.64,add,d*.74,finish);
      box(x-w*.10,tip+add,z,w*.67,.77,d*.78,rail);
      for(const side of [-1,1]){
        box(x-w*.10,tip-.7,z+d*.5*side,w*.74,.075,.062,accent,.74);
        if(sides[side<0?0:1])box(x-w*.42,tip+add*.5,z+side*d*.37,.088,add,.088,accent,.86);
      }
      box(x,tip+add+rodLen*.5,z,.18,rodLen,.18,steel);
      box(x,tip+add+rodLen,z,.3,.32,.3,red,4);
    }else{
      for(let i=0;i<3;i++)box(x-w*.36,tip+.9,z+(i-1)*2.3,1.6,2,1.3,steel);
      if(line)box(x,tip-.45,z-d*.5,w*.95,.075,.075,accent,.96);
    }
  }

  const trades=[0,1,6,0,2,6,5,3,4,0,4,1,2,5,4,1,4,1,6,0,3,0,3,6,1,0,3,6,3,5,0,3];
  const mutedShop={b(){},sign(){},pipe(){},cross(){}};
  function retail(face,u,w,id,detail) {
    const {X,Z}=face;
    // Retain the street generator's random sequence and upper-level
    // services. Only the ground-floor shop and its old light are replaced.
    const replace=(Math.abs(face.x)===9&&face.z>75&&Z(u,0)>95.31)||
      (face.z>114&&face.z<115&&Math.abs(X(u,0))<19)||
      (face.x===0&&face.z===130);
    const {b,sign,pipe,cross}=replace?mutedShop:face;
    const hue=tenants[id][2],rim=pick([wall,rail,dark,'#543647']);
    const half=w*.5;
    const closed=random()<(detail ? .105 : .25);
    const bright=id%5===1 ? 1.1 : 1.53;
    const fixture=pick([white,gold,hue]);
    b(u,2.48,.105,w-.045,4.97,.27,rim);
    b(u,.145,.41,w-.03,.28,.85,steel);
    b(u,4.91,.47,w-.01,.24,.98,dark);
    b(u-half+.13,2.46,.39,.24,4.92,.46,dark);
    b(u+half-.1,2.4,.38,.18,4.8,.47,rail);
    if(closed) {
      b(u,1.63,.28,w-.62,2.82,.13,rail);
      for(let j=0;j<14;j++)b(u,.32+j*.194,.36,w-.62,.028,.04,dark);
      const p=u+half-1.72;
      sign(p,1.56,.408,1.11,1.92,'p'+id%8,.35);
      sign(p-.93,1.31,.401,.58,1.04,'p'+(id+2)%8,.41);
    }else{
      const lamp=(id%2===0?gold:white);
      // Full-depth exterior frames, the shop is visible behind glass.
      sign(u,1.66,.254,w-.55,2.83,'s'+trades[id],detail ? .66 : .43);
      b(u,.59,.46,w-.69,.54,.39,dark);
      b(u,.88,.46,w-.69,.054,.45,steel);
      b(u,2.97,.45,w-1.12,.048,.14,lamp,1.6);
      if(detail) {
        const j=u+half-1.39;
        b(j,1.6,.43,1.58,2.72,.34,black);
        sign(j,1.7,.618,1.28,2.2,'p'+(id%8),.71);
        b(u-half+1.35,1.58,.48,1.68,2.68,.09,wall);
        b(u-half+1.35,1.87,.546,1.46,1.86,.03,dark);
        b(u-half+1.93,1.42,.61,.04,.57,.13,steel);
        sign(u-half+1.35,2.16,.578,1.07,.29,'h'+id,.64);
        b(u,1.66,.66,w-.5,2.84,.018,'#87bded',-1);
        for(let j=0;j<5;j++)b(u+(j-2)*(w-.62)*.25,1.65,.688,.067,2.84,.075,dark);
        b(u,2.64,.697,w-.47,.084,.09,rail);
        b(u,1.05,.704,w-.6,.045,.08,rail);
        b(u,2.42,.716,w-.74,.025,.01,hue,.68);
      }else{
        for(let j=0;j<4;j++)b(u+(j-1.5)*(w-.7)/3,1.65,.54,.092,2.86,.14,dark);
      }
      if(!replace)light(X(u,1.05),Z(u,1.05),w*.75,hue,.58);
    }
    if(detail || !closed){
      const awning=detail?1.48:.94;
      const offset=random()<.4?-.28:0;
      const sw=Math.min(w-1.43,4+random()*2.9);
      b(u,3.11,awning*.5,w-.12,.17,awning,dark);
      b(u,3.03,awning-.03,w-.33,.044,.054,hue,closed ? .22 : 1.44);
      if(id%3!==1)b(u,3.89,.38,w-.47,1.35,.26,dark);
      if(id%4!==1 || !detail)sign(u+offset,3.97,.64,sw,sw*.204,'h'+id,closed ? .13 : bright);
      else sign(u,3.84,.65,1.25,1.25,'v'+id,closed ? .1 : bright);
      if(detail){
        const edge=u+half-.48;
        pipe(edge,.12,.77,edge,5.46,.77,.107,steel);
        for(let j=0;j<3;j++)b(edge,j*1.7+1,.66,.23,.084,.33,dark);
        b(u,3.03,1.14,w-.97,.064,.08,fixture,1.47);
        if(random()<.75) {
          const tall=3.4+random()*3.6;
          if(id%3!==2)cross(u-half+.46,4.21+tall*.31,1.24,tall*.29,tall*.29,.082,'v'+id,hue,bright);
        }
      }
    }
    if(detail || random()<.41){
      const {b,pipe}=face;
      const edge=u+half-1.26;
      // Service plinths and small cooler banks under upper-floor windows.
      b(edge,5.72,.49,1.78,.89,.82,steel);
      b(edge,5.72,.927,1.57,.73,.04,dark);
      for(let j=0;j<6;j++)b(edge,5.43+j*.11,.963,1.39,.027,.047,rail);
      if(detail){
        pipe(edge+.98,5.57,.69,edge+.98,12.3,.69,.085,rail);
        pipe(edge-1.12,5.57,.65,edge-1.12,8.66,.65,.084,steel);
        pipe(edge-1.12,8.66,.65,edge-1.12,8.66,-.4,.084,steel);
        b(u,9,.23,w-.028,.22,1.46,dark);
        if(random()<.6)b(u,8.86,.91,w-.55,.044,.056,hue,.58);
      }
    }
  }

  function shopRow(face,span,zone,detailed,high,skip=0){
    const count=Math.max(1,Math.round(span/(detailed?8.6:10.8)));
    const pool=zone===0?[5,6,22,12,9,16,23,26,20,30,11,19]:
      zone<0?[14,18,17,9,19,12,16,11,15,5]:[6,29,28,21,30,26,22,25,23,20,24,31];
    const width=span/count,base=Math.floor(random()*pool.length);
    for(let k=0;k<count;k++){
      const u=(k+.5-count*.5)*width;
      const special=face.nx && face.z<53 && tenancies[face.x];
      const id=special?special[face.nx<0?k:count-1-k]:pool[(base+k*7+skip)%pool.length];
      if(special){
        // Match the seed consumption of a standard front, without affecting
        // the existing skyline dimensions, upper galleries or street layout.
        for(let j=0;j<5;j++)random();
        if(random()<.75)random();
        random();
        shops.make(face,u,id,light);
      } else retail(face,u,width,id,detailed);
      const {b,sign}=face.x===0&&face.z===130?mutedShop:face;
      const structure=4.7+high;
      // Vertical seams, small projecting balconies and braced corner media.
      b(u-width*.5+.12,4.9+high*.5,.22,.23,high,.47,rail);
      if((count>2 && k===1 && detailed) || (k%4===1 && random()<.5)){
        const hh=Math.min(11.6,high-4.9),ww=hh*.56;
        const y=structure-hh*.5-1.1;
        b(u,y,.65,ww+.33,hh+.32,.95,dark);
        sign(u,y,1.143,ww,hh,'p'+(id%16),.83);
        b(u-ww*.5-.095,y,1.15,.056,hh,.042,tenants[id][2],1.93);
        b(u+ww*.5+.095,y,1.15,.056,hh,.042,white,.82);
      }else if(random()<.48){
        if(onFlightLane(face.x,face.z)&&hasCabin(Math.sign(face.x),k))continue;
        const Y=detailed?12.5:9.4;
        b(u,Y,.56,width-.2,.21,1.35,dark);
        b(u,Y+.96,1.19,width-.3,.062,.055,steel);
        b(u,Y+.58,1.19,width-.3,.046,.043,rail);
        for(let j=-2;j<=2;j++)b(u+(width-.55)*j*.25,Y+.48,1.19,.067,1.01,.079,rail);
        if(detailed)b(u,Y-.12,1.13,width-.8,.03,.048,cold,.64);
      }
    }
  }
  const buildings=[[-150,-104],[-86,-9],[9,86],[104,150]];
  for(let row=0;row<2;row++){
    const z0=row===0?15.62:76,z1=row===0?52:114.6,z=(z0+z1)/2,d=z1-z0;
    for(const [x0,x1] of buildings) {
      const w=x1-x0,x=(x0+x1)/2;
      const h=12.87+Math.floor(random()*4+row)*3.24;
      scene.userData.podiums.push({x,z,w,d,h});
      const left=row===0&&x0> -149?3.6:0,right=row===0&&x1<149?3.6:0;
      const venue=row===0&&x1===-9;
      const apron=row===1&&(x0===9||x1===-9);
      const bayEnd=z0+d/4,stageBack=-21.5;
      if(row===0 && (x0===9 || x1===-9)){
        const side=x0===9?1:-1;
        if(venue){
          // Only the first bay of the west podium extends behind the usual
          // shallow display. Keep its return on the promenade watertight.
          block(x0-.76,stageBack,z0-.76,z1+.76);
          block(stageBack,-12.6,bayEnd,z1+.76);
          block(stageBack,-12.6,z0-.76,z0+.12);
        }else block(12.6,x1+.76,z0-.76,z1+.76);
        for(const zz of [z0,z1])block(10.57*side-2.33,10.57*side+2.33,zz-.76,zz+.76);
      }else if(apron&&x0===9){
        block(x0-.76,x1+.76,z0-.76,z);
        block(20,x1+.76,z,z1+.76);
      }else block(x0-.76,x1+.76,z0-.76,z1+.76);
      if(apron){
        // Open the last two bays and the 11 m return behind the glass.
        const dir=x0===9?1:-1;
        box(x,2.47,(z0+z)*.5,w,4.94,d*.5,wall);
        box(x+5.5*dir,2.47,(z+z1)*.5,w-11,4.94,d*.5,wall);
      }else if(venue){
        const lo=x0+left,hi=x1-right;
        box((lo+stageBack)*.5,2.47,z,stageBack-lo,4.94,d,wall);
        box((stageBack+hi)*.5,2.47,(bayEnd+z1)*.5,hi-stageBack,4.94,z1-bayEnd,wall);
      }else box(x+(left-right)*.5,2.47,z,w-left-right,4.94,d,wall);
      cutBase({x,z,w,d,h},new T.Color(2+random(),random(),random()),box,booths);
      box(x,h+4.98,z,w+1.12,.55,d+1.12,dark);
      box(x,h+5.33,z,w+.65,.18,d+.65,steel);
      const parts=Math.floor(w/20);
      for(let k=0;k<parts;k++){
        const s=w/parts;
        const rise=11+Math.floor(random()**1.65*26+row)*3.23;
        const tw=s*(.63+.26*random()),td=d*(.33+random()*.53);
        tower(x0+s*(k+.5),z+(random()-.5)*(d-td)*.86,tw,td,h+5,rise);
      }
      for(const side of [-1,1]){
        const X=x+side*w*.5;
        if(Math.abs(X)<149){
          const zone=Math.round(X/95);
          shopRow(front(X,z,side,0),d,zone,true,h,row);
        }
        shopRow(front(x,z+side*d*.5,0,side),w,Math.abs(x)<60?0:Math.sign(x),row===0||side===-1,h);
      }
    }
  }
  // Last row encloses the loop and conceals the outer limit at street level.
  for(let j=-5;j<=5;j++){
    const x=j*28;
    tower(x,143,27.95,26,0,37+random()*54,true);
    shopRow(front(x,130,0,-1),28,Math.round(x/95),false,19);
    block(x-14,x+14,129.2,156);
  }
  for(const side of [-1,1])for(let j=0;j<6;j++){
    const z=27+22*j;
    tower(166*side,z,28,21.97,0,44+random()*62,true);
    if(j===2){
      box(166*side,10,47,28,20,18,wall);
      box(166*side,10,77,28,20,10,wall);
    }
    if(j===5)shopRow(front(152*side,z,-side,0),22,side,false,18);
    block(166*side-14.7,166*side+14.7,z-11,z+11);
  }

  function drape(x1,x2,y1,y2,z,z2,sag,rad,c){
    const y=t=>y1+(y2-y1)*t-4*sag*t*(1-t);
    const zAt=t=>z+(z2-z)*t,X=t=>x1+(x2-x1)*t;
    for(let i=0;i<12;i++){
      const t=i/12,b=(i+1)/12;
      rod(X(t),y(t),zAt(t),X(b),y(b),zAt(b),rad,c);
    }
  }

  function walkway(x,z,y,accent) {
    // Enclosed aerial pedestrian galleries. Each spans a full street.
    box(x,y,z,18.8,.47,4.12,rail);
    box(x,y+3.38,z,19,.28,4.41,dark);
    box(x,y+1.86,z,18.5,3.17,3.75,'#171e36');
    for(const s of [-1,1]){
      const edge=z+1.92*s;
      box(x,y+1.8,edge,18.66,2.28,.095,accent,.22);
      box(x,y+3.02,edge+.04*s,18.64,.088,.095,white,1.22);
      box(x,y+.11,z+2.14*s,18.6,.085,.10,accent,1.84);
      for(let j=-4;j<=4;j++){
        const xx=x+2.02*j;
        box(xx,y+1.8,edge+.11*s,.15,3.2,.16,dark);
        rod(xx-1.02,y+1.61-j%2*1.33,edge+.19*s,xx+1.02,y+1.61+j%2*1.33,edge+.19*s,.145,steel,0,true);
      }
    }
    for(let j=-3;j<=3;j++)box(x+2.47*j,y-.24,z,.54,.09,3.9,dark);
  }
  walkway(0,49,15.8,hot);
  walkway(-95,33,21.5,cold);
  walkway(95,99,16.1,violet);
  walkway(-95,105,13.9,gold);
  for(const x of [-95,0,95]){
    const hue=x===0?hot:x<0?gold:cold;
    for(const start of [17,78]){
      for(let j=0;j<5;j++){
        const z=start+7*j;
        const h=10.7+random()*5.1;
        const n=2+random()*6;
        drape(x-9,x+9,h,h-n*.35,z,z+n,1.17,.036,dark);
        drape(x-9,x+9,h-.25,h-n*.35-.34,z,z+n+.29,1.32,.021,dark);

      }
    }
    for(const s of [-1,1]){
      for(let j=0;j<4;j++){
        const z=[16.58,51.36,78.2,113.45][j];
        const xx=x+7.42*s;
        rod(xx,0,z,xx,5.21,z,.122,rail);
        rod(xx,4.25,z,xx-.69*s,5.31,z,.105,rail);
        box(xx-.68*s,5.27,z,1.58,.19,.36,steel);
        box(xx-.87*s,5.16,z,1.16,.04,.31,white,2.96);
        box(xx,.46,z,.36,.92,.36,dark);
        box(xx,.97,z,.25,.095,.25,hue,1.06);
        light(xx,z,6.4,cold,.28);
        block(xx-.18,xx+.18,z-.18,z+.18);
      }
    }
    if(x===0){
      const z=36,{b,sign}=front(8.87,z,-1,0);
      b(0,1.11,.95,1.53,2.2,.82,steel);
      b(0,1.11,1.37,1.42,2.09,.052,dark);
      sign(-.15,1.47,1.401,.97,.98,'s1',.83);
      sign(0,1.99,1.401,1.23,.22,'h1',1.18);
      for(let j=0;j<4;j++)b(.49,1.52-j*.09,1.414,.133,.052,.04,hue,j===1?1.5:.43);
      b(0,.44,1.415,.96,.25,.052,black);
      b(0,.76,1.417,.97,.03,.042,white,1.4);
      block(7.45,8.55,z-.79,z+.79);light(7.44,z,3.56,white,.33);
    }
  }

  // Elevated transit. The centreline z=64 and clear gauge width 5 m are
  // kept free for the articulated train animated by the scene controller.
  box(0,10.81,64,520,1.34,4.26,'#454559');
  box(0,11.52,64,520,.29,4.88,steel);
  box(0,11.69,64,520,.09,4.79,dark);
  box(0,10.02,64,520,.19,3.64,rail);
  for(const s of [-1,1]){
    box(0,11.88,64+s*.96,520,.24,.19,steel);
    box(0,11.95,64+s*2.26,520,.47,.26,rail);
    box(0,11.91,64+s*2.409,520,.055,.058,cold,1.4);
    box(0,10.66,64+s*2.15,520,.16,.17,dark);
    for(let x=-174;x<=174;x+=6)box(x,10.91,64+s*2.16,.18,1,.14,steel);
  }
  for(let x=-166;x<=166;x+=1.44)box(x,11.75,64,.26,.10,3.81,wall);
  const legs=[-172,-139,-112,-78,-49,-19,19,48,69,81,109,121,143,171];
  for(const x of legs){
    const platform=x>66 && x<124;
    box(x,9.76,64,1.31,.91,15.85,rail);
    box(x,9.34,64,1.49,.3,14.92,dark);
    for(const s of [-1,1]){
      const z=64+7.4*s;
      block(x-.63,x+.63,z-.57,z+.57);
      box(x,4.67,z,1.09,9.43,1.02,rail);
      box(x,.53,z,1.27,1.07,1.18,dark);
      box(x,1.07,z,1.25,.11,1.16,platform?cold:gold,1.04);
      box(x,4.57,z+.523*s,.65,6.1,.084,dark);
      box(x,4.47,z+.58*s,.105,5.64,.07,platform?cold:white,.85);
      rod(x,7.35,z,x,9.52,z-2.68*s,.66,steel,0,true);
      box(x,9.06,z-2.87*s,.79,.18,2.33,steel);
      box(x,8.94,z-2.87*s,.57,.05,2.07,white,2.2);
      light(x,z-.97*s,6.9,platform?cold:gold,.49);
      if(platform)billboard(x,2.58,z+.645*s,0,s,.78,1.45,'p1',.69);
    }
  }
  // Station canopy with ribbed columns and a glazed outside wall.
  for(const s of [-1,1]){
    const z=64+4*s;
    box(95,11.52,z,54,1.41,3,rail);
    box(95,12.24,z,54,.12,3,steel);
    box(95,12.31,z-s*1.18,54,.052,.24,gold,.71);
    box(95,11.12,z+s*1.53,54,.125,.08,cold,1.9);
    box(95,16.36,z,54.6,.29,4.04,rail);
    box(95,16.59,z+s*1.13,55,.21,2.2,dark);
    box(95,16.57,z+s*2.27,55,.11,.067,cold,2);
    box(95,16.12,z,53,.097,.27,white,2.1);
    if(s===-1){
      // Elevator bridge enters through a 2.40 m clear opening.
      box(84.29,14.06,z+s*1.24,32.38,3.76,.075,'#3d869d',-1);
      box(112.39,14.06,z+s*1.24,19.02,3.76,.075,'#3d869d',-1);
    } else box(95,14.06,z+s*1.24,53.8,3.76,.075,'#3d869d',-1);
    for(let j=-6;j<=6;j++){
      const x=95+j*4.45;
      box(x,14.14,z+s*1.26,.18,4.17,.23,dark);
      box(x,16.13,z,.3,.24,4.3,steel);
      rod(x,15.1,z+s*1.26,x,16.12,z-.14*s,.155,steel,0,true);
      if(Math.abs(j)>1){
        box(x,13.41,z+s*1.37,.076,1.9,.056,cold,1.56);
        box(x+Math.sign(j)*.82,13.57,z+s*1.34,1.26,2.72,.18,dark);
        billboard(x+Math.sign(j)*.82,13.57,z+s*1.45,0,s,1.15,2.31,'p'+Math.abs(j),.95);
      }
    }
    for(const offset of [-12.7,0,s===-1?13.26:12.7]){
      const id=offset===0?34:35,signY=offset===0?17.43:14.08;
      box(95+offset,signY,z+1.5*s,10.2,2.46,.37,dark);
      billboard(95+offset,signY,z+1.706*s,0,s,9.99,2.24,'h'+id,1.65);
    }
    box(95,9.42,z+2.7*s,12,1.25,.51,dark);
    billboard(95,9.42,z+3*s,0,s,6.19,1.19,'h34',1.66);
    for(const k of [-1,1])box(95+4.61*k,9.43,z+2.99*s,2.1,.065,.1,cold,1.91);
    light(95,z+3*s,11,cold,.64);
  }

  // Road markings sit a few mm above the parent's wet ground shader.
  const paint=(x,z,w,d,c='#dcd8d4',i=.195)=>box(x,.013,z,w,.006,d,c,i);
  for(const side of [-1,1]){
    for(let x=-147;x<149;x+=5.3){
      paint(x,64+side*2.95,2.58,.09,white,.37);
      paint(x,64+side*5.92,.167,.085,gold,.95);
    }
    for(let i=0;i<3;i++){
      const x=[-95,0,95][i];
      paint(x+side*3.55,64+side*3.03,.22,5.1,white,.32);
      for(const [start,end] of [[14.1,56.9],[71.1,116.3]]){
        const edge=x+6.41*side,hue=i===1?hot:i===0?gold:cold;
        paint(edge,(start+end)*.5,.092,end-start,hue,.69);
        paint(edge-side*.22,(start+end)*.5,.037,end-start,white,.46);
        paint(edge+side*.45,(start+end)*.5,.38,end-start,rail,.37);
        for(let z=start+.85;z<end-.3;z+=3.22){
          paint(edge-side*.36,z,.19,.49,hue,1.04);
          paint(edge+side*.57,z,.19,.64,black,.28);
        }
        for(let z=start+1;z<end-1;z+=7.3){
          box(edge+side*.51,.021,z,.39,.019,1.14,dark);
          for(let k=-4;k<=4;k++)box(edge+side*.51,.034,z+k*.116,.33,.016,.044,steel);
        }
      }
      // Route lights crossing the concourse, aligned with the zebra crossing.
      for(const z of [57.98,70.02])paint(x+side*2.26,z,.39,.12,i===2?cold:gold,1.45);
    }
    for(let x=-141;x<149;x+=8.5){
      if([-95,0,95].some(v=>Math.abs(v-x)<6))continue;
      const z=64+side*6.56;
      box(x,.389,z,.133,.77,.133,dark);
      box(x,.747,z,.159,.101,.159,gold,1.06);
      block(x-.09,x+.09,z-.09,z+.09);
    }
  }
  const southService=supper(scene,block,light);
  const beacon=new T.MeshBasicMaterial({color:0x67faff});
  const lights=new T.InstancedMesh(cube,beacon,44);
  for(let i=0;i<44;i++)lights.setMatrixAt(i,new T.Matrix4().makeScale(.38,.082,.066).setPosition(71+i%22*2.29,10.72,i<22?58.54:69.46));
  lights.name='平台引导灯';root.add(lights);
  for(const group of batches.values()){
    const {kind,mode,matrices,colors}=group;
    const mesh=new T.InstancedMesh([cube,pole,orb][kind],[shell,neon,smokeGlass][mode],colors.length/3);
    mesh.instanceMatrix.array.set(matrices);
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3);
    mesh.computeBoundingSphere();
    mesh.name=['街区结构','街区灯光','店面玻璃'][mode];
    root.add(mesh);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(decals.p,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(decals.uv,2));
  geo.setAttribute('color',new T.Float32BufferAttribute(decals.c,3));
  const signs=new T.Mesh(geo,signMat);signs.name='商铺与导视';root.add(signs);
  return function update(timeSeconds,camera) {
    shops.tick(timeSeconds,camera);
    southService(timeSeconds,camera);
    beacon.color.setRGB(.19,.83,1).multiplyScalar(1.1+.72*Math.sin(timeSeconds*2.2));
  };
}


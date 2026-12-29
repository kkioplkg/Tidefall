import * as T from 'three';
import {random} from './sky.js';
import {forestBatch} from './banks-leaves.js';

const {cos,sin,hypot,min,max,PI}=Math;
const tau=PI*2,turn=PI*(3-Math.sqrt(5));
const mix=(a,b,u)=>a+(b-a)*u;
const at=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)];
const offset=([x,y,z],dx,dy,dz)=>[x+dx,y+dy,z+dz];
const clamp=x=>max(0,min(1,x));

// Atmospheric colour is baked once at each separate branch. Neighbouring
// lamps are actual coordinates from the quay, gardens, kiosks and jetty.
const shades=[
  [0x1e3034,0x25413e,0x203138,0x202d35],  // spreading trees
  [0x293f38,0x334439,0x3f4939,0x273f43],  // pendulous willows
  [0x192735,0x172832,0x1c3138,0x202f3c],  // cedars
  [0x332d37,0x402f40,0x3b3341,0x362d39],  // flowering plums
  [0x263a3c,0x2d453d,0x304043,0x323d42],  // narrow poplars
  [0x1f302f,0x223737,0x182531,0x2c3336]   // low thickets
].map(row=>row.map(c=>new T.Color(c).toArray()));
const tones={
  amber:[.193,.083,.021], pearl:[.135,.101,.066],
  blue:[.015,.085,.142], pink:[.143,.057,.071]
};
const glint=(x,y,z,lamps)=>{
  let r=0,g=0,b=0;
  for(const l of lamps){
    const a=(x-l.x)**2+(y-l.y)**2+(z-l.z)**2;
    const k=1-a*l.spread;
    if(k<=0)continue;
    const s=l.power*k*k/(1+a*.097);
    r+=l.tone[0]*s;g+=l.tone[1]*s;b+=l.tone[2]*s;
  }
  return [r,g,b];
};

export function buildTree(o,floor,lights){
  const {x,y,z,h,kind,shade,seed}=o;
  const rng=random(seed);
  const u=(a,b)=>a+(b-a)*rng();
  const near=lights.filter(l=>(l.x-x)**2+(l.z-z)**2<(l.reach+.71*h)**2);
  const row=kind==='edge',pool=kind==='pool',shore=kind==='shore',town=kind==='town';
  const j=rng(),habitat=.5+.28*sin(z*.107+x*.026)+.22*cos(z*.249-x*.167);
  const species=o.species??(shore?5:pool?(j<.25?0:j<.56?1:3):
    town?(j<.5?4:0):j<.098+.081*habitat?1:j<.34?2:
    j<.34+.087*habitat?3:j<.54?4:0);
  const willow=species===1,conifer=species===2,plum=species===3,tall=species===4;
  const slender=conifer||tall;
  const radius=h*u(.81,1.18)*(willow?.441:conifer?.245:tall?.232:shore?.621:.384);
  const base=o.tint||shades[species][Math.floor(rng()*4)];
  const level=u(.83,1.12)*shade*(row?.81:town?.9:1);
  const rosiness=plum?(o.garden?1.132:u(.38,.74)):.09,wind=h*u(.0033,.0071);
  const theme=conifer?4+Math.floor(rng()*2):plum?rng()>.45?6:3:[0,1,2,7][Math.floor(rng()*4)];
  const phi=u(0,tau),lean=h*u(.017,slender?.029:.09);
  const px=cos(phi)*lean,pz=sin(phi)*lean;
  const axis=(q,k=1)=>[x+px*q*k,y+h*q,z+pz*q*k];
  const stem=(a,b,r,R,band=0)=>{
    const xyz=at(a,b,.62),glow=glint(...xyz,near),warm=u(.88,1.19);
    const c=[.0167*warm+.62*glow[0],.0107*warm+.49*glow[1],.0138+.33*glow[2]];
    o.bole[band].push(...a,r,...b,R,...c,o.cut[band]);
  };
  // Tangential foliage, sloped fans and downward sprays have independent
  // orientations. No camera-facing quads or a closed polygonal crown.
  const patch=(p,r,d,a,tilt,tile,key,band=0)=>{
    const s=sin(a),c=cos(a),up=Math.sqrt(1-tilt*tilt);
    const [cx,cy,cz]=p,vy=min(up*d,y+h*1.044-cy,(o.top??8.31)-cy);
    const v=[tilt*d*c,vy,tilt*d*s];
    const w=[-r*s,r*u(-.108,.108),r*c];
    const light=glint(cx,cy,cz,near);
    const rise=clamp((cy-y)/h),backlit=clamp((x-cx)*.28/radius+(z-cz)*.62/radius+.27);
    const k=key*level*(.41+rise*.73)*u(.84,1.19);
    const dawn=backlit*backlit*rise*rise;
    const rgb=[
      k*(base[0]+.021*dawn)+light[0],
      k*(base[1]*.96+.008*dawn)+light[1],
      k*(base[2]*(1+.173*rise)+.013*dawn)+light[2]
    ];
    o.canopy[band].push(...p,tile,...w,o.cut[band],...v,wind,...rgb,rosiness);
  };
  const baseKnee=u(.244,.382),knee=axis(baseKnee,1.29),fork=axis(slender?.695:.566,.74);
  const cap=axis(slender?.832:willow?.779:u(.703,.789));
  if(!shore){
    const t=h*u(.0167,.0273);
    stem(axis(-.013),knee,t*1.28,t*.84);
    stem(knee,fork,t*.84,t*.41);
    stem(fork,cap,t*.42,t*.18,1);
    for(let i=0;i<4;i++){
      const a=phi+i*1.57;
      stem(axis(.067),offset(axis(-.006),t*2.287*cos(a),0,t*2.287*sin(a)),t*.69,t*.288,2);
    }
  }else{
    stem(axis(-.063),fork,h*.035,h*.017);
    for(let i=0;i<3;i++){
      const a=phi+i*2.296;
      patch(axis(.168),radius*.822,h*.345,a,i===0?-.27:.377,theme,.692);
    }
  }
  const n=o.garden?9:shore?4:slender?6:5+Math.floor(rng()*3);
  const large=o.garden?.507:shore?.791:tall?.91:conifer?.93:willow?.784:.724;
  // A dark, irregular core is visible between the lit tips of the leading
  // branches. Two inclined, intersecting sprays also provide overhead cover.
  for(let i=0;i<(shore?2:3);i++){
    const a=phi+i*2.103;
    const slope=conifer?(i===0?.171:i===1?-.284:.082):(i===0?.668:i===1?-.295:.207);
    patch(offset(fork,cos(a)*radius*.079,0,sin(a)*radius*.1),radius*large,h*(slender?.442:.354),a,
      slope,conifer&&i===1?7:theme,i===1?.52:.71);
  }
  patch(cap,radius*(slender?.637:.729),h*(conifer?.213:.267),phi+.075,conifer?.111:tall?.521:.812,theme,1.09);
  patch(cap,radius*(slender?.656:.651),h*(conifer?.23:.263),phi+1.793,conifer?-.124:.273,theme,1.12);
  for(let i=0;i<n;i++){
    const a=phi+turn*i+u(-.312,.312),s=sin(a),c=cos(a),t=(i+.37)/n;
    const height=o.garden?.548+.244*t+u(-.047,.079):shore?u(.382,.624):conifer?.332+t*.443:tall?.369+t*.483:
       willow?.607+t*.153+u(-.07,.081):.415+t*.364+u(-.065,.086);
    const span=(conifer?1-.727*t:tall?.688-.201*t:.717-.121*t)*u(.71,1.143)*radius;
    const b=offset(axis(height),span*c,0,span*s);
    const split=at(knee,fork,t*(slender?1:.85));
    const twig=offset(at(split,b,.671),s*h*.043,-.031*h,-c*h*.043);
    if(!shore){
      stem(split,b,h*u(.007,.016),h*.006,i<4?0:1);
      const tw=offset(b,-s*radius*.256,h*u(.061,.122),c*radius*.256);
      stem(twig,tw,h*.007,h*.002,2);
      stem(at(split,b,.54),twig,h*.006,h*.005,2);
    }
    const rx=radius*u(.433,.623)*(o.garden?.781:slender?1.189:1),ry=h*u(.176,.293)*(o.garden?.69:conifer?.674:tall?.864:1);
    if(o.garden){
       for(let m=0;m<7;m++){
          const a1=a-.69+m*.227,spread=u(.39,.959)*rx;
          const end=offset(b,cos(a1)*spread,h*u(-.076,.107),sin(a1)*spread);
          stem(b,end,h*.004,h*.0016,1);
          patch(end,rx*u(.36,.56),ry*u(.237,.499),a1+.46,u(-.34,.31),theme,u(.77,1.32),1);
          patch(offset(end,.068*s,h*.057,-.068*c),rx*.283,ry*.39,a1+1.617,u(.19,.86),theme,u(1.169,1.467),2)
       }
    }
    const roll=slender?u(.092,.391):u(.266,.824);
    patch(b,rx,ry,a,roll,theme,u(.781,1.06));
    if(i%2===0||willow){
      const p=willow?offset(b,c*.116*radius,-.125*h,s*.116*radius):offset(b,-s*rx*.447,h*.012,c*rx*.447);
      const tile=willow?8+(i%3):theme;
      patch(p,rx*.91,willow?h*.329:ry*.916,a+u(.566,1.212),willow?.078:-.372,tile,.88);
    }
    // Secondary shoots fill the upper side in a flyover, before the small
    // individual tufts and seedheads become large enough to resolve.
    patch(offset(b,c*rx*.458,h*.04,s*rx*.458),rx*.67,ry*.824,a+1.481,u(.719,.963),conifer?7:theme,1.19,1);
    patch(offset(b,.521*s*rx,-.073*h,-.521*c*rx),rx*.71,ry*.711,a+.724,-.096,willow?8:theme,.838,1);
    for(let j=-1;j<=1;j++){
      const q=j*.544;
      patch(offset(b,c*rx*.59+s*rx*q,u(-.024,.091)*h,s*rx*.59-c*rx*q),rx*u(.301,.451),ry*.653,
        a+j*.8,u(.18,.771),willow?9:theme,u(.862,1.146),2);
    }
  }
  // Ground contact is separate from the long dawn shadow, which has veil
  // and leaf-shaped penumbra rather than a hard circular shadow stamp.
  if(!floor)return;
  const {local,oval,light,path}=floor;
  const dir=1.032+.133*cos(.027*z),dx=cos(dir),dz=sin(dir);
  const R=radius;
  local(x,z,dir,()=>{
    oval(.34*h,0,R*1.635,R*.747,'#070a1644');
    for(let j=0;j<6;j++){
      const t=u(0,tau);
      oval(.411*h+.49*R*cos(t),.471*R*sin(t),R*u(.52,1.09),R*u(.34,.53),'#07091634');
    }
  });
  light(x,z,R*1.58,'#060914',1.163);
  oval(x,z,R*.265,R*.242,'#080916bb');
  if(!shore){
    path([[x,z],[x+dx*h*.525,z+dz*h*.525]],.066*h,'#07091388');
    let nearest=null,d=97;
    for(const l of near){
      const q=(x-l.x)**2+(z-l.z)**2;
      if(q<d){d=q;nearest=l;}
    }
    if(nearest&&d>1){
      const len=min(1.18,2.7/Math.sqrt(d));
      const end=[x+(x-nearest.x)*len,z+(z-nearest.z)*len];
      path([[x,z],end],h*.055,'#080a165c');
      oval(...end,R*.791,R*.58,'#080b1836');
    }
  }
}

export function treeRecord(x,y,z,h,kind,shade,seed){
  const mid=h*20.6+8,near=h*9.71+4;
  return {x,y,z,h,kind,shade,seed,canopy:[[],[],[]],bole:[[],[],[]],
    cut:[0,1/(mid-h*1.35),1/(near-h*1.35)],band:0,mid,near};
}

// Rushes on the tidal steps, small asters along the orbital paths, and
// fern beds under older trees. Every clump grows from its own ground level.
function verges(records,floor,lights,left,edgeX,clear){
  const randomize=random(77761),span=(a,b)=>mix(a,b,randomize());
  function tuft(x,y,z,h,type,ground=()=>y){
    const o=treeRecord(x,y,z,h,'grass',1,0);
    o.mid=68+h*21;o.near=26+h*7;
    o.cut=[0,1/(o.mid-5),1/(o.near-4)];
    const angle=tau*randomize(),power=span(.73,1.17);
    const nearby=lights.filter(l=>(l.x-x)**2+(l.z-z)**2<169);
    const fade=type===14?.312:type===13?1.244:.054;
    const tone=type===14?[.032,.035,.025]:type===13?[.023,.027,.032]:[.012,.027,.029];
    floor.oval(x,z,h*1.032,h*.86,'#0b101c8a');
    for(let j=0;j<11;j++){
      const a=angle+j*turn,s=sin(a),c=cos(a),band=j<2?0:j<6?1:2;
      const spread=h*(j<2?.114:span(.193,.877)),cx=x+spread*c,cz=z+spread*s;
      const r=h*(j<2?.79:span(.281,.601)),uy=h*span(.345,.571),bend=span(.14,.651)*uy;
      const cy=ground(cx,cz)+uy*.745,light=glint(cx,cy,cz,nearby);
      const k=span(.72,1.13)*power;
      const rgb=tone.map((v,i)=>v*k+light[i]*.66);
      o.canopy[band].push(cx,cy,cz,j%3?type:12,r*s,0,-r*c,o.cut[band],
        bend*c,uy,bend*s,h*(type===14?.061:.038),...rgb,fade);
    }
    records.push(o);
  }
  const slope=(x,z)=>{
    const d=edgeX(left,z)-x;
    return d<3.5?-3.406+.218*(d-1.3):-2.924+(d-3.5)*.109;
  };
  for(let j=0;j<125;j++){
    const z=-44-j*2.283+span(-.71,.72);
    if((z< -137&&z> -166)||(z< -100&&z> -117))continue;
    const strip=j%5<3?4:8;
    const x=edgeX(left,z)-strip+span(-.61,.74);
    const type=j%9===1?13:j%5<3?14:15;
    tuft(x,slope(x,z),z,span(.78,1.58),type,slope);
    if(j%3!==1){
      const b=z-.89,u=edgeX(left,b)-strip-span(.3,1.183);
      tuft(u,slope(u,b),b,span(.43,.862),12,slope);
    }
  }
  for(const [cx,cz,rx,rz] of [[-158,-184,34.69,34.69],[-176,-97,20.67,16.83],[-167,-265,20.67,16.83]]){
    const count=rx>30?121:60;
    for(let j=0;j<count;j++){
      const a=j*tau/count;
      if(Math.abs(sin(a))<.14||cos(a*6)<-.09)continue;
      const x=cx+cos(a)*rx+span(-.33,.33),z=cz+sin(a)*rz+span(-.33,.33);
      if(x< -197.1)continue;
      tuft(x,-1.723,z,span(.66,1.01),j%4?13:12);
    }
  }
  for(let i=records.length-1;i>=0;i--){
    const o=records[i];
    if(o.kind==='grass'||o.x>=-70||o.y<-1.8||i%4)continue;
    const x=o.x+span(-1.12,1.12),z=o.z+span(-1.13,1.23);
    if(clear(x,z))tuft(x,-1.742,z,span(.558,1.32),i%7===0?13:12);
  }
  // Secondary clumps are grouped into swathes along the damp bank and
  // around existing plants, with space for the alignment of the boardwalk.
  for(let i=records.length-1;i>=0;i--){
    const o=records[i];
    if(o.kind!=='grass')continue;
    const quay=edgeX(left,o.z)-o.x<10.94;
    if(!quay&&(i%3||o.h<.813))continue;
    const count=quay?(i%3===1?4:2):2;
    for(let j=0;j<count;j++){
      const a=turn*i+.833*j,r=span(.646,1.683);
      const x=o.x+cos(a)*r,z=o.z+sin(a)*r;
      if(!clear(x,z))continue;
      const d=edgeX(left,z)-x;
      if(quay&&(d<1.88||d>10.414))continue;
      const y=quay?slope(x,z):-1.744;
      tuft(x,y,z,span(.354,.737),i%4===0?13:quay&&j%3?14:12,quay?slope:undefined);
    }
  }
}

export function gardens(group,edgeX,left){
  const records=[],lights=[],walks=[];
  const blockPath=(v,width=2.7)=>{
    for(let j=1;j<v.length;j++){
      const [x,z]=v[j-1],[u,d]=v[j],dx=u-x,dz=d-z;
      walks.push([x,z,dx,dz,width*width,1/(dx*dx+dz*dz)]);
    }
  };
  const clear=(x,z)=>{
    if(x< -202||Math.hypot(x+158,z+184)<34.147||Math.hypot(x+120,z+108)<6.75)return false;
    for(const [u,v] of [[-176,-97],[-167,-265]]){
      if(((x-u)/19.19)**2+((z-v)/15.89)**2<1)return false;
    }
    return !walks.some(([a,b,dx,dz,r,k])=>{
      const u=x-a,v=z-b,t=clamp((u*dx+v*dz)*k);
      return (u-t*dx)**2+(v-t*dz)**2<r;
    });
  };
  const scatter=random(558831);
  function plant(x,y,z,h,shade,kind){
    const record=treeRecord(x,y,z,h,kind,shade,Math.floor(4294967295*scatter()));
    records.push(record);return record
  }
  function lamp(x,y,z,key='amber',power=1,reach=10.61){
    lights.push({x,y,z,tone:tones[key],power,reach,spread:1/(reach*reach)});
  }
  let tick=()=>{};
  function finish(floor){
    // A windbreak runs down the slope in front of the garden path.
    // Leave gaps at the pavilion and at the two short landing jetties.
    const sap=random(33178);
    for(let i=0;i<74;i++){
      const z=-105-i*2.013-sap()*1.451;
      if((z> -117&&z< -105)||(z> -162&&z< -145))continue;
      const shelf=i%3===0;
      const d=shelf?3.62+1.04*sap():6.364+3.139*sap();
      const weight=clamp(1-(Math.abs(z)-122)/103);
      const h=shelf?1.733+sap()*.987:2.41+weight*(2.447+4.95*sap())+2.*sap();
      const q=treeRecord(edgeX(left,z)-d,-2.921+(d-3.51)*.109,z,h,shelf?'shore':'edge',.49+.278*sap(),Math.floor(sap()*4294967295));
      q.species=shelf?5:i%4===1?1:0;q.river=true;
      q.tint=shelf?[.009,.015,.014]:[.008,.022,.016];
      records.push(q)
    }
    const accepted=[],bounds=new T.Box3();
    for(const o of records){
      if(o.kind==='shore'){
        if(!clear(o.x,o.z))continue;
        const g=edgeX(left,o.z)-o.x;
        o.y=g>11?-1.76:-2.924+(g-3.5)*.109;
      }else if(o.x<0&&o.kind!=='pool'&&o.kind!=='town'){
        if(!clear(o.x,o.z))continue;
        if(!o.river)o.y=-1.72;
      }
      const x=o.x,y=o.y,z=o.z,r=o.h;
      if(accepted.some(p=>(x-p.x)**2+(z-p.z)**2<.0144*(r+p.h)**2))continue;
      bounds.expandByPoint(new T.Vector3(x-r,y-.4,z-r));
      bounds.expandByPoint(new T.Vector3(x+r,y+r*1.15,z+r));
      buildTree(o,floor,lights);accepted.push(o);
    }
    const trees=accepted.length;
    verges(accepted,floor,lights,left,edgeX,clear);
    tick=forestBatch(group,accepted,bounds);
    group.userData.park={trees,verges:accepted.length-trees,lamps:lights.length};
  }
  return {plant,lamp,blockPath,finish,update:(t,camera)=>tick(t,camera)};
}

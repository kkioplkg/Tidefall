// Level 03 bridges two stepped buildings. The public landing is a few
// centimetres higher than the underlying structure, like a raised service floor.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {foundry} from './foundry.js';
import {wireLights} from './meridian-square.js';
import {prints} from './meridian-souvenirs.js';
import {furnish} from './meridian-flat.js';

const floor=13.59,eye=floor+1.8,street=4.6;
const ground={x:-107.82,z:-407.75},entry={x:-112.33,z:-404.85};
const X=ground.x,Z=entry.z;
const pi=Math.PI,tau=2*pi,S=[-1,1];
const ink=0x191828,stone=0x35303e,brass=0xba8151,pale=0xffe5b8,teal=0x8ce2e7,honey=0xffb660;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
function ride(u,up=true){
  const board=ease(u/.236),leave=ease((u-.74)/.26),rise=ease((u-.29)/.392);
  if(up)return {
    x:X+leave*(entry.x-X),z:ground.z+board*(Z-ground.z),y:street+1.8+(floor-street)*rise,
    a:-pi+1.37*ease((u-.144)/.257)+(1.5*pi-1.37)*ease((u-.404)/.363),b:.091*Math.sin(tau*u)-.053*u
  };
  return {
    x:entry.x+board*(X-entry.x),z:Z+leave*(ground.z-Z),y:eye-(floor-street)*rise,
    a:-pi*.5-1.13*ease((u-.135)/.283)+(pi*.5+1.13)*ease((u-.464)/.323),b:.082*Math.sin(tau*u)
  }
}

// The player never leaves the moving cabin while y changes. The car and
// sliding doors are deterministic functions of the camera, including reverse
// motion, map jumps and non-sequential film frames.
function elevator(f,glass,art,block){
  const {box,rod,beam}=f;
  const radius=1.32,length=floor-street+3.09;
  const x=X,z=Z;
  const top=floor+2.81;
  block(x-radius,x+radius,z-radius,z+radius);
  for(let s of S){
    for(let k of S){
      const xx=x+s*radius,zz=z+k*radius;
      box(xx,street+length*.5,zz,.171,length,.171,ink);
      box(xx+s*.11,street+length*.5,zz,.051,length,.071,brass,0,4);
      box(xx,street+length*.5,zz+k*.11,.041,length,.034,s===k?teal:pale,.97);
      for(let i=0;i<5;i++){
        const y=street+.23+i*(length-.64)/4;
        box(xx,y,zz,.277,.24,.25,stone);
        box(xx,y+.117,zz,.258,.019,.261,brass,0,4);
      }
    }
    for(const y of [street+.09,street+3.01,street+5.81,floor-.13,top]){
      box(x,y,z+s*radius,2.7,.147,.166,brass,0,4);
      box(x+s*radius,y,z,.142,.144,2.73,brass,0,4);
    }
    const y=street+length*.5;
    glass.panel(x+radius,y,z+s*.62,1.238,length-.09,pi/2,teal);
    glass.panel(x+s*.62,y,z+radius,1.238,length-.09,0,teal);
    glass.panel(x-radius,(street+floor)*.5,z+s*.62,1.21,floor-street,pi/2,teal);
    glass.panel(x+s*.62,(floor+street+5.71)*.5,z-radius,1.21,floor-street-.07,0,teal);
    box(x+radius,y,z+s*.967,.062,length,.132,ink);
    box(x+.966*s,y,z+radius,.071,length,.052,brass);
    rod(x+s*1.12,y,z+1.19,.036,length,brass);
    box(x+s*1.094,street+1.28,z-radius,.42,2.57,.176,stone);
    box(x+s*.882,street+1.26,z-radius,.055,2.51,.192,pale,1.41);
    box(x-radius,floor+1.28,z+s*1.094,.164,2.57,.42,stone);
    box(x-radius,floor+1.26,z+s*.882,.183,2.51,.051,pale,1.29);
    for(let j=1;j<=23;j++){
      const h=street+j*.376;
      box(x+1.275,h,z+s*.967,.044,.025,j%3===0?.18:.083,j%3===0?teal:brass,j%3===0?.98:.06);
    }
    box(-109.78,floor+1.222,z+s*1.211,1.362,2.463,.093,stone);
    box(-109.787,floor+.882,z+s*1.15,1.418,.054,.051,pale,1.11);
    for(let i=0;i<6;i++)box(-110.326+i*.212,floor+.021,z+s*.561,.05,.009,.31,honey,.84);
    // Destination indicator and enamelled brass call button.
    const u=x+s*1.105;
    box(u,street+1.377,z-1.449,.294,.648,.119,ink);
    box(u,street+1.374,z-1.512,.251,.598,.034,brass,0,4);
    for(let j=0;j<3;j++){
      const dy=street+1.269+j*.113;
      for(let k of S)box(u+k*.046,dy,z-1.542,.131,.032,.021,teal,1.51,0,[0,0,-k*pi*.25]);
    }
  }
  box(x,top+.153,z,2.912,.338,2.929,stone);
  box(x,top+.325,z,2.779,.053,2.793,teal,.79);
  box(x,street+2.731,z-1.382,3.13,.59,.327,ink);
  box(x,street+3.112,z-1.628,3.391,.186,1.16,brass,0,4);
  box(x,street+3.021,z-2.155,3.14,.048,.079,pale,1.67);
  art.tile(0,x,street+2.738,z-1.562,2.866,.44,pi,1.83);
  // A hanging blade visible from HALO's main entrance, then flush bronze
  // arrows around the corner to the lift. The old arcade stays full-width.
  const guideX=-116.331,guideZ=-413.198;
  box(guideX,street+2.702,guideZ,3.61,.58,.179,ink);
  for(const k of S)rod(guideX+1.327*k,street+3.013,guideZ,.022,.294,brass);
  art.tile(0,guideX-.237,street+2.716,guideZ-.1,2.952,.437,pi,1.51);
  for(let j=0;j<2;j++)for(const k of S)box(guideX+1.537-j*.216,street+2.71+.087*k,guideZ-.112,.226,.031,.029,teal,1.46,0,[0,0,-k*.78]);
  for(let j=0;j<9;j++)for(const k of S){
    const turn=j>=6;
    box(turn?X+.123*k:-116.17+j*1.382,street+.018,turn?-415.156+(j-5)*1.688:-415.156+.123*k,.331,.013,.039,honey,.678,0,[0,(turn?-pi/2:0)+k*pi/4,0]);
  }
  box(-109.821,floor-.111,z,1.626,.221,2.452,stone);
  box(-109.824,floor+2.647,z,1.568,.386,2.493,ink);
  box(-110.418,floor+2.561,z,.244,.409,2.396,ink);
  art.tile(1,-110.636,floor+2.563,z,2.291,.341,-pi/2,1.71);
  box(x,street+.019,z-2.214,2.59,.019,1.75,stone,0,3);
  for(let s of S)box(x+s*1.251,street+.037,z-2.214,.027,.023,1.658,pale,1.21);
  const items=[],m=new T.Matrix4(),vec=new T.Vector3(),q=new T.Quaternion();
  function move(x,y,z,w,h,d,c,k,a=0,gain=1){
    items.push({p:new T.Vector3(x,y,z),s:new T.Vector3(w,h,d),c:new T.Color(c).multiplyScalar(gain),k,a});
  }
  move(x,-.069,z,2.492,.16,2.466,0x312939,'cab');
  move(x,2.539,z,2.501,.13,2.51,0x261f2d,'cab');
  move(x,2.456,z,1.541,.025,1.647,pale,'cab',0,.97);
  for(let k of S){
    move(x,.017,z+k*1.019,2.178,.013,.022,brass,'cab');
    move(x+k*1.089,.017,z,.022,.013,2.032,brass,'cab');
    for(let i of S)move(x+k*1.123,1.231,z+i*1.14,.053,2.47,.058,0x986649,'cab');
    for(const v of [0,1]){
      const door=(p,y,b,w,h,d,c)=>v?move(x-1.29+b,floor+y,z+k*p,d,h,w,c,'top',k):move(x+k*p,street+y,z-1.29+b,w,h,d,c,'street',k);
      door(.44,1.244,0,.872,2.472,.057,0x242332);
      door(.441,1.296,-.004,.648,2.208,.066,0x3b3339);
      for(let j=0;j<4;j++)door(.263+.118*j,1.273,0,.014,2.108,.084,0x906a51);
      door(.045,1.239,0,.068,2.466,.089,brass);
      door(.098,1.239,0,.015,1.873,.091,teal);
    }
  }
  for(let y of [.129,.987,2.271]){
    move(x,y,z+1.119,2.271,.056,.062,brass,'cab');
    move(x+1.12,y,z,.061,.055,2.272,brass,'cab');
  }
  const car=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),items.length);
  car.name='HALO · glazed lift';car.instanceMatrix.setUsage(T.DynamicDrawUsage);
  car.frustumCulled=false;car.userData.animated=true;f.root.add(car);
  items.forEach((o,i)=>car.setColorAt(i,o.c));
  function tick(p){
    const onShaft=Math.abs(p.x-X)<1.44&&Math.abs(p.z-Z)<1.44;
    const v=clamp((p.y-street-1.8)/(floor-street));
    const height=onShaft?v:(v>.61?1:0);
    const within=Math.hypot(p.x-X,p.z-Z);
    const lower=ease((4.86-within)/1.51)*(1-ease(height/.044));
    const upper=ease((6.28-within)/1.8)*ease((height-.96)/.04);
    if(car.userData.state===height+lower*2+upper*4)return;
    car.userData.state=height+lower*2+upper*4;
    for(let i=0;i<items.length;i++){
      const {p,s,k,a}=items[i];vec.copy(p);
      if(k==='cab')vec.y+=street+height*(floor-street);
      else if(k==='top')vec.z+=a*.845*upper;
      else vec.x+=a*.845*lower;
      car.setMatrixAt(i,m.compose(vec,q,s));
    }
    car.instanceMatrix.needsUpdate=true;
  }
  tick({x:0,y:0,z:0});return tick;
}


// A continuous service floor covers both landings. Bridge thresholds and
// timbers sit within a couple of centimetres of it, with no camera snap.
function shell(a){
  const {box,rod,beam,pane,tile,light}=a;
  function bay(x,z,length,yaw,door=0,width=0){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const h=z< -420?3.21:2.82;
    const part=(l,r,y,v,depth,colour,em=0,mat=2,b=0)=>{
      const u=(l+r)*.5;
      box(x+u*c+s*b,y,z-u*s+c*b,r-l,v,depth,colour,em,mat,[0,yaw,0]);
    };
    function panels(l,r){
      const n=Math.ceil((r-l)/2.76);
      part(l,r,.106,.213,.212,ink);
      part(l,r,.228,.043,.225,brass,0,4);
      part(l,r,h-.181,.265,.197,ink);
      part(l,r,h-.322,.048,.224,brass,0,4);
      for(let k=0;k<=n;k++){
        const u=l+(r-l)*k/n;
        part(u-.042,u+.042,h*.5,h,.147,k%2?stone:ink);
        part(u-.012,u+.012,h*.5,h-.311,.179,brass,0,4);
        if(k===0)continue;
        const w=(r-l)/n,t=u-w*.5;
        pane(x+t*c,h*.5,z-t*s,w-.067,h-.339,yaw,teal);
      }
    }
    if(!width){panels(-length*.5,length*.5);return}
    const lo=door-width*.5,hi=door+width*.5;
    panels(-length*.5,lo);panels(hi,length*.5);
    for(let t of [lo,hi]){
      part(t-.113,t+.113,1.27,2.54,.221,brass,0,4);
      part(t-.017,t+.017,1.25,2.32,.251,pale,1.06);
    }
    part(lo,hi,(h+2.43)*.5,h-2.43,.17,ink);
  }
  const deck=(x,z,w,d,h,wood)=>{
    box(x,-.062,z,w,.124,d,wood,0,1);
    box(x,h,z,w,.126,d,0x483e42,0,3);
    for(let j=0;j<=Math.floor(d/.249);j++){
      const u=z-d*.5+.249*j;
      box(x,.0015,u,w,.003,.006,0x382627);
      for(let i=-2;i<3;i++){
        const a=x+i*4.1+(j%4-1.5)*.96;
        if(a>x-w/2&&a<x+w/2)box(a,.002,u+.112,.005,.003,.213,0x3e3030);
      }
    }
  };
  deck(-122,-404.62,18.84,11.71,2.838,0x926040);
  const corners=[];
  for(const s of S){
    const x=-122+s*10.55;
    deck(x,-404.62,2.26,8.13,2.838,0x926040);
    for(let k of S){
      const z=-404.62+k*4.96;
      const rot=[0,-s*k*.901,0];
      box(x,1.412,z,.173,2.833,2.953,0x80513b,0,1,rot);
      box(x,2.612,z,.217,.058,2.927,honey,.59,2,rot);
      for(const y of [floor,floor+2.777])corners.push(
        -122+s*9.42,y,-404.62+k*4.065,-122+s*11.68,y,-404.62+k*4.065,-122+s*9.42,y,-404.62+k*5.855
      );
      for(let i=-6;i<=6;i++)box(x+k*s*i*.131,1.473,z-i*.103,.089,2.19,.091,brass,0,4);
    }
  }
  const caps=new T.BufferGeometry();
  caps.setAttribute('position',new T.Float32BufferAttribute(corners,3));caps.computeVertexNormals();
  const timber=new T.Mesh(caps,new T.MeshLambertMaterial({color:0x744332,side:T.DoubleSide}));
  timber.name='HALO · chamfer inlays';a.f.root.add(timber);
  bay(-122,-410.475,18.84,pi,-3,3.19);
  bay(-122,-398.765,18.84,0);
  bay(-110.32,-404.62,8.13,pi/2,.23,2.35);
  bay(-133.68,-404.62,8.13,-pi/2);
  deck(-124,-434.609,20.26,10.232,3.23,0x8e5740);
  bay(-124,-429.5,20.26,0,5,3.19);
  for(const s of S){
    box(-124+s*10.11,1.624,-434.643,.148,3.246,10.241,stone);
    box(-124+s*10.01,3.076,-434.643,.149,.068,10.18,pale,1.21);
  }
  box(-124,1.61,-439.66,20.19,3.24,.151,0x39404b);
  for(const [z,face,mark] of [[-410.475,pi,5],[-429.5,0,2]]){
    tile(mark,-119,2.603,z+Math.cos(face)*.109,2.58,.323,face,1.62);
    tile(face===0?5:4,-119,2.603,z-Math.cos(face)*.11,2.58,.323,face+pi,1.61);
  }
  // Tapered runner, timber handrail and luminaires inside the truss.
  box(-119,-.059,-419.988,4.14,.117,19.06,stone,0,3);
  box(-119,.006,-419.988,2.854,.011,19.04,0x214854,0,6);
  for(let s of S){
    box(-119+s*1.364,.015,-419.988,.032,.011,19.064,brass,.44);
    box(-119+s*1.295,.014,-419.988,.013,.012,19.064,honey,.34);
    box(-119+s*1.878,1.036,-419.988,.106,.089,18.871,0x986845,0,1);
    box(-119+s*1.869,.965,-419.988,.071,.018,18.87,pale,.92);
    for(let j=0;j<13;j++){
      const z=-428.61+j*1.421;
      rod(-119+s*1.883,.62,z,.031,.802,brass);
      beam([-119+s*1.886,.698,z],[-119+s*2.12,.779,z],.027,brass);
      box(-119+s*1.538,.01,z,.233,.019,.053,j%2?pale:teal,j%2?.94:.64);
    }
  }
  for(let k=0;k<11;k++){
    const z=-428.534+k*1.701;
    box(-119,.011,z,2.413,.015,.015,0x32636b);
    if(k%2===0)light(-119,2.48,z,-.41);
  }
  for(const z of [-409.896,-430.09]){
    for(let k=0;k<4;k++)box(-119,.017,z+.13*(k-1.5),3.283,.02,.042,brass,0,4);
  }
}

function workspace(scene,map,glass,block){
  const f=foundry(scene,map,{name:'DOWNTOWN · HALO 03'});
  const soft=foundry(f.root,map,{name:'Loft · upholstery'});
  const art=prints(f.root),lights=[],walls=[],barriers=[];
  const aw=768,ah=1152,canvas=document.createElement('canvas');
  canvas.width=aw;canvas.height=ah;
  const c=canvas.getContext('2d');
  c.fillStyle='white';c.fillRect(0,0,aw,ah);c.scale(24,24);c.translate(136,443);
  const shade=new T.CanvasTexture(canvas);shade.flipY=false;
  function shadow(x,z,w,d,g=.77){
    c.save();c.translate(x,z);c.scale(.711*w+.249,.711*d+.238);
    const rad=c.createRadialGradient(0,0,.21,0,0,1);
    rad.addColorStop(0,'rgba(0,0,0,'+g+')');rad.addColorStop(.61,'rgba(0,0,0,'+g*.81+')');rad.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=rad;c.fillRect(-1,-1,2,2);c.restore()
  }
  function stop(x,z,w,d,r=.31,tall=false){
    walls.push([x-w*.5-r,x+w*.5+r,z-d*.5-r,z+d*.5+r]);
    if(tall)barriers.push([x-w*.5,x+w*.5,z-d*.5,z+d*.5]);
    shadow(x,z,w,d);
    if(tall||w>1.42||d>1.42){
      c.fillStyle=tall?'rgba(0,0,0,.162)':'rgba(0,0,0,.103)';
      for(let k=0;k<11;k++){
        const r=k*.038;
        c.fillRect(x-w*.5-r,z-d*.5-r,w+r*2,d+r*2);
      }
    }
  }
  function material(f){
    let m=f.shader;
    m.uniforms.shade={value:shade};
    m.fragmentShader='uniform sampler2D shade;\n'+m.fragmentShader.replace('if(p.z<14.){',`
      if(p.z < -395.){
        float y=p.y-13.59;
        vec3 skylight=vec3(.134,.27,.52)*max(.0,.44+n.z*.56);
        c+=albedo*skylight*exp(-abs(p.z+398.76)*.32);
        c+=albedo*vec3(.151,.109,.055)*(.74+n.y*.49);
        c+=smoothstep(-1.,.04,n.y)*rectangular(vec3(mod(-p.x,4.4)-2.2,16.17-p.y,mod(-p.z,3.14)-1.57),n,V,
                       vec3(1.33,.71,.37),roughness);
      }else if(p.z<14.){`).replace('gl_FragColor=vec4(mix(c,',`
        if(p.y>13.4&&p.y<14.62){
          vec2 st=(p.xz+vec2(136.,443.))/vec2(32.,48.);
          float occ=texture2D(shade,st).r;
          c*=mix(.104+.896*occ,1.,smoothstep(.049,.54,p.y-13.59));
        }
        if(material==6.){
          vec2 weave=vec2(p.x+.63*p.y,p.z+.71*p.y);
          float fibers=.5+.5*cos(1582.*weave.x)*sin(1535.*weave.y);
          c*=.71+.53*grain+.21*fibers*(1.-smoothstep(.17,1.94,distanceToEye));
          c+=albedo*(.077+.16*fres2);
        }
        gl_FragColor=vec4(mix(c,`);
  }
  material(f);material(soft);
  const box=(x,y,z,...args)=>f.box(x,floor+y,z,...args);
  const cushion=(x,y,z,...args)=>soft.box(x,floor+y,z,...args);
  const rod=(x,y,z,...args)=>f.rod(x,floor+y,z,...args);
  const beam=([x,y,z],[u,v,w],...args)=>f.beam([x,y+floor,z],[u,v+floor,w],...args);
  const ball=(x,y,z,...args)=>f.item('dome',x,floor+y,z,...args);
  const hoop=(x,y,z,d,...args)=>f.item('hoop',x,floor+y,z,d,d,d,...args);
  const pane=(x,y,z,...args)=>glass.panel(x,floor+y,z,...args);
  const tile=(id,x,y,z,...args)=>art.tile(id,x,y+floor,z,...args);
  const light=(x,y,z,w)=>lights.push([x,y+floor,z,w]);
  function finish(){
    shade.needsUpdate=true;
    art.flush();f.flush();soft.flush();
    for(const node of soft.root.children){
      const g=new RoundedBoxGeometry(1,1,1,1,.173);
      g.setAttribute('finish',node.geometry.getAttribute('finish'));
      node.geometry.dispose();node.geometry=g;
    }
    wireLights(f,lights);wireLights(soft,lights);
  }
  return {block,glass,art,box,rod,beam,ball,hoop,pane,tile,cushion,light,stop,shadow,f,finish,walls,barriers,floor};
}

export function mezzanine(scene,block,map,district){
  const a=workspace(scene,map,district.glass,block);
  const lift=elevator(a.f,a.glass,a.art,block);
  shell(a);
  const alive=furnish(a);
  a.finish();
  function allowed(x,z){
    const w=Math.abs(x+122),d=Math.abs(z+404.62);
    const flat=w<11.26&&d<5.42&&w*.792+d<12.806;
    const span=Math.abs(x+119)<(z> -411.39||z< -428.6?1.126:1.506)&&z>=-429.98&&z<=-410.0;
    const hall=Math.abs(x+124)<9.702&&z< -429.906&&z> -439.181;
    if(!(flat||span||hall))return false;
    for(const [l,r,n,s] of a.walls)if(x>l&&x<r&&z>n&&z<s)return false;
    return true;
  }
  // Conversation tests use the partitions at head height, so a low table or
  // lending counter blocks the feet without preventing a conversation.
  scene.userData.mezzanine={floor,eye,ground,entry,ride,radius:1.72,allowed,walls:a.barriers};
  return (t,camera)=>{
    const p=camera.position;
    const active=Math.hypot(p.x+121,p.z+418,p.y-14)<98;
    a.f.root.visible=active;
    if(active){lift(p);alive(t,p)}
  }
}

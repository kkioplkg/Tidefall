import * as T from 'three';
import {foundry} from './foundry.js';
import {grainTex,noise} from './sky.js';
import {ink} from './lettering.js';
import {plantConservatory} from './skyport-flora.js';

const X=-47.5,Y=39,Z=2.4,L=11.86,A=13.6,B=10.85;
const tau=Math.PI*2;
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=t=>(t=clamp(t),t*t*(3-2*t));
const ellipse=(a,w=0,y=Y)=>[X+(A-w)*Math.sin(a),y,Z-(B-w)*Math.cos(a)];
const iris=0x94fae9,saffron=0xffc475,moon=0xbdeaff,cobalt=0x37445a,navy=0x142336,graphite=0x242434;
const brass=0xc08d52,wood=0x955947,steel=0x8098ab,cream=0xf1d3a6;
// Easting relative to the shaft, northing in world space, footprint radii.
const beds=[
  [-6.78,-2.12,2.28,1.82], [6.98,-1.64,2.42,1.92],
  [-8.89,4.54,2.26,1.52], [8.49,4.93,2.10,1.63],
  [-4.65,7.62,1.57,1.24], [4.87,7.27,1.51,1.18],
  [-3.55,-5.41,1.31,.81], [3.14,-5.59,1.42,.77],
];

// All three public poses are at eye level. A pure time parameter keeps a
// returning ride on the same track and allows deterministic movie capture.
function ride(u){
  u=clamp(u);
  const board=smooth(u/.12)*smooth((1-u)/.12);
  const v=clamp((u-.12)/.76);
  const speedRamp=.176;
  const dy=v<speedRamp?.5*v*v/speedRamp:
    v>1-speedRamp?1-speedRamp-.5*(1-v)*(1-v)/speedRamp:v-.5*speedRamp;
  const lift=dy/(1-speedRamp);
  const vista=Math.sin(Math.PI*v);
  return {x:X,y:1.8+Y*lift,z:8.35+(L-8.35)*board,
    a:.108*vista*vista,b:.132-.042*lift-.063*vista*vista};
}
function allowed(x,z){
  const u=x-X;
  if(!Number.isFinite(x+z))return false;
  if((u/(A-.52))**2+((z-Z)/(B-.52))**2>1)return false;
  if(z>9.42&&Math.abs(u)<2.69)return false;
  for(const [dx,p,w,d] of beds){
    if(((u-dx)/(w+.45))**2+((z-p)/(d+.45))**2<1)return false;
  }
  return true;
}
export function skyport(scene,block){
  const info={y:Y,ground:{...ride(0),a:Math.PI,b:.11},entry:ride(1),
    view:{x:X,z:1.1,y:Y+1.8,a:-.01,b:.088},allowed,radius:2.15,ride};
  scene.userData.skyport=info;
  block(X-2.19,X+2.19,9.81,13.88);
  const random=grainTex();
  const framework=foundry(scene,random,{name:'AERIE · 39'});
  const {root}=framework;
  const elapsed={value:0};
  const cabin=liftTower(framework,random);
  terrace(framework,random,elapsed);
  const flora=plantConservatory(root,[X,Y],beds,random,elapsed);
  const refresh=framework.flush();
  return (t,camera)=>{
    elapsed.value=t;
    refresh(t,camera);
    flora(camera);
    cabin(t,camera);
  };
}

function signs(root){
  const c=document.createElement('canvas');c.width=1536;c.height=1024;
  const g=c.getContext('2d');
  const sun='#ffbc73',pale='#fff5d1',blue='#89fcf1',dark='#061324';
  function line(x,y,X,Y,w,colour){
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=colour;g.lineWidth=w;g.stroke();
  }
  function circle(x,y,r,w,col){
    g.beginPath();g.arc(x,y,r,0,tau);
    if(w===0){g.fillStyle=col;g.fill()}else{g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  }
  function emblem(x,y,r){
    g.save();g.translate(x,y);g.scale(r/100,r/100);
    circle(0,0,98,3,sun);
    circle(0,-38,33,0,sun);
    for(let i=0;i<5;i++){
      const x=87-i*11;
      g.beginPath();g.moveTo(-x,19+i*10);
      g.quadraticCurveTo(-x,8+i*12,-18,-21+i*11);g.lineTo(0,13+i*15);
      g.lineTo(18,-21+i*11);g.quadraticCurveTo(x,8+i*12,x,19+i*10);
      g.lineWidth=4.2;g.strokeStyle=i%2===0?blue:pale;g.stroke();
    }
    g.restore();
  }
  g.fillStyle=dark;g.fillRect(0,0,c.width,c.height);
  for(let j=0;j<2;j++){
    const y=j*340;
    line(24,y+15,1512,y+15,3,sun);line(24,y+325,1512,y+325,3,sun);
    emblem(196,y+169,119);
    ink(g,'parallel','AERIE',767,y+134,137,pale,676,12);
    ink(g,'mono',j?'SOUTH QUAY':'SKY GARDEN',771,y+265,41,blue,607,23);
    line(1167,y+74,1167,y+268,3,sun);
    ink(g,'arcade',j?'00':'39',1344,y+169,109,sun,182,9);
    const f=j?-1:1;
    line(1271,y+161-77*f,1344,y+158-103*f,7,blue);
    line(1344,y+158-103*f,1417,y+161-77*f,7,blue);
  }
  for(let j=0;j<2;j++){
    let x=324*j;
    circle(x+162,847,109,6,j?sun:blue);
    for(let k=0;k<34;k++){
      const a=tau*k/34;
      line(x+162+Math.cos(a)*123,847+Math.sin(a)*123,x+162+Math.cos(a)*130,847+Math.sin(a)*130,3,pale);
    }
    const d=j?-1:1;
    for(let t of [-1,1]){line(x+105,847+21*d*t,x+162,807+21*d*t,10,pale);line(x+162,807+21*d*t,x+219,847+21*d*t,10,pale);}
    if(j){
      g.fillStyle=dark;g.fillRect(x+78,767,168,162);
      for(let t of [-1,1]){line(x+105,825+21*d*t,x+162,865+21*d*t,10,pale);line(x+162,865+21*d*t,x+219,825+21*d*t,10,pale);}
    }
  }
  emblem(814,850,133);
  ink(g,'mono','AERIE',1264,781,72,pale,441,12);
  ink(g,'mono','OBSERVATORY',1264,899,39,blue,445,8);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const coords=[],uv=[],idx=[];
  function label(tile,x,y,z,w,h,dir=0){
    const [u,v,W,H]=[[0,0,1536,340],[0,340,1536,340],[0,680,324,344],[324,680,324,344],[648,680,888,344]][tile];
    const i=coords.length/3;
    for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      coords.push(x-Math.cos(dir)*a*w*.5,y+b*h*.5,z-Math.sin(dir)*a*w*.5);
      uv.push((u+(a>0?W-3:3))/1536,1-(v+(b>0?3:H-3))/1024);
    }
    idx.push(i,i+1,i+2,i,i+2,i+3);
  }
  for(let j=0;j<2;j++){
    const y=j*Y;
    label(j,X,y+3.46,9.568,3.52,.781);
    label(2+j,X-1.519,y+1.36,9.572,.335,.355);
    for(let k of [-1,1])label(4,X+2.123*k,y+2.58,L,2.15,.83,k*Math.PI*.5);
  }
  label(0,X,Y-.41,9.776,2.65,.574,Math.PI);
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(idx);
  const mat=new T.MeshBasicMaterial({map,color:new T.Color(1.92,1.82,1.74)});
  const mesh=new T.Mesh(geometry,mat);mesh.name='Aerie · wayfinding';root.add(mesh);
}

function interior(root){
  const c=document.createElement('canvas');c.width=1024;c.height=1024;
  const g=c.getContext('2d');
  g.fillStyle='#071421';g.fillRect(0,0,c.width,c.height);
  g.strokeStyle='#996655';g.lineWidth=5;g.strokeRect(21,21,982,982);
  g.strokeStyle='#674545';g.lineWidth=2;g.strokeRect(38,38,948,948);
  g.beginPath();g.arc(510,400,261,0,tau);
  g.strokeStyle='#ba8c63';g.lineWidth=4;g.stroke();
  const wash=g.createRadialGradient(500,395,0,503,406,312);
  wash.addColorStop(0,'#337673');wash.addColorStop(1,'#0d151e');
  g.fillStyle=wash;g.fill();
  for(let j=0;j<6;j++){
    g.save();g.translate(512,391);g.rotate(j*tau/6);
    for(let n=0;n<3;n++){
      g.beginPath();g.moveTo(0,0);
      const a=129+n*11,b=300+n*27;
      g.bezierCurveTo(-a,-110,-4,-163,18,-b);
      g.bezierCurveTo(10,-225,172,-151,0,0);
      g.strokeStyle=n===0?'#7cccb9':'#be905e';g.lineWidth=n===0?5:2;
      g.stroke();
    }
    g.restore();
  }
  g.beginPath();g.arc(512,390,22,0,tau);g.fillStyle='#ecc17c';g.fill();
  ink(g,'mono','ORBITAL BOTANY',512,798,61,'#bfdbcb',804,16);
  ink(g,'mono','AERIE    /    39',512,901,33,'#b5865c',512,10);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
  const poster=new T.Mesh(new T.PlaneGeometry(1.94,1.94),
    new T.MeshBasicMaterial({map:texture,color:new T.Color(.86,.81,.74)}));
  poster.position.set(X,1.91,L+1.128);poster.rotation.y=Math.PI;
  poster.name='Aerie · botanical seal';root.add(poster);
}

function liftTower(f,random){
  const {root,box,beam,rod,cable,cluster}=f;
  signs(root);
  // A freestanding glazed tower on the sea side of the pump house.
  // Only the landward face carries the winding machinery and cable chases.
  cluster('mast');
  box(X,Y*.5+2.18,L+1.72,4.13,Y+4.5,.34,navy,0,2);
  box(X,Y*.5+2.17,L+1.48,2.45,Y+4.44,.17,cobalt,0,2);
  for(let k of [-1,1]){
    const x=X+k*1.91;
    for(let d of [L-1.65,L+1.57]){
      box(x,Y*.5+2.35,d,.28,Y+4.81,.34,graphite,0,2);
      box(x+k*.078,Y*.5+2.32,d-.19,.087,Y+4.67,.088,brass,0,4);
      box(x-k*.031,Y*.5+2.32,d-.195,.036,Y+4.58,.051,iris,1.09);
    }
    rod(X+k*1.49,Y*.5+2.51,L+1.35,.053,Y+4.94,steel,0,2);
    box(X+k*1.15,Y*.5+2.2,L+1.297,.065,Y+4.43,.05,saffron,.81);
    for(let j=0;j<=10;j++){
      const y=j*3.9;
      box(x,y+.23,L,.28,.35,3.67,cobalt,0,2);
      box(x+k*.14,y+.12,L,.059,.06,3.65,brass,0,4);
      if(j<10)beam([x,y+.34,L-1.46*k],[x,y+4.08,L+1.46*k],.106,steel,0,2,'cube');
      if(j>0&&j<10){
        box(x+k*.135,y+.25,L-.71,.085,.073,1.85,iris,.96);
        box(X,y,L+1.36,3.54,.18,.17,graphite);
        if(j%2===1){
          box(X,y+.03,L+1.24,1.47,.091,.15,iris,.83);
          for(let n=-1;n<=1;n++)box(X+n*.23,y+.38,L+1.31,.053,.27,.07,brass,0,4);
        }
      }
    }
  }
  for(let j=0;j<2;j++){
    const base=Y*j;
    cluster('mast');
    box(X,base+3.46,9.74,4.21,.96,.322,navy,0,2);
    box(X,base+3.009,9.78,4.32,.089,.78,brass,0,4);
    box(X,base+2.924,9.679,3.12,.034,.18,cream,2.34);
    box(X,base+3.949,9.81,4.26,.059,.58,brass,0,4);
    box(X,base+.035,9.967,3.41,.063,.56,steel,0,2);
    box(X,base+.066,9.726,2.59,.023,.046,saffron,1.44);
    for(let k of [-1,1]){
      box(X+k*1.663,base+1.54,9.992,.61,3.05,.535,graphite,0,2);
      box(X+k*1.79,base+1.53,9.707,.071,3.02,.056,brass,0,4);
      box(X+k*1.381,base+1.61,9.692,.027,2.77,.067,iris,1.95);
      box(X+k*1.51,base+.192,9.714,.47,.31,.143,cobalt,0,2);
      box(X+k*2.056,base+2.57,L,.106,1.07,2.38,navy,0,2);
      box(X+k*2.064,base+3.128,L,.161,.067,2.41,brass,0,4);
      box(X+k*2.076,base+1.99,L,.151,.071,2.31,iris,.78);
      box(X+k*1.995,base+.17,L,.29,.35,3.73,graphite,0,2);
      box(X+k*2.13,base+.31,L,.05,.047,3.62,saffron,1.25);
      for(let i=0;i<5;i++){
        const y=base+.26+i*.34;
        box(X+k*1.978,y+.18,L,.061,.023,3.16,steel,0,2);
      }
    }
    cluster(j?'upper hinge':'lower hinge',29);
    box(X-1.518,base+1.355,9.647,.447,.793,.13,navy,0,2);
    box(X-1.518,base+1.622,9.57,.323,.044,.021,saffron,1.34);
    for(let i=-2;i<=2;i++)box(X-1.518+i*.046,base+1.094,9.576,.022,.084,.024,steel);
    // Recessed arrival dial is separate from the full-width promenade lights.
    for(let i=0;i<36;i++){
      const a=tau*i/36;
      const x=X+.83*Math.sin(a),z=8.35+.83*Math.cos(a);
      box(x,base+.016,z,.116,.012,i%3===0?.039:.019,i%3===0?iris:brass,i%3===0?.73:0,4,[0,a,0]);
    }
    for(let k of [-1,1]){
      for(let i=0;i<2;i++){
        const z=8.26+.3*i;
        beam([X+k*.29,base+.017,z],[X,base+.017,z+.137],.014,i?iris:saffron,.76,0,'cube');
      }
    }
    // Rivet bands at both entrance posts.
    for(let k of [-1,1]){
      for(let i=0;i<8;i++){
        const y=base+.21+i*.39;
        rod(X+k*1.919,y,9.721,.032,.083,brass,0,4,[Math.PI/2,0,0]);
      }
      for(let i=0;i<6;i++)box(X+k*1.581,base+2.331+i*.061,9.706,.259,.036,.067,steel);
    }
  }
  cluster('mast');
  box(X,Y+4.48,L,4.37,.55,4.02,graphite,0,2);
  box(X,Y+4.81,L,4.12,.13,3.75,brass,0,4);
  box(X,Y+4.31,L-2.043,3.47,.071,.095,iris,1.38);
  // An open-front vehicle leaves the horizon visible throughout the ride.
  const cabin=foundry(root,random,{name:'Glass elevator · 00 – 39'});
  interior(cabin.root);
  cabin.box(X,-.11,L,3.39,.23,3.32,navy,0,2);
  cabin.box(X,.011,L,3.26,.033,3.28,cobalt,0,2);
  cabin.box(X,3.59,L,3.44,.23,3.39,graphite,0,2);
  cabin.box(X,3.456,L,2.61,.038,2.52,cream,.68);
  cabin.box(X,1.76,L+1.195,3.42,3.47,.11,navy,0,2);
  for(let k of [-1,1]){
    cabin.box(X+k*1.608,1.75,L+1.13,.103,3.51,.17,brass,0,4);
    cabin.box(X+k*1.637,.53,L,.091,1.06,3.08,cobalt,0,2);
    cabin.box(X+k*1.63,1.078,L,.139,.089,3.15,brass,0,4);
    cabin.box(X+k*1.59,1.194,L,.046,.027,3.14,iris,.9);
    cabin.box(X+k*1.59,.067,L,.036,.026,3.21,saffron,1.52);
    cabin.box(X+k*1.639,1.77,L-1.473,.097,3.54,.123,brass,0,4);
    cabin.box(X+k*1.595,1.823,L-1.516,.045,3.39,.046,iris,1.17);
  }
  const update=cabin.flush();
  return (t,camera)=>{
    const p=camera.position;
    if(Math.abs(p.x-X)<2.51&&p.z>7.75&&p.z<14.04){
      cabin.root.position.y=T.MathUtils.clamp(p.y-1.8,0,Y);
    }else if(Math.abs(p.x-X)<20&&Math.abs(p.z-L)<25){
      cabin.root.position.y=p.y>Y*.61?Y:0;
    }
    update(t,camera);
  };
}


function deck(root,random,time,span){
  const shape=new T.Shape();
  for(let j=0;j<=144;j++){
    const [x,y,z]=ellipse(Math.PI+span*j/144+(tau-span)/2,.01);
    if(!j)shape.moveTo(x-X,Z-z);
    else shape.lineTo(x-X,Z-z);
  }
  const gap=A*Math.sin((tau-span)/2);
  shape.lineTo(gap,Z-9.708);shape.lineTo(-gap,Z-9.708);shape.closePath();
  const slab=new T.ExtrudeGeometry(shape,{depth:.78,steps:1,bevelSegments:3,bevelSize:.05,bevelThickness:.052});
  slab.rotateX(-Math.PI/2);slab.translate(X,Y-.832,Z);
  const material=new T.ShaderMaterial({
    uniforms:{randMap:{value:random},t:time,centre:{value:new T.Vector3(X,Y,Z)},
      bed:{value:beds.map(([dx,z,w,d])=>new T.Vector4(X+dx,z,w,d))}},
    vertexShader:`
      varying vec3 p,n;
      void main(){
        p=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:noise+`
      varying vec3 p,n;
      uniform vec3 centre;
      uniform vec4 bed[8];
      uniform float t;
      float stripe(float d,float w,float aa) {
        return 1.-smoothstep(max(0.,w-aa),w+aa,abs(d));
      }
      void main(){
        vec3 view=cameraPosition-p;
        float dist=length(view);
        vec3 eye=view/max(dist,.001);
        vec2 v=p.xz-centre.xz;
        float edge=(1.-length(v/vec2(13.6,10.85)))*11.;
        float local=p.y-centre.y;
        float wear=noise(v*38.6);
        vec3 dusk=vec3(.015,.024,.041);
        vec3 mint=vec3(.247,1.,.83);
        vec3 sand=vec3(1.,.554,.19);
        vec3 c=dusk;
        if(n.y>.41){
          vec2 delta=v+vec2(0.,1.3);
          float r=length(delta),a=atan(delta.x,-delta.y+.0001);
          float px=max(.0008,fwidth(r)*.62);
          float patina=noise(v*2.)*.49+noise(v*5.5)*.38+.13*mix(wear,.5,smoothstep(4.,13.,dist));
          vec2 uv=v*vec2(.62,1.08);
          uv.x+=mod(floor(uv.y),2.)*.49;
          vec2 q=abs(fract(uv)-.5);
          vec2 footprint=max(vec2(.0001),.51*fwidth(v));
          float seam=max(stripe(q.x-.5,.005,footprint.x),stripe(q.y-.5,.009,footprint.y));
          float roughness=.19+.41*patina;
          c=mix(vec3(.046,.054,.072),vec3(.008,.017,.035),.34+.41*noise(floor(uv)+.7));
          c*=.64+.76*patina+.13*(wear-.5);
          float f=pow(max(0.,1.-eye.y),3.);
          float drips=smoothstep(.36,.71,patina+.26*noise(v*1.6));
          vec3 R=reflect(-eye,vec3(0.,1.,0.));
          float horizon=exp(-abs(R.y)*6.);
          float az=atan(R.x,-R.z);
          float nearGold=exp(-abs(az+.235)*8.);
          vec3 sky=mix(vec3(.024,.047,.109),vec3(.123,.084,.14),horizon);
          sky+=nearGold*vec3(.27,.109,.038)*exp(-3.4*abs(R.y-.22))*(.4+.79*noise(v*8.5));
          c+=sky*(.19+f*.82)*drips;
          c*=1.-.72*seam;
          for(int i=0;i<8;i++){
            vec2 s=(p.xz-bed[i].xy)/bed[i].zw;
            float d=length(s)-1.;
            vec3 flora=i==0||i==3||i==5||i==7?vec3(.22,.49,.39):vec3(.57,.214,.063);
            float spill=exp(-max(0.,d)*2.);
            float spec=pow(max(0.,dot(normalize(s+vec2(.001)),eye.xz)),9.);
            c+=flora*spill*(.078+.58*spec*(.44+patina))*(.24+.76*drips);
            c*=mix(.31,1.,smoothstep(.0,.24,d));
          }
          float edgeAA=max(.0007,.62*fwidth(edge));
          c+=sand*.29*stripe(edge-.55,.006,edgeAA);
          c+=mint*.36*stripe(edge-.61,.014,edgeAA);
          c+=mint*.033*exp(-abs(edge-.58)*7.3);
          float path=abs(abs(delta.x)-1.32);
          float dash=step(.71,fract(delta.y*.74));
          c+=sand*(.13+.46*dash)*stripe(path,.012,.6*footprint.x)*smoothstep(2.,2.5,delta.y);
          // A 96-division marine astrolabe, worked into the glazed ceramic.
          float disk=1.-smoothstep(2.55,2.57,r);
          if(disk>.0){
            float angle=a*15.278875;
            float tick=stripe(fract(angle+.5)-.5,.043,max(.003,.59*fwidth(angle)));
            float big=step(.6,mod(floor(angle+.5),4.));
            vec3 face=vec3(.011,.024,.036)*(.58+.79*noise(delta*28.));
            face+=vec3(.015,.044,.051)*(1.-r*.27);
            face+=sand*.42*(stripe(r-2.48,.021,px)+stripe(r-2.42,.005,px));
            face+=sand*.47*tick*smoothstep(2.04+.18*big,2.09+.18*big,r)*(1.-smoothstep(2.36,2.37,r));
            face+=mint*.53*(stripe(r-2.038,.008,px)+stripe(r-.671,.011,px));
            face+=sand*.36*stripe(r-1.925,.007,px);
            float arc=length(vec2(delta.x*.76+delta.y*.65,delta.y*.76-delta.x*.65)*vec2(.67,1.85));
            face+=sand*.19*stripe(arc-1.17,.009,px);
            float spoke=abs(sin(a*4.))*r;
            float glint=pow(max(0.,cos(a*8.)),16.);
            face+=mint*.38*stripe(spoke,.019,px)*(1.-smoothstep(.49,1.87,r));
            face+=sand*glint*(.74+.2*cos(.46*t+r*2.))*smoothstep(.05,.24,r)*(1.-smoothstep(.35,1.34,r));
            face+=mint*.65*stripe(r-.218,.019,px);
            face+=sky*drips*(.21+.64*f);
            c=mix(c,face,disk);
          }
        }else{
          float plating=step(.14,fract((v.x+v.y)*.78));
          float vein=abs(fract((v.x+v.y)*.83)-.5);
          c=mix(vec3(.009,.012,.022),vec3(.034,.032,.049),.63*plating+.22*wear);
          c+=mint*.23*exp(-abs(local+.35)*92.)*plating;
          c+=sand*.11*exp(-abs(local+.61)*87.);
          c+=vec3(.014,.061,.063)*exp(-abs(edge)*.57);
        }
        gl_FragColor=vec4(mix(c,vec3(.093,.065,.137),1.-exp(-.0027*max(dist-12.,0.))),1.);
      }
    `
  });
  const mesh=new T.Mesh(slab,material);mesh.name='Aerie · marine astrolabe';root.add(mesh);
}


function terrace(f,random,time){
  const {root,cluster,box,beam,cable,rod,item}=f;
  const gap=2.27,opening=Math.asin(gap/A);
  const span=tau-2*opening;
  deck(root,random,time,span);
  cluster('balcony');
  const glassGeo={p:[],uv:[],idx:[]};
  function pane(a,b,c,d,u=0,v=1){
    const j=glassGeo.p.length/3;
    glassGeo.p.push(...a,...b,...c,...d);
    glassGeo.uv.push(u,0,v,0,v,1,u,1);glassGeo.idx.push(j,j+1,j+2,j,j+2,j+3);
  }
  // A cantilever in three nested shells sweeps up from the pump-house.
  for(let k of [-1,1]){
    for(let j=0;j<3;j++){
      const end=[X+k*(4.25+j*4.05),Y-.76,-6.0+j*4.63];
      const begin=[X+k*(1.84+j*.04),16+j*4.31,L+1.36];
      const points=[begin,[begin[0]+k*.37,begin[1]+6.01,L-.66],
        [X+k*(2.11+j*2.66),Y-4.77,5.67+j*.84],
        [X+k*(4.01+j*3.79),Y-1.68,-1.16+j*3.87],end];
      cable(points,.327,cobalt,0,2,15);
      cable(points.map(([x,y,z])=>[x+.231*k,y-.131,z-.19]),.054,brass,0,4,15);
      if(j===0)cable(points.map(([x,y,z])=>[x+.118*k,y-.267,z-.197]),.027,iris,.86,0,15);
    }
    for(let j=0;j<3;j++){
      const x=X+k*(2.44+j*2.19);
      beam([x,22.6+j*2.52,21.63],[x,Y-1.09,8.62],.32,cobalt,0,2,'cube');
      beam([x,Y-1.08,7.55],[x,Y-1.09,22.3],.28,graphite,0,2,'cube');
      beam([x,27.4,21.52],[x,Y-1.25,21.52],.32,graphite,0,2,'cube');
      beam([x,Y-1.46,8.] ,[x,Y-1.46,21.6],.04,saffron,.76);
    }
  }
  for(let j=0;j<3;j++){
    box(X,Y-1.18,8.62+j*5.54,13.96,.61,.44,cobalt,0,2);
    box(X,Y-1.57,8.62+j*5.54,13.62,.096,.48,brass,0,4);
  }
  const at=(j,R=0,h=0)=>ellipse(Math.PI+opening+j/108*span,R,Y+h);
  for(let j=0;j<108;j++){
    for(const [inset,h,r,c,glow,finish] of [[.14,1.084,.043,brass,0,4],[.14,.126,.058,cobalt,0,2],
       [.02,-.07,.062,brass,0,4],[-.017,-.58,.045,iris,.71,0],[.33,-.88,.116,cobalt,0,2]]){
      beam(at(j,inset,h),at(j+1,inset,h),r,c,glow,finish);
    }
    pane(at(j,.138,.136),at(j+1,.138,.136),at(j+1,.138,1.062),at(j,.138,1.062));
    if(j%3===0){
      const p=at(j,.14,.56);
      rod(...p,.042,1.12,steel,0,2);
      rod(...at(j,.14,.17),.078,.32,cobalt,0,2);
      rod(...at(j,.14,.34),.083,.017,saffron,1.23);
    }
    if(j%6===3){
      beam(at(j,.21,-1.01),[X+(at(j)[0]-X)*.22,Y-1.87,Z+1.11],.129,graphite,0,2,'cube');
    }
  }
  for(let k of [-1,1]){
    const x=X+k*gap;
    box(x,Y+.54,11.32,.061,1.1,3.2,graphite,0,2);
    box(x,Y+1.102,11.32,.084,.05,3.21,brass,0,4);
    box(x+k*.08,Y+.32,11.32,.039,.043,2.98,iris,1.01);
  }
  // Translucent fins follow three barrel arches. The open centre is a
  // sight line facing the river; all six feet land in planting beds.
  const arch=(n,t)=>{
    const p=Math.PI*t,s=Math.sin(p),c=Math.cos(p);
    const [w,z,h,bias]=[[6.89,-1.84,9.51,-1.27],[8.68,4.74,9.33,-1.68],[4.76,7.43,6.77,.44]][n];
    return [X-w*c,Y+.45+h*s,z+bias*s-(n===2?-.17:.21)*c];
  };
  for(let n=0;n<3;n++){
    const count=48;
    for(let i=0;i<count;i++){
      const t=i/count,u=(i+1)/count,a=arch(n,t),b=arch(n,u);
      const follow=(p,dy,dz)=>[p[0],p[1]+dy,p[2]+dz];
      beam(a,b,.118,steel,0,2);
      beam(follow(a,.01,.151),follow(b,.01,.151),.072,brass,0,4);
      beam(follow(a,-.026,-.119),follow(b,-.026,-.119),.019,n===1?iris:cream,.73);
      if(n<2&&(i<15||i>=33)){
        const c=arch(n+1,u),d=arch(n+1,t);
        pane(a,b,c,d,t,u);
        if(i%4===0){
          beam(a,d,.051,cobalt,0,2);
          beam(follow(a,-.04,0),follow(d,-.04,0),.014,brass,0,4);
        }
      }
      if(i%6===0){
        item('dome',...a,.29,.27,.34,brass,0,4);
        if(n>0&&i!==0){
          const drop=i%12===0?.53:.97;
          rod(a[0],a[1]-drop*.5,a[2],.012,drop,brass,0,4);
          item('dome',a[0],a[1]-drop,a[2],.107,.238,.107,saffron,1.47);
        }
      }
    }
  }
  for(let i of [0,1]){
    for(let u of [.314,.686])beam(arch(i,u),arch(i+1,u),.088,brass,0,4);
  }
  // Hydroponic beds. Tapered ribs below the rim suggest a copper boat hull.
  for(const [dx,z,w,d] of beds){
    const x=X+dx;
    item('vent',x,Y+.226,z,w*2,.462,d*2,cobalt,0,2);
    item('rod',x,Y+.444,z,w*1.78,.157,d*1.78,graphite,0,2);
    item('rod',x,Y+.523,z,w*1.69,.031,d*1.69,0x201b27,0,3);
    for(let [v,h,r,c,p] of [[.98,.124,.031,brass,0],[.906,.381,.023,iris,.88],[.895,.501,.037,brass,0]]){
      const pos=i=>[x+w*v*Math.sin(tau*i/25),Y+h,z+d*v*Math.cos(tau*i/25)];
      for(let j=0;j<25;j++)beam(pos(j),pos(j+1),r,c,p,4);
    }
    cluster('greenhouse fittings',32);
    for(let j=0;j<15;j++){
      const a=tau*j/15;
      beam([x+w*.994*Math.cos(a),Y+.068,z+d*.994*Math.sin(a)],
        [x+w*.884*Math.cos(a+.051),Y+.45,z+d*.884*Math.sin(a+.051)],.032,brass,0,4);
    }
    cluster('balcony');
  }
  const glass=new T.BufferGeometry();
  glass.setAttribute('position',new T.Float32BufferAttribute(glassGeo.p,3));
  glass.setAttribute('uv',new T.Float32BufferAttribute(glassGeo.uv,2));
  glass.setIndex(glassGeo.idx);glass.computeVertexNormals();
  const glazing=new T.ShaderMaterial({
    side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,
    vertexShader:`
      varying vec3 wp,n;
      varying vec2 st;
      void main(){wp=position;n=normal;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      varying vec3 wp,n;
      varying vec2 st;
      void main(){
        vec3 eye=normalize(cameraPosition-wp);
        float f=1.-clamp(abs(dot(eye,normalize(n))),0.,1.);
        bool pane=wp.y<40.14;
        float stripe=pane?exp(-abs(st.y-.16)*165.):0.;
        float seam=pane?0.:exp(-abs(st.y-.5)*47.);
        vec3 c=mix(vec3(.036,.156,.191),vec3(.154,.329,.413),f);
        c+=vec3(.099,.25,.21)*(stripe+seam);
        float opacity=pane?.073:.184;
        gl_FragColor=vec4(c,opacity+.28*f*f+.32*stripe+.12*seam);
      }`
  });
  const panes=new T.Mesh(glass,glazing);panes.name='Aerie · rain fins';root.add(panes);
}


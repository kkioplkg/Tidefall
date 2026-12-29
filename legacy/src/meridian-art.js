import * as T from 'three';
import {ink} from './lettering.js';
import {random} from './sky.js';

// A single sign-writer's atlas. Black pixels outside the hairlines and
// lettering are transparent, so the metal fascia still catches the sunlight.
const tau=2*Math.PI;
const tones=['#ffd49c','#87dfff','#efe5d9','#ffbd60','#83ebd8','#ffdeaf','#e9b269','#9dcaff','#ffb584'];
const faces=['parallel','narrow','mono','arcade','narrow','parallel','parallel','arcade','mono'];
export function lettering(root,gates){
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=2048;
  const c=atlas.getContext('2d'),rand=random(4267),marks=[];
  const p=[],uv=[],ix=[],power=[];
  function path(d,t,w=3,fill=false){
    const line=new Path2D(d);
    c.strokeStyle=t;c.fillStyle=t;c.lineJoin='round';c.lineCap='round';c.lineWidth=w;
    if(fill)c.fill(line);else c.stroke(line);
  }
  function circle(x,y,r,t,w=3,solid=false){
    c.beginPath();c.arc(x,y,r,0,tau);
    if(solid){c.fillStyle=t;c.fill()}else {c.strokeStyle=t;c.lineWidth=w;c.stroke()}
  }
  function rect(x,y,w,h,t){c.fillStyle=t;c.fillRect(x,y,w,h)}
  function seal(i,t){
    const white='#fff1d5';
    c.save();c.translate(0,0);
    switch(i){
      case 0:
        for(const r of [-22,0,22])circle(r,0,38,t,3);
        path('M-67 0H67M0 56V-56',white,2);break;
      case 1:
        path('M-65 40L0-52L66 40L1 10Z',t,7);
        path('M-48 56L0 31L48 56M0-19V4',white,4);break;
      case 2:
        path('M-53-43H48L-48 43H53M-24-60H63M-63 60H25',t,5);
        circle(-26,-8,13,white,4);circle(26,8,13,white,4);break;
      case 3:
        circle(0,0,50,t,6);circle(0,0,36,t,3);
        path('M-57 0H57M0-60V60M-32 0L0-32L32 0L0 32Z',white,3);break;
      case 4:
        path('M-63 48L-9-52H10L63 48L37 35L0-29L-37 34Z',t,5);
        path('M-12 31L0 7L12 31Z',white,3,true);break;
      case 5:
        circle(0,0,48,t,3);
        for(let j=0;j<12;j++){
          c.rotate(tau/12);rect(-2,-62,4,j%3===0?23:9,t);
        }
        path('M-34-12L0 0L29-29',white,5);circle(0,0,7,white,1,true);break;
      case 6:
        circle(0,0,30,t,3);circle(0,0,24,t,2,true);
        for(let j=0;j<24;j++){
          c.rotate(tau/24);path('M0-37V'+(j%3===0?'-66':'-48'),white,j%3===0?4:2);
        }break;
      case 7:
        c.rotate(-.45);
        for(let k=0;k<3;k++){
          c.beginPath();c.ellipse(0,0,62,24,k*.93,0,tau);c.strokeStyle=t;c.lineWidth=4;c.stroke();
        }
        circle(0,0,9,white,2,true);break;
      case 8:
        path('M-50-43H11C68-43 68 43 11 43H-63L-39 22H10C40 22 40-22 10-22H-29Z',t,5);
        path('M-65 2H6M-49-7H6M-47 11H6',white,3);
    }
    c.restore();
  }
  for(const [i,[,,,,,,title,sub]] of gates.entries()){
    const t=tones[i],x=(i%2)*1024,y=Math.floor(i/2)*165;
    marks[i]=[x,y,1024,162];
    c.save();c.translate(x+112,y+80);seal(i,t);c.restore();
    c.save();c.translate(x,y);
    path('M206 30V132','#c2925c',2);
    ink(c,faces[i],title,589,64,i===6?82:76,t,i===6?501:635,i===3?7:13,{slant:i===1||i===8?.19:0});
    ink(c,'mono',sub,588,132,21,'#e3decf',Math.min(sub.length*30,500),15);
    c.restore();

    const u=(i%3)*682,v=831+Math.floor(i/3)*337;
    marks[10+i]=[u,v,678,333];
    c.save();c.translate(u,v);c.beginPath();c.rect(0,0,678,333);c.clip();
    rect(0,0,678,333,'#111423');
    const bg=c.createLinearGradient(0,0,678,333);
    bg.addColorStop(0,i%2?'#111e36':'#341e29');bg.addColorStop(1,'#101426');
    rect(0,0,678,333,bg);
    for(let k=0;k<145;k++)circle(rand()*678,rand()*333,.4+rand()*1.1,'#7a819b',.3,true);
    c.save();c.translate(i%2===0?495:181,165);
    c.rotate(-.24);
    for(let k=0;k<7;k++){
      c.beginPath();c.ellipse(0,0,210-k*13,138-k*12,k*.21,0,tau);c.lineWidth=1.1;
      c.strokeStyle=k%3===0?t:'#555671';c.stroke();
    }
    circle(87,-68,5,t,1,true);
    circle(0,0,82,'#111423',1,true);
    circle(0,0,81,t,1);
    c.rotate(.24);seal(i,t);c.restore();
    const left=i%2?502:159;
    const slogans=['PURE LIGHT','NORTH LINE','ORBITAL','EQUINOX','FUSION','TIMEKEEPERS','SOLARIS','FLIGHT LOG','SAME ORBIT'];
    ink(c,'mono','DOWNTOWN  /  0'+(i+1),left,67,15,t,206,16);
    ink(c,'narrow',slogans[i],left,130,36,'#fff0d7',257,8);
    ink(c,'mono',sub,left,176,14,'#c0b79e',208,11);
    rect(left-100,206,200,1,t);
    for(let k=0;k<35;k++)rect(left-95+k*5.6,228,2,8+rand()*28,t);
    ink(c,'mono','41.09 N      071.34 E',left,288,12,'#d1c1b3',216,9);
    rect(11,10,656,2,t);rect(11,321,656,2,t);
    c.restore();
  }
  const travel=['HALO  /  BERTH  N','SOL  /  OBSERVATORY','DOWNTOWN   01','VECTOR  /  TRANSIT'];
  travel.forEach((s,i)=>{
    const x=i*512,y=1850;
    marks[20+i]=[x,y,510,86];
    c.save();c.translate(x,y);
    rect(0,0,510,86,'#151524');
    const t=i%2?'#ffd194':'#a9deee';
    ink(c,'mono',s,269,43,28,t,381,13);
    path(i%2?'M54 22L32 43L54 64':'M32 22L54 43L32 64',t,6);
    c.restore();
  });
  // Quads can face either the promenade or a side street.
  function place(i,x,y,z,w,h,yaw=0,gain=1.45){
    const [a,b,c,d]=marks[i],base=p.length/3;
    for(const [s,r] of [[0,0],[1,0],[1,1],[0,1]]){
      const dx=(s-.5)*w;
      p.push(x+Math.cos(yaw)*dx,y+(r-.5)*h,z-Math.sin(yaw)*dx);
      uv.push((a+1+s*(c-2))/2048,1-(b+1+(1-r)*(d-2))/2048);power.push(gain);
    }
    ix.push(base,base+1,base+2,base,base+2,base+3);
  }
  function flush(){
    const texture=new T.CanvasTexture(atlas);
    texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('intensity',new T.Float32BufferAttribute(power,1));
    g.setIndex(ix);
    const m=new T.ShaderMaterial({
      uniforms:{atlas:{value:texture}},
      transparent:true,depthWrite:false,
      vertexShader:`
      attribute float intensity;varying float power;varying vec2 vtc;
      void main(){vtc=uv;power=intensity;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
      `,
      fragmentShader:`
      varying vec2 vtc;varying float power;uniform sampler2D atlas;
      void main(){vec4 sampleA=texture2D(atlas,vtc);gl_FragColor=vec4(sampleA.rgb*power,sampleA.a);}
      `
    });
    const mesh=new T.Mesh(g,m);
    mesh.name='Downtown · gilt lettering';mesh.renderOrder=1;
    root.add(mesh);
  }
  return {place,flush};
}


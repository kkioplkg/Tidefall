import * as T from 'three';
import {random} from './sky.js';
import {ink} from './lettering.js';

// One painted sheet. The window tiles include depth in the recess, wooden
// sash, blinds, imperfect glass and a second pool of light inside the room.
// Surface tiles use neutral pigment, tinted separately for every stone face.
function oldQuayAtlas(){
  const c=document.createElement('canvas');
  c.width=c.height=1024;
  const g=c.getContext('2d'),rand=random(442704),tau=2*Math.PI;
  const rect=(x,y,w,h,v)=>{g.fillStyle=v;g.fillRect(x,y,w,h)};
  function ramp(y,size,...colors){
    const k=g.createLinearGradient(0,y,0,y+size);
    colors.forEach((v,i)=>k.addColorStop(i/(colors.length-1),v));return k;
  }
  function line(a,b,c,d,v,w){
    g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.strokeStyle=v;g.lineWidth=w;g.stroke();
  }
  function pane(i){
    const lit=i>=4,warm=i!==5,arch=i===3||i===7;
    rect(0,0,256,256,ramp(0,256,'#261f28','#463c3d','#795f52','#3b2d31'));
    rect(10,6,236,240,'#17111d');
    rect(21,21,220,215,'#514341');
    g.save();
    g.beginPath();
    g.moveTo(27,232);g.lineTo(27,arch?68:24);
    if(arch)g.bezierCurveTo(27,-2,236,-2,236,68);else g.lineTo(236,24);
    g.lineTo(236,232);g.closePath();g.clip();
    const ambient=['#2c2b43','#181627','#473342','#171b2a'];
    const tint=lit?(warm?ramp(0,222,'#ae6844','#ffe697','#f5bc58','#c06e3b'):ramp(0,239,'#704c41','#ffefce','#ffc475','#e38449')):
      ramp(0,253,'#111420',ambient[i],'#101423');
    rect(19,5,222,231,tint);
    if(lit||i===2){
      const x=65+rand()*137,y=68+rand()*86;
      const q=g.createRadialGradient(x,y,4,x,y,120);
      q.addColorStop(0,'#fff4bdbb');q.addColorStop(1,'#ffa34000');
      rect(8,8,240,240,q);
      for(let k=0;k<3;k++){
        const u=rand()*191,v=191+rand()*35;
        rect(u,v,12+rand()*57,45,'#39142367');
      }
      for(let side=0;side<2;side++){
        const spread=13+rand()*34;
        for(let k=0;k<8;k++){
          const x=(side===1?236:27)+(side===1?-1:1)*k*spread/8;
          const b=(side===1?-1:1)*Math.sin(k*.82)*8;
          line(x,16,x+b,242,k%2?'#37182473':'#803c3e50',spread/6);
        }
      }
    }else{
      line(-21,121,131,13,'#6682ab21',27);line(5,125,157,17,'#6682ab13',9);
      rect(i===0?32:182,38,12,185,'#918ba12c');
    }
    if(i===2||i===6){
      for(let k=0;k<8;k++)rect(15,15+k*9.42,226,8,i===2?'#2e212e':'#ca7945b5');
    }
    const edge=lit?'#432733':'#0b0d19';
    for(const x of (arch?[92,172]:[127]))rect(x,5,8,231,edge);
    rect(18,73,222,9,edge);
    if(i!==4&&i!==1)rect(18,161,222,4,edge);
    rect(18,82,222,4,'#130c2231');
    g.restore();
    rect(7,239,243,10,'#a99176');rect(5,249,246,8,'#5b4b48');
  }
  function surface(i){
    const gray=v=>'rgb('+v+','+v+','+v+')';
    const slate=i===10,wood=i===14,steel=i===13;
    const rows=wood?13:steel?3:slate?17:i===8?10:7;
    const cols=wood?1:steel?1:slate?13:i===8?5:3;
    rect(0,0,256,256,gray(128));
    for(let j=0;j<rows;j++){
      const h=256/rows,w=256/cols;
      for(let k=-1;k<=cols;k++){
        const x=(k+(cols===1?0:(j%2)*.5))*w,y=j*h;
        const value=Math.floor(205+rand()*37);
        rect(x,y,w-.83,h-.77,gray(value));
        rect(x+.4,y+.4,w-.7,1,'#ffffff6b');
        rect(x,y+h-1.7,w,.9,'#1006155c');
        if(wood||steel)for(let s=0;s<2;s++){
          const n=steel?4.12:1.82;
          for(let r=0;r<(steel?2:1);r++){
            const l=14+s*227,b=y+.5*h+(steel?(r-.5)*59:0);
            g.beginPath();g.arc(l,b,n,0,tau);g.fillStyle='#00000094';g.fill();
            g.beginPath();g.arc(l,b-1,n*.69,0,tau);g.fillStyle='#ffffff9e';g.fill();
          }
        }
      }
    }
    const runs=wood?1210:385;
    for(let j=0;j<runs;j++){
      const x=rand()*256,y=rand()*256,size=3+rand()**3*44;
      const l=rand()>.5?'#00000012':'#ffffff1a';
      if(wood)rect(x,y,size,rand()*1.71,l);
      else rect(x,y,.6+rand()*4.12,size,l);
    }
    if(i===11||steel||i===9){
      for(let j=0;j<49;j++){
        const x=rand()*256,y=rand()*51-27;
        const v=ramp(y,20+rand()*219,'#45281c54','#52423700');
        rect(x,y,rand()*4.58,251,v);
      }
    }
    if(i===12||i===11){
      rect(0,122,256,134,ramp(122,134,'#29211300','#2035297b','#17101ba5'));
      for(let j=0;j<321;j++){
        const b=210+rand()*39;
        rect(rand()*256,b,2+rand()*23,1.6,'#18193843');
      }
    }
    for(let j=0;j<7416;j++){
      rect(rand()*256,rand()*256,.47+rand()*1.61,.48+rand()*1.19,rand()<.52?'#09091125':'#ffffff32');
    }
  }
  for(let i=0;i<16;i++){
    g.save();
    g.translate((i%4)*256,Math.floor(i/4)*256);
    g.beginPath();g.rect(0,0,256,256);g.clip();
    if(i<8)pane(i);
    else if(i<15)surface(i);
    else{
      rect(0,0,256,256,'#13141b');
      rect(3,8,250,6,'#a27e55');rect(3,240,250,6,'#a27e55');
      ink(g,'parallel','AURORA',128,98,108,'#f4bc78',206,14);
      ink(g,'mono','H O T E L',128,193,49,'#edbe91',115,9);
    }
    g.restore();
  }
  const map=new T.CanvasTexture(c);
  map.name='Old harbour · glazed sash and patina';
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}

export function masonry(group,world,mul,solar){
  const data=[],uv=[],color=[],idx=[],room=[];
  function face(a,b,c,d,tile,tone,top=tone){
    const n=data.length/3,u=tile%4,v=3-Math.floor(tile/4);
    const col=mul(tone,1),high=mul(top,1);
    data.push(...world(a),...world(b),...world(c),...world(d));
    color.push(...col,...col,...high,...high);
    const value=tile<8?tile>=4?.047+.923*(.5+.5*Math.sin(542.31*a[0]+972.76*a[1]+716.12*c[2])):.0:-1.;
    room.push(value,value,value,value);
    const edge=tile<8?.019:.032;
    const x=(u+edge)*.25,y=(v+edge)*.25,k=(1-edge*2)*.25;
    uv.push(x,y,x+k,y,x+k,y+k,x,y+k);idx.push(n,n+1,n+2,n,n+2,n+3);
  }
  function panel(x,y,z,w,h,tile,tone,top=tone,s=1){
    const l=x-w*.5*s,r=x+w*.5*s;
    face([l,y,z],[r,y,z],[r,y+h,z],[l,y+h,z],tile,tone,top);
  }
  function finish(){
    const g=new T.BufferGeometry();
    for(const [name,items,n] of [['position',data,3],['uv',uv,2],['color',color,3],['address',room,1]])
      g.setAttribute(name,new T.Float32BufferAttribute(items,n));
    g.setIndex(idx);g.computeBoundingBox();
    const mesh=new T.Mesh(g,new T.ShaderMaterial({
      uniforms:{...solar.uniforms,panes:{value:oldQuayAtlas()}},side:T.DoubleSide,vertexColors:true,
      vertexShader:`
      attribute float address;
      varying vec2 screen;
      varying vec3 rgb,at;
      varying float pin;
      void main(){
        pin=address;rgb=color;at=position;screen=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader:`
      uniform float houseLights,sunWeight;
      uniform sampler2D panes;
      varying vec2 screen;
      varying vec3 rgb,at;
      varying float pin;
      void main(){
        vec3 image=texture2D(panes,screen).rgb;
        vec3 c=rgb*image;
        if(pin>=0.){
           vec2 coord=fract(screen*4.);
           float curtain=1.-smoothstep(.37,.46,abs(coord.x-.5));
           float yaw=sin(17.*dot(normalize(cameraPosition-at),vec3(.42,.33,.57))+.71*at.x);
           float sash=1.-smoothstep(.006,.024,abs(coord.x-.5));
           vec3 unlit=vec3(.011,.014,.031)+vec3(.029,.043,.064)*sunWeight*(.92+.32*yaw+.167*sin(21.2*pin));
           unlit*=.54+.59*curtain-.34*sash;
           if(pin>.0){
              float lit=smoothstep(pin-.116,pin+.059,houseLights)*(.546+.26*pin)*(1.-.782*sunWeight);
              vec3 warm=mix(c*vec3(1.,.812,.802),c*vec3(.867,.854,1.),pin);
              c=mix(unlit,warm,lit);
           }else c+=unlit*sunWeight*.723;
        }
        gl_FragColor=vec4(c,1.);
      }`
    }));
    mesh.name='Old river · painted masonry and windows';
    group.add(mesh);
  }
  return {face,panel,finish};
}

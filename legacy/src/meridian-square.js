import * as T from 'three';
import {cityGate} from './auric-plan.js';
import {random} from './sky.js';

const H=4.6,X=-151,S=[-1,1],pi=Math.PI,tau=2*pi;
const bronze=0xbd7246,brass=0xbb8651,gold=0xf5b85d,warm=0xffdb9b,ivory=0xfff1cc,
      blue=0x76d6ff,ink=0x141526,slate=0x382f40,stone=0x403a48,moss=0x396869;

// Two low frequency fields share the black mica floor. One is the footprint
// of downlights, the other is projected into the view-dependent reflection.
export function lighting(gates){
  function field(width,height){
    const a=document.createElement('canvas');a.width=width;a.height=height;
    const c=a.getContext('2d');
    c.fillStyle='#000';c.fillRect(0,0,width,height);
    c.scale(width/172,height/55);c.translate(223,451);
    c.globalCompositeOperation='lighter';
    const tex=new T.CanvasTexture(a);tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    function dot(x,z,w,h,rgb,light){
      c.save();c.translate(x,z);c.scale(w,h);
      const g=c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'rgba('+rgb+','+light+')');
      g.addColorStop(.48,'rgba('+rgb+','+light*.39+')');
      g.addColorStop(1,'rgba('+rgb+',0)');
      c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
    }
    function line(x,z,w,h,rgb,light){
      c.fillStyle='rgba('+rgb+','+light+')';c.fillRect(x-w*.5,z-h*.5,w,h);
    }
    return {dot,line,tex};
  }
  const foot=field(768,256),source=field(1536,512);
  const cool='91,191,255',warm='255,171,78',pale='250,219,171';
  gates.forEach(([x,z,w,d,h,j],i)=>{
    const s=z< -420?1:-1,edge=z+s*d*.5,c=j===1?cool:j===2?pale:warm;
    foot.dot(x,edge+1.13*s,w*.73,5.68,c,.38);
    for(let k=-3;k<=3;k++){
      const xx=x+k*w*.115;
      const zz=edge+1.57*s;
      foot.dot(xx,zz,1.71,2.31,c,k?.27:.47);
      source.dot(xx,zz,.56,1.16,c,.57);
      source.line(xx,zz,.23,.34,pale,.91);
    }
    for(let side of S){
      const xx=x+w*.5*side;
      foot.dot(xx,edge,2.1,3.97,warm,.34);
      foot.dot(xx,z,3.8,3.31,c,.51);
      source.line(xx,z,.36,3.49,c,.66);
    }
    source.line(x,edge+1.9*s,w*.82,.11,c,.84);
    source.line(x,edge,.78*w,.32,c,.45);
  });
  for(let s of S){
    for(let j=0;j<12;j++){
      const x=-219+14.8*j;
      if(Math.abs(x-X)<14||Math.abs(x+88)<8)continue;
      const z=s<0?-426.6:-413;
      foot.dot(x,z,3.38,3.38,warm,.44);
      source.dot(x,z,.88,.23,pale,.81);
    }
    for(let z of [-406,-414,-431,-442]){
      foot.dot(X+10.3*s,z,4.62,5.91,warm,.53);
      source.line(X+10.3*s,z,.24,2.88,warm,.58);
    }
    foot.dot(X+6.73*s,-431,5.61,3.24,s<0?pale:warm,.32);
    source.line(X+7.81*s,-430.31,2.61,.39,s<0?pale:warm,.84);
    foot.dot(X+s*8.55,-421,1.71,5.82,cool,.26);
    foot.dot(X+s*1.61,-447,5.87,5.79,cool,.66);
  }
  // Two pools of light from the conservatory glass and the seed counters.
  for(const [x,col] of [[-143.8,'69,235,184'],[-154,'255,152,63']]){
    foot.dot(x,-397.51,7.21,4.81,col,.74);
    foot.dot(x,-396.97,4.44,2.13,pale,.51);
    source.line(x,-396.89,7.52,.63,col,.76);
    source.line(x,-396.63,4.71,.18,pale,.67);
    for(const s of [-1,1]){
      foot.dot(x+3.51*s,-397.72,2.51,2.51,warm,.66);
      source.line(x+s*3.271,-397.26,.23,2.32,warm,.91)
    }
  }
  return {ground:{value:foot.tex},ribbons:{value:source.tex},pulse:{value:0}};
}

export const gloss=`
 vec2 surfaceUV=(p.xz+vec2(223.,451.))/vec2(172.,55.);
 vec3 density=texture2D(ground,surfaceUV).rgb;
 vec2 project=(p.xz+r.xz*3.16/max(.11,r.y)+vec2(223.,451.))/vec2(172.,55.);
 float wet=clamp(pattern+.15*grain,.1,1.);
 vec3 reflection=texture2D(ribbons,clamp(project,vec2(.001),vec2(.999)),.85).rgb;
 c+=density*(.128+.21*wet)+reflection*(.166+.54*f)*wet;
 vec2 a=abs(q);
 float strip=smoothstep(9.,12.,a.x);
 float axis=1.-smoothstep(12.,16.,a.x);
 float seam=abs(a.y-4.49);
 c+=vec3(.126,.056,.013)*(1.-smoothstep(.025,.072,seam))*strip;
 float curb=(1.-smoothstep(.04,.14,abs(a.y-5.37)));
 c*=1.-strip*curb*.54;
 float track=1.-smoothstep(.009,.023,abs(a.x-4.35));
 c+=vec3(.22,.124,.048)*track*smoothstep(8.2,10.3,a.y);
 float d=length(q);
 float theta=atan(q.x+.0001,-q.y);
 float width=max(.008,fwidth(d)*.75);
 vec3 brass=vec3(.28,.129,.036);
 float rim=1.-smoothstep(.03,.03+width,min(abs(d-7.81),abs(d-6.87)));
 float tick=abs(fract(theta*22.9183118+.5)-.5);
 float indexLine=abs(fract(theta*3.8197186+.5)-.5);
 float teeth=(1.-smoothstep(.018,.038+width,indexLine))*smoothstep(7.07,7.11,d);
 teeth+=.7*(1.-smoothstep(.056,.08+width,tick))*smoothstep(7.39,7.42,d);
 c+=brass*(rim+teeth*(1.-smoothstep(7.68,7.71,d)));
 float needle=1.-smoothstep(.016,.016+width,min(abs(d-1.12),abs(d-1.34)));
 float spoke=min(abs(a.x-.13*(5.83-a.y)),abs(a.y-.13*(5.83-a.x)));
 needle+=.84*(1.-smoothstep(.012,.012+width,spoke))*smoothstep(1.34,1.44,d)*(1.-smoothstep(5.73,5.91,d));
 c+=brass*needle;
 float ray=exp(-14.*abs(sin(theta-pulse*.0523599)));
 c+=vec3(.54,.271,.071)*ray*(1.-smoothstep(.0,.29,abs(d-7.18)));
`;

// Storefront materials share a local lighting model. The existing foundry
// shader still supplies its metal, wood and stone parameters.
export function illuminate(f,light){
  const shader=f.shader;
  shader.uniforms.ground=light.ground;
  shader.fragmentShader='uniform sampler2D ground;\n'+shader.fragmentShader.replace('if(p.z<14.){',`
   if(p.z< -390.){
     vec2 st=(p.xz+vec2(223.,451.))/vec2(172.,55.);
     vec3 ambientGlow=texture2D(ground,st).rgb;
     float side=sign(p.z+420.);
     float frontZ=side>0.?-411.5:-429.6;
     vec3 roomLight=vec3(2.96,1.86,1.11);
     vec3 spot=vec3(mod(-p.x,3.2)-1.6,7.59-p.y,frontZ-side*1.27-p.z);
     c+=rectangular(spot,n,V,roomLight*(.38+ambientGlow),roughness);
     c+=ambientGlow*(albedo*.37+.26*rim+.012);
     c+=albedo*vec3(.169,.106,.062)*max(0.,n.y+.11);
     vec3 arc=vec3(mod(-p.x,4.65)-2.325,8.2-p.y,mod(-p.z,3.4)-1.7);
     c+=rectangular(arc,n,V,roomLight*.39,roughness);
   }else if(p.z<14.){`);
}


// Cold blue spines, broad folded fans and amber seed heads. The plants
// are grouped as one indexed surface, outside all navigation routes.
function foliage(root){
  const pos=[],colors=[],ix=[],roll=random(2009);
  const color=new T.Color();
  function vertex(x,y,z,c,g){
    pos.push(x,H+y,z);
    color.setHex(c).multiplyScalar(g);
    colors.push(color.r,color.g,color.b);
  }
  function palm(x,y,z,size){
    const count=19;
    for(let i=0;i<count;i++){
      const theta=i*2.399+roll()*.07;
      const dx=Math.sin(theta),dz=Math.cos(theta),start=pos.length/3;
      const length=(.52+roll()*.53)*size,spread=(.14+i/count*.65)*size;
      const pigment=[0x417f86,0x338a82,0x508b8d,0x918054,0x467579][i%5];
      for(let j=0;j<=6;j++){
        const t=j/6,y1=y+length*t*(1.23-(i/count)*.411*t);
        const reach=spread*(.21*t+.79*t*t),width=Math.sin(pi*t)**.72*(.054+.036*i/count)*size;
        const x1=x+dx*reach,z1=z+dz*reach;
        vertex(x1-dz*width,y1,z1+dx*width,pigment,.18+t*.74);
        vertex(x1,y1+.042*size*Math.sin(pi*t),z1,pigment,.44+t*.87);
        vertex(x1+dz*width,y1,z1-dx*width,pigment,.12+t*.57);
        if(j){
          const a=start+(j-1)*3;
          ix.push(a,a+1,a+4,a,a+4,a+3,a+1,a+2,a+5,a+1,a+5,a+4);
        }
      }
    }
  }
  function finish(){
    const g=new T.BufferGeometry();g.setIndex(ix);
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.computeVertexNormals();
    const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x101727});
    const mesh=new T.Mesh(g,m);
    mesh.name='Downtown · bronze palms';root.add(mesh);
  }
  return {palm,finish};
}

function garden(f,block,art){
  const {box,rod,beam}=f;
  const grow=foliage(f.root);
  const dice=random(75991);
  function planter(x,z,s=1){
    block(x-.59*s,x+.59*s,z-.59*s,z+.59*s);
    rod(x,H+.09,z,.574*s,.159,ink,0,3,null,'hex');
    rod(x,H+.19,z,.546*s,.048,warm,.89,0,null,'hex');
    rod(x,H+.446,z,.55*s,.51,stone,0,3,null,'hex');
    rod(x,H+.71,z,.58*s,.084,brass,0,4,null,'hex');
    rod(x,H+.759,z,.505*s,.031,ink,0,3,null,'hex');
    grow.palm(x,.746,z,s*1.12);
    for(let j=0;j<4;j++){
      const theta=dice()*tau,dx=Math.cos(theta),dz=Math.sin(theta);
      const y=H+1.18+.66*dice()*s;
      beam([x,H+.8,z],[x+.203*dx,y,z+.203*dz],.014,brass,0,4,'trim');
      beam([x+.203*dx,y,z+.203*dz],[x+.227*dx,y+.147,z+.227*dz],.027,warm,1.51,0,'trim');
    }
  }
  function bench(x,z,s,dir){
    const point=(u,y,v)=>[x+(dir?v:u),H+y,z+(dir?u:v)];
    const part=(u,y,v,w,h,d,c,glow=0,m=2)=>box(...point(u,y,v),dir?d:w,h,dir?w:d,c,glow,m);
    const w=dir?.4:1.62,d=dir?1.62:.4;
    block(x-w,x+w,z-d,z+d);
    part(0,.167,0,2.8,.257,.596,stone,0,3);
    part(0,.303,0,2.94,.031,.61,warm,.96);
    part(0,.365,0,3.01,.097,.733,ink);
    for(let j=-2;j<=2;j++)part(0,.442,j*.136,3.08,.091,.103,0x995b41,0,1);
    for(let side of S){
      part(1.36*side,.64,0,.056,.41,.64,brass,0,4);
      part(1.36*side,.837,0,.078,.047,.747,gold,0,4);
      part(1.38*side,.646,-.314*s,.103,.649,.086,ink);
    }
    for(let k=0;k<3;k++)part(0,.647+k*.131,-.342*s,3.07,.108,.073,bronze,0,1);
  }
  function beacon(x,z,i,s){
    block(x-.583,x+.583,z-.213,z+.213);
    box(x,H+.158,z,1.23,.299,.449,ink,0,3);
    box(x,H+1.727,z,.877,3.15,.173,stone,0,2);
    for(let dir of S){
      box(x+dir*.487,H+1.74,z,.098,3.361,.273,brass,0,4);
      box(x+dir*.461,H+1.73,z+s*.155,.023,2.726,.023,dir===1?warm:blue,1.18);
    }
    const yaw=s===1?0:pi;
    box(x,H+1.871,z+s*.112,1.254,1.067,.152,ink);
    for(let k=0;k<3;k++){
      art.place(20+(i+k)%4,x,H+2.173-k*.311,z+s*.196,1.189,.201,yaw,1.42);
      box(x,H+2.029-k*.311,z+s*.191,1.093,.012,.012,brass,.39);
    }
    box(x,H+2.822,z,.41,.41,.312,brass,0,4,[0,0,pi/4]);
    box(x,H+2.822,z,.29,.29,.345,ink,0,2,[0,0,pi/4]);
    box(x,H+2.822,z,.182,.182,.366,warm,1.4,2,[0,0,pi/4]);
    box(x,H+3.47,z,1.036,.093,.29,ink);
    box(x,H+3.532,z,.89,.038,.115,warm,1.34);
  }
  f.cluster('Downtown · promenade',111);
  for(const s of S){
    const x=X+12.53*s;
    planter(x,-404.9,1.33);planter(x,-411.1,1.16);
    bench(x,-408.02,-s,true);
    beacon(X+s*11.33,-413.87,s===1?0:1,1);
    planter(X+9.4*s,-437.41,1.02);planter(X+9.4*s,-444.23,1.17);
    bench(X+9.4*s,-440.9,-s,true);
    planter(X+14.32*s,-427.34,.96);
    for(const z of [-400.8,-415.4,-446.69]){
      const u=X+(z===-415.4?15.83:14.2)*s;
      rod(u,H+1.83,z,.081,3.53,brass,0,4);
      rod(u,H+.57,z,.168,1.14,stone,0,3);
      rod(u,H+3.46,z,.28,.131,ink);
      rod(u,H+3.57,z,.231,.112,warm,.8);
      rod(u,H+4.14,z,.147,1.11,ivory,1.41);
      for(const b of S)box(u+b*.212,H+4.139,z,.034,1.21,.081,brass,0,4);
      rod(u,H+4.733,z,.265,.145,brass,0,4);
      rod(u,H+4.94,z,.095,.364,gold,0,4);
      block(u-.16,u+.16,z-.16,z+.16);
    }
  }
  for(let [x,z] of [
    [-216.4,-425.76],[-199.66,-426.41],[-183.1,-426.6],[-127.9,-426.94],[-104.4,-427.28],
    [-84.31,-426.87],[-66.55,-426.71],[-216.3,-414.1],[-194.2,-413.7],[-173.9,-413.4],
    [-130.1,-413.16],[-112.1,-413.54],[-67.3,-414.07],[-56.36,-413.37],[-194.732,-448.516],
    [-74.17,-448.09],[-78.28,-431.06],[-80.02,-398.52],[-189.31,-398.77]
  ])planter(x,z,.82+dice()*.39);
  for(let [x,z,s] of [[-208,-426.53,1],[-177,-426.48,1],[-121,-426.78,1],[-93.7,-426.28,1],
    [-201.6,-413.66,-1],[-180.35,-413.61,-1],[-115.1,-413.43,-1],[-61,-413.47,-1],
    [-75,-447.09,1],[-194.738,-445.681,-1]])bench(x,z,s,x===-194.738);
  for(const [x,z,i,s] of [[-188.87,-425.86,1,1],[-134.5,-425.67,0,1],[-108.53,-427.31,2,1],
    [-72.1,-426.1,3,1],[-190.4,-413.86,1,-1],[-101.62,-413.36,0,-1]])beacon(x,z,i,s);
  grow.finish();
}


function diamond(f){
  const {box,beam,rod}=f;
  f.cluster('Downtown · gnomon',126);
  for(const s of S){
    const x=X+s*10.28;
    const lamp=s===1?warm:ivory;
    // Buttresses taper into the existing two diamond frames.
    for(let i=0;i<4;i++){
      const pos=(t,z,r=5.66)=>{
        const x1=Math.sin(i*pi*.5),x2=Math.sin((i+1)*pi*.5);
        const y1=Math.cos(i*pi*.5),y2=Math.cos((i+1)*pi*.5);
        return [x+s*r*(x1*(1-t)+x2*t),H+10.03+10.03*(y1*(1-t)+y2*t),z];
      };
      for(let dz of [-429.38,-432.82]){
        for(let radius of [5.29,5.98]){
          beam(pos(.022,dz,radius),pos(.978,dz,radius),.061,brass,0,4,'cube');
        }
        for(let j=1;j<=11;j++){
          const t=j/12;
          beam(pos(t,dz,5.35),pos(t,dz,5.94),.021,j%3===0?lamp:brass,j%3===0?1.31:.07,4,'cube');
        }
      }
      beam(pos(.053,-429.295,5.66),pos(.912,-429.295,5.66),.026,lamp,.92,0,'trim');
      for(let j=0;j<8;j++){
        beam(pos(j/8,j%2===0?-430:-432.2),pos((j+1)/8,j%2===0?-432.2:-430),.073,brass,0,4,'cube');
      }
    }
    for(const z of [-429.132,-433.157]){
      for(let side of S){
        const u=x+side*1.53;
        box(u,H+.656,z,.117,1.16,.087,gold,0,4);
        box(u,H+.636,z+.043,.042,.76,.031,lamp,1.58);
      }
      box(x,H+.83,z,2.71,.111,.091,brass,0,4);
      box(x,H+.946,z,2.427,.033,.078,lamp,1.23);
      box(x,H+.44,z,2.51,.27,.079,stone,0,2);
      for(let k=-5;k<=5;k++)box(x+k*.195,H+.45,z+.042,.053,.196,.044,bronze,.1,4);
    }
    for(let k=-2;k<=2;k++)box(x+.27*k,H+1.337,-431.14,.129,.132,4.03,brass,0,4);
    // Downtown entrance cartouche, flanked by narrow vertical flutes.
    for(let j=0;j<4;j++){
      box(X+s*(6.053+j*.135),H+10.067,-428.981,.084,2.05-.311*j,.165,brass,0,4);
    }
    for(let j=0;j<2;j++){
      const y=H+10.051+(j===0?-1.072:1.072);
      box(X+s*2.955,y,-428.95,5.99,.066,.08,brass,0,4);
    }
    // Axis inlay inset into the pavement, kept completely flush.
    for(let j=0;j<8;j++){
      const z=-404.31-j*5.44;
      box(X+s*4.35,H+.012,z,.061,.011,.777,warm,.74);
      box(X+s*4.65,H+.012,z,.36,.011,.039,brass,.24);
    }
    for(let j=0;j<21;j++){
      const z=-399.01-j*2.41;
      box(X+s*7.76,H+.014,z,.085,.015,.086,lamp,.91);
    }
  }
}

function canopies(f,art,glass,block){
  // Side entrances have their own small bridges; a row of fins screens
  // the blank back wall below the towers without reaching the skyline.
  const {box,rod,beam}=f;
  f.cluster('Downtown · mews',92);
  for(let [x,z,w,h] of [[-192,-439,10,6.81],[-191,-404,12,6.36],[-74.55,-440.2,14,7.35]]){
    const y=H+h;
    box(x,y,z,w,.32,2.91,ink,0,2);
    box(x,y+2.68,z,w,.28,3.12,brass,0,4);
    const n=Math.round(w/1.3);
    for(let side of S){
      glass.panel(x,y+1.38,z+side*1.42,w,2.56,side===1?0:pi,blue);
      box(x,y+.21,z+side*1.421,w,.125,.12,gold,0,4);
      box(x,y+.312,z+side*1.431,w,.041,.085,warm,1.27);
      box(x,y+2.527,z+side*1.451,w,.059,.102,ivory,.67);
      for(let i=0;i<=n;i++){
        const u=x+w*(i/n-.5);
        box(u,y+1.41,z+side*1.439,.075,2.68,.103,brass,0,4);
        if(i<n&&side===1)box(u,y-.222,z,.16,.239,2.94,bronze,0,4);
      }
      box(x,y-.287,z+side*.623,w,.052,.081,ivory,.86);
    }
  }
  // The TIMEKEEPERS poster now hangs above a through-passage.
  {
    const x=-190.661,z=-450.484,y=H+5.938;
    for(const s of S){
       const u=x+2.574*s;
       box(u,H+3.399,z,.472,6.798,.66,ink,0,2);
       box(u,H+.792,z,.648,1.584,.771,stone,0,3);
       box(u,H+3.883,z+.332,.115,4.363,.055,warm,1.383);
       box(u,H+1.484,z,.672,.163,.811,brass,0,4);
       beam([u,H+3.412,z],[x+1.453*s,y-1.513,z],.18,brass,0,4,'cube');
       beam([u,H+3.54,z+.143],[x+s*1.417,y-1.421,z+.143],.054,warm,1.26,4,'cube')
    }
    box(x,y,z,6.113,3.002,.59,brass,0,4);
    art.place(15,x,y,z+.298,5.902,2.843,0,1.146);
    box(x,y-1.647,z,6.65,.271,.831,ink,0,2);
    box(x,y-1.814,z,5.483,.057,.559,ivory,2.223);
    box(x,y+1.542,z,6.334,.155,.717,ink,0,2);
  }
  for(let [x,w] of [[-151,27.81],[-74.71,10.22]]){
    const center=x===-151,y=H;
    const z=-450.59;
    const count=center?21:8;
    for(let i=0;i<=count;i++){
      const a=i/count-.5;
      const u=x+w*a;
      if(center&&cityGate(u,.132))continue;
      const h=center?1.48+2.34*Math.abs(2*a)**2:4.38+.47*Math.cos(a*pi*3);
      box(u,y+h*.5,z,.129,h,.129,brass,0,4);
      box(u,y+h,z,.184,.124,.193,warm,1.42);
      if(i<count&&!center)box(u+w/count/2,y+1.99,z,w/count-.09,3.626,.096,ink,0,2);
      if(i<count&&center&&!cityGate(u+w/count,.132)){
        const b=1.48+2.34*Math.abs(2*(a+1/count))**2;
        beam([u,y+h-.14,z],[u+w/count,y+b-.14,z],.054,brass,0,4,'cube');
        glass.panel(u+w/count*.5,y+.73,z,w/count,1.44,0,blue);
      }
    }
    if(center)continue;
    box(x,y+2.06,z+.061,5.97,2.976,.144,brass,0,4);
    art.place(x< -151?15:13,x,y+2.06,z+.141,5.74,2.794,0,1.14);
  }
  for(let [x,w] of [[-191.72,5.1],[-74.61,7.57]]){
    for(const s of S){
      box(x+s*w*.5,H+.011,-440,.057,.013,17.44,brass,.35);
      for(let j=0;j<12;j++)box(x+s*w*.5,H+.025,-447+j*1.29,.111,.04,.082,warm,.88);
    }
  }
}

export function square(detail,block,district){
  garden(detail,block,district.art);
  diamond(detail);
  canopies(detail,district.art,district.glass,block);
}


// A ceiling fixture is small enough to use a single near emitter for each
// instance. Bind once, so the fragment cost stays independent of room count.
export function wireLights(f,lights){
  const m=f.shader;
  m.vertexShader='attribute vec4 luminaire;varying vec4 vLamp;\n'+m.vertexShader.replace(
    'void main(){','void main(){vLamp=luminaire;');
  m.fragmentShader='varying vec4 vLamp;\n'+m.fragmentShader.replace('if(glow>.0)c=mix',`
    if(abs(vLamp.a)>.01){
      vec3 L=vLamp.xyz-p;
      float rad=dot(L,L);
      float spot=smoothstep(-.19,.49,L.y*inversesqrt(.08+rad));
      vec3 paint=vLamp.a<0.?vec3(.43,.72,1.):vec3(1.,.64,.33);
      float power=abs(vLamp.a)*(.34+spot)*smoothstep(0.,.74,1.-min(1.,rad/31.));
      c+=rectangular(L,n,V,paint*5.8*power,roughness);
      c+=paint*power*(.016+albedo*.18);
    }
    if(glow>.0)c=mix`);
  const grid=new Map();
  for(const lamp of lights){
    const i=Math.floor(lamp[0]/5),j=Math.floor(lamp[2]/5);
    for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
      const key=u+v*100;
      if(!grid.has(key))grid.set(key,[]);
      grid.get(key).push(lamp);
    }
  }
  f.root.traverse(o=>{
    if(!o.isInstancedMesh||o.material!==m)return;
    const field=new Float32Array(o.count*4),matrix=o.instanceMatrix.array;
    for(let k=0,j=12;k<o.count;k++,j+=16){
      const x=matrix[j],y=matrix[j+1],z=matrix[j+2];
      const pool=grid.get(Math.floor(x/5)+Math.floor(z/5)*100);
      if(!pool)continue;
      let min=25,best=null;
      for(const source of pool){
        const v=source[1]-y;
        if(v<-.62||v>4.12)continue;
        const d=(source[0]-x)**2+(source[2]-z)**2+.396*v*v;
        if(d<min){min=d;best=source}
      }
      if(best)field.set(best,k*4);
    }
    o.geometry.setAttribute('luminaire',new T.InstancedBufferAttribute(field,4));
  });
}


import * as T from 'three';

// Material slots for a single, double-sided mesh. The procedural reflections
// are shared by the train and the cars so they respond to the same streets.
export const BODY=0, METAL=1, GLASS=2, LIGHT=3, STOP=4, TYRE=5, CLOTH=6,
  ACCENT=7, LABEL=8, PLATE=9, WINDOW=10, LIGHT_RED=11, LIGHT_AMBER=12,
  LIGHT_GREEN=13, CROSS=14, CAB=15, DECAL=16, TRIM=17, VINYL=18, FLOOR=19,
  STATUS=20, SAFETY=21, RAIL=22;
const rgbCache=new Map();
export function rgb(c) {
  if (Array.isArray(c)) return c;
  if (!rgbCache.has(c)) rgbCache.set(c,new T.Color(c).toArray());
  return rgbCache.get(c);
}
export const gain=(c,n)=>rgb(c).map(x=>x*n);

export class Hull {
  constructor(){
    this.v=[];this.f=[];this.attr=[];this.anim=[];this.uv=[];
    this.move=[0,0,0];
  }
  point(v,c,m,u=0,t=0){
    this.v.push(...v);
    this.attr.push(...rgb(c),m);
    this.anim.push(...this.move);
    this.uv.push(u,t);
    return this.v.length/3-1;
  }
  q(a,b,c,d,k,m=METAL,tile=0){
    const u=tile%4*.25, t=1-Math.floor(tile/4)/16, du=.25,dt=1/16;
    const i=this.point(a,k,m,u+.001,t-dt+.001);
    this.point(b,k,m,u+du-.001,t-dt+.001);
    this.point(c,k,m,u+du-.001,t-.001);
    this.point(d,k,m,u+.001,t-.001);
    this.f.push(i,i+1,i+2,i,i+2,i+3);
  }
  tri(a,b,c,k,m=METAL) {
    const i=this.point(a,k,m);this.point(b,k,m);this.point(c,k,m);
    this.f.push(i,i+1,i+2);
  }
  // An indexed cross-section loft with smooth normals across each strip.
  skin(rows,k,m=METAL){
    const start=this.v.length/3,n=rows[0].length;
    for(let i=0;i<rows.length;i++)for(let j=0;j<n;j++){
      const a=this.point(rows[i][j],k,m);
      if(i&&j)this.f.push(a-n-1,a-n,a,a-n-1,a,a-1);
    }
  }
  box(x,y,z,w,h,d,k,m=METAL){
    const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,p=z-d/2,f=z+d/2;
    const a=[l,b,p],u=[r,b,p],v=[r,b,f],q=[l,b,f],A=[l,t,p],U=[r,t,p],V=[r,t,f],Q=[l,t,f];
    this.q(q,v,V,Q,k,m);this.q(u,a,A,U,k,m);this.q(v,u,U,V,k,m);
    this.q(a,q,Q,A,k,m);this.q(q,a,u,v,k,m);this.q(Q,V,U,A,k,m);
  }
  panel(x,y,z,w,h,side,k,m=METAL,tile=0){
    const l=x-w*side/2,r=x+w*side/2,b=y-h/2,t=y+h/2;
    this.q([l,b,z],[r,b,z],[r,t,z],[l,t,z],k,m,tile);
  }
  end(x,y,z,w,h,side,k,m=METAL,tile=0){
    const l=z+w*side/2,r=z-w*side/2,b=y-h/2,t=y+h/2;
    this.q([x,b,l],[x,b,r],[x,t,r],[x,t,l],k,m,tile);
  }
  rail(a,b,rad,k,m=METAL,n=5){
    const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p).normalize();
    const u=new T.Vector3(0,1,0);
    if(Math.abs(d.y)>.97)u.set(1,0,0);
    u.cross(d).normalize().multiplyScalar(rad);
    const v=new T.Vector3().crossVectors(d,u);
    this.skin([p,q].map(x=>Array.from({length:n+1},(_,j)=>{
      const a=j*2*Math.PI/n;
      return x.clone().addScaledVector(u,Math.cos(a)).addScaledVector(v,Math.sin(a)).toArray();
    })),k,m);
  }
  ring(x,y,z,side,profile,c,m,n=22){
    this.skin(Array.from({length:n+1},(_,i)=>{
      const a=i*Math.PI*2/n;
      return profile.map(([r,d])=>[x+r*Math.cos(a),y+r*Math.sin(a),z+d*side]);
    }),c,m);
  }
  bake(){
    const geo=new T.BufferGeometry();
    for(const [n,v,s] of [['position',this.v,3],['tintSlot',this.attr,4],['mechanism',this.anim,3],['uv',this.uv,2]])
      geo.setAttribute(n,new T.Float32BufferAttribute(v,s));
    geo.setIndex(this.f);geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();return geo;
  }
}

function graphics(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=2048;
  const g=canvas.getContext('2d');
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  function text(str,x,y,n,c,f='Bahnschrift, "Arial Narrow", sans-serif'){
    g.font='bold '+n+'px '+f;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;
    g.fillText(str,x,y,500);
  }
  function tile(n,draw) {
    g.save();g.translate(n%4*512,Math.floor(n/4)*128);
    g.beginPath();g.rect(0,0,512,128);g.clip();draw();g.restore();
  }
  for(let i=0;i<20;i++)tile(i,()=>{
    const serial=(1746+i*2741)%9000+1000;
    rect(0,0,512,128,'#0f1725');
    rect(6,6,500,116,'#a9d2ca');rect(10,10,492,108,'#0f1725');
    rect(15,15,77,98,'#62eed0');
    text('TF',54,63,46,'#081420');
    text('K'+String.fromCharCode(65+i)+' · '+serial,304,71,88,'#dce4e2');
    for(const x of [115,483])rect(x,18,8,8,'#cedbcf');
  });
  const labels=[
    ['T A X I','ORBITAL   /   07','#ffd15f'],['MORROW','ELECTRIC  //  R 8','#80eaff'],
    ['TIDE  +','TIDAL    LOGISTICS','#ffc163'],['ON CALL','AVAILABLE','#71ffce'],
    ['SOUTH  LOOP','HARBOR DISTRICT   02','#72eaff'],['TIDAL','STATION   >>>','#7affdf'],
    ['02   LOOP','SOUTH BANK    /   RAPID','#ffe1ae'],[' 02     >>','HARBOR  RAIL','#80e4fe'],
    ['04 · 38','T F   /   MOBILITY','#8bfff6'],['ORBITAL','RAPID   /   04','#ffb379'],
    ['L U N A R','LUNAR EXPRESS','#ff6087'],['SBT','TRANSIT AUTHORITY','#afd5ee']
  ];
  labels.forEach(([a,b,c],i)=>tile(20+i,()=>{
    rect(0,0,512,128,'#090e1b');rect(6,8,10,112,c);rect(498,8,8,112,c);
    g.save();g.transform(1,0,i%2?0:-.18,1,0,0);
    text(a,256,47,i%3?63:69,c,i%3?'Bahnschrift, Arial':'Impact, Arial Black');
    g.restore();text(b,256,101,24,'#dbe8f8');
    for(let j=0;j<85;j++)rect(21+(j*233+i*11)%468,7+(j*67)%112,j%6+1,1,'#0910197a');
    for(let j=5;j<128;j+=6)rect(16,j,482,1,'#07111c4a');
  }));
  // Trackside wayfinding and campaign posters. These twelve tiles were
  // previously occupied by flat drawings of train interiors.
  for(let i=0;i<12;i++)tile(32+i,()=>{
    if(i<4){
      const c=i%2?'#ffc069':'#72ebe3';
      rect(0,0,512,128,'#071726');
      rect(15,16,92,94,c);
      text(i===1?'03':i===2?'04':'02',61,68,66,'#111e2b');
      text(['TIDAL','BOARDING','EASTBOUND','SOUTH LOOP'][i],302,50,51,c,'Bahnschrift, Arial');
      text(['H A R B O R    /    R A I L','L I F T   +   T R A N S F E R','N A D I R    /    D O C K S','S O U T H   B A N K'][i],305,98,20,'#eff3e8');
      return;
    }
    if(i<8){
      const accent=['#ff8960','#61c1ee','#bddfa4','#ffce77'][i-4];
      const base=['#322239','#122a42','#133437','#452936'][i-4];
      rect(0,0,512,128,base);
      g.fillStyle=accent;g.beginPath();g.arc(94,60,51,0,6.284);g.fill();
      g.fillStyle=base;g.beginPath();g.arc(120,43,40,0,6.284);g.fill();
      g.strokeStyle=accent;g.lineWidth=2.6;
      for(let j=-3;j<4;j++){
        g.beginPath();g.ellipse(101,67,76,17+2*j,-.28+j*.124,0,6.284);g.stroke();
      }
      for(let j=0;j<15;j++)rect(7+(59*j)%173,7+(29*j)%91,2,2,'#ffe8b2');
      text(['MOTH','LUNAR','HALO','NADIR'][i-4],341,50,62,accent,'Bahnschrift, Arial');
      text(['N I G H T   W I N D O W','O P E N   T E R R A C E','G A R D E N   L O F T S','F L I G H T   P A S S'][i-4],341,100,19,'#fff1da');
      return;
    }
    const names=['EAST  /  02','NEXT    TIDAL','QUIET  CAR','KEEP CLEAR'];
    const c=i%2?'#ffbb69':'#85cec9';
    rect(0,0,512,128,'#102233');
    for(let j=0;j<4;j++){
      g.fillStyle=c;g.beginPath();g.moveTo(12+j*19,26);g.lineTo(24+j*19,26);g.lineTo(51+j*19,64);g.lineTo(24+j*19,102);g.lineTo(12+j*19,102);g.lineTo(39+j*19,64);g.closePath();g.fill();
    }
    text(names[i-8],307,64,48,c,'Bahnschrift, Arial');
  });
  for(let i=0;i<5;i++)tile(44+i,()=>{
    rect(0,0,512,128,'#141927');rect(0,0,94,128,'#d17b4e');
    text('0'+(i+1),50,70,70,'#10111c');text('TF-0'+(52+i)+'  /  02',294,69,51,'#e8f8ff');
  });
  ['ORBITAL','DRY  DOCKS','EAST  //  02','WEST  //  02'].forEach((label,i)=>tile(49+i,()=>{
    const accent=i%2?'#ffb96a':'#7fedff';
    rect(0,0,512,128,'#121625');
    for(let j=0;j<5;j++)rect(7+j*9,12,5,74,accent);
    text(label,275,54,i>1?58:67,accent,'Impact, Bahnschrift');
    text(i>1?'S O U T H   L O O P   /   R A I L':i===0?'E 1   /   E A S T G A T E':'W 7   /   W E S T G A T E',272,105,18,'#eef5ff');
  }));
  // The in-car route map, station indicator, side plates and carriage posters
  // all use the same mipmapped sheet as the exterior markings.
  tile(53,()=>{
    rect(0,0,512,128,'#112233');
    text('T F  /  0 2     S O U T H    L O O P',236,22,17,'#f5d7a3');
    rect(43,59,425,4,'#59bebe');
    ['WEST','NIGHT','TIDAL','EAST','LOOP'].forEach((n,i)=>{
      const x=46+i*104,c=i===2?'#ffad4f':'#cff8fd';
      g.fillStyle=c;g.beginPath();g.arc(x,61,i===2?12:8,0,2*Math.PI);g.fill();
      text(n,x,99,17,c);
    });
  });
  tile(54,()=>{
    rect(0,0,512,128,'#efb457');
    text('MIND THE GAP',255,49,52,'#262737','Bahnschrift, Arial');
    text('K E E P    D O O R S    C L E A R',255,101,21,'#29202a');
  });
  tile(55,()=>{
    rect(0,0,512,128,'#091425');rect(0,0,149,128,'#1d797c');
    text('03',74,68,94,'#daf7e3');text('CARRIAGE',324,44,49,'#d9f0ec');text('S O U T H    L O O P',324,97,23,'#7fc4ff');
  });
  ['TIDAL','ARRIVING','DOORS OPEN','DEPARTING'].forEach((n,i)=>tile(56+i,()=>{
    rect(0,0,512,128,'#0a131e');const c=i===3?'#ff9554':'#7af6cf';
    for(let j=0;j<5;j++)rect(16,14+22*j,12,10,j>i?'#1b404b':c);
    text(n,263,49,n.length<7?72:57,c,'Bahnschrift, Arial');
    text(['0 2   /   S O U T H   L O O P','N E X T   /   T I D A L','T I D A L    S T A T I O N','S T A N D   C L E A R'][i],260,103,22,'#f8d9a6');
    for(let j=7;j<128;j+=5)rect(6,j,500,1,'#07101d42');
  }));
  for(const i of [60,61])tile(i,()=>{
    const c=i===60?'#f1916f':'#43b0d4';
    rect(0,0,512,128,i===60?'#321b2a':'#132738');
    for(let j=0;j<16;j++){
      g.strokeStyle=c;g.lineWidth=1.6;g.beginPath();
      g.ellipse(98,66,56,17,j*.19,0,6.284);g.stroke();
    }
    text(i===60?'VESPER':'ORRERY',337,49,66,c,'Impact, Bahnschrift');
    text(i===60?'V I N Y L    /    0 1':'S I G N A L S    /    9 0 9',337,102,19,'#eae2dc');
  });
  tile(62,()=>{
    rect(0,0,512,128,'#384455');rect(3,3,506,122,'#19314a');
    text('PRIORITY SEATING',256,49,45,'#d2fbff');text('0 3    /    A C C E S S',256,98,22,'#a4d4bb');
  });
  tile(63,()=>{
    rect(0,0,512,128,'#10182b');text('S T A F F    O N L Y',256,52,37,'#d7e2e8');
    text('L O C K E D',256,98,19,'#f69769');
  });
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}

export function paintShop(){
  const signal={value:new T.Vector3()},doors={value:0},sway={value:0};
  const material=new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{marks:{value:graphics()},signal,doors,sway},
    vertexShader:`
      attribute vec4 tintSlot;
      attribute vec3 mechanism,paint,team;
      attribute vec4 state;
      varying vec3 nrm,world,base,tone,local;
      varying vec2 label;
      varying vec4 options;
      flat varying int kind;
      uniform float doors,sway;
      void main(){
        vec3 p=position,n=normal;
        if(mechanism.z>0.){
          float a=-state.x/mechanism.z;
          mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
          p.xy=r*(p.xy-mechanism.xy)+mechanism.xy;
          n.xy=r*n.xy;
        } else if(mechanism.z<0.){
          if(mechanism.z< -1.5){
            float a=sway*(1.+.073*sin(mechanism.x*4.71));
            mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
            p.xy=r*(p.xy-mechanism.xy)+mechanism.xy;
            n.xy=r*n.xy;
          } else p.xz+=mechanism.xy*doors;
        }
        kind=int(tintSlot.w+.01);
        options=state;
        base=tintSlot.rgb;
        if(kind==0)base*=paint;
        tone=team;
        label=uv;
        if(kind==9)label+=vec2(mod(state.z,4.)*.25,-floor(state.z*.25)*.0625);
        if(kind==20)label.x+=state.w*.25;
        local=p;
        world=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
        nrm=mat3(modelMatrix*instanceMatrix)*n;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:`
      uniform sampler2D marks;
      uniform vec3 signal;
      varying vec3 nrm,world,base,tone,local;
      varying vec2 label;
      varying vec4 options;
      flat varying int kind;
      float hash(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float strip(float p,float width) {
        float a=max(fwidth(p),.002);
        return (1.-smoothstep(width,width+a,abs(p)))*min(1.,width*2.5/a);
      }
      vec3 reflection(vec3 p, vec3 n, vec3 v, float polish) {
        vec3 r=reflect(-v,n);
        float s=r.z<0.?-1.:1.;
        float u=abs(r.z)+.16;
        vec2 projection=p.xy+vec2(12.+(64.-p.z)*s)*r.xy/u;
        float glow=exp(-abs(projection.y-5.)*.19);
        float phase=fract((projection.x+3.)/9.)-.5;
        vec3 panels=mix(vec3(.55,.13,.17),vec3(.065,.48,.78),.5+.5*sin(floor((projection.x+3.)/9.)*7.23));
        vec3 c=vec3(.015,.018,.044)+vec3(.063,.048,.083)*max(r.y,0.);
        c+=panels*(.04+.49*strip(phase,.18))*glow*smoothstep(.16,.67,u);
        c+=panels*strip(projection.y-5.4,.18)*polish;
        vec2 roof=p.xz+(9.85-p.y)*r.xz/max(.04,r.y);
        float stripLight=strip(abs(roof.y-64.)-2.32,.105);
        float beams=strip(fract(roof.x/12.)-.5,.014);
        c+=max(r.y,0.)*(vec3(.39,1.14,1.71)*stripLight+vec3(.72,.52,.44)*beams)*polish;
        c+=vec3(.19,.16,.26)*pow(max(r.y,0.),3.);
        return c;
      }
      void main(){
        vec3 eye=cameraPosition-world;
        float dist=length(eye);
        vec3 v=eye/max(dist,.001),n=normalize(nrm);
        if(dot(v,n)<0.)n=-n;
        vec3 c=base;
        if(kind==4)c*=.25+1.55*options.y;
        else if(kind==7)c*=tone;
        else if(kind==8||kind==9||kind==10||kind==16||kind==20){
          vec3 tex=texture2D(marks,label).rgb;
          c*=tex;
          if(kind==10)c+=reflection(world,n,v,.51)*.25;
          if(kind==16)c*=.43;
        } else if(kind==21) {
          c*=options.w==2.?vec3(.07,1.4,.71):options.w==3.?vec3(2.1,.14,.029):vec3(.11,.38,.52);
        } else if(kind==17||kind==18||kind==19||kind==22){
          float az=abs(local.z),ax=abs(local.x);
          float edge=abs(ax-3.85);
          float up=max(0.,n.y);
          vec3 r=reflect(-v,n);
          vec2 p=local.xz+r.xz*(3.-local.y)/max(.01,r.y);
          float paint=hash(floor(97.*(local.xy+vec2(local.z,-local.z*.7))));
          float pool=.68+.32*cos(2.4*local.x);
          float occlude=.51+.49*smoothstep(.94,1.36,local.y);
          float lamps=strip(abs(p.y)-.822,.063);
          float lane=1.-smoothstep(.77,1.45,az);
          float rim=pow(max(1.-dot(n,v),0.),2.35);
          vec3 castTone=mix(vec3(.48,.52,.71),vec3(.79,.84,.85),.38+.47*pool);
          c=base*castTone*(.62+.49*up)*occlude;
          float beam=pow(max(.0,cos(.57*world.x-.28*local.z-.59*local.y)),13.);
          c+=beam*vec3(.068,.039,.012)*(.25+.75*abs(n.z));
          if(kind==22) {
            c+=vec3(.29,.46,.58)*pow(abs(r.z),7.)+vec3(.24,.18,.12)*pow(abs(r.y),5.);
            c+=vec3(.61,.73,.94)*lamps*max(0.,r.y);
            c+=vec3(.14,.23,.35)*rim;
          }else if(kind==18) {
            c*=.72+.09*paint+.27*smoothstep(.81,1.56,local.y);
            c+=vec3(.041,.068,.147)*rim+.031*max(0.,r.y)*lamps;
          }else if(kind==19){
            float edgeLight=exp(-11.*abs(az-.91));
            c*=.71+.28*paint;
            c*=.34+.64*max(lane,1.-smoothstep(.42,.88,edge));
            c+=vec3(.015,.058,.089)*edgeLight;
            c+=vec3(.051,.069,.085)*pow(max(0.,r.y),1.5)*lamps;
            c+=vec3(.073,.036,.006)*exp(-23.*abs(az-1.39))*(1.-smoothstep(.37,.87,edge));
          }else{
            c*=.93+.12*paint;
            c+=vec3(.045,.081,.123)*rim;
            c+=vec3(.081,.097,.101)*max(0.,r.y)*lamps;
          }
        } else if(kind>=11&&kind<=14) {
          c*=kind==11?signal.r:kind==12?signal.g:kind==13?signal.b:signal.r;
        } else if(kind!=3) {
          float f=pow(max(1.-dot(n,v),0.),3.);
          float up=max(n.y,0.);
          float side=abs(n.z)*.34+.17*abs(n.x);
          float ambient=.13+.54*up+.35*side;
          c=base*ambient;
          if(kind==5||kind==6) {
            c+=vec3(.063,.059,.095)*f*.42;
          } else {
            float polish=(kind==1)?.46:1.;
            vec3 env=reflection(world,n,v,polish);
            float wet=.12+.71*f;
            if(kind==2||kind==15){
              c=base*(.28+.34*up);
              wet=.39+.52*f;
              c+=vec3(.003,.005,.012);
              if(kind==15)c+=tone*.013;
            }else if(kind==0) {
              c*=1.26;
              wet=.21+.94*f;
            }
            c+=env*wet*polish;
            vec3 key=normalize(vec3(.21,.81,.56));
            c+=vec3(.44,.51,.75)*pow(max(0.,dot(n,normalize(v+key))),62.)*polish;
            if(kind==0 || kind==2){
              // Grime follows the local panels. World-space noise would
              // appear to swim across the body as the vehicle accelerates.
              vec2 uv=vec2(local.x+local.z*.69,local.y+local.z*.31);
              float fade=1.-smoothstep(5.,12.,dist);
              float flake=hash(floor(uv*291.));
              float streak=hash(floor(uv*vec2(118.,9.)));
              float dust=(1.-smoothstep(.22,.82,local.y))*fade;
              c*=1.+(flake-.45)*(.09*fade+.34*dust);
              c=mix(c,vec3(.073,.054,.057),dust*streak*.35);
              c+=vec3(.037,.047,.063)*step(.997,flake)*fade;
            }
          }
        }
        c=mix(c,vec3(.074,.056,.113),1.-exp(-.0000025*dist*dist));
        float sink=smoothstep(156.,188.,abs(world.x))*(1.-step(147.,abs(cameraPosition.x))*step(12.,cameraPosition.y)*step(abs(cameraPosition.z-64.),2.02));
        c=mix(c,vec3(.003,.004,.008),sink);
        gl_FragColor=vec4(c,1.);
      }`
  });
  function batch(hull,name,count=1) {
    const g=hull.bake(),mesh=new T.InstancedMesh(g,material,count);
    mesh.name=name;mesh.frustumCulled=false;
    for(const k of ['state','team','paint']){
      const dim=k==='state'?4:3;
      g.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(dim*count),dim));
    }
    for(let i=0;i<count;i++){
      g.attributes.team.setXYZ(i,1,1,1);
      g.attributes.paint.setXYZ(i,1,1,1);
    }
    return mesh;
  }
  return {material,signal,doors,sway,batch};
}

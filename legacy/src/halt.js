import * as T from 'three';
import {Hull} from './vehicles-material.js';
import {trainTime} from './vehicles-train.js';

// North concourse. The tower stands on the sidewalk, not in a vehicle lane.
const X=101.68,Z=54.65,H=12.3;
const metal=0,wall=1,lit=2,floor=3,sign=4,panel=5,grille=6,beacon=7,doorCue=8;
const dark=0x111522,slate=0x232e42,blue=0x2b4053,steel=0x697481,grey=0x92979e;
const low=[.13,.27,.35],gold=[1.87,.743,.102],ice=[.139,1.44,2.19],cream=[1.61,1.57,1.32],paper=[1,1,1];
const rail=[.45,.33,.21],teal=0x136276;
const clamp=(x,l=0,r=1)=>Math.min(r,Math.max(l,x));
function signage(){
  function make(width,height) {
    const c=document.createElement('canvas');c.width=width;c.height=height;
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const ctx=c.getContext('2d');
    return {map,ctx};
  }
  const atlas=make(2048,1024),display=make(1024,512);
  const turquoise='#85faf0',glow='#94dfff',pale='#c7e4e8',amber='#ffc36c',bg='#0a1622';
  let g=atlas.ctx;
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const words=(a,x,y,sz,c,w=492,align='left',f='Bahnschrift, Arial')=>{
    g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.font='bold '+sz+'px '+f;
    g.fillText(a,x,y,w);
  };
  function chevron(x,y,k,angle,c) {
    g.save();g.translate(x,y);g.rotate(angle);g.scale(k,k);g.fillStyle=c;
    g.beginPath();g.moveTo(-.47,-.39);g.lineTo(.095,-.39);g.lineTo(.47,0);
    g.lineTo(.095,.39);g.lineTo(-.47,.39);g.lineTo(-.12,0);g.closePath();g.fill();g.restore();
  }
  function stripe(x,y,c) {
    g.save();g.translate(x,y);g.transform(1,0,-.55,1,0,0);
    for(let j=0;j<3;j++)rect(j*21,0,12,64,c);
    g.restore();
  }
  function tile(i,draw) {
    g.save();g.translate(512*(i%4),128*Math.floor(i/4));g.beginPath();g.rect(0,0,512,128);g.clip();
    rect(0,0,512,128,bg);draw();
    for(let j=0;j<68;j++)rect((j*53+i)%508,(j*37+i*17)%123,j%5+1,1,'#080d1858');
    g.restore();
  }
  tile(0,()=>{
    stripe(55,29,turquoise);words('TIDAL',136,67,84,pale,239,'left','Bahnschrift, Arial Narrow');
    rect(384,15,3,99,'#265669');words('02',403,58,66,turquoise,93);
    words('L O O P',405,103,16,pale,86);
  });
  tile(1,()=>{
    rect(8,9,114,110,'#0a525e');chevron(65,67,75,-Math.PI/2,turquoise);
    words('PLATFORM',141,51,63,pale,351);words('S O U T H   L O O P   /   0 2',147,103,21,turquoise,339);
  });
  tile(2,()=>{
    rect(8,9,105,110,'#be7442');chevron(63,68,61,Math.PI/2,bg);
    words('STREET',141,51,68,pale,335);words('E X I T    •    N O R T H',147,103,23,amber,339);
  });
  for(const i of [3,4])tile(i,()=>{
    const c=i===3?turquoise:amber;
    rect(11,13,165,101,c);words('03',90,70,97,bg,134,'center','Impact, Arial');
    words(i===3?'A':'B',228,66,87,c,62,'center');
    rect(281,18,3,92,c);
    words('BOARD',308,51,39,pale,191);words('H E R E',314,93,23,c,191);
  });
  tile(5,()=>{
    rect(0,0,512,128,'#cf984e');words('MIND   THE   GAP',256,63,52,bg,467,'center');
  });
  tile(6,()=>{
    words('03',19,69,94,turquoise,124);words('PASSENGER',166,43,43,pale,335);
    words('C A R R I A G E',169,94,28,glow,328);
  });
  tile(7,()=>{
    words('LIFT',24,67,96,pale,231);words('N / 01',293,73,49,amber,174);
    rect(261,19,3,91,amber);
  });
  for(const i of [8,9,10,11])tile(i,()=>{
    const right=i===8||i===10,exit=i>=10,col=exit?amber:turquoise;
    chevron(right?445:72,64,94,right?0:Math.PI,col);
    words(exit?'WAY OUT':'CAR  03',right?31:143,57,64,col,313);
    words(exit?'S T R E E T    L I F T':'S O U T H    L O O P',right?36:148,105,18,pale,281);
  });
  tile(12,()=>{
    words('N',19,69,92,amber,78);rect(111,18,4,90,pale);
    words('CONCOURSE',133,50,53,pale,362);words('T I D A L    /    0 2',134,100,24,turquoise,324);
  });
  tile(13,()=>{
    const c=turquoise;
    words('02    /    S O U T H    L O O P',17,21,18,c);
    rect(42,56,431,5,'#40687a');
    for(const [i,a] of ['WEST','NIGHT','TIDAL','EAST','LOOP'].entries()) {
      const x=i*107+42;
      g.fillStyle=i===2?amber:pale;
      g.beginPath();g.arc(x,59,i===2?12:7,0,2*Math.PI);g.fill();
      words(a,x,96,18,i===2?amber:pale,87,'center');
    }
  });
  tile(14,()=>{
    words('NORTH LIFT',18,45,54,amber,409);
    words('S T R E E T      /      0 1',21,99,24,pale,431);chevron(460,64,63,Math.PI/2,amber);
  });
  tile(15,()=>{
    words('TIDAL',19,46,57,pale,274);words('R A I L    •    0 2',21,97,25,turquoise,242);
    for(let j=0;j<21;j++)rect(299+j*8,23,1+(j%3),72,pale);
    words('T F - 0 3 - N',301,112,15,pale,175);
  });
  tile(16,()=>{
    words('PLATFORM',20,48,59,turquoise,325);words('L I F T    /    N O R T H',24,101,22,pale,319);
    chevron(398,61,66,0,turquoise);chevron(455,61,66,0,turquoise);
  });
  tile(17,()=>{
    words('DEPARTURES',26,51,56,pale,386);words('T I D A L   •   H A R B O R',26,104,23,turquoise,374);
    stripe(460,28,amber);
  });
  tile(18,()=>{
    rect(0,0,512,128,'#946539');words('KEEP    CLEAR',255,65,59,'#161620',467,'center');
  });
  for(const i of [19,20])tile(i,()=>{
    rect(0,0,512,128,'#121b29');words(i===19?'01':'02',18,66,106,i===19?amber:turquoise,132);
    words(i===19?'STREET':'PLATFORM',173,54,54,pale,306);
    words('T I D A L      N O R T H',176,105,17,glow,282);
  });
  tile(21,()=>{
    rect(0,0,512,128,'#192738');words('03',18,67,101,amber,126);
    words('A   /   B',174,69,74,'#c6e5f3',308);
  });

  let key='';
  function refresh(t,y){
    const cycle=(t%47.5+47.5)%47.5;
    const train=trainTime(t),d0=cycle<26.5?26.5-cycle:74-cycle;
    const dwell=cycle>=26.5&&cycle<33.18,open=train.doors>.91&&cycle<31.44;
    const time=Math.ceil(dwell?33.18-cycle:d0);
    const status=open?'BOARDING':dwell?cycle<28?'ARRIVED':'CLOSING':d0<=5?'ARRIVING':'INBOUND';
    const level=Math.round(y/H*100),label=[status,level,time].join(':');
    if(key===label)return;
    key=label;g=display.ctx;g.save();g.scale(2,1);
    rect(0,0,512,512,bg);
    const c=open?turquoise:dwell?amber:d0<=5?turquoise:glow;
    rect(8,11,98,106,'#124553');words('02',56,66,80,turquoise,96,'center','Impact, Arial');
    words('SOUTH LOOP',123,39,39,pale,261);words(status,124,91,43,c,267);
    rect(396,18,3,93,'#3e6772');
    words(String(time).padStart(2,'0'),413,59,67,c,82);
    words(dwell?'DEPART':'S E C',414,105,14,pale,76);
    words('03',12,197,87,turquoise,108);words(status,126,179,55,c,353);
    words('D O O R S     A    /    B',128,232,23,pale,355);
    const atTop=level>98,onFloor=level<2;
    words(atTop?'02':onFloor?'01':'↕',22,323,92,atTop?turquoise:amber,109);
    words(atTop?'PLATFORM':onFloor?'STREET':Math.round(y)+' M',158,301,58,pale,324);
    rect(159,351,313,7,'#26394b');rect(159,351,Math.max(3,313*level/100),7,turquoise);
    words('02',14,451,96,turquoise,117);rect(137,401,3,91,'#287482');
    words('TIDAL    N',159,428,51,pale,317);
    words((dwell?status:'NEXT')+'    /    '+time+'s',162,479,33,c,343);
    g.restore();display.map.needsUpdate=true;
  }
  return {atlas:atlas.map,display:display.map,refresh};
}

function materials(ui,lift,pulse){
  const vertexShader=`
    attribute vec4 tintSlot;
    attribute vec3 mechanism;
    varying vec3 p,color,n,wp;
    varying vec2 tc;
    flat varying int slot;
    uniform vec3 lift;
    void main(){
      p=position;
      p.x+=mechanism.x*lift.z;p.y+=mechanism.y*lift.x;p.z+=mechanism.z*lift.y;
      wp=(modelMatrix*vec4(p,1.)).xyz;
      tc=uv;slot=int(tintSlot.w+.01);
      if(slot==4)tc.y=2.*tc.y-1.;
      if(slot==5)tc=vec2(tc.x*4.,tc.y*4.-3.);
      n=normal;color=tintSlot.rgb;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`;
  const common=`
    varying vec3 p,color,n,wp;
    varying vec2 tc;
    flat varying int slot;
    uniform vec3 lift;
    float fleck(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.103,.1031,.0973));
      q+=dot(q,q.zxy+33.33);return fract((q.x+q.y)*q.z);
    }`;
  const opaque=new T.ShaderMaterial({vertexShader,side:T.DoubleSide,
    uniforms:{atlas:{value:ui.atlas},display:{value:ui.display},lift,pulse},
    fragmentShader:common+`
    uniform sampler2D atlas,display;
    uniform vec2 pulse;
    void main(){
      vec3 v=normalize(cameraPosition-wp),nn=normalize(n),c=color;
      if(dot(v,nn)<0.)nn=-nn;
      if(slot==4)c*=texture2D(atlas,tc).rgb;
      else if(slot==5)c*=texture2D(display,tc).rgb;
      else if(slot==7)c*=.35+.65*pow(max(.0,cos(2.21*wp.x+.87*wp.z-pulse.x*3.)),3.);
      else if(slot==8)c*=pulse.y>.9?vec3(.09,1.42,.91):vec3(.81,.27,.034);
      else if(slot!=2){
        float dist=length(wp-cameraPosition);
        float fres=pow(1.-abs(dot(nn,v)),2.7);
        vec2 plane=abs(nn.y)>.65?p.xz:vec2(p.x+p.z,p.y);
        float grain=fleck(floor(plane*182.));
        float shadow=.64+.36*smoothstep(0.,1.25,min(p.y,abs(p.y-12.3)));
        float up=max(nn.y,.0);
        float energy=.35+.38*up+.29*abs(nn.x);
        c*=energy*shadow;
        if(slot==3){
          vec2 joint=abs(fract((p.xz-vec2(101.68,54.65))*vec2(2.,1.81))-.5);
          float aa=.012+length(fwidth(p.xz));
          c*=.52+.48*(1.-smoothstep(.484-aa,.49+aa,max(joint.x,joint.y)));
          c+=vec3(.022,.039,.058)*fres;
          c+=vec3(.009,.044,.051)*exp(-9.*abs(abs(p.x-101.68)-.99));
        }else if(slot==0){
          vec3 r=reflect(-v,nn);
          c+=vec3(.016,.081,.13)*pow(abs(r.z),9.);
          c+=vec3(.043,.061,.072)*pow(abs(r.y),4.);
          c+=vec3(.062,.093,.131)*fres;
        }else if(slot==6)c*=.64+.36*cos(plane.y*133.)*(1.-smoothstep(3.,12.,dist));
        c*=1.+(grain-.5)*.25*(1.-smoothstep(4.,16.,dist));
      }
      gl_FragColor=vec4(c,1.);
    }`});
  const glass=new T.ShaderMaterial({vertexShader,side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,uniforms:{lift},
    fragmentShader:common+`
      void main(){
        vec3 v=normalize(cameraPosition-wp),nn=normalize(n);
        float f=pow(1.-abs(dot(nn,v)),2.5);
        vec3 r=reflect(-v,nn);
        float band=smoothstep(.89,.98,sin(6.*r.y+.42*p.y));
        float dust=step(.992,fleck(floor(vec2(p.x+p.z,p.y)*192.)));
        gl_FragColor=vec4(vec3(.047,.122,.167)+vec3(.06,.14,.16)*band,.098+.213*f+.054*band+.12*dust);
      }`});
  return {opaque,glass};
}

function buildTower(h,g,block){
  const box=(x,y,z,w,b,d,c,m=metal)=>h.box(X+x,y,Z+z,w,b,d,c,m);
  const front=(x,y,z,w,t,s,i,bright=1.3,m=sign)=>h.panel(X+x,y,Z+z,w,t,s,[bright,bright,bright],m,i);
  const side=(x,y,z,w,t,s,i,bright=1.3,m=sign)=>h.end(X+x,y,Z+z,w,t,s,[bright,bright,bright],m,i);
  const pane=(x,y,z,w,b,d)=> {
    if(d===0)g.panel(X+x,y,Z+z,w,b,1,paper);
    else g.end(X+x,y,Z+z,d,b,1,paper);
  };
  block(X-1.337,X+1.337,Z-1.345,Z+1.345);
  // External columns and the exposed, separately lit guide rails.
  for(const i of [-1,1])for(const j of [-1,1]){
    const x=1.288*i,z=1.288*j;
    box(x,7.977,z,.202,15.95,.202,slate);
    box(x,7.977,z+.107*j,.095,15.95,.035,steel);
    box(x+.107*i,7.977,z,.033,15.95,.093,steel);
    box(x,7.94,z+.136*j,.031,15.32,.019,j>0?low:ice,lit);
    box(x+.138*i,7.94,z,.019,15.32,.031,i>0?low:ice,lit);
    box(x,.451,z,.289,.89,.289,dark);
    box(x,.83,z,.292,.062,.295,rail);
    for(let k=0;k<6;k++)box(x,2.55+k*2.58,z,.249,.092,.251,grey);
  }
  for(const y of [.128,2.65,5.19,7.68,10.22,12.28,14.91,15.75]){
    for(const s of [-1,1]){
      if(y>.18||s===1)box(1.298*s,y,0,.103,.092,2.493,steel);
      if(y!==12.28||s===-1)box(0,y,1.298*s,2.476,.092,.106,steel);
    }
  }
  box(0,15.7,0,2.86,.51,2.88,blue);
  box(0,15.877,0,3,.095,3,steel);
  box(0,15.594,0,2.934,.047,2.95,ice,lit);
  box(0,16.079,0,2.41,.175,2.51,steel,wall);
  for(let j=-6;j<=6;j++)box(.172*j,16.186,0,.071,.042,2.29,steel);
  box(0,15.079,-1.36,2.59,.745,.162,dark);
  front(0,15.079,-1.448,2.51,.664,-1,0,1.75);
  box(0,3.07,-1.405,2.671,.822,.252,slate);
  front(0,3.07,-1.538,2.55,.642,-1,1,1.72);
  box(0,2.66,-1.498,2.686,.064,.067,ice,lit);
  pane(0,7.87,-1.269,2.392,15.402,0);
  pane(0,6.156,1.269,2.397,12.232,0);
  pane(-1.269,9.021,0,0,12.68,2.4);
  pane(1.268,7.88,0,0,15.42,2.401);
  for(const s of [-1,1]){
    const z=.969*s;
    box(1.164,7.833,z,.105,15.56,.105,steel);
    box(1.194,7.833,z,.145,15.56,.042,grey);
    for(let d of [-1,0,1])box(1.203,7.89,z-.17*s+.047*d,.019,15.59,.019,rail);
    for(let j=0;j<14;j++)box(1.22,.8+1.064*j,z,.138,.061,.379,slate);
    for(let j=0;j<28;j++)box(-1.346,3.68+j*.292,.948*s,.021,.037,.181,j%4===0?low:steel,j%4===0?lit:metal);
  }
  for(let j=0;j<12;j++){
    const z0=-1.103+j*.192;
    box(1.314,7.09,z0,.097,13.112,.033,j%3?slate:steel);
  }
  // Fixed landing doors telescope into narrow side pockets. Lower landing
  // opens toward the street (-X); the upper landing opens onto the bridge (+Z).
  for(let floorIndex=0;floorIndex<2;floorIndex++){
    const high=floorIndex===1,y=high?H:0;
    const part=(u,yy,v,w,b,d,c,m=metal)=>{
      if(high)box(u,y+yy,1.309+v,w,b,d,c,m);
      else box(-1.309-v,yy,u,d,b,w,c,m);
    };
    const face=(u,yy,v,w,b,i,brightness=1.18,m=sign)=>{
      if(high)front(u,y+yy,1.309+v,w,b,1,i,brightness,m);
      else side(-1.309-v,yy,u,w,b,-1,i,brightness,m);
    };
    part(0,2.603,0,2.67,.493,.278,slate);
    face(0,2.589,.152,1.83,.402,high?2:1,1.61);
    part(0,2.359,.105,2.018,.028,.072,cream,lit);
    for(const s of [-1,1]){
      const u=1.067*s;
      part(u,1.177,0,.345,2.364,.247,blue);
      part(u,1.214,.129,.23,2.211,.056,dark);
      part(s*.922,1.221,.123,.039,2.253,.031,ice,lit);
      part(u,1.395,.163,.168,.397,.037,steel);
      part(u,1.415,.189,.117,.219,.023,slate);
      part(u,1.416,.203,.083,.08,.009,high?gold:ice,lit);
      for(let j=0;j<4;j++)part(u,1.137+j*.028,.179,.127,.014,.026,grey);
      for(let j=0;j<2;j++){
        const step=s*(.898-.447*j);
        h.move=g.move=high?[step,0,0]:[0,0,step];
        const q=s*(.225+.447*j),v=-.071+j*.052;
        part(q,.64,v,.446,1.276,.047,blue);
        part(q,2.221,v,.447,.217,.047,blue);
        part(q,1.274,v,.454,.047,.052,rail);
        for(let i of [-1,1])part(q+i*.206,1.679,v,.046,.893,.052,slate);
        if(high)pane(q,y+1.681,1.309+v,.39,.857,0);
        else pane(-1.309-v,1.681,q,0,.857,.39);
        part(q,.29,v,.446,.057,.063,rail);
        part(q,1.004,v,.231,.038,.066,low,lit);
        h.move=g.move=[0,0,0];
      }
    }
  }
  // Lift car. Only these vertices ride with the floor, independent of time.
  h.move=g.move=[0,1,0];
  box(0,-.053,0,2.321,.121,2.321,dark);
  box(0,.01,0,2.282,.017,2.282,0x54606e,floor);
  box(0,2.536,0,2.322,.127,2.322,slate);
  box(0,2.461,0,1.66,.037,1.66,0x8e969e,wall);
  for(const s of [-1,1]){
    box(s*.762,2.435,0,.063,.019,1.565,cream,lit);
    box(0,2.435,s*.751,1.487,.019,.073,cream,lit);
    box(s*.914,.022,0,.029,.009,1.854,rail);
    box(0,.022,s*.914,1.821,.009,.031,rail);
    for(const d of [-1,1])box(s*1.117,1.249,d*1.112,.087,2.485,.087,steel);
  }
  box(1.083,1.246,0,.069,2.482,2.227,slate);
  box(1.034,1.353,0,.052,2.211,1.917,blue);
  box(0,.36,-1.113,2.182,.68,.076,blue);
  pane(0,1.6,-1.116,2.16,1.876,0);
  box(0,1.028,-1.021,2.132,.056,.048,grey);
  box(.911,1.028,0,.057,.056,1.943,grey);
  for(const i of [-1,1]) {
    box(1.002,1.306,i*.888,.032,2.103,.023,ice,lit);
    box(1.002,1.608,i*.729,.031,.36,.169,steel,grille);
    box(.974,1.82,i*.729,.027,.022,.124,low,lit);
  }
  side(.997,1.932,0,1.201,.303,-1,8,1.46,panel);
  side(.996,1.546,0,1.192,.299,-1,13,1.03);
  side(.997,1.244,0,.701,.143,-1,15,1.21);
  front(0,2.314,1.107,1.77,.207,-1,1,1.2);
  box(0,2.314,1.124,1.804,.249,.031,slate);
  h.move=g.move=[0,0,0];

  // Tactile guidance turns once at the lift lobby, outside the crossing.
  for(let j=0;j<12;j++){
    const x=95.24+j*.407;
    for(let i=-1;i<=1;i++)h.box(x,.024,Z+.059*i,.346,.022,.029,rail);
    if(j%2===0)h.box(x,.036,Z+.181,.23,.009,.029,ice,beacon);
  }
  for(let j=0;j<9;j++)for(let i=-1;i<=1;i++)h.box(95+.061*i,.024,54.41-.389*j,.03,.018,.337,rail);
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)h.box(94.881+i*.058,.031,54.525+j*.057,.033,.017,.032,rail);
  // The arrival pylon is deliberately outside the automatic-door path.
  const px=99.753,pz=52.823;
  block(px-.47,px+.47,pz-.126,pz+.126);
  h.box(px,1.23,pz,.864,2.46,.218,slate);
  h.box(px,.139,pz,1.01,.261,.33,steel);
  h.box(px,2.479,pz,.941,.077,.276,steel);
  h.box(px+.386,1.349,pz-.134,.022,2.019,.037,ice,lit);
  for(const s of [-1,1]){
    h.panel(px,2.221,pz+s*.12,.725,.177,s,[1.32,1.28,1.21],sign,7);
    h.panel(px,1.828,pz+s*.121,.726,.239,s,[1.65,1.71,1.81],panel,12);
    h.panel(px,1.544,pz+s*.121,.726,.206,s,[1,1,1],sign,13);
    h.panel(px,1.073,pz+s*.121,.728,.184,s,[1.36,1.29,1.13],sign,16);
    for(let j=0;j<7;j++)h.panel(px-.122,.44+.042*j,pz+s*.122,.462,.015,s,steel);
  }
}

function buildPlatform(h,g){
  const box=(x,y,z,w,b,d,c,m=metal)=>h.box(x,H+y,z,w,b,d,c,m);
  const label=(x,y,z,w,b,s,i,L=1.15,m=sign)=>h.panel(x,H+y,z,w,b,s,[L,L,L],m,i);
  const end=(x,y,z,w,b,s,i,L=1.12,m=sign)=>h.end(x,H+y,z,w,b,s,[L,L,L],m,i);
  function marking(x,z,w,d,s,i,L){
    const u=w*s/2,v=d*s/2,y=H+.027;
    h.q([x+u,y,z-v],[x-u,y,z-v],[x-u,y,z+v],[x+u,y,z+v],[L,L,L],sign,i);
  }
  // Glass skybridge between the upper lift landing and the north platform.
  box(X,-.213,57.197,2.378,.409,2.624,slate);
  box(X,-.018,57.2,2.296,.041,2.617,steel,floor);
  box(X,3.012,57.214,2.423,.136,2.704,slate);
  box(X,2.936,57.267,1.758,.031,2.319,blue);
  box(X,2.907,57.172,.145,.021,2.174,cream,lit);
  for(const s of [-1,1]){
    const x=X+s*1.116;
    box(x,-.22,57.21,.176,.56,2.612,blue);
    box(x,.146,57.24,.099,.337,2.63,slate);
    box(x,.311,57.217,.149,.038,2.593,low,lit);
    box(x,1.011,57.231,.133,.068,2.639,grey);
    box(x,2.845,57.227,.118,.156,2.687,steel);
    box(x+s*.093,-.21,57.21,.032,.043,2.612,ice,lit);
    box(x-s*.145,.019,57.193,.027,.012,2.542,ice,lit);
    for(let j=0;j<3;j++){
      box(x,1.496,56.087+j*1.257,.086,2.976,.082,steel);
    }
    box(x,1.496,58.706,.125,3.065,.093,slate);
    g.end(x,H+1.576,57.339,2.452,2.505,s,paper);
    for(let j=0;j<8;j++)box(X+.689*s,.017,56.272+j*.294,.076,.011,.145,ice,beacon);
  }
  box(X,2.753,58.656,2.323,.476,.191,slate);
  label(X,2.75,58.553,1.783,.398,-1,8,1.65);
  label(X,2.75,58.756,1.798,.395,1,14,1.79);
  for(let j=0;j<21;j++)box(X,.017,56.082+.134*j,.307,.013,.031,0xb49a67);
  marking(X,59.154,1.54,.372,1,8,1.2);
  // The boarding line lies clear of the existing yellow safety stripe.
  box(95,.007,59.975,53.71,.013,2.384,0x53616d,floor);
  for(let i=0;i<54;i++){
    const x=68.5+i;
    box(x,.021,60.872,.89,.013,.02,rail);
    for(let j=0;j<5;j++){
      box(x-.4+.197*j,.023,60.976,.081,.017,.066,0xbc9257);
      box(x-.4+.197*j,.023,61.074,.081,.017,.066,0xbc9257);
    }
    if(i%5===3 && Math.abs(x-95)>6.7)marking(x,60.636,1.227,.162,1,5,.79);
    if(i%3===0&&Math.abs(x-X)>1.4)box(x,.026,59.263,.77,.015,.034,low,lit);
  }
  for(const [j,x] of [91.15,98.85].entries()){
    // Twin chevron queue boundaries and glowing platform-edge indicators.
    for(const s of [-1,1]){
      box(x+s*.877,.022,60.343,.071,.023,1.077,0xd6c7a1);
      box(x+s*.877,.026,60.913,.169,.031,.144,paper,doorCue);
      box(x+s*.96,.028,60.534,.034,.017,.72,ice,lit);
      for(let k=0;k<3;k++){
        const l=x+s*.553,z=60.522+k*.144;
        h.q([l,H+.036,z],[l+.097*s,H+.036,z-.066],
          [l+.097*s,H+.036,z-.126],[l,H+.036,z-.051],paper,doorCue);
      }
    }
    box(x,.023,61.358,1.627,.029,.032,paper,doorCue);
    marking(x,60.071,1.443,.402,1,3+j,1.27);
    for(const s of [-1,1]){
      box(x+s*.769,3.732,60.956,.037,.437,.042,steel);
    }
    box(x,3.317,60.956,2.066,.541,.125,slate);
    box(x,3.033,60.956,2.076,.021,.164,paper,doorCue);
    label(x,3.317,60.886,1.931,.464,-1,3+j,1.6);
    label(x,3.317,61.027,1.933,.464,1,4,1.49,panel);
  }
  // Double-sided live departure displays. Keep them high above the
  // player and displaced from the roof braces and post lanterns.
  for(const x of [74.85,88.21,96.82,107.25,116.3]){
    box(x,2.716,59.952,.121,.612,2.145,slate);
    box(x,2.405,59.952,.153,.029,2.155,steel);
    for(const s of [-1,1]){
      box(x,3.429,59.952+s*.665,.057,.867,.062,steel);
      end(x+s*.068,2.716,59.952,2.064,.534,s,0,1.59,panel);
      box(x,2.79,59.952+s*1.077,.072,.221,.023,ice,lit);
    }
  }
  // Low backs and leaning rails stay clear of the circulation strip.
  for(const x of [71.64,80.05,88.03,106.02,114.792,119.17]){
    box(x,.43,58.922,2.675,.082,.304,steel);
    box(x,.74,58.872,2.686,.487,.071,slate);
    box(x,.53,58.901,2.593,.031,.076,ice,lit);
    for(const s of [-1,1])box(x+s*.936,.19,58.886,.095,.396,.207,slate);
    for(let j=0;j<4;j++)box(x+(j-1.5)*.633,.47,58.925,.584,.043,.334,0x68544b);
    label(x,1.817,58.891,1.826,.441,1,x<94?8:9,1.36);
    label(x,1.298,58.892,1.826,.436,1,13,1.14);
  }
  for(const x of [68.069,121.938]){
    box(x,.52,60,.062,1.041,2.759,slate);
    box(x,1.041,60,.081,.06,2.785,grey);
    for(let i=-5;i<=5;i++)box(x,.632,60+i*.213,.09,.046,.123,gold,lit);
  }
}

export function halt(scene,block=()=>{}){
  const ui=signage(),lift={value:new T.Vector3(0,1,0)},pulse={value:new T.Vector2()};
  const mats=materials(ui,lift,pulse);
  const h=new Hull(),g=new Hull();
  buildTower(h,g,block);buildPlatform(h,g);
  const rig=new T.Group();rig.name='Tidal / north lift and platform';rig.userData.animated=true;
  const surface=new T.Mesh(h.bake(),mats.opaque),windows=new T.Mesh(g.bake(),mats.glass);
  surface.name='Lift structure, displays and concourse';
  windows.name='Lift enclosure and skybridge glass';
  rig.add(surface,windows);scene.add(rig);
  let manual=null;
  function tick(t,camera){
    const p=camera.position;
    const inside=Math.abs(p.x-X)<3.36&&Math.abs(p.z-Z)<6.61;
    const y=manual?manual[0]:inside?clamp(p.y-1.8,0,H):p.y>10?H:0;
    lift.value.set(y,manual?manual[1]:1-clamp((y-.024)/.147),manual?manual[2]:1-clamp((H-y-.024)/.147));
    const train=trainTime(t);
    pulse.value.set(t,train.doors);
    ui.refresh(t,y);
  }
  // Optional override for scripted rides. Call with no arguments to follow
  // the camera again. The default offset is the game's standing eye height.
  tick.setLift=(y,lower,upper)=>{
    manual=Number.isFinite(y)?[clamp(y,0,H),clamp(lower??(y<.02?1:0)),clamp(upper??(y>H-.02?1:0))]:null;
  };
  tick.snapshot=()=>({y:lift.value.x,lower:lift.value.y,upper:lift.value.z});
  return tick;
}

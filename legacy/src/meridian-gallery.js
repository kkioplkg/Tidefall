import * as T from 'three';
import {lettering} from './meridian-art.js';
import {random} from './sky.js';

const gold=0xdaa05c,pale=0xffdda5,chalk=0xfff0cc,iron=0x202237,onyx=0x141525,
      slate=0x38344a,brass=0xaa7044,azur=0x85ddff,teal=0x8ae7de,red=0xd55c48;
const shades=[pale,azur,chalk,0xffb354,teal,pale,gold,azur,0xff9d5c];
const pi=Math.PI,tau=2*pi,S=[-1,1];
const H=4.6;
const Q=new T.Quaternion(),Y=new T.Vector3(0,1,0),E=new T.Euler();

// Glass has a weak, view-dependent wash. It is deliberately thin in front
// of displays: the pieces and furnishings behind each pane are geometry.
function panes(root){
  const p=[],uv=[],ix=[],colors=[];
  const point=(x,y,z)=>[x,y,z];
  function panel(x,y,z,w,h,yaw,c){
    const k=p.length/3,t=new T.Color(c);
    for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
      const u=(a-.5)*w,v=(b-.5)*h;
      p.push(...point(x+Math.cos(yaw)*u,y+v,z-Math.sin(yaw)*u));
      uv.push(a,b);colors.push(t.r,t.g,t.b);
    }
    ix.push(k,k+1,k+2,k,k+2,k+3);
  }
  function finish(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('tint',new T.Float32BufferAttribute(colors,3));
    g.setIndex(ix);g.computeVertexNormals();
    const m=new T.ShaderMaterial({
      side:T.DoubleSide,transparent:true,depthWrite:false,
      vertexShader:`
        attribute vec3 tint;varying vec3 P,N,T;varying vec2 U;
        void main(){P=position;N=normal;T=tint;U=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader:`
        varying vec3 P,N,T;varying vec2 U;
        void main(){
          vec3 view=normalize(cameraPosition-P),r=reflect(-view,N);
          float f=1.-abs(dot(view,N));
          float a=atan(r.x,r.z);
          float lights=smoothstep(.83,.95,cos(8.*a+P.x*.33))*(1.-smoothstep(.025,.06,abs(r.y-.17)));
          float edge=max(abs(U.x-.5),abs(U.y-.5));
          vec3 c=vec3(.043,.071,.16)+T*.07;
          c+=.32*T*lights+vec3(.037,.069,.122)*smoothstep(-.2,.18,r.y);
          gl_FragColor=vec4(c,.11+.37*f*f+.12*lights+.15*smoothstep(.481,.5,edge));
        }`
    });
    const o=new T.Mesh(g,m);o.name='Downtown · smoked crystal';o.renderOrder=2;root.add(o);
  }
  return {panel,finish};
}

// u is right as seen from the avenue, v is height, d is toward the viewer.
// The same drawing frame covers east/west storefronts without mirrored type.
function frame(f,art,glass,x,z,yaw,clocks){
  const cs=Math.cos(yaw),sn=Math.sin(yaw);
  const at=(u,v,d)=>[x+cs*u+sn*d,H+v,z-sn*u+cs*d];
  function rot(angles){
    if(!angles)return [0,yaw,0];
    const [a=0,b=0,c=0]=angles;
    return Q.setFromEuler(E.set(a,yaw+b,c,'YXZ'));
  }
  function box(u,v,d,w,h,t,col,glow=0,mat=2,r=null){
    f.box(...at(u,v,d),w,h,t,col,glow,mat,rot(r));
  }
  function rod(u,v,d,r,h,col,glow=0,mat=2,angles=null,kind='rod'){
    f.rod(...at(u,v,d),r,h,col,glow,mat,rot(angles),kind);
  }
  function shape(kind,u,v,d,w,h,t,col,glow=0,mat=2,r=null){
    f.item(kind,...at(u,v,d),w,h,t,col,glow,mat,rot(r));
  }
  function beam(a,b,r,c,glow=0,mat=2,shape='cube'){
    f.beam(at(...a),at(...b),r,c,glow,mat,shape);
  }
  function text(i,u,v,d,w,h,glow=1.4){art.place(i,...at(u,v,d),w,h,yaw,glow)}
  function pane(u,v,d,w,h,c){glass.panel(...at(u,v,d),w,h,yaw,c)}
  function ring(u,v,d,r,color,glow,angles){shape('hoop',u,v,d,2*r,2*r,2*r,color,glow,4,angles)}
  function clock(u,v,d,r,offset){clocks.push({p:at(u,v,d),r,offset,yaw})}
  return {at,box,rod,shape,beam,text,pane,ring,clock};
}

function mechanisms(root,clocks){
  const hand=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),3*clocks.length);
  hand.name='Downtown · escapements';hand.frustumCulled=false;hand.userData.animated=true;
  hand.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const length=[.56,.812,.866],rate=[43200,3600,60],width=[.067,.045,.024];
  const materials=[new T.Color(0xffd586),new T.Color(0xffedd9),new T.Color(0x86ddff).multiplyScalar(1.56)];
  const m=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),size=new T.Vector3();
  for(let j=0;j<clocks.length*3;j++)hand.setColorAt(j,materials[j%3]);
  root.add(hand);
  return (t,camera)=>{
    const eye=camera.position;
    hand.visible=Math.hypot(eye.x+165,eye.z+409,eye.y-7)<91;
    if(!hand.visible)return;
    let j=0;
    for(const {p:[x,y,z],r,offset,yaw} of clocks){
      for(let i=0;i<3;i++){
        const a=(t+offset+35198)*tau/rate[i],amp=length[i]*r;
        const radius=(i===2?.374:.5)*amp;
        const co=Math.cos(yaw),si=Math.sin(yaw);
        p.set(x+co*Math.sin(a)*radius+si*i*.012,y+Math.cos(a)*radius,z-si*Math.sin(a)*radius+co*i*.012);
        q.setFromEuler(E.set(0,yaw,-a,'YXZ'));
        m.compose(p,q,size.set(width[i]*r,amp,.014));
        hand.setMatrixAt(j++,m);
      }
    }
    hand.instanceMatrix.needsUpdate=true;
  };
}

function showcase(a,i,s,u,d,c){
  const {box,rod,shape,beam,text,ring}=a;
  const r=.76;
  // Plinths are underlit, with a local pool of light on the stone beneath.
  rod(u,.41,d,.65,.32,onyx,0,3,null,'vent');
  rod(u,.59,d,.53,.043,c,.61);
  rod(u,.82,d,.47,.44,slate,0,2,null,'vent');
  rod(u,1.05,d,.52,.053,brass,0,4);
  rod(u,1.095,d,.49,.034,chalk,.88);
  rod(u,1.65,d,.032,1.11,gold);
  const hang=(x,y,z,diam,color,power=0)=>shape('dome',x,y,z,diam,diam,diam,color,power,4);
  if(i===0){
    // Optical interferometer.
    for(let j=-2;j<=2;j++){
      ring(u+.19*j,1.86,d,r*.53,j===0?c:gold,j===0?1.53:.19,[0,1.12,0]);
      if(j%2===0)rod(u+.19*j,1.33,d,.012,.47,pale);
    }
    beam([u-.65,1.86,d],[u+.65,1.86,d],.008,azur,2.8);
    hang(u,1.86,d,.23,azur,1.2);
  }else if(i===1||i===7||i===8){
    // Two variants of a suspended architectural shuttle model.
    const angle=i===8?.81:.54;
    const trans=(x,y,z)=>[u+x*Math.cos(angle)+z*Math.sin(angle),1.74+y,d+z*Math.cos(angle)-x*Math.sin(angle)];
    shape('dome',u,1.74,d,.38,.29,1.41,i===8?gold:chalk,0,2,[0,angle,0]);
    shape('dome',...trans(0,.08,.18),.29,.26,.88,0x153f60,.59,2,[0,angle,0]);
    beam(trans(0,-.03,-.45),trans(0,-.03,.63),.019,c,1.5);
    for(let k of S){
      beam(trans(0,0,.13),trans(k*.56,.012,-.42),.045,gold);
      beam(trans(0,0,-.35),trans(k*.56,.012,-.42),.031,chalk);
      rod(...trans(k*.49,.04,-.37),.071,.43,iron,.0,2,[pi/2,angle,0]);
      rod(...trans(k*.49,.04,-.597),.06,.033,c,1.91,2,[pi/2,angle,0]);
      beam(trans(k*.12,.03,-.45),trans(k*.22,.32,-.59),.047,gold);
      beam(trans(k*.51,.06,-.17),trans(k*.51,.06,-.5),.009,c,2.42);
    }
    ring(u,1.76,d,r,brass,.38,[.22,.17,-.13]);
  } else if(i===2||i===4){
    // A faceted power core between offset magnetic rings.
    for(let j=0;j<4;j++)ring(u,1.48+j*.24,d,.47-.041*Math.abs(j-1),j%2?c:gold,j%2?.74:.2,[pi*.43,-.11,-.21]);
    shape('vent',u,1.85,d,.42,.87,.42,c,1.36,4,[.03,.16,.09]);
    for(let j=0;j<6;j++){
      const x=u+Math.sin(j*pi/3)*.33,z=d+Math.cos(j*pi/3)*.33;
      beam([x,1.31,z],[x,2.33,z],.012,brass);
    }
  }else if(i===5){
    // Chronometer on a brushed stand.
    ring(u,1.93,d,.68,gold,.19,[0,-s*.32,0]);
    ring(u,1.93,d,.56,c,.91,[0,-s*.32,0]);
    hang(u,1.93,d,.11,chalk,.71);
    for(let j=0;j<12;j++){
      const t=j*pi/6;
      beam([u+Math.sin(t)*.44,1.93+Math.cos(t)*.44,d],[u+Math.sin(t)*.49,1.93+Math.cos(t)*.49,d],.013,c,.92);
    }
    a.clock(u,1.93,d+.031,.528,s<0?0:3600);
  }else{
    // Bank bullion spheres and the public observatory's orbital model.
    hang(u,1.86,d,.64,i===3?gold:0xff963c,i===3?.39:1.5);
    ring(u,1.86,d,.61,gold,.19,[.93,-.43,-.08]);
    ring(u,1.86,d,.73,c,.67,[.18,.73,.31]);
    ring(u,1.86,d,.57,pale,.21,[.72,.41,1.1]);
    for(let j=0;j<3;j++){
      const t=tau*j/3+s;
      hang(u+Math.sin(t)*.57,1.86+Math.cos(t)*.45,d-.14*j,.13+j*.04,j===2?azur:chalk,.87);
    }
  }
  // Adjustable hanging spotlight and brass escutcheon.
  rod(u,3.56,d,.074,.43,onyx);
  rod(u,3.32,d,.121,.106,gold);
  rod(u,3.25,d,.099,.034,chalk,2.63);
  box(u,.68,d+.49,.55,.188,.04,iron);
  text(i,u,.69,d+.511,.49,.079,1.58);
}

function room(a,i,half,c,open){
  const {box,rod,shape,beam,text,pane,ring}=a;
  const inside=open?8.76:5.78,w=half*2;
  box(0,.004,-inside*.5,w,.029,inside,slate,0,2);
  box(0,4.41,-inside*.49,w,.27,inside+.2,iron,0,3);
  box(0,2.19,-inside,w,4.39,.18,onyx,0,3);
  for(const s of S){
    box(s*half,2.18,-inside*.5,.25,4.52,inside,slate,0,3);
    const edge=open?3.21:1.63;
    box(s*(half+edge)*.5,.124,-inside*.5,half-edge,.19,inside,iron,0,3);
    const u=half*.52*s,window=half-1.72;
    // A double layer of glazing split by thin, verged mullions.
    pane(s*(1.61+window*.5),1.79,.025,window,3.26,c);
    const bars=Math.max(2,Math.floor(window/2.23));
    for(let j=0;j<=bars;j++){
      const a=s*(1.62+window*j/bars);
      box(a,1.79,.06,.069,3.52,.14,j===0||j===bars?gold:brass,0,4);
      if(j===0||j===bars)box(a,1.73,.136,.022,2.76,.031,c,.78);
    }
    box(s*(1.61+window*.5),.2,.072,window,.398,.22,onyx,0,3);
    box(s*(1.61+window*.5),.423,.151,window,.067,.077,brass);
    box(s*(1.61+window*.5),.478,.123,window-.08,.019,.053,c,.88);
    const displayCenter=1.62+window*(Math.floor((bars-1)*.5)+.5)/bars;
    showcase(a,i,s,s*displayCenter,-1.32,c);
    if(s===-1){
      box(u,2.015,-5.603,Math.min(half-1.1,4.62),2.31,.19,brass,0,4);
      text(10+i,u,2.015,-5.49,Math.min(half-1.21,4.48),2.18,1.61);
    }else{
      box(u,2.015,-5.603,Math.min(half-1.1,4.62),2.37,.14,onyx,0,1);
      for(let j=-8;j<=8;j++){
        const x=u+.197*j,h=1.04+.47*Math.sin(i+j*.53)+.292*Math.cos(j*1.415);
        box(x,1.952,-5.45,.061,h,.17,j%4===0?c:brass,j%4===0?.51:0,4);
      }
      ring(u,2.013,-5.28,1.037,c,.92);
      ring(u,2.013,-5.22,.78,brass,.21,[0,.67,0]);
    }
    // A narrow library of books, instruments and archive cases in each bay.
    if(half>6.54){
      const end=s*(half-1.28);
      box(end,1.76,-3.76,1.93,3.24,.54,slate,0,1);
      for(let j=0;j<4;j++){
        const y=.61+j*.63;
        box(end,y,-3.36,1.91,.067,.57,brass,0,4);
        box(end,y+.038,-3.094,1.79,.025,.044,c,.94);
        for(let l=0;l<4;l++){
          const h=.17+.068*((i+j+l)%5);
          box(end-.55+l*.36,y+.061+h/2,-3.28,.21,h,.245,[iron,slate,brass,pale][(i+j+l)%4],0,2);
        }
      }
      rod(end,1.53,-1.03,.068,2.54,brass);
      ring(end,2.01,-1.03,.46,c,.86,[0,.39*s,0]);
    }
    box(s*(half-.12),2.03,-3.19,.136,3.87,5.61,0x544043,0,1);
    for(let n=0;n<8;n++)box(s*(half-.29),1.87,-.81-n*.55,.073,3.17,.12,brass,0,4);
    for(let j=0;j<3;j++)box(s*half*.5,4.184,-1.1-j*1.86,half-.79,.076,.099,j===1?c:chalk,1.82);
  }
  // Reception desk, service panel and two low reading chairs.
  const wall=open?-2.98:0,desk=open?-6.36:-4.93;
  box(0,1.97,wall-5.61,4.54,3.63,.23,0x402f35,0,1);
  for(let k=-10;k<=10;k++)box(k*.213,2.22,wall-5.46,.035,3.77,.083,brass,0,4);
  box(0,2.39,wall-5.37,4.05,1.11,.17,onyx);
  text(i,0,2.42,wall-5.269,3.79,.613,1.86);
  box(0,2.02,wall-5.22,2.31,.018,.039,c,1.4);
  box(0,.572,desk,3.81,1.06,.582,iron,0,3);
  box(0,1.15,desk,3.98,.125,.676,brass,0,4);
  box(0,1.011,desk+.301,3.71,.036,.036,c,1.54);
  for(let k=-12;k<=12;k++)box(k*.14,.583,desk+.297,.026,.632,.027,brass,0,4);
  for(let s of S){
    const u=s*1.04;
    rod(u,1.39,desk,.049,.37,gold);
    box(u,1.54,desk,.72,.41,.049,onyx);
    if(s===-1)text(i+10,u,1.54,desk+.037,.694,.373,1.72);
    else for(let k=-2;k<=2;k++)box(u-.067+.04*k,1.54+k*.057,desk+.031,.4+.062*k,.016,.01,k===1?c:teal,k===1?1.47:.61);
    const chair=s*(open?3.66:2.58);
    box(chair,.37,-3.45,.84,.18,.89,0x6e4445,0,1);
    box(chair,.776,-3.816,.842,.74,.18,0x704743,0,1,[-.11,0,0]);
    rod(chair,.22,-3.44,.174,.3,brass);
    rod(chair,.08,-3.44,.365,.12,iron);
  }
  if(open){
    for(const s of S){
      box(s*1.63,1.61,.051,.162,3.27,.266,gold,0,4);
      box(s*1.63,1.61,.2,.038,2.93,.025,c,1.89);
      box(s*1.79,1.34,.145,.22,.48,.083,onyx);
      box(s*1.79,1.42,.195,.15,.14,.027,teal,1.52);
      box(s*1.7,.028,-2.3,.031,.01,4.54,gold,.56);
      // Pendants fall directly over the reception counter; each one is
      // also a source for the warm/cool local illumination pass.
      rod(s*1.493,3.929,-5.774,.018,.741,gold,0,4);
      rod(s*1.493,3.59,-5.774,.221,.17,brass,0,4,null,'vent');
      rod(s*1.493,3.483,-5.774,.203,.066,c,1.91);
      // Narrow recessed wall bays and freestanding reading lights.
      box(s*2.822,2.108,-8.229,.673,4.037,.211,slate,0,3);
      box(s*2.822,2.103,-8.106,.054,3.688,.066,c,.82);
      box(s*2.817,.533,-6.326,.382,1.04,.438,slate,0,3);
      rod(s*2.817,1.869,-6.326,.029,1.656,brass,0,4);
      rod(s*2.817,2.668,-6.326,.252,.524,c,1.1,2,null,'vent');
      for(let h of [2.396,2.934])rod(s*2.817,h,-6.326,.259,.049,gold);
      // Low tables beside the seats, with ceramic cups and brochure stacks.
      const side=s*3.66;
      rod(side,.552,-2.185,.059,.714,brass);
      rod(side,.259,-2.185,.318,.047,iron);
      rod(side,.838,-2.185,.479,.102,0x7d5040,0,1);
      rod(side-.12,.995,-2.185,.079,.198,chalk,.32);
      rod(side-.12,1.098,-2.185,.071,.007,onyx);
      for(let j=0;j<4;j++)box(side+.148,.903+.021*j,-2.14,.201,.019,.263,j%2?slate:chalk,.26,1,[0,.056*j,0]);
      // Small brass clock hands are tilted slightly toward the reception.
      ring(s*2.842,2.249,-8.012,.433,gold,.71);
      rod(s*2.842,2.249,-8.002,.39,.024,iron,0,2,[pi/2,0,0]);
      a.clock(s*2.842,2.249,-7.971,.362,s<0?0:3600);
      for(let j=0;j<4;j++)box(s*2.842+.339*Math.sin(j*pi/2),2.249+.339*Math.cos(j*pi/2),-7.962,.022,.033,.012,c,1.39);
    }
    box(0,.023,-4.772,5.57,.014,2.163,i===6?0x632e31:0x1b3752,0,1);
    for(let j=0;j<2;j++)for(let s of S){
      box(0,.034,-4.772+s*(.945-.065*j),5.35-.13*j,.008,.017,brass,.38);
      box(s*(2.653-.065*j),.034,-4.772,.017,.008,1.879-.13*j,brass,.36);
    }
    for(let j=0;j<4;j++)box(1.662,1.223+j*.026,desk,.261,.025,.272,j%2?onyx:chalk,.26,1,[0,.048*j,0]);
    rod(-1.628,1.333,desk,.104,.232,brass,0,4,null,'vent');
    for(let j=-3;j<=3;j++)rod(-1.628+j*.014,1.478+.012*Math.abs(j),desk,.008,.118,j%2?onyx:chalk,.19,2,[0,0,-j*.09]);
    for(let j=-4;j<=4;j++)box(j*.296,.027,-.225,.198,.017,.022,brass,.35);
    ring(0,3.66,-2.45,1.73,c,1.33,[pi/2,0,0]);
    ring(0,3.77,-2.45,1.31,brass,.24,[pi/2,0,0]);
    for(let j=0;j<5;j++){
      const x=1.63*Math.sin(tau*j/5),z=-2.45+1.63*Math.cos(tau*j/5);
      rod(x,3.98,z,.012,.566,gold);
    }
  }else{
    for(const s of S){
      pane(s*.79,1.69,.075,1.53,3.24,azur);
      box(s*.79,1.15,.103,1.52,.08,.052,brass);
      box(s*.79,.095,.079,1.52,.19,.074,onyx);
      box(s*.027,1.55,.132,.047,3.16,.088,brass);
      box(s*.125,1.29,.243,.049,.88,.049,gold,0,4);
      for(let j of [.94,1.63])box(s*.125,j,.172,.046,.043,.14,gold);
      box(s*.79,2.31,.108,.58,.19,.049,iron);
      text(i,s*.79,2.31,.139,.53,.089,1.21);
    }
  }
}


function frontFace(a,i,q,c){
  const {box,beam,rod,ring,shape,text}=a;
  const signWidth=Math.min(7.89,q*1.27);
  const color=i%3===0?0x452c2c:i%3===1?0x172a43:0x30273d;
  // Recessed bands, fluted piers and long cantilevered entrance canopies.
  box(0,4.147,.04,2*q+.028,1.695,.38,onyx,0,2);
  box(0,3.264,.15,2*q+.16,.142,.422,brass,0,4);
  box(0,5.11,.018,2*q+.15,.233,.387,iron);
  box(0,4.15,.284,signWidth+.51,1.38,.156,color);
  text(i,0,4.32,.377,signWidth,signWidth*.154,1.6);
  box(0,3.26,.501,5.27,.226,1.191,iron);
  const span=2*q-.27,depth=i===1||i===6?2.46:i===5?1.58:1.91;
  box(0,3.175,depth*.5,span,.098,depth,onyx);
  box(0,3.103,depth-.037,span,.11,.14,brass,0,4);
  box(0,3.023,depth-.047,span-.15,.025,.083,c,1.21);
  box(0,3.098,depth*.47,4.06,.027,.117,chalk,2.51);
  for(let s of S){
    const x=s*(q-.274);
    box(x,1.714,.231,.566,3.427,.389,slate,0,3);
    box(x,.22,.27,.76,.44,.52,iron,0,3);
    box(x,3.063,.273,.744,.239,.519,brass,0,4);
    for(let k=-2;k<=2;k++)box(x+.1*k,1.68,.436,.026,2.85,.103,k===0?c:brass,k===0?1.66:0,4);
    const p=Math.max(1,Math.floor((q-signWidth*.5-.4)/.23));
    for(let j=0;j<p;j++)box(s*(q-.16-j*.23),4.16,.294,.055,1.294,.223,brass,0,4,[0,.24*s,0]);
    const count=Math.max(2,Math.round((q-1.72)/1.19));
    for(let j=0;j<count;j++){
      const xx=s*(1.78+(q-2.12)*j/(count-1));
      box(xx,3.065,depth*.485,.077,.128,depth-.14,brass,0,4);
      if(j%2===0){
        rod(xx,2.982,depth*.73,.091,.065,slate);
        rod(xx,2.938,depth*.73,.079,.028,chalk,2.31);
      }
    }
    beam([x,3.191,depth-.27],[x,4.755,.089],.034,gold,0,4,'trim');
    beam([x,3.191,depth-.27],[x,3.68,.21],.038,brass);
    // Small cut bronze gate jamb.
    box(s*1.58,1.6,.147,.09,3.242,.18,brass,0,4);
    box(s*1.58,1.78,.24,.018,2.127,.032,c,.95);
  }
}

function walkways(f,glass,art){
  // The two spans meet their second-floor transfer lobbies on the exterior
  // faces. Neither the trusses nor the apron project into an occupied bay.
  for(const [x,h,c,index,north,south] of [[-207,8.812,pale,21,-431.5,-409.521],[-119,8.61,azur,20,-429.5,-410.475]]){
    const z=(north+south)*.5,length=south-north-.091,width=4.26;
    f.cluster('Downtown · '+x+' arcade',96);
    const y=H+h;
    f.box(x,y,z,width,.54,length,iron,0,2);
    f.box(x,y+3.31,z,width+.26,.27,length,onyx,0,2);
    f.box(x,y-.29,z,width-.21,.17,length,brass,0,4);
    for(let s of S){
      const zz=z+s*(length*.5-.351);
      f.box(x,y+(x===-119?-.027:.112),zz,width+.493,.781,.696,iron,0,2);
      f.box(x,y+3.103,zz,width+.48,.563,.752,brass,0,4);
      f.box(x,y+2.779,zz,width-.845,.051,.761,c,1.06);
      for(let ux of S){
        f.box(x+ux*2.069,y+1.788,zz,.482,2.749,.727,iron,0,2);
        f.box(x+ux*2.316,y+1.718,zz,.035,2.334,.457,brass,0,4);
        f.box(x+ux*2.357,y+1.718,zz,.053,1.531,.057,c,.82);
      }
      const u=x+s*width*.5;
      glass.panel(u,y+1.72,z,length,2.92,s*pi/2,azur);
      f.box(u,y+.29,z,.215,.38,length,gold,0,4);
      f.box(u,y+.51,z,.082,.05,length,c,1.37);
      f.box(u,y+3.071,z,.133,.04,length,chalk,.91);
      f.box(u,y+2.9,z,.14,.22,length,brass,0,4);
      f.box(u,y+1.24,z,.086,.11,length,brass,0,4);
      f.box(u-s*.61,y-.44,z,.063,.061,length,pale,.98);
      const sign=x===-119?y+.29:y+1.71;
      f.box(u+s*.24,sign,z,.11,.89,5.11,onyx,0,2);
      art.place(index,u+s*.31,sign,z,4.89,.802,s*pi/2,1.42);
      for(let j=0;j<14;j++){
        const a=z-length/2+j*length/13,b=a+length/13;
        f.box(u,y+1.753,a,.137,3.29,.133,j%3?brass:iron,0,4);
        if(j===13)continue;
        if(x!==-119||j<3||j>9)f.beam([u,y+.53+(j%2)*2.35,a],[u,y+2.88-(j%2)*2.35,b],.043,brass,0,4,'cube');
        if(j%2===0){
          f.box(u-s*.22,y-.294,a,.23,.23,.285,iron);
          f.box(u-s*.224,y-.428,a,.136,.042,.169,c,1.65);
        }
      }
      for(const side of S){
        const v=z+side*(length*.5-.55),v2=v-side*3.09;
        f.beam([u,y-.26,v2],[u,y-1.89,v],.136,iron,0,2,'cube');
        f.beam([u,y-.26,v],[u,y-1.89,v],.158,iron,0,2,'cube');
        f.beam([u,y-.23,v-side*1.48],[u,y-1.12,v-side*1.48],.068,brass,0,4,'cube');
        f.box(u,y-1.918,v,.452,.376,.44,brass,0,4);
      }
    }
    for(let j=0;j<12;j++){
      const zz=z-length/2+j*length/12;
      f.box(x,y+3.027,zz,width-.25,.088,.126,chalk,.97);
      f.box(x,y-.45,zz,width-.24,.227,.229,iron,0,2);
      if(j%3===0)f.box(x,y-.591,zz,width*.57,.031,.083,c,1.97);
    }
  }
}

function flank(f,glass,art,x,z,w,d,h,kind,i){
  // Bronzed folded corners, short signage runs and exhibition vitrines
  // continue around the side streets below the faceted glass.
  const c=shades[i],entry=z< -420?1:-1;
  const j=kind===1?.19:.09;
  f.cluster('Downtown · wing '+Math.floor((x+223)/56),95);
  for(const s of S){
    const a=frame(f,art,glass,x+s*w*.5,z,s*pi/2);
    const {box,rod,text,beam,pane}=a;
    const length=d*.71;
    box(0,.151,0,length,.302,.303,onyx,0,3);
    box(0,.319,.153,length,.052,.054,c,.68);
    box(0,3.597,.02,length,.184,.25,brass,0,4);
    box(0,3.738,.022,length,.113,.31,iron,0,2);
    const count=Math.round(length/1.09);
    for(let j=0;j<=count;j++){
      const a=(j/count-.5)*length;
      box(a,1.81,.07,.048,3.438,.13,brass,0,4);
      if(j%3===0)box(a,1.732,.153,.019,2.231,.048,c,.43);
    }
    box(0,1.936,.153,3.261,2.23,.183,iron);
    box(0,1.951,.266,3.179,1.736,.047,brass,0,4);
    text(10+i,0,1.951,.298,3.098,1.598,1.38);
    box(0,3.147,.359,3.54,.121,.824,iron);
    box(0,3.056,.659,3.39,.024,.047,c,1.31);
    for(let k of S){
      box(k*1.786,1.844,.206,.08,2.67,.35,brass,0,4);
      box(k*1.786,1.864,.403,.027,2.187,.043,gold,.61);
    }
    const xx=x+s*w*.5*(1-j*.5),zz=z+entry*d*.43;
    const angle=Math.atan2(.28*d*s,j*w*entry);
    const corner=frame(f,art,glass,xx,zz,angle),wid=Math.hypot(j*w*.5,.14*d);
    corner.box(0,1.8,.012,wid-.082,3.6,.171,onyx,0,2);
    for(let k=-3;k<=3;k++){
      corner.box(wid*.114*k,1.84,.12,.037,3.52,.106,k===0?c:brass,k===0?.96:0,4);
    }
    corner.box(0,3.6,.08,wid,.21,.282,brass,0,4);
    corner.box(0,.236,.09,wid,.412,.269,iron,0,2);
  }
  const wall=frame(f,art,glass,x,z-entry*d*.5,entry===1?pi:0);
  wall.box(0,1.94,.024,w*(1-j),3.913,.138,iron,0,2);
  wall.box(0,3.816,.102,w*(1-j),.047,.118,c,.59);
  wall.box(0,1.783,.116,6.34,1.276,.118,onyx);
  wall.text(i,0,1.812,.193,5.696,.91,1.118);
  for(let s of S){
    const start=3.66,span=w*(1-j)*.5;
    for(let xx=start;xx<span;xx+=.46)wall.box(xx*s,1.93,.156,.053,3.597,.131,brass,0,4);
  }
}

export function galleries(f,gates){
  const art=lettering(f.root,gates),glass=panes(f.root);
  const lights=[],clocks=[];
  gates.forEach(([x,z,w,d,h,kind],i)=>{
    const front=z< -420?1:-1;
    const half=w*.5*(kind===1?.81:.91);
    const a=frame(f,art,glass,x,z+front*d*.5,front===1?0:pi,clocks);
    const cluster=Math.floor((x+223)/56);
    const edge=z+front*d*.5;
    for(const s of S){
      lights.push([x+s*half*.46,H+3.109,edge-front*1.22,i===1||i===7?-.94:1.37]);
      lights.push([x+s*1.51,H+3.91,edge-front*(i===6||i===7?5.77:4.2),i===7?-.86:.98]);
      lights.push([x+s*half*.68,H+2.89,edge+front*1.43,1]);
    }
    f.cluster('Downtown · arcade '+cluster,124);
    frontFace(a,i,half,shades[i]);
    f.cluster('Downtown · rooms '+cluster,79);
    if(i===5){
      // Clockmaker's workshop has its own accessible interior and casework.
      const width=half-1.72;
      for(const s of S)a.pane(s*(1.61+width*.5),1.79,.025,width,3.26,shades[i]);
    }else room(a,i,half,shades[i],i===6||i===7);
    flank(f,glass,art,x,z,w,d,h,kind,i);
  });
  walkways(f,glass,art);
  return {art,glass,lights,tick:mechanisms(f.root,clocks),finish(){art.flush();glass.finish()}};
}


import * as T from 'three';
import {ink} from './lettering.js';
import {random} from './sky.js';
import {parkWalks,gardenPaving} from './banks-park.js';
import {oldQuay} from './banks-quay.js';
import {riverPaving} from './estuary-life.js';

const tau=Math.PI*2,coal=0x121320,slate=0x262534,iron=0x393644,rust=0x58413e,
  brass=0x896445,metal=0x69636b,navy=0x192234;
const aqua=[.055,.533,.92],gold=[1.47,.627,.154],milk=[1.27,1.21,.93],red=[2.71,.058,.032];
const bankAngle=Math.atan2(-180,-52),course=Math.hypot(52,180);
const mix=(a,b,f)=>a+(b-a)*f;

// Shared floor plan. The 4 px/m surface carries paving, roads and baked
// shadows for all the small objects. Geometry above it can then stay lean.
function mapLayer(group,w,h,name){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d'),vertices=[],indices=[],st=[];
  function add(a,b,c,d,q){
    const i=vertices.length/3;
    for(const p of [a,b,c,d]){vertices.push(...p);st.push(...q(p))}
    indices.push(i,i+1,i+2,i+2,i+3,i);
  }
  function finish(){
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(st,2));geo.setIndex(indices);
    const o=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));
    o.name=name;group.add(o);return o;
  }
  return {ctx,add,finish};
}
function pavement(group){
  const layer=mapLayer(group,3000,1560,'Riverside gardens and freight streets');
  const g=layer.ctx,rnd=random(722221);
  g.scale(4,4);g.translate(375,413);
  function rect(x,z,w,h,c){g.fillStyle=c;g.fillRect(x-w*.5,z-h*.5,w,h)}
  function oval(x,z,w,h,c){
    g.beginPath();g.ellipse(x,z,w,h,0,0,tau);g.fillStyle=c;g.fill();
  }
  function light(x,z,r,c,f=1){
    g.save();g.translate(x,z);g.scale(r,r*f);
    const k=g.createRadialGradient(0,0,0,0,0,1);
    k.addColorStop(0,c);k.addColorStop(.395,c+'66');k.addColorStop(1,c+'00');
    rect(0,0,2,2,k);g.restore();
  }
  function path(pts,w,c,dash=[]){
    g.beginPath();g.setLineDash(dash);g.strokeStyle=c;g.lineWidth=w;
    for(const v of pts)g.lineTo(...v);
    g.stroke();g.setLineDash([]);
  }
  function lane(a,b,w=7){
    const line=[a,b];
    path(line,w+1.96,'#4b4142');
    path(line,w+1.31,'#302b37');
    path(line,w,'#14131f');
    path(line,.195,'#796448',[1.9,1.93]);
  }
  function ring(x,z,w,d,t,c){
    g.beginPath();g.ellipse(x,z,w,d,0,0,tau);g.strokeStyle=c;g.lineWidth=t;g.stroke();
  }
  function local(x,z,a,draw){
    g.save();g.translate(x,z);g.rotate(a);draw();g.restore();
  }
  function shadow(x,z,w,d,a=0){
    local(x,z,a,()=>{
      rect(0,.62,w+4.1,d+4.1,'#0b0c1688');
      rect(-.5,.43,w+2.8,d+2.11,'#080914a6');
      rect(0,.19,w+.77,d+.84,'#070911');
    });
  }
  rect(0,-220,759,410,'#28222c');
  rect(-201,-220,414,410,'#141e22');
  for(let i=0;i<2500;i++){
    if(i%2)oval(-310+rnd()*290,-25-rnd()*390,4+rnd()*7,4+rnd()*8,i%3?'#0a110f46':'#3542343d');
    else rect(12+353*rnd(),-25-rnd()*399,15+rnd()*18,4+rnd()*9,i%5?'#1b192536':'#44364346');
  }
  function finish(){
    for(let i=0;i<45200;i++){
      rect(-368+rnd()*735,-25-rnd()*381,.15+1.6*rnd(),.18+.48*rnd(),i%2?'#00000018':'#a29baa12');
    }
    gardenPaving(layer.finish().material);
  }
  return {g,rect,light,path,lane,oval,ring,local,shadow,finish,
    land:(a,b,c,d)=>layer.add(a,b,c,d,([x,y,z])=>[(x+375)/750,1-(z+413)/390])};
}
function marquees(group,world){
  const layer=mapLayer(group,1536,512,'Harbor wayfinding');
  const g=layer.ctx;
  const tiles=[['LUNAR','TIDAL   /   TERMINAL'],['T-06','EAST   FERRY'],['RIVER','PASSAGE   /   03'],
    ['FREIGHT','LUNAR   GOODS'],['VOLT','GRID   •   7'],['ORBIT','SHIPPING   CO'],
    ['03','LOCK   HOUSE'],['AURORA','NIGHT   GLASS'],['R-02','HARBOR   RAIL'],
    ['08','NORTH   QUAY'],['FROST','COLD   STORAGE'],['THERMAL','FUSION   LABS']];
  tiles.forEach(([upper,low],i)=>{
    const c=i%2?'#82c8e4':'#edb469';
    g.save();g.translate((i%3)*512,128*Math.floor(i/3));
    g.fillStyle='#0e1323';g.fillRect(0,0,512,128);g.fillStyle=c;
    g.fillRect(20,15,4,97);g.fillRect(488,15,4,97);
    ink(g,i%3===0?'parallel':'arcade',upper,253,48,51,c,Math.min(395,upper.length*68),5);
    ink(g,'mono',low,253,99,17,'#bdbdbf',Math.min(385,low.length*24),7);
    g.restore();
  });
  function sign(a,b,c,d,id){
    let k=0;
    const uv=[[0,1],[1,1],[1,0],[0,0]];
    layer.add(world(a),world(b),world(c),world(d),()=>{
      const [s,t]=uv[k++];return [((id%3)+.008+.984*s)/3,1-(Math.floor(id/3)+.02+.96*t)/4];
    });
  }
  function board(x,y,z,w,h,id,s=1){
    const l=x-w*s/2,r=x+w*s/2;
    sign([l,y,z],[r,y,z],[r,y+h,z],[l,y+h,z],id);
  }
  return {sign,board,finish:layer.finish};
}

export function riverDistrict(group,kit){
  const {world,frame,box,tri,quad,panel,brace,lathe,glow,lantern,mul,flush,edgeX,left,right,grove}=kit;
  let rand=random(60221);
  const floor=pavement(group),{land}=floor,labels=marquees(group,world);
  const pick=a=>a[Math.floor(rand()*a.length)];
  const {board,sign}=labels;
  // Open-bottom cuboid for detail set into roofs and pavements.
  function slab(x,y,z,w,h,d,c){
    const a=x-w*.5,b=x+w*.5,e=z-d*.5,f=z+d*.5,t=y+h;
    const q=mul(c,.67),u=mul(c,.45);
    quad([a,y,f],[b,y,f],[b,t,f],[a,t,f],q,c);
    quad([a,y,e],[b,y,e],[b,t,e],[a,t,e],u,q);
    quad([a,y,e],[a,y,f],[a,t,f],[a,t,e],q,c);
    quad([b,y,e],[b,y,f],[b,t,f],[b,t,e],u,q);
    quad([a,t,e],[b,t,e],[b,t,f],[a,t,f],mul(c,1.09));
  }
  function roof(x,y,z,w,d,c){
    const a=x-w*.5,b=x+w*.5,e=z-d*.5,f=z+d*.5;
    quad([a,y,e],[b,y,e],[b,y,f],[a,y,f],c);
  }
  function point(x,z){const p=world([x,0,z]);return [p[0],p[2]]}
  const shade=(x,z,w,d,a)=>floor.shadow(...point(x,z),w,d,a);
  const spill=(x,z,r,c='#684429',f=1)=>floor.light(...point(x,z),r,c,f);
  // The roof is a shallow vault. Light bars and panes follow the same
  // ellipse as the base structure to stay attached from any viewing angle.
  function gallery(length,n){
    const pitch=length/n;
    const arc=(u,i,dy=0)=>[u,5.45+1.61*Math.sin(i*Math.PI/10)+dy,7.62*Math.cos(i*Math.PI/10)];
    for(let j=0;j<n;j++){
      const x=j*pitch;
      for(let i=1;i<=8;i++){
        const c=i===1||i===8?0x252b37:i===4||i===5?0x20202b:0x142030;
        quad(arc(x+.26,i,.026),arc(x+pitch-.26,i,.026),arc(x+pitch-.26,i+1,.026),arc(x+.26,i+1,.026),c,mul(c,i>4?.83:1.29));
        quad(arc(x+.15,i,.044),arc(x+pitch-.15,i,.044),arc(x+pitch-.15,i+.033,.044),arc(x+.15,i+.033,.044),0x55515a);
        if(i===1||i===8)continue;
        for(let k=0;k<3;k++){
          const l=x+.34+k*pitch*.31,r=l+pitch*.293;
          const d=i===4||i===5;
          const glass=d?pick([0x22202b,0x282635,0x252737]):pick([0x243349,0x142332,0x1d2533,0x111826,0x182239]);
          quad(arc(l,i+.075,.058),arc(r,i+.075,.058),arc(r,i+.933,.058),arc(l,i+.933,.058),glass,mul(glass,.69+rand()*.42));
          if(!d&&rand()>.807)quad(arc(l+.31,i+.168,.069),arc(r-.32,i+.168,.069),arc(r-.32,i+.212,.069),arc(l+.31,i+.212,.069),mul(j%3?milk:aqua,.45));
          if(k<2)quad(arc(r+.044,i,.079),arc(r+.112,i,.079),arc(r+.112,i+1,.079),arc(r+.044,i+1,.079),0x494853);
        }
      }
      const u=x+pitch*.5;
      if(j%4===0||j%4===1){
        slab(u,6.99,0,pitch-.88,.296,2.145,0x32313c);
        slab(u,7.26,0,pitch-1.28,.115,1.86,coal);
        for(let k=-6;k<=6;k++){
          const a=u+k*.495;
          quad([a,7.394,-.885],[a+.258,7.478,-.885],[a+.258,7.478,.885],[a,7.394,.885],0x37303d,0x55515d);
        }
      }
      for(const s of [-1,1]){
        const z=s*7.18;
        panel(u,5.374,z,pitch-.1,.198,0x292635);
        panel(u,5.469,z+s*.036,pitch*.7,.037,j%4===3?mul(aqua,.5):0x695139);
        panel(u,4.887,6.346*s,pitch-.263,.13,0x393843);
        panel(u,2.36,6.363*s,pitch-.24,.047,metal);
        panel(u,-.935,5.24*s,pitch-1.08,.451,iron);
        if(j%4===0){
          slab(u,2.886,6.479*s,4.39,1.25,.179,navy);
          board(u,2.93,6.605*s,4.16,1.146,j%8===0?0:8,s);
        }
        for(let k=-1;k<=1;k++){
          const x0=u+2.43*k;
          panel(x0,-1.516,5.069*s,2.17,2.348,0x111726,0x272537);
          panel(x0,.536,5.092*s,1.98,.075,j%3===0?mul(milk,.235):0x66554c);
          if(s>0)continue;
          panel(x0,2.086,-6.214,2.29,2.94,0x0f1a2d,pick([0x214360,0x283547,0x27293a]));
          panel(x0,3.985,-6.256,1.75,.097,rand()>.54?mul(j%3?milk:aqua,.52):0x394251);
          panel(x0,2.428,-6.25,.096,2.626,0x4a414b);
        }
        if(s<0){
          brace(x+.17,2.142,x+pitch-.17,5.16,-6.34,.128,iron);
          brace(x+.17,5.16,x+pitch-.17,2.142,-6.34,.128,iron);
          slab(x,-4.22,-10.69,.54,3.53,.64,iron);
          slab(x,-1.71,-9.933,.718,.348,.651,slate);
          slab(x,-1.36,-9.933,.164,1.37,.167,iron);
          if(j%2===0){
            slab(x,.011,-9.936,.248,.195,.25,mul(gold,.63));
            glow(x,.114,-9.936,mul(gold,.35),1.48);
          }
        }
        for(let k=0;k<3;k++)roof(x+1.36+k*2.85,-1.714,s*8.859,1.66,.104,0x68554c);
      }
    }
    for(const s of [-1,1]){
      slab(length*.5,5.472,7.52*s,length+.677,.156,.248,iron);
      slab(length*.5,5.633,7.472*s,length+.698,.091,.149,0x62505a);
      if(s<0){slab(length*.5,-1.71,-10.618,length,.895,.323,navy);
      panel(length*.5,-.829,-10.818,length,.082,metal);
      panel(length*.5,-1.066,-10.841,length,.038,mul(aqua,.145));}
      for(const z of [7.755,9.971])roof(length*.5,-1.701,s*z,length,.071,0x7a6240);
      for(let j=0;j<5;j++){
        const x=(j+.42)*length/5,a=x-3.81,b=x+3.81;
        quad([a,5.237,s*6.861],[b,5.237,s*6.861],[b,5.457,s*7.44],[a,5.457,s*7.44],iron);
        panel(x,5.214,s*7.432,7.61,.047,mul(aqua,.39));
      }
    }
    // Track side of the two terminal arches.
    for(const u of [-.113,length+.113]){
      for(let k=-2;k<=2;k++){
        const v=k*2.276;
        quad([u,2.053,v-1.062],[u,2.053,v+1.061],[u,5.136,v+1.061],[u,5.136,v-1.062],coal,0x304767);
        quad([u+.02,4.133,v-1],[u+.02,4.133,v+.88],[u+.02,4.235,v+.88],[u+.02,4.235,v-1],mul(aqua,.42));
      }
    }
  }
  function arrival(){
    for(const s of [-1,1]){
      const x=8+s*5.038;
      quad([x,2,-11.97],[x,2,-.04],[x,8.288,-.04],[x,8.288,-11.97],0x142238,0x283849);
      for(let j=0;j<6;j++){
        const z=-10.958+j*1.987;
        slab(x,1.93,z-.948,.181,6.401,.126,0x635144);
        quad([x+.081*s,6.468,z-.67],[x+.081*s,6.468,z+.67],[x+.081*s,6.773,z+.67],[x+.081*s,6.773,z-.67],j===4?milk:mul(aqua,.42));
      }
      slab(x,4.85,-6,.38,.273,12.26,slate);
    }
    slab(8,8.845,-5.8,9.966,.164,12.42,0x47414a);
    slab(8,9.018,-6,9.55,.086,12.03,0x191e2c);
    for(const i of [-1,1])for(const j of [-1,1]){
      const x=8+i*2.1,z=-6+j*2.25;
      lathe(x,z,[[9.09,1.686],[9.43,1.627,metal],[9.48,1.501,iron],[9.494,0,coal]],12);
      for(let k=0;k<8;k++){
        const a=k*tau/8;
        const p=(d,r)=>[x+r*Math.sin(a+d),9.515,z+r*Math.cos(a+d)];
        tri(p(.11,.2),p(.07,1.48),p(.631,1.406),iron,0x5d5664);
      }
    }
    slab(8,4.168,-12.074,9.45,3.018,.241,coal);
    board(8,4.263,-12.206,9.07,2.63,0,-1);
    slab(8,7.341,.174,9.31,.991,.18,navy);
    board(8,7.373,.279,5.61,.939,1);
    slab(-4.984,2.018,-2.27,15.05,.29,5.722,iron);
    for(let j=0;j<5;j++){
      const x=-11.317+3.06*j;
      slab(x,2.344,-2.263,2.844,.031,5.16,navy);
      for(let i=0;i<4;i++)roof(x,2.417,-4.15+i*1.23,2.555,1.036,i%3?0x2b4354:0x1a2638);
    }
    slab(-5.57,2.321,-.14,13.16,.742,.153,slate);
    board(-5.57,2.367,-.046,4.073,.638,2);
    for(let i=-2;i<=2;i++){
      const x=-6.1+i*3.075;
      slab(x,-4.61,.142,.316,3.231,.49,iron);
      if(i%2===0)panel(x,-2.67,.422,.389,.158,mul(gold,.61));
    }
  }
  // Solid bars, angled struts and tapered clothing. The ring sections are
  // in the local quay frame, so the same detail can follow either shoreline.
  function rod(a,b,r,c,t=r,n=5){
    const A=new T.Vector3(...a),B=new T.Vector3(...b),u=B.clone().sub(A).normalize();
    const U=new T.Vector3(0,1,0);
    if(Math.abs(u.y)>.94)U.set(1,0,0);
    U.cross(u).normalize();
    const V=new T.Vector3().crossVectors(u,U);
    const at=(p,j,r)=>p.clone().addScaledVector(U,r*Math.cos(j*tau/n)).addScaledVector(V,r*Math.sin(j*tau/n)).toArray();
    for(let i=0;i<n;i++){
      const p=at(A,i,r),q=at(A,i+1,r),a1=at(B,i,t),b1=at(B,i+1,t);
      quad(p,q,b1,a1,mul(c,.65+.35*Math.cos(i*tau/n)));
      if(t>.052)tri(a1,b1,b,mul(c,1.15));
    }
  }
  function person(x,y,z,a,id,seated=false,angler=false){
    const c=Math.cos(a),s=Math.sin(a),v=(l,h,d=0)=>[x+l*c-d*s,y+h,z+l*s+d*c];
    const tone=[0xba815e,0x8b5947,0xd59c75,0xc38863][id%4];
    const coat=[0x286273,0x824143,0xad7a45,0x465575,0xb69882,0x50384a][id%6];
    const lower=[0x222739,0x243346,0x493339][id%3];
    const waist=seated?.538:.907;
    const lean=seated?.145:.062;
    rod(v(0,waist),v(0,waist+.464,lean),.148,coat,.202,7);
    rod(v(0,waist+.453,lean),v(0,waist+.544,lean),.186,coat,.117);
    rod(v(0,waist+.522,lean),v(0,waist+.732,lean+.028),.089,tone,.123,7);
    const hair=id%2?0x352631:0x201c27;
    rod(v(0,waist+.678,lean+.003),v(0,waist+.799,lean),.131,hair,.092,7);
    for(const side of [-1,1]){
      const d=seated?.367:side*.151;
      const knee=v(side*.116,.456,d);
      rod(v(side*.087,waist+.041),knee,.106,lower,.083);
      rod(knee,v(side*.118,.079,d-.023),.089,lower,.066);
      rod(v(side*.121,.069,d-.054),v(side*.121,.066,d+.158),.077,coal,.056);
      const elbow=v(side*.23,waist+.204,lean+.155),palm=v(side*.127,waist+(angler?.307:.182),lean+.361);
      rod(v(side*.161,waist+.436,lean),elbow,.085,coat,.063);
      rod(elbow,palm,.071,coat,.048);
      rod(palm,v(side*.12,waist+.224,lean+.423),.054,tone,.042);
    }
    if(angler){
      const hand=v(.069,waist+.231,lean+.33),tip=v(-.016,waist+1.328,2.641);
      rod(hand,tip,.025,0xb69763,.009,4);
      rod(tip,v(.081,-1.42,2.839),.005,steelGrey,.004,3);
    }
  }
  const steelGrey=0x827878;
  function porchLamp(x,y,z,h=3.21){
    grove.lamp(...world([x,y+h+.194,z]),'pearl',1.19,10.44);
    slab(x,y,z,.232,.415,.234,iron);
    rod([x,y+.317,z],[x,y+h,z],.078,metal,.053);
    lathe(x,z,[[y+h-.06,.189],[y+h+.057,.277,brass],[y+h+.438,.247,milk],
      [y+h+.49,.331,brass],[y+h+.82,0,rust]],6);
    glow(x,y+h+.194,z,mul(milk,.55),1.747);
    spill(x,z,5.04,'#674a30');
  }
  function table(x,y,z,id,shade=false){
    const wood=0x82503d,pad=id%2?0x41646c:0x924f3c;
    rod([x,y,z],[x,y+.676,z],.081,iron,.065,6);
    lathe(x,z,[[y+.664,.643],[y+.743,.641,wood],[y+.755,0,0x95664a]],9);
    for(const s of [-1,1]){
      const v=z+s*.943;
      slab(x,y+.349,v,.595,.104,.55,pad);
      slab(x,y+.449,v+s*.238,.555,.418,.052,wood);
      for(const j of [-1,1])for(const k of [-1,1])slab(x+j*.224,y,v+k*.198,.054,.362,.045,0x7c6352);
      slab(x+s*.237,y+.751,z+s*.232,.118,.165,.118,0xd0b68a);
      if(s===-1||id%2===0)person(x,y,v,s===-1?-.053:Math.PI+.128,id+(s===-1?0:3),true);
    }
    if(shade){
      const c=id%2?0x905344:0x2b555d;
      rod([x,y+.732,z],[x,y+2.993,z],.034,metal,.028);
      for(let j=0;j<9;j++){
        const e=(u,r,h)=>[x+r*Math.cos(u*tau/9),y+h,z+r*Math.sin(u*tau/9)];
        tri(e(j,1.821,2.338),e(j+1,1.821,2.338),e(j,0,2.889),j%2?c:mul(c,.71),mul(c,1.34));
        quad(e(j,1.821,2.338),e(j+1,1.821,2.338),e(j+1,1.821,2.173),e(j,1.821,2.173),c,mul(c,.66));
      }
    }
  }
  function pavilion(){
    frame(-86.28,-151.7,Math.atan2(-23,6));
    const H=-1.57;
    slab(0,H-.582,4.84,22.021,.58,10.37,0x5a4036);
    for(let j=0;j<41;j++)roof(0,H+.012,-.161+j*.25,21.883,.237,j%3?0x653f32:0x6d4736);
    for(let x=-10;x<=10;x+=2.5){
      slab(x,-4.272,9.8,.229,3.584,.257,rust);
      slab(x,-.716,9.8,.271,.096,.277,brass);
    }
    for(const s of [-1,1]){
      slab(0,H+.66+s*.263,9.801,21.702,.069,.106,metal);
      slab(s*10.652,H+.764,4.54,.099,.081,10.386,brass);
      for(let j=0;j<4;j++)slab(s*10.652,H,-.453+3.311*j,.118,.81,.125,rust);
      for(let j=0;j<3;j++)porchLamp(s*10.652,H,.521+j*4.511,2.842);
    }
    for(let j=0;j<4;j++)table(-7.946+j*5.18,H+.024,4.561,1+j,j%2===0);
    person(7.848,H+.028,8.828,.02,3,false,true);
    person(6.73,H+.028,8.665,-.387,2);
    for(let i=0;i<3;i++)slab(4.921+i*.647,H,8.931,.569,.438,.576,[0x453533,metal,rust][i]);
    for(let i=0;i<32;i++){
      const p=(j)=>[-10.72+j*.669,2.128-.673*Math.sin(Math.PI*j/32),.551];
      rod(p(i),p(i+1),.022,iron,.022,3);
      if(i%2===0){
        const [x,y,z]=p(i);
        slab(x,y-.164,z,.144,.167,.143,i%4===0?milk:gold);
        glow(x,y-.122,z,mul(gold,.421),1.074);
      }
    }
    frame();
  }
  const boats=[];
  function marina(){
    // A stepped footway leads down to a floating working pontoon. Keep
    // the entire mooring pocket behind the elevated passenger gallery.
    const D=-3.318;
    slab(88.612,D-.523,-2.041,43.173,.524,3.672,0x48323a);
    for(let i=0;i<53;i++)roof(67.57+i*.81,D+.036,-2.038,.782,3.549,i%2===0?0x714e3c:0x664839);
    for(const u of [69.8,88.72,105.1]){
      for(let i=0;i<7;i++)slab(u,D-.134,-2.54+i*.381,2.074,.39+.267*i,.412,rust);
      for(const s of [-1,1])rod([u+.986*s,D+.829,-2.63],[u+.986*s,-.493,.095],.047,metal,.047);
    }
    for(const u of [67.53,81.24,95.81,109.53]){
      slab(u,D-.56,-8.88,1.923,.554,10.48,0x5d4236);
      for(let i=0;i<12;i++)roof(u,D+.026,-4.197-i*.82,1.834,.799,i%3?0x714d38:0x644735);
      for(let i=0;i<3;i++){
        const v=-3.82-i*4.938;
        slab(u,-4.78,v,.321,2.491,.318,iron);
        slab(u,-2.218,v,.33,.168,.332,i%2?brass:milk);
      }
      porchLamp(u,D, -2.321,1.984);
    }
    for(let j=0;j<8;j++){
      const u=75.03+(j%3)*10.215+Math.floor(j/3)*1.011;
      const y=D+.043,z=-1.157-(j%2)*.936;
      slab(u,y,z,.811,.793,.711,j%2?0x6e4736:0x2f5660);
      for(const s of [-1,1])slab(u+s*.253,y+.795,z,.058,.041,.713,brass);
    }
    person(109.6,D+.029,-9.41,2.33,4,false,true);
    person(81.06,D+.029,-4.34,-1.098,0);
    person(82.43,D+.029,-2.97,1.085,3);
    for(const u of [73.73,88.41,102.18]){
      rod([u+1.37,D+.601,-5.093],[u+5.93,D+.671,-3.689],.038,brass,.036);
    }
  }
  function flotilla(){
    for(let k=0;k<3;k++){
      frame(137,-38,bankAngle);
      const [x,z]=point([73.73,88.41,102.18][k],-9.717);
      frame(x,z,bankAngle+Math.PI*.5+.017*k);
      const c=[0x254658,0x824635,0x465253][k],white=0x999496;
      const course=[[-5.79,.08],[-4.332,1.22],[-2.131,1.79],[3.977,1.66],[4.79,1.23]];
      const y=-4;
      for(let i=1;i<course.length;i++){
        const [a,r]=course[i-1],[b,t]=course[i];
        for(const s of [-1,1]){
          quad([a,y-.312,r*.76*s],[b,y-.312,t*.76*s],[b,y+.97,t*s],[a,y+.97,r*s],coal,c);
          quad([a,y+.741,(r+.032)*s],[b,y+.741,(t+.032)*s],[b,y+.868,(t+.033)*s],[a,y+.868,(r+.033)*s],white);
          quad([a,y+.97,r*s],[b,y+.97,t*s],[b,y+.97,0],[a,y+.97,0],0x635445);
          rod([a,y+1.411,r*s],[b,y+1.411,t*s],.027,metal,.027,4);
          rod([b,y+.964,t*s],[b,y+1.423,t*s],.029,metal,.029,4);
        }
      }
      quad([4.79,y-.352,-.875],[4.79,y-.352,.875],[4.79,y+.97,1.23],[4.79,y+.97,-1.23],navy,c);
      slab(-.88,y+.977,0,3.592,1.917,2.339,0x76645d);
      slab(-.941,y+2.856,0,3.946,.193,2.637,c);
      for(const s of [-1,1]){
        for(let j=0;j<3;j++){
          const u=-2.01+j*1.079;
          panel(u,y+1.894,1.184*s,.948,.749,j===1?mul(gold,.57):0x25374a,0x374254);
        }
        slab(-2.637,y+3.064,s*1.129,.154,.189,.207,s===1?red:mul(aqua,2));
        slab(-1.413,y+3.056,s*.69,.84,.279,.495,white);
        for(let j=0;j<4;j++)slab(-2.712,y+1.884,s*(.217+j*.221),.092,.634,.191,j%2?navy:mul(milk,.56));
      }
      rod([.042,y+3.044,0],[.042,y+5.597,0],.059,metal,.038);
      rod([.042,y+4.45,-.983],[.042,y+4.45,.983],.049,white,.049);
      slab(.042,y+5.571,0,.214,.19,.202,milk);
      for(let i=0;i<=2;i++){
        slab(3.205,y+.981,(i-1)*.762,.926,.713,.749,i%2?iron:0x593c33);
        slab(3.205,y+1.695,(i-1)*.762,.976,.071,.776,0xa67753);
      }
      lathe(1.886,0,[[y+.973,.573],[y+1.736,.574,metal],[y+1.774,0,iron]],8);
      rod([1.886,y+1.725,0],[3.261,y+3.274,.361],.097,brass,.071);
      rod([3.261,y+3.274,.361],[3.261,y+2.18,.361],.018,steelGrey,.018,4);
      if(k!==1)person(1.62,y+.988,1.097,.047,3+k);
    }
    boats.push(flush('Fishing fleet · east harbor'));
  }
  function update(t){
    for(const b of boats)b.position.y=.058*Math.sin(t*1.291+.91);
  }
  function shrub(x,y,z,h,shade=1,kind='garden'){
    const sprig=grove.plant(...world([x,y,z]),h,shade,y> -1.5?'town':kind);
    // The building and garden layout share the same original sequence.
    for(let j=0;j<28;j++)rand();
    return sprig
  }
  function park(){
    const saved=rand;rand=random(22031);
    const {path,lane,oval,ring,rect}=floor;
    const G=-1.7;
    const promenade=p=>{
      grove.blockPath(p,2.49);
      path(p,4.72,'#3e383b');path(p,4.26,'#232531');path(p,.16,'#715443',[1.2,3]);
    };
    for(let j=0;j<5;j++)lane([-204-31*j,-34],[-204-31*j,-388],5.83);
    for(let j=0;j<13;j++)lane([-204,-33-j*27.2],[-348,-33-j*27.2],6.04);
    const pool=[-158,-184];
    grove.blockPath([[-155,-338],[-188,-338]],6.04);
    path([[-159,-338],[-180,-338],[-186,-338]],9.81,'#59433c');
    path([[-159,-338],[-180,-338],[-186,-338]],8.112,'#342e38');
    const westOfPool=[[-200,-42],[-196,-72],[-196,-134],[-194,-175],[-195,-218],[-190,-252],[-197,-288],[-199,-347]];
    const inner=[[-174,-71],[-159,-83],[-156,-117],[-134,-131],[-115,-153],[-110,-181],
      [-114,-207],[-122,-232],[-140,-246],[-142,-284],[-170,-301],[-180,-353]];
    promenade(westOfPool);promenade(inner);
    for(const [z,x] of [[-67,-161],[-114,-122],[-184,-79],[-254,-112],[-318,-153]]){
      promenade([[-203,z],[-185,z+2],[-151,z],[x,z+1.2]]);
    }
    const band=(a,b,color)=>{
      const poly=[...left.map(([x,z])=>[x-a,z]),...left.map(([x,z])=>[x-b,z]).reverse()];
      floor.g.beginPath();for(const p of poly)floor.g.lineTo(...p);
      floor.g.closePath();floor.g.fillStyle=color;floor.g.fill();
    };
    band(1.23,11.82,'#121b21');band(11.13,16.82,'#584846');band(11.55,16.59,'#292632');
    for(let i=0;i<22;i++){
      const z=-44-i*13.6,x=edgeX(left,z)-12;
      spill(x,z,7.33,'#694932');
      spill(x+.16,z,2.13,'#886446');
    }
    spill(-120,-108,9.73,'#875536');
    // The old observatory's circular meridian garden and reflecting pool.
    const [cx,cz]=pool;
    oval(cx,cz,33.5,33.5,'#44383f');
    oval(cx,cz,32.92,32.92,'#262937');ring(cx,cz,31.8,31.8,.271,'#9e7e53');
    oval(cx,cz,29,29,'#302b34');oval(cx,cz,26.8,26.8,'#071225');
    for(let j=0;j<82;j++){
      const a=rand()*tau,r=rand()*23;
      rect(cx+r*Math.cos(a),cz+r*Math.sin(a),.23+rand()*1.31,.19,'#4d708b');
    }
    for(const r of [12,16.5,24.2])ring(cx,cz,r,r,.13,'#485671');
    for(let i=0;i<24;i++){
      const a=i*tau/24;
      floor.local(cx,cz,a,()=>{
        rect(28.331,0,1.85,.247,'#deb571');rect(24,0,.81,.196,'#6e8998');
        if(i%2===1)rect(9.418,0,3.146,.246,'#bdaf81');
      });
      const x=cx+30.16*Math.cos(a),z=cz+30.16*Math.sin(a);
      grove.lamp(x,G+.86,z,i%3?'amber':'blue',1.45,11.56);
      slab(x,G,z,.45,.847,.45,0x403b42);
      slab(x,G+.84,z,.321,.177,.312,i%3?mul(gold,.42):aqua);
      spill(x,z,5.375,i%3?'#705437':'#2c5f75');
      if(i%3===0){
        const px=cx+34.44*Math.cos(a),pz=cz+34.44*Math.sin(a);
        for(let j=0;j<3;j++)shrub(px+1.44*j,G,pz-1.39*j,3.5+rand()*1.66,1.17,'pool');
      }
    }
    lathe(cx,cz,[[G-.045,8.67],[G+.511,8.696,0x61504c],[G+.561,8.21,brass],[G+.615,0,0x332c36]],22);
    lathe(cx,cz,[[G+.574,4.32],[G+1.04,4.04,metal],[G+1.11,3.59,0x594c47],
      [G+1.13,1.25,iron],[G+1.47,1.19,brass],[G+4.91,.68,iron],[G+5.12,0,metal]],12);
    const circle=(a,k,v)=>{
      const ang=k*1.047;
      const r=3.687+.154*k+v;
      const x=Math.cos(a)*r,z=Math.sin(a)*r*.558;
      return [cx+x*Math.cos(ang)-z*Math.sin(ang),3.078+Math.sin(a)*r*.816,cz+x*Math.sin(ang)+z*Math.cos(ang)];
    };
    for(let k=0;k<3;k++)for(let j=0;j<24;j++){
      const a=j*tau/24,b=(j+1)*tau/24;
      quad(circle(a,k,0),circle(a,k,.179),circle(b,k,.179),circle(b,k,0),j%6===0?gold:0xa1794d);
    }
    lathe(cx,cz,[[2.1,.08],[2.42,.697,brass],[3.064,.893,mul(gold,.78)],[3.56,.712,mul(milk,.696)],[3.923,0,gold]],12);
    glow(cx,3.09,cz,gold,3.81);
    for(const s of [-1,1]){
      const x=cx+s*17.012;
      slab(x,G+.029,cz,19.46,.346,3.31,iron);
      roof(x,G+.39,cz,19.29,3.118,0x6c5546);
      for(const d of [-1,1]){
        const z=cz+1.512*d;
        for(let i=-4;i<=4;i++)slab(x+2.213*i,G+.387,z,.092,.817,.097,metal);
        slab(x,G+1.179,z,19.394,.066,.082,metal);
        panel(x,G+.263,z+.142*d,19.117,.066,mul(aqua,.4));
      }
    }
    // A pair of copper-ribbed winter gardens face three planting lawns.
    function dome(x,z,r,high){
      floor.light(x,z,r*1.36,'#080a16');
      lathe(x,z,[[G-.02,r*1.08],[G+.416,r*1.08,iron],[G+.675,r,brass],[G+.746,0,0x304039]],20);
      const center=G+2.18,edge=(a,t,d=0)=>[x+(r+d)*Math.cos(a)*Math.cos(t),
          center+(high+d)*Math.sin(t),z+(r+d)*Math.sin(a)*Math.cos(t)];
      for(let i=0;i<20;i++){
        const a=i*tau/20,b=(i+1)*tau/20;
        for(let j=0;j<4;j++){
          const t=tau*j/16,u=tau*(j+1)/16;
          const c=pick([0x26434b,0x213d4b,0x303845,0x254554]);
          quad(edge(a,t),edge(b,t),edge(b,u),edge(a,u),c,mul(c,.61+rand()*.95));
          quad(edge(a,t,.048),edge(a+.019,t,.048),edge(a+.019,u,.048),edge(a,u,.048),0x8d6f51);
          if(j===2)quad(edge(a,t,.068),edge(b,t,.068),edge(b,t+.016,.068),edge(a,t+.016,.068),0x867156);
          if(j===0&&i%4===1){
            const shine=i%8===1?mul(gold,.093):mul(aqua,.088);
            quad(edge(a+.035,.054,.062),edge(b-.023,.054,.062),
              edge(b-.023,.299,.062),edge(a+.035,.299,.062),shine,mul(shine,.39));
          }
        }
        const p=edge(a,0),q=edge(b,0);
        quad([p[0],G+.62,p[2]],[q[0],G+.62,q[2]],q,p,i%4?0x35414b:mul(milk,.157));
        quad(edge(a,0,.075),edge(b,0,.075),edge(b,.029,.075),edge(a,.029,.075),i%3?mul(aqua,.314):brass);
        const sill=(u,d)=>{const p=edge(u,0,.091);p[1]=G+d;return p};
        const inner=i%9===2||i%6===3?mul(gold,.197):i%3?0x2b4957:mul(aqua,.097);
        quad(sill(a+.024,.898),sill(b-.014,.898),sill(b-.014,1.98),sill(a+.024,1.98),inner,mul(inner,.486));
        if(i%6===3){
          const [u,,v]=sill(a,1.28);
          floor.light(u,v,5.543,'#795038');
          grove.lamp(u,G+1.21,v,'amber',.488,8.9);
        }
      }
      lathe(x,z,[[G+.035,r*1.084],[G+.137,r*1.084,0x796552],[G+.226,r*1.084,mul(aqua,.137)]],20);
      lathe(x,z,[[center+high-.139,r*.143],[center+high+.423,r*.131,iron],[center+high+.6,0,brass]],12);
    }
    for(const [x,z] of [[-176,-97],[-167,-265]]){
      floor.oval(x,z,20.16,16.321,'#312e3b');ring(x,z,19.745,15.948,.188,'#846744');
      dome(x,z,9.78,5.875);dome(x+10.21,z+6.578,5.184,3.138);
      dome(x-10.553,z-5.704,5.323,3.582);
      slab(x,G,z+9.236,8.65,2.091,2.757,slate);
      board(x,G+.321,z+10.63,5.25,1.313,7);
      for(let i=-2;i<=2;i+=2){
        lantern(x+i*2.6,G,z+11.59,mul(milk,.52),2.477,1.839);
        spill(x+i*2.6,z+11.91,5.94,'#574834');
      }
    }
    for(let i=0;i<33;i++){
      const z=-46-i*9.446,x=edgeX(left,z)-22.298;
      const a=x-2.08+1.92*Math.sin(i*.788);
      grove.lamp(a,G+.96,z,i%3?'amber':'blue',.762,8.823);
      spill(a,z,6.42,i%3?'#665039':'#29485c');
      slab(a,G,z,.278,.886,.279,iron);
      slab(a,G+.845,z,.297,.179,.287,mul(i%2?gold:aqua,.376));
    }
    // Staggered tree crowns hide the back of the river walk without a
    // billboard hedge. Heights follow the original low, rolling silhouette.
    for(let i=0;i<142;i++){
      const z=-35-i*2.264;
      const x=edgeX(left,z)-18.924-2.641*rand();
      const h=3.387+Math.sin(z*.354)*.88+.443*Math.cos(z*.931)+rand()*2.97;
      shrub(x,G,z,h,.633);shrub(x-13-4.161*rand(),G,z+1.401,h*1.129,.721);
    }
    for(let i=0;i<550;i++){
      const x=-198.97+rand()*105,z=-46.641-rand()*296;
      if(x>edgeX(left,z)-28.541||Math.hypot(x+158,z+184)<36.1||
        Math.hypot(x+176,z+97)<19.49||Math.hypot(x+167,z+265)<19.917)continue;
      const h=2.781+rand()*5.692;
      shrub(x,G,z,h,.86+rand()*.32);
      if(i%3===0)shrub(x+2.838,G,z+1.74,h*.66,1.22);
    }
    for(let j=0;j<8;j++){
      const a=(j+.5)*tau/8;
      porchLamp(cx+32.62*Math.cos(a),G,cz+32.62*Math.sin(a),2.367);
      const u=cx+32.531*Math.cos(a+.066),v=cz+32.531*Math.sin(a+.066);
      frame(u,v,Math.PI*.5+a+.066);
      slab(0,G+.363,0,2.693,.155,.673,0x725141);
      slab(0,G+.473,-.266,2.821,.497,.127,0x805744);
      for(const s of [-1,1])slab(.987*s,G,0,.133,.376,.335,metal);
      if(j===3||j===6)person(0,G,.011,.061,j,true);
      frame();
    }
    pavilion();
    parkWalks(kit,floor,rod,slab,person);
    rand=saved;
    flush('West gardens · rings and conservatories');
  }
  function warehouse(x,z,w,d,h,id,theta=0,detail=true){
    const base=-1.26,y=h+base,facade=pick([0x574243,0x3f3c47,0x46404a,0x363941,0x423540]);
    const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2;
    shade(x,z,w,d,theta);
    slab(x,base,z,w,h,d,facade);
    slab(x,y-.22,z,w+.74,.38,d+.56,0x383542);
    roof(x,y+.18,z,w-.195,d-.226,0x1d202a);
    // Sloped metal roofs with a daylight strip on the shallow face.
    const roofCount=Math.max(2,Math.round(w/5)),step=w/roofCount;
    for(let j=0;j<roofCount;j++){
      const u=a+j*step,v=u+step*.72,W=u+step-.14;
      const high=y+(.91+.09*(j%3)),bottom=y+.207;
      quad([u,bottom,l],[v,high,l],[v,high,r],[u,bottom,r],0x242938,0x373541);
      quad([v,high,l],[W,bottom,l],[W,bottom,r],[v,high,r],j%2?0x272836:0x333441);
      tri([u,bottom,l],[v,high,l],[W,bottom,l],iron);
      tri([u,bottom,r],[v,high,r],[W,bottom,r],iron);
      quad([v,high+.02,l+.41],[W,bottom+.058,l+.41],[W,bottom+.058,r-.41],[v,high+.02,r-.41],
        rand()>.68?0x594038:0x2c4c5a,0x191e2a);
      if(detail){
        for(let k=1;k<=3;k++){
          const q=l+d*.244*k;
          quad([u,bottom+.05,q],[v,high+.05,q],[v,high+.05,q+.089],[u,bottom+.05,q+.089],0x514e54);
        }
      }
    }
    if(id%2===0){
      slab(x+w*.264,y+.42,z+d*.16,w*.254,1.119,d*.455,iron);
      roof(x+w*.264,y+1.55,z+d*.16,w*.223,d*.411,slate);
      slab(x+w*.264,y+1.55,z+d*.166,1.93,.331,2.69,rust);
    }
    for(const s of [-1,1]){
      const v=z+s*(d*.5+.026);
      const n=Math.floor(w/2.37);
      panel(x,y-2.58,v,w-.23,1.73,0x131522);
      panel(x,y-.887,v+s*.028,w-.23,.143,0x66554e);
      for(let j=0;j<n;j++){
        const xx=a+(j+.5)*w/n;
        const col=rand()>.706?mul(rand()>.36?gold:aqua,.14+.33*rand()):0x282635;
        panel(xx,y-2.36,v+s*.048,w/n-.293,1.138,col,mul(col,.57));
      }
      const side=x+(w*.5+.076)*s;
      quad([side,y-2.37,l+.12],[side,y-2.37,r-.12],[side,y-.92,r-.12],[side,y-.92,l+.12],coal,navy);
      for(let i=0;i<4;i++){
        const zz=z+(i-1.5)*d*.24,c=rand()>.64?mul(milk,.089):0x39384a;
        quad([side+s*.046,y-2.14,zz-d*.091],[side+s*.046,y-2.14,zz+d*.091],
             [side+s*.046,y-1.18,zz+d*.091],[side+s*.046,y-1.18,zz-d*.091],c);
      }
      if(!detail&&s<0){
        const count=Math.max(2,Math.floor(w/5));
        for(let i=0;i<count;i++){
          const u=a+(i+.5)*w/count;
          panel(u,-1.208,v-.093,w/count-.61,3.346,0x191924,0x383342);
          panel(u,1.794,v-.148,w/count-1.178,.125,i%3===0?mul(gold,.16):metal);
        }
        continue;
      }
      const hh=Math.max(2,Math.min(h-3.39,3.672));
      const count=detail?Math.floor(w/5):2;
      for(let j=0;j<count;j++){
        const xx=x+(j-(count-1)*.5)*4.82;
        panel(xx,base,v+s*.064,3.89,hh,0x161724,0x292633);
        panel(xx,base+.127,v+s*.084,3.57,hh-.421,j%3===0?0x47424b:0x353848,slate);
        panel(xx,base+hh-.24,v+s*.093,3.41,.098,j%2===0?mul(gold,.39):0x815848);
        if(!detail)continue;
        for(let i=1;i<=3;i++)panel(xx,base+hh*.195*i,v+s*.102,3.37,.043,iron);
        slab(xx+1.913,base,v+s*.31,.193,.93,.215,brass);
        slab(xx+1.913,base+.738,v+s*.31,.214,.123,.227,metal);
        spill(xx,v+s*1.61,3.31,j%2?'#3a3742':'#69482e');
      }
      if(detail){
        slab(x,hh+base-.063,v+s*.621,w-.26,.186,1.409,iron);
        board(x,base+hh+.31,v+s*.152,5.58,1.227,id,s);
        for(const dx of [a+.33,b-.33])slab(dx,base,v,.21,h+.117,.375,metal);
      }
    }
  }
  function reservoir(x,z,r,h){
    const y=h-1.26;
    const c=pick([0x44465a,0x564745,0x465162,0x4e4c51]);
    floor.oval(...point(x,z),1.36*r,1.339*r,'#0f111c');
    lathe(x,z,[[-1.266,r*1.036],[-.7,r*1.036,slate],[-.515,r,c],
      [y*.69,r,c],[y*.69+.184,r+.044,metal],[y-.48,r,c],[y-.375,r+.051,metal],
      [y,r,iron],[y+.487,r*.735,0x514f55],[y+.523,0,iron]],13);
    lathe(x,z,[[y+.43,r*.268],[y+.691,r*.261,rust],[y+.774,0,0x69584f]],8);
    for(let i=0;i<2;i++)slab(x+r*.461+i*.42,-1.26,z-r*.86,.098,h+.59,.108,metal);
    for(let j=1;j<h/.48;j++)panel(x+r*.461+.221,-1.26+.49*j,z-r*.842,.56,.061,iron);
    if(r>3)slab(x+.42,y+.585,z,.232,.37,.241,mul(gold,.76));
  }
  function crane(u){
    const r=u-4.733,l=u+4.733;
    for(const x of [l,r]){
      for(const v of [5.27,32.7]){
        slab(x,-1.21,v,.926,1.139,1.836,coal);
        slab(x,-.21,v,.547,8.676,.553,0x835839);
        slab(x,7.22,v,.633,.346,.627,0xe99141);
      }
      slab(x,8.37,19.07,.653,1.03,34.61,0x996039);
      slab(x,9.413,19.07,.517,.137,34.56,metal);
      slab(x,10.922,19.07,.225,.183,34.56,brass);
      for(let j=0;j<18;j++){
        const a=1.85+1.909*j,b=a+1.909;
        const p=9.53+(j%2)*1.46,q=(j%2)?9.53:10.99;
        quad([x,p,a],[x,q,b],[x,q+.16,b],[x,p+.16,a],0xab7847);
        if(j%3===0)slab(x,8.22,a+.74,.32,.141,.983,mul(milk,.614));
      }
      for(const z of [2.16,35.91])slab(x,10.914,z,.29,.28,.29,red);
    }
    for(const z of [4.95,32.63]){
      slab(u,8.258,z,10.18,.571,.591,brass);
      brace(r,3.3,u,8.27,z,.213,0xaf7c4b);brace(u,8.27,l,3.3,z,.213,0xaf7c4b);
    }
    const trolley=u<85?11.3:23.53;
    slab(u,8.21,trolley,10.079,.86,2.758,slate);
    slab(u,8.94,trolley,6.624,1.272,2.713,0xb0713e);
    slab(u,10.185,trolley,7.102,.168,2.824,iron);
    for(const j of [-1,1])for(const s of [-1,1])slab(u+2.72*j,4.91,trolley+.865*s,.051,3.36,.052,0x756568);
    slab(u,4.597,trolley,6.076,.389,2.459,rust);
    slab(u,8.495,1.854,6.51,1.856,.261,navy);
    board(u,8.633,1.683,6.12,1.526,3,-1);
    spill(u,5,7.23,'#725433');
  }
  function freight(){
    for(const z of [5.27,32.7])for(const s of [-1,1])roof(88,-1.18,z+.393*s,46,.163,metal);
    for(let i=0;i<5;i++)for(let j=0;j<4;j++){
      const x=69.73+i*8.89,z=17.812+j*3.21;
      if(rand()<.13)continue;
      const n=rand()>.6?2:1;
      shade(x,z,6.65,2.58,bankAngle);
      for(let k=0;k<n;k++){
        const y=-1.205+k*2.512;
        const c=pick([0x743d36,0x22405b,0x625342,0x304c4d,0x744c3b]);
        slab(x,y,z,6.65,2.496,2.58,c);
        for(const s of [-1,1]){
          const zz=z+s*1.31;
          for(let t=-2;t<=2;t++)panel(x+1.141*t,y+.16,zz,.258,2.18,mul(c,.63));
          panel(x+2.84,y+1.521,zz,.518,.547,0x989195);
        }
        for(let t=-2;t<=2;t++)roof(x+1.21*t,y+2.511,z,.171,2.24,mul(c,.71));
      }
    }
    crane(74.11);crane(103.04);
  }
  function yards(stone){
    const {rect,lane,path,local}=floor;
    // Freight traffic follows the river until the final bend. Across the
    // yards the sidings peel away into a looser rectangular street plan.
    frame();
    for(let i=0;i<6;i++)lane([193+32*i,-35],[193+32*i,-397],5.4);
    for(let i=0;i<12;i++)lane([i<3?147:i<7?128:76,-37-i*31],[365,-37-i*31],6.14);
    for(let i=0;i<5;i++)for(let j=0;j<10;j++){
      const x=209+i*32,z=-52-j*31;
      if(j<2&&i>=3)continue;
      const w=15+rand()*9,d=12+rand()*9;
      // The four existing dockside warehouses remain. Other plots use
      // the foundry buildings in estuary-life. Preserve the original
      // height, material and six window draws for the freight yard.
      rand();
      if(i===0&&j%3===0)warehouse(x,z,w,d,7.61,11,0,false);
      else for(let k=0;k<7;k++)rand();
    }
    local(137,-38,bankAngle,()=>{
      rect(94,38,187,76,'#252532');
      lane([.18,11.657],[course+9,11.657],6.73);
      lane([.38,36.653],[course+9,36.653],5.72);
      lane([1.5,63.5],[course,63.5],6.11);
      for(const u of [2.18,33.25,62.16,115.25,151.72,186.27]){
        lane([u,6.16],[u,65.44],4.37);
        for(let i=-2;i<=2;i++)rect(u+.792*i,8.773,.398,.797,'#b5a38d');
      }
      for(let j=0;j<4;j++){
        const z=4.17+j*.641;
        path([[1,z],[186,z]],.152,j%2?'#867664':'#786052');
      }
      for(let j=0;j<144;j++)rect(.5+j*1.29,5.13,.182,2.621,'#453b3c');
      for(let j=0;j<51;j++)rect(1+j*3.616,14.85,.133,1.61,'#9b805e');
      for(let j=0;j<7;j++)rect(67.45+j*6.2,23.473,.135,17.109,'#927354');
      for(let j=0;j<6;j++)rect(18+31*j,59.837,18.23,.19,'#8b744a');
    });
    frame(137,-38,bankAngle);
    for(let j=0;j<22;j++){
      const u=3.25+j*8.37;
      if(j%2===0){
        slab(u,-1.261,7.36,.122,4.786,.134,iron);
        slab(u,3.47,7.938,.17,.133,1.308,metal);
        slab(u,3.392,8.207,.293,.105,.687,j%4===0?aqua:milk);
        glow(u,3.395,8.213,mul(aqua,.42),1.622);
        spill(u,9.67,6.832,j%4===0?'#265075':'#5e4533');
      }
      slab(u,-1.256,2.259,.451,.88,.443,rust);
      slab(u,-.428,2.259,.596,.155,.55,metal);
      if(j%3!==0)slab(u+.512,-1.233,2.259,.432,.438,.446,slate);
    }
    warehouse(17.37,24.823,22.76,15.31,7.21,5,bankAngle);
    for(let s of [-1,1])for(let d of [-1,1])reservoir(47.6+s*5.531,24.59+d*4.453,3.703,s===1?7.39:5.886);
    for(let i=0;i<3;i++){
      const u=47+i*.32;
      slab(u,-.114,24.38,.169,.177,16.53,metal);
      slab(47.36,1.242+i*.37,18.14,22.85,.274,.272,i===1?brass:iron);
    }
    for(let j=0;j<4;j++)slab(37.21+6.67*j,-1.236,18.13,.195,3.31,.222,metal);
    freight();marina();
    warehouse(133.32,24.133,27.15,15.821,9.11,4,bankAngle);
    warehouse(169.42,24.845,24.66,14.076,6.772,10,bankAngle);
    for(let i=0;i<6;i++)warehouse(17.08+i*30.16,50.239,22.651,16.812,6.224+rand()*4.49,[11,3,7,10,8,6][i],bankAngle,false);
    for(let i=0;i<2;i++){
      const x=128.89+i*8.81;
      lathe(x,27.327,[[7.381,1.54],[8.22,1.54,iron],[8.663,.972,metal],
        [11.77,.82,0x6b5150],[12.521,.82,0x947f76],[13.241,.793,0x624040],
        [13.485,.86,iron],[13.499,0,coal]],10);
      slab(x,13.425,27.327,.225,.185,.271,red);
      glow(x,13.602,27.327,red,1.35);
    }
    for(let j=0;j<7;j++){
      const x=18.34+21.64*j;
      shade(x,36.39,5.4,1.91,bankAngle);
      const c=pick([navy,rust,iron]);
      slab(x,-1.21,36.39,4.975,1.653,1.716,c);
      slab(x+.207,.447,36.39,3.886,.082,1.438,metal);
      for(const s of [-1,1]){
        const xx=x+2.497*s;
        quad([xx,-.82,35.801],[xx,-.82,36.933],[xx,-.61,36.933],[xx,-.61,35.801],s<0?red:milk);
      }
    }
    flush('Lunar works · container yards and freight pier');
    flotilla();
    frame();
    lane([188,-229],[188,-395],8.9);
    lane([88,-237],[339,-237],7.64);
    lane([145,-286],[183,-286]);
    lane([63,-329],[352,-329]);
    lane([15,-281],[82,-257],5.36);
    lane([92,-245],[178,-247],5.47);
    rect(-14.61,-338,23.48,13.81,'#392e35');
    const towerWalk=[[-28.922,-371.292],[-28.922,-361.44],[-15.28,-346.825],[-15.28,-338]];
    path(towerWalk,4.51,'#564544');
    path(towerWalk,4.08,'#36313b');
    for(let j=0;j<4;j++){
      const x=-26.89+j*3.084,z=-362.21+j*4.112;
      slab(x,-1.286,z,.207,1.661,.21,iron);
      slab(x,.372,z,.278,.216,.258,mul(milk,.647));
      glow(x,.477,z,mul(milk,.349),1.628);spill(x,z,4.452);
    }
    lane([-9.16,-338],[13,-344],5.13);
    lane([13,-344],[351,-344],7.82);
    lane([-16,-392],[354,-392]);
    for(const x of [27,87,148,221,275,332])lane([x,-333],[x,-401],6.182);
    for(const x of [167,182])for(let j=0;j<2;j++)warehouse(x,-258-j*30,12.474,21.127,7.77+rand()*2,6,0,false);
    for(let i=0;i<6;i++)warehouse(43.43+i*27.83,-369,20.293,26.22,5.322+rand()*4.25,5,0,false);
    warehouse(2.186,-371,27.95,22.413,7.24,4,0,false);
    oldQuay(kit,stone,floor,slab,person,rod);
    // A broad arrival square faces the gabled customs houses.
    local(113,-268,.116,()=>{
      rect(0,11.37,68.21,16.72,'#373037');
      for(let j=0;j<8;j++)rect(0,4.04+j*2.132,67.489,.104,'#5a504c');
      for(let i=-13;i<=13;i++)rect(i*2.41,11.312,.104,16.613,'#4d4145');
      for(const s of [-1,1])rect(19.75*s,11.41,20.778,8.648,'#182123');
    });
    frame(113,-268,.116);
    shade(0,-12,61.5,24,.116);
    for(let j=-5;j<=5;j++){
      const x=5.688*j;
      if(Math.abs(j)>1){
        slab(x,-1.26,11.481,4.64,.428,4.86,metal);
        roof(x,-.813,11.481,4.164,4.403,0x162022);
        // The younger plane trees nearest the fountain have space for a
        // broad crown. Two of the original plum trees still flower in spring.
        const step=Math.abs(j)-2,plum=j===-3||j===4;
        const crown=shrub(x,-.822,11.481,[3.36,4.13,4.57,4.86][step]+.616*rand(),.871);
        crown.species=plum?3:step===3?4:0;
        crown.tint=plum?[.051,.039,.036]:[[.011,.042,.021],[.026,.046,.014],[.018,.049,.032],[.023,.034,.021]][step];
        crown.garden=true;
      }
      if(j){
        const L=mul(milk,.527);
        lantern(x,-1.246,6.46,L,2.971,2.21);spill(x,5.67,6.291,'#826044');
      }else spill(x,3.14,5.98,'#aa7948');
    }
    for(let j=0;j<2;j++){
      const z=9.2+j*6.15;
      for(const s of [-1,1]){
        slab(4.237*s,-1.26,z,5.486,.317,2.215,0x45414a);
        slab(4.218*s,-.934,z,5.164,.194,1.851,0x233538)
      }
    }
    for(const s of [-1,1]){
      // The six street tables now share their measurements with the seated cast.
      porchLamp(29.863*s,-1.263,6.281,3.727);
      porchLamp(29.863*s,-1.263,17.53,3.627);
      // The arrival square is occupied by the moving street cast.
      for(const f of [-1,1])slab(s*23.46+f*1.24,-1.245,14.932,.176,2.017,.164,iron);
      slab(s*23.46,.538,14.932,3.153,.736,.296,slate);
      board(s*23.46,.596,15.124,2.796,.583,9);
    }
    frame();
    for(let j=0;j<19;j++){
      const z=-266.1-j*6.38,x=edgeX(right,z)+24;
      if(z< -312||z> -275)continue;
      shrub(x,-1.269,z,2.93+rand()*1.49,1.15);
    }
    flush('Market square · pilot exchange');
  }
  function finish(){riverPaving(floor);grove.finish(floor);floor.finish();labels.finish()}
  return {land,park,yards,gallery,arrival,person,finish,update};
}

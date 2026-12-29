import * as T from 'three';
import {site} from './neighbour-cat-pose.js';
import {loft} from './river-life-loft.js';
import {ink} from './lettering.js';
import {upholstery} from './neighbour-cat-upholstery.js';

const {cos,sin,PI,pow,abs,exp}=Math,tau=2*PI;
const count=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1),i));
const tint=(c,k=0)=>[...new T.Color(c).toArray(),k];
const fabric=tint(0xb42842,1),fold=tint(0x70162d,1),edge=tint(0xf3b956,1);
const wood=tint(0x743530,2),oak=tint(0x371c24,2),shell=tint(0x335259,2);
const brass=tint(0xc48440,3),gold=tint(0xf4b762,3),patina=tint(0x664839,3);
const black=tint(0x171622),navy=tint(0x254253,1),hide=tint(0x4e2d2b,2);
const blue=[.12,1.412,4.83,5],warm=[3.39,1.754,.567,5];
const rounded=(x,n=.236)=>Math.sign(x)*pow(abs(x),n);
function velvet(g,x,y,z,w,h,d,c,e){
  const q= (a,b)=>[x+w*rounded(cos(a))*rounded(cos(b),.32),y+h*rounded(sin(b),.32),z-d*rounded(sin(a))*rounded(cos(b),.32)];
  g.sheet(32,12,(u,v)=>q(u*tau,(v-.5)*PI),c,false,true);
  for(const a of [-.47,.47])g.pipe(count(49,k=>q(k*tau,a)),.0038,e,5);
}
function chair(g,label){
  const x=-.548,{box,pipe,bulb}=g;
  box(x,.288,-.014,.808,.113,.659,oak);
  box(x,.338,-.009,.797,.017,.704,brass);
  velvet(g,x,.425,.02,.384,.084,.377,fabric,fold);
  for(const s of [-1,1]){
    const b=x+.427*s;
    box(b,.035,.011,.158,.035,.724,black);
    box(b,.057,.011,.137,.009,.71,brass);
    for(const j of [-1,1]){
      pipe([[b,.061,.282*j],[b,.092,.26*j],[b,.213,.107*j],[b,.281,0]], 
        [[.046,.051],[.05,.047],[.043,.039],[.063,.052]],patina,8);
      bulb([b,.062,.329*j],[.019,.012,.019],gold);
    }
    pipe([[b,.234,0],[b,.358,.01],[b,.543,.015],[b,.622,.014]],
      [[.045,.118],[.049,.304],[.05,.333],[.049,.334]],wood,12,true);
    pipe([[b,.329,.269],[b,.429,.317],[b,.608,.359]],.026,brass,10,true);
    for(const side of [-1,1]){
      const a=b+side*.051;
      for(const [k,c] of [[0,brass],[1,gold]]){
        pipe([[a,.53,.273],[a,.385+.026*k,.142],[a,.343+.029*k,0],[a,.401+.026*k,-.161],[a,.542,-.257]],k?.005:.009,c,5);
      }
      pipe([[a,.469,0],[a+side*.011,.469,0]],.057,brass,16,true);
      pipe([[a,.469,0],[a+side*.018,.469,0]],.043,black,16,true);
      bulb([a+side*.02,.469,0],[.009,.019,.019],gold);
    }
    velvet(g,b,.611,.018,.073,.039,.379,wood,brass);
    velvet(g,b,.663,.016,.065,.04,.372,fold,fabric);
    for(const [r,z,c] of [[.038,.394,brass],[.025,.398,oak],[.009,.407,gold]]){
      pipe([[b,.611,.375],[b,.611,z]],r,c,18,true);
    }
  }
  // Rounded, sprung velvet shell with piping and a double row of hand-tufted buttons.
  const studs=[];
  for(const [y,n] of [[.683,4],[.838,5],[.994,4]])for(let i=0;i<n;i++)studs.push([(i-(n-1)*.5)*.147,y]);
  function back(px,y,b){
    let depth=-.268-.172*(y-.43)+.096*pow(px/.4,2)-.021*pow((y-.737)/.37,4)+b;
    if(b===0&&!g.low){
      for(const [a,c] of studs){
        const u=px-a,v=y-c;
        depth-=.026*exp(-670*(u*u+v*v))+.008*exp(-227*(u*u+v*v)-7332*pow(abs(v)-1.98*abs(u),2));
      }
    }
    return [x+px,y,depth];
  }
  function xy(u,v,b){
    const px=(u-.5)*(.843-.089*pow(2*v-1,8));
    return back(px,.335+v*(.858-.091*pow(px/.427,4)),b);
  }
  g.sheet(60,48,(u,v)=>xy(u,v,0),fabric);
  g.sheet(28,12,(u,v)=>xy(u,v,-.102),oak,true);
  for(const side of [0,1,2,3]){
    const along=(u,z)=>side<2?xy(u,side,z):xy(side-2,u,z);
    g.sheet(32,1,(u,v)=>along(u,-v*.1019),wood);
    for(const [r,z,c] of [[.022,-.023,wood],[.008,-.008,gold],[.012,-.082,brass]]){
      pipe(count(33,q=>along(q,z)),r,c,7);
    }
  }
  for(const [x0,y0] of studs){
    const [a,b,d]=back(x0,y0,0);
    bulb([a,b,d+.003],[.02,.02,.014],fold,12);
    bulb([a,b,d+.012],[.012,.012,.009],brass,10);
  }
  box(x,1.116,-.382,.183,.077,.033,brass);
  label(x,1.116,-.364,.175,.068,0);
  box(x,.298,.325,.184,.065,.019,brass);
  label(x,.298,.336,.177,.056,1);
}
function luggage(g,label){
  const {box,pipe,bulb}=g;
  const x=.608,z=-.051;
  for(const [base,h,c] of [[.018,.414,wood],[.438,.361,shell]]){
    box(x,base+h*.5,z,.932,h,.782,c);
    for(const [dy,bar,d] of [[.02,patina,.04],[h-.021,brass,.042],[h-.109,oak,.026],[h-.119,gold,.006]]){
      box(x,base+dy,z,.951,d,.804,bar);
    }
    for(const s of [-1,1]){
      for(const j of [-1,1]){
        const a=x+.458*s,b=z+.381*j;
        box(a,base+h*.5,b,.027,h,.029,patina);
        for(const side of [0,1]){
          const l=base+side*(h-.072);
          box(a-.023*s,l+.036,b,.076,.069,.048,brass);
          box(a,l+.036,b-.024*j,.049,.07,.074,brass);
          for(const k of [0,1])bulb([a-.04*s,l+.017+.038*k,b+.025*j],[.006,.006,.005],gold,7,4);
        }
      }
      const a=x+.286*s;
      box(a,base+h*.5,z,.071,h+.001,.813,hide);
      for(const j of [-1,1])box(a+.029*j,base+h*.5,z,.003,h,.815,brass);
      box(a,base+h-.127,z+.413,.085,.113,.014,patina);
      box(a,base+h-.119,z+.422,.047,.112,.009,brass);
      box(a,base+h-.159,z+.43,.043,.035,.014,gold);
      box(a,base+h-.155,z+.438,.009,.023,.004,black);
      for(const j of [-1,1])bulb([a+.031*j,base+h-.108,z+.423],[.005,.008,.005],gold);
      const b=x+.096*s;
      box(b,base+h-.106,z+.409,.044,.053,.023,brass);
      bulb([b,base+h-.106,z+.424],[.014,.014,.011],gold);
    }
    pipe([[x-.097,base+h-.106,.362],[x-.094,base+h-.11,.421],[x-.067,base+h-.129,.441],
      [x+.067,base+h-.129,.441],[x+.094,base+h-.11,.421],[x+.097,base+h-.106,.362]],.012,oak,8);
    pipe([[x-.066,base+h-.129,.441],[x+.066,base+h-.129,.441]],.016,hide,8,true);
    box(x,base+.084,z+.408,.287,.121,.012,brass);
    label(x,base+.084,z+.415,.277,.113,base>.4?2:3);
  }
  velvet(g,x,.835,z,.489,.036,.407,navy,edge);
}
function projector(g){
  // Keep the hot gate and the underside of the head well above a jumping cat.
  const above=([x,y,z])=>[x,y+(y>1.35?.196:0),z];
  const pipe=(path,...r)=>g.pipe(path.map(above),...r);
  const bulb=(p,...r)=>g.bulb(above(p),...r);
  const box=(x,y,z,...r)=>g.box(...above([x,y,z]),...r);
  // A projectionist's task light and the old reels above it.
  pipe([[1.127,.022,-.312],[1.127,1.563,-.312],[1.088,1.614,-.312],[.812,1.614,-.312]],.026,patina,12,true);
  for(const [y,r] of [[.024,.062],[.773,.04],[1.166,.031],[1.222,.031],[1.52,.041]]){
    pipe([[1.127,y,-.312],[1.127,y+.035,-.312]],[r,r*.94],brass,12,true);
  }
  for(const [x,y,r] of [[.597,1.961,.197],[.955,1.888,.157]]){
    pipe([[x,y,-.29],[.787,1.707,-.29]],.025,brass);
    const axis=(z,d,w,c)=>pipe([[x,y,z],[x,y,z+d]],r*w,c,32,true);
    axis(-.308,.018,1,brass);axis(-.29,.083,.948,black);axis(-.207,.019,1,gold);
    axis(-.188,.006,.971,patina);axis(-.182,.009,.904,brass);
    axis(-.173,.018,.229,oak);axis(-.155,.024,.142,gold);
    for(let j=0;j<6;j++){
      const a=j*tau/6+.338,u=x+r*.582*cos(a),v=y+r*.582*sin(a);
      pipe([[u,v,-.177],[u,v,-.171]],r*.23,patina,16,true);
      pipe([[u,v,-.171],[u,v,-.169]],r*.195,black,16,true);
    }
  }
  box(.779,1.618,-.274,.493,.253,.276,shell);
  for(const j of [-1,1]){
    box(.779,1.618+.123*j,-.274,.514,.014,.303,brass);
    box(.779+.239*j,1.618,-.274,.011,.242,.301,brass);
  }
  for(let j=0;j<7;j++)box(.577+.015*j,1.659,-.133,.006,.124,.013,black);
  for(let j=0;j<3;j++){
    pipe([[.611+.046*j,1.541,-.144],[.611+.046*j,1.541,-.113]],.014,j===0?blue:brass,10,true);
  }
  const barrel=(h,r,c)=>pipe([[.861-.375*h,1.61+h*.48,-.14+h],[.841-.375*h,1.61+h*.48+.025,-.087+h]],r,c,26,true);
  for(const [h,r,c] of [[0,.12,brass],[.011,.11,black],[.035,.108,patina],[.068,.114,gold],
    [.079,.103,black],[.108,.114,brass],[.109,.105,black],[.111,.087,blue]]){
    barrel(h,r,c);
  }
  bulb([.802,1.687,.023],[.076,.076,.018],[.531,2.652,5.11,5],20,8);
  for(const x of [.621,.891]){
    pipe([[x,1.481,-.245],[x,1.493,-.245]],.061,blue,12,true);
  }
}
function lamps(g){
  const {pipe,bulb}=g;
  projector(g);
  // Narrow lamp warms the red mohair. White ceramic below a pleated shade.
  const a=-1.097,z=.25;
  pipe([[a,.018,z],[a,.05,z],[a,.071,z],[a,.118,z],[a,.164,z],[a,1.54,z]],
    [.108,.108,.078,.044,.016,.016],patina,12,true);
  for(const [u,r] of [[.058,.099],[.954,.026],[.994,.026],[1.322,.031],[1.619,.101],[1.674,.066]]){
    pipe([[a,u,z],[a,u+.014,z]],r,brass,16,true);
  }
  bulb([a,1.412,z],[.058,.074,.058],warm,14);
  g.sheet(48,1,(u,v,i)=>[a+(.159-.074*v+.012*(i%2))*cos(u*tau),1.401+.243*v,z+(.159-.074*v+.012*(i%2))*sin(u*tau)],
    (u,v,i)=>[1.99-.51*v-.24*(i%2),.797-.2*v,.248-.08*v,5],false,true);
  for(const [v,r] of [[1.399,.167],[1.645,.09]]){
    pipe(count(49,u=>[a+r*cos(u*tau),v,z+r*sin(u*tau)]),.007,brass);
  }
  bulb([a,1.689,z],[.028,.031,.028],gold);
}
function rug(g){
  const {box,pipe,bulb}=g;
  box(.001,.009,.313,2.408,.018,1.689,tint(0x26424a,4));
  for(let j=0;j<77;j++){
    const a=-1.17+j*.03077;
    box(a,.008,1.163,.019,.009,.069+sin(j*21.765)*.014,j%5?edge:fold);
  }
  // A ball partially unspooled beside the lamp.
  const thread=tint(0xb95928,1);
  bulb([-.952,.088,.705],[.071,.07,.07],thread,20);
  for(let j=0;j<9;j++){
    const a=.35*j;
    pipe(count(22,t=>[-.952+.069*sin(t*tau)*sin(a),.088+.069*cos(t*tau),.705+.069*sin(t*tau)*cos(a)]),
      .003,j%3?tint(0xdf8742,1):thread,5);
  }
  pipe(count(33,t=>[-.947-.164*t+.067*sin(t*9.819),.022+.052*pow(1-t,7),.704+.321*t-.039*sin(10.751*t)]),.0037,edge,5);
}
function atlas(){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=1024;
  const g=canvas.getContext('2d');
  for(let j=0;j<4;j++){
    g.save();g.translate(0,256*j);
    const a=j===2?'#efcd9c':j===3?'#6c2328':'#202332',b=j===2?'#331725':'#ffd188';
    g.fillStyle=a;g.fillRect(0,0,512,256);
    g.strokeStyle=b;g.lineWidth=5;g.strokeRect(12,12,488,232);
    g.lineWidth=2;g.strokeRect(21,21,470,214);
    const head=['07','LAST ROW','FLICKER','LUX'][j];
    ink(g,'narrow',head,256,j<2?127:108,j<2?136:87,b,j===0?172:373,8);
    if(j>1)ink(g,'mono',j===2?'PRIVATE  SCREENING':'PORT  CINEMA    35 MM',256,191,23,b,333,3);
    if(!j)for(const x of [112,400]){
      g.beginPath();
      for(let i=0;i<8;i++){
        const a=i*PI/4,r=i%2?13:44;
        g.lineTo(x+sin(a)*r,128+cos(a)*r);
      }
      g.fillStyle=b;g.fill();
    }
    g.restore();
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}

function distant(g){
  return {
    low:true,
    geometry:g.geometry,
    pipe(points,r,c,n=7,sealed=false){
      if(typeof r==='number'&&r<.007&&c!==edge)return;
      if(typeof r==='number'&&points.length>18)
        points=count(13,u=>points[Math.round(u*(points.length-1))]);
      g.pipe(points,r,c,n>19?12:n>14?8:5,sealed);
    },
    bulb(p,r,c){
      if(Math.max(...r)>.011)g.bulb(p,r,c,6,4);
    },
    box(x,y,z,w,h,d,c,yaw){
      if(Math.max(w,h,d)>.071&&Math.min(w,h,d)>.004)g.box(x,y,z,w,h,d,c,yaw);
    },
    sheet(w,h,...args){g.sheet(Math.min(w,16),Math.min(h,8),...args)}
  };
}
function furniture(g){
  function label(x,y,z,w,h,id){
    g.sheet(1,1,(u,v)=>[x+w*(u-.5),y+h*(v-.5),z],(u,v)=>[.003+.994*u,1-(id+.003+.994*(1-v))/4,0,-2]);
  }
  chair(g,label);luggage(g,label);lamps(g);rug(g);
  return g.geometry();
}
export function neighbourSeat(scene,block){
  block(site.x-1.184,site.x+1.184,site.z-.523,site.z+1.119);
  const mat=upholstery(atlas()),u=mat.uniforms;
  const fine=furniture(loft()),coarse=furniture(distant(loft()));
  const root=new T.Mesh(fine,mat);
  root.name='Downtown · A chair for two';
  root.position.set(site.x,site.y,site.z);scene.add(root);
  return (t,camera,q,state)=>{
    const d=Math.hypot(site.x-camera.position.x,site.y-camera.position.y,site.z-camera.position.z);
    const range=d*(camera.userData.lodScale||1);
    root.visible=range<72;
    if(!root.visible)return;
    root.geometry=range<10.2?fine:coarse;
    u.body.value.set(q.x,q.y,q.z);
    u.axis.value.set(cos(q.yaw),sin(q.yaw));
    if(state)for(let i=0;i<4;i++)u.feet.value[i].copy(state.paws[i]).multiplyScalar(.001);
    u.time.value=t;
    const reel=scene.userData.lastRow;
    u.spin.value=reel&&reel.light.value>0?Math.max(0,reel.frame(t).age)*2.64:0;
  };
}


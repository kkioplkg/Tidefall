import * as T from 'three';
import {loft} from './river-life-loft.js';
import {materials,impressions} from './sol-club-material.js';
import {sidewalk} from './sol-club-print.js';

const {sin,cos,PI,max,min}=Math,tau=2*PI;
const stage=[-180.35,4.60,-413.61];
const sun=[-.91,1.037,-.056];
const sides=[-1,1],series=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1),i));
const tint=(hex,k=0)=>[...new T.Color(hex).toArray(),k];
const black=tint(0x101621),steel=tint(0x394052,1),ink=tint(0x192536),
  copper=tint(0xc9774b,1),gold=tint(0xedb861,1),brass=tint(0xcc924b,1),bronze=tint(0x885438,1),
  walnut=tint(0x7a3d2a,2),maple=tint(0xbd7841,2),leather=tint(0x543134,2),
  teal=tint(0x15837c,5),navy=tint(0x173955,5),red=tint(0xb33e31,5),cream=tint(0xffdfa3,5),
  floor=tint(0x142231,3),linen=tint(0x286164,3),canvas=tint(0xf0c07e,3),
  sky=[.083,1.17,1.91,4],amber=[2.673,1.146,.327,4],lamp=[1.813,.741,.168,4],
  eye=tint(0x1d4963,6),ruby=[1.466,.133,.059,8];

function telescope({box,pipe,bulb,rod,fine,sheet,print}){
  // A short equatorial refractor, assembled on the bench for the neighbours.
  const x=.874,z=-.034;
  const feet=[[x-.319,.488,z-.133],[x+.30,.488,z-.159],[x-.023,.488,z+.189]];
  const center=[x,1.048,z];
  for(const [i,b] of feet.entries()){
    const a=[x+(b[0]-x)*.132,1.061,z+(b[2]-z)*.188];
    const joint=t=>a.map((u,j)=>u*(1-t)+b[j]*t);
    const top=joint(.076),tip=joint(.903);
    const offset=(p,s)=>[p[0]+s*(i<2?.021:.029),p[1],p[2]+s*(i===1?.021:-.007)];
    rod(b,[b[0],.513,b[2]],.053,black,12,true);
    rod(joint(.924),b,.029,brass,10,true);
    for(const s of sides){
      rod(offset(top,s),offset(joint(.731),s),.0181,maple,8,true);
      rod(offset(joint(.13),s),offset(joint(.165),s),.02,gold,8);
    }
    rod(joint(.335),tip,.018,walnut,10,true);
    rod(tip,joint(.982),.023,steel,8,true);
    for(const j of [.039,.57,.661]){
      rod(joint(j),joint(j+.069),.049,j===.57?bronze:brass,8,true);
      if(fine)bulb(joint(j+.04),[.054,.011,.053],gold,8,4);
    }
    rod(joint(.731),[x,.694,z],.008,brass);
    rod(center,a,.042,teal,10,true);
  }
  for(const [y,r,h,c] of [[.67,.066,.024,walnut],[.694,.082,.014,brass],[.708,.068,.015,teal],
    [1.02,.111,.04,steel],[1.056,.115,.017,gold],[1.073,.101,.036,navy],[1.109,.099,.009,sky],
    [1.118,.097,.023,bronze],[1.143,.069,.141,steel]]){
    rod([x,y,z],[x,y+h,z],r,c,18,true);
  }
  // Latitude scale and the two slow-motion shafts.
  const spindle=(d,r,h,c)=>rod([x,1.215,z-d],[x,1.215,z-d-h],r,c,20,true);
  spindle(-.112,.107,.183,brass);spindle(.07,.118,.023,bronze);
  spindle(.09,.101,.017,gold);spindle(.104,.086,.007,ink);
  spindle(.109,.058,.018,teal);spindle(.121,.031,.016,brass);spindle(.132,.015,.017,steel);
  if(fine)for(let j=0;j<35;j++){
    const a=j*tau/35,r=j%5?.079:.065;
    rod([x+r*cos(a),1.215+r*sin(a),z-.112],[x+.085*cos(a),1.215+.085*sin(a),z-.112],.0016,cream,4);
  }
  for(const s of sides){
    const a=[x+s*.048,1.269,z+.03],b=[x+s*.143,1.343+s*.075,z-.021];
    rod(a,b,.029,brass,9,true);
    bulb(b,[.053,.053,.053],teal,10);
  }
  // Axis, line towards the observer, and transverse axis define one frame
  // for the lens, focusing wheel, engraved collars, and finder scope.
  const axis=new T.Vector3(.769,.566,-.297).normalize();
  const front=new T.Vector3(axis.z,0,-axis.x).normalize();
  const up=axis.clone().cross(front);
  const pivot=new T.Vector3(x,1.441,z);
  const P=(w=0,u=0,v=0)=>pivot.clone().addScaledVector(axis,w).addScaledVector(front,u).addScaledVector(up,v).toArray();
  const barrel=(a,b,r,c,u=0,v=0,n=32)=>rod(P(a,u,v),P(b,u,v),r,c,n,true);
  rod(P(0,0,-.069),[x,1.217,z],.058,navy,16,true);
  barrel(-.283,.428,.0931,teal);
  for(const [u,w,r,c] of [[-.332,.057,.1,bronze],[-.345,.021,.093,gold],[-.259,.026,.098,brass],
    [-.208,.007,.096,cream],[-.109,.041,.104,brass],[-.094,.009,.107,steel],[.112,.041,.104,brass],
    [.126,.01,.107,steel],[.248,.017,.096,gold],[.278,.008,.096,gold],[.361,.018,.097,amber],
    [.381,.069,.104,brass],[.41,.014,.106,steel],[.446,.144,.127,navy],[.455,.015,.132,gold],
    [.574,.038,.135,brass],[.603,.022,.128,steel],[.623,.011,.115,gold],[.631,.005,.109,black]]){
    barrel(u,u+w,r,c);
  }
  // Convex, coated objective with a dark cell, just proud of the lens stop.
  const objective=(t,a)=>{
    const r=.099*t;
    return P(.638+.016*(1-t*t),r*cos(a),r*sin(a));
  };
  const rings=fine?8:4,sectors=fine?38:14;
  sheet(sectors,rings,(u,v)=>objective(.001+.999*v,u*tau),
    (u,v)=>[v*cos(u*tau),v*sin(u*tau),0,7],false,true);
  pipe(series(sectors+1,u=>objective(1,u*tau)),.0027,sky,5);
  barrel(-.437,-.335,.062,steel);
  barrel(-.472,-.399,.045,gold);
  barrel(-.509,-.471,.034,navy);
  barrel(-.548,-.499,.043,black);
  barrel(-.55,-.545,.03,eye);
  for(const j of [-.162,.019]){
    rod(P(j,-.006,.083),P(j,-.006,.167),.012,gold,8);
    barrel(j-.013,j+.013,.039,brass,-.006,.17,13);
  }
  barrel(-.237,.107,.028,walnut,-.006,.17,14);
  barrel(.081,.126,.034,bronze,-.006,.17,14);
  barrel(.122,.13,.03,eye,-.006,.17,14);
  barrel(-.26,-.218,.026,brass,-.006,.17,14);
  rod(P(-.36,.016),P(-.36,.127),.019,steel,8,true);
  rod(P(-.36,.084),P(-.36,.117),.042,gold,16,true);
  rod(P(-.36,.116),P(-.36,.121),.028,navy,12,true);
  if(!fine)return;
  const badge=(u,v)=>{
    const a=(v-.5)*.664+.069;
    return P(.084-u*.137,.096*cos(a),.096*sin(a));
  };
  sheet(1,8,badge,(u,v)=>print(743+274*u,460+117*(1-v),.14));
  for(const s of [0,1]){
    pipe(series(12,k=>badge(s,k)),.002,brass,5);
    rod(badge(0,s),badge(1,s),.0021,brass,5);
  }
  for(let i=0;i<6;i++){
    const a=i*tau/6;
    const q=P(-.36+.017*cos(a),.122,.017*sin(a));
    bulb(q,[.003,.003,.003],gold,7,4);
  }
  rod(P(-.373,.123,-.007),P(-.347,.123,.007),.0031,gold,5);
  for(const [k,r] of [[-.32,.101],[-.086,.108],[.136,.108],[.52,.127],[.577,.135]]){
    for(let j=0;j<24;j++){
      const a=j*tau/24,b=k+(j%3===0?.021:.01);
      rod(P(k,r*cos(a),r*sin(a)),P(b,r*cos(a),r*sin(a)),.0027,k===.52?gold:bronze,4);
    }
  }
  for(let i=0;i<3;i++){
    const y=.611+i*.022;
    box(x,y,z,.093,.012,.052,i===1?teal:brass);
  }
  rod([x,.563,z],[x,.674,z],.026,black,11,true);
  pipe([P(-.34,-.036,-.025),P(-.32,-.052,-.119),[x-.196,1.039,z+.071],
    [x-.251,.733,z+.11],[x-.214,.56,z+.111],[x-.139,.511,z-.022],[x-.052,.573,z]],.006,black,7);
}
function planetary({box,pipe,bulb,rod,spindle,plate,fine}){
  // A little demonstration clockwork lives in the lid of the library case.
  const [x,y,z]=sun;
  box(x,.568,-.018,.778,.162,.494,leather);
  box(x,.655,-.018,.787,.028,.506,brass);
  box(x,.676,-.018,.777,.022,.494,walnut);
  box(x,.689,-.018,.749,.013,.47,floor);
  box(x,.901,.248,.786,.463,.046,walnut);
  for(const j of sides){
    const u=x+j*.382;
    box(u,.57,-.018,.021,.146,.5,bronze);
    for(const d of sides)box(u,.59,-.018+d*.242,.035,.163,.03,brass);
    box(x+j*.257,.608,-.272,.063,.099,.022,brass);
    box(x+j*.257,.621,-.285,.033,.065,.009,steel);
    box(x+j*.257,.593,-.289,.031,.024,.012,gold);
    box(u,.899,.221,.022,.466,.016,brass);
    box(x,.899+j*.224,.221,.779,.02,.017,brass);
    pipe([[u,.91,.216],[u,.83,.088],[u,.703,.047]],.0061,brass);
    bulb([u,.83,.088],[.014,.014,.014],gold);
    if(fine){
      for(const h of [.735,.914,1.08])bulb([u,h,.21],[.006,.006,.004],gold,7,4);
    }
  }
  box(x,.689,.218,.756,.011,.015,amber);
  box(x,1.129,.218,.759,.009,.018,lamp);
  plate(x,.898,.221,.741,.411,0,0,1024,440,.239);
  box(x,.571,-.269,.179,.118,.016,brass);
  plate(x,.571,-.282,.164,.103,742,586,277,119,.21);
  const axis=(y,r,h,c)=>rod([x,y,z],[x,y+h,z],r,c,27,true);
  axis(.694,.189,.028,bronze);axis(.721,.181,.013,teal);axis(.734,.163,.014,gold);
  axis(.748,.132,.011,navy);axis(.758,.066,.026,brass);axis(.781,.053,.017,amber);
  axis(.797,.033,.024,steel);axis(.821,.018,.216,gold);
  if(fine)for(let j=0;j<35;j++){
    const a=j*tau/35,r=j%5?.12:.099;
    rod([x+r*cos(a),.76,z+r*sin(a)],[x+.13*cos(a),.76,z+.13*sin(a)],.0019,gold,4);
  }
  bulb(sun,[.065,.065,.065],amber,20,14);
  spindle(1,()=>{
    for(const r of [.157,.253,.282])pipe(series(45,k=>[x+r*cos(k*tau),y,z+r*sin(k*tau)]),r>.27?.006:.003,r===.253?sky:brass,6);
    if(fine)for(let i=0;i<48;i++){
      const a=i*tau/48,r=i%4?.275:.265;
      rod([x+r*cos(a),y,z+r*sin(a)],[x+.282*cos(a),y,z+.282*sin(a)],.0019,cream,5);
    }
  });
  for(const [i,d,r,c] of [[2,.157,.025,red],[3,.253,.04,teal]]){
    spindle(i,()=>{
      const h=-.017*i;
      rod([x,y+h,z],[x+d,y+h,z],.0045,brass,6);
      rod([x+d,y+h,z],[x+d,y,z],.006,brass,6);
      bulb([x+d,y,z],[r,r*.96,r],c,14,10);
      if(i===3){
        pipe(series(23,k=>[x+d+.067*cos(tau*k),y+.033*sin(tau*k),z+.059*sin(tau*k)]),.0039,cream,5);
        bulb([x+d-.062,y+.011,z+.032],[.009,.009,.009],sky,10,7);
      }
    });
  }
  // Arch above the axis with a small zenith star, open to the viewer.
  pipe(series(31,k=>[x+.348*cos(PI*k),y-.038+.348*sin(PI*k),z+.042-.032*sin(PI*k)]),.0068,gold,7);
  pipe(series(31,k=>[x+.365*cos(PI*k),y-.038+.365*sin(PI*k),z+.042-.031*sin(PI*k)]),.0037,bronze,5);
  for(const s of sides){
    rod([x+s*.348,.689,z+.051],[x+s*.348,y-.035,z+.042],.009,brass,7);
    bulb([x+s*.348,y-.034,z+.042],[.022,.022,.022],gold);
  }
  const star=[x,y+.317,z+.008];bulb(star,[.015,.016,.015],amber);
  for(const s of sides){
    rod(star,[x,y+.317+s*.041,z+.008],.004,gold,5);
    rod(star,[x+s*.062,y+.317,z+.008],.0034,gold,5);
  }
}
function book({box,rod,pipe,bulb,sheet,print,plate,fine}){
  // A rug catches the lamplight where it folds over the front rail.
  const rows=[[.237,.494],[.04,.494],[-.272,.495],[-.326,.493],[-.344,.478],[-.345,.433],
    [-.355,.404],[-.38,.399],[-.383,.287],[-.377,.199],[-.388,.097]];
  function edge(u,j){
    const x=(u-.5)*.984+.003*sin(17*u+j),[z,y]=rows[j];
    return [x,y+(j>7?.006:.0014)*sin(29*u+.28*j),z+(j>6?.006:.0009)*sin(39*u)];
  }
  sheet(36,rows.length-1,(u,v,i,j)=>edge(u,j),floor);
  for(const a of [.014,.037,.96,.988])pipe(rows.map((v,i)=>edge(a,i)),.0044,a<.02||a>.98?linen:canvas,5);
  if(fine)for(let i=0;i<49;i++){
    const [x,y,z]=edge((i+.5)/49,10);
    rod([x,y,z],[x+.005*sin(i),y-.027+.006*cos(i),z+.003],.0043,i%5?linen:canvas,5);
  }
  box(0,.24,-.384,.847,.154,.008,brass);
  plate(0,.24,-.394,.839,.142,0,862,1024,162,.226);
  for(const s of sides)for(const j of sides)
    bulb([.408*s,.24+.056*j,-.394],[.006,.006,.005],gold,7,5);
  // Draw the two curved facing pages over the spine of a stitched binding.
  const x=.014,z=-.05;
  box(x,.501,z,.605,.012,.399,leather);
  for(const s of sides){
    box(x+s*.148,.518,z,.29,.028,.376,canvas);
    for(const t of sides)box(x+s*.151,.518,z+.19*t,.293,.019,.004,cream);
    const p=(u,v)=>[x+s*(.002+.291*u),.53+.022*sin(u*PI)+.008*u,z+(v-.5)*.376-.001*sin(tau*u)];
    sheet(13,1,p,(u,v)=>print(364-s*362*u,450+396*(1-v),.065));
    for(const q of [0,1])pipe(series(14,u=>p(u,q)),.003,cream,5);
  }
  pipe([[.007,.532,.121],[.013,.546,.085],[.016,.541,.044],[.019,.533,.009]],.0054,red,5);
  // Tin of fat drawing chalks. The orange one is split where it fell.
  box(-.388,.513,-.059,.141,.037,.288,teal);
  box(-.388,.534,-.059,.139,.006,.284,brass);
  box(-.388,.538,-.059,.131,.005,.278,black);
  const colors=[cream,lamp,tint(0xf97660,3),tint(0x51aeac,3),tint(0x86bff8,3),tint(0xd2a2d8,3),cream];
  for(let j=0;j<7;j++){
    const u=-.178+.038*j;
    const color=j===1?canvas:colors[j];
    if(j!==2)rod([-.443,.555,u],[j===1?-.373:-.337,.555,u],.0145,color,9,true);
    else{
      rod([-.441,.555,u],[ -.389,.555,u+.008],.0141,color,8,true);
      rod([-.379,.555,u+.011],[-.343,.555,u-.005],.0141,color,8,true);
    }
  }
  for(const j of sides)box(-.388+.068*j,.544,-.059,.006,.038,.279,brass);
  box(-.388,.544,-.199,.14,.036,.006,brass);
  // Low red safelight and its switch, to keep the star chart legible.
  const u=.409,d=.107;
  const base=(h,r,k,c)=>rod([u,h,d],[u,h+k,d],r,c,16,true);
  base(.495,.081,.028,black);base(.522,.076,.044,walnut);
  base(.567,.07,.018,gold);base(.586,.057,.148,ruby);
  base(.731,.07,.018,gold);base(.75,.076,.037,teal);
  base(.789,.039,.039,brass);
  for(let j=0;j<6;j++){
    const a=j*tau/6,q=[u+.061*cos(a),.581,d+.061*sin(a)];
    rod(q,[q[0],.752,q[2]],.0047,brass,5);
  }
  pipe(series(19,k=>[u+.059*cos(k*PI),.764+.116*sin(k*PI),d]),.005,brass,6);
  // A brass keepsake with a tag, looping strap and soft-edged glass.
  const tagX=.418,tagZ=-.147;
  rod([tagX,.497,tagZ],[tagX,.558,tagZ],.071,walnut,17,true);
  rod([tagX,.556,tagZ],[tagX,.574,tagZ],.067,brass,17,true);
  rod([tagX,.574,tagZ],[tagX,.579,tagZ],.059,navy,18,true);
  rod([tagX-.041,.585,tagZ-.009],[tagX+.046,.586,tagZ+.009],.007,red,7);
  bulb([tagX,.59,tagZ],[.012,.006,.012],gold);
  if(fine)for(let j=0;j<18;j++){
    const a=j*tau/18;
    rod([tagX+.044*cos(a),.582,tagZ+.044*sin(a)],[tagX+.057*cos(a),.582,tagZ+.057*sin(a)],.002,cream,4);
  }
  rod([.526,.497,-.294],[.833,.497,-.247],.01,maple,6,true);
  rod([.831,.497,-.248],[.849,.497,-.245],.009,brass,6,true);
}
function gear(fine){
  const g=loft(),spins=[];
  const print=(u,v,k=0)=>[u/1024,1-v/1024,k,-1];
  function plate(x,y,z,w,h,a,b,l,d,k){
    g.sheet(1,1,(u,v)=>[x+(.5-u)*w,y+(v-.5)*h,z],
      (u,v)=>print(a+1+(l-2)*u,b+1+(d-2)*(1-v),k));
  }
  function pipe(path,r,c,n=7,seal=false){
    if(!fine){
      if(typeof r==='number'&&r<.004)return;
      if(typeof r==='number'&&path.length>18)path=series(14,k=>path[Math.round(k*(path.length-1))]);
      n=min(n,n>14?9:5);
    }
    g.pipe(path,r,c,n,seal);
  }
  function rod(a,b,r,c,n,seal=false){pipe([a,b],r,c,n,seal)}
  function bulb(p,r,c,n=10,h=7){
    if(!fine){n=min(n,8);h=min(h,5)}
    g.bulb(p,r,c,n,h);
  }
  function spindle(i,batch){
    const k=g.offset()/3;batch();spins.push([k,g.offset()/3,i]);
  }
  const tool={...g,rod,pipe,bulb,print,plate,spindle,fine};
  telescope(tool);planetary(tool);book(tool);
  const geo=g.geometry();
  const orbit=new Uint8Array(geo.attributes.position.count);
  for(const [a,b,i] of spins)orbit.fill(i,a,b);
  geo.setAttribute('spindle',new T.BufferAttribute(orbit,1));
  geo.setDrawRange(0,geo.index.count);
  return geo;
}

export function solClub(scene){
  const full=gear(true),lite=gear(false),material=materials(sun);
  const station=new T.Mesh(full,material);
  station.name='SOL · On loan';station.position.set(...stage);
  const chalk=impressions(sidewalk());
  chalk.name='SOL · In chalk';chalk.position.set(...stage);
  const pavement=chalk.position.clone().add(new T.Vector3(-6.6,0,-1.25));
  scene.add(station,chalk);
  return (t,camera)=>{
    const scale=camera.userData.lodScale||1;
    const d=camera.position.distanceTo(station.position)*scale;
    station.visible=d<46;
    if(station.visible){
      station.geometry=d<9.5?full:lite;
      material.uniforms.time.value=t;
    }
    const range=camera.position.distanceTo(pavement)*scale;
    chalk.visible=range<34;
    if(chalk.visible)chalk.material.uniforms.fade.value=1-T.MathUtils.smoothstep(range,19,34);
  };
}

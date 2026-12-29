import * as T from 'three';
import {Hull} from './vehicles-material.js';
import {flightCabin} from './skiff-cabin.js';
import {coachwork,exchanger} from './skiff-coachwork.js';
import {finish,paint,alloy,carbon,rubber,lamp,nav,thrust,brake,label,lens,vapour,grille,
  pearl,onyx,graphite,steel,bronze,copper,navy,ice,glacier,mint,ember,pale,ruby,fog} from './skiff-finish.js';

const turn=2*Math.PI;
const points=(n,f)=>Array.from({length:n},(_,i)=>f(i/n,i));
const gray=[.81,.85,.92];

// Half sections in the skiff's frame: nose-to-tail Z, half-beam, keel, rail.
const body=[
  [-2.681,.292,.286,.36],[-2.598,.409,.234,.414],[-2.318,.578,.167,.469],
  [-1.896,.715,.108,.525],[-1.558,.783,.077,.58],[-1.236,.823,.064,.607],
  [-.818,.839,.064,.655],[-.329,.823,.069,.682],[.12,.811,.082,.717],
  [.608,.786,.11,.778],[1.033,.764,.139,.839],[1.364,.705,.166,.916],
  [1.736,.642,.201,.937],[2.044,.596,.239,.906],[2.318,.55,.271,.861],
  [2.487,.477,.314,.799],[2.522,.382,.394,.724]
];
function hull(h){
  const end=(s,[z,w,a,b],u,v)=>[s*w*u,a+(b-a)*v,z];
  for(const s of [-1,1]){
    function strip(profile,c,m,start=0,stop=body.length){
      h.skin(body.slice(start,stop).map(sec=>profile.map(([u,v])=>end(s,sec,u,v))),c,m);
    }
    strip([[0,0],[.46,0],[.727,.043],[.892,.166],[.97,.371]],graphite,carbon);
    strip([[.97,.371],[.997,.443],[1,.689],[.989,.783]],navy,paint);
    strip([[.998,.448],[1.007,.493]],copper,paint);
    strip([[.989,.783],[.956,.921],[.847,.998],[.735,1.013]],pearl,paint);
    strip([[.735,1.013],[.43,1.041],[0,1.047]],pearl,paint,0,4);
    strip([[.735,1.013],[.646,.994],[.579,.969],[.491,.712],[0,.714]],onyx,carbon,3,13);
    strip([[.735,1.013],[.491,1.059],[0,1.107]],navy,paint,12);
    strip([[.168,1.064],[.235,1.059]],copper,paint,0,4);
    strip([[.229,1.073],[.321,1.068]],navy,paint,0,4);
    strip([[.445,1.077],[.534,1.059]],copper,paint,12);
    for(let j=0;j<2;j++){
      const p=body[j?body.length-1:0],q=(x,y)=>end(s,p,x,y);
      h.q(q(0,0),q(.724,.059),q(.969,.433),q(0,.433),onyx,carbon);
      h.q(q(0,.433),q(.969,.433),q(.917,.947),q(0,1.058),graphite,alloy);
    }
    const railPts=body.slice(0,10).map(sec=>end(s,sec,.997,.68));
    for(let i=1;i<railPts.length;i++)h.rail(railPts[i-1],railPts[i],.009,ice,lamp);
    // Pair of luminous eyebrows across the split bow.
    h.q([s*.027,.335,-2.689],[s*.276,.338,-2.689],[s*.266,.356,-2.689],[s*.039,.353,-2.689],glacier,lamp);
    // Recessed armour blades ahead of the motors.
    h.skin([[-1.747,.669,.757,.446],[-1.429,.667,.927,.548],[-.714,.713,.954,.611],
      [-.104,.754,.897,.617],[.278,.762,.865,.603]].map(([z,a,b,y])=>
      [[s*a,y-.08,z],[s*b,y-.04,z],[s*b,y,z],[s*a,y,z]]),graphite,carbon);
    h.rail([s*.682,.201,-1.746],[s*.699,.222,1.471],.039,steel,alloy);
    // The engine cover continues into the two-piece heat exchanger.
    h.rail([s*.558,.814,2.214],[s*.457,.731,2.52],.022,ruby,brake);
    h.rail([s*.457,.731,2.52],[s*.123,.686,2.543],.022,ruby,brake);
    h.rail([s*.123,.686,2.543],[s*.062,.636,2.543],.012,ruby,brake);
    h.rail([s*.371,.412,2.51],[s*.256,.315,2.529],.026,bronze,alloy);
  }
  h.panel(0,.308,-2.692,.253,.058,-1,gray,label,0);
  h.box(0,.534,2.525,.652,.278,.044,onyx,carbon);
  h.panel(0,.534,2.55,.538,.123,1,[1.32,1.21,.96],label,1);
  h.box(0,.667,2.55,.268,.017,.011,ember,lamp);
  for(let i=-3;i<=3;i++)h.box(.073*i,.353,2.476,.029,.109,.164,graphite,carbon);
}

// Cantilever wings in two layers. The outer aerofoils are cut with a diamond
// throat. Their position and the rear light path share a common parameter.
function wing(h,s){
  const slab=(coords,thickness,c,m,edge=graphite)=>{
    const top=coords.map(([x,y,z])=>[x*s,y,z]),bottom=coords.map(([x,y,z])=>[x*s,y-thickness,z]);
    for(let j=1;j<top.length-1;j++){
      h.tri(top[0],top[j],top[j+1],c,m);
      h.tri(bottom[0],bottom[j],bottom[j+1],edge,carbon);
    }
    for(let i=0;i<coords.length;i++){
      const j=(i+1)%coords.length;
      h.q(top[i],top[j],bottom[j],bottom[i],edge,alloy);
    }
  };
  slab([[.603,.655,-1.64],[1.109,.598,-1.402],[1.139,.647,-.636],[.674,.619,-.152]],.193,graphite,carbon);
  slab([[.619,.674,-.575],[1.329,.683,.36],[1.234,.641,1.925],[.653,.699,1.69]],.246,navy,paint);
  slab([[.613,.687,-.58],[1.379,.729,.347],[1.562,.841,1.224],[.854,.829,.527]],.106,pearl,paint);
  slab([[.743,.696,-.426],[1.347,.732,.363],[1.348,.751,.506],[.759,.709,-.268]],.018,copper,paint);
  // The returning tip spar rises past the shoulder of the aft nacelle.
  slab([[1.062,.643,-.657],[1.263,.651,-.547],[1.587,.878,.857],[1.473,.856,1.079]],.103,navy,paint);
  h.rail([s*1.256,.617,-.548],[s*1.591,.845,.873],.016,ice,lamp);
  h.rail([s*1.165,.576,-.682],[s*1.419,.744,.641],.027,steel,alloy);
  h.rail([s*1.247,.555,-.299],[s*1.408,.657,.397],.027,bronze,alloy);
  const fin=(y,z,d=0)=>[s*(1.492+.276*(y-.749)+d),y,z];
  const outer=[[.712,.59],[.748,2.043],[1.502,2.566],[1.472,2.304]];
  const inner=[[1.133,1.619],[1.131,2.094],[1.326,2.309],[1.295,2.074]];
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    const out=(a,d=0)=>fin(...outer[a],d),ins=(a,d=0)=>fin(...inner[a],d);
    h.q(out(i),out(j),ins(j),ins(i),[navy,graphite,navy,pearl][i],paint);
    h.q(out(i,-.107),out(j,-.107),ins(j,-.107),ins(i,-.107),i===1?graphite:pearl,paint);
    h.q(out(i),out(i,-.107),out(j,-.107),out(j),i===2?copper:navy,paint);
    h.q(ins(i),ins(i,-.107),ins(j,-.107),ins(j),steel,alloy);
    h.rail(ins(i,.006),ins(j,.006),.007,i===0?ember:bronze,i===0?lamp:alloy,5);
  }
  h.rail(fin(.754,2.047,-.022),fin(1.503,2.56,-.024),.016,ruby,brake);
  h.rail(fin(1.509,2.564,-.032),fin(1.467,2.302,-.032),.014,s>0?mint:ruby,nav);
  h.rail(fin(.709,.582,-.031),fin(1.478,2.294,-.031),.015,glacier,lamp);
  h.rail(fin(.758,2.018,.005),fin(1.462,2.49,.005),.009,copper,paint);
  for(let j=0;j<3;j++){
    const z=1.41+.125*j;
    h.q(fin(.887,z,.008),fin(.887,z+.079,.008),fin(1.061,z+.214,.008),fin(1.061,z+.132,.008),j===0?copper:pearl,paint);
  }
}

// Paired outriggers narrow at the waist and flare around the exhaust bells.
const pods=[
  [-2.33,.826,.159,.432,.104],[-2.262,.852,.219,.433,.178],[-2.056,.907,.293,.434,.245],
  [-1.731,.939,.329,.449,.277],[-1.36,.964,.346,.461,.279],[-.989,.982,.331,.483,.25],
  [-.61,1.006,.284,.517,.204],[-.408,1.031,.218,.532,.152],[-.148,1.069,.155,.547,.112],
  [.137,1.101,.211,.562,.168],[.428,1.119,.318,.593,.278],[.791,1.129,.391,.641,.37],
  [1.084,1.138,.418,.691,.423],[1.487,1.138,.431,.71,.447],[1.869,1.135,.419,.718,.422],
  [2.093,1.123,.391,.721,.391],[2.204,1.118,.355,.722,.353]
];
function nacelle(h,g,s){
  function skin(i,j,profile,c,m){
    h.skin(pods.slice(i,j+1).map(([z,x,w,y,b])=>profile.map(([u,v])=>[s*(x+u*w),y+v*b,z])),c,m);
  }
  skin(0,16,[[-.982,-.27],[-.821,-.73],[-.476,-.98],[.379,-.996],[.718,-.833],[.932,-.56],[.989,-.276]],graphite,carbon);
  skin(0,16,[[.989,-.276],[1,.011],[.991,.43]],navy,paint);
  skin(0,16,[[-.982,-.27],[-1,.133],[-.937,.476],[-.695,.814]],steel,alloy);
  skin(0,16,[[1.005,-.18],[1.006,-.113]],ice,lamp);
  for(const [a,b,c] of [[0,5,pearl],[5,7,navy],[7,10,graphite],[10,14,pearl],[14,15,copper],[15,16,navy]]){
    skin(a,b,[[.991,.43],[.841,.695],[.661,.868],[.389,.982],[-.201,1.016],[-.511,.947],[-.695,.814]],c,paint);
    skin(a,b,[[.152,1.002],[.042,1.011]],navy,paint);
  }
  for(const i of [1,3,5,7,10,12,14,15]){
    const [z,x,w,y,b]=pods[i];
    const q=[[.979,.42],[.843,.692],[.663,.875],[.389,.982],[-.201,1.016],[-.511,.947],[-.695,.814]];
    h.skin([z-.008,z+.008].map(r=>q.map(([u,v])=>[s*(x+u*w*1.022),y+v*b*1.025,r])),i===5?copper:graphite,alloy);
  }
  // Each headlight sits inside a faceted cast bezel and a separate lens.
  const x=.826*s;
  const rim=[[-.158,-.029],[-.112,-.088],[-.052,-.103],[.059,-.103],
    [.119,-.081],[.161,-.035],[.155,.051],[.096,.091],[.042,.106],
    [-.071,.106],[-.144,.064],[-.158,-.029]];
  const perimeter=(k,z)=>rim.map(([a,b])=>[x+a*s*k,.432+b*k,z]);
  h.skin([[1.056,-2.321],[1.071,-2.337],[.943,-2.368],[.796,-2.368]].map(([k,z])=>perimeter(k,z)),steel,alloy);
  h.skin([perimeter(.796,-2.368),perimeter(.763,-2.336),perimeter(0,-2.336)],onyx,rubber);
  g.skin([perimeter(.805,-2.37),perimeter(.396,-2.377),perimeter(0,-2.379)],onyx,lens);
  h.box(x,.456,-2.355,.212,.024,.014,pale,lamp);
  h.box(x+s*.102,.432,-2.355,.021,.059,.011,glacier,lamp);
  for(let i=-1;i<=1;i++){
    h.box(x+.054*i,.415,-2.352,.037,.02,.012,ice,lamp);
    h.box(x+.054*i,.385,-2.352,.029,.009,.009,steel,alloy);
  }
  h.rail([s*.979,.464,-2.34],[s*1.084,.47,-2.244],.011,glacier,lamp);
  h.rail([s*1.084,.47,-2.244],[s*1.211,.472,-2.058],.011,glacier,lamp);
  h.rail([s*1.211,.472,-2.058],[s*1.273,.481,-1.796],.009,ember,lamp);
  for(let j=0;j<7;j++){
    h.box(s*(1.305-j*.002),.495,-1.653+j*.089,.037,.129,.028,graphite,carbon);
    h.box(s*(1.329-j*.002),.548,-1.653+j*.089,.013,.026,.02,j===0||j===6?ember:steel,j===0||j===6?lamp:alloy);
  }
  for(let j=0;j<4;j++)h.box(s*1.525,.673,1.861+j*.063,.049,.145,.017,steel,alloy);
  h.box(s*1.552,.682,1.361,.047,.298,.864,onyx,carbon);
  h.end(s*1.579,.724,1.355,.789,.183,s,gray,label,2);
  h.end(s*1.58,.565,1.335,.513,.071,s,gray,label,3);
  h.rail([s*1.581,.617,.942],[s*1.581,.617,1.794],.008,ember,lamp);
  // Recessed bleed slots on the nacelle crowns.
  const cap=(u,y,z)=>[s*(1.135+u),y,z];
  // The intake louvers are cut to the curved surface by coachwork().
  h.q(cap(-.172*s,1.171,1.372),cap(.172*s,1.171,1.372),cap(.172*s,1.164,1.461),
    cap(-.172*s,1.164,1.461),gray,label,8);
  h.q(cap(-.19,1.156,1.326),cap(.187,1.156,1.326),cap(.188,1.159,1.482),cap(-.19,1.159,1.482),graphite,carbon);
  for(let j=0;j<4;j++) {
    const x0=s*(.77+.054*j);
    h.rail([x0,.681+j*.008,-1.511],[x0+.036*s,.696+j*.008,-1.381],.008,j===0?bronze:steel,alloy);
  }
}

function rotor(h,g,s){
  const x=s*1.118,y=.722,z=2.161;
  const ring=(profile,c,m,n=32)=>h.ring(x,y,z,1,profile,c,m,n);
  ring([[.351,-.048],[.364,.002],[.359,.119],[.321,.208],[.302,.208],[.293,.099]],steel,alloy);
  ring([[.357,.114],[.339,.157]],bronze,alloy);
  ring([[.301,.148],[.277,.123],[.255,.055],[.059,.058],[0,.063]],onyx,carbon);
  ring([[.296,.199],[.294,.209],[.276,.209],[.272,.173]],ice,thrust);
  ring([[.24,.065],[.236,.087],[.218,.095],[.212,.087]],glacier,thrust);
  ring([[.126,.059],[.117,.141],[.073,.152],[0,.164]],graphite,alloy);
  ring([[.098,.149],[.072,.155]],ice,thrust);
  ring([[.042,.161],[0,.167]],pale,thrust);
  const at=(a,r,q)=>[x+Math.sin(a)*r,y+Math.cos(a)*r,z+q];
  for(let j=0;j<16;j++){
    const a=turn*j/16;
    h.q(at(a,.36,.033),at(a+.292,.36,.033),at(a+.251,.316,.237),at(a+.014,.316,.237),j%4?graphite:bronze,alloy);
    h.q(at(a+.017,.316,.239),at(a+.254,.316,.239),at(a+.246,.291,.234),at(a+.012,.291,.234),j%4?steel:ember,j%4?alloy:thrust);
    h.move=[x,y,s*1.13];
    h.q(at(a,.11,.132),at(a+.16,.11,.119),at(a+.454,.211,.098),at(a+.26,.209,.113),steel,alloy);
    h.q(at(a,.11,.134),at(a+.023,.11,.133),at(a+.281,.211,.115),at(a+.26,.211,.115),j%3===0?glacier:ice,thrust);
    h.move=[0,0,0];
  }
  for(let j=0;j<18;j++){
    const a=j*turn/18,b=(j+1)*turn/18;
    g.q(at(a,.257,.215),at(b,.257,.215),at(b,.159,.515),at(a,.159,.515),ice,vapour);
  }
}
function lift(h,g,s,f){
  const x=s*(f>0?1.113:.937),z=f>0?1.373:-1.467,y=f>0?.031:0;
  const at=(a,r,d)=>[x+Math.sin(a)*r,y+d,z+Math.cos(a)*r];
  const bell=(profile,c,m)=>h.skin(points(21,(_,i)=>profile.map(([r,d])=>at(i*turn/20,r,d))),c,m);
  bell([[.259,.381],[.299,.222],[.293,.153],[.263,.111],[.243,.035],[.222,.012],[.189,.012]],graphite,alloy);
  bell([[.299,.195],[.299,.165]],ice,thrust);
  bell([[.246,.057],[.243,.035]],bronze,alloy);
  bell([[.192,.013],[.163,.011],[.149,.082],[0,.085]],ice,thrust);
  bell([[.147,.068],[.114,.032],[.108,.023],[0,.032]],onyx,carbon);
  for(let i=0;i<12;i++){
    const a=i*turn/12,b=(i+1)*turn/12;
    h.q(at(a,.292,.159),at(a+.321,.292,.151),at(a+.36,.253,.056),at(a+.069,.253,.059),steel,alloy);
    g.q(at(a,.183,.041),at(b,.183,.041),at(b,.31,-.383),at(a,.31,-.383),ice,vapour);
  }
}

export function skiff(scene){
  const h=new Hull(),g=new Hull();
  const root=new T.Group();root.name='KESTREL 09 / magnetic shuttle';root.userData.animated=true;
  hull(h);flightCabin(h,g);exchanger(h);
  for(const s of [-1,1]){
    wing(h,s);nacelle(h,g,s);rotor(h,g,s);lift(h,g,s,-1);lift(h,g,s,1);
  }
  const outer=h.f.length;
  coachwork(h,pods,body);
  const skin=finish(),shell=new T.Mesh(h.bake(),skin.solid),windows=new T.Mesh(g.bake(),skin.glass);
  shell.name='K09 · airframe and flight deck';windows.name='K09 · glass and ion shimmer';
  shell.onBeforeRender=(renderer,scene,camera)=>{
    skin.prepare(camera);
    const d=root.position.distanceTo(camera.position)*(camera.userData.lodScale||1);
    shell.geometry.setDrawRange(0,d<37?shell.geometry.index.count:outer);
  };
  root.add(shell,windows);scene.add(root);
  const eye={x:0,y:1.26,z:.1};
  function update(t,pose,active=false,view='out',speed=0){
    const {x,y,z,a=0,b=0,roll=0}=pose;
    root.position.set(x,y,z);root.rotation.set(b,a,roll,'YXZ');
    skin.update(t,pose,!!active,view==='in',speed);
  }
  return {update,root,eye};
}

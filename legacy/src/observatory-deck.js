import {DECK as Y,frame,axis,lerp} from './observatory-layout.js';
import {STEEL,WOOD,STONE,BRASS,LINEN,MARBLE,CEILING,GRILLE,PRINT,FLUID,FOIL,MOSAIC,navy,black,
  ink,carbon,indigo,steel,alloy,brass,bronze,honey,pearl,ice,wood,ruby,
  slate,sides,TAU,point,off} from './observatory-material.js';
import {fern,bench,cup,telescope} from './observatory-objects.js';

const X=-179.6,Z=-538.19,H=Y+7.472;
function bulbs(o){
  o.lamp(-181.38,Y+3.16,-531.17,0x92cfff,1.83,3.214);
  o.lamp(-176.07,Y+3.177,-530.082,0xffc77f,1.829,2.984);
  o.lamp(-169.89,Y+3.88,-532.134,0xffc186,2.433,2.739);
  o.lamp(-168.19,Y+2.397,-541.121,0x76daff,2.123,2.546);
  o.lamp(-176.227,Y+2.239,-543.269,0xffac61,2.127,2.651);
  o.lamp(-185.965,Y+2.452,-541.741,0xffb669,2.548,2.617);
  o.lamp(-188.313,Y+3.74,-534.989,0x7dd8ff,1.681,2.491);
  o.lamp(X,Y+3.941,Z,0xffc16b,2.784,3.172);
}
// Ten panes follow the kink between the original fourth and fifth gold
// bays. The outer bow only projects 3.7 m at its deepest point.
function vista(o,plan){
  const {balcony,deck,person}=plan;
  const {box,span,skin,glass,post,detail}=o;
  const n=balcony.length-1;
  for(let i=0;i<n;i++){
    const a=balcony[i],b=balcony[i+1];
    glass(a,b,Y+.121,H-.616,0x83b9ed,.216);
    skin(a,b,Y-.532,Y+.122,indigo,0,BRASS);
    skin(a,b,H-.691,H+.14,indigo);
    for(const [h,size,c,g] of [[Y+.12,.092,brass,0],[Y+.184,.031,pearl,.714],
      [H-.688,.188,bronze,0],[H-.781,.06,honey,1.021],[Y-.342,.043,honey,1.081],[H-.061,.104,brass,0]]){
      span(a,b,h,size,.218,c,g,BRASS);
    }
    const P=[a[0],a[1]-.157],Q=[b[0],b[1]-.157];
    span(P,Q,Y+.829,.056,.076,bronze,0,BRASS);
    span(P,Q,Y+.869,.021,.078,brass,.179,BRASS);
    span(P,Q,Y+.09,.168,.141,carbon);
    if(i%2===0){
      box(P[0],Y+.448,P[1],.064,.831,.088,brass,0,BRASS);
      post(point(P,Y+.811),point(a,Y+.762),.029,steel);
    }
    if(i>0&&(i<4||i>7)){
      const k=i===1||i===9;
      box(a[0],Y+3.46,a[1],k?.086:.006,6.874,k?.239:.014,k?bronze:steel,0,BRASS);
      if(k)box(a[0],Y+3.694,a[1]-.124,.029,5.669,.019,brass,.172,BRASS);
    }
    const x=(a[0]+b[0])*.5;
    post([x,H-.586,(a[1]+b[1])*.5],[x,H-.092,-532.78],.091,
      i%2?bronze:indigo,0,BRASS,.091,4);
    detail(()=>{
      for(let j=0;j<6;j++){
        const p=lerp(P,Q,(j+.5)/6);
        post([p[0],Y+.869,p[1]-.009],[p[0],Y+.869,p[1]-.044],.006,j===2?pearl:brass,.54);
      }
    });
  }
  // Twin optical benches leave a wide, low-sill photographic opening.
  for(const [index,{mount:{x,z},a,b}] of plan.api.scopes.entries()){
    telescope(o,x,Y,z,a+Math.PI,b,index);o.shade(x,z,.44,.44);deck.item(x,z,.65,.695);
  }
  person('Arun',3,'deck',[-187.03,-530.699],.734,'站在窗边寻找自己少年时停船的地方。');
}
function shell(work,plan){
  const o=work.craft('Meridian · Gallery LXII',Y,326);
  o.group.userData.solidRoof=true;
  const {deck,gold}=plan;
  const {floor,box,span,post,skin,drum,hoop,sign}=o;
  bulbs(o);
  const loop=deck.loop;
  floor(loop,Y,0x494049,MOSAIC);
  floor(loop,Y-.319,carbon,STONE,true);
  floor(loop,H,navy,CEILING,true);
  for(let j=0;j<loop.length;j++){
    if(j>=2&&j<12)continue;
    const p=loop[j],q=loop[(j+1)%loop.length],wall=axis(p,q);
    // Axis normals face outwards on the clockwise room polygon.
    if(j===14){
      const left=gold.at(-2.777,-.231),right=gold.at(2.777,-.231);
      skin(left,right,Y+3.008,H,indigo,0,GRILLE);
      skin(p,left,Y+3.008,H,indigo);
      skin(right,q,Y+3.008,H,indigo);
      for(let i=-5;i<=5;i++){
        const a=gold.at(i*.384,-.291);
        box(a[0],Y+5.551,a[1],.111,2.639,.147,i%3?ink:bronze,0,STEEL,gold.angle);
      }
      for(let sign of sides){
        skin(gold.at(sign*1.202,-.09),gold.at(sign*2.751,-.09),Y,Y+3.135,indigo);
        const [x,z]=gold.at(sign*2.316,-.42);
        box(x,Y+3.711,z,.66,7.426,.87,ink,0,GRILLE,gold.angle);
        const A=gold.at(sign*2.222,-.882);
        box(A[0],Y+3.14,A[1],.067,6.079,.061,honey,1.041,STEEL,gold.angle);
        deck.rect(gold,sign*2.316,-.416,.741,.984);
      }
      span(gold.at(-2.094,-.431),gold.at(2.094,-.431),Y+3.683,1.142,.751,carbon,0,MARBLE);
      sign(gold.at(1.902,-.813),gold.at(-1.902,-.813),Y+3.711,.862,'return',1.217);
      span(gold.at(-2.08,-.814),gold.at(2.08,-.814),Y+4.271,.078,.083,brass,0,BRASS);
    }else if(j===18){
      // The record player and salon remain on either side of the public door.
      const l=[-180.712,p[1]],r=[-178.722,p[1]];
      for(const [a,b] of [[p,r],[l,q]]){
        skin(a,b,Y,H,0x30303b,0,MARBLE);
        span(a,b,Y+.197,.392,.388,ink,0,STONE);
        span(a,b,Y+.271,.053,.395,brass,0,BRASS)
      }
      skin(r,l,Y+3.44,H,navy,0,GRILLE);
      for(const [x,z] of [l,r]){
        box(x,Y+1.746,z,.087,3.49,.246,bronze,0,BRASS);
        box(x,Y+1.693,z+.135,.025,3.347,.029,ice,.916)
      }
      span(l,r,Y+3.427,.066,.322,pearl,1.387,BRASS)
    }else{
      skin(p,q,Y,H,j%2?0x513634:0x30303b,0,j%2?WOOD:MARBLE);
      const n=Math.ceil(wall.w/.967);
      for(let i=0;i<n;i++){
        const u=(i/n-.5)*wall.w;
        const [x,z]=wall.at(u,-.076);
        box(x,Y+3.622,z,i%4===0?.103:.036,7.244,.151,i%4?bronze:black,0,BRASS,wall.angle);
        if(i%4===0){
          const t=wall.at(u,-.158);
          box(t[0],Y+4.029,t[1],.029,5.733,.029,honey,.936,BRASS,wall.angle);
        }
      }
      span(p,q,Y+.197,.392,.478,ink,0,STONE);
      span(p,q,Y+.271,.053,.491,brass,0,BRASS);
      span(p,q,Y+.103,.021,.484,honey,.647);
      span(p,q,Y+3.962,.244,.384,indigo,0,GRILLE);
      span(p,q,Y+4.121,.052,.381,bronze,0,BRASS);
    }
    span(p,q,H-.331,.648,.401,ink,0,GRILLE);
    span(p,q,H-.654,.054,.451,pearl,1.166);
    span(p,q,H-.78,.161,.29,brass,0,BRASS);
    if(j===17||j===19){
      const width=wall.w-.657;
      span(wall.at(-width/2,-.221),wall.at(width/2,-.221),Y+2.044,2.617,.14,bronze,0,BRASS);
      sign(wall.at(width*.482,-.305),wall.at(-width*.482,-.305),Y+2.07,2.36,
        j===17?'leaf':'shell',.817,PRINT);
    }
  }
  // Ceiling ribs echo the amber crown seen across the quay.
  for(let i=-8;i<=8;i++){
    const x=-177.91+i*1.147,z=-538.32;
    const n=Math.sin(i*.91);
    box(x,H-.19,z,.183,.387,13.741,carbon);
    box(x,H-.48-.131*n,z,.097,.36,13.712,brass,0,BRASS);
    if(i%2===0)box(x,H-.668-.131*n,z,.059,.024,13.663,pearl,1.027);
  }
  for(const d of [2.706,3.081,4.06]){
    const h=H-.769-.126*Math.cos(3*d);
    hoop(X,h,Z,d,.057,bronze,0,BRASS,undefined,72);
    hoop(X,h-.06,Z,d,.018,d>4?ice:honey,1.278,BRASS,undefined,72);
  }
  for(const [x,z] of [[-187.86,-541.693],[-167.751,-541.47],[-188.44,-534.276]]){
    drum(x,Y+3.277,z,.227,6.56,black,0,GRILLE,16);
    for(let h of [.218,.51,3.814,5.939,6.432])drum(x,Y+h,z,.281,.124,brass,0,BRASS,16);
    for(let h of [.348,6.331])drum(x,Y+h,z,.269,.047,honey,1.03,STEEL,16);
    for(let i of sides){
      post([x,Y+4.581,z],[x+i*1.378,H-.493,z],.087,bronze,0,BRASS);
    }
    deck.item(x,z,.553,.553);o.shade(x,z,.54,.537);
  }
  vista(o,plan);
  o.finish();
  return o.shade;
}

// The exhibition centrepiece. Each rib spans a lofted satin panel.
// Ribs, wing skins and bronze edging flex about one common centreline.
function migration(work,plan){
  const o=work.craft('Migration · kinetic brass',Y,105);
  const {post,wire,quad,orb}=o;
  const a=.984;
  const f=frame([X,Z],[Math.cos(a),-Math.sin(a)]);
  o.uniforms.flex.value.set(X,Z,f.tx,f.tz);
  const pointAt=(x,h,z)=>point(f.at(x,z),Y+h);
  const panel=(x,t)=>{
    const u=Math.abs(x)/4.28;
    const d=Math.sqrt(1-u);
    const leading=1.574-.758*u-1.364*u*u+.181*Math.sin(4.3*u);
    const trailing=leading-(3.319-1.63*u)*d;
    const spine=3.833+.894*Math.sin(4.32*u-.194)+.733*u*u;
    const camber=(.264+.11*Math.cos(u*2.16))*Math.sin(Math.PI*t);
    return pointAt(x,spine+camber+.144*(1-t)*d,leading+(trailing-leading)*t);
  };
  o.lamp(X,Y+1.057,Z,0x67f8ed,3.76,2.47);
  o.lamp(X-2.341,Y+2.224,Z+2.372,0x6faff8,2.198,2.477);
  o.lamp(X+.47,Y+5.537,Z,0xffb860,3.278,2.48);
  o.lamp(X+2.761,Y+2.812,Z+2.127,0xffae65,2.744,2.693);
  o.lamp(X-3.29,Y+5.059,Z-1.201,0xff914c,3.43,2.143);
  for(let s of sides){
    for(let j=0;j<22;j++){
      const x=s*4.28*j/22,y=s*4.28*(j+1)/22;
      for(let i=0;i<7;i++){
        const u=i/7,v=(i+1)/7;
        const A=panel(x,u),B=panel(y,u),C=panel(y,v),D=panel(x,v);
        const satin=(j+i)%5===0?0xd68741:j%2?0xb47039:0xe8b667;
        quad(A,B,C,D,i===6?0x498a8e:satin,.153,FOIL);
        if(j%2===0)post(A,D,.023,j%4?brass:ink,.13,BRASS);
        if(i===0||i===6||i===4){
          const h=i===6;
          post(h?D:A,h?C:B,i===4?.013:.037,h?ice:pearl,h?.924:.528,BRASS);
        }
      }
      if(j%2===1){
        const p=panel(x,.097);
        orb(...off(p,0,-.049,0),.049,.041,.048,ice,1.672);
      }
      if(j>12&&j%3===0){
        const p=panel(x,.923);
        post(p,off(p,0,-.117,-.061),.014,bronze,0,BRASS);
        orb(...off(p,0,-.123,-.064),.037,.051,.034,pearl,1.69);
      }
    }
    const fin=[pointAt(.143*s,3.794,1.021),pointAt(.514*s,3.755,1.57),
      pointAt(.584*s,3.891,1.973),pointAt(.479*s,4.182,2.219)];
    wire(fin,.098,bronze,0,BRASS);
    wire(fin.map(p=>off(p,0,-.071,.028)),.038,honey,1.214);
    orb(...pointAt(.588*s,3.798,1.038),.109,.12,.146,black,0,BRASS,a,14);
    orb(...pointAt(.62*s,3.811,1.156),.079,.057,.066,ice,1.528,FOIL,a,12);
  }
  orb(...pointAt(0,3.811,.123),.792,.386,1.552,0xe2a967,.084,FOIL,a,22);
  for(let j=0;j<6;j++){
    const z=1.032-j*.215;
    const g=.479+.033*j;
    wire([pointAt(-g,3.706,z),pointAt(-g*.73,3.519,z+.092),pointAt(0,3.443,z+.135),
      pointAt(g*.73,3.519,z+.092),pointAt(g,3.706,z)],.033,0x9e6f3a,.173,BRASS,12);
  }
  const tail=[pointAt(0,3.87,-1.29),pointAt(.07,3.61,-2.39),pointAt(-.21,3.93,-3.813),
    pointAt(-.724,4.618,-4.928),pointAt(-.769,5.081,-5.967)];
  const keel=[pointAt(0,3.802,-.369),pointAt(0,3.777,-1.117),pointAt(.021,3.693,-1.671),
    pointAt(.057,3.631,-2.31)];
  for(let j=0;j<keel.length-1;j++){
    const w=[.411,.312,.181,.074];
    post(keel[j],keel[j+1],w[j],j===1?brass:bronze,.119,FOIL,w[j+1],16);
  }
  for(const s of sides){
    wire([pointAt(.457*s,3.799,-.802),pointAt(.383*s,3.742,-1.24),
      pointAt(.27*s,3.64,-1.742),pointAt(.065+s*.087,3.612,-2.287)],.021,pearl,.891,FOIL,13);
  }
  wire(tail,.072,brass,.127,BRASS,27);
  wire(tail.map(p=>off(p,.02,-.061,.037)),.018,pearl,1.06,BRASS,27);
  for(const [u,z] of [[0,1.03],[0,-1.241],[-1.377,.012],[1.377,.012]]){
    const p=u===0?pointAt(u,3.86,z):panel(u,.437);
    post(p,[p[0],H-.05,p[2]],.014,bronze,0,BRASS);
  }
  o.finish();
}
function plinth(work,plan,shadow){
  const o=work.craft('North Studio · still water',Y,98);
  const {drum,hoop,post,box,sign}=o;
  bulbs(o);
  drum(X,Y+.197,Z,2.213,.394,black,0,GRILLE,64);
  drum(X,Y+.292,Z,2.298,.119,brass,0,BRASS,64);
  drum(X,Y+.408,Z,2.389,.163,slate,0,MARBLE,64);
  drum(X,Y+.501,Z,2.254,.023,0x225764,.086,FLUID,64);
  hoop(X,Y+.517,Z,2.33,.046,brass,0,BRASS,undefined,64);
  hoop(X,Y+.371,Z,2.326,.026,ice,.821,STEEL,undefined,64);
  hoop(X,Y+.521,Z,2.177,.014,honey,1.166,STEEL,undefined,64);
  const at=(r,h,a)=>[X+Math.sin(a)*r,Y+h,Z+Math.cos(a)*r];
  for(let i=0;i<36;i++){
    const a=TAU*i/36;
    const s=i%3===0;
    post(at(2.076,.528,a),at(s?1.753:1.939,.528,a),.014,s?pearl:brass,s?.789:0,BRASS);
  }
  const A=frame([X,Z],[Math.cos(.849),-Math.sin(.849)]);
  const pos=A.at(0,2.34);
  box(pos[0],Y+.722,pos[1],1.1,1.087,.132,ink,0,GRILLE,A.angle);
  box(pos[0],Y+1.029,pos[1],1.491,.969,.141,bronze,0,BRASS,A.angle);
  sign(A.at(-.702,2.419),A.at(.702,2.419),Y+1.034,.876,'credit',1.161,PRINT);
  sign(A.at(.702,2.262),A.at(-.702,2.262),Y+1.034,.876,'shell',.617,PRINT);
  plan.deck.item(X,Z,4.686,4.686);shadow(X,Z,2.957,2.976);
  plan.person('Lark',0,'deck',[-174.68,-537.851],.867,'金属鳐鱼装置的设计者，儿时在渡轮边见过那样的鱼。');
  o.finish();
}

function lounge(work,plan,shadow){
  const o=work.craft('Meridian · listening lounge',Y,123);
  const {box,drum,hoop,post,sign,detail}=o;
  const {deck,person}=plan;
  bulbs(o);
  const plant=(x,z,s,c)=>{
    fern(o,x,Y,z,s,c);deck.item(x,z,s*1.243,s*1.243);shadow(x,z,.59*s,.59*s);
  };
  const lamp=(x,z,h)=>{
    drum(x,Y+.038,z,.239,.076,carbon);
    drum(x,Y+h*.5,z,.029,h,brass,0,BRASS,12);
    drum(x,Y+h,z,.329,.519,pearl,.94,LINEN,24,.224);
    drum(x,Y+h-.253,z,.332,.031,bronze,0,BRASS,24);
    drum(x,Y+h+.252,z,.232,.046,bronze,0,BRASS,24);
    deck.item(x,z,.443,.443);
    shadow(x,z,.311,.311);
  };
  function table(x,z,r){
    drum(x,Y+.069,z,r*.631,.137,slate,0,MARBLE);
    drum(x,Y+.303,z,.092,.534,bronze,0,BRASS);
    drum(x,Y+.61,z,r,.121,wood,0,WOOD,24);
    drum(x,Y+.588,z,r+.017,.037,brass,0,BRASS);
    cup(o,x-.198,Y+.671,z-.149);
    box(x+.117,Y+.689,z+.049,.427,.041,.303,0xad7246,0,LINEN,.31);
    box(x+.117,Y+.724,z+.049,.409,.024,.287,0xe6c392,0,LINEN,.31);
    box(x+.09,Y+.747,z+.051,.429,.024,.311,0x35565c,0,LINEN,.31);
    deck.item(x,z,r*2,r*2);shadow(x,z,r*1.161,r*1.161);
  }
  for(let [x,z,w,a,col] of [[-176.43,-544.379,3.449,0,0x854034],
    [-171.835,-544.467,2.621,0,0x375669],[-168.309,-539.785,2.865,-Math.PI/2,0x815143],
    [-188.169,-538.211,3.14,Math.PI/2,0x396266]]){
    bench(o,x,Y,z,w,a,col);deck.item(x,z,w+.113,.957,a);
    shadow(x,z,a?.711:w*.591,a?w*.591:.722);
  }
  person('Pia',0,'deck',[-176.941,-544.31],.108,'坐在沙发上听随身听，留着一盘河上的现场录音。',.469);
  box(-174.917,Y+2.432,-545.768,7.287,2.599,.294,bronze,0,BRASS);
  sign([-178.477,-545.603],[-171.357,-545.603],Y+2.432,2.487,'viaduct',.827,PRINT);
  box(-174.917,Y+3.739,-545.599,7.372,.117,.349,black);
  box(-174.917,Y+3.682,-545.478,6.826,.043,.084,pearl,.877);
  deck.item(-174.917,-545.592,7.687,.774);
  table(-176.37,-542.826,.673);table(-171.83,-542.923,.593);
  table(-169.872,-539.781,.664);table(-186.662,-538.211,.621);
  // Pia's compact cassette recorder and the two earpieces on the table.
  detail(()=>{
    const x=-176.249,z=-542.783;
    const at=(u,h,v)=>[x+u,Y+h,z+v];
    box(...at(0,.791,0),.313,.063,.198,metalBlue,0,STEEL,.31);
    box(...at(0,.824,0),.294,.014,.181,alloy,0,BRASS,.31);
    box(...at(0,.833,-.019),.227,.01,.094,ink,0,STEEL,.31);
    for(let s of sides){
      drum(...at(s*.054,.842,-.018-s*.019),.037,.016,bronze,0,BRASS,14);
      drum(...at(s*.054,.852,-.018-s*.019),.019,.009,black,0,STEEL,12);
      const t=at(-.376+.104*s,.714,.21);
      drum(...t,.072,.064,black,0,LINEN,18);
      drum(...off(t,0,.036,0),.061,.018,brass,0,BRASS,18);
      drum(...off(t,0,.051,0),.048,.012,ink,0,GRILLE,16);
    }
    for(let i=0;i<5;i++)box(...at(-.047+.032*i,.844,.092-i*.011),.023,.013,.029,
      i===0?ruby:bronze,0,BRASS,.31);
    o.wire([at(-.472,.709,.21),at(-.511,.697,.106),at(-.367,.701,.039),
      at(-.237,.704,.105),at(-.269,.72,.221)],.018,metalBlue,0,STEEL,17);
    o.wire([at(.127,.788,.041),at(.147,.772,.138),at(.148,.692,.248),
      at(-.094,.687,.319),at(-.23,.698,.237)],.007,black,0,LINEN,12);
  });
  lamp(-174.362,-544.374,1.746);lamp(-168.45,-537.986,1.538);lamp(-187.394,-536.119,1.641);
  plant(-170.271,-544.399,1.361);plant(-168.773,-541.632,.92);
  plant(-188.346,-532.87,1.291);plant(-167.57,-533.314,1.181);
  plant(-187.282,-542.476,.893,0x6f844e);
  // Listening archive. Record spines, an illuminated deck and a pair of
  // dark cabinets under the suspended brass horn.
  const x=-183.372,z=-545.238;
  box(x,Y+.526,z,5.084,1.052,.943,wood,0,WOOD);
  box(x,Y+1.101,z,5.169,.097,1.029,slate,0,MARBLE);
  box(x,Y+1.033,z+.521,4.979,.033,.016,honey,.862);
  for(const s of sides){
    box(x+s*1.966,Y+1.808,z,.751,1.322,.624,navy,0,GRILLE);
    for(const [h,r] of [[1.574,.243],[2.142,.154]]){
      const p=[x+s*1.966,Y+h,z+.328];
      hoop(...p,r,.019,brass,0,BRASS,[0,0,0],24);
      post(p,off(p,0,0,.054),r*.861,carbon,0,STEEL,r*.754,20);
      post(off(p,0,0,.063),off(p,0,0,.117),r*.332,black);
    }
  }
  box(x,Y+1.26,z+.16,1.132,.228,.683,black);

  box(x,Y+2.967,z-.535,3.04,1.742,.51,bronze,0,BRASS);
  sign([x-1.444,z-.272],[x+1.444,z-.272],Y+2.967,1.605,'leaf',1.137);
  detail(()=>{
    const colors=[0xb86245,0x526f88,0xbb9a59,0x675668,0xbf795b];
    box(x,Y+.201,z+.477,4.874,.067,.352,bronze,0,WOOD);
    for(let j=0;j<65;j++){
      const u=x-2.33+j*.0723;
      const h=.639-.073*Math.sin(7*j);
      if(j%13===0)box(u,Y+.597,z+.489,.067,.799,.332,brass,0,BRASS);
      else{
        box(u,Y+.224+.5*h,z+.474,.062,h,.183,colors[j%5],0,LINEN);
        if(j%4===0)box(u,Y+.744,z+.569,.057,.03,.011,pearl,.286);
      }
    }
    const p=[x+.843,Y+1.216,z-.147];
    const q=off(p,0,.818,.036);
    post(p,q,.059,brass,0,BRASS);
    post(q,off(q,.122,.017,.391),.078,bronze,0,BRASS,.268,18);
    post(off(q,.122,.017,.392),off(q,.176,.051,.556),.267,brass,0,BRASS,.381,20);
    post(off(q,.176,.051,.556),off(q,.177,.053,.561),.357,0x5b3326,0,BRASS,.357,24);
  });
  deck.item(x,z,5.203,1.231);shadow(x,z,2.713,.86);
  o.finish();
}
export function buildGallery(work,plan){
  const shadow=shell(work,plan);
  migration(work,plan);plinth(work,plan,shadow);lounge(work,plan,shadow);
}
const metalBlue=0x52677a;

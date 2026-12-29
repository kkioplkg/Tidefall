import * as T from 'three';
import {random} from './sky.js';
import {bendMaterial} from './estuary-material.js';

// Along the west gardens the plots are on a 31 x 27.2 metre grid. On
// the dock side the older industrial lots are deeper. Keep both sets of
// painted road axes and all the occupied sites in banks-yard/skyline.
const ink=0x1c1e2c,tin=0x555462,plum=0x57434a,steel=0x353748,bronze=0x936a47;
const copper=0x3d6269,ceramic=0x98918d,deep=0x263348,slate=0x383748,oxide=0x6d4541;
const ice=0x80cfff,milk=0xffe6bd,sodium=0xffb15a,carmine=0xff4231;
const palette=[0x554753,0x62464a,0x454a5a,0x795551,0x4e4f5d,0x555266,0x784a3d];
const green=[0x376758,0x497053,0x486e71,0x697d5c,0x456954,0x80565b];
const stone=[0x464354,0x505362,0x67545a,0x524853,0x655559];
const apt=1,loft=2,works=3,kiosk=4,vent=5,seam=6,leaf=7,dial=8,crystal=9,beacon=10,court=11,rail=12;
const signs=[-1,1];

// One batch per shape per bank. Bake IDs from world anchors so details
// on one house never change the neighbouring facade pattern.
function kit(root,material,title,west){
  const rnd=random(west?1723128:612737),pick=a=>a[Math.floor(rnd()*a.length)];
  const M=new T.Matrix4(),rot=new T.Quaternion(),euler=new T.Euler(),at=new T.Vector3();
  const scales=new T.Vector3(),color=new T.Color(),groups=[];
  const G=west?-1.7:-1.26;
  let near=false;
  function batch(g,tag){
    const mass=[],major=[],minor=[];
    function part(x,y,z,w,h,d,c,kind=0,power=0,angle){
      if(angle?.isQuaternion)rot.copy(angle);
      else if(Array.isArray(angle))rot.setFromEuler(euler.set(...angle));
      else if(angle)rot.setFromEuler(euler.set(0,angle,0));
      else rot.identity();
      M.compose(at.set(x,y+.5*h,z),rot,scales.set(w,h,d));
      const row=M.toArray();
      color.set(c);row.push(color.r,color.g,color.b,kind,power,(x*.4396+z*.6178+y*.3373)%41);
      // Preserve all high silhouettes and a dim street-level band even
      // in the coarsest reflections. Sparse foliage uses one main crown.
      const large=kind===leaf?w>h*.87:
        w*h*d>=9||Math.max(w,h,d)>9.3||h>3.11||power>1.2||
        kind===loft||kind===kiosk||root.userData.animated;
      (near?minor:large?mass:major).push(row);
    }
    groups.push(()=>{
      const count=mass.length+major.length+minor.length;
      if(!count)return;
      const o=new T.InstancedMesh(g,material,count);
      const colors=new Float32Array(count*3),style=new Float32Array(count*3);
      const rows=mass.concat(major,minor);
      for(let i=0;i<count;i++){
        const row=rows[i];
        M.fromArray(row);o.setMatrixAt(i,M);
        for(let j=0;j<3;j++){
          colors[i*3+j]=row[16+j];style[3*i+j]=row[19+j];
        }
      }
      o.instanceColor=new T.InstancedBufferAttribute(colors,3);
      g.setAttribute('pattern',new T.InstancedBufferAttribute(style,3));
      o.name='Bend · '+title+' · '+tag;
      const light=mass.length,base=light+major.length;
      o.computeBoundingSphere();
      // The water pass still receives the massing, illuminated windows,
      // stations and train. Only small garden and parapet details drop out.
      o.onBeforeRender=(renderer,scene,camera)=>{
        const p=camera.position;
        const distance=Math.hypot(Math.max(0,Math.abs(p.x-(west?-266:273))-70),
          Math.max(0,Math.abs(p.z+207)-171),Math.max(0,p.y-19));
        const d=distance*(camera.userData.lodScale||1);
        const distant=p.y<0||p.y<12&&d>150;
        o.count=distant?light:d>167?base:count;
      };
      o.onAfterRender=()=>{o.count=count};
      root.add(o);mass.length=major.length=minor.length=0;
    });
    return part;
  }
  const b=batch(new T.BoxGeometry(),'architecture');
  const drum=batch(new T.CylinderGeometry(.5,.5,1,10),'rounds');
  const sprouts=batch(new T.IcosahedronGeometry(.5),'canopies');
  const yAxis=new T.Vector3(0,1,0),dir=new T.Vector3(),Q=new T.Quaternion();
  function beam(a,end,width,c,depth=width,power=0){
    dir.set(end[0]-a[0],end[1]-a[1],end[2]-a[2]);
    const h=dir.length();
    Q.setFromUnitVectors(yAxis,dir.normalize());
    b(.5*(a[0]+end[0]),.5*(a[1]+end[1]-h),.5*(a[2]+end[2]),width,h,depth,c,0,power,Q);
  }
  function tree(x,y,z,size,lit=.3){
    const paint=pick(green),tilt=rnd()*Math.PI,club=size*.62;
    b(x,y,z,.108*size,.75*size,.096*size,0x412d32);
    sprouts(x,y+.327*size,z,.75*size,.844*size,.69*size,paint,leaf,lit,tilt);
    for(const s of signs){
      const t=tilt+.54*s;
      sprouts(x+s*club*.31*Math.cos(t),y+(.274+.11*s)*size,z+s*club*.39*Math.sin(t),
        club,club*1.18,club*.83,pick(green),leaf,lit,t);
    }
  }
  function lamp(x,y,z,hue=sodium,h=3.27){
    b(x,y,z,.159,h,.159,steel);
    b(x,y+h,z,.462,.47,.462,hue,0,1.88);
    b(x,y+h+.458,z,.599,.12,.61,ink);
  }
  function detail(draw){near=true;draw();near=false}
  function finish(){groups.forEach(draw=>draw());groups.length=0}
  return {b,drum,beam,tree,lamp,rnd,pick,G,detail,finish};
}

function railings(k,x,y,z,w,d){
  const {b,detail}=k;
  for(const s of signs){
    b(x+s*(w*.5-.135),y,z,.274,.742,d,tin);
    b(x,y,z+s*(d*.5-.138),w-.54,.739,.278,steel);
    detail(()=>{
      b(x+s*(w*.5-.135),y+.731,z,.298,.083,d,ceramic);
      b(x,y+.735,z+s*(d*.5-.138),w-.54,.087,.281,bronze);
    });
  }
}
function roofGarden(k,x,y,z,w,style){
  const {b,tree,pick,lamp,rnd,detail}=k;
  b(x,y,z,w,.175,5.46,style?0x594040:0x59505c,seam);
  const a=x-.224*w;
  // Vines up a shade frame. An open strip of laths at the back lets
  // light fall through onto the long trestle table.
  for(const s of signs)for(const t of signs)b(a+s*w*.189,y+.154,z+t*1.619,.151,2.58,.148,steel);
  for(const t of signs)b(a,y+2.691,z+t*1.619,w*.426,.184,.217,bronze);
  b(a,y+2.812,z-.56,w*.435,.174,2.874,style?copper:oxide,seam,.133,[.115,0,0]);
  b(a,y+2.556,z+.233,.326*w,.093,.121,milk,0,1.074);
  b(a,y+.165,z,w*.299,.638,.964,plum);
  b(a,y+.795,z,w*.342,.121,1.238,bronze);
  for(const s of signs)b(a,y+.191,z+1.03*s,w*.31,.411,.483,tin);
  detail(()=>{
    for(let i=-3;i<=3;i++)b(a+i*.061*w,y+2.86,z+1.464,.17,.147,1.347,ceramic);
    for(let j=-1;j<=1;j++)b(a+.102*w*j,y+.906,z,.16,.287,.161,pick([copper,ceramic,milk]),0,.21);
  });
  b(x+w*.229,y+.147,z,w*.315,.46,2.17,steel);
  for(let j=0;j<2;j++)tree(x+w*(.16+.139*j),y+.476,z+(rnd()-.5)*.72,1.96+.86*rnd(),.71);
  lamp(x+w*.319,y+.19,z-1.56,sodium,1.122);
}

function roofPlant(k,x,y,z,w,d){
  const {b,drum,detail,pick}=k;
  const c=pick(stone);
  b(x,y,z,w,.24,d,ink);
  b(x,y+.211,z,w-.37,1.341,d-.361,c,vent);
  b(x,y+1.54,z,w-.209,.164,d-.209,tin);
  for(const s of signs){
    drum(x+w*.236*s,y+1.7,z,.427*w,.251,.427*w,steel);
    drum(x+w*.236*s,y+1.928,z,.361*w,.059,.361*w,ink);
  }
  detail(()=>{
    for(let j=0;j<3;j++)b(x-.19*w+.43*j,y+.16,z-d*.5-.627,.199,.24,1.63,bronze);
  });
}

// The street-side stair tower remains readable through the stepped roof
// line, even where a top floor is set far back from the main facade.
function stairs(k,x,y,z,levels,tone){
  const {b,detail}=k;
  const h=3.29*levels+.15;
  b(x,y,z,3.14,h,3.693,tone,loft,.283);
  b(x,y+h,z,3.416,.262,3.916,tin);
  for(const s of signs)b(x+s*1.372,y,z-1.833,.271,h,.342,steel);
  b(x-1.55,y+1.59,z-.742,.208,h-2.24,.267,0xffbf70,0,.423);
  detail(()=>{
    for(let i=1;i<levels;i++)b(x,y+i*3.29,z-.02,3.252,.139,3.822,bronze);
  });
}
function apartments(k,x,z,levels,type,east=false){
  const {b,G,pick,rnd,tree,lamp,detail}=k;
  const w=18.4+rnd()*2.42,d=15.41+1.963*rnd();
  const body=pick(palette),sash=pick(stone),metal=pick([copper,bronze,steel,oxide]);
  const band=pick([ice,milk,sodium,milk]);
  const y=G+.242,first=y+3.59,high=first+levels*3.29;
  const S=type%2?-1:1;
  b(x,G-.06,z,w+2.46,.309,d+3.078,ink);
  b(x,y,z,w-.374,3.596,d-.337,slate,kiosk,.416);
  b(x,first-.291,z,w+1.017,.318,d+.75,steel);
  b(x,first,z,w,high-first,d,body,east?loft:apt,.526);
  b(x,high,z,w+.528,.326,d+.56,sash);
  const deck=high+.323;
  b(x,deck-.21,z-d*.5-.29,w*.49,.124,.14,band,0,.617);
  for(const s of signs){
    b(x+s*(.5*w-.376),first,z-d*.376,.936,high-first,d*.139,metal,vent);
    b(x+s*(.5*w-.376),first,z+d*.232,.936,high-first,d*.115,sash,vent);
    b(x+s*w*.334,first,z-d*.501,.283,high-first,.369,sash);
    b(x+s*w*.281,first-.489,z+d*.5,w*.214,.18,.851,band,0,.29);
  }
  if(type%3!==1){
    // Projecting planted loggias. Clear the front parapet on the roof.
    for(let i=0;i<levels;i++){
      const l=first+3.29*i,xx=x+w*.111*S;
      b(xx,l,z-d*.5-.627,w*.457,.225,1.47,sash);
      b(xx,l+.213,z-d*.5-1.284,w*.451,.876,.158,metal,vent);
      detail(()=>{
        for(const s of signs)b(xx+s*.22*w,l+.21,z-.5*d-.666,.136,.864,1.334,steel);
        b(xx,l+1.06,z-d*.5-1.284,w*.46,.086,.196,ceramic);
      });
    }
  }else{
    // Deep window bays along the garden elevation.
    for(let i=-1;i<=1;i++){
      b(x+w*.5+.286,first,z+d*.265*i,1.037,high-first,2.54,deep,loft,.401);
      b(x+w*.5+.338,high,z+d*.265*i,1.097,.221,2.783,metal);
    }
  }
  const planned=type===4?3:type%3===0?0:1+Math.floor(rnd()*2);
  // The low taxi lane can deviate toward the north side of the avenue
  // when pulling around the player's shuttle at the edge of the park.
  const additional=x< -200&&x> -259&&z< -207&&z> -212?Math.min(1,planned):planned;
  const tx=x+.067*w*S,tz=z+.201*d;
  if(additional){
    b(tx,deck,tz,w*.769,additional*3.29,d*.523,body,loft,.407);
    b(tx,deck+additional*3.29,tz,w*.802,.359,d*.555,metal);
    b(tx,deck+additional*3.29+.336,tz,w*.789,.182,d*.541,steel,seam);
    if(type%2)roofPlant(k,tx,deck+additional*3.29+.518,tz,5.61,2.91);
    else b(tx,deck+additional*3.29+.496,tz,w*.464,1.229,2.962,copper,vent);
  }else{
    roofPlant(k,x+3,deck,z+3.91,5.47,3.47);
    b(x-3.24,deck,z+3.41,4.94,2.616,4.724,deep,loft,.33);
    b(x-3.24,deck+2.615,z+3.41,5.21,.234,5,metal);
  }
  stairs(k,x-S*(w*.5-.424),first,z+d*.265,levels+additional+1,sash);
  railings(k,x,deck,z,w,d);
  if(type%3!==1)roofGarden(k,x,deck,z-.252*d,w*.85,type%2);
  else{
    b(x,deck,z-.234*d,w*.861,.457,2.73,steel);
    for(let j=-2;j<3;j++)tree(x+j*w*.15,deck+.341,z-.234*d,1.924+rnd()*2.21,.486);
    b(x,deck+.31,z-.234*d-1.383,w*.65,.134,.121,sodium,0,.854);
  }
  if(type%2===0){
    b(x+.127*w,first-.58,z-.5*d-.368,w*.562,.257,1.39,metal,seam,0,[-.13,0,0]);
    b(x+.127*w,first-.666,z-.5*d-.927,w*.514,.115,.176,band,0,.69);
  }
  lamp(x+11.772,G,z+7.832,band,3.16);
  tree(x+10.867,G+.194,z-5.411,3.17+rnd()*1.526,.617);
}

// A public court on a covered hall, backed by a stepped spectator stand.
function sports(k,x,z){
  const {b,G,detail,drum,tree}=k;
  const y=G+6.97;
  b(x,G-.13,z,21.28,7.071,16.9,steel,loft,.438);
  b(x,y-.09,z,21.662,.41,17.29,plum);
  b(x,y+.317,z-1.839,19.713,.107,12.06,0x36666a,court);
  for(let j=0;j<4;j++)b(x,y+.308+j*.439,z+4.926+j*.847,16.89,.467,3.431-j*.82,stone[j]);
  for(const s of signs){
    const xx=x+s*9.12;
    b(xx,y+.398,z-1.839,.186,3.713,.201,tin);
    b(xx-s*.46,y+3.495,z-1.839,1.036,.177,.167,steel);
    b(xx-s*.982,y+3.133,z-1.839,.108,1.07,1.687,ceramic);
    drum(xx-s*1.379,y+3.274,z-1.839,.727,.091,.727,oxide);
    for(const t of signs){
      b(x+s*9.941,y+.329,z-1.552+t*6.201,.211,5.343,.23,tin);
      b(x+s*9.941,y+5.603,z-1.552+t*6.201,.62,.385,1.674,milk,0,1.981);
    }
    tree(x+8.49*s,G,z+9.526,3.787,.66);
  }
  railings(k,x,y+.319,z,21.661,17.12);
  detail(()=>{
    for(let i=-4;i<=4;i++)b(x+i*2.63,y+.894,z-8.4,.124,2.221,.13,tin);
    b(x,y+3.113,z-8.4,21.21,.083,.134,steel);
  });
}

function clockhall(k,x,z){
  const {b,drum,beam,G,detail}=k;
  b(x,G,z,21,9-G,17,plum,works,.71);
  b(x,9,z,21.4,.68,17.56,bronze);
  b(x,9.64,z,19.3,3.64,14.37,steel,loft,.59);
  b(x,13.24,z,19.91,.59,14.91,copper,seam);
  b(x,13.78,z,8.91,15.62,8.91,plum,loft,.32);
  for(const s of signs)for(const t of signs){
    b(x+s*4.03,10.17,z+4.03*t,1.27,19.11,1.27,bronze);
    b(x+s*4.11,13.89,z+4.677*t,.157,15.22,.116,sodium,0,.61);
    b(x+s*4.216,29.863,z+4.216*t,1.062,6.623,1.062,bronze,vent);
    b(x+s*4.168,36.237,z+4.168*t,1.59,.884,1.59,tin);
    b(x+s*4.167,37.07,z+4.167*t,.93,.838,.93,bronze);
    b(x+s*4.169,37.898,z+4.169*t,.514,.471,.514,sodium,0,1.031);
    b(x+s*3.724,37.418,z+t*3.739,.229,2.722,.236,bronze);
    beam([x+3.532*s,37.47,z+3.532*t],[x,45.17,z],.307,bronze);
  }
  detail(()=>{
    for(const s of signs){
      for(const i of [-1,0,1]){
        b(x+i*1.781,13.84,z+4.541*s,.165,15.288,.177,bronze);
        b(x+4.541*s,13.84,z+i*1.781,.177,15.288,.165,bronze);
      }
      b(x,28.816,z+4.593*s,6.747,.184,.41,copper);
      b(x+4.593*s,28.816,z,.41,.184,6.747,copper);
      for(const t of signs){
        b(x+s*4.665,30.448,z+t*4.289,.174,5.361,.18,copper);
        b(x+s*4.634,14.371,z+t*4.664,.23,14.474,.218,steel);
      }
      b(x+4.811*s,36.434,z,.125,.115,6.792,sodium,0,.56);
    }
    for(let i=1;i<5;i++)b(x,13.746+i*3.076,z,9.215,.144,9.215,tin);
  });
  b(x,29.13,z,10.11,.761,10.11,steel);
  b(x,29.871,z,9.03,6.614,9.03,copper,dial);
  b(x,36.465,z,9.848,.722,9.848,bronze);
  b(x,37.17,z,8.762,.533,8.762,copper);
  for(let j=0;j<6;j++){
    const r=6.21-j*.873;
    b(x,37.67+j*.911,z,r,.98,r,j===0?milk:copper,0,j===0?.471:0);
  }
  b(x,44.302,z,.884,.717,.884,bronze);
  drum(x,42.9,z,.426,6.29,.426,bronze);
  drum(x,49.08,z,.782,.696,.782,carmine,beacon,2.353);
}
function line(k,root,material){
  const {b,beam,G}=k,x=-235;
  b(x,6.492,-209.8,4.46,.841,346,steel);
  b(x,7.327,-209.8,3.731,.124,346,ink,rail);
  for(const s of signs){
    b(x+s*.82,7.441,-209.8,.162,.151,346,tin);
    b(x+s*2.076,7.287,-209.8,.211,.727,346,bronze);
  }
  for(let i=0;i<13;i++){
    const z=-46.6-i*27.2;
    b(x,G,z,.913,6.42-G,2.347,slate);
    b(x,5.921,z,4.09,.678,2.45,tin);
    for(const s of signs){
      beam([x,3.72,z],[x+1.84*s,6.18,z],.61,steel,1.38);
      b(x+s*2.185,7.37,z,.173,.142,11.5,milk,0,.731);
    }
    if(i!==0&&i!==5&&i!==12)continue;
    const stop=i===0?-49.96:i===12?-369.64:z;
    for(const s of signs){
      b(x+s*3.339,7.058,stop,2.72,.86,25.02,slate);
      b(x+s*2.026,7.867,stop,.157,.095,24.91,sodium,0,1.516);
      for(let j=-2;j<=2;j++){
        b(x+s*4.453,7.81,z+j*4.91,.184,4.236,.281,bronze);
        beam([x+s*4.51,12.01,z+j*4.91],[x,13.28,z+j*4.91],.194,ceramic,.221);
      }
      b(x+s*2.28,12.341,z,4.882,.229,21.42,copper,seam,.287,[0,0,-s*.275]);
      b(x+s*4.559,11.834,z,.24,.237,21.42,milk,0,1.067);
    }
    b(x-5.783,G,z+5.89,2.724,12-G,4.813,tin,loft,.583);
    b(x-5.783,11.949,z+5.89,2.979,.524,5.287,bronze);
  }
  const vehicle=new T.Group();root.add(vehicle);
  vehicle.userData.animated=true;
  const rides=kit(vehicle,material,'interurban',true),coach=rides.b;
  for(let i=-1;i<=1;i++){
    const z=i*8.346;
    coach(x,7.564,z,2.61,1.131,8.06,oxide);
    coach(x,8.688,z,2.678,1.849,8.082,deep,loft,1.768);
    coach(x,10.51,z,2.741,.338,8.158,ceramic);
    coach(x,10.838,z,1.914,.274,4.26,steel,vent);
    for(const s of signs){
      coach(x+1.31*s,8.489,z,.084,.173,7.89,milk,0,1.173);
      coach(x+1.338*s,7.953,z,.099,2.54,1.286,steel,loft,.71);
      coach(x+1.388*s,7.969,z,.045,2.551,.058,bronze);
      coach(x+1.32*s,7.721,z,.079,.137,7.642,steel);
    }
  }
  for(const s of signs)coach(x,8.142,s*12.401,1.891,.239,.105,milk,0,2.08);
  rides.finish();
  return t=>{
    let u=((t%79)+79)%79;
    if(u>39.5)u=79-u;
    const j=u<16.5?0:1,start=j?16.5:0,end=j?39.5:16.5;
    const r=T.MathUtils.clamp((u-start-1)/(end-start-2),0,1);
    vehicle.position.z=(j?-182.6:-49.96)-(j?187.04:132.64)*(.5-.5*Math.cos(Math.PI*r));
  };
}

function foundry(k,x,z,type){
  const {b,G,pick,drum,lamp,rnd,detail}=k;
  const body=pick([0x705148,0x5a4142,0x56484a,0x555563]);
  const w=18.88+rnd()*2.89,d=16.04+rnd()*2.73;
  const h=G+4.82*(type%2===0?2:3);
  b(x,G-.023,z,w+1.49,.322,d+1.61,ink);
  b(x,G+.273,z,w,h-G-.273,d,body,works,.614);
  b(x,h-.476,z,w+.477,.487,d+.503,steel);
  const n=type%2===0?4:3,D=d/n;
  for(let j=0;j<n;j++){
    const zz=z+d*.5-(j+.5)*D;
    // Sawtooth monitors on each roof. Opaque slats meet a vertical,
    // north-facing clerestory. End fascias close the eaves.
    b(x,h+.647,zz,w+.61,.289,Math.hypot(D,1.63),type===1?copper:tin,seam,.045,[Math.atan(1.63/D),0,0]);
    b(x,h,zz-D*.5+.125,w,1.643,.275,deep,loft,.85);
    b(x,h+.983,zz-D*.5-.031,w*.714,.149,.139,type%2?ice:milk,0,.357);
    for(const s of signs){
      b(x+(w*.5-.13)*s,h,zz-.245*D,.233,.85,D*.49,body);
      detail(()=>b(x+s*w*.39,h+.754,zz,.15,.165,Math.hypot(D,1.63),steel,0,0,[Math.atan(1.63/D),0,0]));
    }
  }
  for(const s of signs){
    for(let j=-1;j<=1;j++){
      b(x+j*w*.391,G,z+s*d*.5,.627,h-G,.511,plum);
    }
    b(x-s*4.962,G,z-.5*d-.392,4.88,3.781,.661,steel,vent);
    b(x-s*4.962,G+3.768,z-.5*d-.661,5.394,.273,1.312,bronze);
    b(x-s*4.962,G+3.572,z-.5*d-.832,3.869,.167,.238,sodium,0,.779);
  }
  if(type%3===0){
    const xx=x+w*.291,zz=z+d*.283;
    drum(xx,h,zz,1.972,5.06,1.972,oxide);
    drum(xx,h+4.973,zz,2.125,.472,2.125,tin);
    drum(xx,h+5.427,zz,1.712,.092,1.712,ink);
  }
  lamp(x-10.69,G,z+9.63,milk,4.31);
}

function stacks(k,x,z){
  const {b,drum,G,beam}=k;
  b(x,G,z,22.528,9.53-G,19.28,plum,works,.71);
  b(x,9.497,z,22.884,.527,19.686,tin);
  b(x,9.913,z-4.513,20.58,8.128,8.21,oxide,loft,.533);
  b(x,18.027,z-4.513,20.861,.664,8.746,bronze);
  for(const s of signs){
    const xx=x+s*5.89,t=z-4.243;
    drum(xx,18.657,t,4.841,6.177,4.841,steel);
    drum(xx,24.741,t,3.71,18.569,3.71,oxide);
    for(let j=0;j<5;j++){
      drum(xx,24.726+j*4.232,t,3.994,.618,3.994,j===4?milk:bronze,0,j===4?.774:0);
    }
    drum(xx,43.266,t,4.141,.723,4.141,tin);
    drum(xx,43.945,t,3.311,.105,3.311,ink);
    b(xx,43.977,t-1.752,.572,.712,.529,carmine,beacon,2.67);
    for(const a of signs)b(xx+1.524*a,18.632,t-1.912,.143,23.918,.143,tin);
    if(s===1)for(let j=0;j<3;j++){
      const zz=z+4.61;
      drum(x+(j-1)*6.441,9.991,zz,5.69,6.912,5.69,steel);
      drum(x+(j-1)*6.441,16.493,zz,5.786,.691,5.786,bronze);
      drum(x+(j-1)*6.441,17.163,zz,4.193,.876,4.193,tin);
    }
  }
  for(let j=0;j<2;j++){
    const y=26.31+10.14*j;
    b(x,y,z-4.243,11.48,.627,2.167,tin);
    b(x,y+.791,z-5.23,11.647,.143,.174,ice,0,1.319);
    for(let i=-2;i<=1;i++){
      const a=x+i*2.439;
      beam([a,y,z-5.186],[a+2.44,y+1.623,z-5.186],.16,bronze);
    }
  }
}
function waterTowers(k,x,z){
  const {b,G,drum,beam}=k;
  for(const s of signs){
    const xx=x+5.96*s,y=17.64+s*2.14;
    b(xx,G,z,10.716,5-G,15.96,steel,kiosk,.296);
    for(const a of signs)for(const c of signs){
      b(xx+a*3.294,5,z+c*3.18,.611,y-5,.611,tin);
      beam([xx+a*3.294,5.1,z+c*3.18],[xx-a*3.294,y,z+c*3.18],.245,bronze);
      beam([xx+a*3.294,5.1,z+c*3.18],[xx+a*3.294,y,z-c*3.18],.245,bronze);
    }
    drum(xx,y,z,10.772,.779,10.772,steel);
    drum(xx,y+.738,z,9.448,8.413,9.448,copper);
    for(let j=0;j<4;j++)drum(xx,y+.841+2.513*j,z,9.859,.31,9.859,j===3?ice:bronze,0,j===3?.907:0);
    drum(xx,y+9.091,z,10.294,.429,10.294,tin);
    drum(xx,y+9.493,z,7.9,.622,7.9,steel);
    drum(xx,y+10.085,z,2.523,.792,2.523,bronze);
  }
}
function forecourt(k,x,z){
  const {b,tree,G,lamp,pick}=k;
  b(x,G-.056,z,21.552,.24,19.6,slate);
  b(x,G+.128,z+4.656,18.393,3.792,7.761,steel,kiosk,.685);
  b(x,G+3.903,z+4.656,19.187,.338,8.471,copper,seam,.144);
  for(const s of signs){
    b(x+s*8.489,G+.138,z-4.192,3.176,.363,8.752,ink);
    for(let j=-1;j<=1;j++)tree(x+s*8.489,G+.472,z-4.169+j*3.19,3.8+1.18*k.rnd(),.925);
    lamp(x+s*5.947,G+.139,z-7.359);
    for(let j=0;j<2;j++){
      const u=x+2.921*s,v=z-2.28-4.062*j;
      b(u,G+.159,v,.182,2.428,.182,tin);
      b(u,G+2.476,v,3.36,.203,3.452,pick([oxide,bronze,deep]));
      b(u,G+2.67,v,2.39,.26,2.43,bronze);
      b(u,G+.91,v,1.779,.148,1.82,milk,0,.313);
      for(const a of signs)b(u+a*1.31,G+.164,v,.472,.58,1.883,plum);
    }
  }
}
function street(k,x,z,n,hue){
  const {b,G,pick,rnd,lamp,detail,drum}=k;
  for(let j=0;j<n;j++){
    const t=z-j*27.2;
    lamp(x-3.427,G,t,hue,4.91);
    if(j%3===1)continue;
    const s=j%2?1:-1,xx=x+s*1.564,v=t+3.961+rnd()*5.213;
    const paint=pick(stone);
    b(xx,G+.194,v,1.762,.751,4.482,paint);
    b(xx,G+.93,v,1.534,.589,2.338,deep,crystal);
    b(xx,G+1.49,v,1.568,.098,2.361,paint);
    for(const side of signs){
      b(xx,G+.61,v+side*2.237,1.328,.169,.162,side===s?milk:carmine,0,1.326);
      detail(()=>{
        b(xx,G+1.121,v+side*1.443,1.531,.154,.946,deep,crystal,0,[side*.746,0,0]);
        b(xx+side*.771,G+.914,v,.121,.61,.133,tin);
        for(const t of signs)drum(xx+side*.838,G+.21,v+t*1.413,.711,.201,.711,ink,0,0,[0,0,1.571]);
      });
    }
  }
}
function bridge(k,x,y,z,hue){
  const {b,beam}=k;
  b(x,y,z,15.917,.613,3.961,steel);
  b(x,y+.585,z,15.915,3.18,3.14,deep,loft,.631);
  b(x,y+3.726,z,15.922,.463,3.876,copper,seam,.127);
  for(const s of signs){
    b(x,y+.397,z+s*1.921,15.914,.156,.193,hue,0,.689);
    for(let j=-2;j<2;j++)beam([x+3.382*j,y+.514,z+1.767*s],[x+3.382*(j+1),y+3.789,z+1.767*s],.247,bronze);
  }
}
const parkRows=['2c231f23c22f3','s34f4t24f454s','45c36f357s354','---47645f6343'];
const dockRows=['-1f-2s-3s-','s2s3s3f4ws','sws4f2s25f','--342pss4s','--s3f-2s3f'];
function westSide(k){
  const rows=parkRows;
  for(let i=0;i<4;i++)for(let j=0;j<13;j++){
    const x=-219.5-i*31,z=-46.6-j*27.2,c=rows[i][j];
    if(c==='-')continue;
    if(c==='c')sports(k,x,z);
    else if(c==='f')forecourt(k,x,z);
    else if(c==='t')clockhall(k,x,z);
    else if(c==='s')foundry(k,x,z,j%2);
    else apartments(k,x,z,Number(c),(i*2+j*3+Math.floor(k.rnd()*3))%5);
  }
  for(const x of [-204,-266,-297])street(k,x,-46.6,13,x===-266?ice:sodium);
  bridge(k,-266,8.75,-46.6-27.2*4,milk);
  bridge(k,-297,7.5,-46.6-27.2*6,ice);
}
function eastSide(k){
  const rows=dockRows;
  for(let i=0;i<5;i++)for(let j=0;j<10;j++){
    const x=209+32*i,z=-52-j*31,c=rows[i][j];
    if(c==='-')continue;
    if(c==='f')forecourt(k,x,z);
    else if(c==='p')stacks(k,x,z);
    else if(c==='w')waterTowers(k,x,z);
    else if(c==='s')foundry(k,x,z,(j+2*i)%4);
    else apartments(k,x,z,Number(c),(i*3+j)%5,true);
  }
  for(const x of [225,257,289])street(k,x,-53,11,x===257?ice:milk);
  bridge(k,257,8.191,-145,ice);
}
// Paint onto the banks' existing pavement instead of another transparent
// layer: contact shadows and lamps share the intersections in both views.
export function riverPaving(floor){
  const {shadow,light,rect}=floor;
  for(const side of signs){
    const west=side<0,rows=west?parkRows:dockRows;
    rows.forEach((row,i)=>{
      for(let j=0;j<row.length;j++){
        if(row[j]==='-')continue;
        const x=west?-219.5-i*31:209+i*32,z=west?-46.6-j*27.2:-52-j*31;
        shadow(x,z,22,18.7);
        if(row[j]==='f')light(x,z-5,9.8,'#815038');
        else light(x+4,z-9.61,4.517,'#66412f',.62);
      }
    });
    const lanes=west?[-204,-266,-297]:[225,257,289];
    for(const x of lanes)for(let j=0;j<(west?13:11);j++){
      const z=(west?-46.6:-53)-27.2*j;
      light(x-1.68,z,6.715,x===-266||x===257?'#385a7c':'#836041',1.16);
      if(west&&j>0&&j%3===1){
        for(let i=-2;i<=2;i++)rect(x+i*1.031,z+8.97,.462,2.221,'#80766b');
      }
    }
  }
  for(const z of [-46.6,-182.6,-373])light(-235,z,8.912,'#94603d',1.71);
}
export function buildRiverWards(parent,clock){
  const material=bendMaterial(clock);
  const west=new T.Group(),east=new T.Group();
  west.name='Fallow · clock line';east.name='Lunar works · foundry';
  parent.add(west,east);
  const a=kit(west,material,'west terraces',true),b=kit(east,material,'foundry',false);
  westSide(a);eastSide(b);
  const ride=line(a,west,material);
  a.finish();b.finish();
  return t=>ride(t);
}

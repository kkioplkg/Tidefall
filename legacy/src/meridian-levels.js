// Downtown podiums. A level has one constant footprint from slab to slab.
// All differences between adjacent footprints are real terraces / transfers.
import {waterline} from './downtown-decks.js';
const X=-151,H=4.6,pi=Math.PI,S=[-1,1];
const iron=0x202839,graphite=0x151927,stone=0x574456,brass=0xb88954,
      bright=0xffdc9f,light=0xffeed9,blue=0x85d5ed,bronze=0x8b5440,
      linen=0xdac3a8,moss=0x508372,rust=0x8f4937;
const tint=[bright,blue,light];
const floorCounts=[5,2,5,2,2,2,3,2,2];
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a));

function storey(gate,n,k){
  let [x,z,w,d,h,type]=gate;
  let cx=(type===1?.095:.045)*w,cz=d*.14;
  if(k<0)return {x,z,w,d,cx,cz};
  switch(n){
    case 0:
      if(k>1){w-=3.6;d-=2.1;x-=.75;z-=.55}
      if(k===4){w-=3.7;d-=1.8;x+=.93;z-=.75}
      cx=1.51;cz=1.51;break;
    case 1:
      if(k===0){d+=.72;z+=.36}else{w-=3.23;d-=2.;z-=.68}
      cx=2;cz=2;break;
    case 2:
      if(k>=2){w-=2.82;d-=2.3;x+=1.31;z-=1.02}
      if(k>=4){w-=3.9;d-=1.4;x-=1.72;z-=.44}
      cx=.87;cz=.87;break;
    case 3:
      if(k===1){w-=3.88;d-=2.71;x-=.67;z-=1.19}
      cx=1.36;cz=1.36;break;
    case 4:
      if(k===1){d-=2.65;z-=1.036}
      cx=1.21;cz=1.21;break;
    case 5:
      if(k===1){w-=3.64;d-=2.1;x+=1.366;z+=.929}
      cx=2;cz=1.55;break;
    case 6:
      if(k===2){d-=2.192;w-=1.977;z+=1.031}
      cx=.861;cz=.861;break;
    case 7:
      if(k===0){d+=.76;z-=.38}
      if(k===1){w-=1.64;d-=1.29;z+=.38}
      cx=2.26;cz=1.79;break;
    case 8:
      if(k===1){w-=2.48;x+=.45}
      cx=.92;cz=.92;break;
  }
  return {x,z,w,d,cx,cz};
}

function footprint(o,y,over=0){
  const {x,z,cx,cz}=o,w=o.w*.5+over,d=o.d*.5+over;
  return [[x-w+cx,y,z+d],[x+w-cx,y,z+d],[x+w,y,z+d-cz],[x+w,y,z-d+cz],
          [x+w-cx,y,z-d],[x-w+cx,y,z-d],[x-w,y,z-d+cz],[x-w,y,z+d-cz]];
}

function plate(forms,o,y,over=.21,rimOnly=false){
  const upper=footprint(o,y+.133,over),lower=footprint(o,y-.134,over);
  for(let k=0;k<8;k++){
    const j=(k+1)%8;
    forms.face(lower[k],lower[j],upper[j],upper[k],9);
    if(rimOnly)continue;
    forms.face(upper[k],upper[j],[o.x,upper[k][1],o.z],[o.x,upper[k][1],o.z],9);
    forms.face(lower[k],lower[j],[o.x,lower[k][1],o.z],[o.x,lower[k][1],o.z],9);
  }
}

// A small workshop, a living room, a reading nook, a meeting room and
// an office at closing time. No billboard or interior-mapping shader here.
function room(f,district,o,front,bottom,h,count,n,k,crew){
  const {glass,lights}=district;
  const {box,rod,item,beam}=f;
  const wide=o.w-2*o.cx,span=wide/count,depth=4.84;
  const edge=o.z+front*o.d*.5,y=bottom+.145;
  function add(u,v,d,w,t,l,c,e=0,m=2,r=null){box(o.x+u*front,y+v,edge-front*d,w,t,l,c,e,m,r)}
  function pole(u,v,d,r,t,c,e=0,m=2,shape='rod'){rod(o.x+u*front,y+v,edge-front*d,r,t,c,e,m,null,shape)}
  function seat(u,d,tone,up=false){
    add(u,.432,d,.65,.149,.62,tone,.0,1);
    add(u,.817,d+(up?1:-1)*.293,.651,.678,.105,tone,.0,1,[(up?-1:1)*front*.122,0,0]);
    pole(u,.203,d,.059,.4,brass);
    pole(u,.053,d,.225,.057,iron);
    for(let s of S)add(u+s*.335,.644,d,.051,.075,.48,brass);
  }
  function lightStand(u,d,lightColor){
    pole(u,.042,d,.231,.074,brass);
    pole(u,.873,d,.024,1.671,brass);
    pole(u,1.737,d,.291,.521,lightColor,1.33,2,'vent');
    pole(u,1.493,d,.297,.042,brass);
    pole(u,2.011,d,.263,.037,brass);
  }
  function twig(u,d,l){
    pole(u,.231,d,.244,.455,bronze,.12,2,'vent');
    pole(u,.96,d,.038,1.17,brass);
    for(let j=0;j<7;j++){
      const z=Math.sin(j*2.31),x=Math.cos(j*2.31);
      item('vent',o.x+front*u+x*.139,y+l+.11*j,edge-front*d+.173*z,
        .149,.631,.165,j%2===0?moss:0x6e8958,.12,0,[z*.977,.1,-x*.977]);
    }
  }
  function monitor(u,d,v,col,width=.87){
    add(u,v+.254,d,.073,.558,.107,iron);
    add(u,v+.487,d,width,.535,.076,graphite);
    add(u,v+.487,d-.047,width-.059,.486,.023,col,.283);
    for(let j=-1;j<=1;j++)add(u-.163+j*.054,v+.5+j*.104,d-.064,width*.362,.028,.012,col,.88);
    add(u,v+.043,d-.244,.541,.043,.17,slate);
  }
  const slate=0x4f5b69;
  add(0,h-.341,depth*.5,wide,.113,depth,iron);
  for(const s of S)add(s*(wide*.5-.081),h*.46,depth*.51,.14,h-.221,depth+.16,iron);
  for(let j=0;j<count;j++){
    const u=(j+.5-count*.5)*span;
    const id=n*13+k*7+j*5;
    const mode=(n+k*2+j*3)%5;
    const isOn=(id%7)!==1&&(id%9)!==2;
    const warm=mode===1||mode===2||n===5||n===6;
    const wall=warm?0x9a674b:0x486179;
    const off=warm?0x876851:0x405677;
    const day=warm?bright:blue;
    const night=warm?0xf6b176:0x91bfea;
    const bay=span*.5;
    add(u,h*.476,depth,span,.96*h,.187,isOn?wall:iron,isOn?.392:0,1);
    const yaw=front===1?0:pi;
    add(u,.022,depth*.5,span,.071,depth,warm?0x895d48:0x435473,.0,warm?1:3);
    glass.panel(o.x+u*front,y+h*.454,edge,span-.053,h-.301,yaw,warm?bright:blue);
    if(j>0&&((id%2)===0||!isOn)){
      add(u-bay,h*.469,depth*.526,.118,h-.169,depth*.961,wall,.106,1);
      add(u-bay,.955,1.691,.141,1.88,2.69,stone);
    }
    if(!isOn){
      // Most blinds leave part of the lower pane clear.
      const extent=1.24+(id%5)*.29;
      add(u,h-.422-extent*.5,.274,span-.29,extent,.039,off,.125,1);
      for(let l=1;l<10;l++)add(u,h-.432-extent*l/10,.211,span-.245,.041,.116,slate);
      add(u,1.04,2.27,span-.61,.094,.73,brass);
      for(const s of S)add(u+s*(bay-.498),.536,2.27,.113,1.026,.63,iron);
      add(u+.31,1.39,2.25,.823,.583,.07,iron);
      seat(u+.14,2.992,0x494c63,true);
      continue;
    }
    // Actual suspended lighting, with adjustable cable drop and baffles.
    if(warm&&(j+k)%2===0){
      const drop=.32+(id%3)*.155,shade=h-.423-drop;
      pole(u,shade+drop*.5,1.371,.022,drop,bronze);
      pole(u,shade,1.371,.322,.206,brass,.18,4,'vent');
      pole(u,shade-.131,1.371,.299,.123,bright,1.88);
      pole(u,shade-.201,1.371,.231,.051,light,2.57);
      lights.push([o.x+u*front,y+shade-.27,edge-front*1.371,1]);
    }else{
      const v=h-.613;
      for(let s of S)add(u+s*.703,v+.103,1.041,.024,.253,.028,slate);
      add(u,v,1.041,Math.min(2.14,span-.56),.103,.302,slate);
      add(u,v-.059,1.041,Math.min(2.03,span-.68),.032,.255,day,1.97);
      add(u,v+.182,3.82,span-.72,.054,.132,night,.88);
      lights.push([o.x+u*front,y+v-.16,edge-front*1.041,warm?.76:-.83]);
    }
    if(mode===1||mode===2){
      // An inset rug with a sewn double border. Each home uses a different
      // fabric; its nearby pendant is also used for real falloff below.
      add(u,.066,1.847,span-.581,.017,2.813,id%2?0x77504e:0x3d6471,0,1);
      for(let s of S){
        add(u,.076,1.847+s*1.295,span-.71,.009,.036,linen,.29);
        add(u+s*(bay-.393),.076,1.847,.03,.009,2.61,linen,.29);
      }
    }
    if(mode===0){
      // Flight desks.
      add(u,.79,1.673,span-.83,.103,.987,0x955e43,0,1);
      for(let s of S)add(u+s*(bay-.57),.421,1.69,.113,.845,.833,iron);
      monitor(u-.38,1.82,.841,blue,.911);
      monitor(u+.558,1.841,.841,blue,.84);
      seat(u-.17,2.621,slate,true);
      pole(u+bay-.67,1.01,1.353,.079,.279,linen);
      add(u,1.271,4.358,span-.659,2.49,.568,iron);
      for(let k=0;k<3;k++){
        add(u,1.077+k*.515,4.056,span-.604,.071,.693,brass);
        for(let j=0;j<4;j++)add(u-.573+j*.322,1.292+k*.515,4.01,.225,.352,.315,[moss,linen,rust,slate][(j+k)%4],.28,1);
      }
    }else if(mode===1){
      // A settee, low tea table, curtains and reading lamp.
      const len=span*.595;
      add(u-.211,.353,2.03,len,.494,.925,0x884736,.36,1);
      add(u-.211,.838,2.42,len,.769,.196,0x9e6958,.21,1);
      for(let s of S){
        add(u-.211+s*(len*.5-.115),.728,2.01,.219,.608,.991,0x724446,.26,1);
        add(u-.21+s*len*.234,.853,2.171,.49,.48,.274,s===1?linen:0xba8b64,.38,1,[.192,0,s*.213]);
      }
      pole(u,.219,.964,.055,.402,brass);
      pole(u,.434,.964,.476,.054,bronze,.12);
      pole(u+.174,.537,.927,.061,.151,linen,.35);
      lightStand(u+bay-.473,1.482,bright);
      add(u,1.874,4.701,1.622,1.235,.084,brass);
      for(let i=0;i<7;i++)add(u-.575+i*.186,1.893,4.634,.131,.475+.408*Math.sin(i+j),.082,i%3?linen:rust,.39);
      for(let j=0;j<4;j++)add(u-bay+.149+j*.103,h*.443,.442+j%2*.058,.116,h-.405,.11,linen,.24+j%2*.12,1);
    }else if(mode===2){
      // Residential dining corner with a tall planter and crockery.
      pole(u,.379,1.705,.097,.743,brass);
      pole(u,.76,1.705,.776,.089,0xbb8959,.165);
      for(let s of S){
        pole(u+s*.321,.891,1.683,.069,.176,linen,.46);
        seat(u+s*.88,2.21,rust,true);
      }
      add(u,1.056,4.308,span-.623,2.093,.56,0x67443b,.27,1);
      for(let i=0;i<5;i++){
        const x=u-.849+i*.412;
        add(x,1.693,4.016,.383,.612,.113,0xb48159,.16,1);
        add(x+.119,1.677,3.943,.024,.169,.041,brass,.42);
      }
      add(u,1.264,3.98,span-.591,.061,.121,bright,.97);
      add(u,1.016,3.89,span-.641,.051,.429,brass,.23,1);
      for(let k=0;k<3;k++)pole(u-.716+k*.145,1.117,3.786,.055,.142,linen,.43);
      pole(u, .817,1.705,.249,.028,linen,.331);
      pole(u-.044,.883,1.714,.096,.102,0xe5874e,.311);
      twig(u-bay+.379,.923,.88);
    }else if(mode===3){
      add(u,.85,2.021,span-.63,.133,1.663,bronze,.22,1);
      for(let x of S){
        add(u+x*.963,.421,2.001,.145,.879,.984,iron);
        seat(u+x*.727,1.031,slate);
        seat(u+x*.741,3.207,slate,true);
        pole(u+x*.581,1.043,2.169,.077,.269,linen,.33);
      }
      add(u,1.682,4.629,2.46,1.463,.082,iron);
      for(let l=0;l<7;l++){
        const h=.23+.438*(1+Math.cos(l*1.22+id));
        add(u-.924+l*.305,1.085+h*.5,4.561,.163,h,.039,l%3?blue:bright,.69);
      }
    }else{
      // A taller work bench near the glazing with equipment and an anglepoise.
      add(u,1.057,1.391,span-.441,.127,.912,brass,.24,4);
      add(u+.78,.551,1.401,.594,1.024,.854,slate);
      add(u-.813,.541,1.401,.134,.974,.824,iron);
      monitor(u+.396,1.475,1.121,night,.989);
      for(let i=0;i<4;i++)add(u-.74+i*.133,1.29+i*.027,1.363,.093,.394+i*.054,.221,i%2?linen:bronze,.54,1);
      pole(u-bay+.409,1.474,1.572,.029,.783,brass);
      add(u-bay+.614,1.887,1.572,.461,.056,.05,brass);
      pole(u-bay+.819,1.817,1.572,.121,.112,day,1.39);
      twig(u+bay-.352,2.772,.65);
    }
    // Sitting metadata is advisory only. Routes remain on the ground level.
    if(crew&&k===0&&mode===1)crew.push({
      x:o.x+front*(u-.211),y:y+.6,z:edge-front*1.994,yaw:front===1?0:pi,
      purpose:'sofa',building:n
    });
  }
}


export function tower(f,detail,forms,district,gate,n,crew){
  const {box,beam}=f;
  const [x,z,w,d,h,kind]=gate;
  const front=z< -420?1:-1,facade=front===1?0:4;
  const amount=floorCounts[n],height=clamp((h-5.29)/amount,3.36,4.16);
  const ledges=[];
  const beamColor=[0x5a4540,0x2f3d51,0x4f4a56][kind];
  const zone=Math.floor((x+223)/58);
  detail.cluster('Downtown · suites '+zone,82);
  let previous=null;
  for(let k=-1;k<amount;k++){
    const o=storey(gate,n,k),y=k<0?H+.176:H+5.29+k*height;
    const crown=k===amount-1,end=k<0?H+5.29:y+height;
    const lo=footprint(o,y),hi=footprint(o,end);
    const change=previous&&(previous.w!==o.w||previous.d!==o.d);
    const bays=Math.max(2,Math.round((o.w-2*o.cx)/4.38));
    const c=tint[k===amount-1?kind:0];
    for(let s=0;s<8;s++){
      const j=(s+1)%8;
      const a=lo[s],b=lo[j],u=hi[s],v=hi[j];
      const live=k===1&&(n===7||(n===2&&s===facade));
      forms.face(a,b,v,u,kind+(s===facade||live?4:0));
      beam(a,u,s===facade?.128:.101,beamColor,0,2,'cube');
      beam(u,v,k<0?.141:.11,beamColor,0,2,'cube');
      const dx=v[0]-u[0],dz=v[2]-u[2],length=Math.hypot(dx,dz);
      const outwardX=-dz/length,outwardZ=dx/length;
      const pt=(t,y,r)=>[u[0]+dx*t+outwardX*r,y,u[2]+dz*t+outwardZ*r];
      if(k>=0&&!live){
        const count=s===facade?bays:Math.max(1,Math.round(length/3.83));
        beam(pt(0,y+.23,.154),pt(1,y+.23,.154),.072,iron,0,2,'cube');
        for(let i=0;i<count;i++){
          const t=i/count;
          const r=(n===1||n===5||n===4)?.112:.086;
          beam(pt(t,y+.17,.123),pt(t,end-.11,.123),r,brass,0,4,'cube');
          detail.beam(pt(t,y+.14,.136),pt(t,y+.448,.136),r+.042,beamColor,0,2,'cube');
          detail.beam(pt(t,end-.45,.136),pt(t,end-.16,.136),r+.042,beamColor,0,2,'cube');
          if(length/count>2.22){
            const half=(i+.5)/count;
            detail.beam(pt(half,y+.14,.051),pt(half,end-.13,.051),.033,iron,0,2,'cube');
          }
          if(s===facade&&n%3!==2){
            const m=pt(t,y+.32,.254);
            detail.box(m[0],m[1]+.125,m[2],.071,.211,.069,k%2===0?bright:brass,k%2===0?.74:.18);
          }
        }
        if(s===facade||s%2===0)detail.beam(pt(0,end-.461,.084),pt(1,end-.461,.084),.034,brass,0,4,'cube');
      }
      if(k<0||crown||change||n===1||n===6){
        beam(pt(0,end-.185,.213),pt(1,end-.185,.213),crown?.034:.022,c,crown?.73:.48,4,'cube');
      }
      if(crown){
        beam(pt(0,end+.214,.11),pt(1,end+.214,.11),.197,beamColor,0,2,'cube');
        detail.beam(pt(0,end+.397,.135),pt(1,end+.397,.135),.035,brass,0,4,'cube');
      }
    }
    plate(forms,o,end,.21,crown);
    if(k>=0){
      // A cantilever bears on the older column line. No façade between
      // these two elevations leans or twists.
      const edge=o.z+front*o.d*.5,prior=previous.z+front*previous.d*.5;
      const delta=(prior-edge)*front;
      if(delta<-.1){
        const run=o.w-2*o.cx;
        box(o.x,y,(prior+edge)/2,run,.38,Math.abs(delta)+.27,beamColor);
        for(let i=0;i<=bays;i++){
          const u=o.x+(i/bays-.5)*run;
          detail.beam([u,y-.62,prior],[u,y-.141,edge],.083,brass,0,4,'cube');
        }
      }else if(delta>.72&&!(n===7&&k===1)){
        const spread=previous.w-2*previous.cx;
        const rail=prior-front*.06;
        if(n!==6)ledges.push({x:previous.x,y,rail,spread,delta});
        detail.box(previous.x,y+1.082,rail,spread,.073,.073,brass,0,4);
        detail.box(previous.x,y+.313,rail,spread,.21,.164,iron,0,2);
        district.glass.panel(previous.x,y+.687,rail,spread,.763,front===1?0:pi,blue);
        for(let j=0;j<=bays*2;j++){
          const u=previous.x+(j/(bays*2)-.5)*spread;
          detail.box(u,y+.626,rail,.069,.867,.077,brass,0,4);
        }
        for(let side of S){
          const u=previous.x+side*(spread*.5-1.66);
          detail.box(u,y+.42,rail-.441*front,2.541,.477,.673,stone,0,3);
          for(let j=0;j<10;j++){
            detail.item('vent',u-.981+j*.21,y+.782,rail-.448*front,.27,.391+.284*((j*7)%5)*.25,.269,
              j%3?moss:0x668b74,.24,1,[0,0,.11*Math.sin(j*1.73)]);
          }
        }
      }
      if(k!==1||(n!==2&&n!==7))room(detail,district,o,front,y,height,bays,n,k,crew);
    }
    if(crown)waterline(f.root,forms,o,end,n,front,floorCounts.length,ledges);
    previous=o;
  }
}


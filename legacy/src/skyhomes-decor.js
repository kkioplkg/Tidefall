// All dimensions in metres. Local +Z looks out through the window.
export {palm,pendant,spot,chair,sofa,shelf,stairs,mug,curtain};
const TAU=Math.PI*2,PI=Math.PI,side=[-1,1];
const brass=0xc18c52,iron=0x292436,black=0x171524,ivory=0xf6d9ae,wood=0x8a513b;
const cream=0xffdda4,amber=0xff9349,ice=0x68dffe,sea=0x286559,sienna=0xad4937;
const spines=[0xa65546,0x50626a,0x997967,0x493d49,0xbd905c,0x5f4542,0x345266];
const off=([x,y,z],a,b,c)=>[x+a,y+b,z+c];
function palm({leaf,rod,detail},x,y,z,s=1,color=0xc98863){
  rod([x,y,z],[x,y+.46*s,z],.237*s,color,0,0,.301*s,12);
  rod([x,y+.443*s,z],[x,y+.49*s,z],.313*s,color,0,0,.313*s,12);
  rod([x,y+.489*s,z],[x,y+.508*s,z],.276*s,0x28171a);
  for(let j=0;j<7;j++){
    const a=j*2.4+x,dx=Math.cos(a)*.34*s,dz=Math.sin(a)*.34*s;
    const h=(.87+.16*j)*s;
    rod([x,y+.44*s,z],[x+dx,y+h,z+dz],.014*s,0x2d583a,2);
    leaf(x+dx,y+h,z+dz,.142*s,.401*s,.085*s,j%2?0x458264:0x59a871,2,.079,[.51,a,-.74]);
    if(j%2===0)detail(()=>leaf(x+dx*.37,y+h-.17*s,z+dz*.37,.096*s,.271*s,.062*s,0x71924d,2,.061,[.29,-a,.69]));
  }
}
function pendant({h,rod,orb,ring},x,y,z,r){
  rod([x,h,z],[x,y,z],.012,black);
  rod([x,y+.11,z],[x,y-.08,z],r*.19,brass,8,0,r);
  ring(x,y-.085,z,r,.014,brass,0,[PI/2,0,0]);
  orb(x,y-.105,z,r*.48,r*.27,r*.48,cream,0,2.27);
}
function spot({rod,disk,orb},x,y,z,h=1.61){
  disk(x,y+.028,z,.233,.056,iron,8);
  rod([x,y,z],[x,y+h,z],.022,brass);
  rod([x,y+h-.198,z],[x,y+h+.14,z],.284,cream,2,.836,.208,16);
  orb(x,y+h-.221,z,.127,.081,.127,ivory,0,1.826);
}
function chair({b,soft},x,y,z,w=.54,color=0xb35344){
  for(const s of side)for(const n of side)b(x+s*.34*w,y+.19,z+.163*n,.049,.38,.042,iron,8);
  soft(x,y+.411,z,w,.117,.52,color,.047);
  soft(x,y+.664,z-.244,w-.017,.546,.128,color,.052,[-.075,0,0]);
}
function sofa({b,soft,detail},x,y,z,w,col=0xbd573d){
  b(x,y+.113,z,w-.34,.226,.621,black,1);
  soft(x,y+.248,z,w,.276,.937,col,.124);
  soft(x,y+.552,z-.393,w-.043,.738,.232,col,.132,[-.111,0,0]);
  const count=Math.ceil(w/1.56),unit=(w-.313)/count;
  for(let j=0;j<count;j++)soft(x+(j+.5-count*.5)*unit,y+.371,z+.074,unit-.008,.17,.733,col);
  for(const s of side){
    soft(x+s*(w/2-.085),y+.49,z,.177,.357,.919,col);
    detail(()=>soft(x+s*(w/2-.48),y+.628,z+.014,.456,.42,.171,s<0?0x368588:0xe7b56c,.08,[-.21,.12,-.22*s]));
  }
}
function shelf({b,detail},x,y,z,w,height,rows=5,open=false){
  if(!open)b(x,y+height*.5,z-.167,w,height,.039,0x38212a,1);
  for(const s of side)b(x+s*(w*.5-.028),y+height*.5,z,.064,height,.371,wood,1);
  const bays=Math.ceil(w/1.43);
  for(let i=1;i<bays;i++)b(x+w*(i/bays-.5),y+height*.5,z+.029,.047,height,.363,wood,1);
  const span=height/rows;
  for(let j=0;j<=rows;j++){
    const Y=y+j*span;
    b(x,Y,z,w,.053,.394,wood,1);
    if(j===rows)break;
    if(j%2===0)b(x,Y+span-.052,z+.145,w-.178,.026,.028,amber,0,.73);
    detail(()=>{
      let u=-w*.5+.08,k=0;
      while(u<w*.5-.198){
        const r=.5+.5*Math.sin(j*45.28+k*1.91+x);
        const t=.062+.059*r;
        const h=(.49+.32*r)*span;
        if(k%11!==3){
          b(x+u+t*.5,Y+.031+h*.5,z+.012,t,h,.241,spines[(j*5+k)%7],2);
          if(k%3===0)b(x+u+t*.5,Y+.007+h*.88,z+.134,t*.92,.023,.008,ivory);
          if(open)b(x+u+t*.5,Y+.031+h*.5,z-.11,t*.82,h-.023,.009,0xc3905e,2);
        }
        u+=t+.01;k++;
      }
    });
  }
}
function stairs({b,rod},x,z,top,count=15){
  const depth=3.93/count,h=top/count;
  const left=x-.429;
  for(let j=0;j<count;j++){
    b(x,h*(j+1)-.049,z-j*depth,.925,.09,depth+.016,0x915843,1);
    if(j%2===0)rod([left,h*(j+1),z-j*depth],[left,h*(j+1)+.881,z-j*depth],.021,iron);
  }
  for(const s of side)rod([x+s*.349,0,z],[x+s*.349,top-h*.58,z-3.93],.076,iron);
  rod([left,h+.881,z],[left,h+.881+top,z-3.93],.036,brass);
}
function mug({disk,ring},x,y,z,c=ivory){
  disk(x,y+.064,z,.062,.128,c,0);
  disk(x,y+.129,z,.053,.004,0x29131a);
  ring(x+.064,y+.07,z,.036,.009,c);
}
function curtain({rod,b,detail},x,y,z,h,w,c){
  rod([x-w/2-.05,y+h,z],[x+w/2+.05,y+h,z],.041,iron);
  b(x,y+h*.506,z-.069,w,h*.97,.146,c,2);
  detail(()=>{
    const n=Math.round(w/.13);
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5);
      rod([u,y+.053,z],[u,y+h-.012,z],w/n*.619,c,2,0,w/n*.437);
    }
  });
}
function telescope({rod,disk,orb,detail},x,z){
  const head=[x,1.32,z],bronze=0xd0955f;
  for(let j=0;j<3;j++){
    const a=TAU*j/3+.61;
    const foot=[x+.63*Math.sin(a),.061,z+.63*Math.cos(a)];
    rod(head,foot,.038,bronze,8,0,.026);
    rod(foot,off(foot,0,-.06,0),.065,black);
    const p=off(head,.259*Math.sin(a),-.51,.259*Math.cos(a));
    rod(p,[x,.718,z],.018,iron);
  }
  disk(x,1.347,z,.119,.171,black);
  orb(x,1.432,z,.147,.128,.147,bronze,8);
  const p=t=>[x+.74*t,1.59+.37*t,z+.571*t];
  for(const [u,v,r,c] of [[-.82,-.61,.047,black],[-.62,-.38,.082,brass],
    [-.392,.717,.129,0xe1ccb4],[.697,.92,.166,black],[.916,.95,.165,brass],[.95,.961,.129,0x2f6e91]]){
    rod(p(u),p(v),r,c,8,c===0x2f6e91?.34:0,r,16);
  }
  for(const t of [-.30,.03,.41,.745])rod(p(t),p(t+.044),.154,iron);
  detail(()=>{
    rod(off(p(-.19),0,.19,0),off(p(.14),0,.19,0),.039,iron);
    rod(p(.02),off(p(.02),0,.19,0),.021,brass);
  });
}

export function observatory(A){
  const {b,soft,orb,rod,disk,ring,lamp,shade,resident,bind,w,h,d,detail}=A;
  lamp(-4.33,2.87,-1.31,0xffbc73,2.22,1.41);
  lamp(-2.19,3.16,-4.65,0x59d0ff,2.36,2.56);
  lamp(2.66,2.23,-2.76,0xff9844,2.07,1.78);
  lamp(4.59,4.13,-3.59,0xff9853,2.11,1.61);
  lamp(-5.19,1.03,-3.94,0xffb570,1.43,1.43);
  lamp(1.22,4.73,-1.98,0x7fd8ff,1.35,2.22);
  // Backlit brass star atlas with moving orbital elements.
  b(-2.23,3.21,-d+.089,4.98,4.94,.15,brass,8);
  b(-2.23,3.21,-d+.179,4.85,4.81,.044,0x428ead,4);
  b(-2.23,.57,-d+.331,5.08,1.14,.58,wood,1);
  b(-2.23,1.16,-d+.342,5.14,.084,.64,iron);
  for(let j=0;j<6;j++)b(-4.33+.846*j,.59,-d+.65,.808,.949,.056,0x543236,1);
  // A loft supported by the shelving core and the end wall, with a daybed above.
  // Leave enough headroom for the stair flight and the rear landing.
  b(3.19,2.966,-3.345,5.04,.224,4.371,wood,1);
  b(6.48,2.966,-5.028,1.54,.224,1.005,wood,1);
  b(3.19,2.821,-1.19,5.05,.121,.193,iron);
  b(3.19,2.78,-1.196,4.97,.058,.071,amber,0,1.47);
  b(.818,1.451,-1.337,.198,2.904,.223,iron,8);
  for(let j=0;j<=7;j++)b(.77+.689*j,3.563,-1.198,.048,.959,.047,iron,8);
  b(3.165,4.04,-1.198,4.84,.057,.061,brass,8);
  b(3.165,3.686,-1.198,4.84,.033,.044,iron);
  for(let i=1;i<=5;i++)b(5.593,3.563,-1.198-.648*i,.047,.959,.047,iron,8);
  b(5.593,4.04,-2.818,.061,.057,3.31,brass,8);
  b(5.593,3.686,-2.818,.044,.033,3.31,iron);
  soft(3.31,3.346,-3.18,3.42,.517,1.594,0x7b5142);
  soft(3.31,3.569,-3.18,3.44,.251,1.648,0xdaa76f,.107);
  soft(2.05,3.77,-3.18,.716,.26,1.31,0xe6cab6);
  soft(4.206,3.695,-3.18,1.51,.125,1.71,0x527878,.061);
  shelf(A,2.71,0,-d+.287,3.44,2.66);
  stairs(A,6.36,-.726,3.078);
  palm(A,1.27,3.078,-2.163,.81);
  spot(A,5.29,3.078,-3.88,1.08);
  // A telescope on three legs, star log on a drafting table.
  b(-3.81,.028,-1.854,5.21,.041,2.76,0x266766,3);
  telescope(A,-4.465,-1.436);shade(-4.465,-1.436,.663,.663);
  resident(1,-5.41,-1.941,.884);
  b(3.23,.81,-2.837,3.86,.11,1.224,0xb5704c,1);
  for(const x of [1.56,4.92])b(x,.382,-2.837,.14,.764,.91,iron,8);
  chair(A,3.27,0,-3.91,.73,0x875044);
  shade(3.22,-2.98,2.073,.828);
  pendant(A,-4.44,3.24,-1.712,.336);
  pendant(A,-5.26,3.68,-1.982,.239);
  curtain(A,-6.49,0,-.362,h,1.14,0x296668);
  palm(A,-6.073,0,-3.58,1.47);
  // Clockwork planetary mobile. All orbits are pivoted in world time.
  const X=-1.27,Y=4.29,Z=-2.48;
  rod([X,h,Z],[X,Y,Z],.018,brass);
  orb(X,Y,Z,.254,.254,.254,cream,0,1.374);
  for(let i=0;i<3;i++){
    const r=.667+i*.37;
    bind((m,t)=>{
      const a=t*[.36,-.277,.138][i]+2.04*i,ca=Math.cos(a),sa=Math.sin(a);
      m.makeRotationY(a).setPosition(X-X*ca-Z*sa,0,Z+X*sa-Z*ca);
    },()=>{
      const radius=[.092,.126,.179][i];
      ring(X,Y,Z,r,.014,brass,.153,[PI*.5+i*.174,0,0]);
      rod([X,Y,Z],[X+r,Y,Z],.011,brass);
      orb(X+r,Y,Z,radius,radius,radius,[0x80eaff,0xdf6956,0xeec070][i],8,.526);
    });
  }
  detail(()=>{
    for(let i=0;i<5;i++)b(2.38,.876+.021*i,-2.78,.75,.021,.518,spines[i],2,0,[0,.076*i,0]);
    for(let i=0;i<7;i++){
      const x=-4.36+.371*i;
      disk(x,1.203,-5.08,.054,.08,spines[i]);
    }
    mug(A,4.291,.868,-2.834);
    rod([4.6,.86,-3.07],[4.79,1.64,-3.07],.024,brass);
    rod([4.79,1.64,-3.07],[4.09,1.47,-2.76],.024,brass);
    disk(4.09,1.466,-2.76,.164,.143,iron);
    disk(4.09,1.387,-2.76,.158,.027,cream,0,1.8);
  });
}

// Split keyboard on a stand, with independently lit meters. The keys
// sit proud of the walnut cheek pieces and can be seen crossing the pane.
function instrument(A,x,z){
  const {b,detail,rod,disk}=A;
  b(x,.667,z,2.08,.194,.547,black,8);
  b(x,.734,z+.186,2.012,.177,.224,iron);
  b(x,.743,z+.302,1.671,.084,.013,0xc78643,8,.33);
  for(const s of side){
    b(x+s*1.032,.716,z,.054,.211,.573,0xae6343,1);
    rod([x-.936,.069,z+s*.182],[x+.895,.616,z+s*.182],.043,iron);
    rod([x+.936,.069,z+s*.182],[x-.895,.616,z+s*.182],.043,iron);
    b(x+s*.939,.039,z,.083,.078,.628,iron);
  }
  b(x,.739,z-.093,1.928,.063,.343,0xffe5c9);
  detail(()=>{
    const step=1.917/36;
    for(let i=0;i<36;i++){
      const u=x+(i-17.5)*step;
      b(u,.782,z-.09,step-.004,.037,.339,ivory);
      if(![2,6].includes(i%7)&&i<35)b(u+step*.5,.813,z-.018,.032,.057,.199,black);
    }
    for(let i=0;i<9;i++)disk(x-.84+i*.106,.856,z+.169,.028,.062,0x8a827f,8);
    b(x+.564,.842,z+.178,.343,.037,.119,ice,0,.69);
  });
}
function speaker(A,x,z){
  const {b,disk,ring}=A;
  b(x,.76,z,.441,1.52,.454,black);
  for(const [y,r] of [[.491,.167],[.934,.167],[1.301,.111]]){
    ring(x,y,z+.237,r,.017,brass);
    disk(x,y,z+.254,r*.893,.026,0x3e3e4a,8,0,[PI/2,0,0]);
    disk(x,y,z+.273,r*.311,.043,black,8,0,[PI/2,0,0]);
  }
}
function strings(A,x,z){
  const {orb,rod,b,detail}=A;
  rod([x,.013,z],[x,.31,z],.014,black);
  orb(x,.531,z,.319,.303,.157,0x8b331b,8);
  orb(x,.879,z,.251,.256,.139,0xb45f24,8);
  b(x,1.179,z+.134,.069,1.146,.054,black,8);
  b(x,.389,z+.159,.061,.248,.034,black,8);
  b(x,.644,z+.159,.128,.061,.043,0xd49459,8);
  orb(x,1.74,z+.089,.066,.091,.07,0x8f401f,8);
  for(const s of side)rod([x,.577,z-.016],[x+s*.291,.024,z-.094],.019,iron);
  detail(()=>{
    for(let k=0;k<4;k++){
      const u=(k-1.5)*.017;
      rod([x+u,.397,z+.179],[x+u,1.665,z+.168],.0031,brass);
      rod([x,1.601-.047*k,z+.13],[x+.087*(k%2?1:-1),1.601-.047*k,z+.13],.014,brass);
    }
  });
}

export function studio(A){
  const {b,soft,rod,ring,disk,orb,lamp,shade,bind,resident,h,d,detail}=A;
  A.ambient.set(.088,.057,.084);
  lamp(2.81,2.39,-1.62,0xffb582,2.68,1.43);
  lamp(4.56,1.94,-4.35,0xfe724c,1.73,1.91);
  lamp(-4.86,1.49,-2.17,0xffb976,2.1,1.51);
  lamp(-2.43,3.17,-4.52,0xff7c4d,2.73,2.21);
  lamp(-.49,3.52,-1.36,0xa987ff,1.77,2.14);
  lamp(6.41,3.36,-1.47,0x79a3ff,1.07,1.93);
  // A warm listening room, staggered acoustic fins and an old cello.
  b(-2.46,3.56,-d+.075,4.43,4.41,.124,iron);
  b(-2.46,3.56,-d+.154,4.19,4.16,.056,0xc35129,5);
  b(-2.46,1.149,-d+.347,4.54,.108,.611,0x9e533c,1);
  for(let i=0;i<15;i++){
    const h=3.47+1.81*(.5+.5*Math.cos(i*.651));
    b(.77+i*.352,3.1,-d+.185,.236,h,.319,0x734239,1);
  }
  for(const x of [1.76,4.29]){
    const y=x<3?3.61:4.;
    b(x,y,-d+.413,1.91,1.84,.154,0x473945);
    b(x,y,-d+.522,1.76,1.69,.08,x<3?0x7f3b41:0x385268,2);
    disk(x,y,-d+.618,.723,.098,black,8,0,[PI/2,0,0],24);
    disk(x,y,-d+.681,.239,.05,x<3?amber:ice,0,.423,[PI/2,0,0]);
    ring(x,y,-d+.692,.651,.008,0xeea762,.231);
    ring(x,y,-d+.692,.597,.009,0xeea762,.174);
  }
  shelf(A,-6.37,0,-d+.268,2.04,4.52,8);
  b(-3.213,.021,-2.46,5.961,.041,3.57,0x843948,3);
  sofa(A,-3.07,0,-3.76,3.446,sienna);
  shade(-3.07,-3.76,1.871,.636);
  resident(4,-3.17,-3.668,0,.456);
  speaker(A,-.821,-3.394);
  speaker(A,-5.134,-3.394);
  disk(-3.36,.438,-2.21,.711,.097,wood,1);
  for(let i=0;i<3;i++){
    const a=TAU*i/3;
    rod([-3.36,.424,-2.21],[-3.36+.393*Math.cos(a),.032,-2.21+.393*Math.sin(a)],.044,black);
  }
  spot(A,-5.366,0,-1.693,1.71);
  palm(A,-6.67,0,-2.31,1.3);
  curtain(A,-7.114,0,-.633,h,.941,0x7b434d);
  curtain(A,7.11,0,-.586,h,.961,0x643948);
  shade(-3.36,-2.21,.874,.774);
  mug(A,-3.04,.486,-2.274);
  b(3.04,.019,-2.22,5.21,.034,3.62,0x443351,3);
  instrument(A,2.699,-1.44);
  chair(A,2.7,0,-2.074,.55,0x743434);
  resident(3,2.7,-2.032,.015,.469);
  shade(2.7,-1.644,1.179,.459);
  strings(A,.994,-1.747);
  shelf(A,6.67,0,-d+.447,1.61,3.452,6);
  b(3.351,.484,-d+.659,4.27,.968,.84,0x5d3735,1);
  b(3.351,1.019,-d+.655,4.34,.114,.878,wood,1);
  b(3.329,.811,-d+1.09,3.76,.179,.033,ice,6,1.21);
  spot(A,5.906,0,-2.907,1.84);
  palm(A,6.337,0,-1.202,1.15,0x7e5641);
  for(const [x,y,z,r] of [[2.054,2.917,-1.842,.373],[3.373,3.331,-2.14,.264],
    [4.233,3.934,-2.713,.215],[-2.389,3.11,-2.427,.484]])pendant(A,x,y,z,r);
  // Gently swishing tail of the cat on the window seat.
  soft(-1.64,.314,-.714,1.73,.613,.681,0x866251);
  A.rounded(-1.604,.763,-.695,.328,.158,.166,0x29202d,2);
  A.rounded(-1.339,.893,-.644,.14,.129,.133,0x342835,2);
  for(const s of side){
    rod([-1.34+.079*s,.968,-.647],[-1.34+.1*s,1.091,-.66],.063,0x342835,2,0,.006);
    orb(-1.34+s*.047,.904,-.519,.017,.017,.009,cream,0,.714);
  }
  bind((m,t)=>{
    const a=.093*Math.sin(t*2.1),c=Math.cos(a),s=Math.sin(a);
    m.makeRotationZ(a).setPosition(-1.857*(1-c)+.711*s,.711*(1-c)+1.857*s,0);
  },()=>{
    const q=[[-1.857,.711,-.651],[-1.951,.678,-.392],[-2.036,.591,-.337],[-2.053,.476,-.319],[-2.038,.412,-.327]];
    A.tube(q,.033,0x342835);
    orb(...q[4],.033,.033,.033,0x342835,2);
  });
  detail(()=>{
    A.rounded(-1.345,.749,-.67,.122,.126,.131,0x342835,2);
    for(const s of side){
      orb(-1.34+.049*s,.651,-.503,.041,.029,.072,0xbd9481,2);
      orb(-1.34+.029*s,.854,-.527,.033,.024,.026,0xbe9184,2);
      orb(-1.34+.047*s,.904,-.511,.005,.015,.004,black);
      rod([-1.34+.086*s,.982,-.603],[-1.34+.1*s,1.067,-.646],.034,0xcf786b,2,0,.005);
      for(const j of [-1,0,1]){
        rod([-1.34+.045*s,.854,-.509],[-1.34+.176*s,.86+j*.031,-.478],.0019,ivory,2,.15);
      }
    }
    orb(-1.34,.868,-.496,.013,.009,.011,0xbf645b,2);
    for(let k=0;k<4;k++)b(-3.533,.495+k*.027,-2.167,.42,.025,.328,spines[k],2,0,[0,-k*.138,0]);
    b(2.19,1.168,-5.209,1.23,.176,.59,black,8);
    disk(2.12,1.279,-5.209,.268,.038,0x393140,8);
    disk(2.12,1.312,-5.209,.086,.016,amber);
    rod([2.687,1.293,-5.367],[2.283,1.351,-5.191],.014,ivory);
    for(let i=0;i<3;i++)b(4.25,1.104+i*.118,-5.214,1.1,.097,.693,iron);
  });
}

export function aquarium(A){
  const {b,orb,leaf,fish,fin,shade,lamp,bind,detail,h,d}=A;
  lamp(-4.78,1.88,-1.09,0xff9d63,1.75,1.23);
  lamp(-2.16,2.52,-2.616,0x499cff,1.94,2.13);
  lamp(1.431,2.49,-3.117,0x69fafa,2.39,1.85);
  lamp(4.541,1.86,-1.367,0xffc07b,1.81,1.492);
  lamp(.436,2.31,-1.378,0x61cefe,1.66,1.17);
  b(.036,.211,-d+1.179,8.26,.422,2.328,0x365563,9);
  b(.036,1.543,-d+.232,8.21,2.241,.137,0x277790,7);
  b(.036,h-.172,-d+1.124,8.29,.314,2.18,iron);
  b(.036,h-.351,-d+2.12,8.143,.051,.083,ice,0,.92);
  for(const s of side){
    b(4.167*s,1.421,-d+1.143,.183,2.64,2.24,0x305571);
    b(4.167*s,1.421,-d+2.26,.263,2.64,.138,iron,8);
  }
  for(let i=0;i<12;i++){
    const x=-3.72+i*.673,y=.42+.1*Math.cos(i);
    orb(x,y,-3.19+.34*Math.sin(x*3.21),.46,.216+.12*Math.sin(i),.43,i%2?0x346976:0x3b4654,9);
  }
  for(let i=0;i<12;i++){
    const x=-3.76+i*.687;
    const z=-3.76+.234*Math.sin(7*x);
    for(let j=-1;j<=1;j++){
      const a=.54+.31*Math.sin(x*.68+j);
      leaf(x+j*.088,.551+a*.5,z,.097,a*.69,.104,i%2?0x397767:0x2b6259,2,.117,[.09,j*.47,j*.24]);
    }
  }
  for(let i=0;i<9;i++){
    const y=.91+i*.141,z=-2.533-(i%4)*.271;
    const c=[0xff8652,0xf4c967,0xadf1ff][i%3],s=.696+.277*Math.sin(i);
    bind((m,t)=>{
      const u=t*(.304+.024*i)+2.3*i,x=3.46*Math.sin(u);
      const a=Math.atan2(.193*Math.sin(u),Math.cos(u));
      m.makeRotationY(a).setPosition(x,y+.161*Math.sin(t*1.7+2.4*i),z+.12*Math.sin(u));
    },()=>{
      fish(0,0,0,.113*s,.343*s,.073*s,c,10,.393,[0,0,-PI/2]);
      for(const sign of side){
        fin(-.291*s,.067*s*sign,0,.057*s,.114*s,.024*s,c,11,.292,[0,0,sign*.51]);
        fin(-.018*s,.092*s*sign,0,.053*s,.085*s,.034*s,c,11,.246,[0,0,sign*.97]);
        orb(.236*s,.024*s,.056*s*sign,.02*s,.019*s,.014*s,black);
      }
    });
  }
  sofa(A,-4.96,0,-1.94,1.726,0x38687a);shade(-4.96,-1.94,1.044,.581);
  palm(A,-6.15,0,-1.622,.904);
  pendant(A,-4.786,2.21,-1.1,.249);
  shelf(A,5.576,0,-d+.234,2.098,2.581);
  spot(A,4.781,0,-1.591,1.662);
  palm(A,6.031,0,-1.956,1.14);
  detail(()=>{
    for(let i=0;i<27;i++){
      const x=-3.75+7.53*i/26;
      orb(x,.508+.04*Math.cos(x*3),-2.419+.118*Math.sin(i*7.8),.117,.066,.138,0x809893,9);
    }
    // Air stones behind the shoal. Each bubble has its own time offset.
    for(const x of [-2.89,.76,3.29])for(let j=0;j<7;j++){
      const u=j*1.76+x,r=.014+.009*Math.sin(u);
      orb(x+.053*Math.cos(u),0,-3.39+.067*Math.cos(2*u),r,r*1.09,r,ice,12,.151*j+.097*x);
    }
  });
}

export function conservatory(A){
  const {b,rod,orb,leaf,disk,shade,detail,lamp,h,d}=A;
  lamp(-3.373,2.46,-2.661,0xc2ebbd,1.83,1.91);
  lamp(-.423,2.17,-1.594,0xffb57a,1.91,1.71);
  lamp(3.862,2.38,-1.438,0x7ce7bc,2.41,1.495);
  lamp(2.118,1.464,-3.45,0xff965a,1.43,1.861);
  for(const s of side){
    b(3.237*s,.316,-d+.474,4.13,.631,.788,wood,1);
    b(3.237*s,.689,-d+.484,4.21,.113,.853,black);
    b(3.237*s,2.548,-d+.449,4.23,.126,.124,cream,0,1.162);
    for(let i=0;i<4;i++)palm(A,(1.61+1.014*i)*s,.745,-d+.481,.51+.33*(i%2),i%2?0x99533b:0x966447);
    for(const n of side)b((3.237+2.117*n)*s,1.394,-d+.8,.071,2.582,.136,iron);
  }
  for(let i=0;i<4;i++)palm(A,-5.313+3.536*i,0,-1.133,.723+.482*(i%2),i%2?0x394c45:0xae7553);
  b(.11,.694,-2.254,2.778,.129,.993,wood,1);
  for(const s of side)b(.11+1.219*s,.343,-2.254,.136,.674,.846,iron);
  shade(.11,-2.254,1.512,.611);
  pendant(A,.119,2.171,-1.75,.251);
  chair(A,.003,0,-3.163,.561,sea);
  for(const s of side){
    const x=4.092*s;
    const p=[x,1.648,-1.954];
    rod(off(p,0,.037,0),off(p,0,.316,0),.188,0xbd6544,2,0,.246);
    for(let i=0;i<3;i++){
      const a=TAU*i/3;
      rod(off(p,.241*Math.cos(a),.217,.241*Math.sin(a)),[x,h,-1.954],.009,brass);
    }
    detail(()=>{
      for(let i=0;i<16;i++){
        const a=i*2.4;
        leaf(x+.284*Math.cos(a),1.824+.224*Math.sin(i*1.137),-1.954+.284*Math.sin(a),.071,.134,.082,i%2?0x388869:sea,2,.112,[0,a,.49]);
      }
    });
  }
  disk(.096,.791,-2.537,.371,.059,0x2f443c);
  mug(A,-.666,.758,-2.031);
  detail(()=>{
    for(let i=0;i<5;i++)b(.683,.781+.034*i,-2.29,.391,.034,.295,spines[i],2,0,[0,i*.16,0]);
    for(let i=0;i<8;i++){
      const x=.077+.041*i;
      const y=1.297+.147*Math.cos(i);
      rod([.198,.812,-2.453],[x,y,-2.462],.009,0x497139);
      orb(x,y,-2.462,.061,.041,.041,i%3?0xe6a476:cream,2,.411);
    }
  });
}

export function bridge(A){
  const {b,w,d,h,lamp,resident,shade,detail}=A;
  const tier=3.074,plank=0xa57054;
  lamp(-2.42,2.49,-1.686,0xffb274,1.98,1.726);
  lamp(2.113,2.48,-1.88,0xffdeaa,1.82,1.888);
  lamp(1.821,5.363,-1.713,0x8ac8ff,2.327,1.874);
  lamp(-2.01,5.299,-2.36,0xffb66e,2.019,1.691);
  lamp(2.54,2.474,-6.667,0x75ccfa,2.12,1.819);
  lamp(-1.441,5.407,-6.311,0xf5c085,1.991,1.996);
  b(0,tier-.128,-d/2,w,.256,d+.036,plank,1);
  // Keep both long sides transparent. Offset planting separates through
  // traffic from the reading seats. The end doors belong to the towers.
  for(const y of [0,tier]){
    const top=y>0?h:tier-.256;
    for(const s of side){
      b(s*(w*.5-.1),y+1.191,-1.414,.112,2.381,1.528,iron,8);
      b(s*(w*.5-.168),y+1.161,-1.414,.045,2.321,1.366,0x475f64,8);
      b(s*(w*.5-.217),y+1.138,-1.414,.053,2.268,.026,black);
      b(s*(w*.5-.17),y+2.493,-1.416,.054,.038,1.337,ice,0,.844);
      for(const z of [-.51,-6.989]){
        b(s*2.263,y+.161,z,2.446,.321,.472,plank,1);
        b(s*2.263,y+.324,z,2.468,.045,.487,iron);
        b(s*2.263,y+.17,z+.245,2.19,.027,.017,cream,0,.86);
      }
      palm(A,s*3.113,y+.35,-6.996,.741,sea);
      palm(A,s*3.092,y+.35,-.5,.566,0x956655);
    }
    for(const z of [-1.073,-3.981,-6.786]){
      b(0,top-.083,z,w-.248,.161,.422,iron,8);
      b(0,top-.177,z,w-.453,.035,.134,y?ice:cream,0,.943);
    }
    for(let k=0;k<5;k++){
      const z=-2.243-k*.542;
      b(0,top-.067,z,w,.137,.124,wood,1);
    }
    for(const s of side)b(s*1.203,y+1.384,-4.159,.17,2.774,.177,wood,1);
    detail(()=>{
      for(let j=0;j<11;j++)b(-3.114+j*.616,y+.007,-1.953,.201,.012,.037,brass);
    });
  }
  b(0,.016,-3.783,7.718,.032,.908,0x2e5254,3);
  sofa(A,.972,0,-3.086,2.963,0x835243);
  shade(.972,-3.086,1.491,.594);
  b(-1.103,.425,-3.156,.899,.129,.714,wood,1);
  b(-1.103,.207,-3.156,.141,.418,.617,iron,8);
  mug(A,-1.17,.492,-3.106);
  palm(A,-2.739,0,-3.977,1.091);
  sofa(A,-1.171,tier,-2.39,2.434,0x455b6b);
  shelf(A,.146,tier,-5.157,4.423,2.294,4,true);
  spot(A,2.37,0,-6.214,1.694);
  palm(A,2.708,tier,-2.826,.939);
  spot(A,.88,tier,-2.393,1.66);
  resident(6,-3.614,-1.391,PI/2,null,[3.572,-1.391]);
  resident(0,-1.224,-2.318,.049,.457,null,tier);
}

// The working drone and tea service share the existing rooftop benches.
// Heights follow the deck and the 73 mm thick table tops in pavilion().
export function tea(A){
  const {b,soft,rod,disk,ring,orb,bind,resident,detail,lamp}=A;
  const top=.95;
  lamp(-.3,1.25,.66,0xffc377,1.431,1.081);
  lamp(.9,1.73,-.92,0x92dfff,1.62,1.42);
  lamp(-1.14,2.37,1.61,0xffb556,1.36,1.861);
  resident(7,-1.547,.496,Math.PI/2,.535,null,.244);
  soft(1.628,1.016,.751,.208,.433,.45,0x3b706a,.068,[.29,0,-.114]);
  soft(-1.716,1.011,-.684,.24,.511,.479,0xc1996b,.062,[-.29,0,.233]);
  mug(A,-.391,top,.811);
  mug(A,.352,top,.812,0x779376);
  disk(.318,top+.016,.523,.167,.032,cream);
  orb(.291,top+.08,.483,.098,.054,.061,0xca7f39,2);
  // Toolbox, folded flight log and a tiny rotorcraft on a service stand.
  b(.326,1.014,-.534,.38,.128,.291,0x8c4942,8);
  b(.326,1.083,-.534,.404,.037,.298,black);
  const x=1.623,y=1.062,z=-.527;
  disk(x,.814,z,.196,.066,iron);
  disk(x,.928,z,.032,.171,brass);
  soft(x,y,z,.481,.164,.231,0xb75c2b,.058);
  orb(x,y+.069,z,.137,.101,.097,iron,8);
  disk(x,y-.011,z+.121,.052,.076,black,8,0,[PI/2,0,0]);
  ring(x,y-.011,z+.166,.048,.007,ice,.911);
  for(const s of side)for(const m of side){
    const u=x+s*.22,v=z+m*.25;
    rod([x+s*.128,y,z],[u,y,v],.021,black);
    disk(u,y+.043,v,.039,.108,iron,8);
    ring(u,y+.119,v,.158,.011,iron,0,[PI/2,0,0]);
    bind((M,t)=>{
      const a=.14*Math.sin(t*.73)+t*.64-1.116*Math.cos(t*.539);
      const c=Math.cos(a),k=Math.sin(a);
      M.makeRotationY(a).setPosition(u*(1-c)-v*k,0,v*(1-c)+u*k);
    },()=>b(u,y+.12,v,.272,.013,.029,0x988974,8));
  }
  detail(()=>{
    for(let i=0;i<2;i++){
      b(-.371,top+.012+.016*i,-.604,.302,.016,.44,i?0xe6c396:sea,0,0,[0,.167*i,0]);
      b(-.418+.107*i,top+.053,-.54,.014,.021,.21,brass,8,0,[0,.129+i*.6,0]);
    }
    for(let j=0;j<5;j++){
      const u=1.63+.18*j;
      const y=2.43+.043*Math.sin(.86*j);
      rod([u,2.77,1.69],[u,y,1.69],.006,cream);
      rod([u,y,1.69],[u,y-.28-.033*j,1.69],.029,j%2?brass:cream,8,.287);
    }
  });
}



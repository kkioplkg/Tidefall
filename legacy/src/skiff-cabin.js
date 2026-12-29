import {paint,alloy,carbon,rubber,trim,lamp,label,screen,lens,grille,
  onyx,graphite,steel,bronze,copper,navy,suede,ice,ember,fog} from './skiff-finish.js';

const rows=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
const arc=(h,points,r,c,m,n=6)=>{
  for(let i=1;i<points.length;i++)h.rail(points[i-1],points[i],r,c,m,n);
};

// The fuselage supports a single continuous teardrop canopy. Equal-angle
// frames taper at the nose and flare to clear the pilot's shoulders.
const sections=[
  [-1.877,.135,.502,.024],[-1.724,.393,.522,.111],[-1.496,.541,.579,.206],
  [-1.239,.629,.602,.322],[-.966,.697,.621,.486],[-.684,.742,.63,.651],
  [-.384,.766,.641,.805],[-.102,.773,.657,.901],[.176,.77,.674,.956],
  [.418,.763,.697,.958],[.656,.72,.722,.907],[.842,.678,.738,.844],
  [1.026,.646,.756,.752],[1.216,.592,.79,.611],[1.388,.517,.831,.461],
  [1.557,.445,.879,.301],[1.676,.334,.951,.124],[1.765,.13,.974,.018]
];
function point([z,w,y,h],f,s=1,d=0){
  const a=Math.PI*.5*f;
  return [s*(w+d)*Math.cos(a),y+(h+d)*Math.sin(a),z];
}
function canopy(h,g){
  for(const s of [-1,1]){
    g.skin(sections.map(p=>rows(13,v=>point(p,v,s))),0x173455,lens);
    h.skin(sections.map(p=>[point(p,0,s,.003),point(p,.042,s,.005),point(p,.085,s,.005)]),onyx,rubber);
    h.skin(sections.map(p=>[point(p,.049,s,.007),point(p,.062,s,.007)]),bronze,alloy);
    for(const [a,b,c,m] of [[.092,.113,graphite,alloy],[.116,.125,fog,lamp]]){
      h.skin(sections.slice(1,16).map(p=>[point(p,a,s,.006),point(p,b,s,.006)]),c,m);
    }
    // Wide rollover bar aft of the eye. The forward arch sits above 54°.
    for(const [i,j,c] of [[9,10,onyx],[10,11,navy],[11,12,graphite]]){
      h.skin([sections[i],sections[j]].map(p=>rows(12,u=>point(p,u,s,.013))),c,paint);
    }
    for(const [i,r,c,m] of [[9,.017,steel,alloy],[11,.015,bronze,alloy],[12,.012,graphite,alloy]]){
      arc(h,rows(11,u=>point(sections[i],u,s,.016)),r,c,m);
    }
    const spine=sections.slice(3,10).map((p,i)=>point(p,.112+.015*i+.32*(i/6)**3,s,.002));
    arc(h,spine,.019,onyx,rubber);arc(h,spine.map(([x,y,z])=>[x+.016*s,y,z]),.006,steel,alloy);
    h.skin(sections.slice(11,17).map(p=>[point(p,.85,s,.018),point(p,1,s,.018)]),navy,paint);
    h.skin(sections.slice(11,17).map(p=>[point(p,.857,s,.021),point(p,.883,s,.021)]),copper,paint);
    // Inner sill and the door pull.
    const edge=sections.slice(3,14);
    h.skin(edge.map(([z,w,y])=>[[s*(w-.072),y-.22,z],[s*(w-.085),y-.01,z],
      [s*(w-.055),y+.039,z],[s*w,y+.03,z]]),suede,rubber);
    h.skin(edge.map(([z,w,y])=>[[s*(w-.089),y-.018,z],[s*(w-.089),y-.01,z]]),ice,lamp);
    arc(h,[[s*.648,.679,-.151],[s*.652,.714,-.047],[s*.652,.728,.254],[s*.644,.722,.329]],.009,bronze,alloy,8);
    h.box(s*.641,.567,.061,.064,.139,.459,graphite,grille);
  }
}

function seat(h){
  const back=[[.282,.583,.263],[.335,.699,.287],[.359,1.09,.299],[.371,1.266,.263],
    [.403,1.353,.184],[.413,1.439,.166],[.419,1.468,.147],[.469,1.482,.147]];
  const pad=(z,y,w,t,s)=>[s*w*t,y,z-.061*t*t];
  for(const s of [-1,1]){
    h.skin(back.map(([z,y,w])=>rows(5,t=>pad(z,y,w,t,s))),suede,rubber);
    h.skin(back.map(([z,y,w])=>[pad(z,y,w,1,s),[s*w*1.03,y,z+.073],[s*w*.74,y,z+.123],[0,y,z+.139]]),onyx,carbon);
    arc(h,back.map(([z,y,w])=>pad(z,y,w,.96,s)),.011,copper,rubber);
    h.skin(back.slice(0,6).map(([z,y,w])=>[pad(z-.012,y,w,.48,s),pad(z-.012,y,w,.71,s)]),0x824a30,rubber);
    h.box(s*.236,.746,.309,.058,.076,.081,steel,alloy);
  }
  h.panel(0,1.228,.327,.24,.056,-1,[.54,.54,.59],label,0);
  h.box(0,.559,.083,.53,.137,.586,suede,rubber);
  h.box(0,.879,.501,.49,.718,.072,graphite,carbon);
}

// All three displays are recessed into one curved leather cowl. Keep
// the centre brow a little lower to leave the bank and waterline clear.
const chalk=0xc5b89d,matt=0x1c232e,hide=0x543c34,warm=0x98664a,brushed=0x596678;
const sides=[-1,1];
function roundSection(w,h,r){
  const pts=[];
  for(let j=0;j<4;j++){
    const x=(j===0||j===3?1:-1)*(w*.5-r),y=(j<2?1:-1)*(h*.5-r);
    for(let i=0;i<=3;i++){
      const a=(j+i/3)*Math.PI*.5;
      pts.push([x+r*Math.cos(a),y+r*Math.sin(a)]);
    }
  }
  pts.push(pts[0]);return pts;
}
function monitor(h,s){
  const cx=s*.2795,cy=s?.9005:.8805,cz=s?-.782:-.798;
  const w=s?.195:.32,height=.122;
  const project=(x,y,z=0)=>[cx+x,cy+y,cz-.319*y+s*x*.168+z];
  const section=(d,z,r)=>roundSection(w+d*2,height+d*2,r).map(([x,y])=>project(x,y,z));
  h.skin([section(.014,-.052,.015),section(.0144,-.002,.016),section(.0112,.003,.013)],matt,alloy);
  h.skin([section(.0115,.0029,.013),section(.0091,.0057,.0106),section(.0077,.0053,.0096)],brushed,alloy);
  h.skin([section(.0079,.0053,.0097),section(.0042,.003,.0062),section(.003,-.0004,.0048)],onyx,rubber);
  h.skin([section(.0031,.0001,.0049),section(.0004,-.0003,.0022)],graphite,trim);
  const x=w*.5,y=height*.5;
  h.q(project(-x,-y),project(x,-y),project(x,y),project(-x,y),[.82,.9,.941],screen);
  const left=s<0?0:s===0?432:1130,right=s<0?406:s===0?1104:1536;
  const a=(left+1)/1536,b=(right-1)/1536;
  h.uv.splice(h.uv.length-8,8,a,.004,b,.004,b,.996,a,.996);
  const edge=(u,v,q)=>project(u,v,.006+q);
  h.skin([-.5,0,.5].map(t=>[
    edge(t*(w-.015),height*.5+.011,-.044),edge(t*(w-.015),height*.5+.011,.001),
    edge(t*(w-.015),height*.5+.008,.006),edge(t*(w-.015),height*.5+.006,.006)
  ]),onyx,carbon);
  for(const f of sides){
    const yy=f*(height*.5+.009);
    for(const t of sides){
      const xx=t*(x+.006);
      const p=project(xx,yy,.004);
      h.ring(...p,1,[[.0026,-.0026],[.00231,.00091],[.00114,.001],[.00086,.0005],[0,.0006]],tinTone,alloy,6);
    }
  }
}
const tinTone=0x565663;
function dial(h,x,y,z,r){
  const ring=(profile,col,m)=>h.ring(x,y,z,1,profile.map(([a,b])=>[a*r,b*r]),col,m,20);
  ring([[1.18,-.5],[1.18,.022],[1.16,.138],[1.039,.175],[.971,.075],[.908,.049]],brushed,alloy);
  ring([[.876,-.021],[.892,.414],[.864,.733],[.827,.81],[.723,.86]],graphite,alloy);
  ring([[.73,.843],[.576,.768],[0,.768]],onyx,rubber);
  const face=(f,a,q)=>[x+r*f*Math.cos(a),y+r*f*Math.sin(a),z+r*q];
  for(let j=0;j<15;j++){
    const a=Math.PI*(1.15*j/7-.6);
    h.q(face(.86,a,.153),face(.869,a+.069,.153),face(.871,a+.057,.714),face(.87,a,.714),steel,alloy);
    if(!(j%2))h.rail(face(1.14,a,.168),face(1.031,a,.168),r*.022,chalk,trim,4);
  }
  h.rail(face(.718,1.38,.788),face(.294,1.38,.788),.046*r,[.63,.57,.39],lamp,6);
}

// A paper bird folded from a spare ferry ticket. Its tail is tucked
// through the port heater slot. Both wings are cut from the same fold.
function swallow(h){
  const A=[-.488,.877,-.63],B=[-.487,.871,-.592],C=[-.496,.893,-.616];
  const D=[-.479,.909,-.614],E=[-.456,.898,-.612],F=[-.474,.896,-.606];
  h.tri(A,C,B,0xa7805d,trim);h.tri(C,F,B,0xc09b68,trim);
  h.tri(A,[-.533,.906,-.634],B,0x815236,trim);
  h.tri(C,D,F,0xa17545,trim);h.tri(D,F,E,0xe4b775,trim);
  for(const s of sides){
    const outer=[-.504+s*.026,.938,-.616+s*.019];
    const edge=[-.48+s*.012,.908,-.615+s*.011];
    h.tri(A,edge,outer,0x986c48,trim);
    h.tri(outer,edge,B,0xe8bb78,trim);
    h.tri(edge,B,F,0x795435,trim);
  }
}
function token(h){
  const paper=(u,v,t=.0)=>[.471+u+.152*v,.868+v-.113*u,-.635+.536*u-.273*v+t];
  // Last night's MOTH ticket is held under a spring clip on the right.
  const receipt=(x0,x1,y0,y1,d,c,m,id=0)=>h.q(paper(x0,y0,d),paper(x1,y0,d),paper(x1,y1,d),paper(x0,y1,d),c,m,id);
  receipt(-.066,.066,-.028,.028,-.006,onyx,rubber);
  receipt(-.059,.064,-.026,.03,-.003,0x6d553d,trim);
  receipt(-.062,.062,-.025,.025,.001,[.64,.603,.46],label,11);
  h.rail(paper(-.045,.025,.002),paper(-.045,.009,.004),.0027,bronze,alloy,7);
  h.rail(paper(-.041,.025,.002),paper(-.041,.009,.004),.0021,bronze,alloy,7);
  h.rail(paper(-.045,.009,.004),paper(-.041,.009,.004),.0025,bronze,alloy,7);
}
function bridge(h){
  const back=[[-.593,.841],[-.536,.898],[-.456,.938],[-.394,.97],[-.369,.978],
    [-.185,.977],[-.154,.957],[0,.957],[.154,.957],[.185,.977],[.369,.978],
    [.394,.97],[.456,.938],[.536,.898],[.593,.841]];
  const brow=back.map(([x,y])=>{
    const z=-.853+.146*Math.max(0,Math.abs(x)-.14)+.714*Math.max(0,Math.abs(x)-.401);
    return [[x,.492,-1.088],[x,y-.171,z-.143],[x,y-.059,z-.089],[x,y-.009,z-.047],
      [x,y,z-.028],[x,y,z-.011],[x,y-.006,z],[x,y-.034,z+.005],[x,.539,z+.087]];
  });
  h.skin(brow,onyx,carbon);
  arc(h,brow.map(r=>r[4]),.0028,brushed,alloy);
  for(const s of [0,-1,1])monitor(h,s);
  // An unbroken rail under the screen, two banks of momentary switches,
  // and deeply shrouded louvres outside the pilot's field of view.
  for(const s of sides){
    const shoulder=(x,y,z=0)=>[s*x,y,-.731+.72*(x-.39)-.297*(y-.889)+z];
    const panel=(x0,x1,y0,y1,t,c,m,id=0)=>h.q(shoulder(x0,y0,t),shoulder(x1,y0,t),
      shoulder(x1,y1,t),shoulder(x0,y1,t),c,m,id);
    const e0=shoulder(.391,.967),e1=shoulder(.597,.837);
    h.q(shoulder(.391,.581),shoulder(.597,.573),e1,e0,matt,alloy);
    h.q(e0,e1,[s*.588,.833,-.723],[s*.394,.963,-.799],hide,rubber);
    h.rail(e0,e1,.0087,graphite,rubber,9);
    h.rail(shoulder(.405,.944,.013),shoulder(.585,.831,.013),.0027,warm,alloy,7);
    h.rail(shoulder(.393,.944,.004),shoulder(.393,.671,.004),.007,brushed,alloy,8);
    panel(.411,.569,.74,.854,.004,onyx,carbon);
    panel(.413,.532,.814,.9,.006,onyx,rubber);
    for(let i=0;i<7;i++){
      const yy=.759+.021*i,x2=.584-.014*i;
      const p=shoulder(.413,yy,.007),q=shoulder(x2,yy,.007);
      h.q(p,q,shoulder(x2,yy+.007,.014),shoulder(.413,yy+.007,.014),graphite,grille);
      h.rail(shoulder(.413,yy+.006,.013),shoulder(x2,yy+.006,.013),.0015,tinTone,alloy,5);
    }
    for(let j=0;j<4;j++){
      const y=.738-j*.013;
      const [x,a,z]=shoulder(.425+j*.035,y,.028);
      h.box(x,a,z,.028,.043,.028,onyx,rubber);
      h.box(x,a+.001,z+.014,.024,.032,.014,tinTone,trim);
      h.box(x,a+.006,z+.023,.014,.003,.003,j===2?[.89,.427,.17]:[.32,.436,.512],lamp);
    }
    h.box(s*.196,.715,-.68,.397,.16,.084,onyx,rubber);
    h.box(s*.196,.805,-.744,.398,.016,.053,matt,trim);
    h.rail([s*.004,.797,-.708],[s*.377,.802,-.698],.0034,warm,alloy,9);
    h.rail([s*.013,.79,-.687],[s*.374,.794,-.672],.0017,brushed,alloy,8);
    for(let j=0;j<3;j++){
      const x=s*(.106+j*.059);
      h.box(x,.752,-.627,.051,.043,.031,steel,alloy);
      h.box(x,.75,-.614,.046,.041,.019,onyx,trim);
      h.box(x,.737,-.602,.027,.003,.005,j===0?[.44,.732,.811]:[.16,.281,.346],lamp);
      h.panel(x,.758,-.602,.036,.012,1,[.555,.603,.612],label,j===0?12:j===1?13:14);
    }
    dial(h,s*.284,.742,-.629,.0356);
    dial(h,s*.36,.742,-.617,.0421);
    // One continuous door armrest rolls over the sill. A small angled
    // utility screen is legible when the pilot looks down to the side.
    const path=[[-.579,.699],[-.505,.761],[-.421,.777],[-.281,.782],
      [-.159,.774],[-.097,.746],[.008,.744],[.18,.755],[.316,.746],[.389,.699]];
    const rest=path.map(([z,y])=>[
      [s*.39,.469,z],[s*.418,.615,z],[s*.435,y-.066,z],[s*.451,y-.011,z],
      [s*.47,y,z],[s*.604,y-.013,z],[s*.641,y-.038,z],[s*.653,y-.141,z]
    ]);
    h.skin(rest,hide,rubber);
    arc(h,rest.map(r=>r[3]),.0039,warm,trim);
    arc(h,rest.map(r=>r[5]),.0043,tinTone,alloy);
    h.skin(rest.map(r=>[r[0],r[1],r[2]]).map(row=>row.map(([x,y,z])=>[x-.002*s,y,z])),onyx,grille);
    for(const q of [-.482,-.29,.14])h.rail([s*.416,.629,q],[s*.457,.709,q],.0072,steel,alloy,7);
    const panelPt=(u,v,depth=0)=>[s*(.521+v),.801+.068*u+.49*v+depth,-.36+u*s];
    const plate=(w,d,y,c,m,tile=0)=>h.q(panelPt(-w,-d,y),panelPt(w,-d,y),
      panelPt(w,d,y),panelPt(-w,d,y),c,m,tile);
    h.box(s*.53,.776,-.36,.132,.039,.248,onyx,rubber);
    plate(.117,.044,.012,tinTone,alloy);
    plate(.113,.041,.014,onyx,rubber);
    plate(.104,.034,.016,[.364,.469,.551],label,s<0?4:5);
    for(let j=0;j<4;j++){
      const z=-.207+j*.054;
      h.box(s*.512,.78,z,.086,.017,.039,graphite,alloy);
      h.box(s*.512,.788,z,.081,.012,.032,onyx,rubber);
      h.box(s*.483,.795,z,.007,.002,.016,j===2?[.423,.235,.093]:[.091,.135,.152],lamp);
    }
    // A leather pull is retained by two metal saddles.
    for(const z of [.064,.273])h.box(s*.569,.759,z,.094,.073,.046,tinTone,alloy);
    const ring=[[.067,.787],[.086,.813],[.112,.824],[.236,.824],[.261,.813],[.273,.789]];
    arc(h,ring.map(([z,y])=>[s*.568,y,z]),.022,suede,rubber,10);
    arc(h,ring.map(([z,y])=>[s*.555,y+.018,z]),.0023,bronze,alloy,5);
  }
  h.box(0,.633,-.688,.143,.182,.077,onyx,carbon);
  h.ring(0,.613,-.668,1,[[.107,-.031],[.114,.016],[.108,.032],[.082,.061],
    [.069,.064],[.069,.042]],graphite,alloy,22);
  h.ring(0,.607,-.617,1,[[.081,-.012],[.083,.012],[.071,.017]],bronze,alloy,22);
  for(const s of sides){
    for(let j=0;j<5;j++){
      const x=s*(.125+j*.046);
      h.box(x,.661,-.631,.036,.066,.027,graphite,grille);
      h.box(x,.675,-.614,.024,.012,.006,onyx,rubber);
    }
  }
  swallow(h);token(h);
}
function yoke(h){
  h.rail([0,.539,-.633],[0,.598,-.357],.071,graphite,alloy,12);
  for(let i=0;i<5;i++)h.ring(0,.575+.005*i,-.527+i*.024,1,
    [[.078,-.011],[.081,-.002],[.079,.007],[.069,.012]],i===4?tinTone:onyx,i===4?alloy:rubber,12);
  h.move=[0,.598,8];
  for(const s of [-1,1]){
    const arms=[[.042,.585,-.367],[.183,.608,-.366],[.259,.641,-.365],
      [.298,.729,-.397],[.312,.808,-.419],[.313,.873,-.428],[.301,.898,-.414]];
    const profile=[[0,-.035],[.023,-.028],[.032,.001],[.025,.029],[0,.038],[-.025,.03],[-.031,0],[-.024,-.028],[0,-.035]];
    h.skin(arms.map(([x,y,z],i)=>profile.map(([u,v])=>{
      const a=Math.min(1,Math.max(0,(i-1)/2))*1.57;
      return [s*(x+Math.sin(a)*u),y-Math.cos(a)*u,z+v];
    })),onyx,rubber);
    arc(h,[[s*.292,.864,-.389],[s*.301,.818,-.381],[s*.303,.781,-.369],
      [s*.291,.721,-.359],[s*.256,.652,-.328],[s*.181,.62,-.326]],.0034,bronze,alloy);
    h.ring(s*.307,.873,-.385,1,[[.038,-.032],[.039,.007],[.035,.018],[.024,.022],[0,.022]],graphite,alloy,16);
    h.ring(s*.307,.873,-.356,1,[[.027,-.008],[.024,.001],[.021,.004],[0,.004]],onyx,rubber,12);
    h.box(s*.307,.877,-.35,.029,.004,.005,s<0?[.566,.325,.124]:[.084,.319,.371],lamp);
    h.ring(s*.27,.806,-.383,1,[[.031,-.042],[.028,.012],[.019,.017],[0,.017]],steel,alloy,12);
    h.ring(s*.27,.806,-.36,1,[[.022,-.004],[.019,.004],[0,.004]],graphite,rubber,12);
    const wing=(a,q,d)=>[s*a,q,d];
    h.skin([.092,.17,.221,.258].map((a,i)=>{
      const f=i*.008;
      return [wing(a,.653+f,-.372),wing(a,.66+f,-.347),wing(a,.643+f,-.323),
        wing(a,.606+f,-.328),wing(a,.575+f,-.362)];
    }),navy,paint);
    for(let j=0;j<3;j++){
      const x=s*(.129+j*.037),y=.656+.004*j;
      h.ring(x,y,-.33,1,[[.015,-.015],[.015,.001],[.012,.009],[0,.009]],j?graphite:bronze,alloy,9);
      h.rail([x-.006,y+.003,-.32],[x+.005,y+.003,-.32],.0014,steel,alloy);
    }
  }
  const rim=(w,d,z)=>roundSection(w,d,.024).map(([x,y])=>[x,.612+y,z]);
  h.skin([rim(.217,.151,-.386),rim(.228,.156,-.332),rim(.215,.144,-.303)],graphite,alloy);
  h.skin([rim(.215,.144,-.303),rim(.193,.122,-.298),rim(.188,.119,-.293)],hide,rubber);
  h.skin([rim(.188,.119,-.293),rim(.17,.104,-.286),rim(.117,.067,-.276),
    rim(.051,.051,-.275)],onyx,carbon);
  h.box(0,.613,-.285,.161,.066,.021,onyx,trim);
  h.panel(0,.619,-.272,.144,.034,1,[.73,.701,.681],label,0);
  h.move=[0,0,0];
}

export function flightCabin(h,g){
  canopy(h,g);bridge(h);seat(h);yoke(h);
}

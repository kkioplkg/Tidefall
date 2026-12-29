import {METAL,WOOD,LAMP,PANE,WEAVE,VENT,HOUR,MINUTE,SECOND} from './stoops-kit.js';
import {plant,hanging,unit,scope,armchair,table,radio} from './stoops-life.js';

const dark=0x222837,steel=0x69717b,wood=0x795442,teal=0x345d63,
  olive=0x676854,zinc=0x858288,brass=0xae7745;
const tau=Math.PI*2,sides=[-1,1];
const frosted=[.118,.169,.226],warm=[.407,.248,.123],darkened=[.031,.055,.066],
  honey=[.866,.467,.219],rose=[.282,.107,.122],mint=[.15,.327,.327];

function dish(h,x,y,d){
  const {rod,box,skin,q}=h;
  const path=([u,v,r])=>[x+.88*u-.23*v+.417*r,y+.874*v+.484*r,d-.475*u-.43*v+.77*r];
  const pin=path([0,0,.741]);
  box(x,y-1.049,d-.245,.324,.167,.326,dark);
  rod([x,y-1.019,d-.244],path([0,0,-.117]),.072,steel);
  rod(path([0,0,-.16]),path([0,0,.074]),.14,brass);
  const eye=(a,r,z)=>path([r*Math.cos(a),r*Math.sin(a),z]);
  const profile=[[.015,0],[.195,.018],[.446,.084],[.651,.183],[.684,.234]];
  for(let j=0;j<8;j++){
    const a=j*tau/8;
    skin([0,1,2,3].map(i=>profile.map(([r,z])=>eye(a+i*tau/24,r,z))),j===4||j===5?0xad7345:0x89828a,METAL);
    rod(eye(a,.19,-.017),eye(a,.599,.146),.021,steel);
    if(j%2===0)rod(eye(a,.566,.152),pin,.014,zinc);
    for(let i=0;i<3;i++){
      const t=a+i*tau/24;
      q(eye(t,.685,.23),eye(t,.685,.184),eye(t+tau/24,.685,.184),eye(t+tau/24,.685,.23),dark);
    }
  }
  rod(pin,path([0,0,.616]),.091,steel);
  rod(pin,path([0,0,.81]),.059,honey,LAMP);
}

// Small glazed rooms cantilevered above the municipal shop awnings.
// Each pane shares the same actual ridge and stepped corner profile.
function garden(h,x,y,w,frame){
  const {box,rod,q,detail}=h;
  const base=1.524,n=Math.max(3,Math.round(w/.96));
  box(x,y-.086,.897,w+.32,.198,1.873,dark,METAL);
  box(x,y-.083,1.848,w+.391,.076,.083,steel,METAL);
  box(x,y+.278,.804,w,.544,1.419,teal,VENT);
  for(let j=0;j<n;j++){
    const l=x+w*(j/n-.5),r=l+w/n;
    const p=u=>[[u,y+.53,base],[u,y+1.852,base],[u,y+2.513,.882],[u,y+2.532,.08]];
    const a=p(l),b=p(r);
    for(let i=0;i<3;i++)q(a[i],b[i],b[i+1],a[i+1],i===0?(j===1?frame:frosted):darkened,PANE);
    for(const line of [a,...(j===n-1?[b]:[])])h.pipe(line,.045,steel);
  }
  for(const sign of sides){
    const u=x+sign*(w*.5-.078);
    rod([u,y-.139,base-.074],[u,y-.662,.084],.059,steel);
    const X=x+sign*w*.5;
    q([X,y+.535,.052],[X,y+.535,base],[X,y+1.847,base],[X,y+1.847,.052],darkened,PANE);
    q([X,y+1.845,.052],[X,y+1.845,base],[X,y+2.501,.882],[X,y+2.515,.052],darkened,PANE);
    rod([X,y+.524,base],[X,y+.495,.04],.066,steel);
    rod([X,y+1.85,base],[X,y+1.85,.04],.054,steel);
  }
  for(const [height,d] of [[.593,base],[1.223,base],[1.845,base],[2.54,.884]])box(x,y+height,d,w+.111,.073,.101,teal,METAL);
  detail(1,()=>{
    for(const s of sides){
      const u=x+s*w*.367;
      box(u,y+.159,1.649,.911,.298,.241,wood,WOOD);
      for(const t of [-1,0,1])plant(h,u+.279*t,y+.238,1.653,.096,wood,t===0?1:0);
    }
    h.lamp(x,y+.63,1.722,frame,.57,1.83);
  });
}
function sash(h,x,y,w,c,shade=false){
  const {box,panel,detail}=h;
  const n=w<3?2:3;
  box(x,y+1.42,.085,w+.3,2.919,.072,dark,METAL);
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)*.5)*w/n;
    const closed=shade&&j===0;
    if(closed)box(u,y+1.36,.201,w/n-.026,2.456,.085,teal,VENT);
    else panel(u,y+1.36,.167,w/n-.018,2.456,j===1?c:darkened,PANE);
    if(j)box(u-w/(2*n),y+1.353,.223,.071,2.536,.109,dark,METAL);
  }
  for(const s of sides){
    box(x+w*.5*s,y+1.349,.189,.11,2.62,.248,steel,METAL);
    box(x,y+1.34+s*1.243,.229,w+.33,.131,.448,dark);
  }
  box(x,y+2.165,.221,w,.047,.127,steel,METAL);
  if(!shade)box(x+.156,y+1.103,.259,.046,.612,.089,brass,METAL);
  detail(1,()=>{
    box(x,y+2.729,.423,w+.323,.086,.867,shade?teal:wood,METAL);
    for(const s of sides)h.rod([x+s*w*.39,y+2.741,.759],[x+s*w*.39,y+2.449,.16],.024,steel);
  });
}
function shades(h,x,y,w,n){
  const {box,rod}=h;
  for(let j=0;j<n;j++){
    const u=x+w*(j/(n-1)-.5);
    box(u,y+1.397,.282,.178,2.706,.367,j===2?zinc:olive,METAL);
  }
  for(const j of [-1,1])rod([x-w*.522,y+1.394+1.167*j,.347],[x+w*.522,y+1.394+1.167*j,.347],.052,steel);
}

function tray(h,u,y,w,d,small=false){
  const {box}=h;
  box(u,y+.219,d,w,.392,.366,wood,WOOD);
  box(u,y+.404,d,w+.081,.059,.416,steel,METAL);
  const n=Math.max(2,Math.floor(w/.673));
  h.detail(1,()=>{
    for(let i=0;i<n;i++)plant(h,u+w*((i+.5)/n-.5),y+.344,d,small?.095+.013*h.rand():.135+h.rand()*.103,teal,i===2?2:0);
  });
}
function aerialLoft(h){
  const y=12.845;
  h.box(1.053,y-.081,.753,3.289,.179,1.464,dark,METAL);
  for(const u of [-.187,2.184])h.rod([u,y-.133,1.318],[u,y-1.01,.071],.052,steel);
  dish(h,1.084,y+1.158,.803);
  h.detail(1,()=>{
    h.box(2.133,y+.402,.611,.58,.79,.782,teal,VENT);
    h.print(2.117,y+.554,1.011,.461,.12,4,.781);
    h.pipe([[1.106,y+.617,.53],[1.336,y+.289,.677],[1.802,y+.375,.517]],.021,brass);
    h.pipe([[1.116,y+.694,.583],[1.414,y+.369,.781],[1.876,y+.427,.594]],.029,dark);
  });
}
function signal(h,x,y,z){
  // Brass armillary over the Jet air taxi office.
  const at=(k,a)=>[x+.627*Math.cos(a+k*.739),y+.627*Math.sin(a+k*.739),z+.32*Math.sin(2.287*k)*Math.cos(a)];
  h.rod([x,y-.92,z],[x,y+.81,z],.021,zinc);
  for(let j=0;j<3;j++){
    for(let i=0;i<18;i++)h.rod(at(j,i*tau/18),at(j,(i+1)*tau/18),.016,j?steel:brass,METAL,3);
  }
  h.lathe(x,y,z,[[-.238,0],[-.169,.169],[0,.239],[.169,.169],[.238,0]],honey,LAMP,9);
  h.lamp(x,y,z,honey,.56,2);
}

// A watchmaker keeps a wall clock in the old railway flats. Its three
// hands share the station's local clock even when a film is scrubbed.
function watch(h,x,y){
  const {lathe,rod,q,lamp}=h;
  h.box(x,y,.073,2.795,3.014,.084,dark,METAL);
  for(const s of sides){
    h.box(x+1.313*s,y,.173,.197,3.314,.133,teal,VENT);
    h.box(x,y+s*1.361,.132,2.713,.068,.137,steel,METAL);
    h.box(x,y+s*1.293,.156,.536,.018,.031,honey,LAMP);
  }
  lathe(x,y,.076,[[0,1.12],[.36,1.13],[.416,1.009],[.23,.94]],steel,METAL,36,true);
  lathe(x,y,.076,[[.378,1.138],[.45,1.112],[.453,1.034]],brass,METAL,36,true);
  lathe(x,y,.411,[[0,.997],[0,0]],0x2b2d3a,0,36,true);
  lathe(x,y,.472,[[0,.069],[.107,.07],[.117,0]],brass,METAL,9,true);
  const hand=(k,r,w,z,c)=>q([x-w,y-.115,z],[x+w,y-.115,z],
    [x+w*.63,y+r,z],[x-w*.63,y+r,z],c,k,Array(4).fill([x,y]));
  hand(HOUR,.546,.039,.457,honey);
  hand(MINUTE,.819,.027,.482,[.643,.671,.583]);
  hand(SECOND,.91,.013,.518,[.923,.174,.081]);
  for(let j=0;j<48;j++){
    const point=r=>[x+r*Math.cos(tau*j/48),y+r*Math.sin(tau*j/48),.444];
    rod(point(j%4===0?.779:.891),point(.938),j%4===0?.031:.012,j%4===0?honey:steel,j%4===0?LAMP:METAL,3);
  }
  lamp(x,y,.584,honey,.236,1.37);
}
function canopy(h,x,y,w,c){
  const {q,box,rod}=h;
  const n=9;
  for(let i=0;i<n;i++){
    const l=x-w*.5+i*w/n,r=l+w/n;
    const tint=i%2===0?c:0x98654f;
    q([l,y,.151],[r,y,.151],[r,y-.382,1.537],[l,y-.382,1.537],tint,WEAVE);
    q([l,y-.382,1.537],[r,y-.382,1.537],[r,y-.513,1.514],[l,y-.513,1.514],tint,WEAVE);
  }
  for(const s of sides){
    const u=x+(w*.5-.154)*s;
    rod([u,y-.379,1.525],[u,y-.907,.152],.031,steel);
  }
  box(x,y-.424,1.488,w,.071,.073,steel,METAL);
}
export function railFlats(h,x){
  const rear=x===9;
  const z=x===104||x===-86?80.825:rear?100.125:90.475;
  h.move(0);
  const y=5.241;
  const {box,detail}=h;
  // The offset leaves the wall-mounted condenser and the blade sign clear.
  box(-.681,6.839,.074,6.07,3.527,.081,dark);
  sash(h,-.681,y,5.091,rear?darkened:x===-86?rose:x===-104?frosted:x===104?darkened:warm,x!==-9);
  if(x===104)watch(h,-.087,10.817);
  if(x===-104||x===86){
    canopy(h,-.681,8.331,5.378,x===86?teal:olive);
    unit(h,3.291,10.232,.67);
  }
  if(rear||x===-86)shades(h,.424,9.274,3.138,7);
  if(x===-104||x===-9)tray(h,1.416,12.612,2.322,.724,x===-9);
  if(x===104||x===-86||x===-9){
    box(-.721,y+.473,.553,4.374,.276,.258,teal,WOOD);
    for(const s of sides){
      h.rod([-.722+1.747*s,y+.117,.055],[-.722+1.747*s,y+.455,.589],.026,steel);
    }
    detail(1,()=>{
      for(let i=0;i<4;i++)if(x!==-9||i!==2)plant(h,-2.268+i*1.084,y+.58,.568,.148,wood,i%2);
      if(x===-9){
        radio(h,-.151,y+.614,.583);
        hanging(h,.671,y+2.73,.712,.127,true);
      }
    });
  }else{
    box(-.611,y-.117,.781,5.297,.232,1.612,dark,METAL);
    box(-.608,y+.933,1.511,5.221,.066,.097,zinc,METAL);
    box(-.608,y+.238,1.512,5.229,.299,.121,olive,VENT);
    for(let i=0;i<8;i++)box(-3.176+i*.734,y+.443,1.496,.051,.922,.066,steel,METAL);
    for(const u of [-3.176,1.964])box(u,y+.931,.877,.076,.073,1.249,zinc,METAL);
    detail(1,()=>{
      armchair(h,-1.368,y,.932,teal);
      table(h,-.406,y,.863);
      if(x===86)hanging(h,.569,y+2.69,1.047,.151,true);
      tray(h,1.258,y,1.031,.791);
    });
  }
  return z;
}

export function lofts(h,id){
  // The original railings start at 12.605 m. Work around the riser at
  // either end, and leave the main entrance and transit overpasses open.
  const y=12.609;
  switch(id){
    case 13:
      aerialLoft(h);
      sash(h,-1.119,15.866,4.193,warm,true);
      break;
    case 14:
      sash(h,1.186,y,3.719,darkened);
      tray(h,1.57,y,1.83,.77);
      shades(h,-1.49,15.847,3.013,8);
      break;
    case 12:
      sash(h,-.317,y,4.31,frosted,true);
      unit(h,-2.783,16.751,.77);
      h.detail(1,()=>hanging(h,-.661,y+2.671,.705,.155));
      break;
    case 16:
      shades(h,1.079,y,3.175,8);
      tray(h,1.42,y,2.746,.78);
      break;
    case 18:
      garden(h,.506,13.19,4.151,warm);
      break;
    case 17:
      sash(h,-1.444,15.869,3.54,mint);
      tray(h,-1.84,y,1.313,.851);
      h.detail(1,()=>scope(h,2.271,y,.657));
      break;
    case 2:
      sash(h,-.73,y,3.742,rose,true);
      h.detail(1,()=>hanging(h,-1.403,y+2.72,.667,.151,true));
      break;
    case 0:
      sash(h,1.22,y,3.821,frosted);
      tray(h,2.244,y,1.36,.639,true);
      break;
    case 10:
      shades(h,-.97,y,3.178,6);
      break;
    case 8:
      tray(h,-.72,y,3.087,.661,true);
      break;
    case 1:
      h.detail(1,()=>plant(h,2.218,y,.688,.143,wood));
      break;
    case 3:
      sash(h,-1.132,y,3.441,darkened,true);
      tray(h,-1.67,y,2.253,.637,true);
      break;
    case 29:
      sash(h,1.352,12.842,3.87,rose,true);
      break;
    case 28:
      sash(h,-1.114,12.736,3.746,darkened);
      h.box(2.019,13.128,.679,1.641,.113,1.381,teal,METAL);
      h.rod([2.019,12.502,.074],[2.019,13.092,1.29],.062,steel);
      h.detail(1,()=>signal(h,2.019,14.096,.907));
      break;
    case 22:
      garden(h,0,12.89,4.812,mint);
      shades(h,1.346,15.971,3.257,9);
      break;
    case 27:
      sash(h,1.157,15.831,3.427,warm,true);
      break;
  }
}

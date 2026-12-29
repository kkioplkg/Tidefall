import {BRIDGE,DECK,FORUM,ease,lerp,mix} from './observatory-layout.js';
import {BRASS,STEEL,MARBLE,GRILLE,TENS,ONES,navy,black,ink,carbon,indigo,steel,
  alloy,brass,bronze,honey,pearl,ice,pearlBlue,slate,sides,point} from './observatory-material.js';

function mount(o,axis,y){
  o.group.position.set(axis.x,y,axis.z);o.group.rotation.y=axis.angle;
}
function glassDoors(o,z,sign,entry,tint,frame){
  const {glass,push,box}=o;
  for(const s of sides){
    push(s*(entry?1:2),()=>{
      const x=s*.372;
      glass([x-.37,z],[x+.37,z],.106,2.43,tint,.59);
      box(x+s*.361,1.273,z,.029,2.426,.04,frame,0,BRASS);
      box(s*.002,1.273,z,.003,2.426,.013,carbon,0,STEEL);
      for(const h of [.106,2.404]){
        box(x,h,z,.74,.176,.054,frame,0,BRASS);
        box(x,h+.04,z+sign*.028,.64,.021,.012,tint,1.13);
      }
      for(const h of [.575,.617])box(x,h,z,.731,.012,.014,alloy,0);
      for(let j=-3;j<=3;j++)box(x+j*.094,.595,z,.041,.01,.015,tint,.421);
    });
  }
}
function counter(o,z,h,side,width,tint){
  const {box,sign}=o;
  box(0,h,z,width,.364,.07,black,0,STEEL);
  for(const s of sides){
    box(0,h+s*.18,z,width+.04,.017,.073,brass,0,BRASS);
    box(s*width*.494,h,z,.018,.374,.076,brass,0,BRASS);
    const x=s*side*.101;
    sign([x-.097*side,z+.036*side],[x+.097*side,z+.036*side],h,.235,'level0',1.85,s<0?TENS:ONES);
    for(let j=0;j<4;j++){
      const u=s*(width*.38+.037*j),r=.096-.012*j;
      box(u,h,z+.039*side,.013,r,.009,tint,.54+j*.28);
    }
  }
}
function car(work,ride,cold){
  const o=work.craft(cold?'Sapphire · observation car':'Meridian · observation car',0,315);
  const {box,skin,span,glass,sign,post,drum,hoop,detail,lamp}=o;
  mount(o,ride.axis,ride.low);
  const {front,center}=ride;
  const back=1.414,r=cold?1.351:1.576,metal=cold?steel:bronze;
  const edge=cold?alloy:brass,light=cold?ice:honey,glow=cold?pearlBlue:pearl;
  const outer=cold?indigo:carbon;
  lamp(-.42,2.804,center,glow,2.54,1.38);
  lamp(.71,1.96,back+.298,light,1.67,1.23);
  lamp(.024,.579,front-.158,glow,.82,1.28);
  lamp(-1.08,2.28,center,0x7dacec,1.05,1.428);
  const loop=[[-r,back],[-r,front-.483],[-.958,front],[.958,front],[r,front-.483],[r,back]];
  for(let [h,c,k] of [[0,slate,MARBLE],[-.321,black,STEEL],[2.99,ink,STEEL],[3.28,outer,STEEL]]){
    o.floor(loop,h,c,k);
  }
  for(let i=0;i<loop.length;i++){
    const a=loop[i],b=loop[(i+1)%loop.length];
    const entry=i===2||i===5;
    skin(a,b,-.336,.001,outer,0,GRILLE);
    skin(a,b,2.571,3.288,outer,0,STEEL);
    span(a,b,-.164,.064,.058,light,1.47);
    span(a,b,2.87,.077,.073,glow,1.39);
    span(a,b,3.233,.133,.112,metal,0,BRASS);
    box(a[0],1.516,a[1],.104,3.493,.112,metal,0,BRASS);
    if(entry)continue;
    skin(a,b,.026,.384,outer);
    glass(a,b,.376,2.611,cold?0x9edaff:0xebc697,.748);
    span(a,b,.057,.103,.097,edge,0,BRASS);
    span(a,b,.326,.127,.103,metal,0,BRASS);
    span(a,b,.398,.024,.048,light,1.1);
    span(a,b,2.469,.211,.13,metal,0,BRASS);
    span(a,b,2.364,.036,.117,glow,1.32);
    const rail=p=>[p[0]*.92,1.016,p[1]];
    post(rail(a),rail(b),.037,edge,.0,BRASS,.037,12);
    for(const u of [.23,.77]){
      const p=lerp(a,b,u);
      post(point(p,.904),rail(p),.018,metal,0,BRASS);
    }
  }
  for(const f of [-1,1]){
    const s=f>0?front:back;
    const width=f>0?.96:r;
    for(let i of sides){
      const w=width-.79;
      box(i*(width-w*.5),1.312,s,w,2.628,.118,outer);
      box(i*.774,1.312,s,.077,2.637,.181,edge,0,BRASS);
      box(i*.803,1.316,s-f*.093,.012,2.346,.016,light,.819);
      box(i*.813,1.337,s+f*.095,.016,2.617,.017,glow,1.12);
    }
    box(0,2.52,s,1.568,.119,.179,metal,0,BRASS);
    box(0,2.493,s-f*.092,1.373,.021,.019,glow,1.62);
    for(let j=-2;j<=2;j++)box(0,.009,s+j*.047,1.554,.018,.023,edge);
    glassDoors(o,s-f*.027,-f,f>0,light,edge);
    counter(o,s-f*.071,2.756,-f,1.397,light);
  }
  // An optical compass recessed into a dark stone floor.
  drum(0,.005,center,.677,.009,navy,0,MARBLE,36);
  for(const r of [.614,.661,.247])hoop(0,.012,center,r,.008,brass,.297,BRASS);
  for(let j=0;j<32;j++){
    const a=j*Math.PI/16;
    box(Math.sin(a)*.537,.012,center+Math.cos(a)*.537,.015,.006,j%4?.061:.139,
      j%4?alloy:light,j%4?.081:.613,BRASS,a);
  }
  // Recessed ceiling, undercarriage, return shoes and operator's console.
  for(let s of sides){
    box(s*(r-.164),2.928,center,.29,.126,1.726,ink);
    box(s*(r-.164),2.856,center,.104,.022,1.647,glow,1.82);
    box(s*.716,3.437,2.346,.432,.316,.92,metal,0,GRILLE);
    box(s*(r+.216),1.41,1.674,.28,3.47,.407,outer,0,GRILLE);
    box(s*(r+.216),1.39,1.89,.136,2.77,.035,light,.74);
    box(s*(r-.157),1.381,back+.076,.18,.903,.06,black);
    for(let j=0;j<5;j++)box(s*(r-.157),1.037+j*.131,back+.116,.081,.058,.023,
      j===2?light:edge,j===2?.889:.039,BRASS);
  }
  drum(0,2.958,center,.699,.079,metal,0,BRASS,36);
  drum(0,2.909,center,.647,.039,ink,0,STEEL,36);
  for(let r of [.51,.591])hoop(0,2.881,center,r,.018,glow,1.68);
  box(0,-.392,2.521,1.973,.194,1.374,black);
  box(0,-.395,3.218,1.758,.083,.048,light,1.25);
  detail(()=>{
    for(const s of sides)for(const j of [-1,1]){
      const z=j>0?front-.61:back+.162;
      box(s*(r-.071),1.371,z,.066,2.43,.133,edge,0,BRASS);
      box(s*(r-.11),1.549,z,.018,1.538,.029,light,.7);
      box(s*(r+.074),.473,z,.143,.693,.131,outer,0,GRILLE);
    }
    for(let i=-2;i<=2;i++)box(i*.102,2.879,center,.063,.024,.567,brass,0,BRASS);
    sign([-.639,back+.104],[.639,back+.104],2.527,.103,'car',.637);
  });
  o.finish();
  return (height,entry,exit)=>{
    o.group.position.y=height;
    o.uniforms.doors.value.set(.758*entry,.758*exit);
    o.uniforms.level.value=Math.round(height/3.91);
  };
}
function landing(work,ride,cold,upper){
  const {axis,low,high,front}=ride;
  const council=high===FORUM;
  const o=work.craft((cold?'Sapphire':'Meridian')+(council?' · council landing':upper?' · upper landing':' · lower landing'),0,315);
  o.group.userData.solidRoof=true;
  const h=upper?high:low;
  mount(o,axis,h);
  const {box,sign,lamp,detail}=o;
  const light=cold?ice:honey,glow=cold?pearlBlue:pearl,edge=cold?alloy:brass,outer=cold?indigo:carbon;
  const w=cold?1.411:1.78;
  const f=upper?-1:1,z=upper?-.084:4.273;
  lamp(0,2.716,z+f*.37,glow,2.173,1.342);
  lamp(0,.341,z-f*.51,light,1.432,1.016);
  for(let s of sides){
    const width=w-.831;
    box(s*(w-width*.5),1.576,z,width,3.153,.276,outer);
    box(s*.812,1.429,z,.121,2.89,.317,edge,0,BRASS);
    box(s*.877,1.325,z+f*.166,.035,2.546,.024,light,.993);
    box(s*(w-.053),1.574,z,.113,3.21,.314,edge,0,BRASS);
    if(upper){
      box(s*.962,1.353,.691,.184,2.706,1.365,outer,0,GRILLE);
      box(s*.867,1.378,.711,.011,2.695,.241,glow,.38);
    }
    detail(()=>{
      box(s*1.097,1.391,z+f*.146,.283,.446,.054,navy);
      for(let k of [-1,1])box(s*1.097,1.391+.073*k,z+f*.174,.12,.037,.012,k===f?light:steel,k===f?1.02:0);
      for(let k=-1;k<=1;k++)box(s*(w-.16),1.811+k*.169,z+f*.142,.061,.071,.026,alloy);
    });
  }
  box(0,2.799,z,1.714,.671,.333,outer);
  box(0,3.131,z,w*2+.104,.166,.46,edge,0,BRASS);
  box(0,3.217,z,w*2-.14,.036,.387,light,1.23);
  box(0,2.407,z,1.648,.109,.431,edge,0,BRASS);
  box(0,2.426,z+f*.216,1.432,.031,.014,glow,1.623);
  box(0,2.727,z+f*.199,1.49,.416,.07,black);
  sign([-.697*f,z+f*.239],[.697*f,z+f*.239],2.726,.318,
    cold?(upper?'quay':'blue'):(council?'local':upper?'return':'river'),1.107);
  if(upper){
    box(0,-.136,.612,2.371,.27,1.556,outer);
    box(0,2.667,.612,2.117,.422,1.464,outer);
    box(0,2.447,.612,1.034,.024,.136,glow,1.26);
  }else{
    box(0,-.152,(front+4.31)*.5,2.521,.302,4.31-front-.041,outer);
    box(0,-.27,4.288,w*2,.353,.217,edge,0,BRASS);
  }
  glassDoors(o,z,f,!upper,light,edge);
  o.finish();
  return (height,entry,exit)=>o.uniforms.doors.value.set(.758*entry,.758*exit);
}

export function publicLifts(work,plan,cars){
  const services=plan.rides.map((ride,index)=>{
    const blue=index===0;
    const cab=car(work,ride,blue),from=landing(work,ride,blue,false),to=landing(work,ride,blue,true);
    const mid=blue?null:landing(work,plan.api.civic,false,true);
    const marker=cars[blue?2:1].position;
    return (ticket,t,p)=>{
      const onRoute=ticket?.index===index;
      let height=marker.y,entry=0,exit=0;
      if(onRoute){
        const phase=ticket.up?ticket.u:1-ticket.u;
        const action=ticket.route?plan.api[ticket.route]:ride;
        ({height,entry,exit}=action.state(phase));
      }else{
        // Queue for a boarding player at the correct side. Remote cars keep
        // their original schedules when viewed from other districts.
        const bridge=Math.abs(p.y-BRIDGE-1.8)<2.17&&p.z< -459&&p.z> -526;
        const deck=Math.abs(p.y-DECK-1.8)<2.17&&p.z< -525;
        const council=Math.abs(p.y-FORUM-1.8)<3.47&&p.z< -525;
        const reserve=ease(Math.hypot(p.x+156.44,p.z+443.12),85,29)*ease(p.y,47,13);
        if(bridge||deck||council||ticket)height=blue
          ?(bridge||deck||ticket?.index===1?ride.high:ride.low)
          :(deck?ride.high:council?FORUM:ride.low);
        else height=mix(height,ride.low,reserve);
      }
      marker.y=height;
      cab(height,entry,exit);
      from(height,entry,0);
      to(height,0,Math.abs(height-ride.high)<.06?exit:0);
      if(mid)mid(height,0,Math.abs(height-FORUM)<.06?exit:0);
    };
  });
  return (ticket,t,p)=>{for(const update of services)update(ticket,t,p)};
}

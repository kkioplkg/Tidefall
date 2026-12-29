import {BLUE,BRIDGE,axis,lerp,steps} from './observatory-layout.js';
import {WOOD,STEEL,STONE,BRASS,GRILLE,PRINT,MARBLE,CEILING,navy,black,
  ink,carbon,indigo,steel,brass,bronze,honey,pearl,ice,pearlBlue,wood,slate,
  sides,TAU,point,off} from './observatory-material.js';
import {fern,bench,cup} from './observatory-objects.js';

// The stair bridge climbs above both of the existing plaza balustrades.
// Its feet sit inside the original walking boundary.
export function threshold(work,plan){
  const o=work.craft('Meridian · plaza staircase',4.6,309);
  const {box,glass,span,post,quad,sign,lamp,detail,skin}=o;
  const {X,Z,H,n,run}=steps,rise=BLUE-H,top=Z-run;
  lamp(X,7.437,Z+.14,ice,2.37,1.86);
  lamp(X+1,7.81,Z-3.35,0xfbb983,1.256,1.764);
  lamp(X-1,8.97,top-.17,ice,1.787,1.47);
  lamp(X,10.691,-453.86,pearlBlue,1.172,1.84);
  lamp(X,10.49,-457.412,0x72c0f6,1.912,1.461);
  const step=i=>[H+i*rise/n,Z-i*run/n];
  for(let j=1;j<=n;j++){
    const [h,z]=step(j);
    box(X,h-.163,z+run/n*.5,2.796,.325,run/n+.013,slate,0,STONE);
    box(X,h-.024,z+run/n,2.78,.04,.058,brass,0,BRASS);
    box(X,h-.091,z+run/n+.012,j%3?2.19:2.71,.022,.021,j%3?ice:pearl,j%3?.63:1.47);
    for(let s of sides)for(let k=0;k<3;k++)box(X+s*(.946+k*.083),h+.003,z+.162,.049,.006,.193,steel);
  }
  for(const s of sides){
    const x=X+s*1.492;
    const start=[x,H,Z],end=[x,BLUE,top];
    post(off(start,0,-.06,.063),off(end,0,-.06,0),.134,bronze,0,BRASS,.134,4);
    post(off(start,0,.18,.117),off(end,0,.18,0),.088,ink,0,0,.088,4);
    post(off(start,.091*s,.16,.102),off(end,.091*s,.16,0),.033,ice,1.36);
    for(let j=0;j<=n;j+=3){
      const [h,z]=step(j);
      box(x,h+.534,z,.104,1.174,.096,steel,0,BRASS);
      box(x-s*.037,h+.298,z,.041,.324,.129,ice,1.17);
    }
    post(off(start,0,1.13,.09),off(end,0,1.13,0),.06,brass,0,BRASS,.06,12);
    quad(off(start,0,.183,.0),off(end,0,.183,0),off(end,0,1.095,0),off(start,0,1.095,0),ice,1.16,0,null,true);
    box(x,H+1.867,Z-.046,.289,3.744,.47,indigo);
    box(x,H+2.09,Z+.194,.117,3.351,.046,brass,0,BRASS);
    box(x,H+2.08,Z+.217,.042,3.27,.022,ice,1.679);
    box(x,H+.446,Z-.126,.37,.877,.716,ink,0,GRILLE);
    box(x,H+.83,Z-.124,.388,.142,.759,brass,0,BRASS);
    post([x-.127*s,H+3.64,Z],[x-.127*s,H+5.119,Z-2.772],.063,steel,0,BRASS);
    post([x-.127*s,H+5.119,Z-2.772],[x-.127*s,BLUE+3.47,top],.063,steel,0,BRASS);
    box(x,BLUE+1.268,top,.236,4.61,.41,ink);
    box(x,BLUE+1.691,top+.214,.071,3.386,.056,ice,1.363);
  }
  box(X,H+3.442,Z-.028,3.41,.846,.525,ink,0,GRILLE);
  box(X,H+3.44,Z+.234,3.248,.756,.052,brass,0,BRASS);
  sign([X-1.58,Z+.27],[X+1.58,Z+.27],H+3.442,.705,'base',1.43);
  sign([X+1.467,Z-.304],[X-1.467,Z-.304],H+3.442,.643,'quay',.962);
  box(X,H+3.05,Z-.096,2.774,.086,.284,pearlBlue,1.91);
  const gate=plan.blue;
  const {loop}=plan.api.stairs;
  const [a,b,B,,,A]=loop;
  o.floor(loop,BLUE,indigo,MARBLE);
  o.floor(loop,BLUE-.17,black,STEEL,true);
  o.floor(loop,BLUE+3.388,slate,CEILING,true);
  o.floor(loop,BLUE+3.624,indigo,STEEL);
  for(let j=0;j<6;j++){
    const P=loop[j],Q=loop[(j+1)%6];
    skin(P,Q,BLUE-.17,BLUE,bronze,0,BRASS);
    skin(P,Q,BLUE+3.388,BLUE+3.624,steel);
    span(P,Q,BLUE+3.412,.041,.063,ice,.981);
    if(j===0||j===3)continue;
    const count=Math.ceil(axis(P,Q).w/1.648);
    for(let i=0;i<count;i++){
      const u=lerp(P,Q,i/count),v=lerp(P,Q,(i+1)/count);
      glass(u,v,BLUE+.186,BLUE+3.384,ice);
      box(u[0],BLUE+1.689,u[1],.117,3.383,.112,steel,0,BRASS);
    }
    span(P,Q,BLUE+.101,.217,.12,ink);
    span(P,Q,BLUE+.207,.029,.083,ice,1.136);
    span(P,Q,BLUE+1.116,.078,.117,brass,0,BRASS);
  }
  for(let i=0;i<5;i++){
    const t=i/5,u=lerp(a,A,t),v=lerp(b,B,t);
    span(u,v,BLUE+3.266,.217,.165,indigo);
    span(lerp(u,v,.16),lerp(u,v,.84),BLUE+3.149,.027,.088,pearlBlue,1.159);
    span(u,v,BLUE+.004,.008,.027,brass);
  }
  detail(()=>{
    for(let j=0;j<17;j++){
      const [x,z]=lerp([X,top-.287],gate.at(0,4.84),j/17);
      box(x,BLUE+.006,z,.116,.012,.06,ice,.72);
    }
  });
  o.finish();
}

function foyer(work,plan){
  const {lobby,bridge,blue,person}=plan;
  const Y=BRIDGE;
  const o=work.craft('Sapphire · transfer foyer',Y,178);
  o.group.userData.solidRoof=true;
  const {box,span,skin,lamp,sign,detail,shade}=o;
  const H=Y+5.43;
  lamp(-154.71,Y+2.917,-465.126,0x86caff,2.738,1.692);
  lamp(-159.224,Y+2.794,-470.261,0xffbd78,2.432,2.408);
  lamp(-153.61,Y+2.79,-469.16,0x89d5ff,1.951,1.783);
  lamp(-154.611,Y+1.54,-472.58,0xee954f,1.471,2.32);
  lamp(-160.292,Y+3.61,-474.18,0x6ed9ff,2.42,1.96);
  lamp(-156.673,Y+3.721,-476.347,0xfeba65,1.386,1.575);
  lamp(-158.45,Y+4.574,-468.222,0x6ea6ff,2.269,2.09);
  o.floor(lobby,Y,slate,MARBLE);
  o.floor(lobby,H,ink,CEILING,true);
  for(let i=0;i<lobby.length;i++){
    const p=lobby[i],q=lobby[(i+1)%lobby.length],f=axis(p,q);
    if(i===3){
      skin(blue.at(-1.924,-.155),blue.at(1.924,-.155),Y+3.089,H,navy);
      for(let s of sides){
        skin(blue.at(s*1.131,-.09),blue.at(s*1.876,-.09),Y,Y+3.14,indigo);
        span(blue.at(s*1.143,-.132),blue.at(s*1.741,-.132),Y+1.425,2.848,.021,carbon,0,GRILLE);
      }
      span(blue.at(-1.786,-.236),blue.at(1.786,-.236),Y+3.69,.971,.442,indigo);
      sign(blue.at(1.642,-.462),blue.at(-1.642,-.462),Y+3.691,.748,'quay',1.203);
    }else if(i===lobby.length-1){
      skin(p,q,Y+4.146,H,navy);
      span(p,q,Y+3.896,.728,.269,ink);
      sign(f.at(f.w*.304,-.141),f.at(-f.w*.304,-.141),Y+3.91,.662,'river',1.372);
      span(p,q,Y+3.533,.04,.275,ice,1.96);
    }else{
      skin(p,q,Y,H,indigo,0,i===2||i===5?WOOD:STEEL);
      const n=Math.ceil(f.w/1.228);
      for(let j=0;j<n;j++){
        const r=lerp(p,q,j/n);
        box(r[0],Y+2.674,r[1],.109,5.352,.15,j%2?ink:brass,0,j%2?STEEL:BRASS,f.angle);
      }
      span(p,q,Y+.096,.22,.17,black);
      span(p,q,Y+.241,.034,.198,ice,.796);
      span(p,q,H-.194,.413,.263,ink,0,GRILLE);
      span(p,q,H-.413,.039,.265,ice,1.08);
      span(p,q,Y+3.891,.078,.158,brass,0,BRASS);
    }
  }
  // Recessed river engraving, oatmeal-coloured seats and oxidised rails.
  const Z=-471.79;
  box(-162.024,Y+2.279,Z,.118,2.657,5.344,bronze,0,BRASS);
  sign([-161.953,Z+2.587],[-161.953,Z-2.587],Y+2.279,2.519,'mural',1.07,PRINT);
  bench(o,-161.368,Y,Z,3.51,Math.PI/2,0x407171);
  bridge.item(-161.368,Z,.978,3.61);shade(-161.368,Z,.737,2.106);
  for(let z of [Z-2.49,Z+2.49]){
    fern(o,-161.346,Y,z,.823);
    bridge.item(-161.346,z,.73,.745);shade(-161.346,z,.554,.573);
  }
  fern(o,-157.884,Y,-464.872,1.156,0x429482);shade(-157.884,-464.872,.679,.641);
  bridge.item(-157.884,-464.872,.971,.975);
  const x=-153.491,z=-469.573;
  box(x,Y+.521,z,2.484,1.041,.819,wood,0,WOOD);
  box(x,Y+.987,z,2.562,.163,.898,carbon,0,MARBLE);
  box(x,Y+1.084,z,2.613,.043,.929,brass,0,BRASS);
  for(let i=-13;i<=13;i++)box(x+i*.089,Y+.49,z+.413,.05,.842,.073,bronze,0,WOOD);
  box(x,Y+.876,z+.459,2.39,.016,.048,honey,.923);
  box(x,Y+.153,z+.459,2.37,.024,.048,ice,.973);
  sign([x-.815,z+.467],[x+.815,z+.467],Y+.534,.369,'blue',.961);
  bridge.item(x,z,2.627,.962);shade(x,z,1.426,.738);
  person('Neris',5,'bridge',[x-.163,z-.887],-.297,'蓝厅引导员，指路去走廊金色的一端换乘。');
  box(x+.66,Y+1.228,z,.124,.236,.111,ink);
  box(x+.66,Y+1.462,z+.094,.684,.384,.072,steel,0,STEEL,[.223,0,0]);
  detail(()=>{
    box(x+.66,Y+1.129,z,.338,.053,.302,ink,0,STEEL);
    box(x+.66,Y+1.462,z+.128,.54,.154,.036,ink,0,GRILLE,[.223,0,0]);
    box(x+.66,Y+1.427,z+.161,.079,.023,.013,ice,.976);
    box(x+.66,Y+1.133,z-.251,.451,.048,.174,navy,0,GRILLE);
    for(let i=-4;i<=4;i++)box(x+.66+i*.044,Y+1.164,z-.261,.026,.014,.093,steel);
    box(x-.071,Y+1.144,z+.191,.329,.069,.21,black,0,GRILLE);
    box(x-.071,Y+1.183,z+.191,.234,.011,.147,slate);
    for(let j=-1;j<=1;j++)box(x-.072+j*.051,Y+1.194,z+.191,.017,.011,.083,j?pearl:ice,.851);
  });
  cup(o,x-.85,Y+1.113,z+.118);
  const screen=axis([-154.523,-475.41],[-152.122,-472.994]);
  const panel=screen.at(0,.195);
  box(panel[0],Y+2.146,panel[1],2.015,3.043,.21,bronze,0,BRASS,screen.angle);
  sign(screen.at(-.945,.31),screen.at(.945,.31),Y+2.146,2.902,'directory',1.291);
  bridge.item(panel[0],panel[1],2.3,.493,screen.angle);
  for(let i=0;i<15;i++){
    const t=i/14;
    const u=-160.193+5.376*t,z=-470.193;
    box(u,H-.28,z,.162,.546,9.45,ink);
    box(u,H-.387-.294*Math.sin(t*4.28),z,.073,.556,9.25,i%3?steel:brass,0,BRASS);
    if(i%3===0)box(u,H-.683-.294*Math.sin(t*4.28),z,.061,.027,8.97,ice,1.149);
  }
  // A suspended helix of opalescent glass drops marks the hand-off.
  const C=-157.438,D=-470.461;
  for(let j=0;j<27;j++){
    const angle=TAU*j/27,dx=C+1.134*Math.cos(angle),dz=D+1.994*Math.sin(angle);
    const h=Y+3.714+.471*Math.sin(angle*2+.621);
    o.post([dx,H,dz],[dx,h,dz],.009,brass);
    o.post([dx,h+.057,dz],[dx,h-.256,dz],.052,brass,0,BRASS,.061);
    o.orb(dx,h-.346,dz,.083,.186,.083,j%4?ice:pearl,1.58);
  }
  detail(()=>{
    for(let i=0;i<20;i++){
      const [x,z]=lerp([-154.479,-466.09],[-158.573,-476.604],i/20);
      box(x,Y+.011,z,.041,.017,.231,brass,.231,BRASS,.37);
    }
  });
  o.finish();
}

function crossing(work,plan){
  const {path:f,L,width:r,lobby,gateLeft,gateRight,bridge,person}=plan;
  const Y=BRIDGE,H=Y+4.141,count=13,bay=L/count;
  const o=work.craft('Meridian · north passage',Y,307,{...f,period:bay});
  o.group.userData.solidRoof=true;
  const {lamp,shade,span,box,glass,skin,post,detail,sign}=o;
  const local=(u,y,z,w,h,d,c,power=0,code=STEEL)=>{
    const [x,q]=f.at(u,z);box(x,Y+y,q,w,h,d,c,power,code,f.angle);
  };
  lamp(.0,3.674,.0,pearlBlue,2.062,1.669);
  lamp(.0,3.674,bay,pearlBlue,1.423,1.369);
  lamp(.0,3.674,-bay,pearlBlue,1.423,1.369);
  lamp(-1.87,.817,.03,0x54baff,.976,1.374);
  lamp(1.87,.817,-.03,0xffb057,1.171,1.374);
  lamp(-1.89,3.11,-1.241,0xff9751,1.319,1.866);
  lamp(1.89,3.11,1.241,0x51aaff,1.227,1.699);
  const left=lobby[0],right=lobby.at(-1);
  const loop=[left,right,gateRight,gateLeft];
  o.floor(loop,Y,slate,MARBLE);
  o.floor(loop,Y-.427,carbon,GRILLE,true);
  o.floor(loop,H,ink,CEILING,true);
  o.floor(loop,H+.368,slate,STEEL);
  // Rails beyond each boarding gate terminate in a substantial stringer.
  for(let edge of [[left,right],[gateLeft,gateRight]]){
    span(...edge,Y-.207,.44,.219,ink);
    span(...edge,Y+.011,.029,.327,brass,0,BRASS);
    span(...edge,H+.191,.414,.256,bronze,0,BRASS);
  }
  const gates=plan.gold;
  for(let s of sides){
    span(gates.at(s*1.786,4.27),gates.at(s*2.372,4.27),Y+1.554,3.137,.213,indigo,0,GRILLE);
    span(gates.at(s*2.231,4.27),gates.at(s*2.322,4.27),Y+1.514,3.013,.222,honey,1.05);
  }
  span(gateLeft,gateRight,Y+3.68,1.0,.216,ink);
  sign(gates.at(-1.481,4.391),gates.at(1.481,4.391),Y+3.676,.659,'crown',1.309);
  const sidesOfBridge=[[gateLeft,left,-1],[gateRight,right,1]];
  const edgePos=(p,q,run)=>{
    const n=f.from(...p)[1],m=f.from(...q)[1];
    return lerp(p,q,Math.max(0,Math.min(1,(run-n)/(m-n))));
  };
  for(let [p,q,s] of sidesOfBridge){
    skin(p,q,Y-.43,Y+.427,ink,0,GRILLE);
    skin(p,q,H-.406,H+.369,indigo,0,GRILLE);
    span(p,q,Y+.449,.077,.158,steel,0,BRASS);
    span(p,q,Y+.491,.019,.17,s<0?ice:honey,1.03);
    span(p,q,Y+1.013,.082,.12,brass,0,BRASS);
    span(p,q,H-.387,.116,.231,steel,0,BRASS);
    span(p,q,Y-.39,.094,.309,brass,0,BRASS);
    span(p,q,H+.293,.083,.317,steel,0,BRASS);
    for(let i=0;i<count;i++){
      const a=i>0?edgePos(p,q,i*bay):p,b=i+1<count?edgePos(p,q,(i+1)*bay):q;
      const middle=lerp(a,b,.5),color=i>count*.57?ice:i<count*.31?honey:pearlBlue;
      glass(a,b,Y+.464,H-.359,0x76b0e5,.782);
      span(a,b,H-.243,.041,.37,color,.851);
      span(a,b,Y+.073,.033,.224,color,.846);
      span(a,b,H-.474,.025,.209,color,.924);
      const offset=.151*s;
      const rod=(a,y)=>point([a[0]+offset*f.tx,a[1]+offset*f.tz],y);
      box(middle[0],Y+1.891,middle[1],.064,3.364,.053,steel,0,BRASS,f.angle);
      const p0=rod(a,i%2?Y-.182:H+.193),p1=rod(b,i%2?H+.193:Y-.182);
      post(p0,p1,.104,s===1?carbon:indigo,0,STEEL,.104,4);
      if(i%3===1)post(off(p0,.09*f.tx*s,.058,.09*f.tz*s),off(p1,.09*f.tx*s,.058,.09*f.tz*s),.019,brass,.143,BRASS);
    }
  }
  for(let i=1;i<count;i++){
    const z=i*bay;
    const tint=i>count*.57?ice:i<count*.31?honey:pearlBlue;
    const wide=i%3===0;
    local(0,-.366,z,r*2+.58,.569,wide?.514:.294,navy,0,GRILLE);
    local(0,4.221,z,r*2+.61,.844,wide?.514:.294,indigo);
    local(0,3.766,z,3.941,.168,.316,carbon);
    local(0,3.673,z,3.718,.028,.151,tint,1.613);
    for(const s of sides){
      local(s*r,1.968,z,.31,4.797,wide?.362:.206,indigo);
      local(s*(r-.159),2.016,z,.034,3.41,wide?.193:.107,brass,0,BRASS);
      local(s*(r-.181),1.613,z,.022,.79,.039,tint,1.117);
      const A=point(f.at(s*(r-.114),z),Y+3.128),B=point(f.at(s*1.427,z),Y+3.912);
      post(A,B,.124,steel,0,STEEL,.124,4);
      post(off(A,0,-.153,0),off(B,0,-.153,0),.023,tint,1.119);
    }
  }
  for(let i=0;i<count;i++){
    const z=(i+.5)*bay,tint=i>count*.57?ice:i<count*.31?honey:pearlBlue;
    local(0,.009,z,1.824,.016,bay-.049,navy,0,STONE);
    local(0,4.013,z,1.834,.111,bay-.369,carbon,0,GRILLE);
    local(0,3.943,z,.519,.041,bay-.688,steel);
    local(0,4.546,z,2.821,.102,bay-.596,carbon,0,GRILLE);
    local(0,4.61,z,2.39,.159,bay-.827,0x365574,.082,STEEL);
    for(let s of sides){
      local(s*.988,.013,z,.048,.023,bay-.083,brass,0,BRASS);
      local(s*1.061,.011,z,.018,.017,bay-.083,tint,.673);
      local(s*.799,3.957,z,.096,.14,bay-.469,ink);
      local(s*1.135,4.089,z,.123,.161,bay-.363,brass,0,BRASS);
      local(s*1.458,4.639,z,.107,.237,bay-.459,steel);
      local(s*1.933,4.575,z,.142,.127,bay-.573,i%4===1?tint:bronze,i%4===1?.64:.0,BRASS);
      local(s*.651,4.701,z,.071,.067,bay-.724,steel);
      detail(()=>{
        for(let j=-2;j<=2;j++){
          local(s*.806,.025,z+j*.467,.076,.014,.193,tint,.64,15);
          local(s*1.741,3.998,z+j*.499,.662,.145,.054,steel);
        }
      });
    }
    if(i%3===2){
      const a=point(f.at(0,z-.113),Y+.026);
      for(let s of sides)post(a,point(f.at(s*.132,z+.028),Y+.026),.012,tint,1.18);
    }
  }
  for(let k of [3,9]){
    const z=(k+.5)*bay;
    const c=f.at(1.684,z);
    bench(o,c[0],Y,c[1],2.092,f.angle-Math.PI/2,k===3?0x916245:0x326572);
    bridge.rect(f,1.684,z,1.004,2.116);
    shade(...c,.688,1.447);
    if(k===9)person('Bryn',4,'bridge',f.at(1.641,z-.212),f.angle-Math.PI/2,
      '坐在桥边等姐姐值完夜班一起看天亮。',.469);
    for(let s of sides){
      const p=f.at(1.715,z+s*1.433);
      fern(o,p[0],Y,p[1],.612);
      bridge.rect(f,1.715,z+s*1.433,.572,.537);
    }
  }
  for(let k of [1,6,11]){
    const z=(k+.5)*bay,p=f.at(-1.824,z);
    local(-1.819,.27,z,.68,.524,2.327,carbon,0,STONE);
    local(-1.819,.54,z,.717,.073,2.392,brass,0,BRASS);
    local(-1.463,.327,z,.044,.069,2.011,ice,.883);
    for(let j=-1;j<=1;j++){
      const pt=f.at(-1.814,z+j*.714);
      fern(o,pt[0],Y+.559,pt[1],.563+.187*(j===0),j?0x428b69:0x6a8b51);
    }
    bridge.rect(f,-1.821,z,.721,2.443);shade(...p,.587,1.514);
  }
  // Short routed cables on the underside, supported alongside the main truss.
  for(const u of [-1.629,-1.29,1.311]){
    post(point(f.at(u,.51),Y-.603),point(f.at(u,L-.87),Y-.603),.134,steel);
  }
  person('Otis',2,'bridge',f.at(-.779,17.82),f.angle,
    '沿桥检查灯带，看它还会不会跟着脚步亮起来。',null,f.at(-.779,34.589));
  o.finish();
}
export function buildPassage(work,plan){
  threshold(work,plan);foyer(work,plan);crossing(work,plan);
}

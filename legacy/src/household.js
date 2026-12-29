import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {bush} from './north-sunfold.js';
import {sideName} from './sound-houses.js';
const navy=0x242e49,glassBlue=0x4d8792,auburn=0x7f3538,sea=0x276967,honey=0xfbb966,oak=0x855039,cream=0xf2d5a3;
const cloth=[0x36676c,0xe29d6b,0x6376a8,0xb95248,0xeee4c8,0x47486c];
const ease=t=>{const u=max(0,min(1,t));return u*u*(3-2*u)};
const during=(t,a,b,f=.62)=>ease((t-a)/f)-ease((t-b)/f);
const tapeCase=(d,x,q,z,r,color)=>{
  d.place(x,q,z,r,()=>{
    d.box(0,.024,0,.303,.048,.204,color);
    d.box(0,.051,0,.267,.012,.136,cream,concrete);
    d.box(0,.057,.026,.245,.007,.064,navy);
    for(const e of either)d.cylinder(.066*e,.063,.028,.022,.008,silver,metal,8);
    d.box(-.013,.059,-.034,.187,.01,.008,auburn)
  })
};
export function mug(d,x,q,z,c){
 d.turn(x,q,z,[[0,.013],[.072,.013],[.086,.174],[.074,.18],[.071,.115],[0,.115]],c,metal,14,'y');
 d.cylinder(x,q+.138,z,.072,.004,0x452928,concrete,14);
 d.arc(x+.073,q+.103,z,.042,.011,-PI*.538,PI*.538,c,metal,10)
}
function loaf(d,x,q,z,r=.123){
 d.sphere(x,q+r*.46,z,r,0xc66a2b,timber,14,.634,1.776);
 for(let j=-1;j<=1;j++)d.profile(x,q+r*(j?.989:1.067),z+j*.106,r*1.32,.024,.027,cream,concrete,-.321)
}
function breadBoard(d,x,q,z){
 d.place(x,q,z,-.06,()=>{
   d.box(0,.026,0,.812,.056,.635,oak,timber);
   d.box(0,.067,0,.735,.026,.593,0xeee3cd,concrete);
   for(let j=-1;j<=1;j++)loaf(d,.223*j,.084,.017*j,.109)
 })
}
export function hardcover(d,x,q,z,w,color,r=0){
 d.place(x,q,z,r,()=>{
  for(let j=0;j<2;j++)d.box(0,.012+j*.074,0,.726*w,.016,w,color,timber);
  d.box(0,.049,0,.685*w,.06,.971*w,cream,concrete);
  d.box(-.353*w,.052,0,.041,.081,w,color,timber);
  d.box(.019,.097,-.106*w,.423*w,.009,.112*w,honey);
  d.box(.019,.097,.067*w,.28*w,.009,.021,brass)
 })
}
function pages(d,x,q,z,w){
 for(let e of either){
    d.box(x+.183*e,q,z,.354,.074,w,auburn,timber);
    d.box(x+.173*e,q+.038,z,.313,.051,w*.969,cream,concrete);
    for(let j=0;j<13;j++)d.box(x+.172*e,q+.068,z-w*.392+j*.031,(j%5===4?.132:.236),.004,.009,0x805552,timber)
 }
 d.trim([x,q+.073,z-w*.5],[x-.055,q+.078,z+w*.581],.018,0x913d3d)
}
function gear(d,r,n,col,tint){
 d.band(0,0,0,r*.649,r*.885,.055,col,metal,n*2);
 d.disk(0,0,.018,r*.221,.116,col,metal,12);
 for(let j=0;j<n;j++){
    const b=tau*j/n,P=v=>[cos(b)*r*v,sin(b)*r*v];
    d.segment(P(.821),P(1),0,r*3.021/n,.054,col,metal,r*2.14/n);
    if(j%3===0)d.segment(P(.183),P(.737),0,.035,.037,tint)
 }
 d.disk(0,0,.111,.049,.101,iron,metal,10)
}
function laundry({d,h,live,prop,home,shared}){
 const water=0x78c7da;
 // Spinning drums have a separate front rim and a fixed glass window.
 const moving=[];
 for(const e of either){
   for(let j=0;j<3;j++){
     const x=e*3.8095+(j-1)*1.116;
     const o=live(x,.887,-3.231,v=>{
       v.disk(0,0,0,.323,.027,0x242e40,metal,24);
       for(let i=0;i<5;i++){
         const a=tau*(i+.54*j)/5,c=cloth[(i+j*2+6+e)%6];
         v.arc(0,0,.024,.217,.053,a,a+.703,c,timber,7);
         v.disk(.131*cos(a),.131*sin(a),.021,.063,.017,c,metal,7)
       }
     });
     d.band(x,.887,-3.19,.283,.333,.055,brass,metal,24);
     d.arc(x,.887,-3.162,.268,.007,.477,1.974,lit(blue,.76),light,13);
     moving.push({o,j,e})
   }
 }
 sign(h,'fold',0,2.864,-4.093,1.881,0,1.393);
 for(const e of either){
   for(let k=0;k<2;k++){
     d.box(e*1.477,1.068+k*.11,-3.937,.643,.109,.535,cloth[2*k+1+e],timber);
     d.box(e*1.477-.166,1.068+k*.11,-3.664,.038,.106,.014,cream,concrete)
   }
   for(let i=0;i<2;i++){
     let u=e*(.637+i*.269);
     d.box(u,1.186,-3.981,.225,.357,.265,i?water:cream);
     d.cylinder(u,1.414,-3.981,.068,.104,i?slate:brass,metal,9);
     d.box(u,1.213,-3.838,.158,.133,.027,i?cream:navy)
   }
 }
 d.trim([-2.114,1.88,-3.945],[2.114,1.88,-3.945],.021,silver);
 for(let e of either){
    // Cuffs clipped to a slightly slack line, five fingers at different lengths.
    const c=e>0?0xc78856:0xa9653f,x=e*.179;
    d.box(x,1.707,-3.901,.19,.267,.076,c,timber);
    for(let j=0;j<4;j++)d.box(x+(j-1.5)*.048,1.544+abs(j-1)*.013,-3.901,.045,.114-abs(j-1)*.024,.063,c,timber);
    d.trim([x+.069*e,1.717,-3.901],[x+.165*e,1.59,-3.883],.062,c,timber);
    d.box(x,1.823,-3.895,.209,.052,.099,navy);
    d.box(x,1.879,-3.931,.031,.118,.101,cream)
 }
 let at=-33;
 const cycle=t=>t>=at&&t-at<18?t-at:-1;
 prop.prompt=t=>cycle(t)<0?'按下脱水键　·　最后一缸':'再次按下　·　停转';
 prop.use=(t,audio)=>{
    if(cycle(t)>=0){at=-33;audio.touch('stop');return ['停下来的这几秒，还能听见隔壁修表铺的整点铃。']}
    at=t;audio.touch('wash');return ['白色滚筒转起来了。晾衣绳上挂着约克的旧手套。']
 };
 const button=live(0,1.153,-3.709,v=>{v.box(0,0,0,.432,.184,.183,iron);v.lamp(0,.039,.098,.357,.033,.024,water,2.77)});
 prop.state=t=>({cycle:cycle(t),spin:moving[1].o.rotation.z});
 prop.update=t=>{
   const c=cycle(t),w=c<0?0:ease(c/.74),r=c<0?0:ease(c/18);
   // Every drum returns to its actual starting angle, with no snap at rest.
   for(const {o,j,e}of moving)o.rotation.z=tau*e*(j+6)*r;
   button.position.y=1.153-.07*w*(1-ease((c-16)/2))
 };
 home('Odel',2,'等晾衣绳空出来的邻居',3.028,-1.91,-2.43,()=>cycle(home.time)>0?'看，动得最慢的那台里头是被单。风吹进来，会鼓成一整只白鲸。':'我把最后一缸空给楼上了。等他们回家，河风正好能把水汽带走。')
}
// Returning long after 04:53 should never erase which train was first.
// Specific hand-ins and the running watch still have priority.
function byronAtDawn({first,arrivals}){
 if(first==='crew')return arrivals===1?'他们一下车就把表递过来了。你看，表带都拆完了，汤还没来。':'今早工班先到。我把表带拆下来，刚找齐那几根小销子，送汤的就来了。';
 return arrivals===1?'汤从对岸送过来了。戴这只表的人呢？还在等下一趟车。':'今早蓝筐先到。等他们来修表，门前送来的汤都结了层皮。我拿店里那只小炉子热了两次。'
}
function rheaAtDawn({first,arrivals}){
 if(first==='produce')return arrivals===1?'今早蓝筐先到。碗我先扣上，等他们下了车再揭。':'菜比人先到。等他们那会儿，盖碗一直没揭。看蓝筐前那只，盖子上还挂着水呢。';
 return arrivals===1?'换班的人先回来了。让他们拿面包垫垫肚子，菜还在路上。':'工班比菜早到一趟。外头那几位，等汤的工夫把半条面包分光了。'
}
function regulator({d,h,live,home,prop}){
  const frame=0x5a3731;
  d.box(0,2.263,-4.199,2.01,2.362,.209,frame,timber);
  d.box(0,2.198,-4.076,1.707,2.243,.055,navy,grate);
  for(let e of either){
    d.box(.92*e,2.242,-4.03,.081,2.121,.231,brass);
    for(let k=0;k<4;k++){
      const u=e*(1.207+k*.194);
      d.disk(u,1.218,-3.964,.099,.163,iron,metal,14);
      d.band(u,1.218,-3.867,.079,.099,.062,copper,metal,16);
      d.trim([u,1.218,-3.826],[u+.048*cos(k+e),1.218+.053*sin(k+e),-3.826],.009,pearl)
    }
    d.box(1.486*e,1.056,-4,.981,.081,.631,0xb6723e,timber)
  }
  const arms=live(-.383,2.676,-3.751,v=>{
     v.trim([0,0,0],[0,-1.331,0],.052,brass);
     v.disk(0,-1.203,.034,.155,.112,copper,metal,24);
     v.band(0,-1.203,.104,.113,.145,.029,lit(ivory,1.383),light,24);
     v.disk(0,-1.203,.134,.051,.041,brass,metal,12)
  });
  const wheels=[[-.383,2.676,.442,24,brass],[.24,2.676,.215,12,tin],[.572,2.295,.321,18,copper]].map(([u,v,r,k,c])=>live(u,v,-3.95,o=>gear(o,r,k,c,brass)));
  d.disk(-.383,2.676,-3.726,.112,.122,iron,metal,14);
  for(let j=0;j<24;j++){
    const a=tau*j/24;
    d.radial(-.383,2.676,-3.915,a,.493,j%3?.517:.553,.023,.048,lit(j%3?honey:blue,1.142),light)
  }
  d.trim([.572,2.302,-3.77],[.572,2.061,-3.77],.042,brass);
  sign(h,'parts',.483,1.677,-3.834,.87,0,1.74);
  const ph=live(.476,1.176,-3.681,v=>{
     v.disk(0,0,0,.063,.077,slate);
     v.band(.093,0,.048,.039,.061,.031,brass,metal,14);
     v.band(-.093,0,.048,.039,.061,.031,brass,metal,14)
  });
  let at=-33;
  const active=t=>t>=at&&t-at<23.08;
  const travel=t=>t<at?0:min(1,(t-at)/23.08);
  prop.state=t=>({wound:active(t),phase:travel(t),angle:arms.rotation.z});
  prop.prompt=t=>active(t)?'拨停钟摆':'给船钟上弦';
  prop.use=(t,audio)=>{
    if(active(t)){at=-33;audio.touch('stop');return ['铜摆停住了。窗里那几块表，各自还走着各自的时间。']}
    at=t;audio.touch('clock');
    return ['齿轮咬住了。两个钟点之间刚好够一艘驳船通过西闸。']
  };
  prop.update=t=>{
    const k=travel(t),b=k*24*PI,fade=during(k,0,.922,.078);
    const m=(3*ease(k)+.00097*sin(b)*fade)*tau;
    wheels[0].rotation.z=m;wheels[1].rotation.z=PI/12-m*2;wheels[2].rotation.z=m*4/3+PI/18;
    arms.rotation.z=.321*sin(b)*fade;
    ph.rotation.z=tau*ease(k*29)
  };
  home('Byron',5,'收藏坏表的人',-2.993,-1.743,2.184,q=>active(home.time)?'听着像慢了半拍吧？我用的旧表壳，后背刻着我妈家的门牌。':
    q?.arrivals?byronAtDawn(q):'我喜欢走得不准的表。我家三只表，一只慢两分，一只快三分，剩下那只我干脆给它停了。')
}
function exchange({d,h,live,home,prop,within}){
 const steel=0x65788e;
 const colors=[0xb85c4a,0x8187b6,0xa68459,0x4b8688];
 sign(h,'bench',0,3.14,-3.983,1.872,0,1.523);
 // Recessed twin spools, felt pressure pads and a small tungsten scale.
 d.box(0,2.037,-4.103,1.824,1.508,.421,navy,grate);
 d.box(0,2.067,-3.871,1.736,1.381,.071,steel);
 d.box(0,2.307,-3.813,1.668,.851,.063,ink);
 const hubs=[];
 for(let e of either){
   const X=e*.407;
   hubs.push(live(X,2.313,-3.707,v=>{
      v.disk(0,0,-.046,.368,.092,0x37222b,grate,24);
      v.disk(0,0,.026,.24,.049,0x683731,timber,24);
      v.band(0,0,.042,.329,.368,.024,silver,metal,24);
      for(let i=0;i<3;i++){
         const a=tau*(i/3+.072);
         v.radial(0,0,.046,a,.056,.345,.092,.034,silver,metal,.037)
      }
      v.disk(0,0,.062,.106,.032,brass,metal,14);
      v.disk(0,0,.083,.062,.032,ink,metal,10);
      v.box(.119,0,.08,.031,.031,.036,e>0?honey:blue)
   }));
   d.trim([X+e*.259,2.232,-3.732],[e*.272,1.912,-3.732],.023,oak);
   d.disk(e*.274,1.904,-3.737,.052,.12,slate,metal,12);
   d.disk(e*.578,1.623,-3.757,.118,.161,iron,metal,14);
   d.band(e*.578,1.623,-3.67,.076,.101,.021,brass,metal,14);
   const u=1.602*e;
   d.box(u,1.81,-3.788,.082,1.612,.074,brass);
   d.box(u,1.06,-3.905,.489,.091,.548,ink);
   // Padded circumaural cups, sprung head band and uncoiled lead.
   d.arc(u,1.967,-3.656,.277,.025,-.184,PI+.184,slate,metal,18);
   d.arc(u,1.967,-3.656,.252,.033,.58,PI-.58,cloth[e+1],timber,14);
   d.trim([u,2.184,-3.67],[u,2.184,-3.892],.031,brass);
   for(let s of either){
      d.cylinder(u+s*.257,1.836,-3.681,.146,.074,e===-1?0xb16948:0x4e7078,metal,14,'x');
      d.cylinder(u+s*.194,1.836,-3.681,.133,.085,ink,grate,14,'x');
      d.cylinder(u+s*.308,1.836,-3.681,.084,.048,brass,metal,10,'x')
   }
   let p=[u-.26*e,1.715,-3.686];
   for(let i=1;i<=16;i++){
     const q=i/16,P=[u-e*(.261+.768*q),1.715-q*.284-.452*sin(PI*q),-3.686-.107*sin(q*PI)];
     d.trim(p,P,.014,ink);p=P
   }
   for(let j=0;j<2;j++)tapeCase(d,e*.906,1.013+j*.067,-3.927+j*.071,e*(.307-j*.567),colors[(j+1+e)%4])
 }
 d.box(0,1.904,-3.731,.548,.052,.049,oak);
 d.box(0,1.762,-3.754,.775,.108,.137,ink);
 for(let j=0;j<5;j++)d.box(.145*(j-2),1.475,-3.69,.126,.067,.176,j===0?auburn:silver);
 d.box(0,1.121,-3.914,1.041,.225,.411,ink);
 d.box(0,1.138,-3.701,.846,.121,.05,steel);
 d.lamp(0,1.267,-3.728,.912,.062,.058,blue,.77);
 const lights=[],button=live(0,1.104,-3.63,v=>tapeCase(v,0,0,0,0,0x565e96));
 for(let i=0;i<13;i++)lights.push(live((i-6)*.052,1.724,-3.665,v=>v.lamp(0,.036,0,.035,.077,.021,i>9?orange:i>6?ivory:blue,1.74)));
 let audio=null;
 const read=()=>audio?.tapeState()||{side:-1,elapsed:0};
 prop.state=()=>({...read(),reels:hubs.map(q=>q.rotation.z)});
 prop.listen=true;
 prop.prompt=()=>['试听 A 面　·　窗沿上的雨','翻到 B 面　·　桥下的影子','退带　·　听街上的声音'][read().side+1];
 prop.use=(t,a)=>{
   audio=a;
   const s=(read().side+2)%3-1;
   a.touch('tape');a.houseTape(s,within);
   return [s===-1?'磁带弹出来了。窗外还能听见车轮压过轨缝。':(s?'B':'A')+' 面　/　'+sideName(s)+'　·　'+(s?'再按 E 退带':'再按 E 翻面')]
 };
 prop.update=t=>{
    const {side,elapsed}=read(),n=side===-1?0:elapsed;
    for(let j=0;j<2;j++)hubs[j].rotation.z=(side?1:-1)*n*(1.829+.323*j);
    button.position.z=-3.63-.214*(side<0?0:ease(elapsed/.362));
    const power=side===-1?0:((n*(side?102:81)/30)%1);
    for(let j=0;j<13;j++){
       lights[j].scale.y=side<0?.083:.17+.83*max(0,(1-power*.923)*sin(n*3+j*.159)**2+.206*sin(n*17+j)**2);
       lights[j].visible=j<4||side!==-1&&j<8+4*sin(n*4)
    }
 };
 home('Una',4,'会把歌名写反的人',3.716,-2.094,-2.123,()=>read().side===0?'A 面我在这扇窗底下录的。雨小的时候，能从水声里听见对面楼有人弹琴。':read().side===1?'这首的拍子是桥接缝。夜班车空着开回去的时候，声音反而亮。':'我的字是写给玻璃外面的人看的。从里面读，当然全是反的。')
}
function readingRoom({h,d,live,shared,prop,home}){
  sign(h,'herb',0,2.759,-4.144,1.877,0,1.91);
  for(const e of either){
    d.box(.957*e,2.187,-4.109,.066,.747,.331,copper);
    d.trim([.917*e,1.878,-4.044],[.917*e,1.616,-4.293],.044,silver)
  }
  d.box(0,1.843,-4.041,1.97,.079,.579,oak,timber);
  d.lamp(0,1.785,-3.966,1.791,.036,.167,ivory,1.159);
  for(let j=0;j<6;j++)loaf(d,(j-2.5)*.281,1.92,-3.977,.124);
  for(let j=0;j<3;j++)hardcover(d,-1.54,1.007+j*.097,-3.956,.494,cloth[j],.231*j-.279);
  pages(d,-.766,1.074,-3.898,.486);
  mug(d,-1.512,1.295,-3.923,sea);
  d.box(1.39,1.051,-3.97,.962,.086,.69,brass);
  const loafs=live(1.384,1.097,-3.958,v=>breadBoard(v,0,0,0));
  // A borrowed bookmark, specular lettering and a little paper bag for two.
  for(let j=0;j<6;j++){
    d.box(.467,1.021+j*.044,-4.041,.464,.042,.411,j%2?0xc19260:cream,timber);
    d.box(.442,1.026+j*.044,-3.821,.151,.028,.021,sea)
  }
  let start=-100;
  prop.state=()=>({loaf:shared.loaf});
  prop.prompt=()=>['捎一份面包去东岸厨房','把面包放回书架','翻翻今晚的借书登记'][shared.loaf];
  prop.use=(t,a)=>{
    start=t;a.touch('book');
    if(shared.loaf===2)return ['末行夹了一张船票。背面写着「借一天就好，明天我要念完给她听。」'];
    shared.loaf=1-shared.loaf;
    return [shared.loaf?'三只小圆面包还热。东岸街坊厨房的第一锅汤已经开了。':'把面包放回了木盘。有人还会来捎一趟。']
  };
  prop.update=t=>{
    const w=ease((t-start)/.423),lift=shared.loaf?w:1-w;
    loafs.visible=shared.loaf!==2&&lift<1;
    loafs.position.y=1.097+lift*.251;
    loafs.position.z=-3.958+.391*lift
  };
  home('Kitt',0,'在书房读夜车时刻表的人',-3.314,-2.172,2.728,()=>shared.loaf===0?'借书用一张旧车票就行。面包不用票，谁过河谁带。':shared.loaf===1?'记得把纸袋的口子敞着。捂太实，脆皮就软了。':'他们把空盘子还回来的时候，一般还有一碗汤。')
}
function plantRoom({h,d,live,prop,shared,home},seeds){
 const journal=seeds?'sown':'care';
 sign(h,journal,0,2.908,-4.083,1.874,0,1.66);
 for(let j=0;j<5;j++){
    const x=(j-2)*.391,k=seeds?.146:.11;
    d.box(x,2.07,-4.109,.369,.633,.412,0x3a5350);
    for(let i=0;i<2;i++){
       const q=1.924+i*.304;
       d.box(x,q,-3.844,.334,.276,.184,seeds?oak:glassBlue);
       d.box(x,q+.051,-3.736,.189,.063,.021,cream);
       d.box(x,q-.046,-3.712,.108,.034,.082,copper)
    }
    const u=1.556-j*.271;
    d.cylinder(u,1.16,-4.077,k*(seeds?.811:1),.294,(seeds?cloth: [sea,glassBlue,oak,sea,navy])[j],metal,11);
    d.cylinder(u,1.318,-4.077,k*.971,.034,seeds?copper:ink,metal,10);
    if(!seeds)bush(d,u,1.335,-4.077,.178+j*.011,67+j,8,false);
    else d.box(u,1.194,-3.949,.145,.055,.018,cream)
 }
 d.box(0,1.739,-4.037,2.016,.044,.538,tin);
 d.lamp(0,1.691,-3.789,1.892,.045,.051,0x84dabc,1.377);
 pages(d,-1.351,1.055,-3.938,.491);
 d.trim([-1.574,1.153,-4.139],[-1.253,1.156,-3.814],.027,honey);
 if(seeds){
   const pager=live(-.421,1.004,-3.957,v=>{
     for(let i=0;i<5;i++){
        v.box(0,.044*i+.036,0,.394,.034,.492,[cream,glassBlue,cream,oak,0xffdfa4][i]);
        v.box(-.028,.044*i+.045,.246,.247,.014,.013,0x5c3421)
     }
     v.box(0,.231,0,.284,.014,.217,sea);
     v.sphere(0,.238,0,.063,cream,concrete,8,.236)
   });
   d.box(.166,1.151,-4.115,.069,.308,.414,brass);
   const packet=live(.824,1.025,-3.766,v=>{
     v.box(0,.025,0,.728,.061,.264,copper);
     for(let i=0;i<5;i++){
       v.sphere(.146*(i-2),.06,0,.066,i%2?honey:cream,timber,8,.866,1.187)
     }
   });
   let at=-91;
   prop.state=()=>({packet:shared.seed});
   prop.prompt=()=>['借一包种子　·　读一页种植日志','把纸袋留给下一个邻居','读下一行铅笔字'][shared.seed];
   prop.use=(t,a)=>{
      at=t;a.touch('book');
      if(shared.seed===2)return ['「把你窗台上第一片叶子描在这页上吧。」纸上全是大小不同的绿影。'];
      shared.seed=1-shared.seed;
      return [shared.seed?'袋上画了半轮行星。邻楼插枝房的人用这个记号认家。':'纸袋回到了那本蓝皮册子上。']
   };
   prop.update=t=>{
      const k=ease((t-at)/.487),lift=shared.seed?k:1-k;
      pager.position.y=1.004+lift*.338;pager.visible=lift<1;
      packet.position.z=-3.766+.124*during(t-at,0,2.27,.47)
   };
   home('Noor',1,'把绿叶夹进书里的人',3.153,-1.985,-2.034,()=>shared.seed===2?'你看见那只带月牙的盆了吗？那是她以前用的汤碗。':'我奶奶只认叶子，不认编号。现在每个袋上都有她画的那轮星。')
 }else{
   d.cylinder(-.301,1.136,-3.923,.247,.271,0x9c5136,concrete,16);
   d.cylinder(-.301,1.239,-3.923,.281,.069,brass,metal,16);
   d.cylinder(-.301,1.272,-3.923,.221,.032,0x302226,concrete,14);
   d.arc(-.309,1.129,-3.674,.074,.015,.209,3.894,cream,metal,9);
   const plant=live(-.301,1.289,-3.923,v=>bush(v,0,0,0,.401,333,14,true));
   const stake=live(-.299,1.254,-3.732,v=>{
      v.box(0,.113,0,.018,.226,.014,oak);
      v.box(0,.19,0,.189,.103,.016,cream);
      v.arc(0,.191,.012,.032,.006,.276,3.95,oak,metal,9)
   });
   let last=-98,inWater=false,at=-70;
   prop.state=()=>({packet:shared.seed,cutting:!inWater});
   prop.prompt=()=>shared.seed===1?'把种子放进月牙盆，留下日期':inWater?'把薄荷放回窗台':'把薄荷移到水盘边';
   prop.use=(t,a)=>{
      a.touch('leaf');
      if(shared.seed===1){shared.seed=2;at=t;return ['插好月牙牌。下一位借种子的人，可以在日期旁添一笔。']}
      last=t;inWater=!inWater;
      return [inWater?'新叶碰到水面，手指上沾了一点清凉的味道。':'把薄荷搬回了窗台。外头的列车又亮了一格窗。']
   };
   const tray=live(.757,1.029,-3.694,v=>{
      v.box(0,.023,0,.929,.044,.246,glassBlue);
      v.box(0,.049,0,.898,.016,.222,lit(blue,.64),light)
   });
   prop.update=t=>{
     const k=ease((t-last)/.663),r=inWater?k:1-k;
     plant.position.x=-.301+r*.981;plant.position.z=-3.923+.221*r;
     plant.position.y=1.289-.231*r+.278*sin(k*PI);
     stake.visible=shared.seed===2;stake.position.y=1.254+.21*(1-ease((t-at)/.487));
     tray.position.y=1.029+.006*sin(t*.64)
   };
   home('Suri',3,'月牙盆的主人',-3.649,-2.197,2.141,()=>shared.seed===2?'谢谢你记了日子。我只记得它是那天晴棚送来第一车番茄时种下的。':'你听说过种子图书馆吗？他们借的是种子，还的时候带一张画就行。')
 }
}
function kitchen({d,h,live,prop,home,shared}){
 const pan=0xac4c38;
 sign(h,'roost',0,2.926,-4.067,1.864,0,1.561);
 d.box(0,2.45,-4.122,1.987,.045,.052,copper);
 for(let i=0;i<7;i++){
   const x=i<2?-.956+.207*i:.22+(i-2)*.182,j=i%2;
   d.box(x,2.215,-4.094,.029,.453,.039,tin);
   d.ring(x,2.45,-4.101,.051,.014,brass,metal,12,5);
   if(j)d.disk(x,1.947,-4.079,.096,.032,brass,metal,14);
   else d.box(x,1.951,-4.079,.104,.132,.047,oak,timber)
 }
 d.cylinder(-.218,1.063,-3.923,.391,.11,iron,metal,22);
 d.cylinder(-.218,1.125,-3.923,.344,.023,lit(orange,1.577),light,20);
 d.turn(-.218,1.132,-3.923,[[0,.01],[.287,0],[.33,.068],[.352,.38],[.373,.404],[.37,.435],[.341,.435],[.321,.344],[.302,.076],[0,.042]],pan,metal,24,'y');
 d.cylinder(-.218,1.456,-3.923,.335,.025,0xda6c23,metal,20);
 for(let j=0;j<21;j++){
   const r=.071+(j%4)*.069,u=j*2.4;
   d.sphere(-.218+cos(u)*r,1.47,-3.923+sin(u)*r,.037,[0x9cb745,honey,0xc64221][j%3],concrete,7,.62)
 }
 for(let e of either)d.box(-.218+.389*e,1.438,-3.923,.186,.059,.098,brass);
 for(let j=0;j<5;j++)d.turn(-1.427,1.006+j*.061,-3.898,[[0,.022],[.105,.016],[.219,.159],[.191,.159],[.097,.062],[0,.055]],j%2?sea:cream,metal,12,'y');
 mug(d,1.613,1.006,-3.773,glassBlue);mug(d,1.435,1.006,-4.083,cream);
 const lid=live(-.218,1.556,-4.265,v=>{
    v.turn(0,0,.342,[[0,0],[.376,0],[.386,.029],[.289,.074],[.183,.094],[0,.109]],tin,metal,24,'y');
    v.cylinder(0,.139,.342,.094,.103,navy,metal,12);
    v.cylinder(0,.201,.342,.107,.042,brass,metal,12)
 });
 const bread=live(.917,1.006,-3.934,v=>breadBoard(v,0,0,0));
 const steam=[0,1,2,3].map((k)=>live(-.189,1.513,-3.94,v=>{
    for(let j=0;j<5;j++)v.sphere(.083*sin(j),j*.047,.04*cos(2*j),.018,0x9fc6c7,metal,5,1.231)
 }));
 let start=-2,open=false,delivered=-99;
 prop.use=(t,a)=>{
   start=t;
   if(shared.loaf===1){
     a.touch('book');shared.loaf=2;delivered=t;open=true;
     return ['纸袋一打开，汤碗就挪过来了。最后一个面包，留给还在桥上等车的人。']
   }
   open=!open;a.touch(open?'lid':'stop');
   return [open?(shared.loaf===2?'面包蘸着汤。今天有人记得捎来一整份。':'晴棚的红汤咕嘟了一下。木盘空着，隔湖书房的面包还没到。'):'盖好锅盖。灶旁的便签写着「晚一点来也有你的」。']
 };
 prop.prompt=()=>shared.loaf===1?'把书房的面包放上餐桌':open?'盖上锅盖　·　给晚来的人留一碗':'掀开锅盖';
 prop.state=()=>({open,loaf:shared.loaf,lid:lid.rotation.x});
 prop.update=t=>{
   const k=ease((t-start)/.756),amount=open?k:1-k;
   lid.rotation.x=-1.341*amount;
   bread.visible=shared.loaf===2;bread.position.y=1.006+.177*(1-ease((t-delivered)/.425));
   steam.forEach((obj,j)=>{
     const q=((t*.674+j*.25)%1+1)%1;
     obj.visible=amount>.63;
     obj.position.set(-.203+.162*sin(j*2.18+q),1.507+q*.68,-3.89+.152*cos(j+q*5));
     obj.scale.setScalar(sin(q*PI)*.743)
   })
 };
 home('Rhea',4,'借厨房庆生的邻居',2.977,-2.191,-2.146,q=>shared.loaf===2?'一整盘，正合适。今天是她第一次生日不用坐夜车回家。':q?.arrivals?rheaAtDawn(q):open?'我只会用这么大的锅煮汤，家里塞不下。进来就坐，当自己家。':'别拘束。这地方谁都能来，灶是合伙买的，汤是我煮的。')
}

// Shared items live only for this walk. The same local coordinates are
// used for the prop animation, route entry, listener and neighbour bounds.
export function household(kit,h,d,block,position,front,s,a){
 const shared=kit.api.domestic??={loaf:0,seed:0,people:[]};
 const [X,Z]=position(0,front),id=block.id;
 const inside=(p,range,limit)=>abs(p.z-Z)<range&&s*(p.x-X)<limit&&s*(p.x-X)>-3.542&&abs(p.y-y-1.74)<1.35;
 const within=p=>inside(p,6,.065);
 const prop={id:block.label,at:block.inside,near:p=>inside(p,2.546,-.591)};
 const rack=new T.Group();rack.name='Personal objects · '+block.name;rack.position.set(X,y,Z);rack.rotation.y=a;kit.group.add(rack);
 function live(x,v,z,draw){
   const b=new Press();draw(b);
   const obj=kit.add(b,block.label+' · movement',Infinity,false,{moving:true,parent:rack});
   obj.position.set(x,v,z);return obj
 }
 function home(name,style,role,u,v,aim,voice){
    const [x,z]=position(u,front+v);
    shared.people.push({name,style,role,x,y:y+.084,z,yaw:a+aim,voice,within,room:id})
 }
 home.time=0;
 const kitRoom={d,h,live,home,shared,prop,within};
 if(id===42)laundry(kitRoom);
 else if(id===52)regulator(kitRoom);
 else if(id===62)readingRoom(kitRoom);
 else if(id===72)exchange(kitRoom);
 else if(id===56)kitchen(kitRoom);
 else plantRoom(kitRoom,id===36);
 kit.api.local.push(prop);
 kit.changes.push((t,p,camera)=>{
    home.time=t;
    rack.visible=abs(p.x-X)+abs(p.z-Z)+abs(p.y-y)<62/(camera.userData.lodScale||1);
    if(rack.visible)prop.update(t)
 })
}
export function houseNeighbours(scene,append){
  for(const resident of scene.userData.atlasCity.domestic.people){
    const {yaw,room}=resident;
    append({...resident,private:false,sample(t){
      const u=t+.852*room;
      this.yaw=yaw+.121*cos(u*.314);
      this.lookYaw=.28*sin(u*.687);this.lookPitch=.173+.115*cos(u*.783);
      this.act=sin(u*.515)>.77?'wrist':cos(u*.312)>.26?'watch':'idle';
      return this
    }})
  }
}

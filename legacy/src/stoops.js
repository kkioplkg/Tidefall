import * as T from 'three';
import {tools,makeHouseMaterial,METAL,WOOD,GLAZE,LAMP,PANE,VENT,MESH,CANE} from './stoops-kit.js';
import {armchair,table,hanging,plant,festoon,washing,bicycle,unit,radio,aerial,cat,scope} from './stoops-life.js';
import {lofts,railFlats} from './stoops-lofts.js';

const black=0x181a29,navy=0x2e3449,iron=0x475064,alum=0x808598,bronze=0xb58453,
  teak=0x835341,copper=0xb46d48,sage=0x496c62,cream=0xbab3a1,seat=0x9f5845;
const warm=[.78,.374,.161],honey=[.519,.227,.109],ice=[.109,.317,.446],
  shade=[.036,.049,.081],coral=[.536,.153,.134],violet=[.173,.129,.332],aqua=[.126,.389,.31],
  dusk=[.131,.092,.097],cloud=[.313,.29,.288],offwhite=[1.04,.818,.592];
const both=[-1,1],mul=(c,k)=>c.map(v=>v*k);

// View-facing offset, width, frame pattern, interior light, outdoor fixture.
// Patterns 0–4 are the sliding door, fanlight, atelier, bay, and dormer.
const windows={
  12:[.41,5.53,2,dusk,'tuner'],19:[-.19,4.62,4,violet],
  14:[.44,5.53,0,honey,'wash'],13:[-.14,4.81,1,warm,'wireless'],
  16:[.39,5.29,2,honey,'cycle'],15:[-.35,5.18,3,ice],
  18:[.46,5.76,4,coral,'tea'],17:[-.24,5.07,0,aqua,'green'],
  10:[.52,5.62,2,cloud],7:[1.014,2.54,4,ice],
  0:[.42,5.52,2,warm,'wash'],2:[-2.31,2.76,1,coral],
  8:[.27,3.51,2,dusk],4:[.04,4.54,0,warm,'music'],
  1:[-.17,4.91,4,violet,'cycle'],3:[-.46,4.73,3,aqua],
  21:[-.27,5.07,1,honey,'green'],24:[.372,5.37,2,shade],
  29:[-.26,5.08,0,warm,'tea'],25:[-.206,4.91,3,ice],
  28:[.46,5.65,4,ice,'stars'],31:[-.391,5.07,3,honey],
  22:[.37,5.52,0,aqua,'wash'],27:[-.431,5.67,2,cloud,'cycle']
};
const high={
  13:[.52,4.68,4,dusk],14:[-.71,3.32,2,shade],16:[-1.06,4.12,1,cloud],
  18:[1.34,4.16,2,shade],17:[-.19,4.62,3,honey],12:[-1.55,3.36,0,ice],
  2:[-.162,5.605,0,honey,'tea'],8:[.147,4.52,4,cloud],
  0:[-.973,3.82,1,dusk],10:[.81,4.27,2,violet],1:[1.08,3.61,4,shade],
  3:[-.266,4.633,2,cloud],25:[.12,4.407,1,shade],29:[.13,4.06,4,cloud],
  28:[-1.74,3.51,2,dusk],27:[-1.34,3.62,1,honey],21:[1.312,3.359,2,dusk]
};
function guard(h,x,y,w,d,kind){
  const {rod,box,detail}=h;
  const l=x-w*.5,r=x+w*.5;
  const frame=kind===1?bronze:kind===2?alum:iron;
  const top=y+1.061;
  rod([l,top,d],[r,top,d],.039,kind===1?teak:frame);
  rod([l,y+.122,d],[r,y+.122,d],.029,frame);
  for(const u of [l,r]){
    rod([u,top,.24],[u,top,d],.034,frame);
    rod([u,y+.56,.21],[u,y+.56,d],.018,frame);
    rod([u,y+.114,.21],[u,y+.114,d],.021,frame);
  }
  const n=Math.ceil(w/1.27);
  for(let j=0;j<=n;j++){
    const u=l+j*w/n;
    box(u,y+.51,d,.047,1.11,.059,frame,METAL);
    if(j<n){
      const span=w/n;
      if(kind===2&&j!==1)box(u+span*.5,y+.264,d,span-.042,.259,.053,iron,MESH);
      detail(1,()=>{
        if(kind===1){
          for(let k=1;k<5;k++)rod([u+k*span*.2,y+.12,d],[u+k*span*.2,top,d],.015,frame);
          rod([u,y+.854,d],[u+span,y+.854,d],.021,brassTone);
        }else for(let k=0;k<3;k++)rod([u,y+.338+.231*k,d],[u+span,y+.338+.231*k,d],.012,frame);
      });
    }
  }
}
const brassTone=0xe3944f;
function balcony(h,x,y,w,d,kind){
  const {box,rod,detail}=h;
  box(x,y-.109,d*.5,w+.111,.207,d+.182,navy,METAL);
  box(x,y-.133,d+.121,w+.138,.133,.07,kind===1?teak:iron,kind===1?WOOD:METAL);
  box(x,y-.061,d+.148,w+.158,.024,.03,kind===1?bronze:alum,METAL);
  for(const s of both){
    const u=x+s*(w*.5-.38);
    box(u,y-.199,d*.5,.133,.108,d,iron);
    if(y>5.62)rod([u,y-.715,.053],[u,y-.229,d-.28],.051,alum);
  }
  detail(1,()=>{
    for(let j=0;j<13;j++)box(x+(j-6)*(w-.229)/13,y-.207,d*.49,.093,.042,d-.33,iron,METAL);
  });
  guard(h,x,y,w-.092,d,kind);
}
function bay(h,x,y,w,f,c,porch,style){
  const {box,skin,rod,q,panel,detail,lamp,rand}=h;
  const side=f===1?teak:f===2?iron:f===3?sage:navy;
  const edge=f===1?bronze:style===0?copper:style===1?alum:cream;
  const door=!!porch;
  const sill=y+(door?.114:f===3?.626:.51),top=y+(f===4?2.323:2.537);
  const height=top-sill,hc=(top+sill)*.5,depth=f===3?.79:door?.361:.441;
  const left=x-w*.5,right=x+w*.5;
  const corner=f===3?.634:.01;
  const sideWidth=f===3?.48:.073;
  h.box(x,hc,.142,w+.18,height+.17,.159,black);
  box(x,sill-.059,depth*.5,w+.213,.133,depth+.155,side,METAL);
  box(x,top+.064,depth*.5,w+.207,.111,depth+.215,side,METAL);
  if(f===3)for(const s of both){
    const u=x+s*w*.5;
    q([u,sill,.206],[u-s*corner,sill,depth],[u-s*corner,top,depth],[u,top,.206],mul(c,.41),PANE);
    box(u,hc,.221,.102,height,.189,edge,METAL);
    box(u-s*corner,hc,depth,.112,height,.116,edge,METAL);
  }
  const l=left+corner,r=right-corner,n=f===4?2:f===2?5:w>4.99?4:3;
  const split=top-(f===1?.45:f===2?.373:.238);
  const plane=depth-.047;
  const parts=Array.from({length:n+1},(_,j)=>l+(r-l)*j/n);
  for(let j=0;j<n;j++){
    const a=parts[j],b=parts[j+1],u=(a+b)*.5,z=plane-.054;
    const dark=(f===0&&j===0)||(f===4&&j===n-1);
    const glow=dark?mul(c,.173):mul(c,.68+.27*rand());
    panel(u,hc,z,b-a-.015,height,glow,PANE);
    if(f===4&&dark){
      for(let k=0;k<4;k++)box(u,sill+.18+.49*k,z+.046,b-a-.046,.418,.109,navy,VENT);
    }
    if(j===Math.floor(n*.5)){
      lamp(u,hc+.41,depth+.317,c,.963,1.61);
      if(f===0&&door){
        box(a+.132,sill+1.08,depth+.028,.039,.426,.049,bronze,METAL);
        box(a+.218,sill+.218,depth-.026,b-a-.238,.293,.048,side,WOOD);
      }
    }
    if(f===1){
      const arch=Array.from({length:9},(_,k)=>{
        const a=k*Math.PI/8;
        return [u+Math.cos(a)*((b-parts[j])*.5-.027),split+Math.sin(a)*.417,depth+.019];
      });
      h.pipe(arch,.036,edge,METAL,5);
      for(const k of [2,4,6])rod([u,split,depth+.019],arch[k],.017,bronze);
    }
  }
  for(let j=0;j<=n;j++){
    const a=parts[j],outside=j===0||j===n;
    box(a,hc,plane,outside?.139:.076,height+.09,.181,side,METAL);
    if(outside||f===0)box(a+.011,hc,depth+.056,.027,height+.068,.034,edge,METAL);
  }
  if(f!==4)box(x,split,depth-.013,r-l,.069,.083,side,METAL);
  if(f===2)box(x,sill+.532,depth-.03,r-l,.063,.062,side,METAL);
  if(f===0){
    const slats=Math.floor((r-l)*.37/.105);
    for(let j=0;j<slats;j++)box(l+j*.104+.019,hc,depth+.047,.058,height-.081,.082,teak,WOOD);
  }
  if(f===4){
    const u=(l+r)*.5;
    for(const t of [sill+.68,split-.71])box((l+u)*.5,t,depth-.012,u-l,.066,.079,iron);
    for(let j=0;j<3;j++)box(u+.262+j*.16,y+2.48,depth,.067,.238,.094,edge,METAL);
  }
  if(f===3){
    for(let j=1;j<4;j++)box(x,y+.085+j*.121,depth-.13,w-.31,.067,.196,iron,METAL);
    for(const s of both)rod([x+(w*.5-.315)*s,y+.02,.12],[x+(w*.5-.315)*s,sill-.05,depth-.19],.061,metalTone);
  }
  if(!door){
    box(x,top+.187,depth+.04,w+.281,.107,depth+.336,side,METAL);
    for(const s of both)rod([x+s*(w*.5-.11),top+.426,.161],[x+s*(w*.5-.11),top+.133,depth+.214],.024,alum);
    if(f===1||f===0)guard(h,x,sill+.017,w,depth+.393,f===1?1:0);
  }else{
    box(x,top+.106,.852,w+.271,.12,1.376,side,METAL);
    box(x,top+.042,.669,w-.173,.042,.071,mul(c,.82),LAMP);
    for(const s of both)rod([x+s*(w*.5-.071),y+2.89,.06],[x+s*(w*.5-.071),top+.115,1.453],.021,alum);
  }
  detail(1,()=>{
    for(const s of both){
      const u=x+s*(w*.5+.08);
      box(u,hc,.201,sideWidth,height+.19,.227,iron,METAL);
      box(u,top+.118,.422,.114,.092,.179,edge,METAL);
    }
    if(!door&&f!==3&&rand()>.295){
      const u=w*(f===4?.258:f===1?-.146:.273);
      box(x+u,sill+.082,.573,.887,.21,.241,edge,WOOD);
      for(const s of both)rod([x+u+s*.302,sill-.221,.094],[x+u+s*.302,sill-.041,.649],.026,alum);
      for(const offset of [-.291,0,.291])plant(h,x+u+offset,sill+.137,.634,.105,sage,offset===0?1:0);
    }
  });
}
const metalTone=0x5e6575;
function occupied(h,x,y,w,kind,id){
  const west=id>11&&id<20,central=id<11;
  const d=central?1.61:1.75,s=west?1:central?0:2;
  balcony(h,x,y,w+.131,d,s);
  h.detail(1,()=>{
    if(kind==='tea'||kind==='green'){
      const u=x+.493;
      armchair(h,u,y,.918,id===29?teak:sage);
      table(h,u-.88,y,1.022);
      plant(h,x-w*.375,y,.779,.226,bronze,0);
      if(kind==='green'){
        plant(h,x+.96,y,1.332,.192,walnut,2);
        hanging(h,x-w*.283,y+2.62,1.436,.169);
        hanging(h,x+w*.343,y+2.62,1.403,.198);
      }else{
        hanging(h,x-w*.29,y+2.62,1.316,.207,true);
        festoon(h,x,y+2.513,1.444,w-.226,9);
      }
    }
    if(kind==='cycle'){
      bicycle(h,x-.667,y,1.176);
      h.box(x+1.212,y+.209,.932,.71,.412,.58,iron,MESH);
      h.box(x+1.212,y+.45,.932,.778,.093,.612,bronze,WOOD);
      plant(h,x+1.34,y+.515,.964,.227,teak);
    }
    if(kind==='wash'){
      washing(h,x,y+2.314,1.399,w-.26,west?0:central?1:2);
      h.box(x-1.705,y+.211,.793,.64,.422,.561,cream,CANE);
      plant(h,x+w*.392,y,.966,.219,sage,0);
    }
    if(kind==='wireless'||kind==='tuner'||kind==='music'){
      h.box(x-.312,y+.972,1.062,1.861,.082,.52,teak,WOOD);
      for(const sign of both)for(const t of both)h.box(x-.312+sign*.824,y+.46,1.061+t*.183,.051,.95,.051,iron,METAL);
      radio(h,x-.321,y+1.012,1.084);
      plant(h,x+.31,y+1.012,1.127,.141,teak);
      if(kind==='wireless'){
        aerial(h,x+1.67,y,1.207);
        hanging(h,x-1.666,y+2.62,1.39,.147,true);
      }else if(kind==='music'){
        festoon(h,x,y+2.481,1.453,w-.215,11);
        h.box(x+1.281,y+.433,.865,.689,.856,.622,teak,WOOD);
        cat(h,x+1.238,y+.861,1.024);
      }else armchair(h,x+1.455,y,.904,sage);
    }
    if(kind==='stars'){
      scope(h,x+.764,y,1.085);
      armchair(h,x-1.359,y,1.038,sage);
      plant(h,x+w*.394,y,.899,.216,cream,0);
    }
  });
}

function mains(h,id,side){
  const {pipe,box}=h;
  const k=side,elbow=k*(3.371-.105*(id%3));
  const level=6.918+.163*(id%5);
  for(const j of [0,1]){
    const x=elbow+j*.179*k,d=.302+j*.071;
    const top=level+.167*j;
    const exit=id%3?.489:-.425;
    pipe([[x,6.105,.541],[x,6.291,.541],[x,6.454,d],[x,top-.133,d],[x-.119*k* Math.sign(exit),top,d],[x-exit*k,top,d],[x-exit*k,top,.054]],j?.039:.047,j?copper:alum);
    box(x,6.409,.42,.127,.108,.169,iron,METAL);
    box(x,6.698,d*.5+.071,.11,.082,d+.051,iron,METAL);
  }
  if(id%3){
    const jx=elbow-.455*k;
    box(jx,level+.081,.213,.362,.526,.294,iron,VENT);
    if(id%2===0)box(jx,level+.223,.371,.172,.041,.024,[.197,.239,.317],LAMP);
  }else{
    box(elbow+.571*k,level+.076,.144,.271,.509,.18,navy,METAL);
    for(const a of both)box(elbow+.566*k,level+.078+.126*a,.245,.198,.076,.036,bronze,METAL);
  }
  h.detail(1,()=>{
    const u=3.357*k;
    box(u,5.28,.413,1.599,.082,.808,iron,METAL);
    for(const s of both)h.rod([u+s*.66,5.052,.228],[u+s*.66,5.281,.788],.026,alum);
    if(id%2)h.print(u,5.619,.989,.508,.125,1,.319);
    const x=u+.676*k;
    pipe([[x,5.758,.487],[x+.111*k,5.82,.496],[x+.162*k,6.318,.472],[x+.188*k,6.414,.171],[x+.313*k,6.581,.065]],.027,black);
  });
  if([12,14,21,27,3,13].includes(id)){
    const x=-k*3.68;
    const y=id%3===0?8.914:10.51;
    pipe([[x+k*.151,6.77,.081],[x,6.968,.184],[x,y-.192,.184],[x+k*.122,y,.187],[x+k*.68,y,.168]],.049,alum);
    box(x+.126*k,6.772,.106,.249,.357,.205,iron,VENT);
    box(x,7.834,.144,.151,.11,.18,bronze,METAL);
    unit(h,x+k*.388,y,.511);
  }
}

const walnut=0x794a39;
function apartments(h,{id,x,nx,z}){
  const [u,w,frame,c,garden]=windows[id];
  const style=x< -12?0:x>12?2:1;
  const lift=garden?5.241:5.107;
  h.move((33.81-z)*nx);
  const front=style===0?0x3a303a:style===1?0x2b2b3e:0x303d4f;
  h.box(0,6.602,.071,8.694,3.184,.073,front);
  h.box(0,8.192,.19,8.81,.157,.431,navy,METAL);
  h.box(0,8.147,.411,8.546,.074,.057,iron,METAL);
  h.box(0,5.053,.36,8.784,.161,.722,iron,METAL);
  for(const side of both){
    h.box(4.236*side,6.558,.173,.163,3.141,.349,iron,METAL);
    h.box(4.227*side,6.529,.358,.057,3.144,.093,navy,GLAZE);
  }
  const negative=[4,2,7].includes(id)||id%2===1;
  mains(h,id,negative?1:-1);
  bay(h,u,lift,w,frame,c,!!garden,style);
  if(garden)occupied(h,u,lift,w,garden,id);
  if(high[id]){
    const [center,span,kind,light,onDeck]=high[id],y=9.327;
    h.box(center,y+1.51,.069,span+.809,3.17,.062,front);
    bay(h,center,y,span,kind,light,!!onDeck,style);
    if(onDeck)occupied(h,center,y,span,onDeck,id);
  }
  lofts(h,id);
}
export function stoops(scene){
  const group=new T.Group();group.name='Stoops';
  const mat=makeHouseMaterial(scene);
  const draw=[];
  for(const [x,nx,name] of [[-104,1,'Relay'],[-86,-1,'Wave'],[-9,1,'Moth'],[9,-1,'Lowtide'],[86,1,'Dusk'],[104,-1,'Jet']]){
    const h=tools(51801+x);
    for(const shop of scene.userData.shops)if(shop.x===x&&windows[shop.id])apartments(h,shop);
    draw.push(h.finish(group,mat,name,x,33.81,nx));
    const south=tools(7119-x),z=railFlats(south,x);
    draw.push(south.finish(group,mat,name+' · rail flats',x,z,nx));
  }
  scene.add(group);
  return (t,cam)=>{
    mat.uniforms.time.value=t;
    for(const show of draw)show(cam.position,cam.userData.lodScale||1);
  };
}

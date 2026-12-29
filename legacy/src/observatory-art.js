import * as T from 'three';
import {ink} from './lettering.js';

// A single, locally drawn atlas for wayfinding, elevator digits and the
// engraving in the transfer gallery. Every map marker is in river coordinates.
export function wayfinding(){
  const c=document.createElement('canvas');c.width=2048;c.height=2048;
  const g=c.getContext('2d'),tiles={};
  const paper='#f9ebce',honey='#ffbd60',ice='#80deff',snow='#e3f6ff',navy='#0c1522';
  function line(points,w,color,fill=false){
    g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
    g.lineWidth=w;g.strokeStyle=color;
    if(fill){g.fillStyle=color;g.fill()}else g.stroke();
  }
  function dot(x,y,r,c,w=0){
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);
    if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}else{g.fillStyle=c;g.fill()}
  }
  const mono=(s,x,y,h,c,w)=>ink(g,'mono',s,x,y,h,c,w,11);
  function tile(id,x,y,w,h,draw,background=navy){
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
    if(background){g.fillStyle=background;g.fillRect(0,0,w,h)}
    draw(w,h);g.restore();
    tiles[id]=[(x+1)/c.width,1-(y+h-1)/c.height,(x+w-1)/c.width,1-(y+1)/c.height];
  }
  function emblem(x,y,size,col){
    g.save();g.translate(x,y);g.scale(size/100,size/100);
    dot(0,0,91,col,3);
    for(let j of [-1,1]){
      line([[78*j,46],[42*j,-58],[0,28],[-42*j,-58]],6,col);
      line([[44*j,8],[34*j,46],[15*j,46]],4,col);
    }
    dot(0,-39,9,col);
    line([[0,-91],[0,-58]],3,col);line([[0,44],[0,91]],3,col);
    g.restore();
  }
  for(let i=0;i<10;i++)tile('level'+i,i*128,0,128,128,()=>ink(g,'narrow',String(i),64,64,97,paper,72,0),null);
  tile('car',1280,0,768,128,()=>{
    emblem(69,64,55,honey);ink(g,'parallel','MERIDIAN',412,49,45,paper,476,12);
    mono('OBSERVATION LIFT',414,95,14,honey,321);
  });
  for(let i=0;i<2;i++){
    const accent=i?honey:ice;
    tile(i?'crown':'base',i*1024,128,1024,222,()=>{
      emblem(125,111,89,accent);line([[250,38],[250,184]],2,accent);
      ink(g,'parallel','MERIDIAN',536,84,58,snow,465,5,{slant:.133});
      mono(i?'ASSEMBLY    /    RIVER GALLERY':'TRANSFER AT SAPPHIRE',536,155,18,accent,423);
      line([[810,38],[810,184]],2,accent);
      ink(g,'narrow','62',911,68,67,accent,94,7);
      ink(g,'narrow','60',911,156,67,paper,94,7);
    });
  }
  for(const [i,id,label,code] of [[0,'river','RIVER GALLERY','62'],[1,'blue','SAPPHIRE','08'],
    [2,'return','SKYBRIDGE','08'],[3,'quay','DOWNTOWN','02']]){
    const tint=i%2?ice:honey;
    tile(id,512*i,350,512,117,()=>{
      if(id==='river'||id==='return'){
        const from=id==='river';
        ink(g,'narrow',code,57,34,41,tint,54,7);
        ink(g,'narrow','60',57,85,41,paper,54,7);
        ink(g,'narrow',from?'RIVER GALLERY':'SKYBRIDGE',263,33,30,snow,231,7);
        ink(g,'narrow','ASSEMBLY',237,84,30,paper,182,7);
        line([[110,10],[110,107]],2,tint);
        for(let y of [32,83])line([[431,y+(from?7:-7)],[451,y+(from?-12:12)],[471,y+(from?7:-7)]],5,tint);
        return
      }
      ink(g,'narrow',code,63,59,63,tint,65,8);
      line([[121,21],[121,97]],2,tint);
      ink(g,'narrow',label,281,59,38,snow,256,8);
      line([[442,69],[461,46],[480,69]],6,tint);
    });
  }
  // The local landing has destinations on *both* sides of floor 60.
  tile('local',0,467,508,103,()=>{
     for(const [n,y,t,d] of [['62',27,'RIVER GALLERY',1],['08',77,'SKYBRIDGE',-1]]){
       ink(g,'narrow',n,63,y,37,honey,57,8);ink(g,'narrow',t,264,y,27,paper,218,7);
       line([[420,y+8*d],[439,y-10*d],[458,y+8*d]],4,ice)
     }
  });
  tile('directory',0,570,690,966,()=>{
    g.scale(1,.9);
    emblem(89,99,54,honey);ink(g,'narrow','MERIDIAN',367,83,64,paper,371,17);
    mono('OBSERVATION LIFT',359,149,18,ice,317);
    line([[37,204],[651,204]],2,'#396074');
    const p=(x,y)=>[165+x*.75,886-y*1.99];
    for(const [x,y,w,col] of [[291,278,75,'#61412c'],[216,298,52,'#57372c'],[239,308,39,'#da954e'],
      [197,304,27,honey],[121,105,32,'#2a6a97'],[98,94,22,ice],[57,43,24,'#56708c']]){
      line([p(x,0),p(x,y-10),p(x+w*.7,y),p(x+w,y-14),p(x+w,0)],3,col);
      for(let a=10;a<y-21;a+=9)line([p(x,a),p(x+w,a)],.9,col);
    }
    line([[208,886],[208,817],[346,817],[346,393]],5,paper);
    line([[65,886],[607,886]],3,ice);
    for(const [x,y,code,tag,col] of [[346,393,'62','GALLERY',honey],[346,459,'60','ASSEMBLY','#9cefd2'],[208,817,'08','TRANSFER',ice],[208,886,'02','DOWNTOWN',paper]]){
      const z=y===817?731:y===886?926:y===459?529:y===393?366:y;
      dot(x,y,13,col);dot(x,y,21,col,2);line([[x+23,y],[387,y],[428,z],[462,z]],2,col);
      ink(g,'narrow',code,534,z-14,51,col,79,8);mono(tag,549,z+46,17,paper,156);
    }
    mono('51 M   /   NORTH WALK',351,1023,16,ice,334);
  });
  tile('mural',690,467,1358,669,()=>{
    g.fillStyle='#182d40';g.fillRect(0,0,1358,669);
    for(let n=0;n<22;n++){
      const pts=[];
      for(let i=-3;i<=94;i++){
        const x=i*15;
        const y=397+n*15+74*Math.sin(x*.0053+n*.149)+23*Math.cos(x*.014+n*.257);
        pts.push([x,y]);
      }
      line(pts,1+n*.041,n%4?'#419699':'#bb9764');
    }
    dot(917,242,162,'#b9744c');
    for(let i=0;i<4;i++)dot(917,242,181+i*19,i===0?honey:'#775d4c',2);
    for(let i=0;i<32;i++){
      const x=(i*379)%1358,y=25+((i*431)%371);
      if(Math.hypot(x-917,y-242)<186)continue;
      dot(x,y,1.2+(i%5)*.51,paper);
    }
    for(let i=0;i<5;i++){
      const x=216+i*189,y=284+69*Math.sin(i*2.1);
      line([[x-93,y-29],[x-43,y+4],[x-12,y+8],[x+28,y-29],[x+88,y-42],
        [x+24,y-11],[x-8,y+28]],2,i===3?snow:ice,true);
    }
    mono('TIDEFALL     /    LOW WATER',314,83,16,paper,407);
    line([[109,121],[593,121]],1.5,honey);
  },null);
  tile('credit',690,1136,650,400,()=>{
    mono('COLLECTION  /  NO. 04',219,57,15,honey,313);
    ink(g,'narrow','MIGRATION',291,156,78,paper,471,9);
    line([[62,234],[586,234]],2,honey);
    mono('KINETIC BRASS   +   SILK',265,286,17,paper,402);
    mono('LARK   /   NORTH STUDIO',246,342,15,ice,367);
  });
  tile('leaf',1340,1136,708,400,()=>{
    emblem(354,166,125,honey);
    mono('THE RIVER GALLERY',354,344,22,paper,448);
  });
  // An engraved panorama of the old crossing, with the twin belfries,
  // freight cranes and river lights picked out in different inks.
  tile('viaduct',0,1536,1392,512,()=>{
    const sea=g.createLinearGradient(0,0,0,512);
    sea.addColorStop(0,'#293455');sea.addColorStop(.66,'#9e6251');sea.addColorStop(1,'#182e42');
    g.fillStyle=sea;g.fillRect(0,0,1392,512);
    for(let i=0;i<163;i++){
      const x=31+(i*1477)%1341,y=29+(i*547)%234;
      dot(x,y,i%4?.83:1.78,paper);
    }
    dot(394,304,229,'#cc7751');dot(394,304,219,'#dc965d');
    for(let i=0;i<4;i++)dot(394,304,233+i*16,'#e7a36b',i===2?3.1:1.2);
    for(let k=0;k<7;k++){
      const x=44+k*215;
      line([[x,127+k*29],[x+106,119+k*29],[x+191,127+k*29]],1.71,'#f9b96f');
    }
    for(let k=0;k<2;k++){
      const count=k===1?23:41;
      for(let i=0;i<count;i++){
        const w=1393/count,x=i*w;
        const h=264+31*Math.sin(i*1.87)+19*Math.cos(i*.73)+k*19;
        line([[x,371],[x,h],[x+w*.6,h-23],[x+w,h],[x+w,371]],1,k===1?'#252f43':'#805755',true);
        for(let j=0;j<3;j++)if((j+i)%2)line([[x+w*.22,h+10+j*17],[x+w*.43,h+10+j*17]],6,honey);
      }
    }
    for(let [x,y,w] of [[311,124,49],[438,162,36],[877,135,42]]){
      line([[x-w*.5,314],[x-w*.5,y+94],[x,y+14],[x+w*.5,y+94],[x+w*.5,314]],1,navy,true);
      line([[x,y-38],[x,y+58]],3,navy);
      line([[x-w*.61,y+96],[x+w*.61,y+96]],5,navy);
      dot(x,y+121,w*.332,honey);dot(x,y+121,w*.245,'#724739');
      line([[x,y+112],[x,y+122],[x+8,y+124]],1.7,paper);
    }
    for(let x of [1102,1260]){
      line([[x-26,325],[x,154],[x+23,325]],8,'#252f43');
      line([[x-115,197],[x+53,197],[x,154],[x-114,197]],4,'#252f43');
      line([[x-86,197],[x-86,253]],2,'#252f43');dot(x-86,255,4,honey);
    }
    g.fillStyle='#132c42';g.fillRect(0,350,1392,162);
    for(let i=0;i<13;i++){
      const x=3+107*i;
      g.strokeStyle='#101522';g.lineWidth=19;
      g.beginPath();g.arc(x+51,393,53,Math.PI,Math.PI*2);g.stroke();
      line([[x+2,345],[x+2,403]],11,navy);
      dot(x+2,315,3.7,ice);
      for(let j=0;j<14;j++){
        const u=x+46+14*Math.sin(5.87*j+i),w=16+16*Math.cos(i+j);
        line([[u-w,374+j*9],[u+w,374+j*9]],2.7,j%3?i%4?'#a65c41':'#5da5b3':honey);
      }
    }
    line([[0,334],[1392,334]],17,'#181b2a');
    line([[0,324],[1392,324]],2,paper);
    mono('BEFORE THE TOWERS',1114,72,15,paper,394);
    line([[928,99],[1307,99]],2,honey);
  });
  tile('shell',1392,1536,656,358,()=>{
    for(let k=0;k<31;k++){
      const curve=[];
      for(let i=0;i<83;i++){
        const t=6.283*i/82,a=k*.061;
        const x=(264-k*6.714)*Math.cos(t),y=(102-k*2.24)*Math.sin(t+.287*Math.sin(t*3.));
        curve.push([329+x*Math.cos(a)-y*Math.sin(a),179+y*Math.cos(a)+x*Math.sin(a)]);
      }
      line(curve,k%5===0?3.01:1.36,k%5===0?honey:k%2?ice:'#437e8d');
    }
    dot(329,179,21,honey,2);dot(329,179,8,paper);
  });
  for(let i=0;i<2;i++)tile(i?'east':'west',1392+i*328,1894,328,154,()=>{
    ink(g,'narrow',i?'EAST':'WEST',165,66,54,paper,193,11);
    mono(i?'RIVER ROUTE':'SOUTH BANK',165,119,14,i?ice:honey,181);
    for(let s of [-1,1])dot(165+s*141,65,5,i?ice:honey);
  });
  const texture=new T.CanvasTexture(c);
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  texture.userData.tiles=tiles;return texture;
}

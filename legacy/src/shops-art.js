import * as T from 'three';

// Shop fronts are addressed in order from the river to the rail line.
export const tenancies = {
  9:[8,4,1,3], '-9':[2,0,7,10],
  86:[25,29,24,21],104:[28,31,22,27],
  '-86':[16,15,18,17],'-104':[13,14,19,12]
};
export const tenants = [
 ['PHASE','GARMENT LAB','#bc82ff'],['GL!TCH','SYNTH PARTS','#b2f07c'],
 ['MOTH','NOCTURNE LOUNGE','#ff5486'],['HALO','LUMINOUS OBJECTS','#8dfbf0'],
 ['LOWTIDE','RECORDS','#ff9361'],['RIFT','PAPER GOODS','#64caff'],
 ['KIN','DESIGN OFFICE','#e196b8'],['IRIS','OPTICAL WORKS','#7cdff8'],
 ['VANTA','MOTOR WORKS','#ff6a32'],['MICA','MATERIAL STUDIO','#b5b7ff'],
 ['APEX','ROBOTICS','#ffc65b'],['BOLT','EXPRESS','#76e5cc'],
 ['VECTOR','AUDIO LAB','#90c7ff'],['RELAY','FM 98.6','#ffaa59'],
 ['FORGE','FABRICATION','#ff624d'],['WAVE','TELECOM','#66d9e4'],
 ['SHIFT','CUSTOMS','#f5c77a'],['LIFE','BIO TECH','#6be7ce'],
 ['REEL','CINEMA','#ff778c'],['LIMBO','CAPSULES','#90acff'],
 ['UPLINK','WEATHER LAB','#e1b78d'],['OASIS','LOUNGE','#8fdaff'],
 ['CLOUD','FILTERS','#6af1fb'],['NIX','PUBLISHING','#fe89cf'],
 ['TRACE','NETWORK','#ce97ff'],['FLUX','TIDAL POWER','#5affd5'],
 ['GATE','FERRY PIER','#ffa763'],['RUSH','STREETWEAR','#afd6ff'],
 ['JET','AIR TAXI','#6ac7ff'],['DUSK','COLD BREW','#ffd088'],
 ['VOX','THEATRE','#eb75b4'],['ARC','SALON','#86ebff'],
 ['GLOW','SOUTH SIDE','#ff8352'],['RELAY','98.6  FM','#ffb661'],
 ['TIDAL','STATION  02','#52dfee'],['LOOP','SOUTH  LINE','#60ffdc'],
 ['QUAY','RIVERSIDE','#d2e4fa'],['GLOW','AFTER HOURS','#ff934a'],
 ['INBOUND','LINE  02','#ffca60'],['PIER','TERMINAL  07','#9bcbff']
];

// Purpose-drawn single-line alphabet. Every letter is made of routable
// segments, laid out as different tube widths, slants and letter proportions.
const glyphs={
 A:'M0 14L5 0 10 14M2 9H8', B:'M0 0V14H7Q10 14 10 11V10Q10 7 7 7H3M7 7Q10 7 10 4V3Q10 0 7 0H0',
 C:'M10 3Q10 0 7 0H3Q0 0 0 3V11Q0 14 3 14H7Q10 14 10 11',D:'M0 0V14H6Q10 14 10 10V4Q10 0 6 0Z',
 E:'M10 0H0V14H10M0 7H8',F:'M0 14V0H10M0 7H8',
 G:'M10 2L8 0H2L0 2V12L2 14H8L10 12V8H6',
 H:'M0 0V14M0 7H10M10 0V14',I:'M5 0V14',J:'M10 0V10Q10 14 6 14H3Q0 14 0 11',
 K:'M0 0V14M10 0L1 8M5 5L10 14',L:'M0 0V14H10',
 M:'M0 14V0L5 8 10 0V14',N:'M0 14V0L10 14V0',
 O:'M0 4Q0 0 4 0H6Q10 0 10 4V10Q10 14 6 14H4Q0 14 0 10Z',
 P:'M0 14V0H7L10 2V6L8 8H0',Q:'M0 3L3 0H7L10 3V11L7 14H3L0 11ZM6 10L11 15',
 R:'M0 14V0H7L10 2V6L8 8H3M6 8L10 14',
 S:'M10 2L8 0H2L0 2V5L2 7H8L10 9V12L8 14H2L0 12',
 T:'M0 0H10M5 0V14',U:'M0 0V11Q0 14 3 14H7Q10 14 10 11V0',
 V:'M0 0L5 14 10 0',W:'M0 0V14L5 6 10 14V0',X:'M0 0L10 14M10 0L0 14',
 Y:'M0 0L5 7 10 0M5 7V14',Z:'M0 0H10L0 14H10',
 '!':'M5 0V8M5 13V14',0:'M0 2L2 0H8L10 2V12L8 14H2L0 12ZM1 13L9 1',
 1:'M1 3L5 0V14M1 14H9',2:'M0 3L3 0H8L10 2V5L0 12V14H10',3:'M0 0H8L10 2V5L8 7H3M8 7L10 9V12L8 14H0',
 4:'M8 14V0H6L0 9H10',5:'M10 0H0V7H8L10 9V12L8 14H0',6:'M9 0H3L0 3V12L2 14H8L10 12V9L8 7H0',
 7:'M0 0H10L2 14',8:'M2 7L0 5V2L2 0H8L10 2V5L8 7H2L0 9V12L2 14H8L10 12V9L8 7',
 9:'M1 14H7L10 11V2L8 0H2L0 2V5L2 7H10'
};
export function makeShopGraphics() {
  const c=document.createElement('canvas'),W=4096,H=4096;
  c.width=W;c.height=H;
  const g=c.getContext('2d'),art={};
  const mono='"Bahnschrift","Consolas",monospace',serif='"Georgia","Times New Roman",serif';
  const paper='#ffebcb',ink='#0b0d19',ice='#c4fcff';
  function tile(id,x,y,w,h,paint){
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
    art[id]=[(x+3)/W,1-(y+h-3)/H,(x+w-3)/W,1-(y+3)/H];
    g.lineCap='round';g.lineJoin='round';g.textBaseline='middle';g.textAlign='center';
    paint();g.restore();
  }
  const rect=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)};
  const stroke=(path,color,weight)=>{g.strokeStyle=color;g.lineWidth=weight;g.stroke(new Path2D(path))};
  const outline=(x,y,w,h,r,color,k)=>{g.strokeStyle=color;g.lineWidth=k;g.beginPath();g.roundRect(x,y,w,h,r);g.stroke()};
  function text(s,x,y,size,col,font=mono,weight=600,max=1024,spacing=0){
    g.font=weight+' '+size+'px '+font;g.fillStyle=col;
    if('letterSpacing'in g)g.letterSpacing=spacing+'px';
    g.fillText(s,x,y,max);
    if('letterSpacing'in g)g.letterSpacing='0px';
  }
  function arc(x,y,r,col,k=0,a=0,b=2*Math.PI){
    g.beginPath();g.arc(x,y,r,a,b);
    if(!k){g.fillStyle=col;g.fill()}else{g.lineWidth=k;g.strokeStyle=col;g.stroke()}
  }
  function word(s,x,y,w,h,col,k=1.5,tracking=4,skew=0,round=false){
    g.save();g.translate(x,y);g.scale(w/(s.length*(10+tracking)-tracking),h/14);
    g.transform(1,0,-skew,1,skew*7,0);g.translate(-(s.length*(10+tracking)-tracking)*.5,-7);
    g.lineCap=round?'round':'butt';g.lineJoin=round?'round':'bevel';
    for(const a of s){if(glyphs[a])stroke(glyphs[a],col,k);g.translate(10+tracking,0)}
    g.restore();
  }
  function logo(x,y,r,id,fg,sub) {
    g.save();g.translate(x,y);g.scale(r/100,r/100);
    if(id===4||id===12||id===13||id===18) {
      for(let i=0;i<6;i++)arc(0,0,84-i*8,fg,i===0?7:2,.2+i*.15,Math.PI*1.49+i*.09);
      arc(0,0,30,sub);arc(0,0,8,ink);
      stroke('M84 -72L60 1 29 25',fg,7);stroke('M43 14L29 25',sub,12);
    } else if(id===2){
      for(const sign of [-1,1]){
        g.save();g.scale(sign,1);
        stroke('M0 -8 Q33 -54 85 -59 Q111 -25 38 5 Q84 27 39 71 L9 14 Q9 2 0 -8',fg,6);
        stroke('M6 0L61 -40 M10 1L60 -19 M15 10L37 44 M0 -13 L16 -50',sub,3);
        g.restore();
      }
    }else if(id===7||id===21||id===29){
      stroke('M-94 0Q0 -119 94 0 Q0 119 -94 0Z',fg,7);
      arc(0,0,39,sub,6);arc(0,0,14,fg);
      for(let j=0;j<6;j++){g.rotate(Math.PI/3);stroke('M-12 35L23 4',fg,4)}
    }else if(id===0||id===3||id===25){
      for(let i=0;i<3;i++){
        g.rotate(.77+i*.16);g.lineWidth=5;g.strokeStyle=i===1?sub:fg;
        g.beginPath();g.ellipse(0,0,91,29,0,0,Math.PI*2);g.stroke();
      }
      arc(0,0,15,sub);
    }else if(id===10){
      stroke('M-83 66L-8 -74H10L82 66H36L0 1L-33 66Z',fg,9);
      stroke('M-12 70L0 47L14 70Z',sub,6);
    }else if([8,14,34,35].includes(id)){
      for(let k=0;k<3;k++)stroke('M'+(-83+k*33)+' 59l81 -119',k===2?sub:fg,k===1?9:19);
      stroke('M-66 82H31L83 6',fg,5);
    }else if([1,11,15,24,27,31].includes(id)){
      stroke('M-55 -25H-9L0 -66H59L37 -12H72L-31 79L-10 10H-65Z',fg,10);
      stroke('M-77 48H-46 M-91 68H-58',sub,5);
    }else if(id===17){
      for(let j=0;j<4;j++){g.rotate(Math.PI/2);stroke('M-23 -23V-81H23V-23',fg,8)}
      arc(0,0,11,sub);
    }else{
      arc(0,0,81,fg,6,-.7,4.25);
      arc(-18,-4,50,fg,12,.6,5.6);
      g.fillStyle=sub;g.fill(new Path2D('M20 -53L27 -10L62 0L27 10L20 53L13 10L-25 0L13 -10Z'));
    }
    g.restore();
  }

  tenants.forEach(([name,sub,col],i)=>{
    tile('h'+i,(i%4)*1024,Math.floor(i/4)*184,1024,184,()=>{
      if(i===2){
        logo(202,91,88,i,col,paper);
        // The lounge's continuous, tube-bent cursive wordmark.
        g.save();g.translate(299,1);g.scale(1.13,1);
        const path='M2 146 Q45 184 102 39 Q123 -9 114 47 L96 133 Q125 85 173 30 Q190 16 183 44 L163 128 Q158 161 209 112 C269 44 281 134 231 140 C184 148 208 71 243 100 Q279 126 321 90 M356 30 Q275 175 342 133 Q407 89 408 30 Q402 -3 361 144 Q438 53 420 117 Q414 151 495 104 M291 73Q341 63 379 68';
        stroke(path,'#802143',16);stroke(path,col,9);stroke(path,'#ffe4f2',2.7);g.restore();
        text('LOUNGE',934,132,21,paper,serif,500,142,4);
      }else if(i===4){
        logo(139,95,88,i,col,paper);
        g.save();g.translate(252,12);
        const path='M0 117 Q65 43 75 16 Q80 -1 60 10 C36 23 3 127 69 115 C92 111 146 43 111 67 C59 105 106 145 132 87 Q149 101 177 64 C158 128 179 132 214 78 Q194 145 244 103 Q267 81 246 68 Q229 117 304 74 M340 13 Q250 149 339 103 Q389 62 377 83 Q342 147 427 90 Q473 43 440 73 C393 95 416 144 469 79 L503 18 Q421 166 530 96 C576 60 571 71 558 85 Q497 123 558 111 L630 79 M285 62L356 60 M385 44L395 38';
        stroke(path,'#ad4429',17);stroke(path,col,10);stroke(path,paper,3);
        stroke('M119 142Q294 113 589 133',col,4);g.restore();
        text('R E C O R D S',842,155,19,ice,mono,500,211);
      }else if(i===7){
        word('IRIS',510,89,681,99,col,.81,12,0,true);
        stroke('M32 40V14H130 M904 14H990V40 M34 140V169H137 M891 169H990V139',ice,4);
        text('OPTICAL  /  SYSTEMS',510,162,17,ice,mono,400,351,5);
      }else if(i===0){
        word(name,516,90,823,111,col,1.52,4.6,.3);
        g.clearRect(25,87,978,9);stroke('M41 94L966 89','#f996b5',2);
        stroke('M70 145L128 34M93 145L151 34',paper,6);
        text('GARMENT LAB',804,165,17,paper,mono,600,288,7);
      }else if(i===8||i===10||i===14){
        logo(103,91,86,i,col,paper);
        word(name,590,81,704,92,i===8?paper:col,2.64,3,.24);
        rect(236,146,370,6,col);
        text(sub,785,149,24,col,mono,700,335,4);
      }else if(i===13||i===33){
        logo(105,87,80,13,col,paper);
        word('RELAY',454,87,401,92,col,1.5,3,.15,true);
        text('FM',788,48,27,paper,mono,500,79,3);
        text('98.6',861,112,84,col,mono,700,233,4);
      }else if(i===34||i===35||i===38){
        logo(89,89,74,34,col,ice);
        word(name,469,91,493,86,ice,1.42,4,.15);
        rect(780,20,6,147,col);
        text(i===38?'NOW':'02',909,72,91,col,mono,600,154,2);
        text(i===34?'STATION':i===38?'ARRIVAL':'SOUTH',907,144,23,ice,mono,600,166,4);
      }else if(i===1||i===27||i===24){
        word(name,489,90,775,104,col,1.52,4);
        g.clearRect(628,121,308,11);
        g.clearRect(22,64,243,11);
        rect(102,68,213,4,ice);rect(739,121,243,3,col);
        for(let j=0;j<5;j++)rect(945,45+21*j,12,12,j%2?col:ice);
      }else if(i===3||i%5===1){
        word(name,520,91,712,112,col,.88,8.5,0,true);
        g.save();g.translate(526,94);g.rotate(-.115);
        g.lineWidth=3;g.strokeStyle=ice;g.beginPath();g.ellipse(0,0,466,35,0,.37,3.96);g.stroke();g.restore();
      }else if(i%4===1||i%4===2){
        logo(136,96,77,i,col,paper);word(name,597,80,611,86,col,1.47,4,.2,true);
        text(sub,607,151,20,paper,mono,500,521,9);
      }else if(i%3===0){
        text(name,520,77,134,col,serif,400,835,22);
        text(sub,520,155,18,ice,mono,600,697,11);
      }else{
        word(name,515,88,724,98,col,i%2?1.22:1.91,6,-.1,true);
        rect(33,32,6,114,ice);rect(980,32,6,114,col);
      }
    });
    if(i<32){
      tile('v'+i,256*(i%16),1840+256*Math.floor(i/16),256,256,()=>{
        logo(128,126,111,i,col,i%2===0?paper:ice);
      });
      tile('plate'+i,(i%16)*256,3720+136*Math.floor(i/16),256,136,()=>{
        rect(0,0,256,136,ink);text(sub,125,31,16,col,mono,700,216,2);
        rect(16,52,224,2,col);word(name,128,92,189,40,ice,1.7,4,.07);
      });
      art['name'+i]=art['h'+i];art['blade'+i]=art['v'+i];
    }
  });

  const records=[
    ['AFTER','RUSH'],['TIDAL','SYNDICATE'],['AM 909','LOWTIDE'],['HOLOGRAM','IRIS'],
    ['PHASE','BRKN BEAT'],['GHOST','SKIN'],['DRIFT','ORBITAL'],['NOVA','SHIFT'],
    ['LO-FI','RECORDS'],['VANTA','CYCLE 01'],['MOTH','VOID MIX'],['TERRA','OCEAN'],
    ['RELAY','FM 98.6'],['IRIS','OPTICS'],['WAVE','SYNTH'],['ECHO','LIVE']
  ];
  for(let i=0;i<16;i++)tile('p'+i,i*256,2352,256,480,()=>{
    const [one,two]=records[i],col=tenants[(i*3)%32][2];
    const gradient=g.createLinearGradient(0,0,200,470);
    gradient.addColorStop(0,'#0b0b1a');gradient.addColorStop(.57,col+'80');gradient.addColorStop(1,ink);
    rect(0,0,256,480,ink);rect(0,0,256,480,gradient);
    text('S/0'+String(i+2).padStart(2,'0')+'     :     A SIDE',128,27,12,paper,mono,400,218,2);
    rect(17,46,222,2,paper);
    if(i%4===0||i===10){
      text(i===10?'VOID':'LIVE',122,101,72,col,serif,700,210);
      g.save();g.translate(123,209);g.rotate(-.33);g.scale(1,.74);
      arc(0,0,117,ink);
      for(let k=38;k<115;k+=5)arc(0,0,k,k%2?col:'#524461',1.4,.4,5.39);
      arc(0,0,31,col);arc(0,0,7,ink);g.restore();
      stroke('M233 134 L225 163 168 221',ice,5);
    } else if(i%4===1){
      arc(144,178,97,col);arc(185,163,90,ink);
      for(let k=0;k<17;k++){
        const y=((k*83+i*204)%115)+25;
        rect(16+13*k,307-y,11,y,ink);
        for(let j=0;j<y*.063;j++)rect(19+k*13,314-y+j*14,4,3,k%3===1?paper:col);
      }
      rect(15,307,230,1,paper);
    }else if(i%4===2){
      for(let n=0;n<44;n++){
        g.beginPath();g.moveTo(8,178+n*2);
        for(let k=1;k<235;k+=4)g.lineTo(k+8,126+n*3.5+Math.sin(.039*k+.18*n)*59*Math.sin(.013*k));
        g.lineWidth=n%8===0?2:1;g.strokeStyle=col;g.stroke();
      }
    }else{
      for(let k=1;k<18;k++)arc(128,187,k*6.4,ice,1,k*.22,k*.22+4.37);
      arc(128,187,69,ink);logo(128,187,63,i,col,paper);
    }
    word(one,126,349,197,49,paper,1.79,4,i%2?.14:0,true);
    text(two,128,400,17,col,mono,600,201,4);
    rect(15,431,226,1,paper);
    for(let j=0;j<44;j++)rect(19+2.8*j,445,1+j%2,15,col);
    text('12•'+(i+2),198,453,16,paper,mono);
  });
  for(let i=0;i<32;i++) art['paper'+i]=art['p'+(i%16)];
  let counter=8317;
  const rand=()=>((counter=(Math.imul(1664525,counter)+1013904223)>>>0)/4294967296);
  for(let i=0;i<8;i++)tile('s'+i,i%4*1024,2832+Math.floor(i/4)*444,1024,444,()=>{
    const hue=tenants[[0,1,4,7,8,13,24,29][i]][2];
    rect(0,0,1024,444,'#0c0d1b');
    if(i===0||i===6){
      // Recessed, softly luminous architectural ribbing behind the glazing.
      for(let k=0;k<39;k++){
        rect(12+26*k,0,17,444,hue+'1b');
        rect(12+26*k,0,2,444,hue+'42');
      }
      for(const k of [190,806]){
        const grad=g.createRadialGradient(k,182,5,k,182,233);
        grad.addColorStop(0,hue+'8f');grad.addColorStop(1,hue+'00');rect(k-235,0,470,444,grad);
        rect(k,54,7,302,paper);
      }
      arc(512,201,127,ink);logo(512,201,107,i===6?2:0,hue,paper);
    }else if(i===2||i===5){
      for(let k=0;k<6;k++){
        const x=19+k*165;
        rect(x,56,147,144,['#594377','#632333','#173c51'][k%3]);
        arc(x+73,125,60,ink);
        for(let j=24;j<=58;j+=6)arc(x+73,125,j,'#53415e',1);
        arc(x+73,125,18,k%2?hue:paper);arc(x+73,125,4,ink);
        rect(x,208,149,4,hue);
      }
      for(let k=0;k<5;k++){
        const x=14+k*201;
        rect(x,239,192,122,'#33354f');rect(x+3,242,186,116,'#060713');
        rect(x+14,251,164,56,'#153344');
        for(let j=0;j<20;j++){const y=rand()*46;rect(x+17+j*8,303-y,6,y,'#84fdff')}
        for(let j=0;j<7;j++)arc(x+20+j*24,334,7,ice,2);
      }
      rect(0,378,1024,7,hue);text('ANALOGUE     :     98.6   FM',512,409,19,ice,mono,700,740,6);
    }else if(i===3||i===4){
      for(let k=0;k<3;k++){
        const x=k*333+31;
        rect(x,65,291,328,'#29283d');
        rect(x+8,72,275,199,'#091221');
        for(let j=0;j<14;j++){rect(x+14+j*19,91,1,159,'#679dbc38');rect(x+14,84+j*13,256,1,'#57c7e434')}
        logo(x+146,173,82,[7,14,10][k],hue,ice);
        for(let j=0;j<6;j++)rect(x+17,282+j*15,51+(j*37%84),3,ice);
        for(let j=0;j<8;j++)arc(x+178+(j%4)*27,315+Math.floor(j/4)*29,7,j%3===0?hue:ink);
        rect(x,39,288,6,hue);
      }
    }else{
      for(let j=0;j<3;j++){
        const x=18+334*j;
        for(let k=0;k<4;k++){
          const y=76+k*88;
          const grad=g.createLinearGradient(x,y,x,y+88);
          grad.addColorStop(0,hue+'62');grad.addColorStop(.44,hue+'25');grad.addColorStop(1,ink);
          rect(x,y,314,88,grad);rect(x,y+4,314,5,paper);
          let left=x+8;
          while(left<x+288){
            const w=12+rand()*19,h=21+rand()*37;
            const body=['#923437','#c67c42','#506084','#6c4939','#183736','#bd9f79','#4d4842'][Math.floor(rand()*7)];
            rect(left,y+81-h,w,h,body);rect(left,y+85-h,w,h*.27,hue+'dd');
            rect(left+2,y+81-h,2,h,'#ffffff4d');rect(left+3,y+87-h,w-6,2,body);
            left+=w+4;
          }
        }
        text(['SYNTH','POWER','AUDIO'][j],x+157,43,22,hue,mono,500,229,7);
      }
    }
  });
  for(let i=0;i<16;i++)tile('label'+i,i*256,3992,256,104,()=>{
    const t=['OPEN','LISTEN','DARKROOM','HI-FI','ON AIR','48 V','SERVICE','CLOSED','EXIT','ISO 400','SIDE B','LINE IN','PIXEL','POWER','ACCESS','CUSTOM'][i];
    const hue=tenants[(i*3)%32][2];
    rect(0,0,256,104,ink);outline(9,9,238,86,12,hue,3);
    text(t,128,54,36,hue,mono,600,214,4);
  });
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6;
  return {map,art};
}


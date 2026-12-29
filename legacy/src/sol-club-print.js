import * as T from 'three';
import {ink} from './lettering.js';
import {random} from './sky.js';

const {PI,sin,cos,hypot,ceil}=Math,tau=2*PI;
const blue='#79d1f7',milk='#ffefd5',gold='#f4b467',teal='#61b9af',rose='#fa8679';
function paper(w,h){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const g=canvas.getContext('2d');g.lineJoin='round';g.lineCap='round';
  const finish=()=>{
    const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
  };
  return {g,finish};
}
function strokes(g,seed){
  const r=random(seed);
  function line(pts,c,w=2,fray=0){
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();
    for(let i=0;i<pts.length;i++){
      const [x,y]=pts[i];
      if(i&&fray){
        const [a,b]=pts[i-1],n=ceil(hypot(x-a,y-b)/6);
        for(let j=1;j<n;j++)g.lineTo(a+(x-a)*j/n+fray*(r()-.5),b+(y-b)*j/n+fray*(r()-.5));
      }
      g.lineTo(x,y);
    }
    g.stroke();
  }
  function orb(x,y,a,c,w=2,b=a,angle=0,start=0,end=tau){
    g.beginPath();g.ellipse(x,y,a,b,angle,start,end);
    if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}
    else {g.fillStyle=c;g.fill()}
  }
  function star(x,y,h,c,w=2,rough=0){
    line(Array.from({length:6},(_,i)=>[x+h*sin(i*tau*.4+.267),y-h*cos(i*tau*.4+.267)]),c,w,rough);
  }
  function planet(x,y,a,c,d,rough=false){
    if(!rough){orb(x,y,a,c,2.3);orb(x,y,a*1.84,d,3.5,a*.39,-.36);return}
    const lobe=(q,b,k,start,end)=>Array.from({length:41},(_,i)=>{
      const t=start+(end-start)*i/40,f=q*cos(t),g=b*sin(t);
      return [x+f*cos(k)-g*sin(k)+2.31*(r()-.5),y+f*sin(k)+g*cos(k)+1.961*(r()-.5)];
    });
    line(lobe(a,a*.962,.03,.3,tau+.262),c,4,1.12);
    line(lobe(a*1.857,a*.48,-.381,3.61,tau+1.04),d,5.37,1.36);
    for(let i=0;i<3;i++)line(lobe(a*(.55+.18*i),a*.4,-.381,.7,2.41),c,1.61,1.33);
  }
  function ship(x,y,s,c){
    const p=(a,d,k)=>line(a.map(([u,v])=>[x+u*s,y+v*s]),d,k*s,1.3);
    p([[-67,7],[7,9],[56,0],[47,13],[28,23],[-43,26],[-62,22],[-67,7]],c,4);
    p([[-48,6],[-49,-17],[17,-19],[27,5]],c,4);
    p([[-58,-17],[23,-21]],gold,4.8);
    p([[-33,-20],[-34,-41],[-13,-41],[-14,-21]],rose,5);
    for(let i=0;i<5;i++)p([[-40+12*i,-9],[-36+12*i,-8]],gold,6);
    for(let i=0;i<3;i++)orb(x+(-28-i*16)*s,y-(53+i*9)*s,3+i*2.2,c,2.3);
    p([[-85,32],[-61,28],[-39,35],[-7,30],[20,33],[49,25],[81,29]],blue,3.5);
  }
  function ray(x,y,s,c){
    const pts=[[-1,-16],[-27,-8],[-61,-16],[-38,8],[-16,12],[0,28],[5,42],[24,51],[33,49]];
    line(pts.map(([u,v])=>[x+s*u,y+s*v]),c,s*4,2.13);
    line(pts.slice(0,6).map(([u,v])=>[x-s*u,y+s*v]),c,s*4,2.13);
    orb(x-8*s,y-2*s,2.7*s,c,0);orb(x+9*s,y-2*s,2.7*s,c,0);
    line([[x-s*7,y+s*6],[x,y+s*9],[x+s*6,y+s*6]],c,2,1.23);
  }
  return {line,orb,star,planet,ship,ray,r};
}

// The same family of wobbly strokes appears in Oli's field book and on
// the pavement. The loose open curve stops outside the watchmaker's.
export function printKit(){
  const {g,finish}=paper(1024,1024);
  const {line,orb,star,planet,ship,r}=strokes(g,82451);
  g.fillStyle='#061933';g.fillRect(0,0,1024,1024);
  g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(10,10,1004,420);
  g.strokeStyle='#426170';g.lineWidth=1;g.strokeRect(20,20,984,400);
  g.save();g.beginPath();g.rect(23,23,978,394);g.clip();
  for(let i=-6;i<7;i++){
    orb(512+i*137,1358,1217,'#376571',1.2,1227);
    orb(488,1051,833+i*53,'#25546a',1.61,837+i*53);
  }
  for(let i=0;i<225;i++){
    const s=r()**4;
    orb(r()*1024,r()*449,.55+1.68*s,i%3?milk:blue,0);
  }
  for(const ps of [[[66,254],[118,152],[221,203],[173,293],[260,326],[221,203],[291,157]],
    [[607,103],[641,183],[799,146],[882,207],[979,184]],[[714,312],[783,234],[864,276],[955,316]]]){
    line(ps,'#a9cfdf',1.47);
    for(const [x,y] of ps){orb(x,y,4.42,milk,0);orb(x,y,8.31,blue,1.09)}
  }
  g.restore();
  g.fillStyle='#132038';g.fillRect(312,28,400,79);
  ink(g,'parallel','S O L',512,62,38,gold,222,15);
  ink(g,'mono','COMMUNITY     OBSERVATORY',512,95,10,milk,255,6);
  ink(g,'narrow','FIELD  NOTES',133,58,22,gold,178,7);
  ink(g,'mono','RIVER   /   N   04',130,91,17,milk,169,2);
  ink(g,'narrow','LENDING  LIBRARY',865,57,21,gold,225,5);
  ink(g,'mono','PLATE   VII    +    04 : 53',864,93,14,milk,203,2);
  for(const [x,t] of [[128,'DRIFT'],[890,'PERIGEE']])ink(g,'mono',t,x,385,16,teal,123,6);
  // The book opens to the drawing of the towers and a sketched ferry.
  g.save();g.translate(0,450);g.fillStyle='#f5dfb1';g.fillRect(0,0,728,396);
  for(let k=0;k<16;k++)line([[10,43+21*k],[717,43+21*k]],'#bac4b0',1.31);
  const inkBlue='#274063',red='#bb4939';
  ink(g,'brush',"It won't fit!",185,45,32,red,244,1,{slant:.2});
  planet(171,189,65,inkBlue,red,true);
  star(69,113,21,red,3,1.72);star(270,93,13,inkBlue,2.73,1.26);
  star(281,245,16,inkBlue,2.83,1.78);
  line([[35,311],[95,309],[128,298],[213,295],[318,307],[399,324],[529,351],[632,357],[699,343]],red,3.7,2.5);
  for(const [x,h,w,c] of [[411,84,27,inkBlue],[461,126,43,inkBlue],[517,188,54,red],[577,106,41,inkBlue],[646,121,52,inkBlue]]){
    const y=305-h;
    line([[x-w/2,314],[x-w/2,y],[x,y-26],[x+w/2,y+3],[x+w/2,312]],c,3.2,3.2);
    for(let i=0;i<h/19;i++)line([[x-w*.31,y+i*19+8],[x+w*.31,y+i*19+8]],c,1.84,1.57);
    if(h>150){line([[x,y-23],[x+4,y-74]],red,3.9,2.1);star(x+4,y-68,13,red,2.6,1.5)}
  }
  for(let i=0;i<12;i++)star(399+r()*274,47+r()*87,3+r()*7,i%2?red:inkBlue,1.6,.65);
  ship(222,343,.69,inkBlue);
  ink(g,'mono','OLI  +  ELIN',634,374,14,red,131,7);
  g.restore();
  for(const [i,h,s] of [[0,'SOL','ON   LOAN'],[1,'04','STAR    KIT'],[2,'03','OLI    +   ELIN']]){
    const y=459+i*128;
    g.fillStyle=i===1?'#55352e':'#14262f';g.fillRect(742,y,277,119);
    g.strokeStyle=gold;g.lineWidth=3;g.strokeRect(749,y+5,261,108);
    ink(g,'parallel',h,880,y+44,42,gold,127,13);
    ink(g,'mono',s,880,y+91,14,milk,173,4);
  }
  g.fillStyle='#112536';g.fillRect(0,862,1024,162);
  for(const y of [870,1013])line([[19,y],[1005,y]],gold,5);
  for(const x of [75,946])planet(x,943,28,gold,blue);
  ink(g,'narrow','BORROW  THE  SKY',512,919,57,milk,664,15);
  ink(g,'mono','SOL    /    NEIGHBOURHOOD    OPEN    NIGHT',512,982,21,gold,674,11);
  return finish();
}
export function sidewalk(){
  const {g,finish}=paper(2048,512);
  const {line,orb,star,planet,ship,ray,r}=strokes(g,67112);
  const alt=['#face81','#ee8f7a','#a1d6fe','#d0afeb','#9ae6b4','#ffebc1'];
  const stroke=(x)=>195-112*x+253*sin(PI*x);
  for(let n=0;n<19;n++){
    const c=alt[n%6];
    for(let j=0;j<5;j++){
      const h=r()*10;
      const ps=Array.from({length:20},(_,i)=>{
        const f=(n+i/20+.017*r())/19;
        return [78+1923*f,stroke(f)+h-4+6*sin(f*32.7)+sin(f*139)*2.234];
      });
      g.globalAlpha=.37+r()*.49;line(ps,c,1.45+r()*3.2,2.26);
    }
  }
  g.globalAlpha=.88;
  planet(309,208,27,blue,rose,true);
  star(183,232,11,gold,3,2.1);star(359,191,13,milk,2.4,1.8);
  ship(522,246,.84,milk);
  ray(862,286,1.046,blue);
  ray(959,256,.628,milk);
  planet(1566,190,56,gold,rose,true);
  // A chalk skyline beside the real one. A tiny open diamond marks the gate.
  for(const [x,h,w,c] of [[1099,37,25,teal],[1138,61,33,blue],[1177,81,34,blue],[1221,124,42,gold],[1264,53,31,milk]]){
    const y=304-h;
    line([[x-w/2,306],[x-w/2,y],[x,y-15],[x+w/2,y+1],[x+w/2,305]],c,4.23,3.7);
    for(let j=0;j<h/19;j++)line([[x-7,y+j*18+9],[x+7,y+j*18+10]],c,3.14,1.69);
    if(h>89){line([[x,y-15],[x,y-41]],c,3,2.1);orb(x,y-47,8,c,2)}
  }
  line([[1302,291],[1329,241],[1303,197],[1278,247],[1302,291]],gold,4,2.46);
  for(const [x,y,s] of [[260,259,11],[421,191,10],[462,292,11],[610,183,14],[782,259,17],[860,213,9],
    [1043,294,11],[1127,182,10],[1283,136,23],[1411,203,13],[1687,149,16],[1842,206,9],[1983,136,16]]){
    star(x,y,s,alt[Math.floor(r()*6)],2.9,2.18);
  }
  for(let j=0;j<43;j++){
    const f=r(),y=stroke(f)-13-r()*79;
    if(f>.025&&y>190)orb(78+f*1923,y,1.4+r()*2.77,alt[j%6],0);
  }
  g.globalAlpha=.765;
  const last=[[1818,117],[1862,82],[1898,105],[1933,66],[1975,55]];
  line(last,blue,3,1.77);for(const [x,y] of last)orb(x,y,5,blue,0);
  // Fine dust in the broken edges of the strokes and little gaps where a
  // piece has skated across the grain of a paving stone.
  const dots=g.getImageData(0,0,2048,512),a=dots.data;
  for(let i=3;i<a.length;i+=4)if(a[i]){
    a[i]*=(.28+.71*r())*(r()>.09?1:.1);
  }
  g.putImageData(dots,0,0);
  return finish();
}

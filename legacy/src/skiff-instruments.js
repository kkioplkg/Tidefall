import * as T from 'three';
import {ink} from './lettering.js';

// The two outboard instrument faces and centre gyro share one texture.
// Artwork is in physical panel order. The glass is part of the vehicle,
// so looking down or turning the head does not move the gauges.
const W=1536,H=256,centre=768,tau=2*Math.PI;
const paper='#e3eced',pale='#b2cdde',scale='#547389',copper='#e8af74';
const sky='#83cfd8',dark='#07101b',ivory='#eeeaca',dial='#0b1721';
const readings=['000','030','060','090','120','150','180','210','240','270','300','330'];
const pad=v=>String(v).padStart(3,'0');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export function gauges(){
  const canvas=document.createElement('canvas');
  canvas.width=W;canvas.height=H;
  const g=canvas.getContext('2d',{alpha:false});
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const text=(s,x,y,h,c,w,font='mono',tracking=2)=>ink(g,font,s,x,y,h,c,w,tracking);
  function disk(x,y,r,c){
    g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
  }
  function path(pts,c,weight=3){
    g.beginPath();g.strokeStyle=c;g.lineWidth=weight;
    for(const p of pts)g.lineTo(...p);
    g.stroke();
  }
  const fade=g.createLinearGradient(0,0,0,H);
  fade.addColorStop(0,'#0d1b27');fade.addColorStop(.62,'#0a1722');fade.addColorStop(1,'#06101a');
  function meter(x,k,unit,ratio,colour,active,compact){
    box(x,0,406,H,fade);
    box(x+21,14,364,2,'#233749');
    box(x+23,28,7,24,colour);
    text(unit,x+105,40,26,colour,unit.length===3?93:124);
    text(active,x+323,40,18,pale,active.length*17.5);
    if(!compact)text(pad(k),x+202,124,103,paper,263);
    else{
      const p=x===0?'SPEED':'HEIGHT';
      text(p,x+204,125,44,pale,221);
    }
    const n=35;
    for(let i=0;i<=n;i++){
      const a=i/n,v=x+28+9.97*i;
      const h=i%5===0?21:10;
      box(v,209-h,3.4,h,a<=ratio?colour:scale);
    }
    box(x+27,213,352,3,'#324656');
    box(x+27,213,352*ratio,4,colour);
    box(x+21+352*ratio,211,11,15,colour);
    text('0',x+30,236,13,scale,14);
    text('090',x+202,236,14,scale,47);
    text('180',x+359,236,14,scale,47);
  }
  function gyro(hdg,bank,pitch,turn,rise,phase){
    g.save();g.beginPath();g.rect(432,0,672,H);g.clip();
    box(432,0,672,H,fade);
    // Climb and bank are measured relative to the hull, irrespective
    // of how much the chase camera damps motion.
    g.save();g.translate(centre,146);g.rotate(bank);g.translate(0,pitch*280);
    box(-346,-300,692,300,'#15344a');
    box(-346,0,692,300,'#231e20');
    box(-346,-1.7,692,3.4,'#9dc1ca');
    for(let i=-4;i<=4;i++)if(i){
      const h=i*24.44;
      for(const s of [-1,1])box(50*s,h,((i%2)?28:54)*s,2.2,pale);
    }
    g.restore();
    box(432,0,672,63,dial);
    for(let j=-10;j<=10;j++){
      const d=Math.round(hdg/5)+j,x=centre+(5*d-hdg)*7.44;
      const mark=((d%72)+72)%72;
      box(x-1.42,mark%2===0?42:51,2.84,mark%2===0?19:10,mark%6===0?paper:scale);
      if(mark%6===0&&Math.abs(x-centre)>99)text(readings[mark/6],x,25,19,pale,59);
    }
    box(centre-68,1,136,67,dark);
    box(centre-66,61,132,3,copper);
    text(pad(hdg),centre,32,39,paper,108);
    disk(centre+51,13,4,copper);
    for(const s of [-1,1]){
      path([[centre+123*s,146],[centre+33*s,146],[centre+14*s,159]],copper,7);
      path([[centre+204*s,91],[centre+248*s,91],[centre+248*s,199],[centre+204*s,199]],scale,3);
    }
    disk(centre,151,6,ivory);
    box(432,215,672,41,dial);
    const mode=phase==='ascent'?'LIFT':phase==='land'?'LAND':phase==='auto'?'AUTO':'K09';
    text(mode,518,234,22,pale,92,'parallel');
    for(let i=-5;i<=5;i++)box(centre+23*i,229,2.4,i%5===0?15:8,scale);
    box(centre-clamp(turn,-1,1)*115-6,224,12,17,sky);
    const v=Math.round(rise);
    const climb=(v===0?'0':v>0?'+'+v:String(v))+' M/S';
    text(phase==='free'?climb:'GUIDE',1002,235,21,pale,128);
    g.restore();
  }
  function compactPanel(speed,alt,hdg,unit){
    box(432,0,672,H,fade);
    box(centre-2,12,4,186,scale);
    text(unit,602,48,33,sky,145);
    text('ALT M',935,48,31,copper,156);
    text(pad(speed),602,137,96,paper,247);
    text(pad(alt),935,137,96,paper,247);
    text('HDG '+pad(hdg),centre,222,28,pale,192);
  }
  let previous='';
  function refresh(p,on,inside,speed,aspect){
    const kph=Math.round(Math.abs(speed)*3.6);
    const heading=(360-Math.round((p.a||0)*360/tau)%360)%360;
    const altitude=Math.round(p.y);
    const free=p.phase==='free';
    const turn=free?p.turn||0:(p.roll||0)*5.7;
    const climb=free?p.rise||0:0;
    const roll=Math.round((p.roll||0)*330),pitch=Math.round((p.b||0)*330);
    const compact=aspect<.93;
    const key=on&&inside?[kph,heading,altitude,roll,pitch,speed<-.02,compact,
      Math.round(turn*80),Math.round(climb),p.phase].join(':'):on?'standby':'off';
    if(previous===key)return;
    previous=key;
    box(0,0,W,H,dark);
    if(!on||!inside){
      text('TF',205,124,76,scale,182,'parallel');
      text('KESTREL',centre,117,66,pale,482,'parallel',8);
      text('FLIGHT SYSTEMS',centre,183,21,copper,334);
      text('09',1328,127,77,scale,151,'arcade');
    }else{
      const reverse=speed<-.02;
      meter(0,kph,reverse?'REV':'KM/H',clamp(kph/180),reverse?copper:sky,reverse?'BACK':'SPD',compact);
      meter(1130,altitude,'ALT',clamp(altitude/180),copper,'M',compact);
      if(compact)compactPanel(kph,altitude,heading,reverse?'REV':'KM/H');
      else gyro(heading,roll/330,pitch/330,turn,climb,p.phase);
    }
    texture.needsUpdate=true;
  }
  return {texture,refresh};
}

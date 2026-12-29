// A relief print of the night train, drawn in three spot colours. The
// windows are projected towards one vanishing point over the lake.
import {stream} from './north-plan.js';
export const colours={ink:'#142f36',teal:'#337a78',paper:'#f2e8cd',red:'#c24a34',pale:'#adc4ad',ochre:'#dd9351'};
const {ink,teal,paper,red,pale,ochre}=colours,{PI,sin,cos,floor,pow}=Math;
export function blockprint(c,x,y,W,H,direct){
   const rnd=stream(53854);
   c.save();c.translate(x,y);c.scale(W/890,H/442);
   c.beginPath();c.rect(0,0,890,442);c.clip();
   function box(x,y,w,h,colour){c.fillStyle=colour;c.fillRect(x,y,w,h)}
   function polygon(col,...pts){
      c.beginPath();pts.forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));
      c.closePath();c.fillStyle=col;c.fill()
   }
   function rule(x,y,U,V,col=ink,w=1){
      c.beginPath();c.moveTo(x,y);c.lineTo(U,V);c.strokeStyle=col;c.lineWidth=w;c.stroke()
   }
   function dot(u,v,r,t){c.fillStyle=t;c.beginPath();c.arc(u,v,r,0,2*PI);c.fill()}
   function label(txt,u,v,size,col,font='Impact, "Arial Black", sans-serif',align='center'){
      c.textAlign=align;c.fillStyle=col;c.font='900 '+size+'px '+font;c.fillText(txt,u,v)
   }
   box(0,0,890,442,pale);
   for(let h=0;h<245;h+=3.9)rule(0,h,890,h,teal,1.161-h*.002);
   // A cut-paper planetary limb, with unprinted slivers of atmosphere.
   dot(181,166,133,paper);dot(181,166,125,red);
   c.save();c.beginPath();c.arc(181,166,125,0,2*PI);c.clip();
   for(let i=0;i<61;i++){
      const v=45+4.02*i;
      rule(21,v,333,v-17.899,paper,.386+1.24*sin(i*.053)**2+.65*rnd());
      if(i%7===0)rule(144,v+2,270,v-5,paper,1.394)
   }
   c.restore();
   for(let i=0;i<37;i++){
      const u=rnd()*372-19,v=59+rnd()*139;
      rule(u,v,u+34+rnd()*71,v-.86,paper,.31+1.91*rnd())
   }
   for(let i=0;i<28;i++){
      const u=i*36.81-7,v=135+94*rnd(),w=26+42*rnd();
      box(u,v,w,227,teal);
      if(rnd()>.45)box(u+w*.13,v-16,w*.47,22,teal);
      for(let j=0;j<7;j++)if(rnd()>.21)box(u+3,v+6+j*8,w*.68,1.78,pale)
   }
   // Offset blades on the plaza side of the civic tower and the circular
   // gallery outside them. The linework is kept open through the halo.
   for(const [u,r,h] of [[331,42,39],[365,33,17],[303,21,66],[405,39,73],[439,24,111],[787,61,72],[843,73,44]]){
      polygon(ink,[u,h+23],[u+r*.654,h],[u+r,h+11],[u+r+5,269],[u-6,269]);
      polygon(teal,[u+r*.66,h+4],[u+r-3,h+16],[u+r-2,241],[u+r*.652,241]);
      for(let j=1;j<=2;j++)rule(u+j*r*.211,h+24,u+j*r*.211-2,230,paper,1.377);
      for(let j=0;j<11;j++)if(rnd()>.416)box(u+.673*r,h+24+j*12,.25*r,2.144,paper)
   }
   c.beginPath();c.ellipse(367,87,109,19,-.1,0,2*PI);c.strokeStyle=ink;c.lineWidth=12.443;c.stroke();
   c.strokeStyle=paper;c.lineWidth=5.75;c.stroke();c.strokeStyle=teal;c.lineWidth=2;c.stroke();
   for(let i=0;i<32;i++){const t=PI*i/32;rule(367+108*cos(t),86+19*sin(t)-10.9*cos(t),367+108*cos(t),90+19*sin(t)-10.9*cos(t),ink,1.73)}
   for(let i=0;i<19;i++){
      const u=i*23.66-14,v=194+41*rnd(),w=32+41*rnd();
      box(u,v,w,299-v,ink);
      for(let j=0;j<6;j++)for(let k=0;k<3;k++)if(rnd()>.27)box(u+3+6*j,v+6+8*k,3,2.7,paper)
   }
   box(0,251,890,191,ink);
   for(let i=0;i<145;i++){
      const u=423*rnd(),v=264+171*rnd();
      rule(u,v,u+32*rnd(),v+.8, rnd()>.4?teal:pale,.437+1.228*rnd())
   }
   for(let i=0;i<14;i++){
      const a=-173+i*111;
      rule(34,252,a+660,469,i%3?teal:paper,i%3?2:4.5)
   }
   for(let i=0;i<25;i++){
      const t=(i+.5)/25;
      rule(27+t*t*441,252+181*t*t,101+736*t*t,258+156*t*t,ink,9*t*t+1)
   }
   const van=[21,252],pt=(k,y)=>[van[0]+(504-van[0])*k,van[1]+(y-van[1])*k];
   const side=(a,b,t,h,col)=>polygon(col,pt(a,t),pt(b,t),pt(b,t+h),pt(a,t+h));
   side(.067,1.002,76,279,ink);side(.067,1.002,90,238,paper);
   side(.067,1.002,261,54,teal);side(.067,1.002,303,17,red);
   for(let i=0;i<17;i++){
      const h=1/(1.019+.463*i),lo=1/(1.379+.463*i),door=i%5===1;
      side(lo,h,113,door?196:128,ink);
      side(lo+.083*(h-lo),h-.126*(h-lo),128,93,i%4===2?teal:ochre);
      side(lo+.083*(h-lo),h-.126*(h-lo),135,17,paper);
      if(door)side((h+lo)*.5,h-.435*(h-lo),113,198,paper);
      if(!door&&i%3!==1){
         const [u,v]=pt(lo+.5*(h-lo),187);
         dot(u,v,10.8*h,ink);side(lo+.274*(h-lo),h-.263*(h-lo),197,31,ink)
      }
      if(i%4===0)side(lo-.06*(h-lo),lo,88,234,ink)
   }
   side(.061,1,249,6,red);
   side(.049,1.064,335,11,teal);
   for(let i=0;i<10;i++){
      const k=1/(1.22+.651*i),[u,v]=pt(k,356);
      dot(u,v,32*k,ink);dot(u,v,19*k,teal);dot(u,v,12*k,ink)
   }
   // Tram nose. A brass destination drum above a pair of split panes.
   const face=(x,y,w,h,r,t)=>{
      c.fillStyle=t;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
   };
   polygon(ink,[537,81],[557,54],[671,54],[702,73]);
   box(597,42,8,18,ink);rule(569,41,638,41,ink,6);
   face(477,63,285,305,37,ink);face(486,71,267,267,26,paper);
   face(498,85,243,165,19,ink);face(509,96,56,46,5,red);
   label('12',537,133,39,paper);
   label('MERIDIAN',652,128,26,paper,'Bahnschrift, sans-serif');
   for(let s=0;s<2;s++){
      const X=509+s*114;
      face(X,148,108,88,4,teal);
      polygon(pale,[X+4,150],[X+86,150],[X+49,207],[X+4,182]);
      polygon(ink,[X,224],[X+68,197],[X+104,214],[X+104,237],[X,237]);
      rule(X+54,235,X+93,177,paper,2.1);rule(X+73,202,X+102,162,ink,4);
      if(s===0&&direct==='crew'){
         dot(X+44,179,10,ink);polygon(ink,[X+27,211],[X+33,192],[X+56,191],[X+61,207])
      }
      if(s===0&&direct==='produce'){
         box(X+13,186,69,34,ink);for(let k=0;k<6;k++)box(X+18+10*k,193,4,19,pale)
      }
   }
   box(486,260,267,51,teal);box(486,301,267,12,red);box(486,324,267,9,ink);
   for(const u of [530,710]){
      dot(u,282,20,ink);dot(u,282,13,paper);dot(u,282,8.4,ochre)
   }
   for(let i=0;i<5;i++)rule(572,265+7*i,669,265+7*i,ink,3);
   face(498,342,235,20,6,teal);box(578,340,81,44,ink);box(594,350,49,15,pale);
   for(const u of [526,673]){box(u,363,43,19,ink);rule(u,369,u+38,369,paper,3)}
   polygon(teal,[743,382],[890,247],[891,447],[654,444]);
   for(let i=0;i<46;i++)rule(662+i*6.6,450,921,199+i*5.18,ink,2.4);
   rule(669,438,889,238,paper,11);rule(692,438,889,257,red,5);
   // Cable, rivets and offset ink on the slender foreground posts.
   for(const [x,y,s] of [[-4,115,1.42],[86,166,.69],[157,149,.918],[257,104,1.138],[819,31,1.823]]){
      const v=269+(x===819?54:0);
      rule(x,y,x,v,ink,8*s);rule(x+3*s,y+9,x+3*s,v,teal,1.73*s);
      rule(x-18*s,y+6,x+39*s,y+6,ink,5*s);rule(x,y+22*s,x+31*s,y+6,ink,2.5*s);
      for(let i=0;i<2;i++)box(x+17*i*s-11*s,y-7*s,5*s,12*s,ink)
   }
   c.strokeStyle=ink;
   for(let j=0;j<2;j++){
      c.beginPath();c.moveTo(1,115+j*9);c.quadraticCurveTo(96,240+j*5,257,104+j*8);
      c.quadraticCurveTo(596,8+j*3,819,28+j*5);c.lineWidth=1.7+j*1.2;c.stroke()
   }
   c.restore()
}

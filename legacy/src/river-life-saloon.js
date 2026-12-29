import {ink} from './lettering.js';
import {deckY} from './river-life-ride.js';

const {sin,cos,PI,sign,pow,abs}=Math;
const tau=PI*2,wine=0x8d3034;
const work={
  bow:[512,0,512,128],stern:[512,128,512,128],
  chart:[0,256,512,384],poster:[512,256,512,384],
  journal:[0,640,512,384],service:[512,640,512,384]
};

// Enamel wayfinding, an old line chart and the illustrated migration diary.
// These prints share the registration atlas, including its mip chain.
export function prints(g){
  const night='#122833',green='#275355',gold='#e6ac60',cream='#ffdfae',mint='#8cd5c8';
  const text=(str,x,y,h,col=cream,w,f='mono',track=1)=>ink(g,f,str,x,y,h,col,w,track);
  function path(col,w,...points){
    g.strokeStyle=col;g.lineWidth=w;g.beginPath();
    points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    g.stroke();
  }
  function fill(col,...points){
    g.fillStyle=col;g.beginPath();
    points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    g.closePath();g.fill();
  }
  function disk(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
  function begin(tile,col){
    const [x,y,w,h]=work[tile];
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();g.fillStyle=col;g.fillRect(0,0,w,h);
    g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(9,9,w-18,h-18);
  }
  for(const tile of ['bow','stern']){
    begin(tile,night);
    text(tile==='bow'?'BOW DECK':'AFT DECK',256,64,58,cream,248,'narrow',5);
    for(const s of [-1,1]){
      const x=256+s*184;
      path(gold,8,[x,94],[x,33],[x-23,56],[x,33],[x+23,56]);
    }
    g.restore();
  }
  function ray(x,y,size,tilt,body,edge){
    g.save();g.translate(x,y);g.rotate(tilt);g.scale(size,size);
    g.fillStyle=body;g.strokeStyle=edge;g.lineWidth=1.2;
    g.beginPath();g.moveTo(0,-19);g.bezierCurveTo(-26,-19,-24,-8,-76,-33);
    g.bezierCurveTo(-61,-8,-26,16,-7,21);g.lineTo(0,32);g.lineTo(7,21);
    g.bezierCurveTo(26,16,61,-8,76,-33);g.bezierCurveTo(24,-8,26,-19,0,-19);
    g.closePath();g.fill();g.stroke();
    path(edge,1.6,[0,26],[1,53],[7,81]);
    for(const s of [-1,1])for(let j=0;j<8;j++)disk(s*(8+5*j),.75-2*j,1.54-.07*j,edge);
    g.restore();
  }
  begin('chart',night);
  for(let i=0;i<12;i++){
    path(green,1,[15,47+i*26],[497,47+i*26]);path(green,1,[33+i*41,20],[33+i*41,363]);
  }
  fill(green,[19,83],[93,83],[135,123],[109,178],[138,229],[106,292],[15,292]);
  fill(green,[497,83],[418,83],[392,118],[429,173],[398,201],[433,296],[497,296]);
  text('STARLING    /    RIVER CIRCLE',251,43,25,cream,423,'narrow',4);
  const course=[[322,283],[165,251],[154,180],[211,104],[293,94],[337,185],[300,239],[353,261],[322,283]];
  path(gold,3,...course);
  for(const [x,y] of course){
    disk(x,y,7,gold);disk(x,y,4,night);
  }
  ray(242,186,.71,.56,mint,cream);ray(285,150,.32,.54,green,mint);
  text('OLD PORT',326,324,18,cream,134);text('04',76,152,55,gold,71,'parallel');
  text('WEST',73,202,17,mint,64);text('EAST',454,144,17,mint,67);
  text('MIGRATION',190,351,17,mint,144);g.restore();
  begin('poster',night);
  const grad=g.createLinearGradient(0,22,0,344);
  grad.addColorStop(0,'#1f3247');grad.addColorStop(.56,'#925361');grad.addColorStop(.83,'#f09159');
  g.fillStyle=grad;g.fillRect(17,16,478,278);
  disk(335,166,73,'#ffd989');
  for(let j=0;j<14;j++){
    const x=28+33*j,h=143+73*abs(sin(1.53*j))+(j%3)*19;
    fill('#6e4558',[x,254],[x,h],[x+16,h-20],[x+38,h],[x+38,254]);
  }
  fill(green,[17,235],[495,235],[495,299],[17,299]);
  for(let j=0;j<37;j++){
    const x=35+(j*117)%407,y=239+(j*67)%53;
    path(j%6?mint:gold,2,[x,y],[x+12+27*abs(sin(j)),y]);
  }
  ray(197,155,1.777,-.45,night,mint);
  ray(360,197,.78,-.255,green,cream);
  text('IN THE WAKE OF STARS',256,338,29,gold,424,'narrow',4);
  text('STARLING  /  04',147,47,18,cream,167);
  g.restore();
  begin('journal','#fce2b9');
  text('MIGRATION LOG',128,46,23,night,188,'narrow',3);
  text('SPRING TIDES',377,51,22,green,154,'narrow',3);
  ray(377,136,1.12,.377,green,cream);ray(332,182,.521,.34,night,cream);
  const vermilion='#9f4a37';
  for(const x of [32,283])path(vermilion,1.3,[x,71],[x+195,71]);
  text('STARLING    /    04',126,92,12,vermilion,176,'mono',4);
  const lines=['WE LEFT THE PIER','IN THE BLUE HOUR.','THREE PALE WINGS','CROSSED OUR WAKE.','THE FIRST LIFTED','CLEAR OF THE RIVER.','THEN A SMALLER ONE','CAUGHT THE LIGHT.'];
  for(const [i,str] of lines.entries()){
    ink(g,'mono',str,36,128+18*i+(i>=4?12:0),11.2,night,str.length*10,1,{align:'left'});
  }
  path('#b68959',1.35,[32,290],[229,290]);
  text('RIVER NOTES    /   14',129,348,11,green,169,'mono',3);
  for(let i=0;i<14;i++){
    const x=34+14*i,y=312+8*cos(i*.7);
    path(green,1.22,[x,y],[x,327]);
    disk(x,y,i%3?1.45:2.17,vermilion)
  }
  for(const x of [316,330,400,410,420,430,440,450,460]){
    const z=(x-405)/61;
    disk(x,201-27*z*z,1.63,vermilion);
  }
  path('#b68959',1.35,[283,222],[477,222]);
  text('MOTHER  /  CALF',382,245,13,green,173,'mono',2);
  text('1.8 SECONDS APART',382,271,12,vermilion,166,'mono',2);
  g.save();g.translate(381,316);g.rotate(-.072);
  ink(g,'brush','Wait for the little one.',0,0,18,night,183,2,{slant:.15});
  g.restore();
  path('#c58b61',4,[255,4],[255,381]);
  g.restore();
  begin('service',green);
  text('OLD PORT',255,71,54,cream,317,'narrow',7);
  text('RIVER PASSAGE',256,133,25,gold,294,'mono',3);
  text('04',147,244,134,cream,168,'parallel');
  for(let i=0;i<4;i++)path(mint,6,[283,194+i*27],[350,164+i*27],[437,196+i*27]);
  text('EAST  /  STARLING',267,342,19,gold,271,'mono',5);
  g.restore();
}

export function interior(g,paint,fine){
  const {sheet,box,pipe,bulb}=g;
  const brass=paint(0xca8f50,-2),gold=paint(0xffca6c,-2),iron=paint(0x31303a,-2);
  const mahogany=paint(0x743925,-1),teak=paint(0x915737,-5),ebony=paint(0x371e1e,-1);
  const cloth=paint(wine,-4),piping=paint(0xbc6a48,-4),linen=paint(0xf8debd);
  const jade=paint(0x1c4f4d),milk=paint(0xffde9e,1.171);
  const line=(a,b,r,m,n=6)=>pipe([a,b],r,m,n,true);
  const stud=(x,y,z,r=.014,m=brass)=>bulb([x,y,z],[r,r,r],m,6,4);
  const stamp=(name,point,light=.67,n=1)=>{
    const [x,y,w,h]=work[name];
    sheet(n,1,point,(u,v)=>[(x+2+u*(w-4))/1024,1-(y+2+(1-v)*(h-4))/1024,light,-7]);
  };
  function board(name,x,y,z,w,h,s){
    box(x,y,z,w+.033,h+.033,.039,brass);
    box(x,y,z+s*.021,w+.012,h+.012,.009,ebony);
    stamp(name,(u,v)=>[x+s*(u-.5)*w,y+(v-.5)*h,z+s*.0265]);
  }
  const levels=[-5.516,-5.416,-5.32,-5.216,-5.122,-5.021,-4.92,-.227,.17,.28,.4,.55,.69,.811,.918,.993];
  const floor=j=>deckY(levels[j])+.005;
  sheet(levels.length-1,1,(u,v,j)=>[(v-.5)*3.641,floor(j),levels[j]],teak);
  for(const s of [-1,1]){
    sheet(levels.length-1,1,(u,v,j)=>[s*1.821,1+v*(floor(j)-1),levels[j]],mahogany);
    for(const [l,r] of [[-4.953,-2.816],[-1.308,.421]]){
      const mid=(l+r)*.5,len=r-l;
      box(s*.409,1.429,mid,.313,.402,len-.038,ebony);
      box(s*.531,1.603,mid,.591,.094,len+.016,mahogany);
      box(s*.273,1.974,mid,.083,.71,len,mahogany);
      if(!fine){box(s*.539,1.686,mid,.588,.126,len,cloth);continue}
      const round=x=>sign(x)*pow(abs(x),.331);
      // Two upholstered seats, individually piped and buttoned. Broad
      // highlights at the corners read even from the departure platform.
      for(let j=0;j<2;j++){
        const z=l+(.25+.5*j)*len,W=.25*len-.004;
        const pillow=(x,y,w,h)=>{
          const ends=[-W,-W+.002,-W+.011,-W+.033,W-.033,W-.011,W-.002,W];
          const d=[.002,.857,.962,1,1,.962,.857,.002];
          sheet(18,7,(u,v,i,k)=>[s*(x+w*d[k]*round(cos(tau*u))),y+h*d[k]*round(sin(tau*u)),z+ends[k]],cloth,s<0,true);
        };
        pillow(.543,1.693,.291,.061);
        pillow(.333,1.989,.064,.241);
        line([s*.831,1.687,z-W+.023],[s*.831,1.687,z+W-.023],.007,piping,5);
        line([s*.339,2.226,z-W+.027],[s*.339,2.226,z+W-.027],.01,piping,5);
        for(const dz of [-.155,.154])stud(s*.396,2.058,z+dz,.017,piping);
      }
      for(const z of [l+.014,r-.014]){
        box(s*.589,1.431,z,.246,.319,.069,iron);
        pipe([[s*.311,2.084,z],[s*.333,1.987,z],[s*.406,1.917,z],
          [s*.711,1.917,z],[s*.763,1.863,z],[s*.763,1.543,z]],.019,brass,8);
        line([s*.444,1.936,z],[s*.691,1.936,z],.027,mahogany);
        stud(s*.769,1.563,z,.031,gold);
      }
      line([s*.823,1.619,l],[s*.823,1.619,r],.011,brass);
      line([s*.678,1.319,l],[s*.678,1.319,r],.021,brass);
      for(let j=0;j<4;j++){
        const z=l+(j+.5)*(r-l)/4;
        box(s*.095,2.691,z,.017,.787,.016,mahogany);
        stud(s*.102,2.639,z,.02,gold);
      }
      for(const y of [2.405,2.889])box(s*.101,y,mid,.014,.019,len,brass);
      for(const y of [2.267,2.346])box(s*.29,y,mid,.147,.021,len,brass);
      if(s===1){
        box(0,2.471,l,.251,1.409,.031,mahogany);
        box(0,2.471,r,.251,1.409,.031,mahogany);
        for(const z of [l,r])box(0,2.411,z,.167,.791,.044,brass);
      }
    }
  }
  if(!fine)return;
  // Small step noses and an inset mat mark the cross passage.
  for(const z of [-5.375,-5.146,-4.977,.235,.435,.691,.875])
    box(0,deckY(z)+.006,z,3.577,.013,.037,brass);
  box(1.26,1.254,-1.97,1.061,.012,1.349,jade);
  for(let j=0;j<19;j++)box(.776+j*.054,1.262,-1.97,.016,.007,1.317,j%6?iron:brass);
  for(const z of [-2.628,-1.312])box(1.26,1.265,z,1.103,.013,.027,brass);
  // A line chart and the seasonal wildlife print on the two bulkheads.
  board('chart',0,2.657,1.245,1.047,.715,-1);
  board('poster',0,2.577,-5.104,1.03,.734,1);
  board('service',0,2.569,-5.307,.906,.649,-1);
  board('bow',0,3.101,1.237,.902,.143,-1);
  board('stern',0,3.057,-5.121,.816,.139,1);
  for(const s of [-1,1]){
    for(const z of [-5.081,1.226]){
      box(s*.744,2.141,z,.058,1.766,.063,mahogany);
      line([s*.748,2.19,z],[s*.748,1.398,z],.024,brass);
      for(const y of [1.473,2.099])stud(s*.746,y,z,.041);
    }
    box(s*.546,3.175,-1.973,.041,.062,6.428,brass);
    box(s*1.635,3.135,-1.973,.076,.129,6.464,mahogany);
    box(s*1.656,3.056,-1.973,.061,.027,6.464,brass);
    for(const [a,b] of s>0?[[-5.207,-2.811],[-1.127,1.246]]:[[-5.207,1.246]]){
      const z=.5*(a+b),len=b-a;
      box(s*1.767,1.305,z,.071,.094,len,ebony);
      box(s*1.734,1.359,z,.014,.021,len,brass);
      box(s*1.756,1.981,z,.063,.036,len,brass);
      box(s*1.753,1.754,z,.044,.018,len,mahogany);
      const segments=Math.round(len/.925);
      for(let j=0;j<=segments;j++){
        const d=a+(b-a)*j/segments;
        box(s*1.747,1.675,d,.061,.691,.051,mahogany);
        for(const y of [1.486,1.897])stud(s*1.717,y,d);
        if(j===segments)continue;
        const k=d+(b-a)/segments*.5;
        box(s*1.739,1.606,k,.046,.282,.358,ebony);
        box(s*1.709,1.606,k,.016,.233,.33,jade);
        for(let q=0;q<4;q++)box(s*1.694,1.537+.045*q,k,.017,.013,.293,brass);
      }
    }
    for(const z of [-4.332,-.557]){
      const x=s*.517;
      line([x,3.018,z],[x,3.186,z],.018,brass);
      pipe([[x,3.044,z],[x,3.066,z],[x,3.134,z],[x,3.141,z]],[.119,.121,.042,.036],brass,14);
      bulb([x,2.976,z],[.091,.123,.091],milk,14,10);
      for(const y of [2.922,3.045])line([x,y,z],[x,y+.014,z],y>3?.121:.09,iron,12);
      stud(x,2.853,z,.027);
    }
  }
  for(let i=0;i<8;i++){
    const z=-5.173+i*.921;
    box(0,3.179,z,3.443,.055,.074,mahogany);
    for(const s of [-1,1])box(s*1.509,3.149,z,.246,.038,.092,brass);
  }
  // The reader cradles an open field journal in both hands.
  const page=(u,v,h)=>[-.782-.223*v,1.978+.051*abs(u-.5)+.084*v+h,-4.091+.299*(u-.5)];
  for(const h of [-.012,-.009,-.006,-.003])sheet(2,1,(u,v)=>page(u,v,h),h<-.01?jade:linen);
  stamp('journal',(u,v)=>page(1-u,v,0),.674,2);
  line(page(.5,0,-.009),page(.5,1,-.009),.008,mahogany);

  // Polished valise at the unoccupied end of the forward bench.
  const x=.553,z=.192;
  box(x,1.907,z,.294,.304,.327,mahogany);
  for(const d of [-.094,.094]){
    box(x,1.908,z+d,.304,.319,.023,ebony);
    box(x+.153,1.927,z+d,.013,.043,.037,brass);
  }
  pipe([[x,2.053,z-.053],[x,2.102,z-.053],[x,2.114,z-.044],
    [x,2.114,z+.044],[x,2.102,z+.053],[x,2.053,z+.053]],.012,ebony,7);
}

import {Hull, BODY,METAL,GLASS,LIGHT,STOP,TYRE,CLOTH,ACCENT,LABEL,PLATE,DECAL,gain} from './vehicles-material.js';

// All measurements in metres. Local X is the nose, Z the axle direction.
export const models=[
  {name:'Morrow GT',L:2.345,W:.987,ax:1.47,r:.335,sill:.133,roof:1.334},
  {name:'Meridian cab',L:2.484,W:.964,ax:1.52,r:.346,sill:.168,roof:1.576},
  {name:'Tidal express',L:2.598,W:1.032,ax:1.614,r:.366,sill:.208,roof:2.214}
];
const nickel=0x828897,graphite=0x272738,rubber=0x22202a,carbon=0x12111a;
const ice=[4.14,4.8,5.4],amber=[4.8,1.59,.098],ruby=[5.64,.029,.007],milk=[1,1,1];
const clamp=x=>Math.max(0,Math.min(x,1));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1),i));

function roadWheel(h,model,x,s,near,index) {
  const {W,r}=model,z=s*(W-.181), segments=near?28:12;
  const layer=(profile,k,m=METAL,n=segments)=>h.ring(x,r,z,s,profile.map(([u,t])=>[u*r,t]),k,m,n);
  const xy=(a,u,d)=>[x+Math.cos(a)*u*r,r+Math.sin(a)*u*r,z+s*d];
  h.move=[x,r,r];
  layer(near?[[.64,-.11],[.89,-.113],[.98,-.083],[1,-.059],[1,.091],[.977,.122],[.87,.145],[.73,.15],[.685,.133]]:
    [[.73,-.106],[1,-.068],[1,.09],[.92,.146],[.65,.146]],rubber,TYRE);
  if(near){
    for(const d of [-.027,.055])layer([[1.004,d],[1.004,d+.007]],carbon,TYRE);
    layer([[.785,.15],[.805,.15]],0x514957,TYRE);
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16;
      h.q(xy(a,.974,.124),xy(a+.031,.975,.124),xy(a+.102,.998,.068),xy(a+.075,.998,.068),0x16161f,TYRE);
      if(i%4===0)h.q(xy(a,.833,.15),xy(a+.165,.833,.15),xy(a+.151,.886,.145),xy(a+.019,.886,.145),0x665d66,TYRE);
    }
  }
  layer([[.71,.138],[.674,.164],[.609,.154],[.594,.098]],index===0?nickel:0x68677a);
  layer([[.667,.166],[.644,.166]],gain(milk,index===0?.24:.08),ACCENT);
  layer([[.605,.086],[0,.086]],0x323442);
  layer([[.204,.094],[.214,.163],[.121,.174],[0,.174]],nickel);
  layer([[.126,.176],[0,.176]],carbon);
  const spokes=[7,10,6][index];
  for(let i=0;i<spokes;i++){
    const a=i*2*Math.PI/spokes,b=[.32,.15,.057][index],w=index===2?.24:.094;
    h.q(xy(a-.17,.17,.159),xy(a+.17,.17,.159),xy(a+b+w,.635,.149),xy(a+b-w,.635,.149),index===2?0x6e727e:0x9798a8);
    if(near){
      const d0=xy(a+b-w,.635,.149),d1=xy(a-.17,.17,.159);
      h.q(d0,d1,xy(a-.17,.17,.126),xy(a+b-w,.635,.121),0x373946);
      if(index===0) h.q(xy(a-.18,.27,.166),xy(a-.12,.29,.166),xy(a-.016,.62,.166),xy(a-.073,.62,.166),0x858899);
    }
  }
  if(near)for(let i=0;i<5;i++) {
    const a=i*Math.PI*.4;
    h.q(xy(a-.103,.112,.174),xy(a+.103,.112,.174),xy(a+.103,.174,.176),xy(a-.103,.174,.176),0x262632);
  }
  h.move=[0,0,0];
  if(near){
    h.box(x-.128,r+.012,z+.115*s,.054,.155,.014,0xca4b34);
    h.box(x,r,z-.169*s,.194,.175,.38,graphite);
  }
}

export function carHull(index,near) {
  const h=new Hull(),model=models[index],{L,W,ax,r,sill,roof}=model;
  const gt=index===0,taxi=index===1,van=index===2;
  const clearance=r+.063;
  const pinch=x=>ease((Math.abs(x)-L+.58)/.62);
  const width=x=>W-(van?.091:.143)*pinch(x)+.016*Math.cos((Math.abs(x)-ax)*3.4);
  const shoulder=x=>(gt?.914:van?1.088:.997)-(gt?.119:.076)*pinch(x)-.054*x/L;
  const arch=x=>{
    const d=Math.abs(Math.abs(x)-ax);
    if(d>clearance)return sill;
    return r+Math.sqrt(Math.max(0,clearance**2-d**2));
  };
  const cuts=[-L,L,0,...seq(near?13:5,q=>(q-.5)*1.908)];
  for(const side of [-1,1]){
    for(const u of [.12,.26,.46,.71])cuts.push(side*(L-u));
    for(const x of [-clearance-.009,clearance+.009])cuts.push(side*ax+x);
    cuts.push(...seq(near?18:9,q=>side*ax+clearance*Math.cos(Math.PI*q)*.99999));
  }
  const xs=[...new Set(cuts)].sort((a,b)=>a-b);
  const flank=(x,s,y,d=0)=>[x,y,s*(width(x)+d)];
  const deck=(x,s,u)=>[x,shoulder(x)+.039*(1-u*u),s*(width(x)-.111)*u];
  h.box(0,sill+.079,0,L*1.81,.16,W*1.25,carbon,TYRE);
  for(const s of [-1,1]){
    // Fender rises around the tyre. No wheels intersect the bodywork.
    h.skin(xs.map(x=>{
      const y=arch(x),e=shoulder(x);
      return [flank(x,s,y,-.12),flank(x,s,y+.012,-.055),flank(x,s,y+.053,-.021),
        flank(x,s,Math.max(y+.064,e-.149),.004),flank(x,s,e-.086,.004)];
    }),milk,BODY);
    h.skin(xs.map(x=>[flank(x,s,shoulder(x)-.086,.004),flank(x,s,shoulder(x)-.049,-.009),
      flank(x,s,shoulder(x)-.012,-.062),deck(x,s,1)]),gain(milk,1.06),BODY);
    h.skin(xs.map(x=>[deck(x,s,1),deck(x,s,.67),deck(x,s,0)]),milk,BODY);
    for(const side of [-1,1]){
      const x=side*ax;
      roadWheel(h,model,x,s,near,index);
      const rim=seq(near?19:9,q=>{
        const u=q*Math.PI,xx=x+Math.cos(u)*clearance*.99999;
        return [flank(xx,s,arch(xx)-.006,-.087),flank(xx,s,arch(xx)-.001,.003),
          flank(xx,s,arch(xx)+.026,.015),flank(xx,s,arch(xx)+.041,.005)];
      });
      h.skin(rim,gt?0x252431:0x343444);
      // A real dark wheel well hides the far side of the vehicle at eye level.
      h.ring(x,r,s*(W-.312),s,[[clearance,.196],[clearance,0],[0,0]],0x101017,TYRE,near?26:12);
      for(const u of [-1,1]){
        const xx=x+u*clearance;
        h.box(xx,(sill+r)/2+.017,s*(width(xx)-.032),.042,r-sill+.05,.068,graphite);
      }
    }
    const doors=(ax-clearance)*2;
    h.box(0,sill+.061,s*(W-.053),doors,.127,.14,0x343340);
    h.box(0,sill+.073,s*(W+.02),doors*.94,.014,.009,milk,ACCENT);
    if(near)for(const tip of [-1,1]){
      h.box(tip*(doors*.44),sill+.098,s*(W+.017),.143,.017,.021,nickel);
      h.box(tip*(ax+.353),sill+.207,s*(W-.059),.089,.035,.021,tip>0?amber:ruby,LIGHT);
    }
    // Head and tail treatment wraps into the edge of each front wing.
    for(const a of [-1,1]){
      const y=shoulder(a*L)-.146;
      const chain=seq(near?8:4,q=>{
        const x=a*(L-(gt?.52:taxi?.288:.183)*q);
        return [flank(x,s,y+q*.105,.011),flank(x,s,y+q*.072+.052,.011)];
      });
      h.skin(chain,a>0?(gt?ice:amber):ruby,a>0?LIGHT:STOP);
    }
  }
  // Front and rear fascias: tapered panels, blade lamps and split lower ducts.
  for(const side of [-1,1]){
    const x=L*side,w=width(x),y=shoulder(x),front=side===1;
    const wall=(d,cy,cz,a,b,c,m=METAL,tile)=>h.end(x+side*d,cy,cz,a,b,side,c,m,tile);
    const slab=(d,cy,cz,a,b,t,c,m=METAL)=>h.box(x+side*d,cy,cz,t,b,a,c,m);
    h.q(...[[-1,sill],[1,sill],[1,y-.076],[-1,y-.076]].map(([s,v])=>[x,v,s*(w-.021)]),milk,BODY);
    for(const s of [-1,1]){
      h.q([x,y-.077,s*w],[x,y-.077,0],deck(x,s,0),deck(x,s,1),milk,BODY);
    }
    const led=y-.124, stripe=front?ice:ruby;
    slab(.015,led,0,w*1.99,.176,.053,carbon);
    if(gt)wall(.043,led+.018,0,w*1.91,.012,stripe,front?LIGHT:STOP);
    else if(taxi)for(let i=-7;i<=7;i++)wall(.045,led,.046*i,.021,.109,0x636572);
    else wall(.045,led-.051,0,w*.98,.022,front?amber:ruby,front?LIGHT:STOP);
    slab(.016,sill+.057,0,w*2.04,.11,.105,graphite);
    slab(.049,sill+.019,0,w*2.1,.032,.112,0x727183);
    wall(.056,sill+.074,0,1.12,.011,milk,ACCENT);
    const plateH=sill+(led-sill)*.469;
    wall(.017,plateH,0,.94,.177,carbon);
    for(const s of [-1,1]){
      const z=s*(w-.255);
      if(gt){
        for(const d of [-1,1])wall(.054,led+.036*d,z,.413,.018,stripe,front?LIGHT:STOP);
        if(near)for(let i=0;i<5;i++)wall(.059,led,z+s*.063*(i-2),.036,.037,stripe,front?LIGHT:STOP);
      }else if(taxi){
        // The cab has circular DRLs and a separate amber city marker.
        for(const d of [-1,1]){
          const bezel=seq(near?19:9,t=>[.073,.049].map(r=>
            [x+side*.053,led+r*Math.cos(t*Math.PI*2),z+d*.094+r*Math.sin(t*Math.PI*2)]));
          h.skin(bezel,front?[3.91,2.91,1.91]:ruby,front?LIGHT:STOP);
          if(near)wall(.059,led,z+d*.094,.038,.038,stripe,front?LIGHT:STOP);
        }
        wall(.063,led,z+s*.214,.041,.113,front?amber:ruby,front?LIGHT:STOP);
      }else{
        for(let j=0;j<3;j++)wall(.056,led,z+s*.087*(j-1.22),.054,.089,stripe,front?LIGHT:STOP);
        slab(.032,led-.126,s*(w-.079),.057,.284,.039,stripe,front?LIGHT:STOP);
      }
      if(near)for(let j=0;j<4;j++)wall(.033,plateH+(j-1.5)*.043,s*.39,.154,.011,0x71697c);
      slab(.019,plateH,z,.248,.156,.051,carbon);
      if(near)for(let j=0;j<3;j++)wall(.048,plateH-.054+.046*j,z,.232,.014,0x504858);
      if(!front)for(let j=0;j<3;j++)slab(.049,sill+.036,s*(.34+j*.132),.021,.138,.126,graphite);
      if(front)wall(.053,plateH-.043,z,.18,.024,amber,LIGHT);
    }
    slab(.038,plateH,0,.566,.159,.042,0x484757);
    wall(.064,plateH,0,.531,.133,[1.14,1.14,1.14],PLATE,0);
    wall(.054,led,0,.126,.077,graphite);
    wall(.057,led,0,.067,.033,milk,ACCENT);
  }
  // Separate curved canopy with a windscreen, compound shoulders and trim.
  const rear=van?-L+.12:taxi?-1.96:-2.074,front=van?1.735:taxi?1.475:1.491;
  const rise=van?.19:gt?1.26:.83,fall=van?.588:gt?1.192:.988;
  const canopy=(x,s,u,lift=0)=>{
    const q=clamp((x-rear)/rise),b=clamp((front-x)/fall);
    const k=(q*(1.61-.61*q))*(b*(1.46-.46*b));
    const H=shoulder(x), y=H-.019+(roof-H-.025)*k;
    const w=width(x)-.111-k*(van?.049:.154);
    const bot=H-.054;
    return [x,bot+(y-bot)*u,s*(width(x)-.066+(w-width(x)+.066)*u+.024*Math.sin(u*Math.PI)+lift)];
  };
  const cap=(x,s,u,offset=0)=>{
    const pt=canopy(x,s,1);
    return [x,pt[1]+.049*(1-u*u)+offset,pt[2]*u];
  };
  for(const s of [-1,1]){
    const sample=(a,b,n=near?7:4)=>seq(n,t=>a+(b-a)*t);
    const roof0=rear+rise*.89,roof1=front-fall*.90;
    for(const [a,b,m] of [[rear,roof0,van?BODY:GLASS],[roof0,roof1,BODY],[roof1,front,GLASS]]){
      const line=sample(a,b,near?12:6);
      h.skin(line.map(x=>[cap(x,s,0),cap(x,s,.58),cap(x,s,.91),cap(x,s,1)]),m===BODY?milk:0x161528,m);
      if(m===BODY)h.skin(line.map(x=>[cap(x,s,.936,.003),cap(x,s,.96,.003)]),nickel);
      if(near&&m===GLASS){
        h.skin(line.map(x=>[cap(x,s,.883,.004),cap(x,s,1,.004)]),milk,BODY);
        h.skin(line.map(x=>[cap(x,s,.838,.004),cap(x,s,.878,.004)]),carbon);
      }
    }
    const all=sample(rear,front,near?33:19);
    h.skin(all.map(x=>[canopy(x,s,0),canopy(x,s,.39),canopy(x,s,.77),canopy(x,s,1)]),0x151627,GLASS);
    h.skin(all.map(x=>[canopy(x,s,0,.009),canopy(x,s,.061,.009)]),0x8b8b99);
    h.skin(all.map(x=>[canopy(x,s,.909,.004),canopy(x,s,1,.004)]),milk,BODY);
    const pillars=van?[[-2.43,-.44],[-.44,-.28],[1.31,1.74]]:
      gt?[[rear,-1.18],[-.68,-.554],[1.34,front]]:[[rear,-1.53],[-.273,-.122],[1.32,front]];
    for(const [a,b] of pillars){
      const line=sample(a,b);
      const xs=line.map(x=>[canopy(x,s,.042,.015),canopy(x,s,.51,.015),canopy(x,s,.96,.015)]);
      const painted=a===rear||b===front||b-a>.4;
      h.skin(xs,painted?milk:carbon,painted?BODY:CLOTH);
    }
    if(van){
      h.panel(-1.43,1.053,s*(W+.015),1.691,.489,s,[.74,.74,.74],LABEL,22);
      for(let i=0;i<5;i++)h.panel(-1.32,1.42+i*.078,s*(W-.043),1.619,.024,s,0x565868);
      h.box(-1.22,1.87,s*(W-.088),1.89,.043,.088,amber,LIGHT);
    }
    if(near){
      const seams=gt?[-.906,1.031]:van?[-.367,1.116]:[-1.21,-.21,1.078];
      for(const x of seams){
        const y=shoulder(x)-.099;
        const low=Math.max(arch(x)+.036,sill+.123);
        const xx=x*.883;
        h.q(flank(xx,s,low,.008),flank(xx+.014,s,low,.008),flank(x+.014,s,y,.017),flank(x,s,y,.017),carbon,TYRE);
      }
      for(const x of (gt?[-.654]:van?[-.177]:[-.993,.016])){
        const y=shoulder(x)-.137;
        h.box(x,y,s*(width(x)+.008),.201,.045,.023,0x373338);
        h.panel(x+.026,y+.005,s*(width(x)+.025),.125,.011,s,milk,ACCENT);
      }
      // Folded stalk and wing mirror with an integrated sidelight.
      const mx=van?1.01:.88,my=shoulder(mx)+.09;
      h.rail([mx,my-.046,s*(W-.11)],[mx-.034,my+.027,s*(W+.084)],.022,graphite);
      h.box(mx-.05,my+.051,s*(W+.109),.143,.077,.199,0x2e2b37);
      h.end(mx+.026,my+.052,s*(W+.123),.169,.018,1,amber,LIGHT);
      h.end(mx-.123,my+.054,s*(W+.11),.163,.061,-1,0x9ea7ba,GLASS);
      if(taxi){
        for(let i=-6;i<=6;i++)for(let j=0;j<2;j++){
          const cx=.106*i+.055;
          const y=sill+.211+.053*j;
          h.panel(cx+j*.053,y,s*(width(cx)+.007),.052,.052,s,0x191b24,TYRE);
        }
      }else if(!van){
        h.panel(.55,sill+.227,s*(W-.003),.474,.138,s,milk,DECAL,21);
      }
      for(let j=0;j<3;j++){
        const x=ax+.203-j*.13;
        const slot=(a,u)=>{const p=deck(a,s,u);p[1]+=.012;return p};
        h.q(slot(x,.52),slot(x+.043,.52),slot(x+.084,.84),slot(x+.042,.84),graphite);
      }
    }
  }
  if(gt){
    for(const s of [-1,1])h.box(-2.111,1.003,.594*s,.12,.248,.035,graphite);
    h.box(-2.153,1.12,0,.284,.041,1.948,graphite);
    h.box(-2.299,1.128,0,.02,.024,1.839,ruby,STOP);
    for(const s of [-1,1])h.box(-2.141,1.11,.98*s,.32,.114,.024,0x454350);
  }else if(taxi){
    h.box(-.1,roof+.032,0,.311,.111,.715,carbon);
    h.box(-.1,roof+.134,0,.288,.164,.679,0x6e5133);
    for(const s of [-1,1]) {
      h.end(-.1+.146*s,roof+.131,0,.645,.151,s,gain(milk,1.94),LABEL,20);
      h.panel(-.1,roof+.131,.342*s,.278,.119,s,amber,LIGHT);
    }
  }else{
    for(const s of [-1,1]){
      h.rail([-2.08,roof+.073,s*.695],[.689,roof+.073,s*.695],.034,nickel);
      for(let j=0;j<4;j++)h.box(-1.98+j*.86,roof+.018,s*.695,.148,.146,.056,graphite);
      h.box(-L-.034,1.573,.862*s,.06,.697,.107,ruby,STOP);
    }
    h.box(-.495,roof+.091,0,1.58,.173,1.08,0x454958);
    for(let i=0;i<15;i++)h.box(-1.183+.096*i,roof+.183,0,.049,.022,.943,graphite);
    h.box(-L+.064,1.516,0,.167,1.206,1.782,milk,BODY);
    h.end(-L-.025,1.599,0,1.467,.391,-1,milk,LABEL,22);
    h.box(-L-.048,1.978,0,.02,.03,.743,ruby,STOP);
  }
  return h;
}

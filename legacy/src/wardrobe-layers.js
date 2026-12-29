import {SCARF,MANTLE,VEST,SLEEVE,POUCH,APRON,STAGE,FASTEN} from './wardrobe-looks.js';
const {cos,sin,PI,abs,min,max}=Math;
const fabric=0,leather=1,alloy=2,led=4,denim=7,knit=8,velvet=9;
const outer=0,trim=3,signal=4;
const ink=0x151724,brass=0xd39653,bright=0xfbdd98,metal=0xb7c1cf;
const sides=[-1,1];
const clamp=x=>min(1,max(0,x));

function scarf(g){
  const {style,w,fine,near,front}=g;
  const hood=style===1,k=hood?1.14:w?.95:1;
  const rz=hood?19:0;
  const loops=[
    [418,99,93,-2,0,.74],[427,109,102,-3],[441,110,103,-4],[450,107,104,-4,0,.66],
    [463,113,102,-8],[474,109,98,-7],[481,101,89,-5,0,.68],[496,99,88,-8],
    [509,87,76,-10],[517,80,73,-11],[518,68,62,-9,0,.68]
  ].map(([y,r,z,d,dx,l])=>[y,r*k,z*k+rz,d,dx,l]);
  const drape=(p,a,i)=>{
    const d=max(0,cos(a)),fold=sin(a+.76);
    p.z+=d*d*13;
    p.y+=d*(fold*9+4*cos(a*3)-18)*(1-i/12)+sin(a)*5.4;
    return .96+.07*cos(4*a+i*.53);
  };
  g.shape(signal,knit,fine?loops:near?[loops[0],loops[2],loops[5],loops[8],loops[10]]:[loops[0],loops[4],loops[9]],
    fine?20:near?12:8,.93,{warp:drape});
  const drop=style===3||style===0?133:225;
  const path=[[drop,53,107,42],[drop+37,57,109,42],[288,51,109,39],[344,41,103,39],
    [398,19,95,42],[447,16,82,40],[466,9,71,40]];
  g.panel(signal,knit,near?path:[path[0],path[3],path[6]],front,fine?5:2);
  if(!near)return;
  g.panel(trim,knit,[[drop+18,55,108,44],[drop+27,56,109,44]],front,3);
  g.panel(trim,knit,[[drop+33,56,109,44],[drop+37,57,109,44]],front,3);
  if(fine){
    for(let i=0;i<9;i++)g.rod(signal,knit,front(56+5.67*i,drop,41),front(55+5.7*i,drop-17-7*cos(i),40),1.7,1.1,4);
    g.cord(signal,knit,path.map(([y,l,r,d])=>front(l+3,y,d+2)),1.9,5);
    g.cord(signal,knit,path.map(([y,l,r,d])=>front(r-3,y,d+2)),1.7,5);
    const [x,y,z]=front(65,391,46);
    g.rod(brass,alloy,[x,y,z-6],[x,y,z+2],11,11,12,true);
    g.rod(trim,leather,[x,y,z+2],[x,y,z+3],7,7,8,true);
  }
}

// A caped yoke has a long bias across the front, with raised sides so
// the cloth clears the arms while the wearer reaches forward.
function cape(g){
  const {fine,near}=g;
  const width=253;
  const drape=(p,a,i)=>{
    const hide=clamp((492-p.y)/260),side=Math.pow(abs(sin(a)),4);
    p.y+=hide*(side*160+sin(a)*41*(1-side)+12*cos(3*a));
    p.z+=hide*4.2*sin(a*8)*cos(a);
    return .97+.074*cos(8*a);
  };
  const rows=[
    [232,width,157,-4,0,.75],[245,width+1,158,-3],[273,width-1,157,-3],[317,width-6,155,-4],
    [374,width-16,149,-5],[432,width-28,124,-8],[470,width-60,97,-8],[498,92,79,-5]
  ];
  const n=fine?28:near?16:10;
  const parts=fine?rows:(near?[0,2,4,6,7]:[0,4,6,7]).map(i=>rows[i]);
  g.shape(trim,velvet,parts,n,.83,{warp:drape});
  if(!near)return;
  g.shape(signal,knit,[[232,width+1,159,-4],[245,width+2,160,-3]],n,.83,{warp:drape});
  g.shape(trim,velvet,[[474,114,93,-7],[492,109,86,-8],[516,84,71,-8],[517,66,61,-6,0,.67]],fine?20:near?12:8,.91);
  const line=[[6,243,158],[2,284,159],[-11,343,156],[-28,403,138],[-39,458,105],[-43,495,79]];
  g.cord(signal,leather,line,3.4);
  if(fine){
    for(let i=0;i<3;i++){
      const [x,y,z]=line[2+i];
      g.rod(brass,alloy,[x,y,z-7],[x,y,z+3],8.5,8.5,10,true);
      g.rod(ink,leather,[x,y,z+3],[x,y,z+5],4.7,4.7,7,true);
    }
    // A ringed planet lapel pin in brass and coloured enamel.
    g.rod(brass,alloy,[96,378,127],[100,381,145],13,13,15,true);
    g.rod(signal,leather,[100,381,144],[101,382,148],10,10,14,true);
    g.cord(bright,alloy,Array.from({length:17},(_,j)=>{
      const a=j*PI/8;
      return [100+22*cos(a),381+10*cos(a)+6*sin(a),146-4*cos(a)-6*sin(a)];
    }),1.45);
  }
}

// The keeper of Room 17. Slot VEST is otherwise unused on the wrapped
// greatcoat. Two finite pieces of folded silk overlap a separate wool collar.
// The old planet pin sits on the outer fold, away from her folded arms.
function shawl(g){
 const {fine,near,front}=g,cream=0xe7dcc1,piping=0xe2a862,sea=0x267078,inside=0x173945;
 const drape=(p,a,i)=>{
    const f=max(0,cos(a)),edge=sin(a);
    p.z+=f*3.17*sin(4.17*a+.79*i);
    p.y-=f*f*(6.82+(1.17+.31*sin(a))*max(0,465.-p.y)*.69)-9.4*edge*f;
    return .91+.077*sin(7.13*a+.46*i)
 };
 const collar=[[439,114,105,-4,0,.71],[446,123,108,-6],[458,126,113,-8],[464,120,106,-9,0,.92],
    [470,118,105,-12,0,.81],[478,116,103,-11],[490,109,96,-9],[504,93,78,-11,0,.96],[508,82,75,-9],[505,60,57,-4,0,.62]];
 const loops=fine?collar:(near?[0,2,4,6,8,9]:[0,3,7,9]).map(i=>collar[i]);
 g.shape(trim,velvet,loops,fine?24:near?16:9,.891,{warp:drape});
 const backfold=[[261,-2,13,12],[286,-19,43,15],[316,-36,67,17],[348,-61,86,18],[377,-83,95,16],
                [406,-108,96,17],[432,-117,41,17],[454,-114,-7,26],[472,-96,-79,15]];
 const outer=[[196,-77,-65,14],[214,-97,-51,18],[245,-113,-20,23],[271,-118,12,24],[292,-115,37,25],
              [322,-94,58,28],[357,-66,87,29],[389,-34,106,29],[416,2,118,29],[439,32,124,34],
              [461,53,115,35],[474,84,95,21]];
 function fold(rows,dark){
   const strips=fine?16:near?8:5;
   const sample=(i,u,extra=0)=>{
     const [y,l,r,h]=rows[i];
     const x=l+u*(r-l);
     const q=sin(u*PI*3.73+.188*i)*sin(u*PI);
     return front(x,y,h+extra+q*(dark?2:4.4))
   };
   const shape=(p,q,dye,height=0,count=1)=>{
     g.grid(count+1,rows.length,false,(j,i)=>{
        const u=p+(q-p)*j/count;
        const light=.914+.083*sin(u*PI*3.8+.188*i);
        g.point(...sample(i,u,height),dye,velvet,light)
     })
   };
   shape(0,1,dark?sea:trim,0,strips);
   if(!near)return;
   for(let d of [0,1]){
      const path=rows.map((_,i)=>sample(i,d,.71));
      g.cord(dark?inside:cream,knit,path,2.02,5)
   }
   if(dark)return;
   shape(.063,.092,sea,2.01);shape(.811,.869,sea,2.06);
   shape(.883,.91,piping,2.19);shape(.132,.147,signal,2.01);
   if(fine){
      // Short silk dashes take the angle of the fold.
      for(let k=1;k<rows.length-2;k++){
        for(let j=0;j<4;j++){
           const a=sample(k,.957,1.25),b=sample(k+1,.957,1.25);
           const lerp=t=>a.map((v,i)=>v+(b[i]-v)*t);
           g.rod(inside,knit,lerp(j/4),lerp((j+.53)/4),.64,.61,5)
        }
      }
      for(let j=0;j<8;j++){
         const a=sample(1,j/8+.064,-2.);
         g.rod(j===5?cream:trim,knit,a,[a[0]+4.-.25*j,a[1]-25.-6.4*cos(j),a[2]-3.8],1.9,1.17,5)
      }
   }
 }
 fold(backfold,true);fold(outer,false);
 if(!near)return;
 const anchor=front(52,389,31);
 function pin(d=0,a=0,b=0){return [anchor[0]+a,anchor[1]+b,anchor[2]+d-.192*a-.218*b]}
 g.rod(inside,leather,pin(-6),pin(5),18.6,18.3,19,true);
 g.rod(brass,alloy,pin(4),pin(7.1),18,17.23,20,true);
 g.rod(sea,leather,pin(7),pin(8.6),15.7,14.8,20,true);
 const track=(r,z,b,n=30)=>Array.from({length:n+1},(_,j)=>{
      const u=cos(j*PI*2/n),v=sin(j*PI*2/n);
      return pin(z,r*u-b*v*.29,r*u*.29+b*v)
 });
 g.cord(bright,alloy,track(24,11,7.047,fine?26:14),1.55,5);
 g.rod(cream,alloy,pin(9,-6,5),pin(12,-6,5),3.217,3.08,9,true);
 if(fine){
   g.cord(brass,alloy,track(16.7,8.32,16.1),.9,4);
 }
 g.bone=8;
 // A folded cuff with white piping, two shell buttons and a blue darning.
 g.band(inside,leather,-195,40,44,21,-1,0,.86);
 g.band(inside,velvet,-188,42.1,46,19,-1,0,.86);
 g.band(piping,alloy,-179,42.4,46.3,1.9,-1,0,.86);
 g.band(cream,knit,-197,42.4,46,3,-1,0,.86);
 for(let i of [-1,1]){
    const a=[-39,-188,10.7*i];
    g.rod(i===1?0x4ca8ee:0xfceac7,alloy,a,[-45,-188,10.7*i],7.52,7.27,14,true);
    if(fine)for(const d of [-1,1])g.rod(inside,knit,[-45.42,-189.7,10.7*i+d*1.1],[-45.42,-186.3,10.7*i+d*1.1],.55,.55,5)
 }
 g.bone=1
}

function quilt(g){
  const {fine,near,style,profile,front}=g;
  const bottom=style===0?68:style===4?19:-9;
  const channels=style===0?5:7,n=fine?21:near?12:8;
  const rows=[];
  for(let i=0;i<channels;i++){
    const y=bottom+(423-bottom)*i/channels;
    const [,w,d,z]=profile(y);
    const bulge=1-.18*cos(i*2);
    if(near||i===0||i===3)rows.push([y,w+6,d+(near?20:28),z,0,.72]);
    if(fine){
      for(const [q,t,k] of [[.14,14,.9],[.63,21,1],[.86,13,.95]]){
        const h=y+(423-bottom)/channels*q,[,w1,d1,z1]=profile(h);
        rows.push([h,w1+t*.62,d1+19+t*bulge*.57,z1,0,k]);
      }
    }else if(near)rows.push([y+24,w+12,d+32,z]);
  }
  for(const y of near?[423,448,469,484,496,501]:[411,496]){
    const [,w,d,z]=profile(y);
    rows.push([y,w+7-(y-419)*.11,d+19,z]);
  }
  g.shape(trim,velvet,rows,n,.84,{cap:true,warp:(p,a)=>{p.y+=Math.sin(a*3+.67)*3.2;return 1}});
  if(!near)return;
  g.shape(trim,knit,[[462,96,89],[490,90,80],[519,79,69],[523,58,55]],14,.91);
  const zips=[bottom,66,123,182,242,302,333,365,403,449,477].filter(y=>y>=bottom);
  const centre=zips.map(y=>front(0,y,y>426?24:34));
  g.cord(ink,leather,centre,6.5);
  if(fine){
    g.cord(metal,alloy,centre.map(([x,y,z])=>[x,y,z+6]),1.6);
    const [,y,z]=front(0,401,40);
    g.box(signal,leather,3,y,z,14,38,5);
    for(const s of sides){
      const line=[[75,94],[93,139],[107,184]].map(([x,y])=>front(s*x,y,38));
      g.cord(ink,leather,line,3.8);
      g.box(brass,alloy,s*107,180,line[2][2]+2,7,16,4);
    }
    const x=-83,d=front(x,347,41)[2];
    g.box(outer,fabric,x,347,d,58,45,10,[0,-.245,.0],.42,8);
    g.stamp(11,x-2,347,d+7,45,37,-.245);
  }
}

// Diagonally fastened jackets. This replaces the open shirt insert and
// lapels, with a higher stand collar, folded edge and offset closures.
function closed(g){
  const {style,front,fine,near}=g;
  const biker=style===0,coat=style===2||style===6,formal=style===3;
  const bottom=coat?176:biker?134:-51;
  const fold=formal?velvet:style===5||biker?denim:fabric;
  const flap=[[bottom,-55,9,11],[211,-71,11,11],[272,-78,19,10],[306,-83,36,13],
    [333,-86,49,13],[358,-90,62,13],[390,-91,78,14],[428,-85,88,15],
    [451,-79,81,15],[469,-66,70,14],[480,-59,66,16]];
  if(bottom<0)flap.splice(1,0,[4,-62,8,15],[77,-68,10,12],[129,-69,10,10]);
  const edge=flap.map(([y,l,r,z])=>[y,r-6,r+9,z+4]);
  const low=[edge[0],edge.at(-7),edge.at(-4),edge.at(-1)];
  g.panel(trim,fold,near?edge:low,front,1);
  if(!near)return;
  const inner=flap.slice(0,-3).concat([[451,-67,68,12],[469,-44,47,10],[480,-41,41,11]]);
  g.panel(outer,fold,inner,front,fine?7:4,.91);
  g.shape(trim,fold,[[455,109,102,2],[475,101,91,2],[498,90,82,2],[519,74,68,1],[522,56,56,1,0,.75]],fine?16:10,.9);
  const facing=[[275,23,27,17],[306,33,52,17],[333,43,68,17],[358,54,86,17],
     [390,70,104,18],[428,79,117,18],[451,73,104,19],[470,61,83,20],[481,55,70,23]];
  g.panel(trim,fold,facing,front,fine?3:2,1.19);
  if(!fine)return;
  const stitch=flap.map(([y,l,r,z])=>front(r-4,y,z+9));
  g.cord(biker?metal:outer,biker?alloy:fold,stitch,biker?1.82:1.3);
  if(biker){
    const [x,y,d]=front(79,409,24);
    g.box(metal,alloy,x,y,d,9,29,5,[0,.15,-.25]);
  }else{
    for(const [x,y] of [[-9,209],[4,272],[26,331],[55,385],[68,429]]){
      const [a,b,z]=front(x,y,22);
      g.rod(brass,alloy,[a,b,z-14],[a,b,z],6,6,9,true);
      g.rod(trim,leather,[a,b,z],[a,b,z+1.5],3.6,3.6,6,true);
    }
  }
  const [x,y,d]=front(-81,370,24);
  g.box(formal?brass:trim,alloy,x,y,d,51,9,6,[.11,-.22,.04]);
  g.box(signal,leather,x-12,y+1,d+2,14,5,5,[.11,-.22,.04]);
}

function pouch(g){
  const {w,fine,near,profile}=g;
  const y=w?124:95;
  const [,a,d,z]=profile(y);
  if(near)g.band(ink,leather,y,a+10,d+14,32,z,0,.83,20);
  const x=w?72:83;
  g.box(trim,leather,x,y-15,d+19,183,106,65,[.035,.34,.17],.65,12);
  if(!near)return;
  g.box(ink,leather,x+11,y+1,d+52,152,12,6,[0,.34,.17]);
  g.box(brass,alloy,x+57,y+3,d+39,12,25,7,[0,.34,.11]);
  if(fine){
    g.box(signal,denim,x+1,y-16,d+57,48,19,4,[0,.34,.17]);
    g.box(metal,alloy,-75,y,d+6,47,34,9,[0,-.24,.03]);
    g.box(ink,leather,-75,y,d+11,31,18,5,[0,-.24,.03]);
  }
}

// A removable apron for the two merchants and the late-shift bartender.
// Stitched straps, separate straps around the waist and useful pockets sit
// on top of the everyday garment. The paper seller keeps two pencils handy.
function apron(g){
  const {style,w,fine,near,front,back,profile}=g;
  const card=style===6,bar=style===7;
  const apronTone=trim,hem=bar?-137:card?-211:-248;
  const chest=card?88:107;
  const top=w?428:406;
  const edge=card?0xe6c7bb:bar?0xb59874:0xf0c589;
  const foot=(x,y,d)=>{
    const end=clamp((118-y)/150),depth=front(x,max(y,41),0)[2];
    return [x,y,d+depth+(152-24*(x/164)**2-depth)*end+.015*min(0,y+33)];
  };
  const cuts=[
    [hem,-164,164,29],[hem+17,-166,166,31],[hem+39,-164,164,29],
    [-62,-160,160,30],[0,-155,155,32],[67,-150,150,35],[125,-148,148,36],
    [178,-148,148,38],[211,-143,143,39],[254,-125,125,36],
    [301,-chest,chest,35],[331,-chest,chest,35],[374,-chest,chest,32],[top,-chest,chest,34]
  ];
  g.panel(apronTone,denim,fine?cuts:[cuts[0],cuts[4],cuts[7],cuts[9],cuts[11],cuts[13]],foot,fine?12:near?7:4);
  if(!near)return;
  const [,r,d,z]=profile(154);
  g.band(apronTone,denim,147,r+10,d+23,56,z,0,.86,20);
  for(const s of sides){
    const belt=bar?ink:brass;
    const strap=[[top-6,s*(chest-34),s*(chest-12),36],[448,s*66,s*88,31],[470,s*72,s*94,25],[484,s*77,s*99,24]];
    g.panel(belt,leather,strap,front,2);
    const reverse=[[146,-85*s,-107*s,25],[204,-43*s,-65*s,24],[268,4*s,-18*s,24],[348,60*s,38*s,25],
      [408,106*s,84*s,25],[447,106*s,84*s,23],[473,99*s,77*s,22],[484,99*s,77*s,24]];
    g.panel(belt,leather,reverse,back,2);
    const lip=(slope,x)=>slope(x*s,484,24);
    const corner=[[77*s,492,43],[99*s,492,43],[99*s,495,-47],[77*s,495,-47]];
    g.quad(belt,leather,[lip(front,77),lip(front,99),corner[1],corner[0]]);
    g.quad(belt,leather,corner);
    g.quad(belt,leather,[corner[3],corner[2],lip(back,99),lip(back,77)]);
    const [x,y,d]=front(s*(chest-21),top-6,38);
    g.rod(brass,alloy,[x,y,d-8],[x,y,d+4],9,9,8,true);
    if(fine){
      const seam=cuts.map(([y,l,r,d])=>foot(s*(r-6),y,d+2.3));
      g.cord(edge,fabric,seam,1.45);
      g.cord(edge,fabric,[158,124,82,40,0].map(x=>foot(s*x,hem+12,34)),1.5);
    }
  }
  g.panel(apronTone,fabric,[[9,-92,92,42],[49,-102,102,48],[109,-108,108,49]],foot,8,1.23);
  g.panel(edge,denim,[[99,-108,108,51],[106,-108,108,51]],foot,8);
  if(!fine)return;
  const z1=front(0,330,44)[2];
  g.stamp(card?13:bar?14:12,0,325,z1,126,70,0,0);
  for(let j=0;j<(card?3:1);j++){
    const x=-62+j*14;
    const hi=foot(x+5,163-j*14,47);
    g.rod(j===0?brass:j===1?0xc46d59:0x66a49b,alloy,foot(x,99,47),hi,4.5,4.5,6,true);
    g.rod(ink,fabric,hi,[hi[0],hi[1]+6,hi[2]],4.2,.8);
  }
  const tab=foot(67,84,55);
  g.box(brass,alloy,...tab,41,11,5,[0,.18,0]);
  if(card){
    const [x,y,z]=front(63,392,41);
    for(let j=0;j<6;j++){
      const a=2*PI*j/6;
      g.box(j%2?0xcf7688:0xf1ae96,velvet,x+10*cos(a),y+10*sin(a),z,14,22,7,[0,0,a-PI/2],.83,8);
    }
    g.rod(bright,alloy,[x,y,z],[x,y,z+7],6,6,8,true);
  }
}

// Luz's stage jacket. The decoration follows the body, and the epaulettes
// and irregular fringe are attached to the two moving upper arms.
function stage(g){
  const {fine,near,front,back}=g;
  for(const s of sides){
    const turn=([x,y,d])=>front(s*x,y,d);
    const side=[[108,8,45,22],[142,18,69,24],[201,26,101,22],[268,45,111,26],
      [302,55,121,23],[335,61,138,24],[374,54,146,24],[416,35,151,24],[451,32,141,23],[475,44,110,17]];
    const accent=near?side:[side[0],side[3],side[6],side[9]];
    g.panel(trim,velvet,accent.map(([y,l,r,z])=>[y,s*l,s*r,z]),front,fine?7:near?3:2);
    if(!near)continue;
    const edge=side.map(([y,l,r,z])=>turn([l,y,z+3]));
    g.cord(signal,led,edge,2.5);
    const wing=[[41,438,39],[65,402,37],[95,374,38],[120,369,38],[139,383,32]];
    g.cord(bright,alloy,wing.map(turn),2.3);
    if(fine){
      for(let j=0;j<5;j++){
        const y=293-j*29;
        g.cord(j===0?signal:metal,alloy,[turn([46-j*4,y,29]),turn([72-j*4,y+5,32]),turn([107-j*5,y+34,30])],1.89);
        const [x,h,z]=turn([46-j*4,y,30]);
        g.rod(brass,alloy,[x,h,z-3],[x,h,z+3],4.6,4.6,7,true);
      }
      g.cord(0xe5558c,led,[[24,433,11],[56,415,12],[109,386,14],[146,401,12]].map(([x,y,z])=>back(s*x,y,z)),2);
      g.cord(bright,alloy,[[26,433,11],[39,359,12],[55,307,12],[85,243,12],[101,181,13]].map(([x,y,z])=>back(s*x,y,z)),2);
    }
    // Short, divided panels at the back, with a magenta lining at the hem.
    const pt=(x,y,d)=>{
      const f=clamp((92-y)/170);
      return [x,y,back(x,max(114,y),8)[2]*(1-f)+(-154-d-23*f+.19*abs(x))*f];
    };
    const tail=[[-258,111,114,25],[-197,79,166,22],[-111,43,175,17],[-22,20,161,18],[62,5,141,11],[111,4,129,10]];
    g.panel(outer,velvet,tail.map(([y,l,r,d])=>[y,s*l,s*r,d]),pt,fine?6:3);
    if(fine)g.cord(signal,leather,tail.map(([y,l,r,d])=>pt(s*l,y,d+5)),3.2);
  }
  if(fine){
    g.stamp(14,0,352,back(0,352,21)[2],91,77,PI);
    const [x,y,z]=front(0,387,27);
    g.box(bright,alloy,x,y,z,27,27,7,[0,0,.785]);
    g.box(signal,led,x,y,z+5,20,20,4,[0,0,.785]);
  }
}

export function sleeveExtras(g,s,b,r){
  if(!g.near)return;
  const old=g.part;
  g.bone=b+3;
  if(s>0){
    g.part=SLEEVE;
    // A small bellows pocket stitched to the outside seam. The side
    // panels follow the curvature of the sleeve instead of a rigid box.
    const y=-158;
    const side=(z,h,off)=>[r+off-.009*z*z,h,z-3];
    g.panel(outer,denim,[[y-49,-23,22,4,.68],[y-42,-33,32,8],[y+14,-34,34,10],[y+40,-31,30,6]],side,g.fine?8:4,.8);
    g.panel(trim,fabric,[[y+4,-15,15,14],[y+11,-34,34,13],[y+35,-32,32,10],[y+43,-31,31,5]],side,6);
    if(g.fine){
      for(const sign of [-1,1])g.cord(outer,fabric,[side(31*sign,y+8,11),side(30*sign,y-38,10),side(18*sign,y-44,7),side(0,y-45,7)],1.21);
      g.rod(brass,alloy,side(0,y+15,11),side(0,y+15,16),4.5,4,8,true);
      g.box(ink,fabric,r+9,y-22,16,3,11,17,[0,0,.064],.42,8);
    }
  }
  if(g.style===0){
    g.part=STAGE;
    g.shape(trim,velvet,[[-73,r+7,r+17,-1],[-58,r+8,r+19,-2],[-12,r+9,r+17,-4,-3*s],
      [19,r+2,r+12,-3,-12*s],[35,r-7,r+4,-3,-15*s],[44,r-18,r-8,-3,-24*s],[46,13,15,-5,-31*s]],g.fine?18:10,.87,{cap:true});
    g.band(signal,led,-66,r+9,r+20,5,-1);
    if(g.fine){
      for(let j=-3;j<=3;j++){
        const x=s*(r+12-.93*j*j),z=j*13;
        g.rod(j===0?bright:metal,alloy,[x,-62,z],[x+3*s,-144+9*j+11*sin(j*3),z-1],1.65,.8,5);
      }
    }
  }
  g.part=old;
}

export function layers(g){
  g.bone=1;
  g.part=SCARF;scarf(g);
  if([0,2,3,5,6].includes(g.style)){g.part=FASTEN;closed(g);}
  if(!(g.style%2)){
    g.part=MANTLE;cape(g);
  }
  if(g.style===6){g.part=VEST;shawl(g)}
  if(g.style!==2&&g.style!==6){
    g.part=VEST;quilt(g);
  }
  if(g.style!==3){g.part=POUCH;pouch(g);}
  if([5,6,7].includes(g.style)){
    g.part=APRON;apron(g);
  }
  if(g.style===0){
    g.part=STAGE;stage(g);
  }
  g.part=0;
}

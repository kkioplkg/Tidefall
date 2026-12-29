import * as T from 'three';
import {storyOutfits} from './wardrobe-stories.js';
import {fabric,dyes,skinTones} from './wardrobe-color.js';
import {RECORDER,BAG,MANTLE,VEST,APRON,STAGE,SCARF,NO_INK,SLEEVE,POUCH,FASTEN} from './wardrobe-looks.js';
import {layers,sleeveExtras} from './wardrobe-layers.js';
export {fabric,dyes,skinTones};

// Tidefall street collection. Distances in millimetres, +Z is the wearer's
// front. Position, surface, pattern and palette are independent so that every
// piece (even the jewellery) fits the existing instanced skeleton in one draw.
const {PI,cos,sin,abs,max,min,pow,sign}=Math;
const sides=[-1,1],TAU=2*PI;
const cloth=0,leather=1,metal=2,skin=3,led=4,sole=5,print=6,denim=7,rib=8,suede=9,time=10;
const shell=0,shirt=1,pants=2,contrast=3,accent=4,body=5,upperTint=7;
const navy=0x182235,coal=0x20202b,carbon=0x12151e,grey=0x455166,dove=0xcac8be,pearl=0xf8ecdf,
  caramel=0x976040,wine=0x632535,strap=0x493338,copper=0xefad65,steel=0x9baabc,silver=0xdee5e9;
const round=(x,p)=>sign(x)*pow(abs(x),p);
const mix=(a,b,t)=>a+(b-a)*t;
const sat=x=>max(0,min(1,x));
const v=new T.Vector3(),q=new T.Quaternion(),up=new T.Vector3(0,1,0),e=new T.Euler();
const palette=new Map();
function dye(c){
  if(!palette.has(c)){
    const {r,g,b}=new T.Color(c);
    palette.set(c,c<=5||c===upperTint?[1,1,1,c]:[r,g,b,6]);
  }
  return palette.get(c);
}
function sample(rows,y){
  let i=1;
  while(i<rows.length-1&&rows[i][0]<y)i++;
  const l=rows[i-1],r=rows[i],t=sat((y-l[0])/(r[0]-l[0]));
  return [y,mix(l[1],r[1],t),mix(l[2],r[2],t),mix(l[3]||0,r[3]||0,t),mix(l[4]||0,r[4]||0,t),mix(l[5]??1,r[5]??1,t)];
}
function subset(rows,ids){
  return ids.map(i=>rows[i]);
}
class Pattern{
  constructor(style,lod){
    this.style=style;this.w=!(style%2);this.fine=lod===0;this.mid=lod===1;this.near=lod<2;
    this.p=[];this.rgba=[];this.tag=[];this.bend=[];this.indices=[];
    this.bone=0;this.part=0;this.pattern=[];
  }
  point(x,y,z,c,m,lit=1,u=0,w=0,pivot=0){
    const d=dye(c);
    this.p.push(x,y,z);
    this.pattern.push(m===print&&this.part<=0?-(-this.part|NO_INK|APRON|MANTLE|VEST|STAGE):this.part);
    this.rgba.push(d[0]*lit,d[1]*lit,d[2]*lit,d[3]);
    this.tag.push(this.bone,m,u,w);
    // Hems of sleeves and trousers span two bones. Keep the seam continuous
    // under a bent knee and when the forearm turns to show the timepiece.
    if(pivot<0){
      // A coat's left and right fronts are weighted separately to each
      // thigh. The back yoke is free to hang straight between strides.
      const t=sat((21-y)/114),front=sat((z+67)/136);
      this.bend.push(pivot,t*t*(3-2*t)*front);
      return;
    }
    let a=pivot?sat(.5-(y+pivot)/(pivot===429?152:109)):0;
    this.bend.push(pivot,a*a*(3-2*a));
  }
  grid(n,h,loop,vertex,cap=false){
    const start=this.p.length/3;
    for(let i=0;i<h;i++){
      for(let j=0;j<n;j++){
        vertex(j,i);
        if(i&&(j+1<n||loop)){
          const a=start+(i-1)*n+j,b=j+1===n?a-n+1:a+1;
          this.indices.push(a,b,b+n,a,b+n,a+n);
        }
      }
    }
    if(cap&&loop){
      const top=start+(h-1)*n;
      for(let i=1;i<n-1;i++)this.indices.push(start,start+i+1,start+i,top,top+i,top+i+1);
    }
  }
  // Sections are [height, half-width, half-depth, fore-aft, lateral, ambient].
  shape(c,m,rows,n,k=.9,options={}){
    const {warp,cap=false,rotate,origin,pivot=0}=options;
    this.grid(n,rows.length,true,(j,i)=>{
      const [y,rx,rz,dz=0,dx=0,lit=1]=rows[i],a=TAU*j/n;
      v.set(dx+rx*round(sin(a),k),y,dz+rz*round(cos(a),k));
      const b=warp?warp(v,a,i,rows[i])??1:1;
      if(rotate)v.applyQuaternion(rotate);
      if(origin)v.add(origin);
      this.point(v.x,v.y,v.z,c,m,lit*b,0,0,pivot);
    },cap);
  }
  band(c,m,y,rx,rz,h,dz=0,dx=0,k=.82,n=16,level=1){
    this.shape(c,m,[[y-h/2,rx,rz,dz,dx,.78*level],[y+h/2,rx,rz,dz,dx,level]],this.fine?n:10,k);
  }
  box(c,m,x,y,z,w,h,d,rot=null,k=.35,n=10){
    const a=w*.5,b=h*.5,f=d*.5,r=min(11,a*.18,b*.34,f*.28);
    const rows=this.fine&&r>1.1?[
      [-b,a-r,f-r,0,0,.66],[-b+r,a,f,0,0,.78],[b-r,a,f],[b,a-r,f-r]
    ]:[[-b,a,f,0,0,.75],[b,a,f]];
    this.shape(c,m,rows,this.fine?n:8,k,{origin:new T.Vector3(x,y,z),rotate:rot?q.setFromEuler(e.set(...rot,'YXZ')):null,cap:true});
  }
  rod(c,m,a,b,r,r2=r,n=6,cap=false){
    const axis=v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]),len=axis.length();
    if(len<.0001)return;
    q.setFromUnitVectors(up,axis.normalize());
    this.shape(c,m,[[0,r,r,0,0,.8],[len,r2,r2]],n,1,{origin:new T.Vector3(...a),rotate:q,cap});
  }
  cord(c,m,path,r=1.4,n=4){
    for(let i=1;i<path.length;i++)this.rod(c,m,path[i-1],path[i],r,r,n);
  }
  // A tailored panel, defined by horizontal cuts [y, left, right, offset].
  // Either edge can cross the centre line (a lapel, wrap coat or belt).
  panel(c,m,rows,project,n=3,lit=1){
    this.grid(n+1,rows.length,false,(j,i)=>{
      const [y,l,r,z=0,ao=1]=rows[i],pt=project(mix(l,r,j/n),y,z);
      this.point(...pt,c,m,ao*lit);
    });
  }
  quad(c,m,points,lit=1,stamp=0){
    const k=this.p.length/3;
    for(let j=0;j<4;j++){
      const a=j===1||j===2?1:0,b=j>1?1:0;
      this.point(...points[j],c,m,lit,((stamp%4)+.018+.964*a)/4,((stamp>>2)+.982-.964*b)/4);
    }
    this.indices.push(k,k+1,k+2,k,k+2,k+3);
  }
  stamp(stamp,x,y,z,w,h,yaw=0,pitch=0){
    q.setFromEuler(e.set(pitch,yaw,0,'YXZ'));
    this.quad(pearl,stamp===15?time:print,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>v.set(a*w*.5,b*h*.5,0).applyQuaternion(q).add(new T.Vector3(x,y,z)).toArray()),1,stamp);
  }
  finish(){
    const g=new T.InstancedBufferGeometry();
    for(const [key,data,n] of [['position',this.p,3],['dye',this.rgba,4],['tailor',this.tag,4],['seam',this.bend,2]])
      g.setAttribute(key,new T.Float32BufferAttribute(data,n));
    g.setAttribute('pattern',new T.Int16BufferAttribute(this.pattern,1));
    g.setIndex(this.indices);
    g.computeVertexNormals();
    g.instanceCount=0;
    return g;
  }
}

// Compression folds follow diagonal lines across the loaded knee or elbow.
// Both ends of a pattern are pinned to keep cuffs and collars aligned.
function creases(seed,scale,at,n){
  return (p,a,i,row)=>{
    if(!i||i===n-1)return 1;
    const f=scale*at(p.y),s=sin(a+seed),w=cos(2*a+seed+2.41*i);
    const r=f*(s*.28+w*.64+.42*sin(3*a+seed+.46*i));
    p.x+=r*sin(a);p.z+=r*cos(a);
    p.y+=f*(1.86*s+1.34*cos(2*a+seed+i*.56)+.39*w);
    return 1+.03*r;
  };
}

function waistband(g){
  const {w,style,fine,near}=g;
  const c=style===0||style===5?denim:cloth;
  const a=w?176:178,b=w?137:160;
  g.bone=0;
  const rows=[
    [-91,35,24,-14,0,.38],[-78,75,56,-16,0,.51],[-52,a-21,83,-13,0,.58],[-18,a-7,99,-15,0,.72],
    [24,a-7,106,-11,0,.87],[72,b+14,100,-5],[107,b+2,96,-2],[128,b-1,94,-1,0,.6]
  ];
  g.shape(pants,c,fine?rows:near?subset(rows,[0,2,3,5,7]):subset(rows,[0,3,7]),fine?20:near?12:8,.88);
  if(near&&[0,4,5,7].includes(style)){
    const belt=style===4?pants:style===5?strap:coal;
    const add=style===0?8:0;
    g.shape(belt,style===4?rib:leather,[[85,b+14+add,105+add,-3,0,.77],[118,b+7+add,100+add,-1]],fine?20:12,.87);
    if(style!==4){
      g.box(steel,metal,0,102,101+add,49,27,6);
      if(fine){
        g.box(belt,leather,0,102,105+add,37,17,3);
        g.box(silver,metal,9,102,108+add,17,4,3);
        g.cord(0x615e70,cloth,[[19,-39,73],[23,-17,83],[23,31,96],[21,84,100]],1);
        for(const s of sides){
          g.box(pants,c,s*73,104,91+add,13,44,7,[0,s*.29,s*.1]);
          g.rod(copper,metal,[s*97,61,69],[s*97,61,78],4,4,6,true);
        }
      }
    }
  }
}

function trousers(g,s,b){
  const {style,w,fine,near}=g;
  const snug=style===4,jeans=style===0||style===5,loose=[1,6,7].includes(style),boot=style===2;
  const tailored=style===3||style===6;
  const mat=jeans?denim:cloth;
  const r=w?84:89,t=snug?0:loose?16:style===0?9:8;
  const a=snug?37:loose?67:boot?41:style===0?57:54;
  const knee=snug?50:loose?74:style===0?62:63;
  const end=boot?-718:snug?-752:style===7?-796:-837;
  g.bone=b;
  const leg=[
    [end,a+1,a+4,0,0,.6],[end+6,a+3,a+6,0,0,.93],[end+25,a,a+2,-4,0,.87],
    [end+46,a+5,a+6,-1],[end+55,a-1,a+1,-5,0,.66],[-631,51+t,60+t,-12],
    [-593,53+t,62+t,-14],[-554,52+t,57+t,-9],[-499,knee-3,knee+3,-3,0,.8],
    [-475,knee+1,knee+5,0],[-464,knee-3,knee+2,0,0,.7],[-439,knee,knee+7,5],
    [-420,knee+1,knee+6,7],[-398,knee,knee+5,4,0,.72],[-380,knee+4,knee+8,5],
    [-316,58+t,67+t,7,-3*s],[-226,66+t,76+t,6,-6*s],[-149,76+t*.7,89+t,0,-9*s],
    [-104,83+t*.5,95+t*.3,-7,-13*s,.85],[-77,r+3,99,-9,-15*s],
    [-59,r+2,101,-11,-16*s,.83],[-26,r+6,108,-16,-15*s,.84],
    [18,r+4,104,-15,-14*s,.81],[69,r-16,86,-9,-17*s,.61]
  ];
  const rows=fine?leg:near?subset(leg,[0,2,5,7,9,12,15,17,19,21,23]):subset(leg,[0,6,11,16,20,23]);
  g.shape(pants,mat,rows,fine?16:near?10:6,.905,{
    pivot:429,
    warp:fine?creases(s+.4*style,snug?1.8:tailored?3.2:4.8,y=>y<end+80||abs(y+437)<80||abs(y+106)<65?1:.52,rows.length):null
  });
  if(near){
    if(snug||style===7||style===5||style===0){
      const line=snug?accent:jeans?0x937d6a:shirt;
      g.cord(line,mat,[[s*(knee+3),-364,6],[s*(61+t),-304,6],[s*(65+t),-226,0],[s*(70+t*.7),-141,-6],[s*(74+t*.5),-92,-10]],snug?3:1.4);
    }
    if(fine&&tailored)g.cord(pants,cloth,[[2,-367,knee+12],[0,-226,82+t],[0,-142,89+t]],1.3);
    if(fine&&style===1){
      g.box(pants,cloth,83*s,-210,-20,18,150,110,[0,0,-s*.052],.45,12);
      g.box(contrast,cloth,92*s,-152,-18,8,35,108,[0,0,-s*.052],.55,12);
      g.box(accent,cloth,94*s,-202,-54,7,49,12);
    }
  }
  g.bone=b+1;
  if(!boot&&!snug&&style!==7){
    g.shape(coal,rib,[[-460,34,37],[-401,36,40],[-369,40,42]],fine?12:7);
  }
  if(!near&&(snug||style===7))g.shape(shirt,rib,[[-462,34,38],[-386,35,40],[-289,39,43]],6);
  if(near){
    const y=end+421;
    if(!boot){
      g.band(pants,loose?rib:mat,y+8,a+4,a+8,14);
      if(fine&&snug){
        g.band(contrast,cloth,y+29,a+4,a+6,8,-2);
        g.band(contrast,cloth,y+42,a+5,a+6,5,-2);
      }
    }
    if(snug||style===7){
      g.shape(shirt,rib,[[-437,33,37],[-384,34,38],[-286,39,43]],fine?14:8);
      if(fine){
        g.band(shell,rib,-350,38,42,10);
        g.band(shell,rib,-367,38,41,6);
      }
    }
    if(fine){
      if(snug||style===7||style===0)g.cord(snug?accent:dove,mat,[[s*(a+1),y+28,-2],[s*(a+4),y+52,-3],[s*(53+t),-171,-12],[s*(knee-3),-76,-4]],snug?2:1);
      if(tailored)g.cord(pants,cloth,[[1,y+5,a+7],[0,-204,49+t],[0,-135,49+t],[0,-88,knee+2]],1.2);
    }
  }
}

function shoes(g,s,b){
  const {style,w,fine,near}=g,boot=style===2,formal=boot||style===3,high=style===7||style===0;
  const leatherTone=upperTint;
  const rr=w?.93:1;
  const heel=formal?-79:-65;
  const material=formal?leather:style===5?suede:cloth;
  g.bone=b+2;
  // Consecutive sections run from heel to toe. A concave arch and raised
  // toe keep the sole from reading as a single slab in side silhouette.
  const outline=[
    [-76,12,-90,-68,0],[-70,31,-94,heel,0],[-49,43,-95,heel,0],[-16,46,-95,heel,0],
    [21,43,-89,heel+4,2],[53,45,-89,heel+3,3],[98,54,-95,heel,3],[132,56,-95,heel,-2],
    [163,50,-93,heel+1,-6],[182,38,-91,heel+6,-10],[193,21,-86,heel+9,-14],[197,8,-80,heel+12,-16]
  ];
  const toeMap=(rows,family)=>rows.map(([z,r,bottom,top,shift])=>{
    const y=(bottom+top)*.5;
    return [z*rr,r*rr,(top-bottom)*.5,-y,shift*rr*s, family?1:.87];
  });
  const rot=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),PI/2);
  const n=fine?12:near?8:6;
  const all=fine?outline:near?subset(outline,[0,2,4,6,8,10]):subset(outline,[1,3,7,10]);
  const outsole=formal?carbon:style===5?strap:style===0?grey:dove;
  g.shape(outsole,sole,toeMap(all,0),n,.43,{rotate:rot,cap:true});
  const upper=[
    [-73,13,heel,-12,0],[-63,32,heel-3,high?44:19,0],[-42,40,heel-4,high?52:22,0],
    [-20,44,heel-4,high?48:13,0],[13,41,heel-4,high?53:17,1],[46,42,heel-4,high?36:24,2],
    [82,48,heel-4,formal?-7:0,3],[108,51,heel-4,-24,1],[132,53,heel-4,formal?-40:-29,-2],
    [160,46,heel-4,formal?-45:-30,-6],[181,34,heel,-39,-10],[191,17,heel+7,-46,-14]
  ];
  g.shape(leatherTone,material,toeMap(fine?upper:near?subset(upper,[0,2,4,6,8,10,11]):subset(upper,[1,4,7,10]),1),n,.77,{rotate:rot,cap:true});
  if(boot){
    g.bone=b+1;
    const shaft=[[-456,42,49],[-408,44,49],[-383,45,51],[-374,46,52,-3,0,.7],
      [-344,48,54,-6],[-279,55,61,-12],[-267,57,64,-11],[-250,57,65,-10],[-247,49,56,-10,0,.72]];
    g.shape(leatherTone,leather,fine?shaft:near?subset(shaft,[0,1,3,4,6,7,8]):subset(shaft,[0,2,7]),n,.87,{pivot:421});
    if(near){
      g.band(coal,leather,-265,59,66,21,-11);
      g.band(coal,leather,-368,49,56,19,-4);
      g.box(copper,metal,s*47,-365,-6,7,17,23);
      g.cord(copper,metal,[[s*50,-369,1],[s*55,-265,0]],1.2);
    }
    g.bone=b+2;
  }
  if(!near)return;
  if(!formal){
    g.band(high?shell:leatherTone,leather,high?41:12,45*rr,52*rr,high?24:16,-6);
    g.box(high?accent:shell,leather,0,high?34:11,43*rr,53,high?52:47,13,[-.35,0,0],.59,12);
    if(fine)g.box(accent,cloth,0,high?48:25,55*rr,27,12,4,[-.35,0,0]);
    const tab=style===5?strap:shell;
    g.quad(tab,leather,[[43*s*rr,-65,-33],[49*s*rr,-64,74],[48*s*rr,-26,88],[42*s*rr,-9,-27]]);
    g.cord(accent,leather,[[45*s*rr,-26,-39],[48*s*rr,-49,21],[51*s*rr,-26,92*rr]],4.1);
    if(fine){
      g.box(tab,leather,0,-12,-64*rr,17,63,10,[.12,0,0]);
      for(const f of [-44,-29,103,117,131,145]){
        g.rod(grey,sole,[s*31,-90,f*rr],[s*45,-89,(f+7)*rr],3,3,4);
      }
      for(const side of sides)g.cord(grey,sole,outline.slice(1,10).map(([z,r,y,top,x])=>[(side*r+s*x)*rr,y+10,z*rr]),1.4);
    }
  }
  if(fine&&!boot){
    const lace=formal?grey:style===0?dove:pearl;
    const knots=formal?3:high?6:5;
    for(let i=0;i<knots;i++){
      const z=43+i*13,y=(formal?18:high?37:24)-i*(high?11:9);
      g.rod(lace,cloth,[-22,y-1,z*rr],[21,y-5,(z+7)*rr],formal?1.65:2.8,formal?1.65:2.8,5);
      if(!formal)g.rod(lace,cloth,[22,y-1,z*rr],[-21,y-5,(z+7)*rr],2.2,2.2,5);
    }
  }
}

function hands(g,s,b){
  const {style,w,fine,near}=g;
  const a=w?.906:1;
  g.bone=b+5;
  const palm=[
    [-104,10,25,6,0,.73],[-93,15,39,5,0,.92],[-74,18,42,6,2],[-54,21,42,7,2],
    [-34,22,38,6,0],[-17,20,33,2,0],[-6,21,31,1,0],[11,23,31,1,0],[32,26,32,1,0,.75]
  ].map(([y,x,z,dz,dx,ao])=>[y*a,x*a,z*a,dz,dx*s,ao]);
  if(!near){
    g.shape(body,skin,[[-161*a,11,23,6,-20*s],[-82,18,39,5],[24,23,32]],6,.81,{cap:true});
    return;
  }
  if(style===0){
     // The wrist is the same section as the distal end of the lower arm.
     // End inside it, so the palm cannot protrude through a watch strap.
     palm.splice(6,3,[-12,18.6,27.1,1,0],[-9,17,25,1,0])
  }
  if(style===6){
     // A single skinned section runs from the base of the fingers to the
     // sleeve. Leave the strap on the forearm side of the wrist crease.
     const rows=palm.slice(0,6).map(([y,...q])=>[y-262,...q]);
     rows.push([-272,18,28,1],[-265,18.1,27.7,1],[-258,19,28],[-250,21,29],[-232,22,30],[-205,25,32],[-166,28,34]);
     g.bone=b+4;
     const start=g.p.length/3;
     g.shape(body,skin,fine?rows:subset(rows,[0,1,3,4,6,7,9,10,12]),fine?16:9,.867,{cap:true,pivot:262});
     for(let i=start;i<g.p.length/3;i++){
       const t=sat((-g.p[i*3+1]-249)/31);
       g.bend[2*i+1]=t*t*(3-2*t)
     }
     g.bone=b+5
  }else g.shape(body,skin,fine?palm:subset(palm,[0,2,4,6,palm.length-1]),fine?12:8,.82,{cap:true});
  // Style four has no apron. Its otherwise unused variant bit switches
  // the drawing hand and stylus together. Style six is Dahlia's ledger.
  const original=g.part;
  if(s===-1&&(style===6||style===4)){
    const writer=style===6?STAGE:APRON;
    g.part=writer;
    nibGrip(g,a);
    if(style===4){
       const at=t=>[72-147*t,-144+74*t,55+4*t];
       for(const [l,r,c,w,d]of [[0,.08,0x9cebc2,.76,4.04],[.08,.15,copper,4.14,5.96],[.15,.79,0x1f9c85,5.97,6.14],[.79,.84,copper,6.19,6.19],[.84,.98,navy,6.136,5.772],[.98,1,pearl,5.823,5.816]]){
          g.rod(c,metal,at(l),at(r),w,d,fine?10:7,true)
       }
    }
    g.part=-writer;
  }
  // A second set of fingers for the handwheel. Disjoint, signed mesh
  // tags select the grip only for the active driver, never by outfit.
  if(style===0){
     g.part=32767;
     const n=fine?9:6;
     const link=(points,r)=>{
       for(let j=1;j<points.length;j++){
          const pt=p=>[s*p[0],p[1],p[2]];
          g.rod(body,skin,pt(points[j-1]),pt(points[j]),r,r*(j===points.length-1?.824:1),n,true)
       }
     };
     for(const [j,z] of [29,12,-5,-21].entries()){
       const f=j===3?3:0;
       link([[3,-73,z],[0,-88,z],[-7,-102,z],[-18,-110,z],[-34,-112+f,z],[-48+f,-103+f,z],[-52+f,-91+f,z]],j===3?7.788:8.91);
       if(fine)g.box(wine,leather,-59*s,-97+f,z,2.7,9.7,8.3,[0,0,.28*s],.712,7);
       if(fine&&j===2&&s<0)g.band(copper,metal,-87,10.1,9.42,5.73,z,-.16*s,.91,9)
     }
     link([[-5,-36,26],[-13,-53,33],[-27,-66,34],[-40,-70,29],[-51,-74,21],[-55,-82,11]],9.84);
     g.part=-32767
  }
  // Loop handle, in the wrist frame. Only four cuts have a tea hand.
  if((s<0&&(style===2||style===7))||(s>0&&(style===1||style===4))){
     g.part=32765;
     teaGrip(g,s,a);
     g.part=-32765;
  }
  // The palm is edge-on at rest with the thumb pointing forward. Each
  // finger has independent knuckles, a curled pad and a polished nail.
  const fingers=[
    [31,-87,76,.81,9.4],[12,-91,82,1.02,10],[-8,-88,78,1.1,9.3],[-26,-81,63,1.29,8.3]
  ];
  if(fine){
    for(let j=0;j<4;j++){
      const [z,y,len,curl,r]=fingers[j];
      const finger=[
        [1,2.8,36,-1.5],[.95,r*.78,32,-1.3],[.83,r*.84,24,-1.1],[.67,r*.94,16,-.8],
        [.5,r*.92,9,-.6],[.43,r,6,-.42],[.22,r*.94,3,-.19],[0,r+1,0,0],[-.18,r+1,0,0]
      ].map(([u,rx,x,dz])=>[(y-len*u)*a,rx*a,rx*.98*a,(z+dz*(j-1.5))*a,-s*(x*curl-1)*a,.89+.1*u]);
      g.shape(body,skin,finger,7,.9,{cap:true});
      const nail=w&&style===0?wine:w&&style===6?caramel:body;
      g.box(nail,leather,s*(8-26*curl)*a,(y-len*.89)*a,(z-1.65*(j-1.5))*a,2.8,10*a,9*a,[0,0,-s*.73],.74,8);
      if(j===2&&((style===3&&s>0)||(s<0&&(style===0||style===2||style===6)))){
        g.band(style===3?silver:copper,metal,(y-12)*a,10.5*a,10.4*a,5.6,z*a,-s*a,.92,8);
      }
    }
  }else{
    g.shape(body,skin,[[-161*a,7,25,7,-28*s],[-143*a,10,34,7,-16*s],[-111*a,11,36,6,-3*s],[-72*a,14,36,5]],7,.63,{cap:true});
  }
  const thumb=[
    [-105,4,5,58,-27],[-101,8,9,57,-24],[-90,10,11,55,-20],[-73,11,13,52,-14],
    [-60,13,14,45,-10],[-38,15,16,34,-8],[-19,12,14,22,-7]
  ].map(([y,x,z,dz,dx])=>[y*a,x*a,z*a,dz*a,dx*s*a]);
  g.shape(body,skin,fine?thumb:subset(thumb,[0,2,4,6]),fine?9:6,.92,{cap:true});
  g.part=original;
}
function teaGrip(g,s,a){
  const curves=[29,10,-8,-24].map((z,j)=>{
    const h=z*a,d=j===3?4:0;
    return [[0,-72*a,h,10],[-4*s,-90*a,h,9.4],[-13*s,-104*a+d,h,8.9],
            [-26*s,-107*a+d,h*.91,8.3],[-35*s,-96*a+d,h*.85,7.7],[-33*s,-83*a+d,h*.83,6.8]];
  });
  curves.push([[-5*s,-33,29,12],[-12*s,-51,42,11],[-22*s,-67,45,10],[-33*s,-79,42,8],[-36*s,-88,39,6.8]]);
  flexKnuckles(g,curves,false);
}
function nibGrip(g,a){
  const curves=[
   [[-2,-78,30,9.4],[-2,-108,29,8.6],[8,-126,32,8.3],[23,-126,38,7.6],[34,-120,42,6.9]],
   [[-1,-78,12,9.9],[3,-106,11,9.3],[19,-122,14,8.7],[38,-121,21,7.9],[48,-110,27,7.1]],
   [[0,-76,-5,9.3],[9,-105,-6,8.4],[26,-115,-3,8.3],[42,-108,1,7.8],[46,-92,6,7.1]],
   [[2,-71,-21,8.6],[9,-94,-24,8.2],[25,-104,-23,7.3],[39,-99,-18,7.2],[45,-85,-16,6.2]],
   [[7,-34,23,14],[12,-60,42,12.2],[18,-87,56,10.7],[24,-101,63,10.2],[28,-115,61,8.3]]
  ];
  flexKnuckles(g,curves,true);
}
function flexKnuckles(g,curves,ink){
  for(const [i,v] of curves.entries()){
    const curve=new T.CatmullRomCurve3(v.map(q=>new T.Vector3(q[0],q[1],q[2])));
    const n=g.fine?14:7,m=g.fine?9:6,frames=curve.computeFrenetFrames(n,false);
    const rows=[];
    for(let j=0;j<=n;j++){
      const k=(v.length-1)*j/n,idx=Math.min(v.length-2,k|0);
      const r=mix(v[idx][3],v[idx+1][3],k-idx);
      rows.push({p:curve.getPointAt(j/n),r,j});
    }
    const tip=rows[n],axis=frames.tangents[n];
    rows.push({p:tip.p.clone().addScaledVector(axis,tip.r*.72),r:tip.r*.71,j:n},
              {p:tip.p.clone().addScaledVector(axis,tip.r*.935),r:.36,j:n});
    g.grid(m+1,rows.length,false,(u,v)=>{
       const {p,r,j}=rows[v],rad=u*2*PI/m;
       const q=p.clone().addScaledVector(frames.normals[j],r*cos(rad)).addScaledVector(frames.binormals[j],r*sin(rad));
       g.point(q.x,q.y,q.z,body,skin,.951-.106*sin(PI*j/n)**6)
    });
    if(ink&&g.fine&&i===4)g.box(0xbc7065,leather,25,-108,70,9,12,2,[.19,.173,.16],.81,7)
  }
}

function watch(g,s){
  const {w,style,fine}=g;
  const r=w?25:28,t=w?33:36;
  if(s<0){
    if(fine&&[0,2,5,6,7].includes(style)){
      g.band(strap,leather,-235,r+3,t+3,9,0,0,.86,12);
      g.band(style===5?silver:copper,metal,-248,r+1,t+2,5,0,0,.86,12);
      g.box(copper,metal,-r-2,-242,0,7,9,15);
    }
    return;
  }
  const y=-234;
  const caseTone=style===2||style===6?copper:style===4?accent:steel;
  g.band(carbon,leather,y,r+3,t+4,24,0,0,.91);
  g.box(caseTone,metal,r+5,y,1,10,44,39,[0,0,-.04],.5,12);
  g.box(carbon,sole,r+11,y,1,5,41,36,[0,0,-.04],.46,12);
  if(fine){
    g.stamp(15,r+14.4,y,1,31,35,PI/2);
    g.box(caseTone,metal,r+6,y+9,-20,6,7,4);
    g.box(accent,led,r+5,y-4,21,4,6,3);
    g.band(steel,metal,y+10,r+3.5,t+4.5,2);
  }else g.box(0x3cb7c4,led,r+14,y,1,3,21,29);
}

function sleeve(g,s,b){
  const {style,w,fine,near}=g;
  const varsity=style===7,hood=style===1,sport=style===4,rolled=style===5,blazer=style===3;
  const loose=hood||varsity;
  const biker=style===0,trench=style===2;
  const clothColor=varsity?contrast:shell;
  const material=varsity?suede:style===5||biker?denim:sport?suede:cloth;
  const a=w?45:51,r=a+(loose?17:trench||style===6||rolled?10:blazer?3:5);
  const c=w?34:38,hem=rolled?-360:-511,rr=rolled?r-2:loose?45:trench?47:c+4;
  g.bone=b+3;
  const lower=[
    [hem,rr-3,rr,0,0,.61],[hem+10,rr,rr+4],
    [hem+28,rr+2,rr+6,-1,0,.92],[hem+42,loose?rr+14:rr+3,loose?rr+16:rr+7,-2],
    [hem+57,loose?rr+9:rr+2,loose?rr+12:rr+5,-3,0,.8],
    [-430,r-7,r-2,-2],[-391,r-4,r+3,-1],[-372,r-6,r-2,-3,0,.83]
  ];
  const upper=[
    [-348,r-3,r+2,-2],[-326,r-7,r-3,-4,0,.71],[-312,r-6,r,-4],[-289,r-4,r,-6,0,.83],
    [-267,r,r+5,-7],[-252,r-4,r+1,-8,0,.72],[-230,r+2,r+6,-6],[-185,r,r+7,-3],
    [-127,r+2,r+9],[-86,r+1,r+10,-1],[-59,r+3,r+12,-1],[-23,r+4,r+15,-3],
    [1,r+1,r+8,-3,-6*s],[17,r-6,r+3,-3,-10*s],[27,r-16,r-8,-3,-18*s],
    [32,r-28,r-24,-4,-25*s],[34,8,13,-5,-32*s]
  ];
  const f=rolled?[[hem,r-6,r,-3,0,.6]]:lower;
  // A cut-in sleeve head sits beneath the clavicle instead of meeting it
  // with a second rounded cap. Preserve room at the elbow for bent arms.
  for(const p of upper)if(p[0]>-87){
    const t=sat((p[0]+87)/112);
    p[0]-=(loose?12:17)*t*t;
    p[1]-=3*t;
    p[2]-=(loose?6:10)*t;
    p[4]=(p[4]||0)-10*t*s;
  }
  let rows=fine?f.concat(upper):near?(rolled?f:subset(lower,[0,2,4,6])).concat(subset(upper,[0,2,5,7,10,12,14,16])):
    (rolled?f:subset(lower,[0,4])).concat(subset(upper,[2,7,11,14,16]));
  g.shape(clothColor,material,rows,fine?16:near?10:6,.94,{
    cap:true,pivot:310,
    warp:fine?creases(style*2.76+s,loose?5.1:blazer?2.4:4.2,y=>y<-229?1:y<-107?.61:.28,rows.length):null
  });
  if(near){
    if(sport||varsity||hood){
      const band=varsity?shell:sport?contrast:shirt;
      if(s===1)g.part=-SLEEVE;
      g.band(band,suede,-121,r+4,r+12,sport?42:17,-1);
      if(!sport)g.band(band,cloth,-144,r+5,r+12,9,-1);
      if(fine){
        g.cord(sport?accent:band,leather,[[(r+3)*s,-111,21],[(r+1)*s,-181,19],[(r+2)*s,-233,15]],2.6);
        if(s===1){
          g.box(contrast,cloth,(r+4)*s,-60,-4,6,44,44,[0,0,0],.69,12);
          g.stamp(8+style%4,(r+8)*s,-60,-4,36,37,s*PI/2);
        }
      }
      g.part=0;
    }
    g.part=-(MANTLE|STAGE);
    if(trench&&fine){
      g.box(contrast,cloth,-s*11,26,-4,81,11,35,[0,0,-s*.24],.72,12);
      g.rod(copper,metal,[-s*38,28,-6],[-s*38,43,-6],7.8,7.8,8,true);
    }
    if(fine){
      g.cord(clothColor,material,[[s*(r-3),-42,-17],[s*(r+1),-114,-12],[s*r,-185,-8],[s*(r-1),-237,-12]],1.65,4);
      if(rolled)g.band(contrast,denim,-266,r+6,r+10,34,-6);
    }
    g.part=0;
  }
  sleeveExtras(g,s,b,r);
  g.bone=b+4;
  const arm=[
    [-273,w?19:22,w?28:31],[-255,w?22:24,w?29:32],[-218,w?24:27,w?32:35],
    [-171,w?28:32,w?34:36],[-118,a-9,a-12,-3],[-75,a-6,a-9,-2],[-42,a-8,a-10,-2]
  ];
  if(biker&&near){
    const rows=[[-293,17,24,3],[-285,18.7,28,2],[-276,20.1,28.4,1],[-261,21,28,0],
        [-245,22,29],[-236,23,30],[-216,25,31],[-186,27,32],arm[3]];
    g.shape(body,skin,fine?rows:subset(rows,[0,1,3,5,6,8]),fine?14:9,.96,{pivot:262,cap:true})
  }else if(style!==6||!near)g.shape(body,skin,rolled?(fine?arm:near?subset(arm,[0,2,5,6]):subset(arm,[0,5])):subset(arm,[0,2,3]),fine?12:near?9:6,.96);
  if(near){
    const y=hem+310;
    if(loose||sport){
      g.band(shell,rib,y+14,rr+2,rr+6,33,-1);
      if(varsity||sport){
        g.band(contrast,cloth,y+11,rr+3,rr+7,6,-1);
        g.band(contrast,cloth,y+22,rr+3,rr+7,4,-1);
      }
    } else if(rolled){
      g.shape(contrast,denim,[[-75,rr-3,rr+1,-4],[-73,rr+3,rr+8,-4],[-31,rr+3,rr+8,-4],[-28,rr,rr+5,-4]],fine?16:10,.91,{cap:true});
      g.band(shell,denim,-39,rr+4,rr+9,20,-4);
    } else if(trench){
      g.band(contrast,cloth,y+22,rr+7,rr+11,26,-1);
      g.box(copper,metal,(rr+7)*s,y+22,3,6,21,28);
    } else {
      g.band(blazer?shirt:shell,material,y+2,rr,rr+4,16);
      if(fine&&blazer)for(let i=0;i<3;i++){
        g.rod(steel,metal,[s*rr,y+16+i*12,-9],[s*(rr+5),y+16+i*12,-9],4.6,4.6,8,true);
      }
      if(fine&&biker){
        g.cord(silver,metal,[[s*rr,y+6,7],[s*(rr+3),y+66,10]],1.7);
        g.box(silver,metal,s*(rr+3),y+52,9,4,17,7);
      }
    }
    watch(g,s);
  }
  hands(g,s,b);
}

function neckline(g,project,back){
  const {style,w,fine,near}=g;
  g.bone=1;
  const neck=w?40:46;
  g.shape(body,skin,[[450,neck+19,neck+18,-2,0,.49],[475,neck+12,neck+13,0,0,.51],
    [495,neck+5,neck+5,2,0,.54],[508,neck-2,neck-1,3,0,.57],[522,neck-6,neck-6,3,0,.57]],fine?20:near?12:8,.98);
  const t=style===0||style===2||style===6;
  if(t){
    g.shape(shirt,rib,[[452,83,79,-3],[468,75,74,-3],[481,69,65,-2],[493,66,63,-2],
       [508,62,60,0],[515,60,58,1],[516,52,51,1,0,.71]],fine?20:near?12:8,.92);
    if(!near)return;
    if(fine){
      g.band(shirt,rib,506,64,62,6,0,0,.9);
      if(style!==2){
        g.part=-(MANTLE|VEST|APRON|SCARF|FASTEN);
        const chain=[[-64,479,22],[-52,457,64],project(-32,416,14),project(0,383,13),project(32,416,14),[52,457,64],[64,479,22]];
        const tone=style===0?silver:copper;
        g.cord(tone,metal,chain,1.55,5);
        const [x,y,z]=project(0,378,14);
        g.box(tone,metal,x,y,z,style===0?7:15,18,4,[0,0,style===6?.78:0]);
        g.box(style===0?accent:0x257075,leather,x,y,z+3,6,9,3);
        g.part=0;
      }
    }
  }else if(style===1){
    // Gathered outer hood, dark lining and drawcords.
    g.shape(shell,cloth,[[232,38,29,-111,0,.68],[257,91,43,-122],[308,112,54,-120],
      [354,120,55,-117],[419,113,56,-107],[465,112,63,-87],[500,106,75,-64],[512,78,55,-53]],
      fine?18:near?10:6,.83,{cap:true});
    g.part=-(VEST|SCARF);
    g.shape(shell,cloth,[[437,112,121,-2],[460,127,125,-3],[485,129,121,-4],[513,116,113,-10],[529,91,98,-13]],
      fine?20:near?10:8,.93,{warp:(p,a)=>{p.y-=max(0,cos(a))*64;return 1;}});
    g.shape(contrast,cloth,[[472,68,64,0],[500,73,79,-8],[528,91,97,-13]],fine?20:near?10:8,.93,
      {warp:(p,a)=>{p.y-=max(0,cos(a))*63;return .74;}});
    if(near)for(const s of sides){
      const x=s*43;
      const points=[[x,419,117],project(x-6*s,376,12),project(x,329,9),project(x+7*s,297+s*16,8)];
      g.cord(shirt,cloth,points,3.6,6);
      g.rod(silver,metal,[x,419,107],[x,419,120],7.2,7.2,8,true);
      const a=points[3];
      g.rod(accent,metal,a,[a[0],a[1]-17,a[2]],4,4,6,true);
    }
    g.part=0;
    if(fine)g.cord(contrast,cloth,[[0,248,-147],[3,307,-176],[4,358,-173],[0,455,-160],[0,495,-139]],1.5);
  }else{
    const jacket=style===3||style===5;
    g.shape(jacket?shirt:shell,style===3?cloth:rib,[[457,86,79,-3],[473,79,72,-3],
      [498,68,66,-1],[jacket?515:505,63,62,-1],[jacket?517:506,53,53,-1,0,.78]],fine?20:near?12:8,.92);
    if(style===7&&near)g.band(contrast,rib,497,72,68,5,-2);
    if(jacket&&near){
      g.part=-(VEST|SCARF|FASTEN);
      const color=style===3?shirt:shell;
      for(const s of sides){
        const c=style===3?20:34;
        const flap=[[422,s*42,s*44,20],[439,s*(c+4),s*59,21],[452,s*c,s*70,20],[468,s*(c-7),s*67,20],[479,s*(c-8),s*58,18],[496,s*(c-3),s*51,18]];
        g.panel(color,cloth,flap,project,4,.83);
        if(fine)g.cord(color,cloth,flap.map(([y,l,,d])=>project(l,y,d+2)),1.6);
      }
      g.part=0;
    }
  }
}

function trunk(g){
  const {style,w,fine,near}=g;
  const biker=style===0,hood=style===1,trench=style===2,formal=style===3,track=style===4,
    worker=style===5,wrap=style===6,varsity=style===7,loose=hood||varsity;
  const cut=biker?74:track?32:trench||wrap?-76:formal||worker?-62:hood?-46:-21;
  const r=w?142:172,a=w?130:152;
  const ease=loose?25:trench||wrap?12:worker?11:formal?4:biker?7:0;
  const belt=a+ease,hip=cut>0?w?165:176:w?189:193;
  const t=loose?17:worker?7:trench||wrap?6:0;
  const m=biker||worker?denim:track?suede:cloth;
  g.bone=1;
  // A shaped chest tapers at the waist. The central yoke is wider over the
  // shoulder blades, with different ease for a blouse, sweatshirt and coat.
  const bodyRows=[
    [cut,hip+ease-5,115+t,-4,0,.63],
    [cut+9,hip+ease,117+t,-5],
    [cut+29,hip+ease-2,115+t,-5],
    [cut+42,hip+ease+(loose?6:-6),117+t,-6,0,.8],
    [cut+68,hip+ease+(loose?5:-12),114+t,-6],
    [89,belt+15,104+t,-2,0,.92],
    [116,belt+10,103+t,0],[151,belt+4,101+t,0,0,.9],
    [177,belt,102+t],[207,belt+3,104+t,1],
    [236,r+ease-5,106+t,1,0,.94],
    [270,r+ease,108+t,1],[302,r+ease+4,w?114+t:112+t,w?6:2],
    [330,r+ease+8,w?118+t:113+t,w?9:4],[354,r+ease+10,w?117+t:116+t,w?8:3],
    [382,r+ease+13,112+t,2],[410,r+ease+16,104+t,-3],
    [439,r+ease+20,94+t,-7],[457,r+ease+20,84+t,-8],
    [472,r+ease+9,76+t,-8],[483,r+ease-15,70+t,-7],
    [493,r-56,60,-7],[497,56,49,-6,0,.67]
  ];
  if(biker){
    bodyRows.splice(0,6,[cut,149,111,-1,0,.71],[97,148,109,-1],[122,146,107,-1]);
    bodyRows.splice(3,1);
    g.shape(shirt,rib,[[17,128,85,-2,0,.75],[49,126,87],[72,130,91],[102,127,93],[133,128,94]],
      fine?20:near?12:8,.87);
  }
  if(track){
    bodyRows.splice(3,2,[74,148,111,-2]);
  }
  if(formal||worker||trench||wrap)for(const row of bodyRows){
    if(row[0]<32){row[1]+=5;row[2]+=17;row[3]-=6;}
  }
  const rows=fine?bodyRows:(near?[cut,cut+27,95,177,236,302,354,410,457,483,497]:[cut,160,335,442,492])
    .filter((y,i)=>y>=cut&&(!i||y>cut)).sort((a,b)=>a-b).map(y=>sample(bodyRows,y));
  const k=.83;
  const ripple=creases(.81*style,loose?5.3:trench||formal?2:3.45,y=>y<233?1:y<353?.53:.39,rows.length);
  g.shape(shell,m,rows,fine?28:near?16:10,k,{
    cap:true,
    warp:(p,a,i,row)=>{
      const front=max(0,cos(a));
      const wgt=fine?ripple(p,a,i,row):1;
      // The shoulder line slopes down towards the sleeve head.
      p.y-=19*sat((p.y-399)/58)*sat((abs(p.x)-65)/121);
      p.x*=1+.049*sat((p.y-391)/63)*sat((abs(p.x)-96)/64);
      if(w&&p.y>253&&p.y<404){
        const curve=sin((p.y-253)/151*PI);
        p.z+=front*curve*(5.4*cos((abs(p.x)-61)*.046)-2.2);
      }
      return wgt*(1-.26*pow(abs(sin(a)),7)*sat((p.y-106)/171));
    }
  });
  const surface=(x,y,z=0,rear=false)=>{
    const [,rx,rz,dz]=sample(bodyRows,y);
    const deep=rz*pow(max(.001,1-pow(min(1,abs(x)/rx),2/k)),k*.5);
    return [x,y,dz+(rear?-1:1)*(deep+z)];
  };
  const front=(x,y,z)=>surface(x,y,z),back=(x,y,z)=>surface(x,y,z,true);
  g.front=front;g.back=back;g.profile=y=>sample(bodyRows,y);
  const coat=trench||wrap;
  if(coat){
    g.part=-APRON;
    // A split back and open front leave room for a long stride.
    const drop=trench?-314:-225;
    const skirt=[[drop,219,179,-9,.39],[drop+7,220,179,-9,.39],[drop+69,219,176,-7,.33],
      [-119,216,168,-6,.24],[-48,209,153,-7,.16],[24,193,129,-7,.09],[80,178,114,-5,.02]];
    const train=fine?skirt:near?subset(skirt,[0,2,3,4,6]):subset(skirt,[0,3,6]);
    for(const s of sides){
      const n=fine?16:near?8:5;
      g.grid(n+1,train.length,false,(j,i)=>{
        const [y,rx,rz,z,gap]=train[i];
        const a=s*(mix(gap,PI-.13*gap,j/n));
        const r=1+cos(a*8+.34)*.016;
        const lift=j===0?max(0,20-10*i):0;
        g.point(rx*round(sin(a),k)*r,y+lift,z+rz*round(cos(a),k)*r,shell,cloth,j===0?.8:1,0,0,s<0?-4:-10);
      });
    }
  }
  g.part=0;
  neckline(g,front,back);
  g.part=-(MANTLE|VEST|STAGE|FASTEN);
  if(!near){
    if(biker||trench||formal||worker||wrap){
      const y=worker?cut:formal||wrap||trench?178:106;
      g.panel(shirt,cloth,[[y,-15,15,8],[302,-42,42,16],[365,-51,51,16],[445,-52,52,13],[488,-38,38,10]],front,2);
      if(formal)g.panel(accent,suede,[[224,-14,14,20],[352,-18,18,23],[461,-16,16,17]],front,1);
    }
    if(trench||wrap)g.band(wrap?coal:contrast,cloth,150,belt+19,123,47,0,0,.84);
    if(track||varsity||hood)for(const s of sides){
      g.quad(contrast,cloth,[front(87*s,261,14),front(116*s,261,14),front(114*s,340,16),front(86*s,340,16)],.85);
    }
    return;
  }
  const yoke=(style===0||style===2||style===3||style===5||style===6);
  if(yoke){
    const border=worker?46:biker?27:formal?9:trench?5:13;
    const bottom=worker?cut+3:biker?cut+2:wrap?210:formal?149:188;
    const panelRows=[
      [bottom,border],[211,worker?53:32],[265,worker?59:47],[307,worker?68:53],
      [333,worker?70:58],[360,worker?73:63],[394,worker?72:68],[427,worker?76:69],[451,worker?68:58],[471,50],[483,43],[495,38]
    ];
    if(worker)panelRows.splice(1,0,[4,47],[97,54],[157,52]);
    if(biker)panelRows.splice(1,0,[151,24]);
    g.panel(shirt,worker||biker?rib:cloth,panelRows.map(([y,x])=>[y,-x,x,7]),front,fine?9:5);
    for(const s of sides){
      const flap=worker?[[cut+2,42,67],[25,47,69],[96,48,73],[174,47,71],[220,49,75],
        [266,56,80],[307,62,87],[330,63,89],[361,64,91],[395,64,91],[424,67,92],[454,55,87]]:
        [[bottom-3,border-6,border+9],[217,14,57],[262,26,75],[306,36,91],[334,43,99],
          [358,48,110],[382,51,117],[398,56,96],[408,53,109],[433,46,101],[451,39,83],[468,38,72],[480,44,59]];
      if(biker)flap.splice(1,0,[151,23,43]);
      const lapel=flap.map(([y,x1,x2])=>[y,x1*s,x2*s,worker?10:14]);
      g.panel(biker||wrap?contrast:shell,m,lapel,front,fine?6:3,worker?.87:1.09);
      if(fine){
        const trace=lapel.map(([y,l,,d])=>front(l,y,d+1));
        g.cord(biker?0xb89a74:worker?contrast:shell,biker?metal:cloth,trace,biker?1.55:1.6,4);
        if(!worker){
          const border=lapel.map(([y,,r,d])=>front(r,y,d+1));
          g.cord(shell,m,border,1.8,4);
        }
        if(biker||trench){
          const [x,y,z]=front(s*91,380,18);
          g.rod(copper,metal,[x,y,z-6],[x,y,z+3],5.3,5.3,8,true);
        }
      }
    }
    if(formal){
      const tie=[[192,-2,2,10],[216,-21,21,11],[278,-19,19,13],[343,-16,16,14],[374,-12,12,14],
        [417,-9,9,13],[435,-11,11,13],[451,-13,13,16],[465,-16,16,18],[473,-18,18,20],[480,-14,14,20]];
      g.panel(accent,suede,tie,front,fine?3:1);
      if(fine){
        const [x,y,z]=front(1,302,15);
        g.box(silver,metal,x,y,z,38,5,6);
      }
    }
    if(trench||formal||worker)for(const s of sides){
      if(s<0&&!trench)continue;
      const x=trench?52:worker?60:0,r=trench?8.5:worker?5.4:8;
      for(const y of worker?[9,77,144,214,287,356]:trench?[-37,33,124,208,276]:[94,164]){
        const [px,py,pz]=front(x*s,y,worker?13:trench&&y>200?18:7);
        g.rod(steel,metal,[px,py,pz-7],[px,py,pz+1],r,r,fine?10:6,true);
        if(fine)g.rod(trench||formal?strap:pearl,leather,[px,py,pz+1],[px,py,pz+3],r*.71,r*.71,8,true);
      }
    }
  }

  g.part=-(MANTLE|VEST|STAGE);
  if(hood||varsity||track||biker){
    const [,rx,rz,dz]=sample(bodyRows,cut+14);
    g.band(biker?contrast:shell,rib,cut+15,rx+5,rz+6,33,dz,0,.82,24);
    if(near&&(varsity||track||biker))for(const yy of [cut+10,cut+22]){
      g.band(contrast,cloth,yy,rx+7,rz+8,4.2,dz,0,.82,24);
    }
  }
  if(varsity||track){
    const fasten=[[cut+3,9],[62,12],[122,12],[180,11],[250,11],[304,12],[334,12],[375,12],[427,12],[466,10]];
    g.panel(varsity?shell:contrast,cloth,fasten.map(([y,r])=>[y,-r,r,8]),front,2,.84);
    if(varsity)for(let y=38;y<449;y+=69){
      const [x,,z]=front(0,y,10);
      g.rod(silver,metal,[x,y,z-5],[x,y,z+3],6,6,8,true);
    }else if(fine){
      g.cord(silver,metal,fasten.map(([y])=>front(0,y,9.7)),1.8);
      const [x,y,z]=front(0,418,15);
      g.box(silver,metal,x,y,z,9,24,5);
    }
  }
  if(hood){
    const pocket=[[34,-129,129,12,.75],[51,-135,135,12],[74,-137,137,14],[139,-90,90,15],[163,-87,87,11],[173,-82,82,7]];
    g.panel(shell,cloth,pocket,front,fine?12:7);
    for(const s of sides)g.cord(contrast,cloth,[front(135*s,74,14),front(91*s,139,15),front(88*s,160,11)],3.1);
    if(fine){
      const z=front(0,233,12)[2];
      g.stamp(1,0,241,z,159,91,0,-.063);
    }
  }
  if(near&&track){
    for(const s of sides){
      g.panel(contrast,suede,[[192,82*s,115*s,8],[245,97*s,130*s,8],[300,118*s,139*s,8],
        [344,127*s,146*s,8],[393,130*s,151*s,7],[414,124*s,150*s,6],[449,93*s,129*s,6],[466,82*s,120*s,5]],
        front,fine?5:3);
      g.panel(contrast,suede,[[233,100*s,121*s,5],[318,62*s,106*s,6],[386,23*s,81*s,6],[449,6*s,53*s,6]],back,4);
      if(fine)g.cord(accent,leather,[[91,209],[104,249],[119,296],[128,345],[129,391],[107,445]].map(([x,y])=>front(x*s,y,9)),2.5);
    }
  }
  if(trench||wrap){
    g.part=-(POUCH|APRON);
    const h=trench?44:58,y=trench?145:158,rx=belt+14,rz=111+t;
    const strapTone=wrap?coal:contrast;
    g.band(strapTone,wrap?leather:cloth,y,rx,rz,h,0,0,.84,24);
    g.box(copper,metal,0,y,rz+2,65,h-5,8);
    g.box(strapTone,cloth,0,y,rz+7,49,h-14,4);
    if(fine){
      g.box(copper,metal,11,y,rz+9,30,5,4);
      for(const s of sides){
        g.box(shell,cloth,s*95,y,rz-17,17,h+18,8,[0,s*.35,.02]);
        g.box(shell,cloth,s*86,y,15-rz,17,h+18,8,[0,-s*.36,.02]);
      }
      if(wrap)g.panel(strapTone,leather,[[-87,-62,-27,25],[-41,-64,-29,24],[38,-71,-32,22],[104,-68,-29,19],[167,-70,-31,18]],front);
      if(trench){
        const cape=[[274,-119,119,14,.66],[285,-140,140,14],[316,-144,144,12],[386,-149,149,9],[436,-135,135,6],[467,-108,108,5]];
        g.panel(shell,cloth,cape,back,12);
        g.cord(contrast,cloth,[-119,-80,-40,0,40,80,119].map(x=>back(x,281,16)),2);
      }
    }
  }
  g.part=-(VEST|STAGE);
  if(formal||worker||varsity||biker||track||trench||wrap){
    for(const s of sides){
      if(worker){
        const pocket=[[234,s*112,s*125,9],[250,s*86,s*159,9],[300,s*88,s*161,8],[339,s*90,s*160,8]];
        g.panel(shell,denim,pocket,front,5,.9);
        g.panel(contrast,denim,[[310,s*113,s*127,13],[324,s*87,s*161,12],[346,s*89,s*161,11]],front,4);
      }else{
        const x=biker?95:formal?108:120,y=biker?206:formal?55:98;
        const pitch=formal?-.1:track?.78:biker?-.63:.84;
        const lane=(v,h)=>front(s*(x+v*cos(pitch)-h*sin(pitch)),y+v*sin(pitch)+h*cos(pitch),10);
        const len=formal?45:41;
        g.quad(formal?shell:contrast,m,[lane(-len,-9),lane(0,-9),lane(0,9),lane(-len,9)],.92);
        g.quad(formal?shell:contrast,m,[lane(0,-9),lane(len,-9),lane(len,9),lane(0,9)],.92);
        if(fine){
          g.cord(biker?silver:coal,biker?metal:cloth,[lane(-len,0),lane(0,0),lane(len,0)],2.3);
          if(biker||track){
            const [x,y,z]=lane(len-7,0);
            g.box(steel,metal,x,y,z,6,16,6,[0,0,s*.14]);
          }
        }
      }
    }
  }
  if(fine){
    if(formal){
      g.part=-(VEST|STAGE|FASTEN);
      g.panel(shirt,cloth,[[321,99,148,8],[330,102,144,8],[344,115,127,8]],front);
      g.panel(shell,cloth,[[312,90,153,12],[324,90,153,12]],front,5,1.12);
    }
    g.part=-(MANTLE|VEST|STAGE);
    if(varsity||track){
      const x=varsity?87:68,y=varsity?321:368,n=varsity?78:41;
      const z=front(x,y,13)[2];
      g.stamp(style,x,y,z,n,n,.33,track?.29:-.02);
    }
    if(hood||varsity||biker||track){
      const y=hood?382:varsity?344:biker?322:311;
      const h=hood?60:varsity?103:biker?69:53;
      g.stamp(8+style%4,0,y,back(0,y,12)[2],h*1.25,h,PI,.015);
    }
    for(const s of sides){
      const seamLine=[160,202,244,284,318,350,389,414,445].map(y=>{
        const [,rx]=sample(bodyRows,y);
        return back(rx*.74*s,y,4);
      });
      g.cord(shell,m,seamLine,1.6);
    }
  }
}

function belongings(g){
  const {style,fine,near}=g;
  g.bone=3;
  if(!near){
    if(style===5||style===1||style===7)g.box(style===5?strap:contrast,cloth,0,236,-163,252,330,113);
    if(style===0||style===2||style===4||style===6){
      const sporty=style===4,s=style===0||style===6?1:-1;
      const tone=style===2?strap:style===0?wine:style===6?coal:navy;
      const path=sporty?[[95,453,86],[41,323,157],[-62,124,133]]:[[-92,453,99],[-46,326,161],[125,62,130]];
      for(let i=1;i<path.length;i++){
        const [a,b]=[path[i-1],path[i]];
        const f=(k,t)=>[(k[0]+14*t)*s,k[1],k[2]];
        g.quad(tone,cloth,[f(a,-1),f(a,1),f(b,1),f(b,-1)]);
      }
      g.box(tone,cloth,sporty?-65*s:122*s,sporty?122:64,132,168,sporty?98:139,70,[0,.36*s,0]);
    }
    return;
  }
  if(style===5||style===1||style===7){
    const backpack=style===5,material=backpack?denim:suede;
    const bag=backpack?strap:contrast;
    const z=backpack?-157:-167,y=backpack?244:232;
    g.box(bag,material,0,y,z,backpack?276:245,backpack?345:308,116,[-.022,0,.012],.58,16);
    if(fine){
      g.box(bag,material,0,y-77,z-48,212,136,77,[-.092,0,.012],.53,14);
      g.box(backpack?caramel:navy,leather,0,y+76,z-65,230,112,28,[-.061,0,0],.57,14);
      g.box(carbon,leather,0,y-25,z-83,178,6,8);
      g.box(silver,metal,-70,y-35,z-89,8,22,6);
      g.stamp(8+style%4,0,y+81,z-81,69,55,PI);
      g.cord(bag,material,[[-46,y+134,z],[-36,y+178,z+2],[0,y+193,z],[36,y+178,z+2],[46,y+134,z]],8,5);
    }
    for(const s of sides){
      const d=backpack?0:14;
      const path=[[110,263,z+3],[117,391,-133],[119,455,-102],[113,483,-64],[111,493,-15],
        [109,490,27],[109,481,62+d],[109,463,84+d],[110,437,101+d],[116,393,114+d],[119,351,123+d],
        [121,318,121+d],[128,242,109+d],[151,166,86+d],[181,149,0],[155,122,-99],[107,105,z-10]];
      for(let i=1;i<path.length;i++){
        const [a,b]=[path[i-1],path[i]];
        const p=(k,t)=>[(k[0]+16*t)*s,k[1],k[2]];
        g.quad(bag,material,[p(a,-1),p(a,1),p(b,1),p(b,-1)]);
      }
      if(fine){
        g.box(steel,metal,s*121,327,122+d,35,22,8,[0,s*.08,-s*.08]);
        g.box(bag,material,s*121,327,127+d,22,12,6);
        g.box(carbon,leather,s*81,y+31,z-73,21,110,14);
        g.box(steel,metal,s*81,y+11,z-82,25,19,7);
      }
    }
  }else if(style===0||style===2||style===4||style===6){
    const sporty=style===4;
    const tone=style===2?strap:style===0?wine:style===6?coal:navy;
    const boss=sporty?steel:copper;
    const s=style===0||style===6?1:-1;
    const y=sporty?122:style===2?43:75;
    const path=sporty?[[94,452,89],[85,393,121],[62,343,141],[17,292,133],[-29,220,125],[-67,162,117],
      [-131,135,85],[-160,126,11],[-132,134,-88],[-40,218,-119],[34,328,-123],[79,434,-112],[91,482,-51],[94,488,29],[94,452,89]]:
      [[-94,456,99],[-83,412,129],[-67,370,146],[-47,326,154],[-20,286,144],[28,213,137],[65,158,129],
        [102,105,118],[138,y,107],[180,y,27],[174,y,-24],[126,y+16,-123],[32,205,-123],[-29,292,-141],[-79,392,-131],
        [-93,445,-105],[-101,478,-67],[-101,491,-24],[-101,491,20],[-100,478,68],[-94,456,99]];
    const width=sporty?18:11;
    for(let i=1;i<path.length;i++){
      const [a,b]=[path[i-1],path[i]];
      const f=(k,t)=>[(k[0]+width*t)*s,k[1],k[2]];
      g.quad(tone,leather,[f(a,-1),f(a,1),f(b,1),f(b,-1)],.92);
      if(fine)g.rod(tone,leather,f(a,1),f(b,1),2.2);
    }
    const x=sporty?-64*s:125*s,z=sporty?138:121;
    const h=sporty?93:style===2?154:128,d=sporty?57:68;
    const turn=s*(sporty?-.38:.47);
    g.box(tone,sporty?suede:leather,x,y,z,sporty?182:169,h,d,[0,turn,sporty?-.21:.035],.52,14);
    if(fine){
      g.box(tone,leather,x+sin(turn)*35,y+h*.17,z+cos(turn)*35,162,h*.61,15,[0,turn,sporty?-.21:.035],.51,12);
      g.box(boss,metal,x+sin(turn)*45,y-8,z+cos(turn)*45,sporty?42:19,16,6,[0,turn,.02]);
      if(!sporty)g.box(boss,metal,-s*77,392,138,26,17,7,[0,-s*.16,s*.35]);
    }
  }
}

// The field recorder rides in an oilcloth sound bag.
// Only the right hand handles the sound archive. Away from 60F the glove
// hangs from the recorder. The pilot and tea poses keep their own bare grip.
function archiveGlove(g){
  const previous=g.part;
  if(!g.near)return;
  const flap=0x20414b,canvas=0x315457,tip=0xb46538,piping=0xd3975e,edge=0x111f2b;
  g.part=32766;
  g.bone=8;
  g.shape(flap,rib,[[-275,19,27,1,0,.81],[-263,21.5,28.4],[-256,23.65,31.2],
     [-252,24.4,32.4],[-239,25.3,33.7],[-224,27.,36.4],[-202,30.,38.5],[-191,29.,38.4]],g.fine?17:11,.863,{cap:true});
  g.band(edge,leather,-222,28.3,37.54,6.3);
  g.band(0x632b26,leather,-199,40.9,44.9,16.4);
  g.band(0xbd6938,leather,-208,40.74,45.2,3.15);
  for(const a of [-.175,.215]){
    const from=r=>[-r*cos(a),-199.,1.104*r*sin(a)];
    g.rod(0x3a3e49,metal,from(38.9),from(44.4),5.83,5.7,10,true);
    g.rod(copper,metal,from(44.4),from(45.93),3.46,3.33,10,true)
  }
  g.bone=9;
  if(g.fine){
     for(let i=0;i<3;i++){
        const z=-15+i*17;
        g.cord(canvas,rib,[[-14.6,-18,z*.74],[-19.83,-37,z],[-20.9,-52,z],[-18.86,-64,z],[-16.661,-72,z*.931]],1.41,6)
     }
     // Lapped seams on the outer gusset, well clear of the watch.
     for(const z of [-24,29]){
       const p=t=>[-11.4-6.1*sin(PI*t),-21-56*t,z];
       for(let j=0;j<9;j++)g.rod(piping,suede,p(j/9),p((j+.621)/9),.591,.591,4)
     }
  }
  // A folded glove with the fingers down and the stowed thumb forward.
  g.part=-32766;
  g.bone=3;
  const stowed=g.p.length;
  const v=(x,y,z)=>[-105+x-.09*(y-255),y,-240+z];
  const palm=[[166,28,9,-244,-96.8],[174,34,14,-244,-97.2],[193,36,15,-244,-99.3],
       [218,31,15,-241,-101.6],[247,28,14,-240,-104],[263,27,12,-238,-105]];
  g.shape(flap,leather,g.fine?palm:subset(palm,[0,2,4,5]),g.fine?12:8,.66,{cap:true});
  g.band(edge,leather,253,29,15.9,15,-239,-105,.66,13);
  g.band(piping,leather,247,29.6,16.31,1.94,-239,-105,.692,13);
  g.rod(0x432c22,leather,v(0,252,-14),v(3,306,11),5,5,7);
  g.rod(copper,metal,v(3,246,-18),v(3,261,-22),5.4,5.1,7,true);
  for(let i=0;i<4;i++){
     const h=102+(i-1)**2*4.73,a=(i-1.5)*15.74;
     g.rod(flap,leather,v(a,185,-3),v(a*.976,h+13,0),8.56,6.98,8,true);
     g.rod(tip,suede,v(a*.976,h+14,0),v(a*.907,h,5),7.08,5.3,8,true);
     if(g.fine)g.rod(edge,leather,v(a,149,-2),v(a,154,-2),8.75,8.25,8)
  }
  g.rod(flap,leather,v(-26,224,0),v(-42,191,-9),14,9,9,true);
  g.rod(tip,suede,v(-42,191,-9),v(-34,173,-15),9,5.4,9,true);
  if(g.fine)for(let j=-1;j<=1;j++)g.cord(canvas,rib,[v(11*j,183,-18.1),v(10*j,211,-16.65),v(10*j,232,-13.56)],1.73);
  // The clip sits under the rolled top, the folded fingers lie across
  // the rear corner. On the archive floor it comes off this clip.
  for(let i=stowed;i<g.p.length;i+=3){
    const u=g.p[i]+105,h=g.p[i+1]-253,d=g.p[i+2]+241;
    g.p[i]=-108+.76*u-.058*h;
    g.p[i+1]=177+.764*h+.124*u;
    g.p[i+2]=-217+.82*d-.131*u;
  }
  g.part=previous
}
function recorder(g){
  g.part=RECORDER;
  const binding=0x55382e,tan=0x9e5437,brass=0xc59456,thread=0xd7b071,duck=0xb36c3c;
  // A continuous sash running around the left flank, across the shirt
  // and over the right collarbone. Both ends fasten to the rear gussets.
  g.bone=1;
  const belt=[
    [-127,157,-157,-2,1,16],[-148,159,-95,1,-1,16],[-155,163,-52,1,-2,16],
    [-158,169,-7,0,-4,16],[-153,178,48,-1,-5,16],[-133,189,84,-6,-5,14]
  ];
  for(const [y,x,h] of [[205,-108,18],[225,-86,19],[248,-59,20],[272,-34,21],[301,-7,23],
    [324,14,24],[345,36,28],[366,56,29],[391,77,27],[414,93,24],[440,103,18],[458,108,14]]){
    const d=14,o=y<=391?11:y<=414?8:4;
    const a=g.front(x-d,y+o,h),b=g.front(x+d,y-o,h);
    belt.push([x,y,(b[2]+a[2])*.5,-d,(a[2]-b[2])*.5,o]);
  }
  belt.push([111,477,63,-16,3,4],[112,487,39,-16,2,4],[113,491,8,-16,0,4],
    [113,489,-32,-16,-1,4],[111,482,-58,-16,-3,4],[105,463,-80,-16,-5,4]);
  for(const [y,x] of [[441,99],[414,91],[376,79],[334,64],[292,47],[260,34],[225,18]]){
    const a=g.back(x-15,y+6,9),b=g.back(x+15,y-6,9);
    belt.push([x,y,(a[2]+b[2])*.5,-15,(a[2]-b[2])*.5,6]);
  }
  belt.push([9,214,-137,-15,0,5],[5,192,-158,-15,0,5]);
  const edge=(i,s)=>{
    const [x,y,z,u,d,w]=belt[i];return [x+u*s,y+w*s,z+d*s];
  };
  for(let j=1;j<belt.length;j++){
    g.quad(binding,suede,[edge(j-1,-1),edge(j-1,1),edge(j,1),edge(j,-1)]);
    if(g.fine)for(const side of [-.89,.89])g.rod(tan,suede,edge(j-1,side),edge(j,side),1.41,1.41,4);
  }
  if(g.near){
    for(const i of [13,14])g.rod(brass,metal,edge(i,-1.22),edge(i,1.22),2.89,2.89,6);
    for(const s of [-1.18,1.18])g.rod(brass,metal,edge(13,s),edge(14,s),2.86,2.86,6);
  }
  g.bone=3;
  // Slightly slung to one side. The irregular, rolled flap and pleats
  // are modelled at the edges that catch light from the street.
  const bag=[[46,92,27,-149,-40,.49],[53,111,37,-152,-39,.76],[71,123,41,-153,-38],
      [105,122,42,-155,-36],[122,120,40,-155,-36,.83],[160,122,42,-154,-35],
      [181,116,41,-152,-34],[203,112,35,-150,-33,.81],[218,102,21,-151,-31,.7]];
  const hang=v=>{v.y+=.105*(v.x+36);};
  g.shape(duck,denim,g.fine?bag:subset(bag,[0,2,5,7,8]),g.fine?20:12,.54,{cap:true,warp:hang});
  g.shape(binding,suede,[[45,98,28,-149,-40,.58],[50,113,37,-152,-39,.74],[62,121,41,-154,-38]],g.fine?20:12,.54,{warp:hang});
  const flap=(x,y,d=0)=>[x-34,y+.105*x,-205+.00091*x*x+.022*(y-149)+d];
  const crown=[[124,-70,78,-4,.72],[131,-94,99,-4],[143,-106,107,-2],[163,-111,110,0],
    [185,-113,111,-2],[201,-112,110,5],[214,-109,108,15],[224,-105,104,33],[227,-99,101,57],[214,-94,99,81]];
  g.panel(tan,suede,g.fine?crown:subset(crown,[0,2,4,6,7,9]),flap,g.fine?14:7);
  if(!g.near)return;
  for(const s of [-1,1]){
    g.cord(binding,suede,[flap(0,124,-4),flap(70*s,124,-4),flap(94*s,130,-5),flap(106*s,143,-4),flap(111*s,166,-2),flap(112*s,185,-2),flap(111*s,201,4),flap(108*s,214,15),flap(104*s,224,33),flap(100*s,227,57)],2.8,5);
    if(g.fine)for(let i=0;i<11;i++)g.rod(thread,cloth,flap(6.3*i*s,130,-5),flap((6.3*i+3.89)*s,130,-5),.74,.74,4);
    if(g.fine)g.cord(binding,suede,[[s*103-37,61+s*11,-178],[s*110-37,82+s*11,-183],[s*110-36,113+s*11,-184],[s*108-36,161+s*11,-182]],2.3);
  }
  // Only the small VU window is exposed above its pocket.
  const pocket=0x354448;
  g.box(pocket,suede,8,138,-210,89,58,21,[.095,.084,.11],.43,14);
  g.box(0x13262e,sole,8,144,-222,69,29,4,[.095,.084,.11],.54);
  const peak=[4,8,6,10,21,12,6,15,10,8,4];
  for(let j=-5;j<=5;j++)g.box(j===-1?0xf0a14b:0x82bea9,led,8+5.27*j,144+.55*j,-225-.47*j,2.84,peak[j+5],1.7,[.095,.084,.11],.7,6);
  for(const x of [-31,40]){
    g.box(binding,suede,x,101+.105*(x+34),-207,19,51,12,[.13,.053,.104]);
    g.rod(brass,metal,[x,94+.105*(x+34),-211],[x,94+.105*(x+34),-217],5.5,5.2,9,true);
  }
  if(g.fine){
    g.cord(thread,rib,[[68,97,-197],[70,132,-193],[71,165,-193],[66,200,-191]],1.15);
    g.rod(brass,metal,[50,167,-209],[46,182,-206],5.9,5.1,8,true);
    g.rod(0x694233,cloth,[35,165,-206],[30,180,-203],6.2,6.1,8,true);
  }
}
export function outfit(style,lod){
  const g=new Pattern(style,lod);
  waistband(g);
  trunk(g);
  g.part=0;
  for(const s of sides){
    const b=s<0?4:10;
    trousers(g,s,b);
    shoes(g,s,b);
    sleeve(g,s,b);
  }
  g.part=BAG;
  belongings(g);
  layers(g);
  g.part=STAGE;
  storyOutfits(g);
  if(style===0){recorder(g);archiveGlove(g)}
  return g.finish();
}

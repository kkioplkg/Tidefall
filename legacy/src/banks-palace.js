import {random} from './sky.js';

// The river hotel is a single old building, extended toward its eastern
// ballroom over time. The five front bays follow the painter's roofline.
// A separate, pitched mansard runs behind them across the whole building.
export function riverHotel(kit,stone){
  const {frame,quad,tri,box,panel,brace,lathe,mul,glow,person}=kit;
  const rnd=random(2011453);
  const dark=0x15121b,iron=0x211d28,slate=0x241f2a,cornice=0x7f6753;
  const lamp=[1.45,.84,.387],white=[1,1,1];
  const base=-1.263,L=-30.421,R=26.87,D=-20.19;
  frame(113,-268,.116);
  const rooms=[],parts=[],panes=[];
  function sash(x,y,z,w,h,lit,arch=false,s=1,opening){
    const light=lit>.36;
    const tile=light?(arch?7:rnd()<.216?5:rnd()<.32?6:4):arch?3:lit>0?2:rnd()<.69?1:0;
    const k=light?lit:lit>0?.64:.52;
    const c=light?[k*1.137,k*.981,k*.667]:[k,k*.949,k*.887];
    if(opening){
       const room={...opening,x,y,z:z-.091,w,h,lit,arch,tile};
       rooms.push(room);panes.push(room)
    }else stone.panel(x,y,z,w,h,tile,c,mul(c,.923),s);
  }
  // Walls and cornices. The recess to the right carries the ballroom
  // balconies. Warmth and brightness are concentrated in the centre-left.
  // The old solid mass is now a shell. Keep the sides and the pitched
  // crown, but leave the dining room and the vestibule open to the street.
  for(const e of [L+.048,R-.048])box(e,base,(D-.394)*.5,.096,18.885,-D-.394,0x463837,1.03);
  box((L+R)*.5,base,D+.048,R-L,18.885,.096,0x463837,1.03);
  box((L+R)*.5,16.73,(D-.394)*.5,R-L,.892,-D-.394,0x463837);
  function front(l,r,f,lo,hi,c){parts.push({l,r,f,lo,hi,c})}
  // Split the street wall at each reveal, including the split above the
  // entrance lintel. Shutters and rooms behind this face have real depth.
  function lay(){
    for(const {l,r,f,lo,hi,c} of parts){
       const fields=panes.filter(p=>p.x+p.w*.5>l&&p.x-p.w*.5<r&&p.y<hi&&p.y+p.h>lo);
       const cuts=[...new Set([lo,hi,...fields.flatMap(p=>[Math.max(lo,p.y),Math.min(hi,p.y+p.h)])])].sort((a,b)=>a-b);
       for(let j=1;j<cuts.length;j++){
          const a=cuts[j-1],b=cuts[j],y=(a+b)*.5;
          const fill=(x,u)=>{if(u-x>.001)box((u+x)*.5,a,f-.104,u-x,b-a,.208,c,1.01)};
          let from=l;
          for(const q of fields){
             if(q.y>y||q.y+q.h<y)continue;
             fill(from,Math.min(r,q.x-q.w*.5));from=Math.max(from,q.x+q.w*.5)
          }
          fill(from,r)
       }
    }
    parts.length=panes.length=0
  }
  const bays=[
    [-30.41,-22.426,.391,16.22,3.189,0x523e33],
    [-22.426,-14.067,1.114,16.958,3.383,0x64503c],
    [-14.067,-5.913,.772,17.387,3.639,0x534334],
    [-5.913,2.608,1.223,17.795,3.637,0x63503e],
    [2.608,16.62,-.359,17.01,0,0x403332],
    [16.62,R,.765,17.539,3.734,0x42352f]
  ];
  for(const [i,[l,r,f,top,rise,c]] of bays.entries()){
    const w=r-l,x=(r+l)*.5,n=i===4?6:i===5?4:3,h=top-base;
    if(i===1){
      front(l,r,f,2.165,13.54,c);front(l,r,f,16.52,top,c);
      front(l,x-3.971,f,13.54,16.52,c);front(x+3.971,r,f,13.54,16.52,c)
    }else if(i===2||i===4){
      front(l,r,f,2.165,top,c);
      if(i===4)front(l,4.086,f,base,2.165,c)
    }else if(i===3){
      front(l,-1.654,f,base,top,c);front(1.654,r,f,base,top,c);front(-1.654,1.654,f,1.978,top,c)
    }else front(l,r,f,base,top,c);
    for(const [y,size,key] of [[-.61,.243,iron],[2.517,.336,iron],[2.917,.118,cornice],[14.212,.253,iron],[14.477,.093,cornice],[top-.223,.197,iron]]){
      if(i===1&&y>14&&y<15)continue;
      if((i>0&&i<5)&&y<1)continue;
      panel(x,y,f+.043,w,size,key);
    }
    for(let j=0;j<5;j++){
      const y=3.444+j*2.714;
      for(let k=0;k<n;k++){
        const a=l+.51+(k+.5)*(w-1.02)/n;
        const hotel=i<4&&(k===1||i===2&&k===2);
        const hot=(hotel&&j!==3&&rnd()<.822)||(i===1&&j===1)||(i===3&&j===4&&k<2);
        const lit=hot?2.37+1.661*rnd():rnd()<(i<4?.171:.065)?.56+.59*rnd():rnd()<.175?.173:0;
        const band=j===2&&i!==4||j===4&&i!==5;
        const dx=i===4?1.316:i===5?1.207:1.431;
        if(i===1&&j===4)continue;
        sash(a,y,f+.091,dx,Math.min(top-y-.173,band?2.03:1.812),lit,band,1,{i,j,k,n,hot,base:c});
        panel(a,y-.094,f+.114,dx+.246,.117,mul(c,1.677));
        if(band&&y+2.182<top)panel(a,y+2.058,f+.104,dx+.177,.082,0x302431);
        if(hot&&j%2===0)glow(a,y+1,f+.16,mul(lamp,.132),1.622);
      }
    }
    lay();
    for(const dir of [-1,1]){
      const a=x+(w*.5-.237)*dir;
      panel(a,3.068,f+.079,.347,top-3.321,mul(c,.531));
      panel(a-dir*.157,3.129,f+.114,.11,top-3.513,mul(c,1.512));
      panel(a,top-.416,f+.138,.446,.183,cornice);
    }
    if(rise>0){
      const apex=top+rise,flat=i===5?1.128:.291;
      const a=x-flat,b=x+flat;
      quad([l,top,f],[r,top,f],[b,apex,f],[a,apex,f],c,mul(c,.66));
      for(const s of [-1,1]){
        const x0=x+s*(w*.5+.063),x1=x+flat*s;
        const q=[x0,top-.059,f+.149],u=[x1,apex+.077,f+.149];
        stone.face(q,[x0,top-.059,-6.49],[x1,apex+.077,-6.49],u,10,slate,0x393140);
        brace(...q.slice(0,2),...u.slice(0,2),f+.165,.217,iron);
        brace(x0,top-.193,x1,apex-.068,f+.176,.051,cornice);
        sash(x+s*.904,top+.346,f+.115,.934,1.184,i===1&&s>0?.62:0,true);
      }
      panel(x,apex-.01,f+.178,flat*2+.079,.143,iron);
      if(i===0||i===3)box(x,apex-.107,f+.098,.107,.745,.12,slate);
      quad([a,apex+.05,f+.149],[b,apex+.05,f+.149],[b,apex+.05,-6.49],[a,apex+.05,-6.49],iron);
    }
    const d=i===4?[9.304,12.017,14.694]:i===1||i===3?[9.347]:[];
    for(const y of d){
      const w1=w-.37;
      box(x,y-.424,f+.472,w1,.181,1.057,iron);
      panel(x,y-.257,f+.965,w1,.17,0x8d6846);
      panel(x,y+.526,f+.967,w1,.089,0x7a5943);
      for(let j=0;j<=n*5;j++)panel(x-w1*.5+j*w1/(n*5),y-.187,f+.944,.063,.72,dark);
      for(const s of [-1,1])box(x+s*(w1*.5-.267),y-.262,f+.485,.09,.872,1.037,iron);
    }
    if(i!==3){
      for(let j=0;j<n;j++){
        const a=l+(j+.5)*w/n;
        const light=rnd()<.71?.397+rnd()*.23:.205;
        if(i===1||i===2||i===4)continue;
        sash(a,-.931,f+.071,w/n-.39,3.18,light,true);
        panel(a,-1.212,f+.124,w/n-.196,.26,dark);
      }
    }
  }
  // Sloping tiled planes meet at a short, asymmetric hip. No flat slab
  // projects above the old end gables when seen from the opening station.
  const levels=[
    [L-.621,R+.544,-.125,D-.573,16.948,17.853],
    [L+2.811,R-2.472,-3.437,D+2.851,20.444,21.566],
    [L+5.239,R-5.191,-6.088,D+5.884,21.727,23.11],
    [L+7.344,R-6.913,-9.465,D+9.691,22.207,23.768]
  ];
  const p=(j,t,s)=>{
    const [l,r,f,b,h,u]=levels[j];
    return [l+(r-l)*t,h+(u-h)*t,f+(b-f)*s];
  };
  for(let i=0;i<3;i++)for(const s of [0,1]){
    for(let j=0;j<6;j++){
      const a=j/6,b=(j+1)/6;
      stone.face(p(i,a,s),p(i,b,s),p(i+1,b,s),p(i+1,a,s),10,0x211c28,0x29232f);
      const line=([x,y,z])=>[x,y+.124,z];
      quad(p(i+1,a,s),p(i+1,b,s),line(p(i+1,b,s)),line(p(i+1,a,s)),0x312938);
    }
    stone.face(p(i,s,0),p(i,s,1),p(i+1,s,1),p(i+1,s,0),10,0x241d2b,0x39303b);
  }
  quad(p(3,0,0),p(3,1,0),p(3,1,1),p(3,0,1),iron);
  for(let j=0;j<12;j++){
    const x=-23.73+j*3.976;
    const y=19.625+j*.089;
    box(x,y,-17.32,1.697,1.597,1.481,slate);
    sash(x,y+.082,-18.111,1.28,1.36,j===3||j===7?.622:0,false,-1);
    box(x,y+1.502,-17.41,1.891,.213,1.766,iron);
  }
  // Two copper stacks cap the main roof. Their unequal silhouettes are
  // visible in the gap below the arc of the planet.
  for(const [x,z,h,w] of [[-17.227,-8.81,24.668,3.417],[5.72,-8.252,26.704,4.375]]){
    box(x,20.99,z,w,h-21.875,3.438,0x362c30);
    box(x,h-1.764,z,w+.198,.127,3.612,slate);
    box(x,h-.926,z,w+.324,.151,3.724,iron);
    for(let j=-1;j<=1;j++)panel(x+j*w*.285,h-1.578,z+1.737,.521,.49,dark);
    for(const s of [-1,1]){
      const a=[x+s*(w*.5+.34),h-.829,z+1.97],b=[a[0],a[1],z-1.97];
      tri(a,b,[x,h,z],iron,0x382e39);
      tri([x-w*.5-.34,h-.829,z+s*1.97],[x+w*.5+.34,h-.829,z+s*1.97],[x,h,z],iron,slate);
    }
    box(x,h-.236,z,1.671,.203,1.331,slate);
  }
  // Windows continue on the back court and both returns.
  for(const s of [-1,1]){
    const x=s<0?L-.067:R+.067;
    for(let j=0;j<6;j++)for(let k=0;k<7;k++){
      if(s<0&&j<4&&k<5)continue;
      const z=D+1.511+k*2.637,y=-.638+j*2.818;
      const tint=rnd()<(s===-1?.115:.093)?[.826,.633,.444]:[.414,.392,.48];
      const t=tint[0]>.8?4:rnd()<.31?2:0;
      stone.face([x,y,z-.692],[x,y,z+.692],[x,y+1.772,z+.692],[x,y+1.772,z-.692],t,tint);
    }
    const a=s<0?L:R;
    for(const y of [1.728,10.063,16.244]){
      box(a,y,-10.24,.497,.197,20.414,iron);
      box(a,y+.188,-10.24,.453,.062,20.412,cornice);
    }
  }
  for(let j=0;j<6;j++)for(let k=0;k<20;k++){
    const x=L+1.334+k*2.871,y=-.576+j*2.873;
    sash(x,y,D-.068,1.429,1.826,rnd()<.147?.58+rnd()*.872:0,j===2,-1);
  }
  for(const y of [-.958,1.931,10.391,16.758])panel(-1.843,y,D-.108,57.367,.158,0x766150);
  for(const x of [-27.65,-13.311,1.055,15.415,26.451])box(x,base,D-.183,.161,18.016,.213,slate);
  // Porte-cochère, an illuminated lobby and reflected floor panels.
  box(-1.774,2.188,1.489,57.591,.466,2.467,0x372a29);
  for(const side of [-1,1])box(side*2.636,base,.68,1.975,3.483,1.249,0x40302c);
  panel(-1.744,2.501,2.74,57.55,.093,0x987045);
  panel(-1.744,2.161,2.771,57.55,.123,iron);
  for(let j=-10;j<=9;j++){
    const x=j*2.862;
    if(Math.abs(x)<4.27)continue;
    lathe(x,2.466,[[base,.197],[-.908,.188,iron],[1.958,.084,0x47343a],[2.208,.269,0x836147]],5);
    if(j%2===0){
      box(x,1.741,2.583,.223,.283,.207,lamp);
      glow(x,1.853,2.747,mul(lamp,.585),1.74);
    }
  }
  for(const s of [-1,1]){
    box(s*3.56,base,3.632,.295,3.72,.289,cornice);
    box(s*3.56,base,3.632,.485,.461,.468,iron);
    box(s*3.56,1.887,3.632,.433,.401,.448,iron);
    brace(s*3.57,1.274,s*2.342,2.357,3.655,.124,0x815844);
    sash(s*2.565,-1.039,1.353,1.47,3.12,.582,true);
    // Spare the stone atlas RNG even though the pair of doors now slides.
    rnd();
    for(let j=0;j<3;j++)panel(s*1.571,-.952+j*.761,1.422,.089,.486,cornice);

    box(s*3.577,1.169,3.836,.227,.394,.233,lamp);
    glow(s*3.577,1.321,3.978,mul(lamp,.584),2.13);
  }
  box(0,2.157,2.21,8.321,.496,3.742,iron);
  box(0,2.643,2.27,8.512,.173,3.759,0x815d43);
  // The printed fascia is set at full resolution by the arrival hall.
  // Event guests and a single string of small bulbs on the east loggia.
  // Only the warm reflected light is visible from across the river.
  for(const [x,z,a,id] of [[5.421,.123,-.804,1],[6.349,.186,.929,4],[12.674,.077,-.14,0]])
    person(x,11.778,z,a,id);
  const festoon=t=>[2.998+13.323*t,14.259-.481*Math.abs(Math.sin(t*Math.PI*2))];
  for(let j=0;j<20;j++){
    const a=festoon(j/20),b=festoon((j+1)/20);
    brace(...a,...b,.48,.021,dark);
    if(j%2){
      panel(...a,.518,.081,.094,lamp);
      glow(a[0],a[1],.547,mul(lamp,.41),.547);
    }
  }
  // A low stone post office steps down into the square on the west.
  const ax=-34.414,az=-6.32;
  box(ax,base,az-6.4,8.211,9.662,12.81,0x483b38);
  box(ax,8.339,az-6.35,8.682,.322,13.199,slate);
  for(const s of [-1,1]){
    const x=ax+4.367*s;
    stone.face([x,8.66,az+.253],[x,8.66,az-13.097],[ax,11.05,az-10.634],[ax,11.05,az-1.621],10,0x272132,0x3b3041);
    tri([ax-4.367,8.64,az+(s>0?.253:-13.097)],[ax+4.367,8.64,az+(s>0?.253:-13.097)],
      [ax,11.05,az+(s>0?-1.621:-10.634)],iron);
  }
  for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
    const y=base+.48+j*3.132;
    sash(ax+i*2.6,y,az+.117,1.419,2.115,i===0&&j===1?.49:.06,j===1);
    for(let k=0;k<2;k++){
      const b=az-1.131-(i+1+k*3)*2.098;
      stone.face([ax-4.17,y,b],[ax-4.17,y,b-1.137],[ax-4.17,y+1.902,b-1.137],[ax-4.17,y+1.902,b],i===1&&j===1?4:0,[.372,.351,.314]);
    }
  }
  for(const y of [1.79,7.947])panel(ax,y,az+.138,8.242,.117,cornice);
  frame();
  return {rooms,bays}
}

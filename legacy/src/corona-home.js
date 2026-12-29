import {sides,turn,lit,metal,panel,oak,leaf,pebble,black,coal,slate,iron,copper,dark,brass,
  chrome,aqua,ice,cool,warm,milk} from './corona-frame.js';
const {sin,cos}=Math;
const rose=0xff9472,walnut=0x824331,claret=0x853440,indigo=0x253353,
  teal=0x276962,mint=0x6dd7ae,white=0xffe6bd,tan=0xc77546,
  cream=0xf4c288,blush=0xce6770,foam=0xe3eed7,denim=0x4e5f96;

export function lantern(F,x,y,z,tint,r=.31,power=1.318){
 const {rail,drum,h,mid}=F;
 rail([x,y,z],[x,h-.055,z],.026,dark);
 drum(x,y-.086,z,r*.597,.141,copper,metal,10);
 drum(x,y-.327,z,r,.368,lit(tint,power),panel,12,.637);
 drum(x,y-.51,z,r+.031,.047,brass,metal,12);
 mid(()=>{
   for(let j=0;j<4;j++){
      const a=j*turn/4;
      rail([x+r*cos(a),y-.5,z+r*sin(a)],[x+.466*r*cos(a),y-.116,z+.466*r*sin(a)],.021,copper)
   }
 })
}
export function divan(F,x,z,w,c=claret){
 const {box,mid}=F;
 F.shade(x,z,w*.727,.867,.89);
 box(x,.191,z,w,.213,.614,walnut,oak);
 box(x,.387,z,w,.189,.738,c,pebble);
 box(x,.711,z-.376,w,.776,.173,c,pebble);
 for(let s of sides){
    box(x+(w*.5-.057)*s,.616,z,.161,.38,.778,tan,oak);
    box(x+(w*.5-.176)*s,.123,z+.239,.161,.246,.147,brass)
 }
 mid(()=>{
    box(x,.351,z+.381,w,.032,.036,brass);
    box(x,.892,z-.291,w-.168,.056,.035,tan,pebble);
    for(let s of sides){
       const a=x+s*(w*.5-.312);
       box(a,.681,z-.036,.373,.413,.201,s>0?cream:denim,pebble,.223*s);
       box(a+.018*s,.693,z+.069,.112,.112,.031,s>0?walnut:blush,oak,.223*s)
    }
    for(let i=0;i<4;i++)box(x+w*((i+.5)/4-.5),.917,z-.282,.02,.33,.017,walnut)
 })
}
export function table(F,x,z,r=.465,H=.578){
 const {drum,fine}=F;
 F.shade(x,z,r*1.467,r*1.371,.939);
 drum(x,.041,z,r*.462,.082,black,metal,10);
 drum(x,H*.5,z,.046,H,brass,metal,8);
 drum(x,H-.047,z,r,.086,walnut,oak,12);
 drum(x,H+.009,z,r*.97,.038,tan,oak,12);
 fine(()=>{
   for(let s of sides){
      drum(x+r*.322*s,H+.049,z,.103,.034,cream,pebble,8);
      drum(x+r*.322*s,H+.118,z,.07,.113,foam,pebble,8,1.12);
      drum(x+r*.322*s,H+.176,z,.059,.012,dark,pebble,8)
   }
 })
}
// Leaves fold along a raised central vein. The droop of each blade and
// irregular crown spacing break up the silhouette close to the windows.
export function rosette(F,x,y,z,size,seed,woody=false){
 const {face,mid}=F;
 const palette=woody?[0x456B43,0x9a9b4a,0x647F43,0x858d36,0xb8793e,0x4d7956]:
     [0x3f8767,0x58A284,0x246353,0x75b79b,0x4e9287,0x336467];
 const count=size>.64?12:9;
 for(let i=0;i<count;i++){
   const a=seed+i*2.397;
   const r=size*(.409+.553*(.5+.5*cos(2.16*seed+i*6.79)));
   const h=r*(.125+sin(seed+i*2.17)*.345),rise=size*(.141+.12*sin(i*2.71+seed));
   const pitch=.107+.041*cos(seed*1.81-i*.783);
   const P=(u,v,b)=>[x+r*(u*cos(a)-v*sin(a)),y+b,z+r*(u*sin(a)+v*cos(a))];
   const color=palette[(i+Math.floor(seed*7))%palette.length];
   const base=P(0,0,0),tip=P(1,0,h);
   const up=h*.37+rise;
   const L=P(.439,pitch,up),R=P(.503,-pitch,up*.866),rib=P(.511,0,up+.081*size);
   const A=P(.786,pitch*.716,.788*up+.403*h-.041*size),B=P(.791,-pitch*.554,.708*up+.432*h);
   face(base,L,rib,rib,color,leaf);face(base,rib,R,R,color,leaf);
   face(rib,L,A,tip,color,leaf);face(rib,tip,B,R,color,leaf);
   if(i%3===1)mid(()=>{
      const top=P(.062,.019,rise*.433);
      const c=palette[(i+3)%palette.length],e=P(.553,.215,h+.235*size);
      face(top,P(.249,.189,up+.231*size),e,P(.292,.107,up+.181*size),c,leaf);
      face(top,P(.292,.107,up+.181*size),e,P(.361,-.004,up+.149*size),c,leaf)
   })
 }
}
function blossom(F,p,size,cold){
 const {face,rail}=F;
 const [x,y,z]=p;
 const fruit=cold?0xe99874:0xffbd68;
 const v=[x,y-.345*size,z+.116*size];
 rail(p,v,.017,walnut,oak);
 for(let j=0;j<5;j++){
    const t=turn*j/5;
    const q=(s,r,h)=>[v[0]+r*cos(s)*size,v[1]+h*size,v[2]+r*sin(s)*size];
    const a=q(t-.562,.106,-.073),b=q(t+.577,.094,-.097);
    const tip=q(t+.13,.123,-.197);
    face(v,a,tip,b,j%2?fruit:cold?blush:rose,leaf);
    const s=q(t,.044,-.048),u=q(t+turn/5,.044,-.048),end=q(t,.0,-.232);
    face(s,u,end,end,lit(cold?cream:milk,1.319),panel)
 }
}
export function potted(F,x,y,z,s,c=iron){
 if(y<.07)F.shade(x,z,s*.834,s*.77,.936);
 F.drum(x,y+.289*s,z,.289*s,.578*s,c,metal,9,1.42);
 F.drum(x,y+.587*s,z,.441*s,.084*s,brass,metal,9);
 F.drum(x,y+.633*s,z,.406*s,.024*s,dark,pebble,9);
 rosette(F,x,y+.669*s,z,s*.756,2.341);
 rosette(F,x,y+.772*s,z,s*.718,3.141)
}
export function wall(F,tint,edge){
 const {box,r,w,h,mid}=F;
 box(0,h/2,.093,w,h,.17,tint,oak);
 for(const s of sides){
    box(s*(r-.24),h*.5,.237,.37,h,.364,edge);
    box(s*(r-.57),h*.5,.236,.081,h,.224,brass)
 }
 mid(()=>{
   const bars=Math.floor(w/.36);
   for(let i=0;i<bars;i++){
      const x=w*((i+.5)/bars-.5);
      box(x,h*.5,.173,.047,h,.072,edge)
   }
 });
 box(0,h-.181,.623,w-.437,.36,1.22,edge);
 box(0,h-.382,1.041,w-.722,.044,.164,lit(white,1.049),panel)
}

export function arboretum(F){
 const {box,rail,drum,r,w,d,light,cold,occupant,mid}=F;
 const x=cold?-1.419:-1.987,z=1.841;
 light(x+.75,4.472,z+1.314,cold?ice:warm,3.24,2.893);
 light(x,1.096,z+1.17,cold?mint:milk,2.73,2.932);
 light(r*.54,2.863,2.143,cold?milk:ice,4.173,2.627);
 light(r*.27,5.614,1.157,cold?rose:warm,2.914,1.976);
 wall(F,cold?indigo:0x553239,cold?cool:copper);
 // A living canopy catches light from the floor, with branches rooted in
 // a stepped planter. Dense leaves are grouped by their actual twig tips.
 F.shade(x,z,2.284,2.187,.932);
 F.shade(x,z,1.893,1.831,.979);
 drum(x,.174,z,1.493,.347,cold?slate:walnut,oak,16);
 drum(x,.369,z,1.367,.059,lit(cold?aqua:warm,.916),panel,16);
 drum(x,.558,z,1.286,.342,cold?teal:dark,metal,16,.871);
 drum(x,.754,z,1.084,.083,brass,metal,14);
 drum(x,.803,z,1.012,.041,coal,pebble,14);
 const s=cold?-1:1;
 const roots=[[x,.733,z],[x+s*.172,1.882,z-.027],[x-.183*s,2.616,z-.166],
   [x+.191*s,3.641,z-.347],[x+.611*s,4.591,z-.092],[x+.579*s,5.701,z-.114]];
 for(let i=1;i<roots.length;i++)rail(roots[i-1],roots[i],.309-.036*i,0x653d36,oak);
 for(let i=0;i<12;i++){
    const side=i%2?-1:1;
    const a=roots[1+Math.floor(i*.319)];
    const end=[a[0]+side*(1.158+.621*cos(1.134*i)),2.527+.305*i,z+.514*sin(i*2.47)];
    const elbow=[a[0]*.351+end[0]*.649,end[1]-.703,end[2]+.085];
    rail(a,elbow,.143-i*.0061,walnut,oak);
    rail(elbow,end,.089-i*.004,0x875338,oak);
    rosette(F,...end,1.021+.244*sin(2.419*i),.811*i+.771,!cold);
    mid(()=>{
      const q=[end[0]+.564*side,end[1]+.247,end[2]-.158];
      rail(elbow,q,.052,walnut,oak);
      rosette(F,...q,.949+.286*sin(1.68*i),i*.771+.224,!cold);
      if(i%3!==1)blossom(F,q,.793+.238*sin(i),cold);
      if(i%2===1){
         const r=[end[0]-.482*side,end[1]+.272,end[2]+.237];
         rail(end,r,.047,walnut,oak);
         rosette(F,...r,.792,3.01+i,!cold);
         blossom(F,r,.789,cold)
      }
    })
 }
 rosette(F,...roots[5],1.387,3.41,!cold);
 for(let i=0;i<6;i++){
    const t=i*turn/6;
    rosette(F,x+.701*cos(t),.856,z+.706*sin(t),.533,.76+i,!cold)
 }
 divan(F,r*.486,1.143,2.546,cold?claret:teal);
 table(F,r*.481,2.103,.489);
 for(let i=-1;i<=1;i++){
    const x=r*.491+.816*i;
    lantern(F,x,4.31+.811*cos(i*1.117),1.632,cold?white:warm,.277+.057*i,1.233);
    mid(()=>{
       for(let j=0;j<4;j++){
          const h=1.32+j*.586;
          box(x,h,.355,.717,.061,.362,cold?chrome:brass);
          if((i+2+j)%3===1){
             drum(x,h+.128,.402,.096,.197,j%2?teal:cream,pebble,7,1.196);
             rosette(F,x,h+.242,.396,.277,(i+3)*1.73+j,!cold)
          }else if((i+1+j)%3===1){
             for(let n=0;n<3;n++){
                const col=[cold?claret:denim,walnut,cream][n];
                box(x-.067+.039*n,h+.076+.076*n,.411,.46-n*.037,.075,.195,col,oak,.037*n)
             }
          }else{
             for(let n=0;n<5;n++){
                const hue=[claret,cream,cold?iron:walnut,denim,teal][(n+1+i+j)%5];
                const depth=.192+.041*sin((n+i)*4.167);
                const top=.287+.067*cos(n*3.6+i*4.7+j);
                const u=x-.211+n*.094;
                box(u,h+.037+top*.5,.397,.081,top,depth,hue,oak);
                if(n!==2)box(u,h+.119,.398+depth*.5,.074,.028,.014,brass)
             }
          }
       }
    })
 }
 potted(F,r-.873,.0,1.21,.94,cold?teal:iron);
 occupant(cold?'Bay · winter terrace':'Bay · night garden',cold?4:6,-w*.274,d-.547,0,0,[w*.284,d-.547]);
}

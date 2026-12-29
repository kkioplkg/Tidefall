// East elevation of the narrow wing. The return reads head-on from a
// skiff, and its stepped roof is visible above the public observatory.
import {atelier,bay,add,off,mix,lit,sides,turn,opal,leaf,vents,panel,metal,clock,iron,
  slate,coal,chrome,brass,copper,dark,warm,ice,milk,red} from './corona-frame.js';

const {cos,sin}=Math;

function ledge(A,T,j,L,half,offset,lights){
 const B=bay(T,j),Y=L*3.91;
 const {quad,post,mid,fine}=A;
 const P=(x,h,z)=>B.center(x+offset,Y+h,z);
 const edge=[[-half,.134],[-half,2.072],[1.399-half,3.348],[half-1.399,3.348],[half,2.072],[half,.134]];
 const rim=(i,y,z=0)=>P(edge[i][0],y,edge[i][1]+z);
 A.light(P(half*.467,3.285,2.983),lights,3.97,1.887);
 A.light(P(-half*.556,1.173,2.487),0xf8b56d,3.79,2.582);
 for(let k=0;k<5;k++){
    const at=(t,y,z=0)=>mix(rim(k,y,z),rim(k+1,y,z),t);
    quad(at(0,-.432),at(1,-.432),at(1,.03),at(0,.03),slate,vents);
    quad(at(0,6.716),at(1,6.716),at(1,7.138),at(0,7.138),dark,vents);
    quad(at(0,.18),at(1,.18),at(1,1.191),at(0,1.191),0x3c4a60,opal);
    post(at(0,-.449),at(1,-.449),.123,brass);
    post(at(0,1.197),at(1,1.197),.082,chrome);
    post(at(0,.081),at(1,.081),.216,copper);
    post(at(0,6.669),at(1,6.669),.171,copper);
    post(at(0,7.08),at(1,7.08),.184,brass);
    if(k>0&&k<4)post(at(0,6.869,.042),at(1,6.869,.042),.071,lit(lights,.921),panel);
    if(k)post(at(0,.0),at(0,6.712),.153,iron);
    mid(()=>{
       post(at(.079,-.187,.044),at(.924,-.187,.044),.049,lit(warm,.813),panel);
       for(let n=1;n<=(k===2?7:1);n++){
          const u=n/(k===2?8:2);
          post(at(u,.102,.037),at(u,1.21,.037),.077,brass)
       }
    })
 }
 for(const [h,c] of [[-.43,coal],[0,slate],[6.726,slate],[7.126,iron]]){
     quad(rim(0,h),rim(1,h),rim(4,h),rim(5,h),c);
     quad(rim(1,h),rim(2,h),rim(3,h),rim(4,h),c)
 }
 for(const s of sides){
    const x=s*(half-1.328);
    // The corner fins sit on a continuous load path down to the shaft.
    post(P(x,-3.858,.109),P(x,-.194,3.293),.393,copper);
    post(P(x,-3.846,.137),P(x,-.211,1.735),.249,slate);
    post(P(x,-.494,3.137),P(x,-.494,.145),.352,iron);
    post(P(x,7.157,3.327),P(x,9.649,.17),.217,copper);
    post(P(x,7.057,.237),P(x,7.057,3.272),.241,iron);
    mid(()=>{
       for(let j=1;j<4;j++){
          const p=mix(P(x,-3.858,.109),P(x,-.194,3.293),j/4);
          post(p,P(x,-.476,3.174*j/4),.147,chrome)
       }
    });
    for(let k=0;k<4;k++){
       const u=s*(half-.191-.376*k);
       const z=1.947+.324*k;
       post(P(u,.155,z),P(u,6.716,z),.177,brass);
       if(k===1)post(P(u,.383,z+.113),P(u,6.339,z+.113),.067,lit(lights,1.138),panel)
    }
 }
 // Planter, brass edging, upright leaves and copper hanging pendants.
 const span=half-1.87;
 for(const s of sides){
    const p=(x,y,z)=>P(s*x*span,y,z);
    const x=s*(span*.59);
    const lamp=P(x,4.619,1.975);
    if(L===71){
       // Bronze tuning cylinders form the open-air counterpart to the
       // smaller hanging planet in the recital room across the tower.
       post(p(.117,.693,1.734),p(1.036,.693,1.734),1.137,dark,vents,1.276);
       post(p(.093,1.349,1.734),p(1.058,1.349,1.734),1.173,brass,metal,.113);
       for(let k=0;k<7;k++){
          const a=.213+k*.126,h=1.443+2.316*(.51+.49*cos(4.68*a-.338));
          const base=p(a,1.343,1.767),head=off(base,0,h);
          A.disk(off(base,0,h*.5),.197,h,k%2?copper:brass,metal,8,.805);
          A.disk(head,.196,.13,chrome,metal,8);
          const mouth=add(head,B.n,.188);
          post(off(mouth,0,-.308),off(mouth,0,-.118),.124,coal);
          if(k%2===0)post(add(off(base,0,.134),B.n,.199),off(mouth,0,-.401),.056,lit(milk,.879),panel)
       }
       post(p(.117,5.773,1.011),p(1.062,5.773,1.011),.144,iron);
       post(p(.117,5.711,1.096),p(1.062,5.711,1.096),.057,lit(warm,.914),panel);
       continue
    }
    post(P(x,6.77,1.975),lamp,.044,copper);
    A.disk(lamp,.328,.697,lit(s<0?warm:lights,1.193),panel,9,.766);
    A.disk(off(lamp,0,-.372),.377,.088,brass,metal,9);
    if(L===53){
       // An installation of folded blue sails suspended on thin runners.
       const mount=(u,h,z)=>P(s*span*u,h,z);
       post(mount(.1,.462,1.714),mount(1.011,.462,1.714),.861,slate,vents,.901);
       for(let i=0;i<3;i++){
          const u=.174+.345*i,H=5.921-.732*i;
          const a=mount(u-.15,1.,1.683),b=mount(u+.151,1.,1.696);
          const p=mount(u,1.+.523*(H-1.),2.087);
          const top=mount(u+.094,H,1.142);
          quad(a,p,top,top,i===1?0x458697:0x396390,opal);
          quad(b,p,top,top,i===1?0x78acbc:0x6399ae,opal);
          post(a,top,.078,brass);post(b,top,.056,chrome);
          post(p,top,.052,lit(i===2?milk:ice,.906),panel);
          post(top,off(top,0,6.789-H),.046,iron)
       }
       continue
    }
    post(p(.156,.564,1.819),p(.989,.564,1.819),.911,0x714337,vents);
    post(p(.116,1.042,1.819),p(1.024,1.042,1.819),1.083,brass,metal,.156);
    for(let k=0;k<4;k++){
      const center=(.256+.205*k)*span*s;
      const z=1.793+.128*cos(k*1.77);
      const high=(s<0?2.191:1.649)+.674*sin(4.8*k+s*1.213);
      const base=P(center,1.068,z);
      for(let n=0;n<10;n++){
         const t=n*turn/10+k*2.56;
         const height=high*(.672+.316*sin(n*2.17+k));
         const length=.387+.334*cos(n*2.811+s*k);
         const tip=P(center+cos(t)*length,1.116+height,z+sin(t)*length);
         const M=P(center+cos(t)*length*.547,1.176+.532*height,z+sin(t)*length*.566);
         const L=add(M,B.u,.099),R=add(M,B.u,-.089);
         const vein=add(M,B.n,.061);
         const c=(k+n)%4===0?0x73985d:(n%2?0x42674d:0x36806b);
         quad(base,L,tip,vein,c,leaf);
         quad(base,vein,tip,R,c,leaf);
         if(n%3===0)fine(()=>{
           const e=add(tip,B.n,.112);
           quad(base,M,e,add(M,B.n,.124),0x687e46,leaf)
         })
      }
    }
 }
 A.hollow()
}

function roof(A,T,pitch){
 const {post,quad,mid}=A;
 for(let j of [2,3,4,5]){
    const {p}=pitch(T,j);
    const count=j===5?14:4;
    const step=1/count;
    for(let k=0;k<count;k++){
       const u=(k+.054)*step,v=(k+.927)*step;
       const a=p(u,.049,.132),b=p(v,.049,.132);
       const c=p(v,.942,.132),d=p(u,.942,.132);
       quad(a,b,c,d,k%3?slate:iron,vents);
       post(a,d,.155,copper);
       mid(()=>{
          const upper=off(b,0,.512),end=off(c,0,.512);
          const a0=mix(upper,end,.066),b0=mix(upper,end,.906);
          if(j===5){
             quad(mix(a,d,.066),a0,b0,mix(a,d,.906),k%3?0x36516d:iron,opal);
             post(a0,b0,.103,chrome)
          }else{
             post(b,upper,.111,iron);post(c,end,.111,iron);
             post(upper,end,.098,chrome)
          }
       })
    }
    post(p(1,.026,.261),p(1,.967,.261),.233,brass);
    if(j===5){
       post(p(1,.024,.446),p(1,.974,.446),.079,lit(milk,.773),panel);
       for(let s of [.043,.367,.677,.953]){
          post(p(0,s,.219),p(1,s,.219),.259,dark);
          if(s<.05||s>.95)post(p(0,s,.363),p(1,s,.363),.068,lit(warm,.974),panel)
       }
    }
 }
 for(const t of [.076,.53,.937]){
    const p=pitch(T,4).p(.773,t,.649);
    post(p,off(p,0,1.874),.153,iron);
    A.box(off(p,0,1.916),.178,.204,.179,lit(red,1.422),clock)
 }
}

function flyside(A,T,j,levels){
 const B=bay(T,j),P=B.center;
 const {quad,post,mid}=A;
 const X=B.w*.409;
 for(let s of sides)for(let k=0;k<2;k++){
    const x=s*(X-.694*k);
    const [lo,hi]=levels;
    const tip=k?.891:.449;
    const a=P(x,lo+k*3.91,.231),b=P(x,lo+7.071+k*3.91,tip);
    const c=P(x,hi-4.631-k*1.861,tip),d=P(x,hi-k*1.861,.251);
    post(a,b,.256,copper);
    post(b,c,.361,k?iron:brass);
    post(c,d,.256,copper);
    if(!k){
       post(add(b,B.n,.212),add(c,B.n,.212),.069,lit(milk,.991),panel);
       mid(()=>{
          for(let y=lo+8.627;y<hi-4.697;y+=7.82){
             const q=P(x,y,tip);
             post(add(q,B.n,-.407),add(q,B.n,.193),.38,dark)
          }
       })
    }else{
       const by=b[1],cy=c[1];
       quad(b,c,P(x,cy,.19),P(x,by,.19),dark,vents)
    }
 }
 for(const y of levels){
    const x=X+.183;
    post(P(-x,y,.244),P(x,y,.244),.278,iron);
    post(P(-x,y+.176,.245),P(x,y+.176,.245),.092,brass)
 }
}
export function wingSkin(batch,get,pitch){
 const spire=get('spire'),tower=get('meridian');
 const A=atelier(batch,'Spire · east loggias',[-155,213,-544],72);
 flyside(A,spire,6,[44.147,119.554]);
 flyside(A,spire,6,[126.018,226.271]);
 flyside(A,tower,10,[268.606,306.73]);
 ledge(A,spire,6,37,5.423,.071,milk);
 ledge(A,spire,6,53,5.371,-.17,ice);
 ledge(A,tower,10,71,7.014,-1.38,warm);
 roof(A,spire,pitch);
 A.finish()
}

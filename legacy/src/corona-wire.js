// The west lamp occupies an original stepped silhouette. Intersect all
// horizontal reveals with the real inclined parapet before placing trims.
import {sides,turn,bay,mix,off,lit,slate,cool,iron,chrome,copper,brass,dark,warm,ice,
  milk,opal,vents,panel,metal,clock,oak,pebble} from './corona-frame.js';

export function wireStation(A,T,pitch){
   const {post,quad,mid,fine}=A;
   for(let j=0;j<T.hull.length;j++){
      const B=bay(T,j),a=B.A[1],b=B.B[1];
      const P=(u,h,r=.142)=>B.place(u*B.w,h,r);
      const strips=j===4?2:1;
      // Sleeves and bronze seam fasteners are set back at the narrow
      // eastern tip to leave the pedestrian corridor clear below.
      for(let k=0;k<strips;k++){
         const s=j===4?(k?.845:.148):.049;
         const y=a+(b-a)*s-.61;
         const v=j===4?.733:.607,z=v+.149;
         post(P(s,2.137,v),P(s,y,v),.191,copper);
         post(P(s,2.137,v-.212),P(s,y,v-.212),.193,iron);
         for(let h=2.444;h<y;h+=3.91){
            post(P(s,h,.133),P(s,h,z),.224,slate);
            mid(()=>post(P(s,h,z),P(s,h+.147,z),.096,chrome))
         }
         if(j===1||j===3||j===4)post(P(s,5.991,v+.104),P(s,y,v+.104),.059,lit(j===4?ice:milk,.746),panel)
      }
      for(const h of [2.286,11.636,31.162,39.006]){
         if(h>Math.min(a,b)-.338)continue;
         const deep=h>31&&j!==4;
         post(P(0,h,.216),P(1,h,.216),deep?.583:.394,dark);
         post(P(0,h+.226,.372),P(1,h+.226,.372),.185,iron);
         if(h>8)post(P(.039,h-.088,deep?.513:.422),P(.968,h-.088,deep?.513:.422),.076,lit(h>35?milk:ice,.777),panel);
      }
   }
   // A sidereal indicator below the light table tracks the sweep at the
   // signal station. It has an open sector, a counterweight and a needle.
   const B=bay(T,4),Y=23.343;
   const at=(u,v,z)=>B.center(u,Y+v,z);
   const p=(a,r,z)=>at(r*Math.cos(a),r*Math.sin(a),z);
   for(const s of sides){
     const x=s*4.561;
     post(at(x,-7.812,.817),at(x,7.872,.817),.329,iron);
     post(at(x,-7.732,1.016),at(x,7.774,1.016),.114,brass);
     post(at(x,-7.22,1.142),at(x,-2.756,1.142),.081,lit(warm,.815),panel);
     post(at(x,2.817,1.142),at(x,7.33,1.142),.081,lit(warm,.815),panel);
     for(let y=-6.93;y<7.69;y+=2.31){
        post(at(x,y,.037),at(x,y,1.117),.18,copper)
     }
   }
   const start=-.419,arc=Math.PI+.838;
   for(let i=0;i<30;i++){
      const a=start+arc*i/30,b=start+arc*(i+1)/30;
      quad(p(a,3.421,.83),p(b,3.421,.83),p(b,4.094,.83),p(a,4.094,.83),iron,vents);
      post(p(a,4.064,.979),p(b,4.064,.979),.12,chrome);
      post(p(a,3.381,.947),p(b,3.381,.947),.13,copper);
      const h=i%5?.163:.417;
      post(p(a,3.854-h,.888),p(a,3.854,.888),i%5?.074:.129,lit(i%5?milk:ice,.822),panel)
   }
   for(const s of sides){
      post(at(s*3.719,-1.633,1.012),at(0,-5.084,1.012),.146,copper);
      post(at(s*2.995,-1.463,.974),at(0,-4.031,.974),.078,chrome)
   }
   post(at(0,0,.116),at(0,0,1.733),.396,iron);
   A.around(at(0,0,1.246),B.n,t=>Math.PI*.5+1.647*Math.sin(t*.093),()=>{
      post(at(-1.572,0,1.246),at(3.099,0,1.246),.183,brass);
      post(at(.347,0,1.351),at(3.182,0,1.351),.076,lit(milk,1.312),panel);
      post(at(-1.347,-.33,1.246),at(-1.347,.333,1.246),.276,chrome);
      post(at(3.641,0,1.262),at(2.731,.261,1.262),.132,brass);
      post(at(3.641,0,1.262),at(2.731,-.261,1.262),.132,brass)
   });
   const r=pitch(T,1);
   // Banked thermal slats face the planet, plugged into two bus bars.
   for(let j=0;j<6;j++){
      const s=(j+.043)/6,t=(j+.813)/6;
      const a=r.p(s,.079,.139),b=r.p(s,.959,.149);
      const c=r.p(t,.959,.867),d=r.p(t,.079,.876);
      quad(a,b,c,d,j%2?0x344155:0x485970,opal);
      post(c,d,.124,copper);
      mid(()=>{for(let i=0;i<4;i++){
         const z=.124+.252*i;
         post(r.p(t,z,.12),r.p(t,z,.866),.069,iron);
         post(r.p(t,z,.829),r.p(s,z,.171),.062,brass)
      }})
   }
   for(const k of [.044,.966]){
      post(r.p(.039,k,.417),r.p(.963,k,.417),.158,slate);
      post(r.p(.107,k,.51),r.p(.881,k,.51),.066,lit(warm,1.127),panel)
   }
   // Interlock the old dark machine plinth with the parapet and reach
   // back to the roof steel where the original housing projects outward.
   for(const s of sides){
      const z=-494.84+s*2.847;
      const foot=[-197.911,48.866,z],arm=[-194.753,52.447,z];
      post(foot,arm,.36,copper);
      post(off(foot,.273,.481),off(arm,.048,-.812),.119,chrome);
      post(off(foot,-.791),off(foot,2.933),.241,iron);
      mid(()=>{
         for(let j=0;j<4;j++){
            const a=mix(foot,arm,j*.227+.079);
            post(a,off(a,-.49,.411),.127,iron)
         }
      })
   }
   post([-195.184,49.843,-498.328],[-195.184,49.843,-491.352],.213,copper);
   post([-195.111,50.058,-498.328],[-195.111,50.058,-491.352],.122,chrome);
   fine(()=>{
      for(let j=0;j<7;j++){
         const z=-497.641+j*.927;
         post([-195.177,50.042,z],[-195.177,52.594,z],.133,iron)
      }
   })
}


// The small calibration bench under the west searchlight has its own
// workshop floor, sighting tube, parts cabinet and operator.
export function lightTable(F){
 const {w,h,box,rail,face,drum,light,mid,shade,occupant}=F;
 light(-2.117,3.212,2.211,ice,3.835,1.989);
 light(-.551,1.543,2.683,milk,3.111,2.395);
 light(2.393,2.977,1.887,warm,3.789,2.841);
 box(0,h*.5,.167,w-.272,h,.316,0x423442,oak);
 box(0,h-.178,1.041,w-.523,.347,1.78,slate,vents);
 box(0,h-.381,1.767,w-.684,.048,.143,lit(milk,1.137),panel);
 for(let j=0;j<7;j++){
   const x=(j-3)*1.373;
   box(x,1.936,.431,1.293,3.396,.186,j>3?dark:cool,vents);
   box(x-.497,1.944,.561,.061,2.896,.079,chrome);
   if(j%2===0)box(x+.497,2.271,.571,.061,1.846,.046,lit(j>2?warm:ice,.814),panel);
   mid(()=>{
      for(let k=0;k<4;k++){
         const y=1.841+k*.434;
         box(x+.069,y,.58,.672,.376,.129,iron);
         box(x-.08,y,.679,.213,.079,.102,brass);
         if(j===1||j===5)box(x+.322,y,.68,.046,.056,.067,lit(ice,.883),clock)
      }
   })
 }
 const x=-1.956,z=2.242;
 shade(x,z,2.797,1.379,.855);
 box(x,.848,z,4.181,.219,1.127,0x7c412f,oak);
 box(x,.941,z,4.241,.091,1.162,brass);
 for(const s of sides){
    box(x+s*1.867,.437,z,.226,.872,.894,slate);
    box(x+s*1.237,1.368,z,.224,.831,.649,copper);
    box(x+s*1.237,1.684,z,.433,.207,.777,chrome)
 }
 rail([x-1.881,1.93,z],[x+1.616,1.93,z],.473,iron);
 rail([x-1.137,1.93,z],[x+.691,1.93,z],.49,lit(ice,.71),panel);
 for(let j=0;j<7;j++){
    const u=x-1.372+j*.422;
    const p=(t,r,x)=>[x,1.93+r*Math.cos(t),z+r*Math.sin(t)];
    for(let k=0;k<10;k++){
       const a=k*turn/10,b=a+turn/10;
       face(p(a,.493,u),p(b,.493,u),p(b,.493,u+.131),p(a,.493,u+.131),j%2?slate:copper);
       face(p(a,.481,u),p(b,.481,u),p(b,.337,u),p(a,.337,u),brass)
    }
 }
 shade(2.329,2.871,2.67,.811,.76);
 box(2.341,.932,2.872,3.503,.119,.739,slate);
 for(let s of sides){
    box(2.342+s*1.406,.414,2.881,.119,.824,.691,copper);
    box(2.341+s*.973,1.278,2.965,.737,.542,.113,iron);
    box(2.341+s*.973,1.279,3.031,.618,.422,.022,0x37424d,opal);
    box(2.341+s*.973,1.123,3.058,.458,.053,.013,lit(s>0?ice:warm,.773),panel)
 }
 drum(2.139,.238,1.933,.111,.474,slate,metal,8);
 drum(2.139,.458,1.933,.291,.127,0x9a5146,pebble,10);
 drum(2.138,.057,1.933,.33,.114,brass,metal,10);
 shade(2.14,1.933,.684,.656,.891);
 occupant('Bay · lamp bench',3,2.139,1.933,-.037,.522)
}

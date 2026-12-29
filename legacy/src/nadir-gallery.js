import {lamp,light,metal,wood,tile,glass,S} from './nursery-base.js';
import {Air,loft,night,blue,slate,black,steel,alum,lake,patina,tan,cider,peach,gold,brass,bone,pearl,azure,ice,guide} from './nadir-room.js';
export const first=8.15,run=.31,nSteps=34,last=first+nSteps*run;
export const rise=loft/nSteps;
export function balustrade(m,c,x1,z1,x2,z2,y,h=1.076){
 const d=Math.hypot(x2-x1,z2-z1),n=Math.ceil(d/1.935);
 for(let i=0;i<=n;i++){
   const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n;
   m.box(x,y+h*.5,z,.052,h,.052,steel);
   m.box(x,y+.084,z,.12,.168,.127,brass);
   m.box(x,y+h-.059,z,.081,.171,.076,brass);
 }
 for(const [u,r,t,k] of [[.133,.031,slate,metal],[h,.048,brass,metal],[h-.086,.014,lamp(pearl,1.43),light]])
    m.rail([x1,y+u,z1],[x2,y+u,z2],r,t,k,6);
 c.q([x1,y+.14,z1],[x2,y+.14,z2],[x2,y+h-.051,z2],[x1,y+h-.051,z1],lake,glass);
}
export function galleries({add}){
 const m=new Air(),c=new Air(),g=new Air();
 function slab(x1,x2,a,b){
   const x=(x1+x2)*.5,z=-(a+b)*.5,w=Math.abs(x1-x2),d=b-a;
   m.box(x,loft-.207,z,w,.414,d,night);
   m.box(x,loft-.047,z,w,.094,d,slate,tile);
   m.box(x,loft-.358,z,w+.024,.094,d+.034,brass);
   m.box(x,loft-.434,z,w,.08,d,tan,wood);
 }
 for(const s of S){
   slab(4.863*s,13.87*s,.012,6.92);
   slab(9.776*s,13.87*s,6.92,last);
   slab(5.14*s,13.87*s,22.16,25.981);
   for(let i=0;i<3;i++){
     const x=(5.62+i*2.65)*s;
     m.box(x,5.616,-3.419,.151,.042,6.653,lamp(pearl,1.53),light);
     for(let j=-1;j<=1;j++)m.box(x+.286*j,5.573,-3.419,.061,.221,6.721,j===0?blue:brass);
   }
   for(let j=0;j<8;j++){
     const d=1.71+j*3.206,w=j<2||j>5?6.7:3.61,x=13.7-w*.5;
     m.box(s*x,5.493,-d,w,.105,.119,slate);
     m.box(s*x,5.425,-d,w-.227,.042,.066,lamp(pearl,2.13),light);
     m.box(s*(x+1.14),5.381,-d,.312,.364,.294,steel);
     m.cylinder(s*(x+1.14),5.182,-d,.119,.034,lamp(cider,3.17),light,12);
   }
   for(const d of [1.04,6.51,12.39,19.021,24.384]){
     const x=(d<9?5.26:d<14?10.27:9.957)*s;
     m.cylinder(x,2.826,-d,.191,5.67,slate,metal,10);
     m.cylinder(x,.31,-d,.312,.62,lake,metal,10);
     m.cylinder(x,.638,-d,.324,.056,brass,metal,10);
     m.cylinder(x,5.189,-d,.252,.944,tan,metal,10);
     for(const y of [.156,4.855,5.21]){
       m.cylinder(x,y,-d,.32,.105,brass,metal,10);
       m.cylinder(x,y+.071,-d,.282,.032,lamp(ice,.9),light,10);
     }
     m.beam([x,4.326,-d],[x+1.364*s,5.691,-d],.152,.24,steel);
   }
   balustrade(m,c,4.965*s,-.337,4.965*s,-6.816,loft);
   balustrade(m,c,4.965*s,-6.816,9.866*s,-6.816,loft);
   balustrade(m,c,9.866*s,-6.816,9.866*s,-last,loft);
   balustrade(m,c,5.238*s,-25.59,5.238*s,-22.06,loft);
   m.box(4.838*s,5.896,-3.45,.105,.208,6.864,steel);
   m.box(4.787*s,5.92,-3.45,.052,.048,6.823,lamp(ice,1.85),light);
   m.box(9.734*s,5.888,-12.792,.118,.271,11.727,lake);
   m.box(9.666*s,5.827,-12.792,.058,.061,11.728,lamp(ice,1.42),light);

   const x=s*8.012;
   for(let i=0;i<nSteps;i++){
      const y=rise*(i+1),z=-first-i*run;
      m.box(x,y-.128,z-run*.5,2.864,.256,run+.007,night);
      m.box(x,y-.041,z-run*.5,2.892,.082,run+.014,tan,wood);
      g.box(x,y-.064,z+.013,2.88,.048,.036,lamp(cider,.94),light);
      g.box(x,y-.036,z+.014,2.423,.031,.032,brass);
      for(const j of S)g.box(x+1.241*j,y-.001,z+.016,.143,.019,.049,lamp(ice,1.238),guide);
   }
   for(let t of S){
     const X=x+t*1.455;
     m.beam([X,-.082,-first],[X,loft-.082,-last],.33,.16,steel);
     m.rail([X,.029,-first],[X,loft+.029,-last],.032,lamp(ice,1.576),light,6);
     for(let i=0;i<=nSteps;i+=2){
       const y=rise*i,z=-first-i*run;
       m.box(X,y+.603,z,.054,1.234,.068,brass);
       m.box(X,y+.154,z,.087,.283,.091,lake);
     }
     for(const [h,r,col,k]of [[.27,.021,steel,metal],[.936,.018,lamp(cider,1.06),light],[1.134,.051,brass,metal]]){
       m.rail([X,h,-first],[X,loft+h,-last],r,col,k,8);
     }
     c.q([X,.29,-first],[X,loft+.29,-last],[X,loft+1.104,-last],[X,1.104,-first],lake,glass);
   }
 }
 slab(-13.87,13.87,last,22.16);
 balustrade(m,c,-5.238,-22.06,5.238,-22.06,loft);
 balustrade(m,c,-6.506,-last-.054,6.506,-last-.054,loft);
 m.box(0,loft-.203,-last+.047,13.121,.331,.177,lake);
 m.box(0,loft-.319,-last+.146,13.12,.049,.064,lamp(ice,1.42),light);
 for(let j=-5;j<=5;j++){
   const x=j*2.29;
   m.box(x,5.61,-20.437,.212,.27,3.36,blue);
   m.box(x,5.462,-20.437,.076,.06,2.978,lamp(pearl,1.163),light);
 }
 add(m,'twin galleries and stairs',218);add(g,'stair lights',82);add(c,'balustrade glass',84,4);
}

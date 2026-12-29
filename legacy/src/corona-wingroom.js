// A resident builds a scale model of the copper ray seen from Meridian.
// Everything here is measured from the sill. The model hangs from one
// universal joint, so the wires turn with it and stay under the ceiling.
import {lit,sides,turn,metal,panel,oak,pebble,vents,opal,brass,dark,chrome,
        copper,warm,milk,ice,aqua,coal,slate} from './corona-frame.js';
import {wall,lantern,potted} from './corona-home.js';
const {sin,cos}=Math;
const teal=0x237780,cream=0xe8c9a3,berry=0x883c45,brick=0x94442a,
      midnight=0x1c2a40,denim=0x3a537a;

function ray({rail,face,drum,mid,fine,swing,h}){
 const x=0,z=2.107,pivot=h-.441;
 drum(x,h-.168,z,.314,.33,coal,vents,12);
 drum(x,h-.317,z,.244,.069,lit(warm,1.4),panel,12);
 drum(x,pivot+.054,z,.13,.179,brass,metal,10);
 swing(x,pivot,z,t=>.152*sin(.54*t+.762),()=>{
   const hub=[x,pivot,z];
   const Y=4.41;
   // The keel follows a swept foil. The lit leading tube, ribs, spars and
   // faceted lower surface share endpoints even at the two tapered tips.
   for(const s of sides){
      function shape(u,v,side=1){
         const k=sin(u*Math.PI),m=sin(v*Math.PI);
         const a=Y+1.28*u-.866*k+.586-.677*u;
         const chord=2.01*(1-u**1.48)+.093;
         return [
           x+s*(.054+4.183*u+.211*m*k),
           a+v*(u-1)*1.53+.498*u**3+m*(.309+.122*side)*(1-u),
           z+1.154-1.34*u-.306*k-v*chord-.141*m*u
         ]
      }
      for(let i=0;i<10;i++){
        const u=i*.1,v=(i+1)*.1;
        rail(shape(u,0),shape(v,0),.136-.042*u,brass);
        rail(shape(u,1),shape(v,1),.071,copper);
        rail(shape(u,.05),shape(v,.05),.046,lit(milk,2.33),panel);
        for(let j=0;j<4;j++){
          const a=j/4,b=(j+1)/4;
          const hue=j===0?teal:j===3?brick:(i+j)%3?0xe19c46:cream;
          for(const side of sides){
             const P=(w,f)=>shape(w,f,side);
             face(P(u,a),P(v,a),P(v,b),P(u,b),side===1?hue:j===3?berry:j===0?teal:i%3===1?copper:brass,metal);
             mid(()=>rail(P(u,a),P(u,b),j===0?.079:.048,side===1?copper:brass))
          }
          if(i===9)face(shape(v,a),shape(v,b),shape(v,b,-1),shape(v,a,-1),brass);
          if(i===3||i===8)fine(()=>rail(shape(u,a,-1),shape(u,b,-1),.033,lit(warm,.988),panel))
        }
      }
      const underside=(u,v)=>{
         const [X,H,Z]=shape(u,v,-1);
         return [X,H-.047,Z+.04]
      };
      for(let k=0;k<10;k++){
         const a=k*.1,b=(k+1)*.1;
         rail(underside(a,.75),underside(b,.75),.049,lit(ice,1.314),panel);
         mid(()=>{
            for(let j=0;j<3;j++){
               rail(underside(a,j*.25),underside(a,(j+1)*.25),.044,k%3?dark:copper);
            }
         })
      }
      rail(hub,shape(.7,0),.023,copper);
      rail(hub,shape(.4,.7),.024,brass);
      rail([0,Y-.51,z-.733],shape(.585,.86,-1),.064,lit(ice,.911),panel);
      const eye=.399*s;
      drum(eye,Y+.579,z+.958,.127,.142,dark,pebble,9);
      drum(eye,Y+.659,z+.958,.072,.041,lit(aqua,2.26),panel,9);
      rail([eye*.74,Y+.496,z+1.165],[eye*1.13,Y+.521,z+1.25],.172,0x233339);
      rail([eye*.81,Y+.519,z+1.246],[eye*1.063,Y+.533,z+1.315],.082,lit(aqua,2.03),panel);
      const nose=[s*.353,Y+.391,z+1.068];
      const tip=[s*.639,Y+.73,z+1.532];
      face(nose,tip,[s*.257,Y+.846,z+1.499],[s*.15,Y+.491,z+1.066],brass);
      rail(nose,tip,.059,copper)
   }
   // Elliptical centre sections run right through the joined wings.
   const stations=[
     [1.306,4.988,.038,.074],[1.117,4.902,.486,.197],
     [.741,4.82,.584,.37],[.14,4.541,.503,.342],
     [-.48,4.118,.27,.226],[-.929,3.59,.112,.129],
     [-1.201,3.269,.067,.092],[-1.288,2.718,.044,.056],
     [-1.043,2.316,.069,.071]
   ];
   const at=([d,y,r,H],i)=>[x+r*cos(turn*i/10),y+H*sin(turn*i/10),z+d];
   for(let i=1;i<stations.length;i++){
     const a=stations[i-1],b=stations[i];
     for(let j=0;j<10;j++){
       face(at(a,j),at(a,j+1),at(b,j+1),at(b,j),
         j===2&&i<6?lit(ice,1.32):i>5?copper:j<5?teal:j===7?cream:copper,j===2&&i<6?panel:metal);
       if(i<6)mid(()=>rail(at(b,j),at(b,j+1),.034,brass))
     }
   }
   rail(hub,[0,5.034,3.087],.039,brass);
   const [d,y]=stations.at(-1);
   drum(0,y,z+d,.112,.174,lit(warm,1.622),panel,10);
 })
}

export function wingroom(F){
 const {w,h,r,light,box,rail,drum,occupant,mid,fine,shade}=F;
 light(-3.634,2.328,1.872,warm,4.24,3.249);
 light(4.052,2.62,1.527,warm,4.181,3.163);
 light(-.12,4.28,3.642,milk,5.04,1.581);
 light(-.6,5.806,.452,aqua,4.317,1.774);
 light(1.33,1.583,2.781,ice,2.733,1.614);
 wall(F,midnight,0x704235);
 // Bent brass hanging track. A measuring scale and exposed conduit run
 // across the back wall, behind the drawing board and wing moulds.
 box(0,h-.153,2.107,w-.32,.249,.315,slate,vents);
 for(const s of sides){
    const x=(r-.861)*s;
    box(x,3.237,.42,.886,6.343,.538,dark,oak);
    lantern(F,x,3.804,2.282,milk,.371,2.18);
    for(let k=0;k<7;k++){
      const y=.224+k*.938;
      box(x,y,.588,.964,.116,.728,copper,oak);
      if(k<6){
        const length=k%2?3:4;
        mid(()=>{
          for(let i=0;i<length;i++){
             const u=x+(i-(length-1)/2)*.201,m=.473+.205*sin(i*3.77+1.832*k);
             box(u,y+.062+.5*m,.817,.17,m,.338,[cream,brick,teal,denim][(i+k)%4],pebble);
             fine(()=>box(u,y+.164,.996,.119,.05,.024,cream))
          }
        })
      }
    }
    box(s*4.428,3.423,.41,.108,6.579,.124,brass);
    box(s*4.336,3.431,.333,.051,6.542,.069,lit(warm,1.4),panel);
    potted(F,(r-.986)*s,0,2.99,.964,teal)
 }
 for(let i=0;i<29;i++){
    const x=(i-14)*.281;
    mid(()=>box(x,2.069,.251,.044,i%5===4?.387:.164,.082,i%5===4?lit(warm,1.12):brass,i%5===4?panel:metal))
 }
 // A maple bench, storage drawers, cut ribs and a partly assembled fin.
 const X=-.19;
 box(X,.944,1.381,7.792,.158,1.136,0xb57546,oak);
 box(X,.819,1.81,7.764,.191,.148,copper);
 box(X,.804,1.899,7.52,.046,.038,lit(warm,.879),panel);
 shade(X,1.413,4.36,.945,.841);
 for(const s of sides){
    const x=X+s*3.121;
    box(x,.418,1.385,1.285,.827,1.024,dark,oak);
    for(let k=0;k<3;k++){
       box(x,.173+k*.235,1.924,1.183,.208,.062,0x975235,oak);
       mid(()=>box(x,.2+k*.235,1.979,.417,.054,.083,brass))
    }
    const u=x-s*.201;
    drum(u,1.042,1.345,.166,.082,brass);
    rail([u,1.067,1.345],[u+s*.286,1.68,1.042],.053,brass);
    rail([u+s*.286,1.68,1.042],[u-s*.241,1.763,1.398],.054,brass);
    drum(u-s*.241,1.715,1.398,.224,.178,teal,metal,9,.66);
    drum(u-s*.241,1.614,1.398,.196,.045,lit(milk,2.331),panel,10)
 }
 box(.23,1.043,1.429,2.112,.029,.911,cream,pebble);
 fine(()=>{
   for(const s of sides){
      const edge=[[0,1.11],[.18,1.133],[.42,1.221],[.617,1.392],[.887,1.591],[.476,1.534],[.173,1.569],[0,1.711]];
      for(let k=1;k<edge.length;k++){
         const line=([x,z])=>[.238+s*x,1.061,z];
         rail(line(edge[k-1]),line(edge[k]),.012,midnight)
      }
      rail([.236,1.062,1.211],[.239+s*.596,1.062,1.411],.009,slate)
   }
   rail([.876,1.087,1.066],[1.147,1.087,1.358],.028,teal);
   box(.211,1.073,1.826,1.837,.026,.058,chrome)
 });
 for(let j=0;j<7;j++){
   const x=1.452+j*.126;
   rail([x,1.032,.973],[x,1.143+.037*j,1.369],.064,j%2?copper:brass);
   rail([x,1.143+.037*j,1.369],[x,1.067,1.816],.038,brass)
 }
 for(let k=0;k<3;k++){
   const u=-1.521-k*.267;
   drum(u,1.044,1.409,.106,.043,copper,metal,8);
   drum(u,1.16,1.409,.078,.2,[teal,berry,denim][k],pebble,10);
   drum(u,1.257,1.409,.106,.046,cream,oak,8)
 }
 shade(1.914,2.721,.632,.489);
 occupant('Bay · wings',5,1.914,2.721,-2.067,0,null,true);
 ray(F)
}

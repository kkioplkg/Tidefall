// The same curtain-wall setting out is used for the laminated glass,
// apartment floor plates, the city seen through the glass and the distant LOD.
// Facade coordinates grow along the face. One UV unit is one room.
import {sides,chord,frame,slate} from './mesh.js';
import {road,meridian} from './layout.js';
export const storey=4.016, datum=road+309.744;
export const gardenFloor=datum+29*storey, gardenX=meridian.x+12.08, gardenZ=meridian.z+30.72;
export const benchX=4.293, benchZ=6.59;
export const galleryStep=5.541, galleryDatum=road+11.925;
const steel=0x748087, pearl=0xb1b5b1, inside=0x323c45;
const {round,max,min}=Math;

// Codes 75 / 76 are ordinary and civic bays. 77 / 78 are transparent
// glazing in front of fully modelled interiors. 79 is the neutral mullion.
export function lite(g,f,step,l,r,lo,hi,code,seed,y0=datum,pitch=storey,address=0){
 if(r-l<.0001||hi-lo<.0001)return;
 const at=(s,y)=>f.p(s*step,y);
 g.polygon([at(l,lo),at(l,hi),at(r,hi),at(r,lo)],0x455366,code,seed,
   [[address+l,(lo-y0)/pitch],[address+l,(hi-y0)/pitch],[address+r,(hi-y0)/pitch],[address+r,(lo-y0)/pitch]])
}

// Only the front and rear of the broad residential shaft have furnished
// cut-outs. Their sides align with the piers, without an exception to the grid.
function courses(side,n){
 if(side===4)return [[0,3,0,4,12],[n-3,n,0,4,0]];
 if(side===0)return [[1,4,0,2,24]];
 return []
}
export function curtain(g,d,loop,lo,hi,key,{flats=null,thin=false,garden=false}={}){
 for(const [a,b,side] of sides(loop)){
    const f=chord(a,b),w=f.len,n=max(1,round(w/7.824)),step=w/n;
    const paint=(l,r,L,H)=>lite(g,f,step,l,r,L,H,75,32*(key*8+side+1)+step);
    let left=0;
    if(flats)for(const [l,r,first,rows,base] of courses(side,n)){
       const y=datum+first*storey,t=y+rows*storey;
       paint(left,l,lo,hi);
       paint(l,r,lo,y);paint(l,r,t,hi);
       for(let k=0;k<rows;k++)for(let j=l;j<r;j++){
          // Furniture's positive local Z always points out of the building.
          const F=frame(...f.at(step*(j+.5)),f.a+Math.PI);
          const id=base+k*(r-l)+(side===4?r-1-j:j-l);
          flats.push({id,F,Y:y+k*storey,width:step,side,column:j,level:first+k})
       }
       left=r
    }
    if(garden&&side===4){
       // Two courses of fixed, clear glass for the public garden only.
       paint(0,n,lo,gardenFloor);
       paint(0,n,gardenFloor+2*storey,hi)
    }else paint(left,n,lo,hi);
    // Joint lines continue across both types of window. No gilded stripes
    // between the flats. Only corners cast a deep vertical shadow.
    const column=(t,depth,width,projection,col,G=g)=>
       G.box(...f.p(t,(lo+hi)/2,-depth),width,hi-lo,projection,col,79,f.a);
    for(let i=0;i<=n;i++){
       const joint=i*step,corner=i===0||i===n;
       const major=corner||i%3===0;
       const width=thin?.192:corner?.487:major?.364:.205;
       const deep=thin?.218:corner?.77:major?.493:.298;
       column(joint,deep*.385,width,deep,major?steel:0x5c6870);
       if(major){
          column(joint,deep*.871,width*.858,.069,corner?pearl:0x9ea7a7);
          column(joint-width*.295,deep*.919,width*.164,.067,inside,d);
          if(corner&&w>7)column(joint+.124,deep*.942,.046,.069,0xc9ac7d,d)
       }
       if(i===n)break;
       if(step>3.9){
          for(const k of [1,2])column(joint+step*k/3,.055,.071,.15,0x5b6970,d)
       }
    }
    // A slim extruded drip edge on every third spandrel. The other
    // shadow gaps are the same dimensions in the window shader.
    const first=datum+Math.ceil((lo-datum)/(3*storey))*3*storey;
    if(w>6.5)for(let y=first;y<hi-.08;y+=3*storey){
       if(garden&&side===4&&y>gardenFloor+.1&&y<gardenFloor+2*storey-.1)continue;
       d.beam(f.at(0,-.069),f.at(w,-.069),y-.087,.068,.192,0x637078,79)
    }
    g.beam(f.at(0,-.037),f.at(w,-.037),hi-.089,.178,.211,inside,79)
 }
 g.cap(loop,hi,0x555b5c,slate);
 if(lo>road+.09)g.cap(loop,lo,0x394349,0,0,true)
}


// At the bend the public reading room and the conservatory share a
// clerestory. Cut directly around the rough opening. Window addresses
// outside it keep their original panel coordinates and hours.
export const civicBays=[
 [2,13,16,0,0],[2,9,12,1,1],[2,13,16,2,2],
 [3,0,3,0,1],[3,0,3,1,0],[3,0,3,2,2],
 [4,0,3,0,0],[4,0,3,1,2],[4,3,6,0,1],
 [4,15,18,0,2],[4,18,21,0,0]
];
function backWall(g,f,n,index,low,high){
 const row=civicBays.filter(r=>r[0]===index),step=f.len/n;
 const issue=(a,b,y,h)=>{
    if(b-a<.002||h-y<.002)return;
    lite(g,f,step,a/step,b/step,y,h,76,32*(93+index)+step,galleryDatum,galleryStep)
 };
 if(!row.length){issue(0,f.len,low,high);return}
 const rows=4;
 for(let k=0;k<rows;k++){
    const y=low+k*galleryStep,h=y+galleryStep;
    let start=0;
    for(const [,j,l,t]of row){
       if(t!==k)continue;
       const a=j*step+.21,b=l*step-.21;
       issue(start,a,y,h);
       issue(a,b,y,y+.286);
       issue(a,b,h-.298,h);start=b
    }
    issue(start,f.len,y,h)
 }
 issue(0,f.len,low+rows*galleryStep,high)
}

// The civic street has a 6.2 m masonry rhythm. Continue the piers to
// the public roof, with a narrow hollow shadow behind each bronze fin.
export function cityLoggia(g,d,podium){
 const low=galleryDatum,high=road+38.972,stone=0xb7ada1,tan=0x898780,pearl=0xcfc8b9;
 const sill=0x524e47,edge=0xb59e77,slat=0x807566,shadow=0x343538,vert=0x465657;
 for(const [a,b,index]of sides(podium)){
    const f=chord(a,b),w=f.len,n=Math.max(1,Math.round(w/6.21)),step=w/n,mid=n/2;
    backWall(g,f,n,index,low,high+.022);
    const pier=(t,r,L,H,width,depth,color,k=49,G=g,v=0)=>G.box(...f.p(t,(H+L)*.5,-r),width,H-L,depth,color,k,f.a,v);
    const beam=(l,r,z,y,h,depth,c,k=49,G=g)=>G.beam(f.at(l,-z),f.at(r,-z),y,h,depth,c,k);
    const front=index===4,curve=w<24;
    for(let j=0;j<=n;j++){
       const at=j*step;
       const heavy=curve?j!==1:front||index===0?(j%3===0||j===10||j===11):j%2===0;
       const reach=heavy?1.07:.681,width=heavy?.854:.311;
       pier(at,reach*.413,low-.082,high,width,reach,heavy?stone:tan,25);
       pier(at,reach*.88,low+.361,high-.226,width*.77,.193,heavy?pearl:slat,heavy?25:48);
       pier(at,reach*.97,low+.947,high-.409,width*.302,.198,sill,49,d);
       if(heavy){
          pier(at,reach,low+.771,high-.407,width*.157,.243,edge,48);
          pier(at,reach*.588,low-.395,low+.655,width+.295,reach+.103,stone,25);
          pier(at,reach*.58,high-1.225,high+.013,width+.108,reach+.126,stone,25);
          for(let sign of [-1,1]){
             pier(at+sign*.258,reach*.992,low+.766,high-1.026,.068,.176,edge,48,d);
             pier(at+sign*.322,reach*.99,low+.615,high-1.119,.056,.134,shadow,49,d)
          }
          for(let f=1;f<=4;f++)pier(at,reach*.92,low+f*galleryStep-.095,low+f*galleryStep+.021,width*.859,.264,tan,25,d)
       }
       if(j===n)break;
       for(let f=1;f<3;f++){
          const X=at+f*step/3;
          pier(X,.173,low+.29,high-.27,.077,.297,shadow,49);
          pier(X,.36,low+.29,high-.27,.041,.073,edge,79,d)
       }
    }
    for(let f=1;f<=4;f++){
       const y=low+f*galleryStep;
       beam(-.066,w+.066,.199,y-.006,.403,.609,shadow,49);
       beam(0,w,.454,y-.138,.092,.241,slat,48,d);
       beam(0,w,.419,y+.052,.144,.54,tan,25);
       beam(0,w,.162,y+.778,.068,.311,vert,49,d)
    }
    beam(0,w,.733,low+.238,.409,1.667,stone,25);
    beam(0,w,1.569,low+.368,.079,.131,edge,48);
    beam(0,w,.366,high-.796,1.769,.981,shadow,49);
    for(let l=0;l<5;l++)beam(0,w,.924,high-1.46+l*.243,.091,.138,l%2?slat:tan,48,d);
    beam(0,w,1.592,high-.259,.292,1.063,pearl,25);
    beam(0,w,1.824,high-.45,.107,.469,sill,49)
 }
}

import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

// Start on the footbridge. Both routes stay on the inside bank until
// the south corner. The plates are fixed to the existing balustrade.
const route=[
 [[-348.5,-790],[-341.43,-790],[-340.676,-788.78],[-340.278,-781.5],[-340.167,-752.14],
  [-340.076,-714.23],[-338.676,-707.93],[-335.761,-704.069],[-331.529,-702.306],[-325.17,-699.82]],
 [[51.5,-790],[45.818,-790],[45.468,-788.68],[45.445,-782.318],[45.514,-747.58],
  [45.388,-714.11],[44.27,-709.71],[40.64,-705.72],[35.331,-703.314],[28.116,-699.711]]
];
const rust=0x9d4331,pine=0x246564;
function plate(h,id,x,z,H,w,a,c,metalwork,arrow){
    const high=.25*w,L=high*.493;
    const X=x+L*cos(a)*.894,Z=z-L*sin(a)*.894;
    sign(h,id,X,y+H,Z,w,a,1.778,ink,metalwork);
    h.place(x,y+H,z,a,()=>{
       const k=-w*.5-.116;
       h.box(k,0,-.084,high*.963,high+.167,.202,metalwork,grate);
       h.box(k,0,.021,high*.881,high,.026,ink,metal);
       const u=sin(arrow),v=cos(arrow),dot=(r,b=0)=>[k+L*(u*r+v*b),L*(v*r-u*b),.052];
       h.trim(dot(-.639),dot(.645),.073,lit(c,2.327),light);
       for(const s of either)h.trim(dot(.661),dot(.023,s*.581),.065,lit(c,2.137),light)
    })
}
function bank(kit,h,d,i){
  const {x,z,w}=channels[i];
  const s=i?-1:1,rail=x+w*.5*s,tone=i?0x7dffd3:0xffa965,paint=i?pine:rust;
  const id=i?'receipt':'evidence',title=i?'garden':'dock';
  const pass=i?'walkE':'bridgeW';
  const edge=-790+bridgeHalf;
  // The north face of the sign points east on the west canal, west on
  // the east canal. A second face names the bridge on the return journey.
  for(const a of either){
     const u=x+a*1.478;
     h.cylinder(u,y+1.849,edge,.086,1.714,paint,metal,8);
     d.cylinder(u,y+1.423,edge,.097,.192,brass,metal,8);
     d.cylinder(u,y+2.638,edge,.12,.134,lit(tone,1.947),light,8)
  }
  h.box(x,y+2.044,edge,3.632,.904,.14,iron);
  plate(h,id,x,edge-.241,2.045,2.74,PI,tone,paint,-s*PI*.5);
  sign(h,pass,x,y+2.044,edge+.229,3.263,0,1.632,ink,paint);
  kit.pool(x,edge-1,tone,6.434,4.443,.617);
  for(const [k,Z] of [-779.181,-744.922,-713.98].entries()){
     if(i&&k===1)continue; // east bank has an extra crossing here
     const tall=k!==1,top=tall?4.59:3.713,post=rail;
     h.cylinder(post,y+top*.5,Z,.121,top,paint,metal,8);
     h.cylinder(post,y+1.472,Z,.156,.371,iron,grate,10);
     for(const u of [1.292,1.65,3.05]){
       d.cylinder(post,y+u,Z,.171,.044,brass,metal,8)
     }
     d.cylinder(post,y+top+.151,Z,.128,.318,lit(tone,1.37),light,8);
     h.trim([post,y+top-1.412,Z],[post+s*1.341,y+top-.084,Z],.125,paint);
     h.box(post+s*(tall?1.962:1.08),y+top,Z,tall?4.514:2.49,.241,.208,paint);
     d.lamp(post+s*(tall?2.94:1.33),y+top-.117,Z,tall?2.381:1.855,.068,.155,tone,1.614);
     if(tall){
        const X=rail+s*2.462;
        for(const u of either)d.cylinder(X+u*1.137,y+4.36,Z,.036,.35,copper,metal,7);
        plate(h,k?id:title,X,Z-.159,3.804,2.778,PI,tone,paint,k?-s*PI*.296:0);
        sign(h,k?pass:i?'laneE':'laneW',X,y+3.807,Z+.189,3.477,0,1.594,ink,paint);
        h.box(X,y+3.804,Z,3.538,.847,.118,iron)
     }
     kit.pool(post+2.073*s,Z,tone,6.23,7.13,.751)
  }
  // Brushed ceramic strips. A repeating pair of low studs can be followed
  // even with map, compass and text hidden. No collision volume on the path.
  const trail=route[i];
  for(let m=1;m<trail.length;m++){
    const A=trail[m-1],B=trail[m],dx=B[0]-A[0],dz=B[1]-A[1],len=hypot(dx,dz);
    const point=(t,u=0)=>[A[0]+(dx*t-dz*u)/len,A[1]+(dz*t+dx*u)/len];
    const level=m===1?.144:.044;
    if(m!==1)h.strip(A,B,y+.009,.027,.142,paint);
    const N=Math.max(1,Math.ceil(len/(m===1?2.18:5.59)));
    for(let j=0;j<N;j++){
       const u=(j+.438)*len/N;
       if(m>=4&&m<6||len>3){
          for(const side of either){
             d.strip(point(u-.42,.276*side),point(u-.04),y+level,.029,.077,lit(tone,1.184),light);
             d.strip(point(u+.043,.276*side),point(u+.412),y+level,.029,.074,lit(ivory,.91),light)
          }
          if(m>1&&m!==trail.length-1&&j%2===0)kit.pool(...point(u),tone,2.47,2.3,.264)
       }
    }
  }
}
export function bankSigns(kit){
 const h=new Press(),d=new Press();
 bank(kit,h,d,0);bank(kit,h,d,1);
 kit.add(h,'Basins · rail signs',258);
 kit.add(d,'Basins · waylights',125)
}

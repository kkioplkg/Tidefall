// Give the old painted line of office blocks actual parcels on the
// hillside. Keep its lateral spacing and its seed, stagger the foundations
// in depth and leave a saddle in the sightline of the Starmere islands.
const {sin,min,max,abs,exp}=Math;
const bell=(x,c,w)=>exp(-(((x-c)/w)**2));
const cut=(x,a,b)=>min(1,max(0,(x-a)/(b-a)));
export function ridgePlan(){
 const streets=[],occupied=[
     // Surveyed returns of the west exchange and the small pearl spire.
     {x:-549,z:-1020,w:79,d:64},{x:-182,z:-1020,w:38,d:38}
 ];
 function parcel(hull){
    const j=streets.length,back=hull.slice(4).reverse(),front=hull.slice(0,4);
    const A=front[0].hi,B=front[3].hi,T=back[0].hi;
    const w=B[0]-A[0],d=A[2]-T[2],x=(A[0]+B[0])*.5;
    const origin=(A[2]+T[2])*.5,tall=max(...front.map(v=>v.hi[1]));
    const salt=sin(j*37.12+.52),style=(17*j+3)%7;
    let z=min(-1017,origin);
    for(let i=0;i<54;i++){
       if(!occupied.some(k=>abs(x-k.x)<(w+k.w)*.5+4.1&&abs(z-k.z)<(d+k.d)*.5+6.1))break;
       z-=7.38
    }
    occupied.push({x,z,w,d});
    const offset=z-origin;
    const shoulder=1-.751*bell(x,-201,71)-.358*bell(x,-611,52);
    const mass=.763+.182*salt+.043*sin(2.43*j);
    const lead=j>=97;
    const root=max(22.4,tall*shoulder*(lead?.983:mass));
    const H=root+cut(root,35,102)*(style===3?16.28:style===5?10.5:1.27);
    // All front and rear posts share their ground coordinates at every
    // storey. A pitched parapet or stepped penthouse breaks the slab roof.
    for(let i=0;i<4;i++){
       const u=(front[i].hi[0]-A[0])/w;
       let roof;
       if(style===1)roof=.2+.8*u;
       else if(style===3)roof=i===2?0:i===3?.89:1-u*.37;
       else if(style===4)roof=i<=1?0:i===2?.745:1;
       else if(style===6)roof=1-u;
       else roof=.076;
       for(const v of [front[i],back[i]]){
          v.lo[0]=v.hi[0]=front[i].hi[0];
          v.lo[2]+=offset;v.hi[2]+=offset;
          v.hi[1]=H-min(w*.571,H*.186,23)*roof;
          v.light*=lead?.92:.72;
          v.fac*=.89;
          if(H>61&&j%4===1){
             const y=H*(.53+.057*(j%4));
             v.rails=[y,j%3?y+2.7:-100,style===2?H*.387:-100,-100];
          }
       }
    }
    streets.push({j,x,z,w,d,H,style,ridge:front.map(p=>p.hi),back:back.map(p=>p.hi)})
 }
 return {streets,parcel}
}

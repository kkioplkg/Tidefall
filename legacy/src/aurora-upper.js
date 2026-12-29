// Across the river, the upper floors are a single silhouette. From the
// bridge their job is to separate into cornices, rooms and small balconies.
import {balconies} from './aurora-balconies.js';
import {random} from './sky.js';
import {hotelMaterial,plaster,linen,bulb,glazing,ashlar,brass,oak,lacquer} from './aurora-upper-material.js';
const {sin,cos,hypot,min}=Math;
const bronze=0x705240,stone=0x9c8369,graphite=0x283136,gold=0xc79968,glass=0x94b2ba;
const drapes=[0xb58b61,0x345154,0x556469,0xaf7054,0x927059,0x6a4243,0xddbb86,0x586c5e];
const walls=[0xd6b390,0xd5c3a5,0xcaac8d,0xbea17a,0xdac4a7,0xc2976b];

function aspect(log,key,x,y,z,mat){
 return {
   box:(a,h,d,w,v,l,c,m=mat,rot)=>log.box(x+a,y+h,z+d,w,v,l,c,m,key,rot),
   cyl:(a,h,d,r,v,c,m=mat,R=r,n=9)=>log.cyl(x+a,y+h,z+d,r,v,c,m,key,R,n),
   rod:(a,b,r,c,m=mat,n=6)=>log.rod([a[0]+x,a[1]+y,a[2]+z],[b[0]+x,b[1]+y,b[2]+z],r,c,m,key,n),
   ball:(a,h,d,r,c,m=mat,n=7)=>log.ball(x+a,y+h,z+d,r,c,m,key,n)
 }
}

function furnish(b,q,r,side,accent,powered){
 const {w,h,i,j,k}=q,edge=w*.5,room=walls[~~(r()*walls.length)];
 // Convex bay linings. Back wall slightly darker than the window reveals.
 b.box(0,h*.433,-1.428,w+.058,h+.483,.058,room);
 b.box(0,h+.019,-.727,w,.053,1.443,0xffdfbf);
 b.box(0,-.222,-.726,w,.053,1.437,0x66463d);
 for(const s of [-1,1])b.box(s*(edge+.012),h*.441,-.764,.038,h+.369,1.322,room);
 // Portrait, shelf or books on a walnut ledge.
 const x=-side*.22*w;
 if((k+2*j+3*i)%3===1){
    for(const v of [.563,.904,1.231]){
       b.box(x,v,-1.26,.575,.031,.245,0x57332a);
       for(let m=0;m<6;m++){
          const book=.164+.126*r();
          b.box(x-.223+m*.082,v+.011+book*.5,-1.244,.069,book,.15,drapes[~~(8*r())])
       }
    }
 }else{
    b.box(x,1.044,-1.355,.521,.693,.052,0x573d26);
    b.box(x,1.044,-1.313,.463,.625,.045,0xe5bf86);
    b.box(x,1.058,-1.282,.393,.487,.024,accent);
    if(i%3!==2)b.box(x,1.006,-1.261,.397,.092,.012,0x896049)
 }
 b.box(0,.381,-.865,w*.93,.071,.474,0x694229,lacquer);
 b.box(0,.047,-.867,w*.87,.612,.358,0x81583c);
 b.box(0,.221,-.673,w*.81,.13,.041,0x543126);
 if(powered||r()>.39){
   const a=side*.236*w;
   const style=(3*i+2*j+k)%5;
   if(style===1){
     b.cyl(-.046,(h+1.26)*.5,-.881,.011,h-1.26,0x37281c,lacquer);
     b.cyl(-.046,1.241,-.881,.246,.106,0x834c2b,lacquer,.071,12);
     b.cyl(-.046,1.173,-.881,.151,.067,0xffe8b5,bulb,.204,12);
     for(let l=0;l<6;l++)b.box(a-.096+.031*sin(l*7),.437+.041*l,-.832,.316,.034,.28,drapes[l],linen)
   }else if(style===2){
     b.cyl(a,.439,-.701,.089,.065,0x6e523d,lacquer);
     b.cyl(a,.624,-.723,.092,.371,0xffda8a,bulb,.092,13);
     for(let v=0;v<4;v++)b.box(a-.356*side+v*.058,.525,-.715,.054,.21+.126*sin(j+v)**2,.153,drapes[v])
   }else if(style===3){
     b.cyl(a,.457,-.677,.113,.079,0x743824,lacquer);
     b.ball(a,.571,-.677,[.147,.152,.147],0xffebbd,bulb,9);
     b.cyl(-a,.58,-.85,.079,.316,0x255147,lacquer,.052,9);
     for(let m=0;m<5;m++){
        const tip=[-a+sin(m*2.13)*.156,1.062+.067*cos(m*7.71),-.822+.108*cos(m*2.13)];
        b.rod([-a,.651,-.85],tip,.012,0x4c5e31);
        b.ball(...tip,[.055,.047,.062],m%2?0xffac81:0xffd3a4)
     }
   }else{
     b.cyl(a,.437,-.707,.119,.042,0xc58850,lacquer);
     b.cyl(a,.618,-.707,.016,.36,0xdba35b,lacquer);
     b.cyl(a,.831,-.707,.168,.203,0xffdd8a,bulb,.103,12)
   }
 }else{
   b.cyl(x,.552,-.871,.098,.302,0x84403a,lacquer,.055);
   for(let k=0;k<5;k++){
      const tip=[x+.217*sin(k*5),.917+.176*r(),-.893+.143*cos(k*5)];
      b.rod([x,.651,-.871],tip,.013,0x465136);
      b.ball(...tip,[.062,.041,.056],k%2?0xefab79:0xf1cfad)
   }
 }
}

function drapery(b,q,r,sel,accent){
 const {w,h,i,j}=q,half=w*.5;
 for(const s of [-1,1]){
    const stop=sel>.76?.471:.107+.077*r();
    const length=stop*w;
    const n=sel>.76?9:4;
    for(let k=0;k<n;k++){
       const x=s*(half-(k+.5)*length/n);
       const fold=(k%2?1:-1);
       b.box(x,h*.481,-.341+fold*.013,length/n*1.217,h+.057,.091,
         accent,linen,[0,fold*.269,.011*fold])
    }
    b.box(s*(half-length),h*.481,-.305,.028,h+.031,.019,0xbd9562,linen)
 }
 if(sel<.354){
    // Some sashes still hold a rolled blind after sunset.
    const n=3+Math.floor(r()*13);
    for(let j=0;j<n;j++){
       b.box(0,h-.081-j*.073,-.266,w-.069,.078,.033,0xaa8056,linen,[.46,0,0])
    }
 }
}
function surround(b,detail,q,r){
 const {w,h,i,j,arch,k}=q;
 const half=.5*w;
 const c=(i+j)%3?bronze:graphite;
 const trim=i===2||i===4?0x866c57:stone;
 for(const s of [-1,1]){
    b.box(s*(half+.034),h*.5,.027,.109,h+.166,.142,trim);
    b.box(s*(half-.041),h*.5,-.074,.066,h,.113,c,oak);
    detail.box(s*(half+.068),h*.5,.11,.024,h+.143,.046,0xc2a880);
    for(const p of [.087,h-.111])detail.box(s*(half+.041),p,.065,.143,.144,.147,trim);
 }
 b.box(0,h+.047,.055,w+.289,.143,.167,trim);
 b.box(0,-.041,.123,w+.319,.132,.38,trim);
 b.box(0,-.121,.09,w+.18,.057,.237,0x664f43);
 if(arch){
    detail.box(0,h+.139,.127,w+.349,.063,.216,0xb69a71);
    detail.box(0,h+.056,.187,.146,.216,.145,0xc5a174);
    for(let s of [-1,1]){
       detail.box(.107*s,h+.064,.156,.054,.126,.12,trim,ashlar,[0,0,-s*.41])
    }
 }
 const rail=h*(arch?.733:.692);
 for(const y of [.066,rail,h-.046])b.box(0,y,-.053,w,.057,.076,c,oak);
 b.box(0,h*.5,-.046,.051,h,.079,c,oak);
 detail.box(0,rail+.013,.001,w-.046,.011,.019,gold,brass);
 if(i<4&&j%2===0)for(const s of [-1,1])detail.box(s*.183*w,(h+rail)*.5,-.044,.027,h-rail,.06,c,oak);
 if((j+i+3*k)%4===2){
    const s=k%2?-1:1;
    // Two raised bottom sashes, slightly different amounts of opening.
    detail.box(0,.46+r()*.31,-.016,w-.07,.061,.095,c,oak);
    detail.box(s*.084,.346,.019,.084,.047,.067,gold,brass)
 }
}
export function lodgings(group,kit,city){
 const {rooms,bays}=city.riverHotel,ledger=[];
 const fabric=kit.batch(),frame=kit.batch(),trim=kit.batch(),glasswork=kit.batch();
 const balcony=kit.batch(),flora=kit.batch();
 for(const [n,q] of rooms.entries()){
    const {x,y,z,w,h,i,j,k,lit}=q,r=random(9017+37*n);
    const peak=lit>1?min(1.36,.372*lit):lit>.22?.553:lit*.39;
    const side=r()<.5?1:-1;
    const morning=r()<.32?.651:r()*.035,noon=r()<.164?.238:.004;
    const early=r()<.517?.891*peak:r()<.157?.89:.024;
    const late=r()<.231?.673*peak:r()<.084?.487:.018;
    ledger.push(x,y,z,w, morning,noon,early,late, peak,r(),h,side);
    const far=aspect(fabric,n,x,y,z,plaster),b=aspect(frame,n,x,y,z,ashlar);
    const a=aspect(trim,n,x,y,z,ashlar);
    const accent=drapes[~~(r()*drapes.length)];
    furnish(far,q,r,side,accent,peak>.29);
    drapery(far,q,r,r()*(peak>.23?.813:1.21),accent);
    surround(b,a,q,r);
    if(r()>.146)glasswork.box(x,y+h*.5,z-.117,w-.04,h-.067,.012,glass,glazing,n)
 }
 balconies(balcony,flora,rooms,bays);
 const [material,reflection]=hotelMaterial(kit,city,ledger);
 const garden=flora.end('Terracotta tubs, nasturtiums and trailing geraniums',material);
 const edge=balcony.end('Brass galleries facing the inlet',material);
 const roomsMesh=fabric.end('AURORA / upstairs furnished rooms',material);
 const sashes=frame.end('Stone surrounds and wood sashes',material);
 const fine=trim.end('Cornices, locks and mullions',material);
 const lights=glasswork.end('Cylinder glass',reflection);
 return (camera,p,y,t)=>{
    const d=hypot(p.x,p.z-2,y-9)*(camera.userData.lodScale||1);
    roomsMesh.visible=sashes.visible=p.z> -2.41;
    lights.visible=p.z>-.161&&d<137;
    fine.visible=p.z>-.5&&d<92;
    edge.visible=p.z> -3&&d<148;
    garden.visible=p.z> -3&&d<94
 }
}

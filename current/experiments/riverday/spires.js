import {Draw,belt,frame,linear,oct,solid,edgeLoop,expand,sides,chord,rng,glass,bronze,glow,plant,beacon,mix,slate} from './mesh.js';
import {road,meridian as M,banks} from './layout.js';
import {panel,hull,rail,garden,chimney,floorplate,gilt,bronzed,trim,dark,iron,stone,champagne,copper} from './spirekit.js';
import {opening,frontage} from './porches.js';
import {meridian} from './meridian.js';
import {formia} from './formia.js';
const {PI,sin,cos,round,max,min,abs}=Math;
const base=road-.12;
// x,z, plan, total height above water, orientation, architectural family,
// and identity. Negative x is left from the old town. The eastward steps
// leave the tall blue atrium clear of the copper shaft.
export const fore=[
 [-258.74,-887.24,27.23,37.83,211.41,-.217,2,'Sapphire'],
 [-207,-941,44.2,49.8,185.12,.196,4,'The Lyric'],
 [-181.44,-1033.91,39.1,42.03,121.27,.067,3,'Elms'],
 [-448.17,-1099.6,24.79,29.06,369.6,.031,1,'Beacon'],
 [-548.77,-1235.4,42.27,57.1,253.3,.159,4,'Tideglass'],
 [-477.9,-1157.44,24.2,33.6,149.27,.36,6,'Vitre'],
 [-610.271,-1376.04,36.136,49.706,117.51,.21,7,'Helm'],
 [-422.937,-1011.33,30.377,34.877,121,0.622,6,'Dune'],
 [-476.71,-1069.61,26.33,28.167,74.713,0.571,5,'Pale Quay'],
 [-351.76,-936.69,28.178,30.77,78.96,.12,5,'Gibson'],
 [-198.71,-801.13,43.065,27.82,70.251,-.154,7,'Castor'],
 [-149.449,-968.32,32.62,38.7,95.1,.195,6,'Vincent'],
 [-242.98,-1019.2,33.716,49.788,229.1,-.075,3,'Partita'],
 [-109.88,-1127.22,31.48,45.91,108.13,-.279,7,'Formia'],
 [-124.61,-1218.42,39.5,36.618,137.9,.172,4,'Acorn'],
 [-356.103,-986.09,32.9,41.041,117.427,-.146,6,'Indigo'],
 [-280.12,-1059.77,25.36,34.49,93.475,0.126,5,'Keswick'],
 [-52.293,-1201,29.924,54.43,116.682,-.08,3,'Galleria'],
 [-241.314,-1323.14,35.816,47.951,161.78,.119,5,'Quill'],
 [-182.347,-1297.36,31.08,41.19,103.724,.079,7,'Oriole'],
 [-297.85,-1363.84,35.973,41.108,263.684,.182,4,'Harrier'],
 [-465.157,-1336.83,41.412,33.71,179.32,.257,6,'West Court'],
 [-544.836,-1437.366,34.626,43.775,146.713,.356,4,'Hibernia'],
 [-493.72,-1280.261,26.119,32.239,116.696,.136,5,'Tiller'],
 [-375.314,-1386.163,42.418,39.477,202.21,.089,3,'Fjord'],
 [-650.738,-1445.082,54.139,45.39,321.27,0.487,4,'Pelican'],
 [-591.92,-1322.33,27.103,36.261,220.677,0.414,6,'Ellis'],
 [-721.437,-1577.349,27.194,47.563,184.112,.318,1,'Channel'],
 [-565.135,-1584.311,37.744,38.623,149.622,.257,3,'Low Light'],
 [-132.09,-1326.67,34.088,33.834,110.34,.242,7,'Calais'],
 [-55.32,-1280.363,30.658,41.71,85.39,.096,5,'Lynx']
];
function cooling(g,P,H,style,r){
 const B=expand(P,.928);
 solid(g,B,H-1.23,H+.22,iron,49,0x585b60);
 const [x,z]=P[0];
 g.stick(x,H+.023,z,3.966,.112,iron,49,6,.069);
 g.stick(x,H+3.93,z,.55,.277,linear(0xff4932,3.24),beacon,6,.226)
}
function tower(p,g,d,q,id,solids){
 const [x,z,w,D,H,a,k,name]=q;
 const random=rng(7815+4321*id);
 const F=frame(x,z,a);
 const loop=(m,j=0,v=0,shape=0,corner=.117)=>hull(...F.at(j,v),w*m,D*m,w*corner*m,a,shape);
 const bank=k===1,blue=k===2,home=k===3||k===7,blade=k===4,quiet=k===6;
 const drum=name==='Pelican',signal=name==='The Lyric';
  const shape=drum?3:bank?0:blue||name==='The Oriole'?2:k===4?1:k===6?4:k===3?3:0;
 const baseH=road+min(H*.173,14.723+random()*10.284);
 const B=loop(1.121,0,0,0,.071);
 const portal=frontage(name)?opening(x,z,w,D,a,name):null;
 const homes=name==='Formia'?formia(p,g,d,solids):null;
 if(homes)homes.plinth(B,base,baseH);
 else panel(g,d,B,portal?road+portal.h-.084:base,baseH-.298,{style:5,metal:0x907f65,seed:481+id,projection:1.253,primary:1.063,spacing:6.338,fascia:1.511,storey:4.75});
 floorplate(g,B,baseH-.526,.714,1.032);
 solids.push({P:B,low:base,id:name,height:baseH,opening:portal});
 const parts=drum?[[baseH,H*.526,1],[H*.526,H*.783,.837],[H*.783,H*.889,.716],[H*.889,H*.952,.608],[H*.952,H,.488]]:bank?[[baseH,H-15.7,1]]:home?[[baseH,.49*H,1],[.49*H,.782*H,.851],[.782*H,H,.649]]:blue?[[baseH,H*.864,1],[H*.864,H,.767]]:
    blade?[[baseH,H*.694,1],[H*.694,H*.839,.897],[H*.839,H*.957,.742]]:quiet?[[baseH,H*.644,1],[H*.644,H,.847]]:[[baseH,H,1]];
 let last;
 for(let i=0;i<parts.length;i++){
    const [low,Y,m]=parts[i];
    const P=loop(m,blade&&!drum?i*(-w*.0517):i*(k%2?-.031:.043)*w,-i*D*.0531,shape,bank?.06:.087);
    if(homes)homes.tier(P,low,Y,i);
    else panel(g,d,P,low,Y-.756,{style:k,seed:274+39*i+id*7,projection:bank?1.342:blue?1.087:home?.691:.986,primary:blue?1.091:bank?1.712:.647,spacing:home?7.3:blue?8.49:10.278,fascia:bank?.341:home?.731:blade?.451:.157,veranda:home,step:bank?2.743:home?4.132:3.068});
    floorplate(g,P,Y-.787,.787,1.012,0);
    if(home||k===5){
       rail(d,P,Y,0);
       if(!homes&&i!==parts.length-1)garden(g,P,Y,random,1)
    }
    if(k===1||k===4&&!drum){
       for(let h=low+13.163;h<Y-3;h+=bank?53.19:27.67){
          edgeLoop(g,P,h,bank?4.381:1.321,1.192,bank?0x485665:0x6b6c76,49);
          edgeLoop(g,P,h+.188,.218,1.337,bank?0x8c888d:0x828791,bronze)
       }
    }
    solids.push({P,id:name+' · '+i,low,height:Y});last=P
 }
 homes?.finish();
 if(drum){
    // A stepped elliptical lantern marks the tide exchange at the bend.
    for(let [i,T] of parts.entries()){
       const P=loop(T[2],i*.043*w,-i*D*.0531,shape);
       const skin=expand(P,1.021);
       edgeLoop(g,skin,T[1]-.577,.877,1.852,0x8e795e,49);
       const service=expand(P,1.034);
       for(let y=T[1]-3.725;y>T[0]+.363;y-=i<1?27.217:i===1?16.727:8.314){
          edgeLoop(g,skin,y,.793,1.611,0x69574e,49);
          edgeLoop(g,service,y+.329,.198,1.347,0x957660,49)
       }
    }
    const Q=expand(last,.75);solid(g,Q,H,H+4.858,0x584c47,49);
    edgeLoop(g,Q,H+4.647,.453,.451,0x916835,bronze);
    const [x0,z0]=F.at(7.65,-10.12);
    g.stick(x0,H+4.71,z0,6.826,.422,iron,49,8,.096);
    g.stick(x0,H+11.437,z0,.614,.264,linear(0xff4d21,3.11),beacon,7);
 }else if(name==='The Oriole'){
    // Recessed top rooms facing the meadows, topped by a glazed lantern.
    const rot=c=>loop(c,0,-1.876,2);
    const tr=rot(.549),roof=rot(.441),Q=rot(.353);
    panel(g,d,tr,H,H+5.18,{style:7,step:1.543,spacing:4.31,primary:.197,projection:.476});
    floorplate(g,tr,H+4.96,.447,1.086);
    belt(g,tr,roof,H+5.36,H+8.32,0x69716d,49);
    belt(g,roof,Q,H+8.32,H+9.54,0x79796c,49);
    g.cap(Q,H+9.54,0x997964);
    edgeLoop(g,tr,H+4.611,.213,.37,0xab8f70,49);
    for(let j=0;j<4;j++)edgeLoop(g,last,H-3.41-3.45*j,.327,.743,0x997b57,49)
 }else if(bank){
    const ring=loop(.749),m=H-15.7;
    solid(g,ring,m,H-2.64,0x3a455c,46);
    for(let j=0;j<4;j++){
       edgeLoop(g,ring,m+j*3.65,.492,.866,0x434544,49)
    }
    for(let [x,z]of ring)g.box(x,(m+H)/2,z,.71,H-m,1.313,0x98a6ae,49);
    cooling(g,last,H-2.044,k,random);
    g.stick(x,H-2.16,z,2.416,.882,linear(0xff4b24,4),beacon,9)
 }else if(blade||quiet){
    const u=w*.442,s=k===4?-1:1;
    for(let i=0;i<17;i++){
       const t=i/16,X=-u+1.534*u*t,Y=H*(.823+.171*t)+.03;
       F.box(g,X,(.603*H+Y)/2,-D*.26,w*.043*1.101,Y-.603*H,D*.569,0x3e3f45,49);
       F.box(g,X,(.61*H+Y)*.5,-D*.26+.293*D,.152,Y-.61*H,.453,0x927f69,49)
    }
    cooling(g,last,parts.at(-1)[1],k,random)
 }else chimney(g,last,H,k,id+11);
 if(bank){
    const B=loop(1,0,0,0,.058),c=linear(0xf7d4aa,.473);
    const s=B[4],t=B[5],D1=chord(s,t);
    for(let j=0;j<3;j++){
       const h=H*(.256+.247*j);
       edgeLoop(g,expand(B,1.041),h,.733,1.512,0x5f6b72,49);
       edgeLoop(g,expand(B,1.063),h+.246,.226,1.432,0x7d7364,49);
       for(let n of [-1,1]){
          const [X,Z]=D1.at(D1.len*(.5+.398*n),-1.776);
          g.box(X,h,Z,.563,6.213,.804,0xb49a77,49,D1.a);
          g.box(X,h,Z+.447,.291,4.597,.303,c,glow,D1.a);
       }
    }
    for(let i=0;i<4;i++){
       const c=D1.at((.213+.194*i)*D1.len,-1.634);
       g.stick(c[0],H-15.81,c[1],12.671,.22,0x817a70,49,6,.14)
    }
 }
 if(blue){
    const tip=parts[0][1];
    let s1=loop(1,0,0,shape),s2=loop(.767,.043*w,-D*.0531,shape);
    for(let [p,top]of [[s1,tip],[s2,H]]){
       edgeLoop(g,expand(p,1.029),top-.361,.724,1.114,0x495866,49);
       edgeLoop(g,expand(p,1.043),top-.777,.214,.922,0x75818c,49)
    }
    for(let [a,b,k]of sides(s1)){
       if(k!==4&&k!==5&&k!==7)continue;
       const B=chord(a,b);
       for(let n of [.104,.849]){
          const [U,V]=B.at(B.len*n,-1.53);
          g.box(U,(tip+baseH)*.5,V,.273,tip-baseH,.44,0x8196a8,49,B.a);
          for(let t=baseH;t<tip-2.817;t+=4.072){
             const [X,Z]=B.at(B.len*n,-1.78);
             g.box(X,t+1.376,Z,.139,2.473,.217,linear(0xa8dbff,.567),glow,B.a)
          }
       }
    }
    for(let s of [1,-1]){
       const depth=s===1?.41:.238;
       const top=H*(s===1?.881:.811);
       const u=s*w*.316;
       F.box(g,u,(baseH+top)*.5,D*depth,.828,top-baseH,2.467,0x51677d,49);
       F.box(g,u-.843,(baseH+top)*.5,D*depth,.412,top-baseH,2.011,0x86a4b7,49)
    }
    let A=F.at(-w*.149,D*.491),B=F.at(w*.126,D*.491);
    g.face(B,A,baseH,H*.784,0x416386,46,13);
    F.box(g,0,H*.435,D*.493,.677,H*.671,.839,0x728f9c,49)
 }
}
export function towers(p){
 const solids=meridian(p);
 for(let j=0;j<fore.length;j++){
    const g=new Draw(fore[j][7]),d=new Draw(fore[j][7]+' · details');
    tower(p,g,d,fore[j],j,solids);
    p.add(g,{role:'neighbours'});
    p.add(d,{role:'fins',cut:321,layer:false})
 }
 return solids
}

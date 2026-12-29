// Right bank from the pierhead to the former shipyard. A four metre
// unbroken walking line runs between the old granite coping and tree row.
// Everything is measured normal to the river centreline.
import {Draw,frame,oct,linear,beacon,wood,bronze,solid,sides,glow,plant,edgeLoop,expand,ring,grass,slate,rng,street} from './mesh.js';
import {banks,gauge,road as Y} from './layout.js';
import {strip,thread} from './boulevard.js';
import {pilot} from './greenway.js';
import {bench} from './commons.js';
import {word} from '../highline/garden/sign.js';
import {nearWalk} from './fabric.js';
const {abs,sin,cos,hypot,min,max,sqrt,round,PI,ceil,floor}=Math;
const pink=0xd5867c,white=0xe8d9ba,ivory=0xe4ceac,granite=0x726c65,fir=0x2c4a36,olive=0x657441,dark=0x2b3a39,iron=0x434a49,brass=0xb68448,oak=0x905733;
const pearl=linear(0xffce8c,1.269),warm=linear(0xffac61,1.542);
export function riverwalk(p){
 const raw=gauge.filter(q=>q[0]>=590&&q[0]<=1827).map(q=>[q[2],-q[0]]);
 const centre=thread(raw,false),R=rng(52664),leaves=rng(7612),A=Y+.038;
 const stable=(s,v)=>{const h=centre.at(s);return frame(...h.at(0,v),h.a)};
 const pieces=new Map(),walk=new Draw('Broadwater · channel stones'),fold=new Draw('Joints · riverward');
 const first=centre.sections.find(t=>t.z<-736).s;
 const n=centre.sections.length-1,len=centre.len;
 const pts=centre.sections.filter(t=>t.z>-1722).map(t=>t.at(0,3.189));
 p.riverwalk=thread(pts,false);
 function at(q){
    const k=floor(q/213);
    if(!pieces.has(k))pieces.set(k,{g:new Draw('River plane trees '+k),d:new Draw('Towpath · seat fittings '+k),e:new Draw('River garden · foliage '+k)});
    return pieces.get(k)
 }
 function slab(a,b,y,t,kind=street){strip(walk,centre,a,b,A+y,t,kind,first,len)}
 slab(5.11,10.78,.003,0x9b8771);
 slab(5.318,5.633,.006,0xb7a58c,4);
 slab(5.481,5.526,.008,0x635248,bronze);
 slab(5.731,8.733,.005,0x796c60);
 slab(8.77,9.371,.007,0xc4ac87,4);
 slab(9.311,9.422,.011,0x756352,bronze);
 slab(10.61,15.819,.003,0x887f77);
 for(let s=first+2;s<len-3;s+=7.619){
    const F=centre.at(s);
    for(let q of [0,.136])F.box(fold,q,A+.012,7.19,.033,.01,3.062,0xd2bb96,4);
    F.box(fold,0,A+.012,12.097,.058,.01,4.847,0xae9b80,4);
    if(F.z> -766)continue;
    F.box(fold,.02,A+.012,4.786,.127,.018,.663,0x524a42,bronze)
 }
 const gardens=p.gardens,{clear,take,sapling}=gardens;
 const open=(x,z,gap=2)=>{
    if(nearWalk(x,z,gap+1.6))return false;
    for(let o of p.porticoes){
       const [u,v]=o.local(x,z);
       if(v<1.91&&v> -1.1&&abs(u)<o.r+1)return false;
       if(v<57&&v>0&&abs(u)<gap+3.283)return false
    }
    return true
 };
 function planter(dx,dz,a,J,m,h,zone,lush=1){
    const {g,d,e}=zone,F=frame(dx,dz,a),Q=oct(dx,dz,J,2*m,.358,a);
    solid(g,Q,A-.044,A+h,granite,slate,0x342d29);
    edgeLoop(g,Q,A+h-.024,.106,.117,0xbbac94,4);
    for(let s of [-1,1]){
       for(let j=1;j<4;j++)F.box(g,(J*.5-.859)*s,A+h+.073,(j-2)*.172,1.017,.106,.133,oak,wood);
       F.box(g,0,A+h-.119,s*(m+.029),J-.631,.034,.064,pearl,glow);
       for(let j=0;j<9;j++){
          let u=s*(.819+j*(J*.5-1.)/9),v=m*(R()-.5)*1.372;
          let w=.234+.33*R(),t=A+h-.08;
          const Q=F.p(u,t,v),c=R()<.58?fir:olive;
          const H=(.424+.392*R())*lush;
          g.pin(Q,[Q[0],t+.58*H,Q[2]],.57*w,c,plant,6,.969*w,false);
          g.pin([Q[0],t+.58*H,Q[2]],[Q[0],t+.948*H,Q[2]],.969*w,c,plant,6,.253*w,false);
          for(let h=0;h<13;h++){
             const theta=PI*(h*.766+leaves()*.22),r=.58+.457*leaves();
             const [x,y,z]=Q,Rw=w*r,cs=cos(theta),sn=sin(theta);
             const near=[x+cs*Rw*.321,y+.437*H,z+sn*Rw*.321];
             const L=w*(.2+.284*leaves()),dy=y+H*(1.172-r*.449+leaves()*.29);
             const left=[x+cs*Rw*.787+L*sn,dy,z+sn*Rw*.787-L*cs];
             const right=[x+cs*Rw*.787-L*sn,dy,z+sn*Rw*.787+L*cs];
             const tip=[x+cs*Rw*1.244,dy+.112*leaves(),z+sn*Rw*1.244];
             e.polygon([near,left,tip,right],leaves()>.66?c:h%2?0x799347:0x457345,plant)
          }
          for(let i=0;i<2;i++){
             const [x,y,z]=F.p(u+R()*.363-.161,t,v+R()*.314-.129),y0=y+(.561+.563*R())*lush;
             e.pin([x,y,z],[x+.051,y0,z-.041],.019,c,plant,4);
             e.stick(x+.051,y0-.046,z-.041,.093,.097,j%3?white:pink,plant,5,.063)
          }
       }
    }
    p.props.push({x:dx,z:dz,a,w:J+.06,d:m*2+.087,label:'滨河花床'});
    take(dx,dz,.5*hypot(J,m*2))
 }
 let trees=0,beds=0,lamps=0,benches=0;
 for(let i=0,s=first+10;s<len-15;s+=12.74+R()*1.33,i++){
    const offset=12.33+.694*sin(i*.681),F=stable(s,offset),{x,z}=F,zone=at(s),{g,d}=zone;
    if(!open(x,z,2.473)||!clear(x,z,2.913,.433)||z< -1728)continue;
    const time=i%7;
    if(time===0||time===4){
       pilot(p,g,d,frame(x,z,F.a+PI),false);lamps++
    }else{
       const size=.712+.379*R();
       if(sapling(x,z,size,i%6===5?1:0,.87+.329*R(),true)){
          trees++;
          const h=i%6===1?.326:.397,J=5.252+1.416*R();
          planter(x,z,F.a,J,1.116,h,zone);beds++
       }
    }
    if((i+2)%3===0){
       const [u,v]=F.at(5.811,-1.306);
       if(clear(u,v,1.614,.207)&&open(u,v,1.51)){
          const [sx,sz]=F.at(5.811,-13);
          bench(p,g,d,frame(u,v,F.a),A+.024,'bank'+i,'坐下看对岸的树',F.a-.288,-.077,69);
          take(u,v,1.67);
          benches++
       }
    }
 }
 // Occasional wider gardens on the outer reach, between the path and the
 // service lanes. Keep a gap on every axis leading into a public building.
 for(let i=0;i<1223;i++){
    let s=first+24+R()*(len-first-43),v=18.43+R()**1.4*91.7;
    const F=stable(s,v),{x,z}=F,{g,d}=at(s);
    if(z> -788||z< -1718||!open(x,z,3.167)||!clear(x,z,3.351,2.266))continue;
    if((x+350)**2+(z+1180)**2<115**2)continue;
    if(i%12===0){
       pilot(p,g,d,F,false);lamps++;continue
    }
    if(i%5===0&&v<46){
       const j=6.716+.52*R();
       planter(x,z,F.a,j,1.28,.451,at(s),1.083);beds++;
       continue
    }
    const target=.637+.692*R();
    if(!sapling(x,z,target,i%5===1?1:i%5===3?2:0,.881+.174*R(),true))continue;
    trees++;
    if(i%4===0)planter(x,z,F.a,5.76,1.048,.273,at(s),.684);
    else{
       const q=oct(x,z,4.92,4.491,.769,F.a);
       solid(g,q,Y+.016,Y+.21,granite,slate,0x526039);
       edgeLoop(g,q,Y+.216,.096,.239,0xac9c8a,4);
       for(let s of [-1,1])F.box(d,s*1.891,Y+.286,0,.472,.079,2.692,oak,wood)
    }
 }
 p.add(walk,{role:'shore',cast:false,layer:false});
 p.add(fold,{role:'joints',cut:321,cast:false,layer:false});
 for(let {g,d,e} of pieces.values()){
    p.add(g,{role:'avenue',cut:937,layer:false});
    p.add(d,{role:'embankment detail',cut:138,layer:false,cast:false});
    p.add(e,{role:'phlox',cut:92,layer:false,cast:false})
 }
 p.shore={trees,beds,lamps,benches}
}


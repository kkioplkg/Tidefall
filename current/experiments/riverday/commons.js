import * as T from 'three';
import {Draw,frame,oct,chord,sides,oval,ring,expand,edgeLoop,solid,bronze,wood,glass,porcelain,slate,glow,grass,plant,cloth,street,linear,rng} from './mesh.js';
import {summerVisitor} from './darter.js';
import {bulrush,marshFan} from './wetland.js';
import {bankHeight,pondEdge,lakeBoundary,trails,landing as B,pavilion as H} from './reserve.js';
import {road as Y,banks,link} from './layout.js';
import {word} from '../highline/garden/sign.js';
import {ellipsoid,lathe} from '../highline/detail.js';
import {places} from './forum.js';
import {thread} from './boulevard.js';
import {pasture} from './pasture.js';
import {makeKiteDay} from '../../migration/People/KiteDay/KiteDay.mjs';
import {localBody,peopleBounds} from './parade.js';
import {ease,clamp} from './weather.js';
const {cos,sin,PI,hypot,min,max,floor,round,atan2,ceil,abs,sqrt}=Math,T2=2*PI;
const iron=0x2c443b,cream=0xf1dcaf,stone=0xb9a784,lead=0x3b6052,fir=0x225745,moss=0x46612b,mint=0x648242,slat=0x9a6237,ash=0x755336,brass=0xb98247;
const bulb=linear(0xffcd71,1.17),warm=linear(0xffdf95,1.916);
function walks(p){
 const g=new Draw('Lambeth · fine gravel'),d=new Draw('Lambeth · mileposts'),T=[];
 function trim(lane,w,e,level,tint,k){
    let pts=lane.sections;
    for(let j=1;j<pts.length;j++){
       const a=pts[j-1],b=pts[j],at=(F,r)=>F.p(0,Y+level,r);
       g.polygon([at(a,w),at(a,e),at(b,e),at(b,w)],tint,k,.43,[[w,a.s],[e,a.s],[e,b.s],[w,b.s]])
    }
 }
 for(let [i,Q]of trails.entries()){
    const r=i===0?3.482:i===1?1.25:i===2?2.129:i===9?2.827:1.876;
    const v=thread(Q,true),h=.058+i*.0029;
    if(i===1){
       // Shell gravel compacts to a 2.5 m trail around the oxbow.
       // Retain the original clear reservation for the shy grass margin.
       trim(v,-r-.125,r+.125,h,0x8d8a54,62);
       trim(v,-r,r,h+.0044,0xb9a67d,62);
       T.push(v);
       p.urban.keep(v.pts,2.669+.234);
       continue
    }
    trim(v,-r-.219,r+.219,h,0x837053,slate);
    trim(v,-r,r,h+.0033,i===0?0xb5a583:i===1?0xc2b38a:0xad9a70,24);
    for(let side of [-1,1])trim(v,side*(r-.122),side*(r-.211),h+.009,0xddcdb0,4);
    T.push(v);
    p.urban.keep(v.pts,r+.234);
 }
 for(let k of [0,1,2,5]){
    const path=T[k];let i=0;
    for(let t=18;t<=path.len-9;t+=k===1?28.423:22.171){
       let F=path.at(t),s=i++%2?1:-1;
       const [x,z]=F.at(0,(k===0?4.316:k===1?3.674:3.331)*s);
       if(!p.gardens.clear(x,z,.491)||bankHeight(x,z)<3.123)continue;
       const h=k===0?2.843:1.068;
       g.stick(x,Y,z,.281,.241,iron,49,7,.173);
       g.stick(x,Y+.151,z,h-.161,.124,iron,49,8,.077);
       g.stick(x,Y+h-.218,z,.128,.193,brass,bronze,8,.217);
       g.stick(x,Y+h-.101,z,.446,.162,warm,glow,8,.183);
       g.stick(x,Y+h+.341,z,.111,.27,lead,49,8,.151);
       d.stick(x,Y+h+.437,z,.177,.137,brass,bronze,7,.029);
       p.streetLights.push([x,Y+h+.087,z,0xffc781,k===0?8.24:5.7,k===0?3.141:2.42,0,.048]);
       p.gardens.take(x,z,.46,.204,'步道灯')
    }
 }
 p.add(g,{role:'paths',cast:false,layer:false});p.add(d,{role:'markers',cut:179,layer:false});
 p.trails=T
}
// At walking distance a cattail has a flexible leaf, a dark head and
// a pale spike. A break on the bend leaves open water for the three birds.
function sedge(g,x,z,angle,length,rise,reach,width,tint){
 const u=cos(angle),v=sin(angle),base=bankHeight(x,z)-.079;
 let old;
 for(let j=0;j<=5;j++){
    const t=j*.2,h=base+length*(rise*t+(1-rise)*.421*sin(t*PI));
    const r=reach*t*t,w=width*(.079+.92*sin((.209+.791*t)*PI));
    const edge=k=>[x+r*u-v*w*k,h,z+r*v+u*w*k];
    const a=edge(-1),b=edge(1);
    if(old)g.polygon([old[0],a,b,old[1]],tint,plant);
    old=[a,b]
 }
}
function reedBed(g,d,x,z,r,q){
 const R=rng(15971+round(x*1081+z*419));
 for(let j=0;j<16;j++){
    const a=j*2.39996+r*3,s=.019+.361*R();
    const t=[0x57733c,0x5a7131,0x758b42,0x425f37,0x93a14b][j%5];
    sedge(j<9?g:d,x+s*cos(a),z+s*sin(a),a, .417+.446*R()+.217*q,
       .431+.65*R(),.068+.448*R(),.012+.016*R(),t)
 }
}
function lilyBed(d){
 const R=rng(6623);
 for(let [x,z]of [[-415.81,-110.78],[-410.67,-112.462],[-418.7,-110.174]]){
    for(let j=0;j<11;j++){
       const a=j*2.4,l=.147*Math.sqrt(j);
       const u=x+l*cos(a),v=z+.611*l*sin(a);
       if(bankHeight(u,v)>-.011)continue;
       const s=.068+.061*R(),h=.011+.01*R();
       const rim=i=>[u+s*cos(a+i*.373),h+.006*cos(1.18*i),v+s*.938*sin(a+i*.373)];
       for(let i=0;i<16;i++)d.polygon([[u,h-.004,v],rim(i),rim(i+1)],j%3?0x557a3e:0x708d45,plant);
       if(j%5)continue;
       for(let k=0;k<9;k++){
          const t=k*2.4,r=.039+.016*sin(k);
          const petal=(b,i,y)=>[u+b*cos(t)-i*sin(t),h+y,v+b*sin(t)+i*cos(t)];
          d.polygon([petal(0,0,0),petal(r*.61,-.017,.016),petal(r,0,.047),petal(r*.61,.017,.016)],
             k%2?0xf8d8be:0xfff3db,15)
       }
       ellipsoid(d,u,h+.021,v,.021,.017,0xf7b841,15,7,4)
    }
 }
}
function lakeside(p){
 const R=rng(23841),g=new Draw('Mirror lake · meadow edges');
 // Index near details by arc. A single lake-sized box would submit every
 // stem even from the far side of the lake, twice with their reflections.
 const perches=[];
 const arcs=Array.from({length:8},(_,i)=>new Draw('Mirror lake · reeds '+(i+1)));
 for(let i=0;i<261;i++){
    const a=T2*i/261,m=R(),d=arcs[floor(i*arcs.length/261)];
    const [c,e]=pondEdge(a,-.377);
    if(sin(a*5.116)+R()<.03||abs(c-B.x)<6.31&&abs(e-B.z)<24.83)continue;
    for(let j=0;j<9;j++){
       let [x,z]=pondEdge(a+R()*.034,(R()-.31)*6.823);
       // Small break in the reed bed at the painters' viewpoint. Pack
       // the same stems onto the shallow lip without reseeding the shore.
       const inlet=abs(x+413.8)<6.67&&z> -117&&z< -104;
       if(inlet){
          const d=x+413.8,u=Math.sign(d)*(3.141+.555*abs(d));
          z=-110.27-.275*u+.0021*u*u+.182*(z+110.64+.275*d);
          x=-413.8+u
       }
       const r=(.741*R()+.216)*(inlet?.56:1);
       const q=R();
       const foot=x< -406.5&&x> -449&&z> -120&&z< -84;
       if(foot)reedBed(g,d,x,z,r,q);
       else marshFan(g,x,z,r,q);
       for(let k=0;k<4;k++){
          const X=x+R()-.46,Z=z+R()-.48,t=.866+R()*.737;
          const head=k===0||R()>.8,h=.124+.171*R(),s=k%2?-1:1;
          if(foot){
             if(head){
                const base=bankHeight(X,Z),H=base+.65*t;
                const point=l=>[X+.103*l*l,H+(l-1)*(H-base),Z-.058*l];
                for(let n=0;n<4;n++)d.pin(point(n*.25),point((n+1)*.25),.009,0x747c37,plant,5);
                const a=point(1),b=point(1.206);
                d.pin(a,b,.023,q>.48?0x834a23:0x5c391f,wood,8,.017);
                d.pin(b,point(1.252),.005,0xe9c27b,plant,5,.002)
             }
             continue
          }
          const tip=bulrush(d,X,Z,h,t,head,q,s);
          // Two heads on a single bend, picked from the unchanged seed bed.
          if(i===69&&j===2&&k===3)perches[0]=tip;
          if(i===69&&j===7&&k===2)perches[1]=tip
       }
    }
 }
 lilyBed(arcs[1]);
 summerVisitor(p,perches);
 // Planted island and fringe. Grass clearances follow the actual lake walk.
 for(let i=0;i<37;i++){
    const a=T2*R(),r=sqrt(R()),x=-535+19*cos(a)*r,z=-254+15*sin(a)*r;
    if(i>16||!p.gardens.near(x,z,1.859))p.gardens.sapling(x,z,.788+.662*R(),i%4===0?1:2,1.081,false,false)
 }
 for(let i=0;i<317;i++){
    const a=R()*T2,[x,z]=pondEdge(a,10.11+R()*14.42);
    if(cos(a*5.)>.393||a<.57||a>5.81||a>4.31&&a<5.171||bankHeight(x,z)<2.412)continue;
    p.gardens.sapling(x,z,.756+.723*R(),i%4===2?1:0,1.06)
 }
 // Soft woodland shapes leading into the open plain beyond the tower.
 for(let i=0;i<48;i++){
    const z=-706-R()*1011,[u]=banks(z),x=u-72-R()*316;
    for(let j=0;j<24;j++){
       const a=R()*T2;let dx=R()*84,dz=R()*39;
       p.gardens.sapling(x+cos(a)*dx,z+sin(a)*dz,.781+.708*R(),j%5===1?1:2,.817+R()*.517)
    }
 }
 p.add(g,{role:'reeds',cut:2116,cast:false});
 for(const d of arcs)p.add(d,{role:'rushes',cut:148,cast:false})
}
export function commons(p){
 walks(p);lakeside(p);pier(p);orangery(p);kite(p);pasture(p)
}


// All benches face local -Z. Their slats and brass straps are geometry.
export function bench(p,g,d,F,h,id,label='坐下看湖面',angle=F.a,b=-.036,fov=58){
 for(let i of [-.876,.876]){
    F.box(g,i,h+.248,.012,.076,.42,.422,iron,49);
    F.box(g,i,h+.336,0,.074,.095,.614,iron,49);
    for(let j of [-.18,.18])F.box(g,i,h+.039,j,.111,.078,.174,brass,bronze);
    g.pin(F.p(i,h+.282,.171),F.p(i,h+.919,.363),.043,iron,49,6);
    for(let j of [-.169,.164])g.pin(F.p(i,h+.346,j),F.p(i,h+.617,j),.022,brass,bronze,6);
    F.box(g,i,h+.634,.016,.076,.058,.506,ash,wood);
 }
 for(let j=0;j<5;j++){
    const v=-.267+j*.119;
    F.box(g,0,h+.41,v,2.21,.097,.106,j%2?0xa86c3d:0xba7d4a,wood);
    for(let s of [-1,1]){let [x,z]=F.at(.868*s,v);
       d.stick(x,h+.457,z,.006,.013,brass,bronze,6)}
 }
 for(let j=0;j<3;j++)F.box(g,0,h+.58+j*.144,.21+j*.046,2.21,.126,.065,j===2?0x995a33:0xaf7143,wood);
 p.props.push({x:F.x,z:F.z,w:2.244,d:.772,a:F.a,label:'长椅'});
 const [x,z]=F.at(.081,-.108);
 p.sitting.push({x,z,y:h+1.251,a:angle,id,label,b,fov})
}
function boats(p){
 // The boats are moored to the piling, not sliding following the camera.
 for(let [i,x,z,a] of [[0,B.x-7.53,-126.489,.102],[1,B.x-7.71,-120.586,.033],[2,B.x+7.44,-125.175,-.096]]){
    const g=new Draw('Linn · punt '+i),R=p.group('Lake punt'),F=frame(0,0);
    const paint=[0x267570,0x984635,0x33586c][i],rim=0xe7d7b1,shp=[[0,-2.517],[.284,-1.941],[.628,-1.214],[.719,-.276],[.687,.629],[.58,1.758],[.472,2.14],[-.472,2.14],[-.58,1.758],[-.687,.629],[-.719,-.276],[-.628,-1.214],[-.284,-1.941]];
    for(let [u,v,k]of sides(shp)){
       const f=(x,m,h)=>[x[0]*m,h+.028*x[1]*x[1],x[1]*(1+(m-1)*.242)];
       g.polygon([f(u,.72,-.24),f(v,.72,-.24),f(v,1,.424),f(u,1,.424)],paint,wood);
       g.pin(f(u,1,.424),f(v,1,.424),.036,rim,wood,6);
       g.pin(f(u,.811,.049),f(u,1,.411),.024,ash,wood,6);
       g.pin(f(u,.91,.249),f(v,.91,.249),.009,0xecad63,bronze,4)
    }
    g.cap(shp.map(([u,v])=>[u*.856,v*.906]),.132,ash,wood);
    for(let j of [-1.22,.138,1.364])F.box(g,0,.367,j,abs(j)>1?1.116:1.272,.049,.286,slat,wood);
    for(let s of [-1,1]){
       const r=.452*s;
       g.pin([r,.463,1.377],[r,.463,-.914],.026,0xce9a54,wood);
       g.box(r,.463,-1.256,.146,.034,.706,slat,wood);
       g.stick(r,.373,.128,.135,.034,0xce9a54,bronze);
    }
    const moor=new Draw('Lake punt · painter'),s=i===2?1:-1;
    for(let [u,v]of [[0,-2.321],[0,2.087]]){
       const A=frame(x,z,a),[U,V]=A.at(u,v),end=B.x+s*5.49;
       moor.pin([U,.477,V],[end,.616,V],.014,0x584637,wood,5);
       moor.stick(end,-.912,V,1.661,.094,ash,wood,7);
       moor.stick(end,.571,V,.061,.125,cream,wood,7)
    }
    p.add(moor,{role:'boats',cast:false,layer:false,cut:155});
    p.add(g,{parent:R,role:'boats',cast:true,layer:false});
    R.position.set(x,0,z);R.rotation.y=a;
    p.ticks.push((q,t)=>{
       R.visible=(p.camera.position.x-x)**2+(p.camera.position.z-z)**2<448**2;
       if(!R.visible)return;
       const k=(.67+q.breeze*.414);
       R.position.y=.047*sin(t*1.886+i*2.31)*k;
       R.rotation.set(.022*sin(t*1.384+i*.21),a+.064*sin(t*.513+i*2.151),.053*sin(t*1.245+i)*k,'YXZ')
    })
 }
}
function pier(p){
 const g=new Draw('Mirror lake · floating garden'),d=new Draw('Landing · planks'),F=frame(B.x,B.z),h=B.y;
 F.box(g,0,h-.217,0,B.w,.318,B.d,0x514338,wood);
 for(let j=0;j<181;j++){
    let a=B.d/181;
    F.box(g,0,h-.058,(j-90)*a,B.w+.073,.123,a-.006,[0x94613a,0x905e3d,0x89593a,0x94613a,0x89593a,0x956646][(j*43+floor(j*.458))%6],wood);
    for(let i of [-1,1]){
       let [x,z]=F.at(i*4.443,(j-90)*a);
       d.stick(x,h+.003,z,.003,.018,iron,49,5)
    }
 }
 function fence(u,v,w,y,n){
    const L=chord(F.at(u,v),F.at(w,y));
    const [x,z]=L.at(L.len*.5);
    p.props.push({x,z,a:L.a,w:L.len+.124,d:.259,label:'码头围栏'});
    for(let j=0;j<=n;j++){
       const [x,z]=L.at(L.len*j/n);
       g.stick(x,h-.431,z,1.447,.071,iron,49,7,.057);
       g.stick(x,h+.928,z,.113,.089,brass,bronze,8);
       g.stick(x,h-.002,z,.163,.107,iron,49,8,.082);
       if(j%2===0){
          g.stick(x,-.68,z,h+.493,.209,ash,wood,8);
          g.stick(x,h+.187,z,.128,.078,bulb,glow,8);
       }
    }
    for(let j=1;j<5;j++)d.pin(L.p(0,h+j*.189,0),L.p(L.len,h+j*.189,0),.011,0x997755,bronze,5);
    g.beam(L.at(0),L.at(L.len),h+1.034,.068,.142,slat,wood);
    g.beam(L.at(0),L.at(L.len),h+.147,.041,.062,iron,49);
 }
 for(let s of [-1,1]){
    fence(s*4.898,14.96,s*4.898,-18.36,14);
    for(let v of [15.135,-15.883]){
       const [x,z]=F.at(4.788*s,v);
       g.stick(x,h,z,.998,.137,iron,49,8,.095);
       g.stick(x,h+.913,z,.079,.171,cream,49,8);
       g.stick(x,h+.958,z,.43,.138,warm,glow,8);
       g.stick(x,h+1.37,z,.19,.212,lead,49,8,.036);
       p.streetLights.push([x,h+1.173,z,0xffc668,6.7,2.9,0,.045])
    }
    const [x,z]=F.at(s*2.143,-14.589);
    bench(p,g,d,frame(x,z,-.037),h,'lake'+s,'坐下看看湖对面的新城',-.037,.199,55.3);
    const [k,j]=F.at(s*4.064,-.284);
    bench(p,g,d,frame(k,j,s*PI/2),h,'boat'+s,'坐在码头等风',s*PI/2,-.181,59.7)
 }
 for(let s of [-1,1]){
    F.box(g,5.48*s,.332,-12.446,.98,.212,10.95,ash,wood);
    for(let i=0;i<48;i++)F.box(d,5.48*s,.473,-17.791+i*.227,.98,.065,.214,slat,wood);
    for(let v of [-9,-9.472])g.pin(F.p(s*5.188,.43,v),F.p(s*5.188,h+1.011,v),.031,iron,49,6);
    for(let y=.69;y<h;y+=.293)d.pin(F.p(s*5.188,y,-9),F.p(s*5.188,y,-9.472),.023,brass,bronze,6)
 }
 fence(-4.898,-18.36,4.898,-18.36,6);
 boats(p);
 p.add(g,{role:'landing',cut:1140,layer:false});p.add(d,{role:'bolts',cut:117,layer:false});
}


// The Orangery is a public cut-through. The central barrel and the two
// lower spans share their interior columns, never a wall across the aisle.
function orangery(p){
 const F=frame(H.x,H.z,H.a),G=Y+.078;
 const R=rng(24383),g=new Draw('Orangery · cast iron'),d=new Draw('Orangery · ribs'),gl=new Draw('Orangery · glass'),f=new Draw('Orangery · evergreen'),petal=new Draw('Orangery · citrus');
 const chalk=0xe3d5b7,cap=0xd0b278,ivory=0xeee1c1,old=0x295445,patina=0x477f66,base=0xae8d69;
 const A=(u,y,v)=>F.p(u,G+y,v),B=(g,u,y,v,w,h,l,t,k)=>F.box(g,u,G+y,v,w,h,l,t,k);
 function block(u,v,w,l,label='花房铁架'){
    const [x,z]=F.at(u,v);p.props.push({x,z,w,d:l,a:F.a,label})
 }
 function post(u,v,y){
    const [x,z]=F.at(u,v);
    g.stick(x,Y,z,y+.084,.138,old,49,8,.126);
    g.stick(x,Y,z,.844,.284,base,slate,8,.233);
    g.stick(x,Y+.75,z,.316,.27,cap,bronze,8,.158);
    g.stick(x,G+y-.426,z,.394,.147,cap,bronze,8,.298);
    for(let h of [1.226,y-.826,y-.688,y-.097])d.stick(x,G+h,z,.072,.184,cap,bronze,8,.184);
 }
 function vault(u,r,e,a,core){
    const n=core?24:18,m=core?10:8,L=core?16:14;
    const edge=core?6.25:4.14,span=edge*1.18;
    const rim=(j,v,d=0)=>A(u+(r+d)*cos(PI*j/n),edge+(span+d)*sin(PI*j/n),v);
    B(g,u,-.112,0,r*2+.079,.224,e*2+.074,core?0xc0b699:0xbaac92,slate);
    for(let k=0;k<=m;k++){
       const v=e*(2*k/m-1),main=k%2===0||k===m;
       for(let j=0;j<n;j++){
          const X=rim(j,v),Z=rim(j+1,v);
          if(main)g.pin(X,Z,.093,old,49,6,.093,false);
          else d.pin(X,Z,.04,lead,49,4,.04,false);
          if(main&&k!==0&&k!==m){
             d.pin(rim(j,v,-.392),rim(j+1,v,-.392),.041,iron,49,5,.041,false);
             d.pin(rim(j,v,j%2?-.392:0),rim(j+1,v,j%2?0:-.392),.023,cap,bronze,4,.023,false)
          }
          if(!k)gl.polygon([X,Z,rim(j+1,e),rim(j,e)],mint,35);
       }
       if(!main)continue;
       for(let s of [-1,1]){
          const v0=u+r*s;
          if(core||s===Math.sign(u))post(v0,v,edge);
          if(core&&abs(v)<8.85)block(v0,v,.491,.482);
          if(k!==0&&k!==m){
             const v1=s>0?1:n-1;
             g.pin(A(v0,edge-1.716,v),rim(v1,v,-.471),.054,old,49,6,.078);
          }
       }
    }
    for(let j=0;j<=n;j++){
       const h=j%3===0; (h?g:d).pin(rim(j,-e),rim(j,e),h?.061:.029,h?patina:old,49,5)
    }
    for(let s of [-1,1]){
       const v=e*s,ql=core?2:0;
       B(g,u,edge,v,r*2+.416,.274,.37,old,49);B(d,u,edge+.14,v,r*2+.48,.061,.387,cap,bronze);
       B(g,u,edge-.912,v,r*2,.121,.167,patina,49);
       const face=(i,y)=>A(i,y,v),c=face(u,edge);
       for(let k=0;k<n;k++){
          gl.polygon([c,rim(k,v),rim(k+1,v)],0x6ab792,35);
          if(k%2===1){
             d.pin(c,rim(k,v),.034,old,49,4);
             d.pin(rim(k,v),rim(k+1,v),.073,cap,bronze,6)
          }
          for(let i of [1,2]){
             const ring=j=>face(u+r*(.226*i)*cos(j*PI/n),edge+span*.226*i*sin(j*PI/n));
             g.pin(ring(k),ring(k+1),.052,i===2?patina:cap,bronze,5,.052,false)
          }
       }
       for(let j=-L/2;j<=L/2;j++){
          const lr=r*2/L,w=u+j*lr;
          if(core&&abs(j)<ql)continue;
          B(g,w,edge*.5,v,.081,edge,.134,old,49);
          if(abs(j)===ql&&core)post(w,v,edge);
          if(j===L/2||core&&j>=-ql&&j<ql)continue;
          gl.polygon([face(w,.88),face(w,edge),face(w+lr,edge),face(w+lr,.88)],mint,35);
          B(g,w+lr*.5,.464,v,lr,.928,.332,base,slate);
          B(g,w+lr*.5,.926,v,lr,.117,.426,chalk,slate);
          for(let h of [2.972,edge-.893])B(d,w+lr*.5,h,v,lr,.062,.097,patina,49);
          B(d,w+lr*.5,.424,v+.18*s,lr*.769,.537,.051,chalk,slate)
       }
       if(core){
          for(let f of [-1,1])block(f*5,v,6.22,.41);
          const entrance=j=>A(cos(j*PI/18)*2,3.195+sin(j*PI/18)*1.659,v);
          for(let j=0;j<18;j++)g.pin(entrance(j),entrance(j+1),.12,old,49,7);
          for(let j=-1;j<2;j++)d.pin(A(j*1.022,4.671,v),A(j*1.022,5.328,v),.026,cap,bronze,5);
          B(g,0,5.692,v,8.161,.866,.293,old,49);
          for(let b of [-.391,.391])B(g,0,5.691+b,v,8.201,.056,.376,cap,bronze);
          const [x,z]=F.at(0,v);
          word(d,frame(x,z,H.a+(s>0?0:PI)),0,G+5.453,.176,'O R A N G E R Y',.424,{face:0xffe1a7,depth:.046,maxWidth:7.33,space:9});
          for(let m of [1,-1])B(g,m*1.486,5.047,v+s*.462,.054,.344,.049,cap,bronze);
          for(let m of [-1,1]){
             const T=A(m*1.49,4.44,v+s*.462);
             g.pin(A(m*1.49,5.206,v),A(m*1.49,5.206,v+s*.462),.081,brass,bronze,6);
             g.stick(...T,.551,.172,warm,glow,10,.181);
             p.streetLights.push([...A(m*1.49,4.54,v+s*.621),0xffce8a,9.77,4.677,0,.075]);
          }
       }else block(u,v,2*r,.421)
    }
    for(let s of [-1,1]){
       const i=u+r*s,pt=(z,y)=>A(i,y,z);
       B(g,i,edge-.129,0,.286,.282,2*e+.243,old,49);
       B(g,i,edge+.017,0,.312,.097,2*e+.258,cap,bronze);
       if(core){
          B(g,i,4.108,0,.261,.336,17.222,old,49);
          gl.polygon([pt(-e,4.18),pt(e,4.18),pt(e,edge),pt(-e,edge)],mint,35);
          for(let a of [-1,1]){
             block(i,a*9.738,.411,2.476);
             B(g,i,.525,a*9.75,.214,1.05,2.5,cap,slate);
             gl.polygon([pt(a*e,.99),pt(8.5*a,.99),pt(8.5*a,4.18),pt(a*e,4.18)],mint,35)
          }
       }else if(s===Math.sign(u)){
          B(g,i,.464,0,.332,.928,2*e,base,slate);
          B(g,i,.926,0,.421,.11,2*e,chalk,slate);
          B(g,i,3.026,0,.167,.134,e*2,old,49);
          block(i,0,.36,e*2);
          gl.polygon([pt(-e,.93),pt(e,.93),pt(e,edge),pt(-e,edge)],mint,35)
       }else continue;
       for(let j=1;j<20;j++)B(d,i,core?5.186:2.498,e*(j*.1-1),.094,core?2.141:3.119,.044,patina,49);
       const [x,z]=F.at(u,e*s);
       g.stick(x,G+edge+span-.187,z,1.104,.102,cap,bronze,7,.034);
       ellipsoid(d,x,G+edge+span+.412,z,.193,.223,cap,bronze,9,6)
    }
    B(g,u,edge+span+.096,0,.369,.219,2*e+.323,old,49);
    B(d,u,edge+span+.202,0,.241,.06,2*e+.346,cap,bronze);
    const y=core?7.68:4.46;
    for(let v of [-e*.594,0,e*.594]){
       const [x,z]=F.at(u,v);
       g.stick(x,G+y+.424,z,span+edge-y-.402,.036,cap,bronze,6);
       ellipsoid(g,x,G+y+.35,z,.241,.451,warm,glow,8,6);
       g.stick(x,G+y+.706,z,.161,.278,cap,bronze,8,.105);
       p.streetLights.push([x,G+y+.055,z,0xffcd86,12.3,6.63,0,.078])
    }
 }
 vault(0,8,11,0,true);
 for(let s of [-1,1])vault(s*15.75,7.75,8.5,0,false);
 // Clay tiles, drainage lines and an inlaid walk.
 for(let s of [-1,1]){
    for(let a of [1.473,1.68]){
       B(d,s*a,.011,0,.052,.019,22,brass,bronze);
       B(d,0,.011,s*a,47,.017,.051,brass,bronze)
    }
    if(s===1)for(let j=-18;j<=18;j++){
       B(d,j*1.225,.004,0,.018,.009,16.9,0x69543f,slate);
       if(abs(j)<7)B(d,0,.004,1.223*j,46.94,.009,.018,0x69543f,slate)
    }
    B(g,s*1.581,.004,0,.151,.008,21.99,0x2b654f,49);
    B(g,0,.004,s*1.581,46.981,.008,.151,0x2b654f,49);
    B(g,0,-.061,s*11.294,4.713,.047,.578,base,slate);
 }
 ring(d,H.x,H.z,G+.018,.92,.044,brass,bronze,30);


 for(let s=0;s<16;s++){
    let q=s*PI/8,r=s%2?.541:.839;
    d.polygon([A(0,.023,0),A(.176*cos(q-.284),.023,.176*sin(q-.284)),A(r*cos(q),.023,r*sin(q)),A(.176*cos(q+.284),.023,.176*sin(q+.284))],s%2?cap:lead,bronze)
 }
 function fronds(i,j,h,t,palm){
    const a=A(i,h,j),[x,y,z]=a;
    const count=palm?18:11;
    for(let q=0;q<count;q++){
       const an=q*2.39996+sin(i+j),b=R()*.312+.716,L=t*b,U=cos(an),W=sin(an),lift=R()*.629+.31;
       let c=[0x2a5331,0x396a36,0x4c762e,0x557735,0x376a40][q%5];
       const leaf=(v,w=0)=>[x+U*L*v-W*L*w,y+L*((.95*lift+.69)*v-(palm?1.21:.844)*v*v-abs(w)*.337),z+W*L*v+U*L*w];
       for(let n=0;n<(palm?8:4);n++){
          let e=n/(palm?8:4),e1=(n+1)/(palm?8:4),a=leaf(e),b=leaf(e1),m=.134*sin(PI*e),l=.134*sin(PI*e1);
          if(palm){
             petal.pin(a,b,t*.004,0xa4a251,plant,4);
             for(let s of [-1,1])f.polygon([a,b,leaf(e1+.061,s*l),leaf(e+.103,s*m)],c,plant)
          }else f.polygon([leaf(e,m),leaf(e1,l),leaf(e1,-l),leaf(e,-m)],c,plant)
       }
    }
 }
 function planter(i,v,s,palm){
    const [x,z]=F.at(i,v),r=(palm?.971:.737)*s,h=s*.711;
    g.stick(x,G,z,h,r*.696,0xb56742,porcelain,14,r);
    g.stick(x,G+h-.11,z,.139,r*1.07,0xb97b4b,porcelain,14,r*1.026);
    g.stick(x,G+h+.022,z,.014,r*.931,0x4c3927,slate,14);
    g.stick(x,G+.136*s,z,.072*s,r*.789,cap,bronze,14);
    p.props.push({x,z,r:r*1.061,label:'柑橘花盆'});
    fronds(i,v,h+.047*s,1.436*s,false);
    if(palm){
       let size=.41+R()*.167,H=s*(3.938+R()*.328);
       let t=A(i+size,H,v+.285);
       g.pin(A(i,h,v),t,.178*s,0x85613f,wood,9,.127*s);
       for(let j=0;j<21;j++){
          const k=j/21,l=k+.028;
          d.pin(A(i+k*size,h+k*(H-h),v+.285*k),A(i+l*size,h+l*(H-h),v+.285*l),.199*s,.5>R()?ash:0x937251,wood,8,.156*s)
       }
       fronds(i+size,v+.285,H,2.291*s,true);
       fronds(i+size,v+.285,H+.037,1.651*s,true)
    }else{
       g.stick(x,G+h,z,s*1.027,.096*s,ash,wood,8,.049*s);
       for(let n=0;n<8;n++){
          const an=n*2.4,sx=cos(an)*s,sz=sin(an)*s,y=h+1.338*s+R()*.869*s;
          const i0=i+sx*.724,v0=v+sz*.688,X=A(i0,y,v0);
          g.pin(A(i,h+.611*s,v),X,.039*s,ash,wood,6,.019*s);
          const c=[0x386737,0x54762e,0x405d2d,0x557436][n%4];
          ellipsoid(f,...X,(.426+R()*.191)*s,.521*s,c,plant,7,4);
          for(let u=0;u<39;u++){
             let w=R()*6.28,el=R()*2-1,k=sqrt(1-el*el),b=cos(w)*k,m=sin(w)*k;
             const a=i0+b*.543*s,j=v0+m*.55*s,l=y+el*.563*s,M=A(a,l,j);
             if(u<3){
                ellipsoid(petal,...M,.079,.086,u<1?0xffb32f:0xfe9331,porcelain,6,4);
                petal.stick(...M,.123,.008,fir,plant,4)
             }
             petal.polygon([M,A(a+.087*b-.077*m,l+.131,j+.087*m+.077*b),A(a+.221*b,l+.128,j+.221*m),A(a+.087*b+.077*m,l+.091,j+.087*m-.077*b)],u%3?0x416820:0x6b8c34,plant)
          }
       }
    }
 }
 for(let s of [-1,1]){
    for(let i of [1,-1]){
       planter(4.446*s,5.813*i,1.356,true);
       planter(10.518*s,4.563*i,1.114,false);
       planter(15.67*s,4.963*i,1.029,false);
       planter(20.873*s,5.317*i,1.172,false);
       planter(3.659*s,11.692*i,.856,false);
       const [x,z]=F.at(s*5.245,i*9.342);
       bench(p,g,d,frame(x,z,H.a+(i<0?PI:0)),G,'fern'+s+i,'坐到棕榈树下',H.a+(i<0?PI:0)+s*i*.319,.181,72)
    }
    const [x,z]=F.at(s*21.72,0);
    bench(p,g,d,frame(x,z,H.a+s*PI*.5),G,'shade'+s,'在花房歇脚',H.a+s*PI*.5,.061,66);
    for(let a of [1,-1]){
       const u=s*18.326,v=6.638*a;
       B(g,u,.296,v,3.016,.592,1.119,old,49);B(g,u,.587,v,3.221,.111,1.222,cap,bronze);block(u,v,3.13,1.161,'育苗台');
       for(let j=0;j<6;j++){
          fronds(u-1.279+j*.491,v,.621,.676,false);
          for(let k of [1,-1]){
             const a0=A(u-1.23+.49*j,.621,v+k*.138),h=.381+R()*.42;
             petal.stick(...a0,h,.014,moss,plant,4);a0[1]+=h;
             ellipsoid(petal,...a0,.153,.118,j%2?0xffd19a:0xf6f1d9,plant,7,4)
          }
       }
    }
 }
 const [x,z]=F.at(2.838,11.667);
 p.stories.push({id:'citrus',x,z,r:3.163,label:'读一读树上的小牌',visit:(k,tell)=>{
    k.citrus=(k.citrus||0)+1;
    tell(k.citrus%2?'“阿尔玛家的甜橙。建城第九年，从船上带下来的第六颗籽。” 下面有一行小字，写着今年的第一篮送去旧岸面包房。':'木牌背面贴着这星期的雨水记录，还有一行铅笔字。“枝条可以带回家。记得来告诉我，第一次开花是哪一天。”',6670)
 }});
 p.add(g,{role:'orangery',cut:1840});p.add(d,{role:'ironwork',cut:195,layer:false});
 p.add(f,{role:'ferns',cut:610,layer:false});p.add(petal,{role:'oranges',cut:87,layer:false,cast:false});
 p.add(gl,{role:'glasshouse',panel:true,cut:706,layer:false})
}


// A short spool, the long bridle, the diamond and its tails move as a unit.
function kite(p){
 const x=-366.854,z=-72.937,a=-2.174,body=makeKiteDay(T);
 peopleBounds(body.root);
 body.root.rotation.y=a;body.root.position.set(x,Y+.02,z);
 p.scene.add(body.root);const shade=localBody(p,body.root,.022);
 const root=p.group('Luna · swallowtail'),k=new Draw('Battened silk');
 const centre=[0,0,-.11],north=[0,.683,0],tip=[0,-.975,0];
 for(let s of [-1,1]){
    const P=[s*.822,.099,.196],l=[s*.465,.356,.114];
    k.polygon([centre,north,l],0xffe8ac,cloth);
    k.polygon([centre,l,P],s>0?0xff7b36:0x25556c,cloth);
    const t=[s*.298,-.596,.058];
    k.polygon([centre,P,t],s<0?0xe34127:0xf9a028,cloth);
    k.polygon([centre,t,tip],s<0?0xffca6d:0x23536c,cloth);
    k.pin(P,centre,.007,0xb7a279,wood,4);
 }
 k.pin(north,tip,.008,0x8b6526,wood,4);
 p.add(k,{parent:root,layer:false,role:'kite'});
 const N=38,nt=29,V3=T.Vector3,ori=new V3(),dir=new V3(),A=new V3(),B=new V3(),target=new V3(),seam=new V3(),wind=new V3(sin(a),0,cos(a)),side=new V3(cos(a),0,-sin(a));
 const tether=new T.BufferGeometry(),cord=new T.BufferAttribute(new Float32Array((N+1)*3),3);
 tether.setAttribute('position',cord);
 const line=new T.Line(tether,new T.LineBasicMaterial({color:0x533a24,transparent:true,opacity:.52,depthWrite:false}));line.frustumCulled=false;
 p.scene.add(line);
 const strips=[0xd74418,0xffd17d].map(color=>{
    const g=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(nt*6),3);g.setAttribute('position',pos);
    const id=[];for(let j=0;j<nt-1;j++){let i=j*2;id.push(i,i+1,i+2,i+2,i+1,i+3)}
    g.setIndex(id);const mesh=new T.Mesh(g,new T.MeshBasicMaterial({color,side:T.DoubleSide}));
    mesh.frustumCulled=false;p.scene.add(mesh);
    return {mesh,pos}
 });
 let update=-10;
 const hideRef={x,z,r:.668,label:'放风筝的一家人'};
 p.props.push(hideRef);
 p.gardens.take(x,z,6.224);
 const story={id:'kite',x,z,r:0,label:'问问今天的风',visit:(b,tell)=>{
    b.kite=(b.kite||0)+1;
    tell(b.kite%2?'“你也看见那两条尾巴了？我爸说他搭船来的时候，往下看，我们这里也是蓝色的，只有河边一根橙色的细线。”':'“风小的时候，要向后走几步。看，一只手就能让它飞起来。”',5720)
 }};
 p.stories.push(story);
 p.ticks.push((q,t)=>{
    const dist=p.camera.position.distanceToSquared(body.root.position);
    const flying=q.m>474&&q.m<1149&&q.rain<.007&&q.dark<.551;
    hideRef.away=!flying;story.r=flying?2.92:0;
    body.root.visible=root.visible=line.visible=flying&&dist<137**2;
    for(let r of strips)r.mesh.visible=root.visible;
    if(!root.visible||abs(update-t)<(dist>1721?.084:.009))return;
    update=t;body.tick(t);shade(q);
    body.outlet.getWorldPosition(ori);body.outlet.getWorldDirection(dir);
    const L=21.1+1.481*sin(.32*t)+.281*sin(1.78*t),variation=2.364*sin(.44*t+1.631)+.511*sin(1.697*t);
    target.copy(ori).addScaledVector(wind,L).addScaledVector(side,variation);
    target.y+=15.21+1.179*cos(.422*t)+.376*sin(1.551*t)+1.5*q.breeze;
    root.position.copy(target);
    root.rotation.set(-.641+.116*sin(.991*t),a+.106*cos(.749*t),.148*sin(1.52*t)-.062*variation,'YXZ');
    seam.set(...centre).applyQuaternion(root.quaternion).add(target);
    for(let j=0;j<=N;j++){
       const u=j/N,v=1-u;
       A.lerpVectors(ori,seam,u);
       if(j>0&&j<N){
          B.copy(ori).addScaledVector(dir,ori.distanceTo(seam)*u);
          A.y-=.323*sin(PI*u);
          A.lerp(B,v**5)
       }
       cord.setXYZ(j,A.x,A.y,A.z)
    }
    cord.needsUpdate=true;
    strips.forEach(({pos},i)=>{
       B.set(...tip).applyQuaternion(root.quaternion).add(target);
       for(let j=0;j<nt;j++){
          const u=j/(nt-1),k=-11.53*u+4.401*t+i,b=.317*u*sin(k),r=(i-.5)*.849;
          A.copy(B).addScaledVector(wind,(2.271+q.breeze*.311)*u+.138*u*cos(k))
           .addScaledVector(side,r*u+b+.17*u*sin(k*2.33));
          A.y-=u*(1.907+.171*cos(k))+u*sin(PI*u)*.481;
          const w=.0431-.014*u;
          pos.setXYZ(j*2,A.x-side.x*w,A.y+w*.392,A.z-side.z*w);
          pos.setXYZ(j*2+1,A.x+side.x*w,A.y-w*.392,A.z+side.z*w)
       }
       pos.needsUpdate=true
    })
 })
}

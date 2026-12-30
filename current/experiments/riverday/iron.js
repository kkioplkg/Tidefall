import * as T from 'three';
import {Draw,linear,chord,frame,pave,slate,bronze,glow,wood,brick,C,capsule,oct,solid} from './mesh.js';
import {reachEdge,strandZone} from './strand.js';
import {bankGates} from './bank-plan.js';
import {piers} from './channelrun.js';
import {gauge,road,link,banks,originWidth} from './layout.js';
const {PI,sin,cos,hypot,min,max,abs,ceil,floor,round,atan2}=Math;
const black=0x203033,blue=0x2c454a,ash=0x4b5153,green=0x465754,bronzed=0x78654f,pine=0x385253;
function turned(g,rings,n=10,color=black,k=0){
 for(let j=1;j<rings.length;j++){
    let [h,r]=rings[j-1],[y,s,c,m]=rings[j];
    g.stick(0,h,0,y-h,r,c||color,m||k,n,s)
 }
}
function feather(g,f,p,q,c){
 // Cross sections normal to the filigree. The seam follows the folded
 // spine of a forged leaf; each rib catches a little reflected light.
 const [x,y,w,d,b,a]=p,[X,Y,W,D,B,A]=q;
 function ring(u,v,r,m,z,t){
    const pos=(n,j)=>[f*(u+n*cos(t)),v+n*sin(t),z+j];
    return [pos(-r,0),pos(-.689*r,.621*m),pos(0,m),pos(.689*r,.621*m),pos(r,0),pos(.59*r,-.761*m),pos(-.59*r,-.761*m)]
 }
 const J=ring(x,y,w,d,b,a),K=ring(X,Y,W,D,B,A);
 for(let i=0;i<J.length;i++){
    const j=(i+1)%J.length;
    const l=[J[i],K[i],K[j],J[j]];
    g.polygon(f===1?l:l.reverse(),c,36)
 }
}
function cast(full){
 let g=new Draw(full?'Iris · large fleur':'Iris · pike');
 if(full){
    turned(g,[[.088,.016],[.365,.013],[.482,.018],[.78,.019],[1.412,.016],[1.424,.018],[1.439,.016],[1.451,.027],[1.458,.026],[1.463,.018],[1.475,.017],[1.48,.022],[1.486,.026],[1.495,.026],[1.504,.023],[1.519,.019]],12,black,36);
    const heart=[[0,1.477,.018,.021,0,.0],[0,1.51,.0178,.019,.0,.0],[0,1.537,.0237,.023,0,.0],[0,1.559,.024,.021,0,0],[0,1.592,.017,.016,0,.0],[0,1.624,.0123,.009,0,0],[0,1.65,.00118,.0014,0,0]];
    const petal0=[[.016,1.48,.006,.006,.0,-.43],[.027,1.513,.014,.015,.0025,-.416],
     [.044,1.532,.0187,.018,.003,-.952],[.061,1.536,.0187,.018,.005,-1.507],[.077,1.529,.0173,.017,.004,-1.957],
     [.086,1.516,.0145,.016,.003,-2.703],[.084,1.502,.0115,.012,.006,-3.416],[.071,1.489,.0012,.002,.01,-3.647]];
    function smoothCurve(path){
       const next=[path[0]];
       for(let i=1;i<path.length;i++){
          const a=path[i-1],b=path[i];
          for(let t of [.19,.81])next.push(a.map((x,j)=>x+(b[j]-x)*t))
       }
       next.push(path.at(-1));return next
    }
    const petal=smoothCurve(petal0.map(([x,y,w,d,z,a])=>[x*.885,y+.014,w*.831,d,z,a]));
    for(let i=1;i<heart.length;i++)feather(g,1,heart[i-1],heart[i],black);
    for(let side of [1,-1])for(let j=1;j<petal.length;j++)feather(g,side,petal[j-1],petal[j],black);
    g.stick(0,1.491,0,.0027,.0269,bronzed,bronze,16)
 }else turned(g,[[.091,.012],[1.372,.012],[1.386,.015],[1.411,.017],[1.464,.016],[1.53,.0007]],7,black,36);
 return g.geometry()
}
function column(){
 const g=new Draw('Iris · corner standard');
 turned(g,[[0,.062],[.11,.068],[.17,.057],[.19,.061],[.216,.049],[.748,.038],[1.19,.047],[1.24,.039],[1.31,.046],
    [1.362,.062],[1.392,.063],[1.406,.047],[1.452,.04],[1.489,.066],[1.536,.053],[1.56,.022],[1.623,.002]],9);
 for(let h of [.237,1.347,1.419])g.stick(0,h,0,.011,.059,bronzed,bronze,9);
 return g.geometry()
}
function barRun(){
 const g=new Draw('Iris · promenade baluster');
 turned(g,[[.021,.022],[.098,.023],[.164,.015],[.782,.012],[.914,.017],[1.004,.024]],6,blue);
 return g.geometry()
}
export function lamps(g,x,y,z,m=1,shade=0xffcd7c,power=2.893){
 const U=(l,h,a,b,color,k=0,n=7)=>g.stick(x,y+l*m,z,(h-l)*m,a*m,color,k,n,b*m);
 U(-.029,.18,.176,.167,black);
 U(.17,.438,.145,.119,blue);
 U(.406,.531,.105,.073,bronzed,bronze);
 U(.523,3.37,.068,.042,black);
 U(2.972,3.1,.087,.079,blue);
 U(3.361,3.438,.096,.203,black);
 U(3.433,3.52,.23,.209,bronzed,bronze,6);
 U(3.508,3.989,.172,.244,linear(shade,power),glow,6);
 U(3.983,4.023,.309,.302,black);
 U(4.011,4.232,.296,.079,blue);
 U(4.223,4.39,.059,.014,bronzed,bronze);
 for(let j=0;j<6;j++){
    const a=j*PI/3;
    g.pin([x+.175*sin(a)*m,y+3.507*m,z+.175*cos(a)*m],[x+.246*sin(a)*m,y+3.987*m,z+.246*cos(a)*m],.011*m,black,0,4)
 }
}
export function railing(ctx){
 const {add,wall,scene,lod,totals}=ctx;
 const types=[cast(true),cast(false),column(),barRun()],batches=new Map();
 const thin=new Draw('Willow · continuous rails');
 const base=new Draw('Willow · sill and steps');
 const posts=new Draw('Willow · iron lanterns');
 const light=[];
 const temp=new T.Object3D();
 function put(k,x,y,z,r=0,m=1){
    const key=[floor(x/28),floor(z/28),k].join('/');
    if(!batches.has(key))batches.set(key,{k,list:[]});
    temp.position.set(x,y,z);temp.rotation.y=r;temp.scale.setScalar(m);temp.updateMatrix();
    batches.get(key).list.push(temp.matrix.clone())
 }
 function join(station,origin,end,options){
    const f=station,{iris=false,footing=true,lamp=0,height=()=>road,interval=3.011}=options;
    const steps=round((end-origin)/interval),run=(end-origin)/steps;
    const pieces=max(4,round(run/(iris?.311:.254)));
    let prev=0;
    for(let i=0;i<=steps;i++){
       const u=i*run+origin,[x,z]=f.at(u),a=height(u);
       const old=iris?1:.751;
       if(lamp&&i%lamp===0&&!(iris&&abs(x)<6.35)){
          // Small frosted lanterns on the landward approach. The central
          // lookout retains its bright guides facing the river.
          const nearHomes=z>10&&z<88&&x>45&&x<66;
          const approach=!nearHomes&&x>21&&x<67&&z>-.7&&z<20;
          lamps(posts,x,a,z,iris?1.026:1.036,0xffcd7c,nearHomes?.354:approach?.611:2.893);
          light.push([x,a+3.756,z,0xffc77b,nearHomes?4.916:approach?5.121:6.447,nearHomes?2.463:approach?3.463:6.401,0,nearHomes?.009:approach?.021:.093])
       }else if(iris&&abs(x)<2.79)put(0,x,a,z,f.a);else put(2,x,a,z,f.a,old);
       if(!i){prev=a;continue}
       const d=u-run;
       if(footing){
          thin.truss(f.p(u,a+.048),f.p(d,prev+.048),.259,.152,0x908273,slate);
          thin.truss(f.p(u,a+.107),f.p(d,prev+.107),.277,.063,0xbaa288,slate);
       }
       const h=iris?1.352:options.quay?1.05:1.104;
       for(let y0 of [.283,h]){
         thin.truss(f.p(d,prev+y0),f.p(u,a+y0),y0===h?.074:.048,y0===h?(iris?.031:.039):.031,black);
       }
       if(!iris)thin.truss(f.p(d,prev+h+.021),f.p(u,a+h+.021),.068,.019,bronzed,bronze);
       for(let j=0;j<pieces;j++){
          const s=d+run*j/pieces,t=s+.5*run/pieces;
          const [X,Z]=f.at(s);
          if(j)put(iris?0:3,X,height(s),Z,f.a,iris?1:options.quay?1.056:1.112);
          if(iris){
             let [x,z]=f.at(t);
             put(1,x,height(t),z,f.a)
          }
       }
       prev=a
    }
 }
 for(let z of [.119,originWidth-.16]){
    const [l,r]=banks(z),P=chord([l-.17,z],[r+.167,z]);
    join(P,0,P.len,{iris:true,interval:2.984,lamp:5});
 }
 for(let i=1;i<gauge.length&&gauge[i][0]<1828;i++){
    const [z,l,r]=gauge[i-1],[Z,L,R]=gauge[i];
    if(z< -374||z<0&&Z> -originWidth)continue;
    for(let j=0;j<2;j++){
       const a=j?.134:-.134;
       const f=chord([(j?r:l)+a,-z],[(j?R:L)+a,-Z]);
       const [cx,cz]=j?[link.x,link.z]:[link.X,link.Z];
       const [iside,dist]=f.uv(cx,cz);
       const gap=link.half+1.492;
       function run(s,e){
          if(e-s<1.643)return;
          if(!j&&strandZone((z+Z)*.5)){
              if(z>=176.9&&Z<385.46)return;
              join(f,s,e,{lamp:0,interval:3.26,height:t=>reachEdge(z+(Z-z)*t/f.len)})
           }else join(f,s,e,{lamp:6,interval:3.26})
       }
       const shore=j&&bankGates.find(q=>q.seg===z);
       if(shore){
          const {from,to}=shore;
          join(f,0,from,{interval:3.26,lamp:6,quay:true});
          join(f,to,f.len,{interval:3.26,quay:true});
          continue
       }
       const slip=j&&piers.find(q=>q.seg===z);
       if(slip){
          run(0,f.len*.5-2.082);run(f.len*.5+2.082,f.len)
       }else if(abs(dist)<gap&&iside> -gap&&iside<f.len+gap){
          run(0,iside-gap);run(iside+gap,f.len)
       }else run(0,f.len)
    }
 }
 for(let s of [-1,1]){
    const w=link.half-.247;
    const p=chord(link.at(0,w*s),link.at(link.len,w*s));
    join(p,0,p.len,{interval:link.len/48,height:link.level,lamp:6})
 }
 for(let {list,k} of batches.values()){
    const o=new T.InstancedMesh(types[k],wall,list.length);
    for(let i=0;i<list.length;i++)o.setMatrixAt(i,list[i]);
    o.computeBoundingBox();o.computeBoundingSphere();o.name=types[k].name;
    o.castShadow=true;o.receiveShadow=true;
    scene.add(o);
    lod.push({o,b:o.boundingBox.clone(),hide:0,cut:[29,33,124,33][k]});
    totals['forging']=(totals['forging']||0)+o.count*o.geometry.index.count/3;
 }
 add(thin,{role:'gates'});add(posts,{role:'lamps'});
 // Append window light registered by the towers before the streetlamps.
 ctx.streetLights=ctx.streetLights?.length?light.concat(ctx.streetLights):light
}

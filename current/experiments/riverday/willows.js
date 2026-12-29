// The open ground behind the first apartment was once a paved turning
// apron. A small music pavilion and garden now link it to the river walk.
import * as T from 'three';
import {Draw,frame,ring,chord,linear,bronze,wood,glow,grass,street,slate,plant,rng,oval} from './mesh.js';
import {thread} from './boulevard.js';
import {road as S,banks,bandstand as B} from './layout.js';
import {bench} from './commons.js';
import {ellipsoid,tube} from '../highline/detail.js';
import {lamps} from './iron.js';
const {PI,sin,cos,abs,hypot,min,max,round}=Math,turn=2*PI;
const limestone=0xc8b397,iron=0x283d3f,reed=0x406454,gold=0xb28b54,teak=0x925837,ash=0x704f34;
const warm=linear(0xffce86,1.16);
const {x:X,z:Z}=B,view=B.entry-PI/3;
function canopy(p,g,d){
 const n=12;
 const radial=(a,r,h)=>[X+r*sin(a),S+h,Z+r*cos(a)];
 g.stick(X,S-.13,Z,.13+B.rim,B.border,limestone,slate,72);
 for(let k of [6.44,6.69,7.14,9.413])ring(g,X,Z,S+.095,k,.073,k>7?0x6c7167:gold,49,72,.016);
 g.stick(X,S+.085,Z,B.rise-.085,B.deck,teak,wood,60);
 ring(g,X,Z,S+.127,2.383,.067,gold,bronze,60,.017);
 for(let i=0;i<24;i++){
    let a=i*turn/24;
    const base=radial(a,2.365,.132),l=radial(a-.093,.831,.132),r=radial(a+.093,.831,.132);
    d.polygon([l,r,base],i%2===0?0xbf9560:0x592e22,49);
    d.beam([base[0],base[2]],[X+6.33*sin(a),Z+6.33*cos(a)],S+.125,.012,.028,ash,wood)
 }
 // Twelve fluted cast-iron posts, open spandrels and copper standing seams.
 const curve=[[7.87,5.19],[7.354,5.316],[5.211,5.743],[3.651,6.18],[2.53,6.661],[1.63,7.371],[1.37,7.589]];
 for(let j=0;j<n;j++){
    const a=view+PI/n+j*turn/n,A=a+turn/n;
    const [x,,z]=radial(a,6.861,0),F=frame(x,z,a);
    p.props.push({x,z,r:.337,label:'凉亭立柱'});
    for(let [h,l,r,R,c,k]of [[.09,.423,.327,.282,limestone,4],[.488,.143,.298,.219,gold,48],[.581,.652,.196,.154,iron,49],[1.208,3.47,.127,.117,iron,49],[4.556,.35,.151,.308,iron,49],[4.888,.253,.333,.369,gold,48]]){
       g.stick(x,S+h,z,l,r,c,k,10,R);
    }
    for(let h of [.735,1.189,1.298,3.943,4.421,4.597])d.stick(x,S+h,z,.071,h<1.2?.196:.158,gold,48,10);
    for(let r of [-1,1]){
       const Q=frame(x,z,a+PI/n*r);
       const arch=Array.from({length:11},(_,i)=>{const h=i*PI/20;return Q.p((1-cos(h))*1.56*r,S+3.508+1.484*sin(h),0)});
       tube(d,arch,.057,reed,49,6);
       for(let h of [.19,.433,.803])d.pin(Q.p(r*h,S+4.956,0),Q.p(r*h,S+3.508+1.484*Math.sqrt(1-(1-h/1.56)**2),0),.032,gold,48,6)
    }
    if(j%3===0){
       const F=frame(x,z,a+PI);
       bench(p,g,d,frame(...F.at(0,-1.044),a+PI),S+B.rim,'willow-rest-'+j,'坐在灯下看花园',a+PI,-.03,69)
    }
    for(let k=1;k<curve.length;k++){
       const [r,h]=curve[k-1],[u,y]=curve[k];
       g.polygon([radial(a,r,h),radial(A,r,h),radial(A,u,y),radial(a,u,y)],j%4===0?0x457569:0x325f55,49);
       for(let f of [0,.333,.667]){
          const at=(r,h)=>radial(a+f*turn/n,r*(f?.971:1),h+.018);
          d.pin(at(r,h),at(u,y),f?.028:.074,f?0x244644:gold,f?49:48,5)
       }
       d.pin(radial(a,r,h-.154),radial(a,u,y-.151),.087,teak,wood,6)
    }
    for(let [r,y,h,w,c,k]of [[7.882,5.179,.163,.156,iron,49],[7.883,5.217,.09,.206,gold,48],[6.872,4.967,.227,.431,iron,49],[6.866,4.828,.037,.283,linear(0xffbe63,.254),glow]]){
       const B=t=>[X+r*sin(t),Z+r*cos(t)];
       g.beam(B(a),B(A),S+y,h,w,c,k)
    }
    const at=radial(a,4.363,0),end=4.131+.321*sin(j*2.7);
    d.stick(at[0],S+end,at[2],1.968,.018,iron,49,5);
    ellipsoid(d,at[0],S+end,at[2],.179,.248,warm,glow,10,7);
    for(let r of [-1,1])d.stick(at[0],S+end+r*.202,at[2],.081,.137,gold,48,8,.126)
 }
 for(let [h,H,r,R,c,k]of [[7.411,.269,1.588,1.59,iron,49],[7.645,.713,1.314,1.273,warm,glow],[8.344,.198,1.497,1.691,gold,48],[8.54,.758,1.728,.508,reed,49],[9.282,.572,.516,.132,reed,49],[9.832,1.01,.078,.032,gold,48]])g.stick(X,S+h,Z,H,r,c,k,12,R);
 for(let i=0;i<n;i++){
    const a=i*turn/n;
    g.pin(radial(a,1.338,7.429),radial(a,1.331,8.394),.086,iron,49,6)
 }
 ellipsoid(g,X,S+10.344,Z,.179,.192,gold,48,12,8);
 p.streetLights.push([X,S+4.224,Z,0xffc479,10.39,4.137,1,0])
}


export function willows(p){
 const g=new Draw('Willow · promenades and pavilion'),d=new Draw('Willow · painted arcades'),buds=new Draw('Willow · late roses');
 const R=rng(234667),U=[],ways=[];
 function curve(points,w=2.1,y=.027,closed=false){
    const a=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),closed);
    const n=round(a.getLength()/2.294);
    const path=[];
    for(let i=0;i<=n;i++){
       const t=i/n,{x,z}=a.getPointAt(t),m=a.getTangentAt(t);
       let L=frame(x,z,Math.atan2(m.x,m.z));path.push(L);U.push([L.x,L.z,w]);
       if(i===0)continue;
       const prev=path[i-1];
       for(let [l,r,c,k] of [[-w,w,0xb49d80,street],[-w-.218,-w,0xc6b8a2,4],[w,w+.218,0xc6b8a2,4]]){
          g.polygon([prev.p(l,S+y,0),L.p(l,S+y,0),L.p(r,S+y,0),prev.p(r,S+y,0)],c,k)
       }
    }
    ways.push(thread(path.map(({x,z})=>[x,z]),false));return path
 }
 // The gravel circuit has two short connections to the river, a cut
 // through the bandstand and a north path to the apartment courtyard.
 const route=curve([[76,131],[98,109],[136,106],[167,115],[193,138],[202,168],[189,196],[157,210],[108,214],[77,207],[66,182],[69,154]],2.26,.031,true);
 // Bring the two paths in on the four cardinal gaps between columns.
 const axis=(r,k)=>[X+sin(view+k*PI/6)*r,Z+cos(view+k*PI/6)*r];
 curve([[61,112],[76,131],axis(-14,2),axis(-7,2),[X,Z],axis(7,2),axis(14,2),[149,169],[193,182],[226,180],[263,168]],1.78,.022);
 curve([[52,226],[77,207],[93,185],axis(-14,5),axis(-7,5),[X,Z],axis(7,5),axis(14,5),[117,125],[113,106],[93,91],[84,78],[84,65]],1.931,.017);
 for(let [i,K]of route.entries()){
    if(i%12!==5)continue;
    const [x,z]=K.at(3.62,0);
    if(U.some(([a,b,w])=>hypot(x-a,z-b)<w+.64))continue;
    lamps(g,x,S,z,.812,0xffd595);p.props.push({x,z,r:.185,label:'花园路灯'});
    p.streetLights.push([x,S+3.05,z,0xffbc71,5.236,4.528,1,0])
 }
 canopy(p,g,d);
 const free=[],queue=[];
 function freeSpot(x,z,r){
   return !U.some(([i,j,t])=>hypot(x-i,z-j)<t+r+.57)&&hypot(x-X,z-Z)>10+r&&
          !free.some(([a,b,y])=>hypot(x-a,z-b)<y+r+.76)&&
          x>banks(z)[1]+16+r&&z>=94&&z<227&&x<231
 }
 for(let [i,[x,z,a]] of [[82.28,160.73,.315],[130,122.9,.751],[130.37,180.2,2.615],[66.57,215,.797],[89.48,119.83,.45]].entries()){
    if(!freeSpot(x,z,1.483))continue;
    bench(p,g,d,frame(x,z,a),S,'linn-shade-'+i,'在花园长椅上坐一会儿',a,.012,64);
    free.push([x,z,1.483])
 }
 function herb(x,z,r){
    free.push([x,z,r]);p.props.push({x,z,r,label:'花圃'});
    g.stick(x,S-.078,z,.352,r,limestone,4,28,r*.988);
    g.stick(x,S+.276,z,.076,r*1.006,0xb8ac93,4,28);
    g.stick(x,S+.348,z,.053,r*.936,0x393722,wood,28);
    for(let j=0;j<r*8;j++){
       const a=j/r*5.71,t=(r-.47)*Math.sqrt(R()),X=x+t*sin(a),Z=z+t*cos(a),h=.229+.354*R();
       g.stick(X,S+.364,Z,h*.899,.414,0x465530,plant,7,.553);
       g.stick(X,S+.374+h*.866,Z,h*.471,.543,j%2?0x506a3c:0x678242,plant,8,.193);
       for(let k=0;k<13;k++){
          const q=R()*turn,l=.412*Math.sqrt(R()),H=.384+h*(1.412-l*.428),m=.037+.043*R();
          ellipsoid(buds,X+l*sin(q),S+H,Z+l*cos(q),m,m*.936,[0xf2b29e,0xf9d6ad,0xfdf1dd,0x977ac7,0x994868][k%5],15,5,3)
       }
    }
 }
 for(let j=0;j<174;j++){
    const K=route[Math.floor(R()*route.length)],r=1.45+1.278*R();
    const [x,z]=K.at((R()>.49?1:-1)*(4.11+r+R()*2.43),0);
    if(!freeSpot(x,z,r))continue;
    herb(x,z,r);
    if(free.length>16)break
 }
 for(let [x,z,u,v,n]of [[85,98,28,19,28],[125,111,24,14,19],[222,136,23,78,73],[191,213,41,18,54],[77,211,42,29,48],[86,169,29,54,36],[139,192,29,16,13],[167,141,28,19,18]]){
    for(let i=0;i<n;i++){
       const a=turn*R(),r=Math.sqrt(R()),h=.52+.821*R(),b=x+r*u*sin(a),c=z+r*v*cos(a);
       if(!freeSpot(b,c,2.633))continue;
       const kind=R()<.156?1:R()<.623?2:0;
       // Put only low crowns across the tower's southern sight line.
       const m=b<117&&c<156?h*.527:h;
       p.elm.add(b,c,m,kind,S,.876+.281*R());
       p.props.push({x:b,z:c,r:.188+.19*m,label:'园树'});
       free.push([b,c,2.583]);queue.push([b,c,m])
    }
 }
 p.add(g,{role:'gardens',layer:true});
 p.add(d,{role:'garden structure',cut:192,layer:false});
 p.add(buds,{role:'wildflowers',cut:94,cast:false,layer:false});
 p.willowGarden={trees:queue.length,features:free.length,ways,clearance:U}
}


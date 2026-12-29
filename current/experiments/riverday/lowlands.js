// A planted landscape beyond the urban blocks. The river remains the
// organising line. Leave a long view between hay meadows and carr woodland.
import * as T from 'three';
import {rng} from './mesh.js';
import {banks} from './layout.js';
import {windStudy} from './wind/edition.js';
import {pools} from './meadows.js';
const {sin,cos,PI,floor,min,max,abs,ceil,hypot,sqrt,round}=Math;
import {verge} from './reach/path.js';
import {reachStudy} from './wind/edition.js';
export function lowlands(p){
 const rand=rng(419320),toss=()=>rand()-.5;
 // A 4 m survey grid is only needed for land use and broad canopy shade.
 // It does not carry a picture of the landscape or a baked lighting pass.
 const n=2048,c=document.createElement('canvas');
 c.width=c.height=n;const ctx=c.getContext('2d',{alpha:false});
 ctx.fillStyle='#800000';ctx.fillRect(0,0,n,n);
 ctx.setTransform(.25,0,0,.25,1024,1280);
 ctx.lineJoin='round';ctx.lineCap='round';
 const trace=pts=>{
    ctx.beginPath();ctx.moveTo(...pts[0]);for(let j=1;j<pts.length;j++)ctx.lineTo(...pts[j])
 };
 const hedge=[],path=[],plants=[],cells=new Map();
 const road=(s,w=5.93)=>path.push([s,w]);
 const country=(x,z)=>x< -1192||x>1205||z< -1847||z>389;
 const key=(x,z)=>floor(x/6)+8192*floor(z/6);
 const register=(x,z)=>cells.set(key(x,z),true);
 for(let t of p.elm.data)register(t.x,t.z);
 function plant(x,z,v,id,u){
    if(windStudy&&hypot(x+2672,z+3800)<325)return;
    if(reachStudy&&z< -1810){
       const d=verge(x,z);
       if(d<3.75+1.7*v||x< -2981&&z< -3675||x>banks(z)[1]&&x<172&&z< -2310)return;
       if(z< -2163&&z> -3110&&x< -1210&&x> -1738&&sin(x*.132+z*.123)<.891)return
    }
    if(!country(x,z)||abs(x)>3784||z< -4570||z>2730||cells.has(key(x,z)))return;
    const y=p.groundAt(x,z);
    if(y==null||y<.52)return;
    if(z>372||z< -1820){
       const [l,r]=banks(z);
       if(x>l-3.2&&x<r+3.2)return
    }
    register(x,z);
    p.elm.add(x,z,v,id,y-.154,u);
    plants.push([x,z,v])
 }
 function hedgeRow(s,f=1){
    hedge.push(s);
    let i=0;
    for(let j=1;j<s.length;j++){
       const [x,z]=s[j-1],[a,b]=s[j],d=hypot(x-a,z-b),n=max(1,ceil(d/9.87));
       for(let h=0;h<n;h++){
          const t=(h+rand()*.891)/n;
          if(rand()>f*(.613+.357*cos(.194*i++)))continue;
          const u=x+(a-x)*t+toss()*8.9,v=z+(b-z)*t+toss()*8.9;
          plant(u,v,.521+rand()*.646,rand()<.263?1:2,.76+rand()*.388)
       }
    }
 }
 // Fields are laid along a winding lane. Widths and alignment on either
 // side are independent, while the inner margin follows the same curve.
 function fairway(x,z,a,span,left,right){
    const c=cos(a),s=sin(a),seed=rand()*5;
    const to=(u,v)=>{
       const U=u+31*sin(u*.006+v*.003+seed)+v*.096*cos(.007*u+seed),
             V=v+42*cos(.008*u+seed)+23*sin(.013*u-.005*v);
       return [x+U*c-V*s,z+U*s+V*c]
    };
    function line(a,b,c,d){
       const n=max(5,ceil(hypot(a-c,b-d)/32));
       return Array.from({length:n+1},(_,i)=>to(a+(c-a)*i/n,b+(d-b)*i/n))
    }
    road(line(0,0,span,0),6.4);
    for(let side of [-1,1]){
       const end=side<0?left:right;
       let u=rand()*54+14;
       while(u<span-110){
          const W=min(span-u,124+rand()*258),U=u+W;
          let v=9;
          while(v<end-79){
             let V=min(end-42*rand(),v+108+rand()*213);
             if(V<v+41)break;
             const P=line(u,side*v,U,side*v),Q=line(U,side*v,U,side*V),R=line(U,side*V,u,side*V),S=line(u,side*V,u,side*v);
             const patch=P.concat(Q,R,S),k=rand()**1.28;
             if(rand()<.88){
                ctx.fillStyle='rgb('+round(38+196*k)+',0,0)';trace(patch);ctx.fill();
                if(rand()<.56){
                   ctx.strokeStyle='rgba(127,0,0,.24)';ctx.lineWidth=7.7;
                   for(let y=v+10;y<V;y+=18){
                      trace(line(u+4,side*y,U-4,side*y));ctx.stroke()
                   }
                }
             }
             if(rand()<.46)hedgeRow(S,.77);
             if(rand()<.38)hedgeRow(R,.626);
             if(rand()<.217)road(S,4.281);
             v=V+4
          }
          u=U+3+rand()*7
       }
    }
 }
 for(let s of [
   [-1234,-3475,1.132,1311,261,247],
   [-302,-2011,-.421,1227,236,217],
   [1021,-2016,-.912,881,229,410],
   [1312,-1931,1.259,1263,201,192],
   [1194,510,.56,1346,282,351],
   [225,1164,-.73,1238,217,321],
   [-1354,1116,-.562,908,337,167],
   [-1824,-584,1.734,1392,408,319],
   [-2239,-2187,.649,946,253,368]
 ])fairway(...s);


 // Plant arcs of alder and willow along only part of a lake. The low,
 // irregular water line is found on the actual triangles of the meadow.
 for(let {x,z,w,d,c,s}of pools.slice(0,10)){
    const k=rand()*7,steps=floor((w+d)*.584);
    let last=[];
    for(let i=0;i<=steps;i++){
       const a=i*PI*2/steps,u=cos(a)*w,v=sin(a)*d;
       const X=u*c+v*s,Z=-u*s+v*c;
       if((.621*sin(3.128*a+k)+.234*cos(8.11*a+k))<-.283){last=[];continue}
       let l=.27,h=1.6;
       for(let j=0;j<8;j++){
          const q=(l+h)*.5,y=p.groundAt(x+q*X,z+q*Z);
          if(y==null||y<1.38)l=q;else h=q
       }
       if(h>1.55){last=[];continue}
       const t=h+7.11/max(w,d),b=[x+X*t,z+Z*t];
       if(last.length&&hypot(b[0]-last.at(-1)[0],b[1]-last.at(-1)[1])>28)last=[];
       if(!last.length)hedge.push(last);
       last.push(b);
       const flank=sin(a*8+k)*18+24;
       for(let j=0;j<3;j++){
          const q=h+(1.52+rand()*flank)/max(w,d);
          plant(x+X*q+toss()*13,z+Z*q+toss()*13,.633+rand()*.901,j===1?0:rand()<.429?1:2,.79+.317*rand())
       }
    }
 }
 // A dark band of windbreaks near the long river. Avoid a continuous
 // straight tree line framing the water and preserve gaps to the horizon.
 for(let [L,R]of [[-4073,-1891],[411,2349]])for(let side of [-1,1]){
    const lane=[];
    for(let z=L;z<R;z+=7.43){
       const [l,r]=banks(z);
       const edge=side===1?r:l;
       const v=cos(z*.018+side)+.75*sin(z*.012-side);
       const extra=41+v*19+rand()*14;
       const a=edge+side*(extra+16*rand());
       if(v>-.57)for(let k=0;k<3;k++)plant(a+side*rand()*32,z+rand()*7,.714+.891*rand(),rand()>.692?0:2,.72+.37*rand());
       lane.push([edge+side*(121+19*sin(.017*z+side)+18*cos(.011*z-side)),z])
    }
    if(side===1&&R<0||side===-1&&L>0)road(lane,5.66)
 }
 // Small, dense masses and unplanted spaces in the river's hinterland.
 for(let j=0;j<101;j++){
    const x=-3029+rand()*6127,z=-4191+rand()*6231;if(!country(x,z))continue;
    const a=rand()*PI,k=rand(),h=32+48*k,w=69+136*k,f=21+81*k;
    for(let b=0;b<f;b++){
       const r=sqrt(rand()),A=rand()*2*PI,d=w*r*sin(A),s=h*r*cos(A)+cos(.022*d)*19;
       plant(x+d*cos(a)-s*sin(a),z+s*cos(a)+d*sin(a),(.61+rand())*(1.235-.44*r*r),rand()<.519?0:2,.62+.538*rand())
    }
 }
 ctx.globalCompositeOperation='lighter';
 for(let a of hedge){
    if(a.length<2)continue;
    ctx.strokeStyle='#004900';ctx.lineWidth=6.43;
    trace(a);ctx.stroke()
 }
 for(let [a,w]of path){
    ctx.strokeStyle='#000073';ctx.lineWidth=w;
    trace(a);ctx.stroke();
    ctx.strokeStyle='#00003f';ctx.lineWidth=w*.512;ctx.stroke()
 }
 for(let {x,z,id,m} of p.elm.data){
    if(abs(x)>4011||z>3001||z< -5051)continue;
    const h=(id===1?2.956:4.79)*m;
    ctx.fillStyle='#004d00';
    ctx.beginPath();ctx.ellipse(x,z,1.51*h,1.35*h,-.71,0,2*PI);ctx.fill();
    ctx.fillStyle='#005b00';
    ctx.beginPath();ctx.ellipse(x-.73*h,z-.47*h,.977*h,.846*h,-.71,0,2*PI);ctx.fill()
 }
 const texture=new T.CanvasTexture(c);
 texture.flipY=false;texture.generateMipmaps=true;
 texture.minFilter=T.LinearMipMapLinearFilter;
 texture.magFilter=T.LinearFilter;
 p.io.floodLayer.value=texture;
 p.lowlands={trees:plants.length,meadows:path.length,hedges:hedge.length}
}


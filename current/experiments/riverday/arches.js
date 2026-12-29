import {Draw,oct,solid,edgeLoop,bronze,slate,brick,satin,wood,glow,linear,rng,frame} from './mesh.js';
import {link as f,road} from './layout.js';
const {sin,cos,max,min,abs,PI,hypot,floor,round}=Math;
const sandstone=0x998271,dark=0x4a4b49,cap=0xb69d78,trim=0xd6c49e,iron=0x263942,gilt=0xb7945f;
const flame=linear(0xffb354,2.753);
export function arches(ctx){
 const {add,streetLights}=ctx,W=f.half,g=new Draw('Seven narrows · cutwaters'),detail=new Draw('Seven narrows · instruments'),deck=new Draw('Seven narrows · promenade');
 const position=[0,.177,.387,.613,.823,1].map(v=>f.len*v);
 function octagon(u,w,d,r,y,Y,c,k=0,offset=0){
   const [X,Z]=f.at(u,offset);
   const foot=oct(X,Z,w,d,r,f.a);
   solid(g,foot,y,Y,c,k,cap)
 }
 for(let j=0;j<position.length;j++){
    const u=position[j],Y=f.level(u),[X,Z]=f.at(u);
    const W1=j%5===0?11.726:W+.166,main=j===2||j===3;
    const wide=main?4.841:3.312;
    octagon(u,wide+1.67,W1*2+2.41,1.68,-3,.627,dark,brick);
    octagon(u,wide+.8,W1*2+1.714,1.577,.62,.881,cap);
    octagon(u,wide,W1*2+1.246,1.361,.864,Y-.776,sandstone,brick);
    octagon(u,wide+.51,W1*2+1.558,1.427,Y-1.425,Y-.834,cap);
    for(let s of [-1,1]){
       let R=main?2.117:1.371;
       let v=s*(W1+.411);
       const [x,z]=f.at(u,v);
       g.stick(x,-1,z,2.138,R+.23,dark,slate,8,R+.07);
       g.stick(x,1.13,z,Y-2.1,R,0x867669,brick,8,R*.899);
       g.stick(x,Y-1.244,z,.454,R+.097,dark,slate,8,R+.216);
       for(let k of [-1,0,1]){
          const u=k*.784,vv=Math.sqrt(1-u*u);
          let [p,q]=f.at(position[j]+R*.946*u,v+s*R*.954*vv);
          if(Y>4.2){
             g.stick(p,Y-2.286,q,.755,.139,flame,glow,6,.167);
             g.stick(p,Y-2.483,q,.211,.239,iron,0,6,.271)
          }
       }
       if(Y>4.62){
          g.stick(x,Y-1.046,z,1.095,R+.08,0x826b59,slate,8,R);
          g.stick(x,Y+.026,z,.144,R+.118,trim,0,8)
       }
    }
    if(j===0)continue;
    const a=position[j-1],b=u;
    const A=f.level(a),B=Y,top=f.level((a+b)*.5);
    const lo=a+1.833,hi=b-1.833;
    const span=hi-lo;
    const xAt=t=>lo+span*t;
    const at=t=>{
       const x=xAt(t);
       const y0=min(1.12,(A-1.656)*.68),y1=min(1.12,(B-1.656)*.68);
       const arc=1.-(2*t-1)**2;
       return min(f.level(x)-1.461,y0+(y1-y0)*t+Math.pow(arc,.682)*(top-2.302-(y0+y1)*.5))
    };
    const N=round(span/1.219);
    for(let i=0;i<N;i++){
       let t=i/N,r=(i+1)/N;
       const u=xAt(t),U=xAt(r),y=at(t),Y=at(r),a=f.level(u)-.853,b=f.level(U)-.853;
       const w=W-.447;
       g.polygon([f.p(u,y,-w),f.p(U,Y,-w),f.p(U,Y,w),f.p(u,y,w)],0x56514b,brick);
       for(let s of [-1,1]){
          const v=w*s;
          g.polygon([f.p(u,y,v),f.p(u,a,v),f.p(U,b,v),f.p(U,Y,v)],0x8c7467,brick);
          const color=i%4===0?0xba9d7b:0xab8866;
          g.truss(f.p(u,y+.312,v),f.p(U,Y+.312,v),.173,.721,color,slate);
          g.truss(f.p(u,y+.101,v+s*.109),f.p(U,Y+.101,v+s*.109),.047,.094,flame,glow)
       }
    }
 }
 const M=96;
 for(let i=0;i<M;i++){
    const a=i*f.len/M,b=(i+1)*f.len/M;
    const p=(t,z,H=0)=>f.p(t,f.level(t)+H,z);
    function row(l,r,h,col,k){
      deck.polygon([p(a,l,h),p(a,r,h),p(b,r,h),p(b,l,h)],col,k)
    }
    for(let s of [-1,1]){
       row(s*.128,s*3.548,.012,0x686361,4);
       row(s*3.54,s*4.23,.022,0x645a51,4);
       for(let v of [4.18,4.23,6.851,8.692])row(s*v,s*(v+.044),.031,gilt,bronze);
       if(i%3===0)deck.truss(p(a,4.25*s,.019),p(a,8.721*s,.019),.083,.022,0x6d6966);
    }
    row(-.141,.141,.022,0x424a4e,0)
 }
 // Cast-iron seats face the water, away from the centre lane.
 ctx.sitting??=[];ctx.props??=[];
 for(let j=1;j<=5;j++){
    const u=f.len*(j-.083)/6;
    for(let s of [-1,1]){
       const [x,z]=f.at(u,s*6.278),F=frame(x,z,f.a+(s<0?PI:0)),y=f.level(u)+.028;
       const solid=(a,b,c,d,e,m,v,k)=>F.box(detail,a,y+b,c,d,e,m,v,k);
       for(let i=-1;i<2;i++){
          solid(0,.471,i*.149,2.284,.064,.127,0x88442a,wood);
          solid(0,.602+.116*(i+1),-.235-.024*i,2.293,.067,.049,0x96583e,wood)
       }
       for(let i of [-.956,.956]){
          solid(i,.438,0,.056,.129,.542,iron);
          solid(i,.358,.219,.054,.713,.074,iron);
          solid(i,.452,-.274,.054,.915,.074,iron);
          solid(i,.724,-.016,.056,.055,.563,gilt,bronze);
       }
       const a=f.a+(s>0?PI:0);
       ctx.props.push({x,z,r:1.099,w:2.31,d:.609,a:f.a,label:'长桥座椅'});
       ctx.sitting.push({id:'pier.'+s+'.'+j,x,y:y+1.209,z,a,b:s>0?.048:.128,fov:65,label:s>0?'桥上望金塔':'桥上望老城'})
    }
 }
 add(g,{role:'piers'});add(deck,{role:'promenade',cast:false});
 add(detail,{role:'seats',layer:false,cut:296})
}

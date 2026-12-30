import {Draw,oct,solid,edgeLoop,bronze,slate,brick,satin,wood,glow,linear,rng,frame} from './mesh.js';
import {link as f} from './layout.js';
import {cutwaters as position,vaults} from './bridge-profile.js';
const {sin,cos,abs,PI}=Math;
const sandstone=0x998271,dark=0x4a4b49,cap=0xb69d78,trim=0xd6c49e,iron=0x263942,gilt=0xb7945f;
const flame=linear(0xffb354,2.753);
export function arches(ctx){
 const {add,streetLights}=ctx,W=f.half,g=new Draw('Seven narrows · cutwaters'),detail=new Draw('Seven narrows · instruments'),deck=new Draw('Seven narrows · promenade');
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
    const {xAt,at,N}=vaults[j-1];
    for(let i=0;i<N;i++){
       let t=i/N,r=(i+1)/N;
       const u=xAt(t),U=xAt(r),y=at(t),Y=at(r),a=f.level(u)-.853,b=f.level(U)-.853;
       const w=W-.447;
       // Lay the courses in bridge coordinates. The five ribs are shallow
       // enough to stay inside the camera's reserved stone margin.
       g.polygon([f.p(u,y,-w),f.p(U,Y,-w),f.p(U,Y,w),f.p(u,y,w)],0x8f7263,73,w,
          [[u,-w],[U,-w],[U,w],[u,w]]);
       for(let r of [-1,-.52,0,.52,1]){
          const v=r*(w-.328),outer=abs(r)===1;
          const h=outer?.142:.097,side=outer?.314:.177;
          const l=u+.013,L=U-.013;
          const tint=i===Math.floor(N/2)?0xd0b388:i%5===0?0x947563:0xb39a7a;
          g.polygon([f.p(l,y-h,v-side),f.p(L,Y-h,v-side),f.p(L,Y-h,v+side),f.p(l,y-h,v+side)],tint,74,w,
             [[l,v-side],[L,v-side],[L,v+side],[l,v+side]]);
          for(let k of [-1,1]){
             const q=v+k*side;
             g.polygon([f.p(l,y+.015,q),f.p(l,y-h,q),f.p(L,Y-h,q),f.p(L,Y+.015,q)],0x65493c,74,w,
                [[l,q],[l,q],[L,q],[L,q]])
          }
       }
       // Two recessed bronze sconces on either wall, paired across the span.
       // Keep the middle of the navigation channel dark, with a view through.
       if(j>1&&j<5&&(i===2||i===N-3)){
          for(let side of [-1,1]){
             const x=(u+U)*.5,v=side*6.042,y0=(y+Y)*.5;
             g.box(...f.p(x,y0-.046,v),.51,.147,.842,iron,49,f.a);
             g.box(...f.p(x,y0-.114,v),.416,.093,.769,gilt,bronze,f.a);
             g.box(...f.p(x,y0-.168,v),.346,.076,.682,linear(0xffc985,.911),glow,f.a);
             for(let k of [-1,0,1])g.box(...f.p(x,y0-.223,v+k*.19),.347,.03,.027,iron,49,f.a)
          }
       }
       for(let s of [-1,1]){
          const v=w*s;
          g.polygon([f.p(u,y,v),f.p(u,a,v),f.p(U,b,v),f.p(U,Y,v)],0x8c7467,brick);
          const color=i%4===0?0xba9d7b:0xab8866;
          const corner=i===Math.floor(N/2);
          g.truss(f.p(u+.015,y+.396,v),f.p(U-.015,Y+.396,v),.42,corner?.871:.738,corner?0xc9a982:color,slate);
          g.truss(f.p(u,y+.096,v+s*.242),f.p(U,Y+.096,v+s*.242),.061,.079,linear(0xffc06e,1.218),glow)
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

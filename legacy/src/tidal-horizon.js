// Beyond the public flight boundary the two banks have different jobs.
// Sheet water reaches the filter stills to the east, while rail cranes
// carry the dry caissons over the western lots. The moving freight stays outside the playable map.
import * as T from 'three';
import {noise} from './sky.js';
import {still as drum} from './parallax-plan.js';
import {channel} from './inlet-plan.js';
import {Press,light,metal,facade,grate,lit} from './north-engine.js';
import {bevel} from './north-plan.js';
import {foundry} from './sky-foundry.js';
import {relayTowers} from './ridge-works.js';
const {PI,sin,cos,max,min,abs}=Math;
const tau=PI*2,both=[-1,1],velvet=0x131c32,basalt=0x293045,slate=0x344660,tin=0x7488a6,
 gunmetal=0x405271,oxide=0x74493b,salt=0x46696e,bronze=0xaf7242,pearl=0xffdead,ice=0x91d5ff,
 mint=0x4bdec2,tangerine=0xff7947,water=23,glint=24,warning=25;
const shine=(c,power)=>lit(c,power);
const mark=(h,a,b,w,c,p=1)=>h.trim(a,b,w,shine(c,p),light);
const at=([x,z],y)=>[x,y,z];

function coating(kit){
 return new T.ShaderMaterial({
   side:T.DoubleSide,
   uniforms:{randMap:kit.uniforms.randMap,clock:kit.uniforms.time},
   vertexShader:`
     attribute vec4 tintSlot;
     varying vec3 P;
     varying vec2 metres;
     varying vec4 part;
     void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        P=w.xyz;metres=uv;part=tintSlot;
        gl_Position=projectionMatrix*viewMatrix*w;
     }`,
   fragmentShader:noise+`
     varying vec3 P;
     varying vec2 metres;
     varying vec4 part;
     uniform float clock;
     void main(){
        vec3 toEye=cameraPosition-P;
        vec3 V=normalize(toEye),N=normalize(cross(dFdx(P),dFdy(P)));
        float d=length(toEye);
        vec3 color=part.rgb;
        float f=1.-abs(dot(N,V));
        float face=.36+.24*N.y+.16*N.z-.074*N.x;
        float mode=floor(part.w+.5);
        vec3 base=color*max(.09,face)+vec3(.001,.002,.009);
        if(mode==13.||mode==25.){
            float gain=mode==25.?.28+.89*pow(.5+.5*sin(2.18*clock+P.x*.023),22.):1.;
            base=color*gain;
        }else if(mode==26.){
            // Narrow workshop streets, warm pools of vehicle light. Avoid
            // a uniform slab when the approach is seen from the air.
            vec2 map=P.xz+vec2(7.14*sin(P.z*.029),3.29*sin(P.x*.027));
            vec2 cell=floor(map/vec2(31.8,41.35));
            vec2 u=abs(fract(map/vec2(31.8,41.35))-.5);
            float asphalt=1.-smoothstep(.054,.119,min(u.x,u.y));
            float lamp=noise(floor(P.xz/vec2(6.41,5.72)));
            float kerb=smoothstep(.083,.119,min(u.x,u.y))*(1.-smoothstep(.124,.153,min(u.x,u.y)));
            float m=noise(P.xz*.082);
            float light=smoothstep(.51,.967,lamp);
            vec3 pavement=mix(vec3(.017,.014,.022),vec3(.035,.034,.052),m);
            base=pavement*(1.-asphalt*.45);
            base+=kerb*light*mix(vec3(.197,.089,.042),vec3(.057,.096,.131),step(.61,noise(cell)));
            base+=asphalt*light*vec3(.043,.037,.032);
            float d=fract((map.x+clock*11.13*sign(fract(map.y/41.35)-.5)+cell.y*8.3)/46.23);
            base+=vec3(.184,.102,.038)*smoothstep(.851,.991,d)*(1.-smoothstep(.053,.09,u.y));
        }else if(mode==23.){
            // Sky and long broken reflections in the distant aqueduct.
            float q=noise(vec2(P.x*.079,P.z*.451+clock*.197));
            float bank=min(metres.x,1.-metres.x);
            float crest=.93+.11*sin(P.z*16.19+q*6.+clock*2.14);
            float current=sin(47.*metres.x+fb(P.xz*.053)*1.573+q*1.87);
            base=vec3(.003,.011,.031)+f*vec3(.018,.047,.084);
            base+=vec3(.008,.058,.078)*(.64+.48*current)*pow(1.-1.48*bank,3.);
            base+=vec3(.239,.113,.044)*smoothstep(.226,.742,noise(vec2(P.z*.099,7.77)))*
                exp(-15.*bank)*q;
            base*=crest;
        }else if(mode==24.){
            float q=abs(fract((metres.x-.37*clock)/21.)-.5);
            float r=abs(fract((metres.x-clock*18.7)/193.)-.5);
            float g=1.-smoothstep(.017,.056,r);
            base+=color*(.042+.083*step(.38,q)+g*.743);
        }else{
            base+=vec3(.009,.013,.038)*pow(f,3.);
            if(mode==17.){
               vec2 cell=floor(metres/vec2(3.65,4.42));
               vec2 u=abs(fract(metres/vec2(3.65,4.42))-.5);
               float q=noise(cell*3.11+floor(part.xy*698.));
               float w=1.-smoothstep(.116,.243,max(u.y,u.x*.5));
               float row=noise(vec2(cell.y*7.,floor(P.z/27.)));
               base+=mix(vec3(.949,.49,.27),vec3(.221,.64,1.),step(.52,row))*w*
                 smoothstep(.647,.918,q)*(.046+.396*row);
            }else if(mode==14.){
               base*=.76+.19*sin(3.*P.y);
            }
        }
        float dead=1.-smoothstep(17.,132.,abs(cameraPosition.y));
        float horizon=smoothstep(459.,1511.,d);
        vec3 air=mix(vec3(.023,.032,.079),vec3(.077,.070,.137),horizon);
        air=mix(air,vec3(.081,.041,.065),dead*.638);
        float fog=1.-exp(-d*d*.000000602);
        if(mode==13.||mode==25.)fog*=.69+.241*dead;
        gl_FragColor=vec4(mix(base,air,fog),1.);
     }`
 })
}

function building(h,x,z,w,d,y,H,c,cut=2.95,cap=true){
 const loop=bevel(x,z,w,d,min(cut,w*.29,d*.29),.77);
 h.shell(loop,y,H,c,facade);
 if(cap)h.podium(loop,H-.41,1.16,slate,basalt);
 return loop
}
function arm(h,z,DY){
 const [x,w]=channel(z),span=2*w+27;
 const z0=z+5.521,z1=z-5.521;
 h.box(x,DY-2,z,span+11,3.8,12,basalt);
 for(const a of both){
    const p=[x+a*(w+5),z];
    h.box(p[0],DY*.5-2.46,p[1],8,DY+5,17,slate,grate);
    h.box(p[0],DY+1.4,p[1],9,4,17,salt);
    h.lamp(p[0],DY+4,p[1],9,.44,17,pearl,.801)
 }
 for(const v of [z0,z1]){
    let last=null;
    for(let j=0;j<=14;j++){
       const t=j/14,u=x+(t-.5)*span,y=DY+13.46*(1-(2*t-1)**2);
       if(last){
          h.trim(last,[u,y,v],1.94,oxide);
          if(v===z0)mark(h,[last[0],last[1],v+1.14],[u,y,v+1.14],.517,pearl,1.58)
       }
       if(j%2)h.trim([u,y,v],[u,DY,v],.446,tin);
       last=[u,y,v]
    }
    h.box(x,DY+1.48,v,span,1.36,.67,basalt);
    h.face([x-span*.5,v+.373],[x+span*.5,v+.373],DY+.7,DY+1.61,shine(ice,.891),glint)
 }
}
function headGate(h,z,dir){
 const [x,w]=channel(z);
 h.place(x,0,z,dir<0?PI:0,()=>{
    h.box(0,.431,-4,2*w+27,6.71,15.4,basalt);
    for(const u of [-1,0,1]){
       const x=u*w;
       const r=u===0?3.7:7.5;
       h.box(x,7.69,0,2*r,21.35,15.73,slate,grate);
       h.box(x,18.13,0,2*r+2.03,1.65,17.64,bronze);
       h.lamp(x,19.137,0,r*1.72,.6,12,u===0?pearl:mint,1.29);
       if(u!==0){
          const p=x+u*4.11;
          const cabin=building(h,p,-4.18,16.5,18.42,3.36,27.11,salt,2.37);
          h.rim(cabin,23.119,.724,.867,lit(ice,.937),light);
          h.cylinder(p,28.48,-4,3.97,2.61,basalt,grate,12);
          h.box(x,25.71,3.27,1.13,18.61,1.04,tin);
          h.box(x,35.33,3.27,1.639,2.04,1.2,lit(tangerine,2.54),warning);
          h.trim([p,21.27,-7.31],[p+u*15.7,2.71,-7.31],3.7,slate)
       }
    }
    for(const u of both){
       const X=u*(w*.5-1.31);
       h.box(X,9.28,-.021,w-7.53,15,2.412,velvet,grate);
       for(let i=-4;i<=4;i++)h.box(X+i*(w-8.46)/9,8.13,1.78,.657,14.12,1.11,tin);
       h.box(X,14.801,0,w-7,2.013,5.37,gunmetal);
       h.lamp(X,12.488,1.116,w-8,.709,3.237,pearl,1.048);
       h.box(X,3.23,2.31,w-8.31,2.143,2.526,slate);
       for(let m=0;m<4;m++){
          const k=X+(m-1.5)*(w-11)*.25;
          h.box(k,1.817,4.233,1.764,1.152,4.113,bronze);
          h.lamp(k,2.338,6.41,.696,.698,1.063,tangerine,1.27)
       }
    }
    h.box(0,18.6,-.41,2*w+13,.984,5.1,gunmetal);
 })
}
function aqueduct(h){
 const edge=(z,s,pad=0)=>{const [x,w]=channel(z);return [x+s*(w+pad),z]};
 for(let j=0;j<72;j++){
    const a=-531.93-j*7.411,b=a-7.411;
    const u=edge(a,-1),v=edge(a,1),w=edge(b,1),t=edge(b,-1);
    h.plane(at(u,1.462),at(v,1.462),at(w,1.462),at(t,1.462),salt,water,[[0,a],[1,a],[1,b],[0,b]]);
    for(let s of both){
       const A=edge(a,s),B=edge(b,s),C=edge(b,s,8.711),D=edge(a,s,8.711);
       h.face(A,B,-4.67,4.719,gunmetal,grate);
       h.q(at(A,4.719),at(B,4.719),at(C,4.719),at(D,4.719),slate,metal);
       h.face(D,C,-4.67,4.719,basalt);
       h.strip(A,B,5.174,.826,1.93,slate);
       if(j%6<5)h.strip(A,B,5.577,.567,.754,shine(j%7?ice:pearl,.866),light);
       if(j%4===0){
          const [x,z]=edge(a,s,4);
          h.box(x,6.44,z,1.863,5.1,1.991,basalt);
          h.lamp(x,9.21,z,1.661,1.479,1.661,s<0?pearl:mint,1.14)
       }
       if(j%7===2){
          const [x,z]=edge(a,s,16);
          const cabin=building(h,x,z,11.2,21.3,-4,13.7,s<0?oxide:salt,1.43);
          h.rim(cabin,12.21,.54,.71,lit(s<0?pearl:mint,.652),light)
       }
    }
 }
 for(const z of [-568,-681,-853,-1013])arm(h,z,z===-681?16.1:11.463);
 headGate(h,-531.93,-1);
 headGate(h,-531.93-72*7.411,1)
}

function terraces(h,cx,cz,r,high,col,phase){
 const n=10;
 for(let j=0;j<n;j++){
    if((j+phase)%7===0)continue;
    const a=tau*j/n+phase*.179,x=cx+r*sin(a),z=cz+r*cos(a);
    const arc=high*(.648+.317*sin(phase*3+j*2.38)+.176*cos(j*.79));
    h.place(x,0,z,a,()=>{
       building(h,0,0,.514*r,.227*r,-5,12,basalt,3.18);
       const crown=building(h,0,0,.423*r,.21*r,12,max(13,arc),j%2?col:slate);
       const strip=j%4===0?lit(ice,.67):lit(pearl,.877);
       h.rim(crown,max(12,arc-1.86),.619,.769,strip,light);
       h.box(0,max(arc,13)+1.68,0,.213*r,2.36,.15*r,j%4?slate:oxide,grate)
    })
 }
}
// An inclined drum carried on a pair of faceted piers. Ring segments
// have independent covers, lights and deep, interrupted return faces.
function still(h){
 const {x,z}=drum;
 terraces(h,x,z,92,45,salt,3);
 h.place(x,0,z,drum.yaw,()=>{
   const pier=(s,i)=>[s*(78-i*21),5+i*36,15.4-6*i];
   for(const s of both){
     const loop=building(h,s*61,3,46,65,-6,32.4,slate,7);
     h.rim(loop,29.8,2.181,2.034,lit(mint,1.134),light);
     for(let i=0;i<3;i++){
       const k=pier(s,i),n=pier(s,i+1);
       const P=([x,y,z],r)=>[x,y,z+r];
       for(const w of [-25,25]){
          h.beam(P(k,w),P(n,w),14.711,12.368,tin);
          mark(h,P(k,w+6.221),P(n,w+6.221),1.313,mint,1.55)
       }
       h.trim(P(n,-26.9),P(n,26.9),6.181,salt);
       h.trim(P(k,-24),P(n,24),5.631,gunmetal)
     }
   }
   h.box(0,61,0,92,27,65,salt,grate);
   h.box(0,74,0,98,3,69,slate);
   h.lamp(0,75.45,0,97,1.389,66,mint,1.2);
   const q=(i,r,s=0)=>{
      const a=tau*i/64;
      return [sin(a)*r,drum.y+.864*r*cos(a)-.503*s,-.503*r*cos(a)-.864*s]
   };
   const ring=(i,w,W,u,U,c)=>{
      const A=(angle,r,d)=>q(angle,r,d);
      const loop=j=>[A(j,w,u),A(j,W,u),A(j,W,U),A(j,w,U)];
      const a=loop(i),b=loop(i+1);
      for(let k=0;k<4;k++)h.q(a[k],a[(k+1)%4],b[(k+1)%4],b[k],k%2?basalt:c,metal);
      h.q(...a,tin);h.q(...b,gunmetal)
   };
   for(let i=0;i<64;i++){
      const a=i%8,b=i%16;
      ring(i,63.82,72.49,-4.76,7.23,a===7?bronze:slate);
      if(a!==7)ring(i,72.47,79.85,-9.42,5.38,i<32?gunmetal:salt);
      mark(h,q(i,63.25,-4.482),q(i+1,63.25,-4.482),1.272,ice,.932);
      if(a<6)mark(h,q(i,78,-10.237),q(i+1,78,-10.237),1.169,mint,1.244);
      if(b<12)mark(h,q(i,44.2),q(i+1,44.2),.923,pearl,.89);
      if(a===0){
         h.trim(q(i,38,-.224),q(i,84.42,-1.31),3.517,tin);
         h.trim(q(i,43,-.216),q(i+4,65,-.91),1.759,salt);
         h.sphere(...q(i,81,.04),2.53,lit(pearl,1.452),light,6)
      }
      if(i%2)h.trim(q(i,83.18,-5),q(i,75.1,6.6),1.426,bronze)
   }
   for(const s of both){
      const v=s*84;
      h.box(v,51,0,8,119.7,10,slate,grate);
      h.box(v,105.68,0,11.21,10.638,13.69,bronze);
      h.trim([v,108,0],q(8*s,76),1.83,slate);
      h.box(v,129,0,1.551,45,1.976,tin);
      h.box(v,152,0,2.24,2.62,2.67,lit(tangerine,2.53),warning)
   }
 })
}
function condenser(h){
 const X=551,Z=-789;
 terraces(h,X,Z,71,29,slate,1);
 for(const s of [-1,0,1]){
    const x=X+s*38,z=Z-22*abs(s),r=s?14.26:21.48,H=s?32.72:53.63;
    const raw=[[-4,.82],[9,.88],[12,1],[H*.761,.68],[H,1],[H+3.68,1.077]];
    for(let i=1;i<raw.length;i++){
       const [y,a]=raw[i-1],[t,b]=raw[i];
       const bar=(u,m,h)=>[x+r*m*sin(u),h,z+r*m*cos(u)];
       for(let j=0;j<14;j++){
          const U=j*tau/14,V=(j+1)*tau/14;
          h.q(bar(U,a,y),bar(V,a,y),bar(V,b,t),bar(U,b,t),i%2?slate:salt,i===3?grate:metal);
          if(i===3||i===4)h.trim(bar(U,a,y),bar(U,b,t),1.528,tin);
          if(i===2||i===5)h.trim(bar(U,b+.016,t),bar(V,b+.016,t),1.071,lit(mint,.927),light)
       }
    }
    h.cylinder(x,H+.137,z,r*.974,1.3,velvet,grate,16);
    h.cylinder(x,H+1.237,z,r*.841,.262,lit(ice,.373),light,16)
 }
}
// One group for the east bank. Geometry stays beyond the walking and
// flight limits. It cannot be used as an invisible traffic barrier.
export function tidalHorizon(kit){
 const shader=coating(kit);
 foundry(kit,shader);
 relayTowers(kit,shader);
 const h=new Press();aqueduct(h);still(h);condenser(h);
 kit.add(h,'Filter ridge and spillway',Infinity,false,{shader})
}

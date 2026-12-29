import * as T from 'three';
import {random} from './sky.js';
import {sprays} from './banks-leaves.js';
import {Part,tau,PI,S,lamp,lerp,nudge,iron,ink,slate,alloy,bronze,brass,brass as rim,teak,cream,
   peach,gold,pearl,sky,mint,metal,timber,concrete,leaf,light,tap} from './auric-kit.js';
const {sin,cos,sqrt,max,min,hypot,floor}=Math;
const bark=0x604335;
export function arbor(work){
 const {add,kit,bulb,scene}=work;
 const atlas=scene.getObjectByName('West gardens · foliage')?.material.uniforms.atlas||{value:sprays()};
 const shader=new T.ShaderMaterial({
  uniforms:{atlas,probes:kit.probes,seconds:kit.seconds},side:T.DoubleSide,
  vertexShader:`
    uniform float seconds;
    attribute vec4 tintSlot;
    varying vec2 q;
    varying vec3 hue,p;
    varying float bloom;
    void main(){
       vec3 wp=position;
       float s=dot(wp.xz,vec2(.581,.321))-.31*wp.y;
       float branch=clamp((wp.y-5.02)*.391,.23,1.);
       float wind=sin(1.137*seconds+s)+.31*sin(1.827*s-1.74*seconds);
       float twitch=.124*sin(wp.y*4.021+.872*seconds+wp.x*3.21);
       wp.xz+=vec2(.051,.039)*branch*(wind+twitch);
       q=uv;hue=tintSlot.rgb;p=wp;bloom=tintSlot.w;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
    }`,
  fragmentShader:tap+`
    uniform sampler2D atlas;
    varying vec3 hue,p;
    varying vec2 q;
    varying float bloom;
    void main(){
       vec4 s=texture2D(atlas,q);
       if(s.a<.354)discard;
       vec3 b=radiance(p);
       vec3 mask=s.rgb/max(.751,s.a);
       vec3 c=hue*(.103+1.127*mask.r*mask.r)*(.537+.529*b+.187*mask.b);
       c+=bloom*vec3(1.,.591,.204)*(mask.g*.719+.191*mask.b*mask.b);
       c+=pow(mask.b,6.61)*bloom*vec3(.67,.325,.073);
       c+=.012*b;
       c=mix(c,vec3(.096,.068,.101),1.-exp(-max(0.,distance(cameraPosition,p)-11.)*.00153));
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
    }`
 });
 // Branch cards are bent along the petiole, fixed to the limb in world
 // space, and viewed from either side. The willow fronds have a third
 // fold near the tip where their weight turns them toward the water.
 return function tree(x,y,z,U,seed,style=0){
   const h=new Part(),d=new Part(),f=new Part(),g=new Part();
   const dice=random(seed),R=(lo,hi)=>lo+(hi-lo)*dice();
   const plus=(p,a,b,c)=>nudge(p,a*U,b*U,c*U);
   const B=[x,y,z];
   const point=(x,y,z)=>plus(B,x,y,z);
   const advance=(p,a,d,v)=>plus(p,d*cos(a),v,d*sin(a));
   const amber=[0x837230,0x9d672e,0xd18433,0x9a872f,0xe7a646,0xf2b659];
   const jade=[0x3e7652,0x327463,0x347368,0x5c9e62,0x509071,0x56a785];
   const rose=[0x894e51,0xb05966,0xb2524f,0x98565e,0xde7464,0xd56263];
   const glow=style===0?gold:style===1?mint:peach;
   const palette=style===0?amber:style===1?jade:rose;
   function spray(p,a,w,v,tilt,id,hue,k,low=false){
      const obj=low?g:f;
      const at=(u,r)=>{
        const drop=id>=8;
        const dy=v*r*cos(tilt),ext=v*r*sin(tilt);
        const arc=.22*w*(u*u-.36)+max(0,drop?-r:0)*.33*w;
        const p0=advance(p,a,ext+arc,dy-.138*w*u*u);
        const P=plus(p0,u*w*sin(a),u*.085*w,-u*w*cos(a));
        return [P,[(id%4+.5+.483*u)/4,(floor(id/4)+.5-.483*r)/4]]
      };
      for(let j=0;j<2;j++){
        const r=id>=8?-1:0,l=j-1,i=j;
        const [A,a]=at(l,-1),[B,b]=at(i,-1),[C,c]=at(i,1),[D,d]=at(l,1);
        obj.plane(A,B,C,D,hue,k,[a,b,c,d])
      }
   }
   function clusters(p,a,r,high){
     for(let j=0;j<11;j++){
       const phi=a+2.39996*j,w=R(.377,.934)*r;
       const center=advance(p,phi,r*R(.137,.61),r*R(-.254,.428));
       const c=style===0&&dice()<.172?jade[1]:palette[floor(R(0,6))];
       spray(center,phi+R(-.717,.717),w,w*R(.871,1.34),R(-1.28,1.21),
         style>1?(j%2?3:6):[0,1,7,2][j%4],c,style===0?.234:style===1?.039:.508,j>5)
     }
     if(style!==1&&U>.716||style===1&&dice()<.482){
       for(let i=0;i<5;i++){
          const phi=a+i*1.681;
          const d=R(.193,.478)*r,drop=R(.542,high?1.619:1.16)*r;
          const P=advance(p,phi,r*R(.264,.697),-.491*drop);
          const tilt=R(-.34,.247);if(i>=4||(i%2===0&&cos(a+2*i)>.657)){dice();continue}
          spray(P,phi,d,drop,tilt,8+i%3,palette[floor(R(0,6))],style===0?.278:.226,i>2)
       }
     }
   }
   // Six tapering root ridges run into the first fork of the trunk.
   const A=point(-.106,1.558,.347),C=point(.151,2.91,.073);
   const D=point(-.469,4.448,-.28),K=point(.827,5.734,-.109);
   h.pipe([B,A,C,D,K],.457*U,bark,timber,17,13,.125*U);
   for(let i=0;i<7;i++){
      const a=i*tau/7;
      const b=advance(B,a,R(.989,1.328),.022),m=advance(B,a,.688,.219);
      const p=advance(A,a,.242,.103);
      d.pipe([b,m,advance(B,a,.396,.898),p,advance(C,a,.159,0)],U*R(.099,.185),i%2?0x774632:bark,timber,11,8,.056*U)
   }
   const strands=[];
   for(let i=0;i<11;i++){
       const a=i*2.399963+seed*.011,k=i/10;
       const O=i>7?K:i>3?D:C;
       const v=R(3.587,5.13)*(1-.251*k);
       const P=advance(O,a-.327,v*.341,R(.814,1.647));
       const Q=advance(O,a+.117,v*.656,R(1.355,2.048)+k*.39);
       const R0=advance(O,a,v*.874,R(1.793,2.838)+k*.284);
       h.pipe([O,P,Q,R0],U*(.209-.091*k),bark,timber,8,6,.034*U);
       for(let j=0;j<4;j++){
          const base=j<1?P:j<3?Q:R0;
          const phi=a+(j===0?-.914:j===1?-.744:j===2?1.194:.11)+R(-.363,.383);
          const H=advance(base,phi,R(.564,1.281),R(.064,1.207));
          const G=advance(lerp(base,H,.471),phi+.873,.194,.161);
          h.pipe([base,G,H],U*(j===3?.049:.081),bark,timber,4,4,.019*U);
          clusters(H,phi,R(.927,1.661),k>.36);
          if(j===1||j===3){
             const side=advance(G,a+1.739,.491,.386);
             d.rail(G,side,U*.026,bark,timber,4);
             if(i%2===1)clusters(side,a,.839,true)
          }
       }
       if(i<6&&U>.826)strands.push([Q,a,1.502+R(0,1.246)])
   }
   for(const [p,a,v] of strands){
     // Amber lamps hang on the old forks, clear of the walkway.
     const q=plus(p,0,-v,0),[X,Y,Z]=q;
     h.rail(p,q,.012,bronze,metal,4);
     d.cylinder(X,Y+.197,Z,.11,.095,bronze,metal,8);
     d.cylinder(X,Y-.16,Z,.081,.058,bronze,metal,8);
     h.sphere(X,Y,Z,.103,lamp(pearl,2.038),light,8,1.621,1);
     bulb(X,Y,Z,glow,1.126,2.674*U)
   }
   for(let i=0;i<3;i++){
      const a=i*tau/3+seed;
      bulb(...advance(B,a,2.915,4.635),glow,1.731*U,5.36*U,4.87*U,5.791*U)
   }
   bulb(x,y+1.24*U,z,peach,1.01,3.648*U);
   add(h,'Canopy · '+seed,148);add(d,'Ligatures · '+seed,57);
   add(f,'Branch tips · '+seed,152,{shader});add(g,'Understory · '+seed,63,{shader})
 }
}

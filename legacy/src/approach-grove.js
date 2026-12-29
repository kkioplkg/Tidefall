import * as T from 'three';
import {sprays} from './banks-leaves.js';
import {Brass,S,tau,blend,plus,metal,wood,foliage,globe,gold,bronze,bark,oak,amber,coral,umber,
 olive} from './approach-mill.js';
const {cos,sin}=Math;
const evergreen=[0x2e594b,0x38705d,0x17534e,0x729967,0x30605a,0x487b5c];
const hyacinth=[0xe19177,0xf6b76c,0xd5605c,0xcf8275];

// Petals and broad leaves have individual, folded surfaces. Only the
// tips catch the wind. The soil and roots stay fixed in the original boxes.
export function flax(h,x,y,z,r,k,buds=true){
 const root=[x,y,z];
 const leaf=(j,dense)=>{
   const a=k+j*2.39996,C=cos(a),S=sin(a);
   const w=(.058+.037*(1+sin(k-j)))*r;
   const f=(j+.31*k)%5;
   const height=r*(.35+.116*f+.233*cos(3.43*j));
   const span=r*(.48+.11*cos(j*3.2)+.133*sin(j))*(1.37-.179*f);
   const b=plus(root,span*.409*C,height*.839,span*.407*S);
   const c=plus(root,span*C,height,span*S);
   const d=plus(b,S*w,-.094*r,-C*w);
   const e=plus(b,-S*w,-.094*r,C*w);
   const mid=plus(b,0,.077*r,0);
   const hue=evergreen[(j+k)%6];
   h.moving(5,.063*r,y,()=>{
      if(!dense)h.q(root,d,c,e,hue,foliage);
      else{
         h.tri(root,d,mid,hue,foliage);h.tri(root,e,mid,hue,foliage);
         h.tri(d,c,mid,hue,foliage);h.tri(e,c,mid,hue,foliage)
      }
   })
 };
 for(let j=0;j<8;j++)leaf(j,false);
 h.fine(()=>{for(let j=8;j<15;j++)leaf(j,true)});
 if(!buds)return;
 h.nearer(()=>{
   for(let j=0;j<3;j++){
     const a=j*2.093+k,b=plus(root,cos(a)*r*.284,r*(.759+.142*j),sin(a)*r*.277);
     const petal=hyacinth[(j+k)%4];
     h.moving(5,.047*r,y,()=>{
       h.rail(root,b,.014*r,olive,foliage,3);
       const m=plus(b,.039*r*cos(a),r*.139,.039*r*sin(a));
       const tip=(i,w,v)=>plus(m,w*r*cos(i*tau/5+a),r*v,w*r*sin(i*tau/5+a));
       for(let i=0;i<5;i++){
         const l=tip(i,.071,-.051),u=tip(i+.43,.154,.029),v=tip(i+.88,.113,.077),w=tip(i+1,.071,-.051);
         h.tri(l,w,b,petal,globe);h.q(l,u,v,w,petal,globe);
         h.tri(l,w,m,amber,globe)
       }
     })
   }
 })
}
// Reuse the original riverside branch atlas. The nursery has its own
// branch geometry, draw range and seed so the existing park never reshuffles.
export function leaves(group,clock){
 const atlas=group.getObjectByName('West gardens · foliage')?.material.uniforms.atlas;
 return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock,atlas:atlas||{value:sprays()}},
   vertexShader:`
   attribute vec4 tintSlot;
   attribute vec3 mechanism;
   uniform float clock;
   varying vec4 c;
   varying vec2 q;
   void main(){
      vec3 p=position;
      float a=dot(p.xz,vec2(.416,.344));
      p.xz+=vec2(.057,.033)*mechanism.x*(sin(a+1.19*clock)+.317*cos(1.843*a-.91*clock));
      c=vec4(tintSlot.rgb*mechanism.y,tintSlot.w);
      q=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
   fragmentShader:`
   uniform sampler2D atlas;
   varying vec4 c;
   varying vec2 q;
   void main(){
      vec4 texel=texture2D(atlas,q);
      if(texel.a<.38)discard;
      vec3 mask=texel.rgb/max(.75,texel.a);
      vec3 color=c.rgb*(.36+1.73*mask.r*mask.r);
      color+=c.w*mask.g*vec3(.141,.069,.051);
      gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
   }`})
}
function crown(h,p,r,seed,red){
 const add=(i,scale)=>{
   const a=seed+i*2.399963,f=i%5;
   const d=.56+.371*cos(2.614*i+seed),b=a+1.167*f;
   const c=plus(p,cos(a)*d*r,sin(seed+2.016*i)*.52*r,sin(a)*d*r);
   const span=r*(.947+.221*sin(seed+i))*scale,height=span*(1.32+.259*cos(i));
   const slope=.912*sin(a*.793+i),up=Math.sqrt(1-slope*slope);
   const k=red?(f<2?3:6):[0,1,7,2,1][f];
   const l=red?[0x865954,0x543e42,0x673e49,0x684b50,0x7f6356]:[0x254745,0x385450,0x306056,0x4a594b,0x32524a];
   const at=(u,v)=>{
     const x=u*span,z=v*height*slope;
     const q=plus(c,-x*sin(b)+z*cos(b),v*height*up+.07*x,x*cos(b)+z*sin(b));
     h.moving(v<0?.17:.94,v<0?.628:1.169,0,()=>{
       h.point(q,l[f],red?.861:.126,(k%4+.5+.483*u)/4,(Math.floor(k/4)+.5-.483*v)/4)
     })
   };
   const index=h.v.length/3;
   at(-1,-1);at(1,-1);at(1,1);at(-1,1);
   h.f.push(index,index+1,index+2,index,index+2,index+3)
 };
 for(let i=0;i<7;i++)add(i,1.11);
 h.nearer(()=>{for(let i=7;i<21;i++)add(i,.863)});
 h.fine(()=>{for(let i=21;i<37;i++)add(i,.539)})
}
export function tree(h,leaf,x,y,z,height,k,red=false){
 const p=[x,y,z],q=plus(p,height*.057*sin(k),height*.413,height*.044*cos(k));
 h.rail(p,q,.033*height,bark,wood,6);
 const t=plus(q,-.069*height,height*.313,.033*height);
 h.rail(q,t,.024*height,umber,wood,6);
 for(let j=0;j<5;j++){
    const a=k+j*2.39996,s=.343-.033*j;
    const a0=blend(q,t,j*.222);
    const b=plus(a0,height*s*.58*cos(a),height*.124,height*s*.58*sin(a));
    const end=plus(a0,height*s*cos(a),height*(.212-.031*(j%3)),height*s*sin(a));
    h.rail(a0,b,.017*height,oak,wood,5);
    h.rail(b,end,.014*height,bark,wood,5);
    crown(leaf,end,height*(.181+.024*cos(k+j)),k*14+j,red);
    h.fine(()=>{
       const tip=plus(b,height*.083*sin(a),height*(.169+.084*sin(a+1)),-height*.138*cos(a));
       h.rail(b,tip,height*.009,bark,wood,4);
       crown(leaf,tip,height*.117,k*14+j+6,red)
    })
 }
 crown(leaf,plus(t,0,.126*height,0),height*.188,k+39,red)
}
export function boxes(batch){
 const h=new Brass();
 // quayWalk() already owns the planter boxes and their low clipped hedge.
 for(let j=1;j<19;j+=4){
   const x=-156+(j+.5)*122/19+95;
   for(let i=-2;i<=2;i++){
     const e=2.713+.07*cos(i*2),z=.151*sin(i*3.13+j);
     flax(h,x+i*.746,e,z,1.021+.29*sin(i*3.792+j*2.44),j*4+i,i!==1)
   }
   h.nearer(()=>{
     for(let s of S){
       h.box(x,2.293,s*.66,3.78,.071,.087,bronze,metal);
       h.led(x,2.254,s*.701,2.847,.043,.058,amber,.628);
       h.box(x+1.846*s,2.086,.614,.092,.594,.111,gold,metal)
     }
   })
 }
 batch.add('Waterside · flax and coral bells',-95,-363.654,h,111,35)
}

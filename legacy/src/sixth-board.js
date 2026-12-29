import * as T from 'three';
import {Part,footprint,bronze,teak,timber,metal,brass,ink,cream,iron,alloy,tau,pearl} from './auric-kit.js';
import {W,H,page,ink as drawing,progress} from './sixth-page.js';
import {carAt} from './crosstown.js';

const width=.409,height=width*H/W,angle=.208;
const {PI,sin,cos,abs}=Math;
const x0=.003,y0=.704,z0=.388;
const point=(u,v,y)=>[(.5-u/W)*width,y,(.5-v/H)*height];

// All ink is a single indexed strip in the plane of the paper. The nib
// advances by the same arc length used to clip the visible part of each line.
function strokes(count,transfer){
 const pos=[],rgb=[],u=[],indices=[];
 for(let i=0;i<6;i++)for(let {pieces,w,col}of drawing[i].paths){
   const color=new T.Color(col).multiplyScalar(1.282);
   for(let {a,b,A,B} of pieces){
      const base=u.length;
      const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);
      for(const s of [-1,1])for(const sign of [-1,1]){
         const [x,z]=s<0?A:B;
         const over=s*w*.12/L,edge=sign*.531*w/L;
         pos.push(...point(x+dy*edge+dx*over,z-dx*edge+dy*over,.00029));
         rgb.push(color.r,color.g,color.b);
         u.push(i+(s<0?a:b))
      }
      indices.push(base,base+1,base+2,base+1,base+3,base+2)
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('tone',new T.Float32BufferAttribute(rgb,3));
 g.setAttribute('lengthOnPage',new T.Float32BufferAttribute(u,1));
 g.setIndex(indices);
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{count,transfer},
   vertexShader:`
    attribute float lengthOnPage;
    attribute vec3 tone;
    varying float seconds;
    varying vec3 tint;
    void main(){
       seconds=lengthOnPage;tint=tone;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    varying float seconds;
    varying vec3 tint;
    uniform float count,transfer;
    void main(){
       float wave=seconds+0.36-transfer*6.38;
       if(seconds>count||wave<0.)discard;
       gl_FragColor=vec4(tint*(1.+1.55*exp(-wave*15.)),1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
    }`
 });
 const mesh=new T.Mesh(g,m);
 mesh.name='Ines · six crossings';return mesh
}
function binding(){
 const h=new Part();
 h.podium(footprint(0,0,width+.036,height+.026,.009),-.021,.015,0x5d2d2a,teak,timber);
 h.podium(footprint(-.001,.001,width+.016,height+.009,.004),-.007,.0064,cream,cream);
 for(let j=0;j<15;j++){
   const x=(j-7)*.026;
   h.ring(x,-.004,height*.5+.002,.0094,.00165,brass,metal,10,4,'x');
   h.box(x,-.0002,height*.5-.007,.003,.001,.007,ink)
 }
 // A soft wedge rests across the sloping thighs. Its lower surface is
 // pitched away from the drawing surface. The two straps meet the folio.
 const leather=0x674339;
 const base=h.v.length;
 h.podium(footprint(0,-.073,.303,.133,.016),-.172,.147,0x51323a,leather,timber);
 for(let s of [-1,1]){
    h.box(.097*s,-.094,-.074,.021,.152,.139,0x95573a,timber);
    h.box(.097*s,-.091,-.003,.026,.021,.006,brass);
    h.box(.097*s,-.091,.001,.018,.012,.002,0x5d3331,timber);
    h.box(.152*s,-.066,-.067,.002,.017,.092,leather,timber);
    h.box(.154*s,-.067,-.066,.003,.003,.079,bronze);
    h.box(.156*s,-.072,-.027,.003,.014,.007,brass)
 }
 // Support line follows the two thighs down towards their knees.
 for(let i=base+1;i<h.v.length;i+=3)if(h.v[i]<-.125)h.v[i]+=.009-.453*h.v[i+1];
 h.box(.209,-.009,-.015,.022,.008,.138,bronze);
 for(let x of [-.208,.208]){
   h.box(x,.00062,.001,.009,.0014,.061,bronze);
   h.box(x,.004,.001,.0062,.008,.037,alloy)
 }
 h.box(-.141,-.021,-.073,.029,.005,.164,0xbf4735,timber);
 h.box(-.142,-.022,-.146,.033,.006,.014,brass);
 return h
}
export function book(work){
 const sitter=work.api.people.find(v=>v.name==='Ines');
 const base=new T.Group();base.name='Ines · AUREOLE';work.root.add(base);
 const shadow={value:new T.Vector3()},count={value:0},transfer={value:0};
 const {x,y,z,yaw}=sitter;
 base.rotation.order='YXZ';base.rotation.y=yaw;base.rotation.x=-angle;
 base.position.set(x+cos(yaw)*x0+sin(yaw)*z0,y+y0,z-sin(yaw)*x0+cos(yaw)*z0);
 base.updateMatrix();
 const aperture={x:base.position.x,y:base.position.y,z:base.position.z};
 const cover=work.add(binding(),'Ines · book cloth',0,{parent:base,fixed:false});
 const sheet=new T.PlaneGeometry(width,height).rotateX(-PI*.5).rotateY(PI);
 const print=new T.CanvasTexture(page(W,0));print.colorSpace=T.SRGBColorSpace;print.anisotropy=4;
 const stock=new T.ShaderMaterial({uniforms:{stock:{value:print},shadow},
    vertexShader:`
     varying vec2 tex;
     void main(){
        tex=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
    fragmentShader:`
     varying vec2 tex;
     uniform sampler2D stock;
     uniform vec3 shadow;
     void main(){
        vec3 c=texture2D(stock,tex).rgb;
        vec2 uv=tex-vec2(.5);
        float rim=smoothstep(.412,.502,abs(uv.y));
        vec2 d=(tex-shadow.xy)*vec2(1.,.55556);
        vec2 p=d-vec2(.057,-.133);
        float ink=exp(-652.*dot(d,d))*.21+exp(-53.*dot(p,p))*.582;
        float halo=.953+.26*tex.x+.22*tex.y-.18*rim-.43*dot(uv,uv);
        c*=halo*(1.-ink*shadow.z);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
     }`
 });
 const surface=new T.Mesh(sheet,stock);surface.name='Ines · blue rag paper';
 const deposit=strokes(count,transfer);
 base.add(surface,deposit);
 const world=(u,v,h)=>new T.Vector3(...point(u,v,h)).applyMatrix4(base.matrix);
 const api=work.api.artist={
    ...aperture,yaw,angle,world,tip:new T.Vector3(),hold:world(63,H*.612,.023),pen:0,off:0,rest:0,
    frame(t){
       const q=progress(t),v=q.use;
       count.value=q.count;transfer.value=q.transfer;
       const u=(.573+.217*Math.sin((t-1.844)*.381))*W;
       const X=(1-v)*u+v*q.nib[0],Z=(1-v)*H*.831+v*q.nib[1];
       const k=.00032+q.lift+.047*(1-v)+.016*Math.sin(v*PI);
       shadow.value.set(X/W,1-Z/H,1-(1-v)*.36);
       this.tip.set(...point(X,Z,k)).applyMatrix4(base.matrix);
       this.q=q;
       const car=carAt(t);
       const a=Math.atan2(car.x-x,-518.64-z)-yaw;
       this.glance=q.watch*Math.atan2(sin(a),cos(a))-.33*(X/W-.5)*(1-q.watch);
       this.reach=X/W;
       this.tilt=.832+.05*v-q.watch*1.303+.021*Math.sin(2.12*t);
       this.pen=v;
    }
 };
 sitter.artist=api;
 api.frame(0);
 return (t,camera)=>{
   api.frame(t);
   const d=base.position.distanceTo(camera.position)*(camera.userData.lodScale||1);
   base.visible=d<69;
   surface.visible=d<34;
   deposit.visible=d<25;
   cover.visible=d<69
 }
}

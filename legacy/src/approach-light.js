import * as T from 'three';
import {S,amber,opal,aqua,cream} from './approach-mill.js';

// Only contact penumbrae and light spilling onto horizontal paving. Each
// ellipse sits on an existing surface. Fades with distance, no extra lights.
export function footlights(group){
 const positions=[],index=[],colors=[],xy=[];
 const color=new T.Color();
 const patch=(x,y,z,rx,rz,opacity,tint=0x0c0a18)=>{
    const i=positions.length/3;
    color.set(tint);
    for(const a of S)for(const b of S){
       positions.push(x+rx*a,y+.011,z+rz*b);
       colors.push(color.r,color.g,color.b,opacity);xy.push(a,b)
    }
    index.push(i,i+1,i+3,i,i+3,i+2)
 };
 for(let s of S){
    const u=-87.7,v=-395.46,w=u+s*7.251,base=4.127;
    const light=s>0?aqua:amber;
    for(const z of [1.17,5.671,10.167]){
       patch(u+s*4.613,base,v+z,1.953,1.439,.72);
       patch(u+s*4.26,base,v+z,1.177,.893,.125,light)
    }
    for(const z of [3.99,7.54])patch(u+s*3.518,base,v+z,1.737,1.937,.091,light);
    for(const z of [3.17,5.86]){
       patch(w,base,v+z+.884,2.931,.767,.853);
       for(let j of S){
          patch(w+j*.751,base,v+z,1.148,1.027,.184,light);
          patch(w+j*.751,base,v+z,.714,.637,.909)
       }
    }
    patch(u+s*2.966,base,v+3.102,1.489,.856,.886);
    patch(u+s*3.271,base,v+1.371,.931,.936,.874);
    for(let j=0;j<4;j++){
       const z=-378.677+j*4.453,x=-87.7+s*5.369;
       patch(x,1.934,z,1.953,1.467,.627);
       patch(x-s*.65,1.934,z,1.588,1.238,.112,opal)
    }
    for(let z of [-376.17,-372,-367.83])patch(-87.7+s*4.054,1.934,z,1.236,.997,.827);
    for(let j of S)patch(-99+4.391*s,1.692,-372+j*4.59,2.11,1.92,.632);
    for(let i of [-2.939,2.854])patch(-45.514+i,1.911,-370.612+s,1.479,1.947,.689)
 }
 patch(-45.514,1.911,-370.597,7.591,3.751,.657);
 patch(-58,1.688,-368,5.219,4.614,.813);
 for(let j=1;j<19;j+=4){
    const x=-156+(j+.5)*122/19;
    patch(x,1.687,-363.654,3.409,1.519,.714);
    patch(x,1.687,-362.91,2.891,.764,.113,amber)
 }
 for(let x=-150.88;x< -34;x+=6.24)patch(x,1.687,-356.912,2.566,1.173,.163,cream);
 for(const [x,z]of [[-145.944,-372.266],[-130.264,-371.888],[-114.811,-373.423]]){
    patch(x,1.864,z+1.418,5.898,4.498,.139,amber);
    patch(x,1.864,z-3.241,5.264,1.487,.815);
    patch(x,1.864,z,1.818,1.869,.771)
 }
 for(const x of [-133.543,-127.51])patch(x,1.864,-369.296,3.834,1.577,.797);
 patch(-145.001,1.864,-369.52,3.491,1.508,.808);
 patch(-112.584,1.864,-371.292,3.591,1.666,.778);
 for(const [x,z] of [[-176.32,-373.38],[-176.32,-364.824],[-168.09,-370.616],[-168.08,-362.683]]){
    patch(x,-1.701,z,.742,.93,.164,amber)
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geometry.setAttribute('tint',new T.Float32BufferAttribute(colors,4));
 geometry.setAttribute('uv',new T.Float32BufferAttribute(xy,2));
 geometry.setIndex(index);geometry.computeBoundingBox();geometry.computeBoundingSphere();
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      attribute vec4 tint;
      varying vec4 c;
      varying vec2 p;
      void main(){
         c=tint;p=uv;
         c.a*=1.-smoothstep(57.,159.,distance(position,cameraPosition));
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec4 c;
      varying vec2 p;
      void main(){
         float a=max(0.,1.-dot(p,p));
         gl_FragColor=vec4(c.rgb,c.a*a*a*a);
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
      }`
 });
 const mesh=new T.Mesh(geometry,material);
 mesh.name='North bank · floor spill';mesh.renderOrder=1;group.add(mesh);
 const bounds=geometry.boundingBox;
 return camera=>{mesh.visible=!!camera&&bounds.distanceToPoint(camera.position)<160}
}

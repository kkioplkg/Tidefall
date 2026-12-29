import * as T from 'three';
import {opaque} from './north-visibility.js';
import {noise} from './sky.js';
import {tap,Part,iron,slate,concrete,bronze,grate,brass,light,peach,sky,ink,lamp,metal} from './auric-kit.js';
import {carriageway} from './auric-road.js';
import {slab,precinct} from './auric-plan.js';
export function reflection(scene,map){
 if(!scene.userData.mica)scene.userData.mica={faces:[],uniforms:{northImage:{value:map},glossGain:{value:0},apronLight:{value:null}}};
 return scene.userData.mica
}
export const gleam=`
 uniform sampler2D northImage;
 uniform float glossGain;
 varying vec4 screenPos;
 vec3 polished(vec3 p,float grit,float variation,float wet){
   if(glossGain<.001)return vec3(.0);
   vec3 view=normalize(cameraPosition-p);
   float f=pow(max(.0,1.-max(0.,view.y)),3.);
   vec2 uv=screenPos.xy/screenPos.w*vec2(.5,-.5)+.5;
   float dust=smoothstep(.28,.814,variation+.061*grit);
   float shine=wet*glossGain*(.246+.754*f)*(.314+.656*dust);
   float pixel=1./float(textureSize(northImage,0).y);
   vec2 slope=vec2(noise(p.xz*4.11)-.5,grit-.5);
   vec2 sampleP=clamp(uv+slope*(.009+.017*(1.-dust)),.004,.996);
   float lod=max(.8,log2(.00327/pixel))+1.06*(1.-dust);
   vec3 mirror=textureLod(northImage,sampleP,lod).rgb*.39;
   for(int i=1;i<=2;i++){
     vec2 s=vec2(.000213,.00389)*float(i)*(2.-dust);
     mirror+=textureLod(northImage,clamp(sampleP+s,.004,.996),lod+.273).rgb*.153;
     mirror+=textureLod(northImage,clamp(sampleP-s,.004,.996),lod+.273).rgb*.153;
   }
   // Lamps read as streaks on the darker patches. Do not brighten the
   // whole street when a brightly lit shop covers most of the frame.
   mirror=min(mirror,vec3(2.4));
   return shine*(.416*mirror+.159*max(mirror-.146,vec3(0.)));
 }`;
export function flagstone(scene,work,map){
 const {kit}=work,ref=reflection(scene,map);
 ref.uniforms.apronLight.value=kit.probes.value;
 const {left:x,right:X,back:z,front:Z}=precinct;
 const w=X-x,d=Z-z,u=(x+X)*.5,v=(z+Z)*.5;
 const geom=new T.PlaneGeometry(w,d);geom.rotateX(-Math.PI*.5);
 const shader=new T.ShaderMaterial({
  uniforms:{...kit,...ref.uniforms},
  vertexShader:`
    varying vec3 wp;
    varying vec4 screenPos;
    void main(){
       wp=(modelMatrix*vec4(position,1.)).xyz;
       screenPos=projectionMatrix*viewMatrix*vec4(wp,1.);
       gl_Position=screenPos;
    }`,
  fragmentShader:noise+tap+gleam+`
    uniform float seconds;
    varying vec3 wp;
    float stroke(float d,float w,float f){return 1.-smoothstep(max(.0,w-f),w+f,abs(d));}
    void main(){
      vec2 u=wp.xz+vec2(142.4,463.);
      vec2 c=wp.xz+vec2(168.,501.3);
      float d=length(wp-cameraPosition);
      float diagonal=1.-smoothstep(12.2,12.4,length(c));
      vec2 r=diagonal>.5?mat2(.707,.707,-.707,.707)*c:u;
      vec2 t=r*vec2(.81,1.289);
      t.x+=.5*mod(floor(t.y),2.);
      float grit=noise(wp.xz*41.);
      float grain=fb(wp.xz*.652+grit*.128);
      vec2 a=max(vec2(.001),fwidth(r))*.61;
      vec2 grid=abs(fract(t)-.5);
      float edge=max(grid.x,grid.y);
      float gap=stroke(edge-.5,.009,.001+min(a.x,a.y))*(1.-smoothstep(.018,.119,length(a)));
      float cut=noise(floor(t)+.5);
      float mark=abs(length(c)-12.266);
      vec3 base=mix(vec3(.017,.017,.029),vec3(.054,.052,.067),.57*cut+.143*grit+.28*grain);
      vec3 light=radiance(wp+vec3(0.,.326,0.));
      base*=.682+.318*grit;
      base*=mix(1.,.411,gap);
      base+=light*(.072+.053*grain);
      float swath=min(abs(u.x),abs(u.y+34.77));
      float spine=min(abs(swath-2.974),abs(swath-3.117));
      float band=max(stroke(spine,.026,.008+min(.051,length(a))),
                     stroke(mark,.036,.007+min(.074,length(a))));
      base=mix(base,vec3(.219,.143,.079),band*.69);
      float flash=stroke(mark-.246,.022,.019)*stroke(fract(atan(c.y,c.x+.0001)*15.278)-.5,.062,.02);
      base+=vec3(.513,.218,.061)*flash;
      float stain=smoothstep(.421,.69,grain);
      base*=1.-.347*stain;
      base+=polished(wp,grit,grain,.748+.352*stain);
      base=mix(base,vec3(.096,.068,.101),1.-exp(-d*.00141));
      gl_FragColor=vec4(base,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 });
 const floor=new T.Mesh(geom,shader);floor.name='Auric · district paving';floor.position.set(u,slab,v);
 work.root.add(floor);ref.faces.push(floor);
 const h=new Part(),barrier=opaque(scene);
 // The lower avenue passes all the way under both CROSSTOWN platforms.
 // Build the tunnel as a real void. Both portals share these dimensions.
 const {axis,half,roof}=carriageway;
 const under=slab-3.117-3.095,top=slab-.022;
 for(const [a,b]of [[z,axis-half],[axis+half,Z]]){
    h.box(u,(under+top)*.5,(a+b)*.5,w,top-under,b-a,slate,concrete)
 }
 h.box(u,(roof+top)*.5,axis,w,top-roof,half*2,iron,metal);
 // The cut under the blue lift is a real service wall, seen from the
 // entrance and through the eastern aisle.
 h.box(-156.48,6.095,-455.613,3.861,2.982,9.217,iron,grate);
 h.box(-156.48,7.476,-455.613,3.919,.161,9.217,bronze);
 for(let s of [-1,1])for(let j=0;j<8;j++){
   const a=-156.48+s*1.959,b=-451.378-j*1.146;
   h.box(a,6.047,b,.118,2.899,.147,iron);
   h.box(a+s*.067,5.166,b,.042,.408,.093,lamp(sky,.863),light)
 }
 // Ribbed granite faces close the outside edges of the pedestrian plate.
 for(const q of [x,X]){
   if(q===x){
      for(const [a,b] of [[z,-523.448],[-517.62,Z]]){
        h.box(q,slab+.353,(a+b)/2,.21,.694,b-a,iron,grate);
        h.box(q,slab+.972,(a+b)/2,.114,.091,b-a,brass);
        barrier([q,a],[q,b],slab+.006,slab+.699)
      }
    }else h.box(q,slab+.353,v,.21,.694,d,iron,grate);
   if(q!==x)barrier([q,z],[q,Z],slab+.006,slab+.699);
   if(q!==x)h.box(q,slab+.972,v,.114,.091,d,brass);
   for(let j=0;j<=31;j++){
      const a=z+d*j/31;if(q===x&&a> -523.48&&a< -517.58)continue;
      h.box(q,slab+.578,a,.164,1.177,.149,bronze);
      h.led(q,slab+1.146,a,.177,.052,.177,peach,.853);
      if(Math.abs(a-axis)>half+.241)h.box(q,.819,a,.39,6.847,.447,slate,concrete)
   }
 }
 for(const [a,b,back] of [[x,-192.91],[-188.372,-153.43],[-138.22,-111.827],[-105.183,X],[x,-150.84,1],[-146.21,X,1]]){
    const Y=back?z:-451.16;
    h.box((a+b)*.5,slab+.268,Y,b-a,.529,.218,slate,concrete);
    barrier([a,Y],[b,Y],slab+.004,slab+.531);
    h.box((a+b)*.5,slab+1.034,Y,b-a,.074,.096,bronze);
    const n=Math.ceil((b-a)/3.15);
    for(let i=0;i<=n;i++){
      const U=a+(b-a)*i/n;
      h.box(U,slab+.741,Y,.108,.717,.136,ink);
      if(i%2===0)h.led(U,slab+1.096,Y,.132,.057,.151,sky,.976)
    }
 }
 work.add(h,'blue foundation and retaining walls',274)
}

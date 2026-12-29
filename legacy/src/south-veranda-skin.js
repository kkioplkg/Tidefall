import * as T from 'three';
import {Mill} from './nursery-base.js';

// Each elevation is drawn in its own metre grid and transformed once into
// the district's shared buffer. All joints stay plumb at the chamfers.
export class Frame extends Mill{
 set({center,yaw},ambient=0){
    this.anchor=center;
    this.C=Math.cos(yaw);this.S=Math.sin(yaw);
    this.ambient=ambient;
    return this
 }
 point(p,c,k=2,u=0,v=0){
    const [x,y,z]=p,[X,Y,Z]=this.anchor;
    const world=[X+x*this.C+z*this.S,Y+y,Z+z*this.C-x*this.S];
    this.move=[x,y,z];
    return super.point(world,c,k,u,v)
 }
 shape(row,y,rise,col,kind=2){
    // Solid above and below, including the edge returns. A triangle fan
    // triangulates these convex faceted terraces without warping flat steel.
    const ring=d=>row.map(([x,z])=>[x,d,z]);
    const l=ring(y),r=ring(y+rise),n=l.length;
    for(let j=1;j<n-1;j++){
       this.tri(l[0],l[j],l[j+1],col,kind);
       this.tri(r[0],r[j+1],r[j],col,kind)
    }
    for(let j=0;j<n;j++){let k=(j+1)%n;this.q(l[j],l[k],r[k],r[j],col,kind)}
 }
}
const vertex=`
 attribute vec4 tintSlot;
 attribute vec3 mechanism;
 uniform float clock;
 varying vec3 P,N,home;
 varying vec4 coat;
 varying vec2 coord;
 void main(){
    vec3 v=position;
    coat=tintSlot;home=mechanism;
    coord=uv;
    if(coat.w==9.||coat.w==10.||coat.w==19.){
       float weight=coat.w==9.?uv.y:1.;
       v.x+=weight*(.017*sin(clock*1.625+position.y*2.08)+.006*cos(clock*2.59+position.z));
    }
    N=normal;P=v;
    gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
 }
`;
const frag=`
 varying vec3 P,N,home;
 varying vec4 coat;
 varying vec2 coord;
 uniform float clock;
 uniform vec4 bloom;
 float noise21(vec2 v){vec3 p=fract(vec3(v.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float band(float x,float w){return 1.-smoothstep(.0,w,abs(x));}
 void main(){
    int tag=int(coat.w+.021);
    vec3 c=coat.rgb;
    vec3 q=cameraPosition-P;
    float distance=length(q);
    vec3 eye=q/max(.001,distance);
    vec3 n=normalize(N+vec3(.0001));
    if(dot(n,eye)<0.)n=-n;
    float edge=pow(max(.0,1.-dot(n,eye)),3.);
    vec3 r=reflect(-eye,n);
    vec3 gold=vec3(1.,.564,.273),sky=vec3(.32,.51,.94),ice=vec3(.24,.792,.838);
    float fog=1.-exp(-.000011*distance*distance);
    float warm=1.-smoothstep(-7.,8.,P.x);
    float aisle=.52+.44*cos(P.y*1.37+.3*floor(.611*home.x));
    vec3 hue=mix(ice,gold,clamp(warm*.7+.071+aisle*.481,.0,1.));
    vec2 uv=home.xy+.317*home.z;
    float grain=noise21(floor(uv*64.))-.5;
    vec2 lightDist=vec2(1.38*home.z,.794*(home.y-1.153));
    float pooling=1./(1.+dot(lightDist,lightDist));
    float below=smoothstep(-.68,.98,home.y);
    vec3 light=vec3(.062,.076,.127)+sky*(.148+.107*n.y)+hue*(.135+.421*pooling)+gold*pooling*.281;
    float rim=band(r.y-.612,.041)+.74*band(r.y+.216,.076)+.376*band(r.z-.463,.052)+.38*band(r.x-.42,.057);
    vec3 gloss=.137*sky*(.15+r.y*r.y)+hue*(.041+rim*.416+.18*edge+.037*grain);
    vec3 col=light*c;
    if(tag==13){
       col=c*(.97+.042*sin(clock+P.y*.34));
    }else if(tag==2){
       col*=.822+.214*grain;col+=gloss*(.068+c*.61);
    }else if(tag==3){
       float grain2=sin(uv.y*171.+sin(uv.x*3.884+uv.y*26.));
       col*=1.12+.174*grain2+.23*grain;col+=.079*gloss;
    }else if(tag==4){
       col*=.82+.18*grain;col+=.081*gloss+.017*edge;
    }else if(tag==8){
       float lane=band(r.y-.257,.028)+.428*band(r.z-.42,.033);
       float tower=band(fract((P.x+P.z+r.x*13.)*.287)-.5,.074);
       col=c*.123+.15*sky*(.38+.46*r.y)+hue*lane*.224+sky*tower*.16;
       gl_FragColor=vec4(col,.194+.295*edge+.071*lane);return;
    }else if(tag==9){
       float rib=band(coord.x-.5,.029);
       col=c*(.237+.384*coord.y+.255*abs(n.y)+.192*edge+.113*rib)+gloss*.027;
    }else if(tag==10){
       float t=mod(coord.y,2.);
       col=c*(.543+.537*t+.277*edge+.611*bloom.w)+gold*.176*band(t,.52);
    }else if(tag==19){
       col=c*(1.27+bloom.w*.65);
    }else if(tag==18){
       col=(.6+.41*grain)*col;
    }
    col=mix(col,vec3(.041,.052,.104),fog);
    gl_FragColor=vec4(col,1.);
 }`;
export function rails(scene,root,elapsed){
 const uniforms={bloom:{value:scene.userData.bloom.state},clock:elapsed};
 const solid=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:frag,side:T.DoubleSide,uniforms});
 const glass=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:frag,side:T.DoubleSide,uniforms,transparent:true,depthWrite:false});
 glass.forceSinglePass=true;
 const band=[];
 function put(shape,label,range,transparent=false,flower=false){
   if(!shape.f.length)return;
   const built=shape.bake();
   const mesh=new T.Mesh(built,transparent?glass:solid);
   mesh.name=label;
   if(flower||transparent)mesh.userData.animated=true;
   if(transparent)mesh.renderOrder=5;
   built.boundingSphere.radius+=.25;
   root.add(mesh);band.push({mesh,range,flower,b:built.boundingSphere})
 }
 return {put,update(t,camera){
    const u=camera.position;
    const scale=camera.userData.lodScale||1;
    for(const {mesh,range,b,flower}of band){
       mesh.visible=(!flower||uniforms.bloom.value.w>.05)&&(u.distanceTo(b.center)-b.radius)*scale<range
    }
 }}
}

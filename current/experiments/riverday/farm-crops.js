// A patch follows the pedestrian. Integer seed positions keep every
// ear of grain fixed in the ground as the player crosses cell boundaries.
// The farm and the nursery share the same two camera-local rings.
import * as T from 'three';
import {atmosphere} from './light.js';
import {plots} from './farm-plan.js';
import {northPlots,firstSeed} from './field-plan.js';
import {meridian,road} from './layout.js';
const vertex=atmosphere+`
#include <common>
#include <logdepthbuf_pars_vertex>
uniform vec4 field[6],axis[6],line[6];
uniform float count;
uniform float stepSize;
uniform float northern;
varying vec3 colour;
void main(){
 int n=int(count);
 vec2 grid=vec2(gl_InstanceID%n,gl_InstanceID/n)-floor(count*.5)+floor(cameraPosition.xz/stepSize);
 vec2 xz=(grid+vec2(h1(grid+19.),h1(grid-2.28)))*stepSize;
 float d=distance(cameraPosition.xz,xz);
 float random=h1(grid.yx+9.84);
 float s=0.,H=0.,species=-1.;
 for(int i=0;i<6;i++){
    vec2 r=xz-field[i].xy;
    vec2 p=vec2(dot(r,axis[i].xy),dot(r,axis[i].zw));
    vec2 q=abs(p);
    float gap=min(field[i].z-q.x,field[i].w-q.y);
    // Discard unrelated plots before the headland branch. This also
    // avoids nesting loop exits on older ANGLE drivers.
    if(gap< -3.)continue;
    if(northern>.5){
       // Same rounded headland as fieldEdge in field-plan.js. Cull
       // before the powers; an ear can bend, but stays inside the lot.
       if(gap<.42)continue;
       float id=float(i)+${firstSeed.toFixed(1)};
       float n=4.74+1.16*cos(id*3.517);
       vec2 raised=pow(q/field[i].zw,vec2(n));
       float radius=pow(raised.x+raised.y,1./n);
       float reserve=2.27+.5*sin(.274*p.x+id)+.67*cos(.182*p.y+.084*p.x-id)+.356*sin(.357*p.y-.268*p.x+id);
       gap=(1.-radius)*min(field[i].z,field[i].w)-reserve;
       if(gap<.867){
          float scatter=sin(.933*p.x+.492*p.y)+.41*sin(.389*p.y-1.16*p.x);
          species=4.;
          H=(.212+.216*random+.073*scatter)*s01(-2.11-.54*scatter,-.68,gap);
          break;
       }
       gap+=.491;
    }else if(gap<1.16){
       // Uncut headlands. A patch of seed heads advances past the edge
       // of the loam, leaving the shallow grass ditches open.
       float tufts=sin(xz.x*.71+xz.y*.42)+.63*sin(xz.y*1.73-xz.x*.61);
       float outEdge=-.92-.39*tufts-.46*random;
       if(gap<outEdge||abs(q.x-field[i].z+.436)<.32&&field[i].w-q.y>2.)continue;
       H=(.21+.19*random+.074*tufts)*s01(outEdge,.22,gap);
       species=4.;
       break;
    }
    // Same perpendicular and spacing as the clipped furrow mesh.
    float t=dot(r,line[i].xy)/line[i].z;
    s=abs(fract(t+.5)-.5);
    species=line[i].w;
    H=(species==1.?.847:species==2.?.416:species==3.?.604:.529);
    H*=s01(.501,.19,s-.036*random)*s01(1.16,1.86,gap);
    break;
 }
 float closeBy=1.-smoothstep(.241,.487,(d+random*2.49)/(count*stepSize));
 float windField=.5+.5*sin(dot(xz,vec2(.467,.814))-.71*wavePhase);
 float bend=sin(dot(xz,vec2(.564,.214))-1.03*wavePhase)+.36*sin(dot(xz,vec2(.42,.791))-2.8*wavePhase);
 float unit=h1(grid*11.81);
 H*=.82+.32*unit+.104*windField;
 if(northern>.5){
    float top=stepSize>.2?46.:28.;
    H*=1.-smoothstep(top-8.,top,cameraPosition.y);
 }
 float j=position.z;
 float y=position.y;
 float a=6.283*random+2.3999*j;
 vec2 e=vec2(sin(a),cos(a));
 bool ear=j>1.99;
 float w=(species==1.?.017:species==4.?.021:.043)*(.7+.6*unit);
 if(stepSize>.2)w*=4.132*smoothstep(4.,17.,d);
 float h=ear?.998:j<.5?.832:.732;
 vec2 tilt=vec2(.073,.026)*bend*wind;
 vec2 offset=vec2(e.y,-e.x)*w*position.x+H*(tilt*y*y+e*(ear?.054:.356)*y*y);
 float b=ear?1.:.77+.23*unit;
 float scale=mix(.289,1.,closeBy);
 vec3 P=vec3(xz.x+offset.x,${road}+.054+H*h*y*scale*b,xz.y+offset.y);
 vec3 leaf=species==1.?vec3(.58,.414,.114):vec3(.176,.307,.064);
 vec3 tip=species==1.?vec3(.918,.664,.252):species==3.?vec3(.529,.374,.59):vec3(.493,.534,.117);
 if(species==4.){
    leaf=vec3(.198,.284,.077);
    tip=random>.914?vec3(.817,.682,.38):vec3(.409,.441,.147);
 }
 vec3 light=ambient*.305+sunlight*(.154+.187*max(0.,ray.y))+.347*airFlash;
 colour=mix(leaf,tip,ear?smoothstep(.756,1.,y):.193*y)*light*(.48+.58*y)*(.681+.46*random);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 if(closeBy<.01||H<.046||stepSize>.2&&d<4.)gl_Position=vec4(2.,2.,1.,1.);
 #include <logdepthbuf_vertex>
}`;
const fragment=`
 #include <logdepthbuf_pars_fragment>
 varying vec3 colour;
 void main(){
   #include <logdepthbuf_fragment>
   gl_FragColor=vec4(colour,1.);
 }`;
const {atan2,sin,cos,abs}=Math;
export function ripening(p,crops){
 function survey(lots){
    const field=[],axis=[],line=[];
    for(let [x,z,w,d,a,k] of lots){
       field.push(new T.Vector4(x,z,w/2,d/2));
       axis.push(new T.Vector4(cos(a),-sin(a),sin(a),cos(a)));
       const r=atan2(x-meridian.x,z-meridian.z);
       line.push(new T.Vector4(cos(r),-sin(r),crops[k][5],k))
    }
    // Keep the shader's array lengths constant across cuts and flights.
    while(field.length<plots.length){
       field.push(new T.Vector4(-1e5,-1e5,0,0));
       axis.push(new T.Vector4(1,0,0,1));line.push(new T.Vector4(1,0,1,0))
    }
    return {field,axis,line}
 }
 const south=survey(plots),north=survey(northPlots);
 const map={field:{value:south.field},axis:{value:south.axis},line:{value:south.line},northern:{value:0}};
 const v=[];
 for(let j=0;j<2;j++){
    v.push(-1,0,j,1,0,j,.62,.647,j,-1,0,j,.62,.647,j,-.71,.647,j,-.71,.647,j,.62,.647,j,0,1,j)
 }
 // One stalk with a swollen ear, two bent leaves.
 v.push(-.381,0,2,.381,0,2,.32,.796,2,-.381,0,2,.32,.796,2,-.32,.796,2,
    -.88,.801,2,0,.762,2,.8,.82,2,-.88,.801,2,.8,.82,2,.26,1,2,
    -.88,.801,2,.26,1,2,-.67,.94,2);
 // A second, sparse patch extends the breeze past the first patch.
 // Neither density is tied to the direction of the camera.
 const distant=[-.62,.112,2,.61,.112,2,.89,.85,2,-.62,.112,2,.89,.85,2,-.625,.85,2,
      -.625,.849,2,.89,.849,2,.079,1.,2];
 const patch=(vertices,step)=>{
 const g=new T.InstancedBufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 const count={value:181};
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...p.io,...map,count,stepSize:{value:step}},
    vertexShader:vertex,fragmentShader:fragment});
 const obj=new T.Mesh(g,mat);obj.frustumCulled=false;obj.name='Sunnybank · summer grain';p.scene.add(obj);
 return {g,obj,count}
 };
 const near=patch(v,.177),middle=patch(distant,.428);
 p.ticks.push((clock,time,quality)=>{
    const {x,z,y}=p.camera.position;
    const nursery=z< -1700&&!!p.seam?.seedFrame;
    const lots=nursery?northPlots:plots;
    near.obj.visible=y<28&&lots.some(([u,v,w,d])=>abs(u-x)<w*.5+31&&abs(v-z)<d*.5+31);
    middle.obj.visible=y<46&&lots.some(([u,v,w,d])=>abs(u-x)<w*.5+65&&abs(v-z)<d*.5+65);
    if(!middle.obj.visible)return;
    const data=nursery?north:south;
    if(map.field.value!==data.field){
       map.field.value=data.field;map.axis.value=data.axis;
       map.line.value=data.line;map.northern.value=+nursery
    }
    const {count,g}=near;
    count.value=quality>1?261:quality?211:147;
    g.instanceCount=count.value**2;
    middle.count.value=quality>1?262:quality?225:175;
    middle.g.instanceCount=middle.count.value**2
 })
}

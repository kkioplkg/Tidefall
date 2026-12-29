import * as T from 'three';
import {random} from './sky.js';

const {cos,sin,PI,min,max,hypot}=Math;
const tau=2*PI;

// Each cell is painted in the local coordinates of a branch, not facing
// the camera. R stores leaf brightness, G petals, B translucent new growth.
// A clear border and the alpha cutoff isolate cells down through the mips.
let leafAtlas=null;
export function sprays(){
  if(leafAtlas)return leafAtlas;
  const canvas=document.createElement('canvas'),size=256;
  canvas.width=canvas.height=size*4;
  const g=canvas.getContext('2d'),rand=random(20177299);
  const tint=(r,h=0,t=0)=>'rgb('+[r,h,t].map(v=>Math.round(min(255,max(0,v*255)))).join(',')+')';
  function leaf(x,y,w,h,a,c){
    g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.fillStyle=c;g.fill();
  }
  function twig(x,y,u,v,w,k){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=k;g.lineWidth=w;g.stroke();
  }
  // A cloud of leaflets has a darker heart and a few pale shoots along
  // the outer margin. Separate small branches avoid circular cut-outs.
  function tuft(x,y,r,a,lum,bloom){
    const count=Math.floor(13+24*r);
    for(let j=0;j<count;j++){
      const b=a+j*2.399,l=r*Math.sqrt((j+rand())/count);
      const u=x+l*cos(b),v=y+l*sin(b)*.82;
      const d=lum+.34*(v-y)/r+.28*(rand()-.5),k=.036+.054*rand();
      const petal=rand()<bloom;
      const tone=petal?tint(.81,.58+.42*rand(),.3):tint(d,0,min(1,l/r)*rand());
      leaf(u,v,k,k*(.31+.42*rand()),b+rand()*.94,tone);
    }
  }
  function broad(id){
    const blossom=id===3||id===6?.18:0;
    for(let i=0;i<18;i++){
      const a=i*2.399+.17*rand(),r=.54*Math.sqrt(i/18);
      tuft(r*cos(a),r*sin(a)*1.1,.174+rand()*.191,a,.39+.17*rand(),0);
    }
    for(let j=0;j<26;j++){
      const a=j*2.399+.16*rand(),r=.76*Math.sqrt(j/26)*(.91+.24*rand());
      const x=r*cos(a),y=r*sin(a);
      const radius=.155+.065*rand()+.124*(1-r/.91);
      const bright=.54+.178*y+.17*rand();
      const u=x*.52+.09*sin(a),v=y*.48-.15;
      const stem=tint(.25,.01,.02);
      twig(.04,-.32,u,v,.014,stem);twig(u,v,x,y,.01,stem);
      tuft(x,y,radius,a,bright,blossom);
      if(j%3!==0){
        const z=a+.76*rand();
        const h=x+.185*cos(z),k=y+.185*sin(z);
        twig(x,y,h,k,.006,stem);
        tuft(h,k,.093,z,bright+.11,blossom);
      }
    }
    // The last shoots break the silhouette of the veins where they meet.
    for(let j=0;j<9;j++){
      const a=2.399*j,r=.381*Math.sqrt(j/9);
      tuft(r*cos(a),r*sin(a)-.123,.144+rand()*.118,a,.482+.181*rand(),blossom);
    }
  }
  function needles(){
    for(let i=0;i<13;i++){
      const y=-.59+i*.109;
      const tip=(.88-i*.059)*(.76+rand()*.29);
      const lean=.12*sin(i*.4);
      const color=tint(.54+.21*y+.07*rand());
      for(const s of [-1,1]){
        const w=tip*(.71+.39*rand()),v=y-.12-.21*rand();
        twig(lean,y,lean+s*w,v,.024,color);
        tuft(lean,y,.186,s,.53+.121*y,0);
        for(let j=0;j<11;j++){
          const d=j/11,x=lean+s*w*d,z=y+(v-y)*d+.061*sin(4*d);
          const spread=.097+.155*rand();
          for(let k=0;k<11;k++){
            const a=.701+1.59*rand(),r=spread*rand();
            leaf(x+.57*cos(a)*r,z+sin(a)*r,.076,.022,a+.41*cos(k),tint(.394+.18*y+.39*rand(),0,r*2.7));
          }
        }
      }
    }
  }
  function willow(id){
    const bright=id===9;
    for(let j=0;j<23;j++){
      const a=j*.16+.35,b=(j/22-.5)*1.616;
      const x=b+.15*rand()-.075,y=.805-.26*b*b+.085*rand();
      const drop=1.09+rand()*.661;
      const d=.087*cos(j*.55);
      twig(x*.32,y-.08,x,y,.016,tint(.47));
      for(let k=0;k<21;k++){
        const t=k/20,u=x+.042*cos(a+t*5)+d*t,v=y-drop*t;
        const o=tint(.36+.26*rand()+v*.105,0,.31);
        if(k<20)twig(u,v,u-.01*sin(a+t*5)+d*.05,v-drop/20,.008,o);
        const w=.048+.072*rand();
        const p=tint(.5+.34*rand()+v*.126,bright&&k>15&&rand()<.3?.47:0,t);
        leaf(u+(k%2?1:-1)*w*.32,v,w,.018+.012*rand(),PI/2+(k%2?.37:-.36),p);
      }
    }
  }
  function fan(id){
    const reed=id>=14;
    for(let j=0;j<33;j++){
      const s=(j+.5)/33-.5;
      const x=s*(1.318+.39*rand()),y=.318+.543*rand()-.442*s*s;
      const u=x*.41,v=-.899+rand()*.1;
      const green=tint(.413+.433*rand(),0,.178+rand()*.52);
      twig(u,v,x,y,.013,green);
      for(let k=0;k<(reed?5:11);k++){
        const t=.17+k*(reed?.14:.074),q=u+(x-u)*t,r=v+(y-v)*t;
        const c=.069+.108*rand();
        leaf(q+(k%2?1:-1)*c*.41,r,c,reed?.013:.038,PI*.5+(k%2?.71:-.74),green);
      }
      if(id===13)tuft(x,y,.118,s,.79,.72);
      if(id===14||id===15)leaf(x,y,.112,.025,PI*.5-.43*s,tint(.81,id===14?.57:.09,.92));
      else if(id===12)tuft(x,y,.108,s,.62,.04);
    }
  }
  for(let i=0;i<16;i++){
    g.save();
    g.translate((i%4+.5)*size,(Math.floor(i/4)+.5)*size);
    g.scale(size*.441,-size*.441);g.lineCap='round';
    if(i===4||i===5)needles();
    else if(i<8)broad(i);
    else if(i<11)willow(i);
    else fan(i);
    g.restore();
  }
  const tex=new T.CanvasTexture(canvas);
  tex.flipY=false;tex.anisotropy=2;
  tex.name='Riverbank · twigs and leaflets';
  leafAtlas=tex;return tex;
}

const shaders={
  canopy:{
    vertexShader:`
      attribute vec4 origin,xAxis,yAxis,tint;
      uniform vec4 sight;
      uniform float top;
      uniform float t;
      varying vec2 at;
      varying vec3 diffuse;
      varying float sun,petal,gate;
      void main(){
        float id=origin.w;
        vec2 uv=position.xy*.484+.5;
        at=(vec2(mod(id,4.),floor(id*.25))+vec2(uv.x,1.-uv.y))*.25;
        float d=distance(sight.xyz,origin.xyz)*sight.w;
        float gain=1.-smoothstep(.63,1.,xAxis.w*d);
        // A shallow fold through the branch centre rounds its profile,
        // at the same two triangles per spray. The centre stays rooted.
        vec3 normal=normalize(cross(xAxis.xyz,yAxis.xyz));
        float fold=(1.-position.x*position.y)*.146*min(length(xAxis.xyz),length(yAxis.xyz));
        vec3 local=(xAxis.xyz*position.x+yAxis.xyz*position.y+normal*fold)*gain;
        float edge=abs(dot(normal,normalize(cameraPosition-origin.xyz)));
        vec3 p=origin.xyz+local;
        p.y=min(p.y,top);
        // Two slow gusts pass down the river. Motion fades toward the fork.
        float phase=dot(p.xz,vec2(.293,.243));
        float sway=sin(phase+1.178*t)+.43*sin(phase*1.846-1.527*t+id);
        p.xz+=vec2(.74,.51)*sway*yAxis.w*(.42+.57*uv.y);
        sun=.69+.53*uv.y+.132*position.x;
        diffuse=tint.rgb;petal=tint.w;
        gate=.296+.113*smoothstep(53.,242.,d)+.727*(1.-smoothstep(.024,.278,edge));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform sampler2D atlas;
      uniform float sunlight;
      varying vec2 at;
      varying vec3 diffuse;
      varying float sun,petal,gate;
      void main(){
        vec4 leaf=texture2D(atlas,at);
        if(leaf.a<gate)discard;
        vec3 mask=leaf.rgb/max(.713,leaf.a);
        float lit=mask.r*mask.r;
        vec3 c=diffuse*sun*(.36+1.73*lit);
        c+=mask.b*lit*diffuse*vec3(.5,.47,.21);
        float canopy=smoothstep(.83,1.313,sun)*(.54+.46*lit);
        c+=sunlight*(vec3(.012,.027,.004)*(.38+canopy)+min(c,vec3(.061))*vec3(.87,1.19,.331));
        c+=mask.g*petal*vec3(.102,.045,.062);
        gl_FragColor=vec4(c,1.);
      }`
  },
  bole:{
    vertexShader:`
      attribute vec4 origin,tip,tint;
      uniform vec4 sight;
      varying vec3 color;
      void main(){
        vec3 stem=tip.xyz-origin.xyz;
        vec3 u=normalize(cross(stem,vec3(.87,.091,.31))),v=normalize(cross(u,stem));
        vec3 normal=u*position.x+v*position.z;
        vec3 p=mix(origin.xyz,tip.xyz,position.y);
        float spread=1.-smoothstep(.64,1.,distance(sight.xyz,p)*sight.w*tint.w);
        p+=normal*mix(origin.w,tip.w,position.y)*spread;
        float key=.73+.32*dot(normal,vec3(-.68,.25,-.63));
        color=tint.rgb*key*(.71+.39*position.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 color;
      void main(){gl_FragColor=vec4(color,1.);}`
  }
};

// The first contiguous run contains the complete silhouettes. The two
// smaller sets of twigs are refreshed only when the player crosses a grove's
// bounds. A mirrored camera uses the first run, never a second forest copy.
function stream(parent,records,kind,uniforms,bounds){
  const leaf=kind==='canopy';
  const attrs=leaf?['origin','xAxis','yAxis','tint']:['origin','tip','tint'];
  const stride=attrs.length*4,geo=new T.InstancedBufferGeometry();
  if(leaf){
    geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
    geo.setIndex([0,1,2,0,2,3]);
  }else{
    const verts=[],idx=[];
    for(let j=0;j<4;j++){
      const a=tau*j/4;
      verts.push(sin(a),0,cos(a),sin(a),1,cos(a));
      const b=2*j,q=(b+2)%8;
      idx.push(b,q,b+1,b+1,q,q+1);
    }
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
    geo.setIndex(idx);
  }
  let sum=0;
  for(const rec of records)for(const a of rec[kind])sum+=a.length;
  const array=new Float32Array(sum);
  const data=new T.InstancedInterleavedBuffer(array,stride,1);
  data.setUsage(T.DynamicDrawUsage);
  attrs.forEach((name,j)=>geo.setAttribute(name,new T.InterleavedBufferAttribute(data,4,j*4)));
  geo.boundingBox=bounds.clone();
  geo.boundingSphere=bounds.getBoundingSphere(new T.Sphere());
  const obj=new T.Mesh(geo,new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,...shaders[kind]
  }));
  obj.name='West gardens · '+(leaf?'foliage':'forked branches');
  obj.userData.animated=true;
  parent.add(obj);
  let base=0;
  for(const rec of records){
    const src=rec[kind];
    array.set(src[0],base);base+=src[0].length;
    for(let j=0;j<3;j++)src[j]=new Float32Array(src[j]);
  }
  let common=base/stride;
  obj.userData.common=common;
  let active=geo.instanceCount=common;
  obj.onBeforeRender=(renderer,scene,camera)=>{
    geo.instanceCount=camera.position.y<-.05?common:active;
  };
  obj.onAfterRender=()=>{geo.instanceCount=active};
  return reset=>{
    if(reset){
      base=0;
      for(const o of records)if(o.band>=0){
        const run=o[kind][0];array.set(run,base);base+=run.length;
      }
      obj.userData.common=common=base/stride;
    }
    let offset=base;
    for(const rec of records){
      for(let k=1;k<=rec.band;k++){
        const a=rec[kind][k];
        array.set(a,offset);offset+=a.length;
      }
    }
    geo.instanceCount=active=offset/stride;
    obj.visible=active>0;
    const start=reset?0:base;
    if(offset>start){
      data.clearUpdateRanges();data.addUpdateRange(start,offset-start);data.needsUpdate=true;
    }
  };
}

export function forestBatch(group,records,bounds,{top=8.31,mirror=0}={}){
  // Height limit and water reflection plane are local to each park.
  const sight=new T.Vector4(0,1.8,2.6,1);
  const uniforms={sunlight:{value:0},atlas:{value:sprays()},t:{value:0},sight:{value:sight},top:{value:top}};
  const leaf=stream(group,records,'canopy',uniforms,bounds);
  const stem=stream(group,records,'bole',uniforms,bounds);
  return function update(t,camera){
    uniforms.t.value=t;
    const solar=group.parent?.userData?.solar||group.parent?.parent?.userData?.solar;
    uniforms.sunlight.value=solar?.day??0;
    if(!camera)return;
    const {x,y,z}=camera.position;
    const tan=Math.tan((camera.fov||57)*PI/360),zoom=min(1.4,max(.25,tan/.543));
    sight.set(x,y,z,zoom);
    const {x:b,y:a,z:roll}=camera.rotation;
    const A=cos(a),B=sin(a),C=cos(b),D=sin(b);
    const shift=Math.abs(camera.projectionMatrix.elements[9]);
    const width=camera.aspect,tilt=Math.abs(sin(roll));
    const side=tan*(width+tilt*(1+shift)+.01),up=tan*(1+shift+width*tilt+.01);
    const sx=hypot(1,side),sy=hypot(1,up);
    let refresh=false,reset=false;
    // Union the main view with the virtual positions reflected in the
    // sea and the road. Roll and lens shift only enlarge this envelope.
    function seen(front,v,lateral,r){
      const depth=front*C+v*D;
      return depth>-r&&lateral<depth*side+r*sx&&Math.abs(v*C-front*D)<depth*up+r*sy;
    }
    for(const o of records){
      const dx=o.x-x,dz=o.z-z,cy=o.y+.5*o.h;
      const front=-B*dx-A*dz,lateral=Math.abs(A*dx-B*dz),r=o.h*1.154+1.2;
      let band=-1;
      if(seen(front,cy-y,lateral,r)||seen(front,-8-cy-y,lateral,r)||seen(front,2*mirror-cy-y,lateral,r)){
        const d2=(dx*dx+(o.y-y)**2+dz*dz)*zoom*zoom;
        band=d2<o.near*o.near?2:d2<o.mid*o.mid?1:0;
      }
      if(band!==o.band){
        if(band<0||o.band<0)reset=true;
        o.band=band;refresh=true;
      }
    }
    if(refresh){leaf(reset);stem(reset);}
  };
}

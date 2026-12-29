// The pennant is an endemic diving bird. Rather than updating a mesh per
// feather, both levels of detail share six moving bones per animal.
import * as T from 'three';
import {flocks} from './bird-course.js';
import {birdShelter} from './bird-shelter.js';
import {datum} from './north-plan.js';
const {sin,cos,PI,hypot,min,max,abs}=Math;
const bones=6,body=0,neck=1,head=2,tail=3,left=4,right=5;
const tau=PI*2;
const plumage=0xd5e8ec,navy=0x1c3549,sea=0x29737b,ink=0x101526,
      amber=0xffa351,pearl=0xfff2ce,edge=0x85e7da,mist=0x9eb9d1,indigo=0x536897;

function pennant(close){
   const pos=[],nrm=[],color=[],parts=[],idx=[];
   const inkCache=new Map();
   const euler=new T.Euler(),rot=new T.Matrix3(),mx=new T.Matrix4(),normal=new T.Vector3();
   function oval(k,x,y,z,w,h,d,tone,rx=0,ry=0,rz=0,N=10,V=6,glow=0){
     if(!close){N=min(N,6);V=min(V,4)}
     if(!inkCache.has(tone))inkCache.set(tone,new T.Color(tone));
     const col=inkCache.get(tone),base=parts.length;
     euler.set(rx,ry,rz,'YXZ');rot.setFromMatrix4(mx.makeRotationFromEuler(euler));
     for(let i=0;i<=V;i++){
       const a=PI*i/V;
       for(let j=0;j<N;j++){
         const b=tau*j/N,X=sin(a)*cos(b),Y=cos(a),Z=sin(a)*sin(b);
         normal.set(X*w,Y*h,Z*d).applyMatrix3(rot);
         pos.push(x+normal.x,y+normal.y,z+normal.z);
         normal.set(X/w,Y/h,Z/d).normalize().applyMatrix3(rot);
         nrm.push(normal.x,normal.y,normal.z);color.push(col.r,col.g,col.b,glow);parts.push(k);
         if(i===V)continue;
         const q=base+i*N+j,r=base+i*N+(j+1)%N;
         if(i)idx.push(q,r,q+N);
         if(i+1<V)idx.push(q+N,r,r+N)
       }
     }
   }
   oval(body,0,-.014,0,.194,.164,.356,plumage,.089,0,0,16,10);
   oval(body,0,.034,-.092,.196,.156,.327,navy,.121,0,0,14,8);
   oval(body,0,.085,.202,.147,.163,.191,pearl,-.068,0,0,10,7);
   oval(body,0,.131,.166,.143,.12,.174,sea,-.068);
   oval(neck,0,.123,.029,.092,.185,.089,plumage,.196,0,0,12,7);
   oval(neck,0,.147,-.004,.078,.179,.078,navy,.247);
   oval(head,0,0,0,.116,.111,.138,navy,-.075,0,0,14,9);
   oval(head,0,-.024,.039,.111,.081,.118,plumage,-.082);
   oval(head,0,.04,.036,.114,.082,.135,sea,-.067);
   oval(head,0,-.013,.169,.052,.026,.116,amber,.058,0,0,10,5,.14);
   oval(head,0,-.032,.171,.044,.014,.101,0xca6841,.054,0,0,8,4);
   for(const s of [-1,1]){
     oval(head,s*.036,.091,-.078,.033,.033,.144,navy,.383,-s*.132,0,7,4);
     oval(head,s*.104,.012,.064,.017,.024,.031,amber,.048,-s*.27,0,8,6,.45);
     oval(head,s*.115,.011,.068,.012,.018,.021,ink,0,-s*.345,0,8,5);
     if(close){
        oval(head,s*.126,.019,.076,.004,.006,.007,pearl,0,0,0,6,4,1.3);
        oval(head,s*.105,.041,.031,.015,.012,.091,edge,-.193,-s*.12,0,8,4,.48);
        oval(head,s*.078,.074,-.055,.021,.016,.125,pearl,.233,-s*.136,0,9,4);
        oval(head,s*.094,-.027,-.057,.017,.015,.103,sea,.179,-s*.097,0,9,4);
        oval(body,s*.114,-.013,.145,.071,.09,.183,plumage,-.171,-s*.17);
     }
     oval(tail,s*.047,.009,-.119,.067,.037,.225,sea,.162,-s*.054,0,7,4);
     oval(tail,s*.035,.04,-.274,.032,.017,.315,navy,.158,s*.075,0,7,4);
     oval(tail,s*.067,.084,-.493,.021,.012,.12,edge,.185,s*.075,0,7,4,.517);
     const k=s<0?left:right;
     oval(k,s*.256,0,.003,.347,.083,.199,navy,0,s*.084,s*.071,12,6);
     oval(k,s*.655,.026,-.096,.404,.038,.132,indigo,0,s*.235,-s*.045,10,6);
     if(close){
       for(let j=0;j<7;j++){
         const b=.435+j*.094;
         oval(k,s*b,.014-.004*j,-.147-.011*j,.229-.013*j,.026,.047,j%2?navy:0x354c70,
              .032,s*(.889-.071*j),s*(.05-.02*j),7,4)
       }
       for(let j=0;j<6;j++){
         oval(k,s*(.154+.065*j),.072-.002*j,-.068,.113,.017,.043,j%2?sea:0x477f89,.025,s*.986,0,6,4)
       }
     }
     oval(k,s*.324,.056,.088,.303,.024,.045,sea,.041,s*.088,s*.062,10,5);
     oval(k,s*.608,.046,-.005,.191,.015,.028,edge,.031,s*.236,-s*.064,9,4,.204)
   }
   const geo=new T.InstancedBufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
   geo.setAttribute('feather',new T.Float32BufferAttribute(color,4));
   geo.setAttribute('part',new T.Float32BufferAttribute(parts,1));
   geo.setAttribute('row',new T.InstancedBufferAttribute(new Float32Array(flocks.length*2),2));
   geo.setIndex(idx);
   geo.boundingBox=new T.Box3(new T.Vector3(-235,2,-849),new T.Vector3(-125,27,-675));
   geo.boundingSphere=geo.boundingBox.getBoundingSphere(new T.Sphere());
   geo.instanceCount=0;
   return geo
}
function plumageShader(pose){
 return new T.ShaderMaterial({
  uniforms:{joints:{value:pose}},side:T.DoubleSide,
  vertexShader:`
   uniform highp sampler2D joints;
   attribute vec4 feather;
   attribute vec2 row;
   attribute float part;
   varying vec4 tint;
   varying vec3 dir,world;
   void main(){
      int n=int(row.x+part+.5);
      mat4 frame=mat4(texelFetch(joints,ivec2(0,n),0),texelFetch(joints,ivec2(1,n),0),
                      texelFetch(joints,ivec2(2,n),0),texelFetch(joints,ivec2(3,n),0));
      vec4 p=frame*vec4(position,1.);
      world=p.xyz;
      mat3 mat=mat3(frame);
      dir=mat*normal;
      float soft=1.-smoothstep(.16,.62,feather.r+feather.b);
      tint=feather;
      if(row.y==1.)tint.rgb=mix(tint.rgb,tint.rgb*vec3(2.12,.71,.82),soft);
      if(row.y==2.)tint.rgb*=vec3(.54,.77,1.14);
      if(row.y==3.)tint.rgb=mix(vec3(.38,.21,.08),tint.rgb*vec3(1.23,.83,.63),.727);
      if(row.y==4.)tint.rgb=mix(tint.rgb,vec3(.29,.51,.58),soft*.375);
      gl_Position=projectionMatrix*viewMatrix*p;
   }`,
   fragmentShader:`
     varying vec4 tint;
     varying vec3 dir,world;
     void main(){
       vec3 N=normalize(dir),V=normalize(cameraPosition-world);
       float a=.5+.5*dot(N,normalize(vec3(.78,.41,-.28)));
       float edge=1.-abs(dot(N,V));
       vec3 c=tint.rgb*(.095+.247*a*a+.336*smoothstep(-.47,1.,N.y)+tint.a);
       c+=vec3(.039,.089,.103)*edge*edge*(.44+.57*N.y);
       c+=vec3(.129,.175,.256)*pow(max(0.,dot(reflect(-V,N),vec3(-.64,.74,-.18))),19.);
       c*=.42+.58*smoothstep(4.59,4.77,world.y);
       gl_FragColor=vec4(c,1.);
     }`
 })
}

export function lakeBirds(kit){
 const data=new Float32Array(flocks.length*bones*16);
 const skin=new T.DataTexture(data,4,flocks.length*bones,T.RGBAFormat,T.FloatType);
 skin.needsUpdate=true;
 const shader=plumageShader(skin);
 const passes=[true,false].map(high=>{
    const mesh=new T.Mesh(pennant(high),shader);
    mesh.name='Starmere · pennants · '+(high?'near':'far');
    mesh.userData.animated=true;
    kit.group.add(mesh);return mesh
 });
 const frame=new T.Matrix4(),upright=new T.Matrix4(),temp=new T.Matrix4();
 const angle=new T.Euler(),scale=new T.Vector3();
 const pose=(i,v)=>{
    const {x,y,z,yaw,pitch,roll,phase:s,size,flap,spread:k,flight,dip}=v;
    const first=i*bones*16;
    frame.makeRotationFromEuler(angle.set(pitch,yaw,roll,'YXZ'));
    frame.scale(scale.setScalar(size));frame.setPosition(x,y,z);
    frame.toArray(data,first);
    function part(id,target,x,y,z,a,b,r,w=1,h=1,d=1){
      temp.makeRotationFromEuler(angle.set(a,b,r,'YXZ'));
      temp.scale(scale.set(w,h,d));
      temp.setPosition(x,y,z);temp.premultiply(target);
      temp.toArray(data,first+id*16)
    }
    const extend=flight*.862,shy=.221*cos(1.523*s)+.133*sin(.91*s);
    const headTilt=.049*sin(5.4*s)+1.984*dip+extend+.038;
    part(neck,frame,0,.153,.201,headTilt,shy*.73,.061*sin(.974*s),1,v.hue===3?.682:1,1);
    upright.copy(temp);
    part(head,upright,0,.272,.055,.1-.67*headTilt+dip*.657,shy,-.069*cos(1.31*s));
    part(tail,frame,0,.057,-.288,.139*cos(s*1.37)-.21*flight,.085*sin(3.127*s),0,1,1,v.hue===3?.59:1);
    for(let j=0;j<2;j++){
      const r=j===0?-1:1;
      part(j?right:left,frame,r*.126,.051,.141-.091*k,
        .137+.184*k*flap,r*(1.533-1.371*k),r*(.173*(1-k)+k*(.187+flap*.985)),
        .489+.535*k,.84+.16*k,.426+.574*k)
    }
 };
 const awake=new Float32Array(flocks.length);
 const ripples=Array.from({length:5},()=>new T.Vector4(0,0,0,0));
 const echo=Array.from({length:5},()=>new T.Vector4(0,0,0,0));
 kit.uniforms.birdWake={value:ripples};kit.uniforms.birdGlint={value:echo};
 // Audio can sample this field before the mirror and main pass of the same frame.
 const shelter=birdShelter(()=>kit.api.lake.launch?.pose?.());
 const state=kit.api.lake.birds={rows:[],near:0,far:0,alert:0,sample:shelter.sample,get avoiding(){return shelter.active}};
 let last=NaN,x0=0,z0=0;
 kit.changes.push((t,p,camera,playing)=>{
    const f=camera.userData.lodScale;
    const visible=hypot(max(0,abs(p.x+180)-61),p.y-datum,max(0,abs(p.z+754)-101))*f<246;
    for(const pass of passes){pass.visible=visible;pass.geometry.instanceCount=0}
    if(!visible){
      last=NaN;state.rows.length=state.alert=state.near=state.far=0;
      for(const q of ripples)q.set(0,0,0,0);
      for(const q of echo)q.set(0,0,0,0);
      return
    }
    const listener=kit.scene.userData.listener||p;
    const dt=t-last,travel=hypot(listener.x-x0,listener.z-z0);
    const live=playing&&dt>.0005&&dt<.41&&travel<5.17&&listener.y<9;
    last=t;x0=listener.x;z0=listener.z;
    if(!live)awake.fill(0);
    const wet=[];state.alert=0;
    for(let j=0;j<flocks.length;j++){
      if(live)awake[j]=max(0,awake[j]-dt*.774);
      const signal=sin(PI*min(1,awake[j]))**2;
      const q=shelter.sample(j,t,signal);
      const dist=hypot(q.x-p.x,q.y-p.y,q.z-p.z);
      if(live&&travel/dt>4.14&&hypot(listener.x-q.x,listener.z-q.z)<7.21&&awake[j]===0&&q.contact)awake[j]=1;
      if(signal>.022)state.alert++;
      q.d=dist;state.rows[j]=q;
      if(q.wet>.06&&dist<62)wet.push(q);
      if(dist*f>211||q.dive>.935)continue;
      pose(j,q);
      const g=passes[dist*f<38?0:1].geometry;
      g.attributes.row.setXY(g.instanceCount++,j*bones,q.hue)
    }
    skin.needsUpdate=true;
    for(const pass of passes)pass.geometry.attributes.row.needsUpdate=true;
    state.near=passes[0].geometry.instanceCount;state.far=passes[1].geometry.instanceCount;
    wet.sort((a,b)=>a.d-b.d);
    for(let j=0;j<ripples.length;j++){
       const m=wet[j];
       if(!m){ripples[j].set(0,0,0,0);echo[j].set(0,0,0,0);continue}
       ripples[j].set(m.x,m.z,sin(m.yaw),cos(m.yaw));
       echo[j].set(1/m.size,m.wet*(1-smoothstep(m.d,52,62)),m.phase,min(m.speed,1.48))
    }
 })
}
function smoothstep(q,l,h){const t=min(1,max(0,(q-l)/(h-l)));return t*t*(3-2*t)}

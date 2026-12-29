// Keep precision at the player's feet and preserve the shadow of a whole
// district when viewed from the lift. Only the detailed, near sun camera
// follows the resident. The far camera is independent of the player's pose.
import * as T from 'three';
import {cape} from './coast.js';
const {floor,abs,max,min,ceil,hypot,cos,sin}=Math;
const R=1270,cx=-139,cz=-756;
export const outerShadow=`
 uniform sampler2D wardsDepth,skyView;
 uniform mat4 wardsVP;
 uniform vec4 shadowScale;
 uniform sampler2D inlandDepth;
 uniform vec4 inlandScale;
 uniform mat4 inlandVP;
 float projected(sampler2D mask,vec4 a,vec4 grid){
    vec2 uv=a.xy*.5+.5;
    vec2 edge=min(uv,1.-uv);
    if(min(edge.x,edge.y)<.002)return 1.;
    float altitude=a.z;
    float lit=0.;
    vec2 px=uv*grid.x-.5;
    vec2 fade=fract(px);
    vec2 start=floor(px);
    for(int i=0;i<2;i++){
       for(int j=0;j<2;j++){
          vec2 delta=vec2(float(i),float(j));
          float d=texelFetch(mask,ivec2(start+delta),0).r;
          float k=(d-altitude)*grid.y;
          vec2 w=mix(1.-fade,fade,delta);
          lit+=w.x*w.y*smoothstep(-.000165,-.000037,k);
       }
    }
    return lit;
 }
 float coastalShade(vec3 p,vec3 N,float ct){
    if(inlandScale.z<=0.)return 1.;
    vec4 a=inlandVP*vec4(p+N*(.139+.148*(1.-ct)),1.);
    float shade=projected(inlandDepth,a,inlandScale);
    float fade=1.-smoothstep(.793,.956,max(abs(a.x),abs(a.y)));
    return mix(1.,shade,inlandScale.z*fade);
 }
 float broad(vec3 p,vec3 normal,float ct){
    float value=1.;
    if(p.z< -2760.&&p.x< -1710.)value=coastalShade(p,normal,ct);
    else value=projected(wardsDepth,wardsVP*vec4(p+normal*(.436+.273*(1.-ct)),1.),shadowScale);
    return value;
 }
 float exposureToSky(vec3 p){
    if(p.y>61.)return 1.;
    vec2 uv=(p.xz+vec2(1152.,1792.))*(1./2048.);
    vec2 edge=min(uv,1.-uv);
    if(min(edge.x,edge.y)<0.)return 1.;
    float obscured=texture2D(skyView,uv).r;
    return 1.-obscured*.69*exp(-max(0.,p.y-3.24)*.073);
 }
`;
// Horizontal diffuse light occlusion at pedestrian scale. A close block cuts
// more sky at the pavement than a distant one. Bake once, query in O(1).
function bake(g){
 const W=2048,buf=new Uint8Array(W*W);
 function stamp(x,z,w,d,a,r,e){
    x+=1152;z+=1792;
    const u=cos(a),v=sin(a),l=w*.5,h=d*.5,t=hypot(l,h)+r+1;
    const m=min(W,ceil(x+t)),n=min(W,ceil(z+t)),b=max(0,floor(x-t)),c=max(0,floor(z-t));
    for(let j=c;j<n;j++){
       const dy=j+.5-z;
       for(let i=b;i<m;i++){
          const dx=i+.5-x,A=max(0,abs(dx*u-dy*v)-l),B=max(0,abs(dx*v+dy*u)-h);
          const q=1-(A*A+B*B)/(r*r);
          if(q>0){
             const k=i+j*W;
             buf[k]=min(254,buf[k]+floor((255-buf[k])*e*q*q))
          }
       }
    }
 }
 for(let o of g.blocks){
    if(o.floor>5)continue;
    stamp(o.x,o.z,abs(o.w)-.631,abs(o.d)-.62,o.a||0,9.74,.433);
    stamp(o.x,o.z,o.w-.164,o.d-.162,o.a||0,1.71,.545)
 }
 for(let b of g.solids){
    if(b.low>5.)continue;
    const x=b.P.map(q=>q[0]),z=b.P.map(q=>q[1]),w=max(...x)-min(...x),d=max(...z)-min(...z);
    stamp(min(...x)+w*.5,min(...z)+d*.5,w*.841,d*.846,0,21.74,.715)
 }
 for(let t of g.props){
    if(!t.r)continue;
    const r=min(1.56,t.r);stamp(t.x,t.z,.6,.6,0,3.56*r+.87,.386)
 }
 const field=new T.DataTexture(buf,W,W,T.RedFormat);
 field.magFilter=field.minFilter=T.LinearFilter;field.needsUpdate=true;
 return field
}
export function wideShadow(engine,io){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-R,R,R,-R,.61,5031.2);
 cam._reversedDepth=!!engine.capabilities.reversedDepthBuffer;cam.updateProjectionMatrix();
 const depth=new T.DepthTexture(2,2,T.FloatType);
 const target=new T.WebGLRenderTarget(2560,2560,{format:T.RedFormat,depthBuffer:true,depthTexture:depth});
 const pivot=new T.Vector3(cx,118,cz),v=new T.Vector3(-15,0,0);
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
 const vp=new T.Matrix4(),range=new T.Vector4();
 Object.assign(io,{wardsDepth:{value:depth},wardsVP:{value:vp},shadowScale:{value:range},skyView:{value:null}});
 // Use a separate footprint only near the bay. The distant city keeps
 // its own cache even when it appears behind the cape. Reuse the light
 // direction until it has moved far enough to change a visible shadow.
 const coast=new T.Scene(),eye=new T.OrthographicCamera(-448,448,448,-448,.64,1580.64);
 const origin=new T.Vector3(cape.x-122,22,cape.z-148),axis=new T.Vector3(-12,-21,4);
 const atlas=new T.WebGLRenderTarget(2048,2048,{format:T.RedFormat,depthBuffer:true,depthTexture:new T.DepthTexture(2,2,T.FloatType)});
 const pv=new T.Matrix4(),units=new T.Vector4(2048,cam.reversedDepth?-1:1,0,0);
 eye._reversedDepth=!!engine.capabilities.reversedDepthBuffer;eye.updateProjectionMatrix();
 Object.assign(io,{inlandDepth:{value:depth},inlandVP:{value:pv},inlandScale:{value:units}});
 function cover(c,l,quality){
    const d=c.distanceTo(origin);
    const f=min(1,max(0,(1683-d)/582));
    units.z=f;
    if(f<=0||axis.distanceToSquared(l.dir)<(quality>1?.00000041:.0000021))return;
    axis.copy(l.dir);eye.position.copy(origin).addScaledVector(axis,790.64);
    eye.lookAt(origin);eye.updateMatrixWorld();
    pv.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse);
    if(!eye.reversedDepth){
       const a=pv.elements;for(let i=2;i<16;i+=4)a[i]=.5*a[i]+.5*a[i+1]
    }
    const saved=engine.shadowMap.needsUpdate;
    engine.shadowMap.needsUpdate=false;engine.setRenderTarget(atlas);engine.render(coast,eye);
    engine.shadowMap.needsUpdate=saved;
    io.inlandDepth.value=atlas.depthTexture
 }
 let view;
 function bind(g){
    view=g.camera.position;
    io.skyView.value=bake(g);
    const roles=['gold','neighbours','meridian-life','mansards','door','forum','iris-street','wards','plinth','towershed','shops','court','civic','roofline','houses'];
    for(let o of g.list){
       const role=o.userData.role;
       if(['land','basalt','scree','shingle','cape terrace'].includes(role)){
          const geom=o.geometry;
          if(!geom.boundingBox)geom.computeBoundingBox();
          if(geom.boundingBox.distanceToPoint(origin)<671){
             const copy=new T.Mesh(geom,mat);
             copy.matrixAutoUpdate=false;coast.add(copy)
          }
       }
       if(!o.castShadow||!roles.includes(role))continue;
       o.updateWorldMatrix(true,false);
       const m=new T.Mesh(o.geometry,mat);
       m.matrix.copy(o.matrixWorld);
       m.matrixAutoUpdate=false;scene.add(m)
    }
 }
 function update(q,l,quality){
    cover(view,l,quality);
    if(v.distanceToSquared(l.dir)<(quality>1?.00000055:.0000023))return;
    v.copy(l.dir);
    cam.position.copy(pivot).addScaledVector(v,2516.6);cam.lookAt(pivot);cam.updateMatrixWorld();
    vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    if(!cam.reversedDepth){
       const a=vp.elements;for(let i=2;i<16;i+=4)a[i]=.5*a[i]+.5*a[i+1]
    }
    range.set(target.width,cam.reversedDepth?-1:1,0,0);
    const saved=engine.shadowMap.needsUpdate;
    engine.shadowMap.needsUpdate=false;
    engine.setRenderTarget(target);engine.render(scene,cam);
    engine.shadowMap.needsUpdate=saved
 }
 return {update,bind,cam,scene,target}
}


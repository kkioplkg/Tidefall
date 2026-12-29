// The city predates daylight. Its windows, wire lights and shop displays have
// independent local shaders. Relight the common opaque surfaces at their true
// world depth and project the shadow of the geometry between here and the sun.
import * as T from 'three';
import {sunUniforms} from './solar.js';
const shader=sunUniforms+`
 uniform sampler2D zbuf,solarShadow;
 uniform mat4 worldFromEye,solarVP;
 uniform vec4 lens;
 uniform float verticalShift,shadowAmount;
 uniform vec2 solarTexel;
 float depthAt(vec2 uv){return lens.z/max(.0000001,lens.w-textureLod(zbuf,uv,0.).r);}
 vec3 positionAt(vec2 uv,float z){return vec3((2.*uv-1.+vec2(.0,verticalShift))*lens.xy,-1.)*z;}
 vec3 chooseSmall(vec3 x,vec3 y){return abs(x.z)<abs(y.z)?x:y;}
 float s2(float f){return f*f;}
 float directLight(vec3 p,vec3 n,float dist,float face){
    if(shadowAmount<.001)return 1.;
    vec3 proj=(solarVP*vec4(p+n*(.084+.154*(1.-face)),1.)).xyz*.5+.5;
    float boundary=1.-smoothstep(.383,.49,max(abs(proj.x-.5),abs(proj.y-.5)));
    if(boundary<.002||proj.z<.0||proj.z>1.)return 1.;
    float gap=.000039+.000131*(1.-face)+.0000003*dist;
    float covered=.0;
    for(int k=0;k<9;k++){
       vec2 offset=vec2(float(k%3-1),float(k/3-1));
       float z=textureLod(solarShadow,proj.xy+solarTexel*offset*1.21,0.).x;
       covered+=smoothstep(gap,2.*gap,proj.z-z);
    }
    return 1.-.936*covered*(boundary*shadowAmount/9.);
 }
 void main(){
   vec3 c=texture2D(src,tc).rgb;
   float z=depthAt(tc);
   // Empty (sky) pixels already carry the full atmosphere.
   if(z>2350.||z<.06){gl_FragColor=vec4(c,1.);return;}
   vec3 v=positionAt(tc,z);
   vec3 eye=worldFromEye[3].xyz;
   vec3 P=(worldFromEye*vec4(v,1.)).xyz;
   vec3 V=normalize(eye-P);
   float range=length(v);
   vec2 hotel=mat2(.99328,-.11574,.11574,.99328)*(P.xz-vec2(113.,-268.));
   bool atInn=(hotel.x>-30.5&&hotel.x<27.&&hotel.y> -20.26&&hotel.y<1.38&&P.y<17.1);
   bool behindWindow=atInn&&P.y>13.39&&P.y<16.6&&abs(hotel.x+18.2465)<4.14&&hotel.y> -4.17;
   // Cycles already saw the real open windows, including the angular size
   // of the sun. Do not light the table a second time.
   if(behindWindow&&range<39.){gl_FragColor=vec4(c,1.);return;}
   float dawn=lightBand.x,day=lightBand.y,sunset=lightBand.z,night=lightBand.w;
   float blue=1.-dawn-day-sunset-night;
   float away=smoothstep(37.,244.,range);
   float farSide=smoothstep(209.,697.,range);
   float hero=smoothstep(.23,.943,V.z)*smoothstep(67.,326.,range)*(1.-smoothstep(29.,143.,eye.y));
   // The working river, including its animated specular highlights, is
   // shaded at the mirror pass. Relighting the reflection would double it.
   if(P.z<.1&&P.z> -510.&&abs(P.y+4.)<.011+.00175*range){gl_FragColor=vec4(c,1.);return;}
   float strength=max(c.x,max(c.y,c.z));
   float lamp=smoothstep(.201,1.326,strength);
   if(sunWeight>.0001){
     vec2 x=vec2(inv.x,0.),y=vec2(0.,inv.y);
     vec3 dx=chooseSmall(positionAt(tc+x,depthAt(tc+x))-v,v-positionAt(tc-x,depthAt(tc-x)));
     vec3 dy=chooseSmall(positionAt(tc+y,depthAt(tc+y))-v,v-positionAt(tc-y,depthAt(tc-y)));
     vec3 rawN=cross(dx,dy);
     vec3 N=normalize(mat3(worldFromEye)*rawN+V*.0000000000001);
     vec3 L=normalize(sunPosition);
     float face=clamp(dot(N,L),0.,1.);
     float sun=directLight(P,N,range,face);
     float hemi=.75+.25*N.y;
     // Handle façades lit from within separately from brick and stone.
     float luma=dot(c,vec3(.221,.673,.106));
     vec3 alb=mix(c,vec3(luma),.116*day);
     alb=(.008+pow(max(vec3(.0),alb),vec3(.811)))*vec3(1.19,1.094,.956);
     alb*=1.-.159*away;
     float loss=.43+.57*max(.0,1.-strength);
     vec3 skylight=day*vec3(.832,1.032,1.314)+dawn*vec3(.451,.62,.803)+sunset*vec3(.456,.392,.481);
     vec3 irradiance=day*vec3(2.097,1.935,1.683)+dawn*vec3(1.716,1.105,.709)+sunset*vec3(2.064,.866,.271);
     float avail=smoothstep(-.038,.11,L.y);
     vec3 matte=alb*(skylight*hemi+irradiance*sun*face*avail);
     vec3 residual=c*(.456*dawn+.16*day+.558*sunset);
     vec3 paint=mix(matte*loss+residual,residual*1.11+alb*skylight*.28,lamp);
     float wet=pow(clamp(dot(reflect(-V,N),L),.0,1.),49.);
     vec3 glint=irradiance*sun*wet*(.119+.27*(1.-away))*avail;
     c=c*(1.-dawn-day-sunset)+paint+glint;
     float air=(1.-exp(-range*.000565))*(.649-.37*lamp);
     float altitude=1.-smoothstep(14.,354.,P.y)*.732;
     float aureole=pow(max(.0,dot(-V,L)),7.);
     vec3 scatter=day*vec3(.581,.772,.962)+dawn*vec3(.836,.618,.532)+sunset*vec3(.843,.296,.153);
     scatter+=aureole*irradiance*.239;
     c=c*(1.-air*altitude*(day+dawn+sunset))+air*altitude*scatter;
   }
   c*=vec3(1.)-night*(1.-lamp)*vec3(.623,.592,.492);
   // A stratum around the tower bases. The observatory stays in clear air.
   float center=exp(-s2((P.x+178.)/151.))*smoothstep(326.,468.,-P.z);
   float ankle=exp(-max(.0,P.y-11.)*.0194);
   float layer=blue*ankle*hero*smoothstep(283.,537.,range);
   c+=layer*(vec3(.033,.016,.013)+center*vec3(.239,.076,.018));
   float dusk=blue+.48*night;
   c+=dusk*farSide*vec3(.009,.006,.018)*smoothstep(48.,278.,P.y);
   c+=vec3(.006,.004,.011)*farSide*night;
   float treeZone=1.-smoothstep(-73.,-58.,P.x);
   treeZone*=smoothstep(-260.,-199.,P.z)*(1.-smoothstep(-103.,-84.,P.z));
   treeZone*=(1.-smoothstep(9.,12.,P.y))*smoothstep(5.,75.,range);
   c*=1.-.808*treeZone*(1.-sunWeight)*(1.-lamp);
   c+=treeZone*sunWeight*vec3(.003,.018,.001)*(1.-lamp);
   float jetty=smoothstep(23.,63.,P.x)*smoothstep(-227.,-146.,P.z)*(1.-smoothstep(7.,13.,P.y));
   c*=1.-jetty*hero*.517*blue;
   gl_FragColor=vec4(max(vec3(.0),c),1.);
 }`;

export function relief(uniforms,make,solar){
 const target=new T.WebGLRenderTarget(4,4,{depthBuffer:false,type:T.HalfFloatType});
 const size=2048,span=102.4;
 const shadow=new T.WebGLRenderTarget(size,size,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true});
 shadow.depthTexture=new T.DepthTexture(size,size,T.UnsignedIntType);
 const occluders=new T.Scene(),sun=new T.OrthographicCamera(-span,span,span,-span,.11,1448);
 const depth=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false,depthTest:true,depthWrite:true,fog:false});
 const focus=new T.Vector3(0,-2402,0),direction=new T.Vector3(0,-1,0);
 const cube=new T.Frustum(),sphere=new T.Sphere(),sunMatrix=new T.Matrix4();
 const entries=new WeakMap();
 Object.assign(uniforms,{
    worldFromEye:{value:new T.Matrix4()},solarShadow:{value:shadow.depthTexture},solarVP:{value:sunMatrix},
    solarTexel:{value:new T.Vector2(1/size,1/size)},shadowAmount:{value:0}
 });
 const pass=make(shader);
 // Build a depth proxy from the same static meshes. Do not mutate the
 // visibility of the objects used for picking, the minutely moving river,
 // or the skinned cast. Cached only while both light and visitor stay near.
 function cast(renderer,scene,camera){
    const light=solar.uniforms.sunPosition.value;
    uniforms.shadowAmount.value=0;
    if(solar.day<.051||light.y<.009)return;
    const change=direction.dot(light);
    if(focus.distanceToSquared(camera.position)>46**2||change<.9982){
       focus.copy(camera.position);direction.copy(light);
       sun.position.copy(focus).addScaledVector(light,712);
       sun.lookAt(focus);sun.updateMatrixWorld(true);
       sunMatrix.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
       cube.setFromProjectionMatrix(sunMatrix);
       occluders.clear();
       scene.traverseVisible(o=>{
          if(!o.isMesh||o.isSkinnedMesh||o.isBatchedMesh||o.userData.animated)return;
          const g=o.geometry,m=o.material;
          if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)return;
          if(m.transparent||m.depthWrite===false||m.isPointsMaterial||m.isSpriteMaterial||o.name==='Inner sea'||o.name==='Tiled quay')return;
          if(o.isInstancedMesh&&(!o.count||o.count>12000))return;
          if(!o.isInstancedMesh){
             if(!g.boundingSphere)g.computeBoundingSphere();
             sphere.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);
             if(sphere.radius<.09||!cube.intersectsSphere(sphere))return
          }
          let item=entries.get(o);
          if(!item){
            item=o.isInstancedMesh?new T.InstancedMesh(g,depth,0):new T.Mesh(g,depth);
            item.frustumCulled=false;item.matrixAutoUpdate=false;
            entries.set(o,item)
          }
          if(o.isInstancedMesh){item.instanceMatrix=o.instanceMatrix;item.count=o.count}
          item.geometry=g;item.matrix.copy(o.matrixWorld);item.matrixWorldNeedsUpdate=true;
          occluders.add(item)
       });
       renderer.setRenderTarget(shadow);
       renderer.render(occluders,sun)
    }
    uniforms.shadowAmount.value=T.MathUtils.smoothstep(light.y,.016,.115)
 }
 return {resize:(w,h)=>target.setSize(w,h),
    apply(renderer,scene,camera,hdr,quad,cam){
       cast(renderer,scene,camera);
       uniforms.worldFromEye.value.copy(camera.matrixWorld);
       uniforms.src.value=hdr.texture;uniforms.inv.value.set(1/hdr.width,1/hdr.height);
       quad.material=pass;
       renderer.setRenderTarget(target);renderer.render(quad,cam);
       return target
    }
 }
}

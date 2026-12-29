import * as T from 'three';
import {caldera} from './caldera.js';
import {random,noise} from './sky.js';

// A continuous city floor underneath the non-playable outer wards.
// The high camera otherwise sees the bottoms of the distant tower lofts.
export function basin(scene,map){
 const rnd=random(6712),land=new T.Group();land.name='Basin · secondary skyline';scene.add(land);
 const m=new T.ShaderMaterial({
   uniforms:{randMap:{value:map}},
   vertexShader:`varying vec3 p;
   void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:noise+`
   varying vec3 p;
   void main(){
    vec2 uv=vec2(p.x+.081*p.z,p.z-.081*p.x);
    vec2 parcel=abs(fract(uv/31.)-.5)*31.;
    float f=max(fwidth(uv.x),fwidth(uv.y));
    float sz=max(.23,.68*f);
    float road=smoothstep(12.8-sz,12.8+sz,max(parcel.x,parcel.y));
    float line=exp(-abs(max(parcel.x,parcel.y)-13.)/sz)*min(.7,.17/sz);
    float spark=mix(noise(vec2(floor(uv.x/4.6),uv.y*.018)),noise(vec2(floor(uv.y/3.),uv.x*.013)),step(parcel.y,parcel.x));
    float dist=length(cameraPosition-p);
    float size=1.-smoothstep(850.,1590.,dist);
    vec3 color=mix(vec3(.017,.014,.021),vec3(.009,.008,.015),road)*(.46+.8*noise(p.xz*.11));
    color+=vec3(.59,.287,.137)*line*smoothstep(.48,.78,spark)*size;
    float night=smoothstep(42.,238.,cameraPosition.y)*(1.-smoothstep(-456.,-117.,p.z));
    vec3 haze=mix(vec3(.062,.036,.067),vec3(.026,.032,.068),night);
    gl_FragColor=vec4(mix(haze,color,exp(-dist*.00142)*size),1.);
   }`
 });
 // Only the river itself needs the submerged floor. Carry the textured
 // ground above mirror level past the outer edges of the eastern docks.
 // A square floor stretching behind the hills reads as a second, straight
 // horizon at the ceiling of the allowed flight volume. Terminate under
 // the first folds instead, and close the 2.25 m change of level.
 const base=new T.BufferGeometry(),floorPoints=[];
 const corners=[[-350,-500],[-350,470],[365,470],[365,-500]];
 const quad=(a,b,c,d)=>floorPoints.push(...a,...b,...c,...a,...c,...d);
 const foot=([x,z])=>[x,-5.12,z],rim=([x,z])=>[x,-2.87,z];
 quad(...corners.map(foot));
 for(let i=0;i<4;i++){
   const A=corners[i],B=corners[(i+1)%4];
   quad(foot(A),rim(A),rim(B),foot(B));
   let in0,out0;
   for(let j=0;j<=53;j++){
     const x=A[0]+(B[0]-A[0])*j/53,z=A[1]+(B[1]-A[1])*j/53;
     const r=1072/Math.hypot(x,z),a=rim([x,z]),b=rim([x*r,z*r]);
     if(j>0)quad(in0,out0,b,a);
     in0=a;out0=b;
   }
 }
 base.setAttribute('position',new T.Float32BufferAttribute(floorPoints,3));
 const g=new T.Mesh(base,m);g.name='Hinterland';land.add(g);
 caldera(land,map);
 // Preserve the previous terrain generator's draw count so the positions
 // and colours of the old port's buildings remain unchanged.
 for(let i=0;i<=320;i++)rnd();
 // Lit blocks and roof machinery in the two places where low-altitude
 // flying reveals the land between foreground buildings and the far ridge.
 const batch=[],roofPlots=[];
 function b(x,y,z,w,h,d,c){batch.push([x,y+h*.5,z,w,h,d,c])}
 const cc=new T.Color(),sodium=new T.Color(1.36,.572,.218),cold=new T.Color(.232,.468,.887);
 const colors=[0x181521,0x262130,0x25202b,0x30252d,0x1c1c28];
 for(let side of [-1,1]){
  for(let i=0;i<11;i++)for(let j=0;j<18;j++){
    let x=(185+i*32+rnd()*5)*side,z=8-j*27;
    if(side>0&&j<14&&i<5)continue;
    if(side<0&&i===0&&z>-350)continue;
    if(z<-385&&x<0&&x>-310)continue;
    let w=12+13*rnd(),d=9+13*rnd(),h=2+rnd()**1.6*(8+i*2.2);
    if(z<-270&&x>0)h*=.51;
    const start=batch.length;
    b(x,-5,z,w,h+5,d,colors[Math.floor(rnd()*5)]);
    b(x+2,h,z,w*.45,.63+rnd()*2,d*.64,0x14121e);
    b(x,h-.34,z,w+.25,.47,d+.25,0x1a1623);
    for(let k=0;k<4;k++){
     if(rnd()>.49)b(x+(k-1.5)*w*.213,h-1.92,z+d*.5,w*.1,.51,.15,rnd()>.54?sodium:cold);
    }
    if(rnd()>.63)b(x+w/2,h-2.75,z,.2,.24,d*.83,rnd()>.5?cold:sodium);
    if(j%4===0)b(x,-.9,z+12,32,.07,.19,0x855148)
    // The older residential lots are now modelled in estuary-life.
    // Save their roof *order* for the aerial detailing pass but omit
    // hidden solids from both the GPU batch and flight height map.
    const rebuilt=side<0&&i>=1&&i<=4&&j>=2&&j<=14||
                  side>0&&i===5&&j>=2&&j<=13;
    if(!(x>0&&j>=14))roofPlots.push([...batch[start+2].slice(0,6).map(Math.fround),!rebuilt]);
    if(x>0&&j>=14||rebuilt)batch.length=start;
  }
 }
 // Low raised apron linking the old quays to the foot of the towers.
 b(-44,-7,-513,960,5.5,216,0x221d29);
 for(let j=0;j<5;j++){
  for(let i=0;i<45;i++){
   const x=-457+20*i,z=-419-j*26;
   if(x>-237&&x< -32&&z>-462)continue;
   const raw=3.2+rnd()*9.6+4.7*j,h=(j===2&&x>=-157&&x<=-117)?3.1:raw;
   const start=batch.length;
   b(x,-1.51,z,16.3,h,19,colors[Math.floor(rnd()*5)]);
   b(x,h-1.61,z,15.2,.4,17,0x242029);
   for(let k=0;k<4;k++)if(rnd()>.34)b(x-5+3.5*k,h-4.4,z+9.52,1.18,.71,.07,rnd()>.48?sodium:cold)
   // Preserve the historical random sequence in the west. The eastern
   // parcels are now laid out explicitly around the commuter viaduct.
   if(x> -32)batch.length=start;
   else {
     // Free the whole plate under the towers. Preserve all random draws
     // and plot addresses for the distant roofs which remain in service.
     // The western drum occupies the backs of two of these lots at
     // z=-497. Keep the seed but move their working frontage onto the quay.
     const foundation=(x>=-237||x>=-277&&j>=3)&&x<=-37;
     roofPlots.push([...batch[start+1].slice(0,6).map(Math.fround),!foundation]);
     if(foundation)batch.length=start;
   }
  }
 }
 // Two low unlit service bridges close the small channels into the
 // southern hinterland. Stay clear of both elevated passenger piers.
 for(const x of [-204,193]){
   b(x,-1.34,-14.8,8.85,1.56,32.88,0x22212c);
   for(const s of [-1,1]){
     b(x+s*4.19,.212,-14.8,.267,.786,32.82,0x403746);
     b(x+s*4.19,.872,-14.8,.257,.087,32.82,0x63504a);
     for(let j=0;j<4;j++){
       b(x+s*4.22,.326,-27.94+j*8.88,.179,2.087,.179,0x373440);
       b(x+s*4.22,2.381,-27.94+j*8.88,.308,.227,.326,j%2?sodium:cold);
     }
   }
 }
 // Draw architectural detail on the distant solids in their existing
 // instanced batch. Short roof boxes and luminous strips are left intact.
 const buildingMat=new T.MeshBasicMaterial();
 buildingMat.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 yardLocal,yardNormal,yardSize; varying vec2 yardId;\n'+
     shader.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       yardNormal=normal;
       yardSize=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
       yardLocal=(position+vec3(.5))*yardSize;
       yardId=instanceMatrix[3].xz;
     `);
   shader.fragmentShader=`
     varying vec3 yardLocal,yardNormal,yardSize;
     varying vec2 yardId;
     float yardHash(vec2 p){
       vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
       a+=dot(a,a.yzx+33.33);
       return fract((a.x+a.y)*a.z);
     }
   `+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     if(yardSize.y>4.7&&min(yardSize.x,yardSize.z)>7.&&yardSize.x<90.){
       float u=abs(yardNormal.x)>.5?yardLocal.z:yardLocal.x;
       float w=abs(yardNormal.x)>.5?yardSize.z:yardSize.x;
       float s=yardHash(yardId);
       vec2 span=vec2(w,yardSize.y);
       vec2 grid=vec2(u,yardSize.y-yardLocal.y)*max(vec2(1.),floor(span/vec2(2.13+s,3.41)))/span;
       float f=min(.54,max(.014,length(fwidth(grid))));
       vec2 q=abs(fract(grid)-.5);
       float edge=max(q.x*1.06,q.y*1.48);
       float windowMask=1.-smoothstep(.256-f*.44,.279+f*.54,edge);
       float lit=yardHash(yardId+floor(grid));
       vec3 normalTone=vec3(.74,.78,.89)*(.63+.37*abs(yardNormal.z));
       vec3 k=diffuseColor.rgb*normalTone;
       float zone=smoothstep(.12,.76,yardLocal.y/yardSize.y);
       k*=mix(.52,1.,zone);
       vec3 glass=vec3(.004,.007,.016);
       if(lit>.83){
         glass+=mix(vec3(.457,.184,.064),vec3(.073,.252,.45),step(.57,s))*(lit-.82)*2.8;
       }
       k=mix(k,glass,windowMask);
       if(yardNormal.y>.65)k=diffuseColor.rgb*.78;
       diffuseColor.rgb=k;
     }
   `);
 };
 const units=new T.InstancedMesh(new T.BoxGeometry(),buildingMat,batch.length);
 let mat=new T.Matrix4();
 batch.forEach(([x,y,z,w,h,d,c],i)=>{
  mat.makeScale(w,h,d).setPosition(x,y,z);units.setMatrixAt(i,mat);units.setColorAt(i,c.isColor?c:cc.set(c))
 });
 units.userData.roofPlots=roofPlots;
 units.name='Railyards';land.add(units);
}

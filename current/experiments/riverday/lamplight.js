import * as T from 'three';
import {linear} from './mesh.js';
import {lookout} from './coast.js';
import {atmosphere} from './light.js';
const {max,min,hypot,floor,ceil}=Math;
// Store streetlights in an xz hash along the pedestrian corridor. The
// fragment program looks up at most twelve lamps, independent of city size.
// The outer headland is 3.5 km from the city. Pack its small rectangular
// lighting grid into the next 12 columns, without allocating for the plain.
// Five 12 x 64 strips of farmland, then five 12 x 48 strips of the new
// northern lane, fit below it in the same texture. Six rows remain spare.
const oldW=448,coastW=12,coastH=26,W=oldW+coastW,H=592,TILE=4,K=12;
const urban={x:-896,z:-1896,w:oldW,h:H,i:0};
const shore={x:lookout.x-24,z:lookout.z-24,w:coastW,h:coastH,i:oldW};
const farm={x:-1136,z:-296,w:60,h:64,i:oldW,row:coastH};
const seam={x:-332,z:-2088,w:60,h:48,i:oldW,row:coastH+5*farm.h};
export const streetIllumination=`
uniform sampler2D places;
uniform sampler2D bulbs;
// Hours travel with each shop light in the existing texture's spare channel.
// Both the lampshade and reflected pool follow the same clock after a jump.
float openShop(float packedHours){
 if(packedHours<2.)return 1.;
 float slot=floor(packedHours+.5);
 float start=floor(slot/300.)*5.;
 float end=mod(slot,300.)*5.;
 float elapsed=mod(timeLocal-start,1440.);
 float span=mod(end-start,1440.);
 return .017+.983*smoothstep(0.,4.,elapsed)*(1.-smoothstep(span-4.,span,elapsed));
}
vec3 neighbourhood(vec3 x,vec3 n,vec3 v,float d,vec3 base,float shine){
 if(d>843.||x.y<-.2||x.y>52.)return vec3(0.);
 bool cape=x.z<-3000.;
 if(!cape&&x.y>43.)return vec3(0.);
 bool orchard=!cape&&x.x<${urban.x}.;
 bool north=!cape&&!orchard&&x.z<${urban.z}.;
 vec2 origin=north?vec2(${seam.x}.,${seam.z}.):cape?vec2(${shore.x}.,${shore.z}.):orchard?vec2(${farm.x}.,${farm.z}.):vec2(${urban.x}.,${urban.z}.);
 ivec2 grid=ivec2(floor((x.xz-origin)/${TILE}.));
 if(grid.x<0||grid.x>=(north?${seam.w}:cape?${coastW}:orchard?${farm.w}:${oldW})||
    grid.y<0||grid.y>=(north?${seam.h}:cape?${coastH}:orchard?${farm.h}:${H}))return vec3(0.);
 if(orchard||north){
    grid.y+=(north?${seam.row}:${farm.row})+grid.x/${coastW}*(north?${seam.h}:${farm.h});
    grid.x=grid.x%${coastW};
 }
 if(cape||orchard||north)grid.x+=${oldW};
 int ix=grid.x*3;
 int idx=-1;
 vec3 sum=vec3(0.);
 vec4 record=vec4(0.);
 for(int part=0;part<12;part++){
   if(part%4==0)record=texelFetch(places,ivec2(ix+part/4,grid.y),0);
   idx=int(record[part%4])-1;
   if(idx<0)break;
   vec4 r=texelFetch(bulbs,ivec2(idx%512*2,idx/512),0);
   vec3 off=r.xyz-x;
   float len2=dot(off,off);
   float u=sat(1.-len2*abs(r.w));
   if(u<.001)continue;
   vec3 l=off*inversesqrt(.0001+len2);
   vec4 watts=texelFetch(bulbs,ivec2(idx%512*2+1,idx/512),0);
   float light=max(0.,dot(l,n));
   float spec=pow(sat(dot(reflect(-l,n),v)),mix(23.,70.,shine));
   vec3 c=watts.rgb*sq(u)/(.836+len2);
   float intensity=r.w<0.?(.26+.73*lamps):(.009+.991*lamps);
   // A negative schedule is a reflector with a wide downward cone.
    // Keep the arc of light on the floor, off the roof and flats above it.
    if(watts.w<0.)intensity*=.043+.957*smoothstep(-.245,.361,l.y);
    if(abs(watts.w)>1.){
       intensity*=openShop(abs(watts.w));
       // Wide shop windows reflect at grazing angles even on a bright
       // wet afternoon. Keep their rough reflection local to the pavers.
       if(n.y>.91&&wet>.01&&shine>.02){
          float grazing=1.-sat(dot(v,n));
          float streak=pow(sat(dot(reflect(-l,n),v)),32.);
          sum+=c*intensity*wet*grazing*(.033+streak*(2.24+6.82*halfDay));
       }
    }
    sum+=intensity*c*(base*(light+.18)+shine*spec*(.68+wet*1.91));
 }
 return sum*(1.-s01(500.,843.,d));
}
`;
function beacons(p,lights){
 const g=new T.BufferGeometry(),pos=[],clr=[],pow=[],lum=[];
 for(let [x,y,z,color,d,b,mode=0,rad=.048]of lights){
    if(rad<=0)continue;
    pos.push(x,y,z);clr.push(...linear(color));
    pow.push(rad*1.372);lum.push(mode)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('tint',new T.Float32BufferAttribute(clr,3));
 g.setAttribute('tremble',new T.Float32BufferAttribute(pow,1));
 g.setAttribute('life',new T.Float32BufferAttribute(lum,1));
 const m=new T.ShaderMaterial({
    uniforms:{...p.io,screenHeight:{value:800}},
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:true,
    vertexShader:atmosphere+`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec3 tint;
    attribute float tremble,life;
    varying vec3 c;
    uniform float screenHeight;
    void main(){
       vec4 p=modelViewMatrix*vec4(position,1.);
       float d=length(p.xyz);
       p.xyz-=normalize(p.xyz)*min(.33,d*.039);
       gl_Position=projectionMatrix*p;
       float power=life>.5?(.15+.83*lamps):lamps;
       c=tint*power*exp(-d*(.00013+rain*.00147))*min(1.77,pow(max(.003,tremble)*17.,.68));
       // Beyond the last few blocks many light sources occupy a single
       // pixel. Fade their halo area and flux together so that a shore
       // doesn't turn into a solid bar as the viewer moves offshore.
       float farLight=max(d-292.,0.)*.000892;
       float falloff=inversesqrt(1.+farLight*farLight);
       c*=falloff*(.551+.449*falloff);
       float disc=(.0087+.012*lamps)*(.582+.418*falloff);
       gl_PointSize=min(243.,screenHeight*(disc+3.12*tremble/max(.682,d*.177)));
       #include <logdepthbuf_vertex>
    }`,
    fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec3 c;
    void main(){
       #include <logdepthbuf_fragment>
       vec2 P=gl_PointCoord-.5;float r=length(P);
       float k=exp(-r*11.)*.123+exp(-r*38.)*.549+.973*exp(-dot(P,P)*2816.);
       gl_FragColor=vec4(c*k,1.);
    }`
 });
 const o=new T.Points(g,m);o.layers.enable(2);o.renderOrder=7;p.scene.add(o);
 const v=new T.Vector2();
 p.ticks.push(()=>{m.uniforms.screenHeight.value=p.engine.getSize(v).y})
}
export function lampsOn(p){
 const lights=p.streetLights;
 const count=lights.length;
 const body=new Float32Array(1024*4*max(1,ceil(count/512)));
 const bins=new Uint16Array(W*H*K);
 const ranks=new Float32Array(W*H*K);
 for(let i=0;i<count;i++){
    const [x,y,z,color,radius,power,mode=0]=lights[i];
    const rad=radius*1.568;
    const light=linear(color,(power||4.68)*(radius/4.35)**2);
    body.set([x,y,z,(mode?-1:1)/(rad*rad),...light,lights[i][8]??1],i*8);
    // A pool centred on the last city row can still light the first
    // country row, and vice versa. Bin its two halves independently.
    const zone=z<-3000?shore:x<urban.x?farm:urban;
    add(zone);
    if(zone===urban&&z-rad<urban.z)add(seam);
    function add(zone){
       const {x:lowerX,z:lowerZ,w,h,i:start}=zone;
       const left=max(0,floor((x-lowerX-rad)/TILE)),right=min(w-1,floor((x-lowerX+rad)/TILE));
       const top=max(0,floor((z-lowerZ-rad)/TILE)),bottom=min(h-1,floor((z-lowerZ+rad)/TILE));
       for(let u=left;u<=right;u++)for(let v=top;v<=bottom;v++){
          const base=zone.row?((zone.row+v+floor(u/coastW)*h)*W+u%coastW+start)*K:(v*W+u+start)*K;
          const a=hypot((u+.5)*TILE+lowerX-x,(v+.5)*TILE+lowerZ-z);
          let weight=light[0]/(1+a*a)*max(.013,1.-a/rad);
          let value=i+1;
          for(let j=base;j<base+K&&value;j++){
             if(weight>ranks[j]){
                let v=bins[j],r=ranks[j];
                bins[j]=value;ranks[j]=weight;
                value=v;weight=r
             }
          }
       }
    }
 }
 const uv=new T.DataTexture(new Float32Array(bins),W*3,H,T.RGBAFormat,T.FloatType);
 // Half floats preserve the integral indices up to 2048. Use full floats
 // here so future promenades can share the same table without precision loss.
 uv.needsUpdate=true;
 const records=new T.DataTexture(body,1024,body.length/4096,T.RGBAFormat,T.FloatType);records.needsUpdate=true;
 for(let m of [p.wall,p.glass]){
    m.uniforms.bulbs={value:records};
    m.uniforms.places={value:uv}
 }
 beacons(p,lights)
}

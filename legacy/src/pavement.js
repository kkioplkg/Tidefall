import * as T from 'three';
import {random} from './sky.js';

// Bake a repeating height / roughness / crack atlas. The first two channels
// are fine slopes in tangent space, the blue channel stores macro roughness,
// and alpha stores a hand-laid network of broken edges. This texture is linear.
export function aggregate(){
 const N=768,rand=random(332981);
 const ridges=new Float32Array(N*N),height=new Float32Array(N*N);
 function field(cells,amp,coarse){
  const grid=Float32Array.from({length:cells*cells},()=>rand()-.5);
  let v=0;
  for(let y=0;y<N;y++){
   const q=y*cells/N,j=q|0,a=j*cells,b=((j+1)%cells)*cells;
   let f=q-j;f=f*f*(3-2*f);
   for(let x=0;x<N;x++,v++){
    const p=x*cells/N,i=p|0,r=(i+1)%cells;
    let u=p-i;u=u*u*(3-2*u);
    const value=(grid[i+a]*(1-u)+grid[r+a]*u)*(1-f)+(grid[i+b]*(1-u)+grid[r+b]*u)*f;
    height[v]+=value*amp;
    if(coarse)ridges[v]+=value*coarse;
   }
  }
 }
 field(3,2.3,.53);field(6,1.5,.39);field(12,1,.24);field(24,.82,.16);field(48,.61,.114);
 field(96,.55,.077);field(192,.51,.048);field(384,.3,.022);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=N;
 const c=canvas.getContext('2d');
 function fissure(x,y,a,n,w,b){
  c.lineWidth=w;c.strokeStyle='rgba(255,255,255,'+(.4+rand()*.49)+')';
  c.beginPath();c.moveTo(x,y);
  const branches=[];
  for(let i=0;i<n;i++){
   let t=a+rand()*1.96-.98,step=rand()*6+1;
   x+=Math.cos(t)*step;y+=Math.sin(t)*step;
   c.lineTo(x,y);
   a+=(rand()-.5)*.65;
   if(rand()<.107&&b>0)branches.push([x,y,t+(rand()<.5?-1:1)*1.13,Math.round(4+rand()*18),w*.7,b-1]);
  }
  c.stroke();
  for(const branch of branches)fissure(...branch)
 }
 for(let i=0;i<7;i++)fissure(N*(.2+rand()*.6),N*(.15+rand()*.7),rand()*6.28,30+Math.floor(rand()*49),.66+rand()*1.1,2);
 const damage=c.getImageData(0,0,N,N).data;
 const data=new Uint8ClampedArray(N*N*4);
 for(let i=0;i<height.length;i++)height[i]+=Math.pow(rand(),6)*.21-.48*damage[i*4+3]/255;
 for(let y=0,k=0;y<N;y++)for(let x=0;x<N;x++,k+=4){
  const i=y*N+x;
  data[k]=128+233*(height[y*N+(x+1)%N]-height[y*N+(x+N-1)%N]);
  data[k+1]=128+233*(height[(i+N)%(N*N)]-height[(i+N*N-N)%(N*N)]);
  data[k+2]=128+216*ridges[i];
  data[k+3]=damage[k+3]*Math.min(1,x*.025,y*.025,(N-x)*.025,(N-y)*.025);
 }
 const texture=new T.DataTexture(new Uint8Array(data.buffer),N,N);
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.generateMipmaps=true;
 texture.anisotropy=4;texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter;texture.needsUpdate=true;
 return texture;
}

// The rectangles double as a cheap far shadow mask even when props fall
// outside the camera frustum and therefore can't contribute to screen-space AO.
export function groundShadow(blocks){
 const cv=document.createElement('canvas');cv.width=3072;cv.height=1536;
 const c=cv.getContext('2d');
 c.fillStyle='#ffffff';c.fillRect(0,0,cv.width,cv.height);
 function footprint(x0,x1,z0,z1,softness,opacity,dx,dz){
  let w=(x1-x0)*8,h=(z1-z0)*8;
  c.shadowColor='rgba(0,0,0,'+opacity+')';c.shadowBlur=softness;c.shadowOffsetX=dx*8;c.shadowOffsetY=dz*8;
  c.fillStyle='rgba(0,0,0,.78)';c.fillRect((192+x0)*8,(36+z0)*8,w,h);
 }
 for(let [a,b,c,d] of blocks){
  a+=.33;b-=.33;c+=.33;d-=.33;
  const small=(b-a)*(d-c)<2.7;
  if(small){
   footprint(a,b,c,d,4,.79,-.16,.08);
   footprint(a,b,c,d,9,.68,-.35,.2);
  }else{
   footprint(a,b,c,d,9,.9,-.23,.19);
   footprint(a,b,c,d,21,.75,.13,.16);
  }
 }
 const map=new T.CanvasTexture(cv);map.anisotropy=2;return map;
}
export const pavingHeader=`
 uniform float roadGain;
 uniform sampler2D aggregate;
 uniform sampler2D spill;
 uniform sampler2D groundShadow;
 float lineMask(float d,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(d));}
 float gridBand(float x,float cell,float w,float aa){
  return lineMask((fract(x/cell+.5)-.5)*cell,w,aa);
 }
 vec2 dropRing(vec2 pos,float clock){
   vec2 id=floor(pos);vec4 s=texture2D(randMap,(id+.5)/256.);
   float q=fract(clock*1.69+s.r);
   vec2 d=fract(pos)-.2-s.gb*.6;
   float radius=length(d);
   float front=radius-q*.235;
   return (d/(.001+radius))*sin(109.*front)*exp(-abs(front)*42.)*(1.-q)*smoothstep(.57,.94,s.a);
 }
`;
export const paving=`
  vec2 uGround=(p+vec2(192.,36.))/vec2(384.,192.);uGround.y=1.-uGround.y;
  vec3 indirect=texture2D(spill,uGround).rgb;
  float occlusion=texture2D(groundShadow,uGround).r;
  vec4 topo=texture2D(aggregate,p*.128);
  vec4 dust=texture2D(aggregate,p.yx*.552+vec2(13.97,.371));
  float noiseHi=texture2D(randMap,p*.451).g;
  float grit=mix(noiseHi,.5,smoothstep(3.5,23.,far));
  float radius=length(fwidth(p));
  float aa=clamp(radius*.32,.001,.075);
  float across=abs(p.y-64.);
  float inRoad=1.-smoothstep(6.81-aa,6.81+aa,across);
  float xStreet=abs(mod(p.x+47.5,95.)-47.5);
  float rainGutter=mix(abs(p.y-10.45),abs(xStreet-5.43),step(12.,p.y));
  rainGutter=mix(rainGutter,abs(across-6.54),step(across,7.57));
  // Lapped granite setts in the old harbour, larger slabs in the market.
  vec2 tileSize=p.y<10.45?vec2(.99,.493):vec2(.882,1.119);
  vec2 paver=p/tileSize;
  paver.x+=.5*mod(floor(paver.y),2.);
  vec2 cellId=floor(paver);
  float tint=texture2D(randMap,(cellId+.5)/256.).b;
  vec2 f=(.5-abs(fract(paver)-.5))*tileSize;
  float edge=min(f.x,f.y)+.0019*(grit-.5)+.006*(dust.b-.51);
  float joint=(1.-smoothstep(.002-aa,.006+aa,edge))*(1.-smoothstep(12.,37.,far))*(1.-inRoad);
  float bevel=(1.-smoothstep(.002,.017+aa,edge))*(1.-smoothstep(7.,23.,far))*(1.-inRoad);
  float lane=abs(across-3.21);
  float tread=(1.-smoothstep(.114,.36,abs(lane-.786)))*inRoad;
  float grime=.60*topo.b+.23*dust.b+.17*noise(p*.46);
  float wet=grime+.018*grit-.069*joint+.065*tread+.043*tint+.047*inRoad;
  float water=smoothstep(.518,.598,wet);
  float saturation=smoothstep(.32,.67,wet);
  float chip=topo.a*.82;
  float stain=1.-smoothstep(.0,.052,edge);
  vec2 grad=(topo.rg-.5)*.62+(dust.rg-.5)*.38;
  grad.y+=chip*.48-.21*bevel;
  float tiny=1.-smoothstep(7.,30.,far);
  vec2 drops=vec2(0.);
  if(water>.25 && far<30.)drops=(dropRing(p*1.18,t)+dropRing(p*1.81+3.71,t*.88))*.49*tiny;
  vec2 roughNormal=grad*(1.-.931*water)+drops*water+vec2(.23,-.32)*(topo.b-.5);
  float scattering=1.-.84*saturation;
  vec2 warped=uv+roughNormal*vec2(.009,.041)*(.4+.85*facing);
  float blur=.37+2.65*scattering+.54*inRoad;
  vec3 reflectedSky=reflected(warped,blur)*.56;
  vec2 streak=vec2(.00053,.0048)*(.34+scattering);
  reflectedSky+=reflected(warped+streak,blur+.53)*.22;
  reflectedSky+=reflected(warped-streak,blur+.53)*.22;
  float smoothness=.29+.7*saturation;
  vec3 rock=mix(vec3(.050,.047,.063),vec3(.012,.013,.018),inRoad)*(.43+.57*tint);
  rock*=.957-.52*tread+.65*(dust.b-.5)+.75*(grit-.5);
  rock*=1.-.52*saturation;
  rock+=indirect*(.023+.048*dust.b)*(1.-.56*water);
  rock*=1.-(.29*stain+.12*bevel)*(1.-inRoad);
  // Inlaid brass marker and traffic markings with rough painted edges.
  float safety=lineMask(p.y-.72,.045,aa)+lineMask(p.y-.89,.019,aa)*step(.38,fract(p.x*1.4));
  float yellow=lineMask(across-5.94,.052,aa)+lineMask(across-.081,.038,aa)*step(3.73,xStreet);
  float crossings=(1.-smoothstep(2.28-aa,2.32+aa,xStreet))*inRoad*smoothstep(.54-aa,.58+aa,fract(p.y*.92));
  float wear=smoothstep(.235,.57,.35*grit+.38*dust.b+.27*topo.b);
  rock+=vec3(.24,.135,.045)*(safety+yellow)*wear;
  rock+=crossings*vec3(.163,.176,.207)*wear;
  // Service drains, metal expansion strips and recessed bolts
  float drain=lineMask(rainGutter,.126,aa);
  if(drain>.001){
   float v=(p.y<12.||across<7.57)?p.x:p.y;
   float rail=lineMask(rainGutter-.107,.012,aa);
   float gap=gridBand(v,.073,.017,aa)*lineMask(rainGutter,.083,aa);
   float screw=gridBand(v,.94,.016,aa)*lineMask(rainGutter-.094,.015,aa);
   vec3 metal=vec3(.042,.047,.058)*(1.56*rail+.46+grit*.6);
   metal*=max(.0,1.-gap-.72*screw-.75*gridBand(v,.94,.009,aa));
   rock=mix(rock,metal,drain);smoothness*=1.-.79*gap;
  }
  float fresnel=.092+.69*pow(clamp(1.-facing,0.,1.),2.87);
  vec3 color=rock+min(reflectedSky,vec3(5.8))*roadGain*fresnel*smoothness*(.82+.18*grit)*smoothstep(.006,.063,uv.y);
  color*=max(.045,1.-.78*joint-.69*chip);
  color*=.19+.81*occlusion;
  gl_FragColor=vec4(max(vec3(.0001),color),1.);
`;

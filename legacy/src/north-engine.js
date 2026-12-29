import {yardRise} from './turnout-plan.js';
import {lakeBedShader} from './shore-rock.js';
import {launchWater} from './tern-wake.js';
import {rooftopLight} from './apex-floor.js';
import {waterLily} from './lily-water.js';
import {measureLight} from './weigh-light.js';
import {onRing,cove} from './waterfront-plan.js';
import * as T from 'three';
import {Part,lamp} from './auric-kit.js';
import {noise} from './sky.js';
import {bounds,datum,region,channels,bridgeHalf,stationSurface,terminals,platformX,platformHalf,northLand,within,inPassage,passage,districts,gates,edition,lots} from './north-plan.js';
const {cos,sin,hypot,min,max,abs,floor,PI}=Math;
export const metal=2,timber=3,concrete=4,paving=6,print=7,storeGlass=8,foliage=9,clear=11,water=12,light=13,grate=14,facade=17,signal=18,optic=21,safety=22,spill=48,reed=49,pollen=50,rushbank=51,oakFloor=52,irisLeaf=53,irisBloom=54,sedge=55,shelf=56;
export const ink=0x111927,slate=0x33415a,iron=0x242e40,silver=0x8295ad,tin=0x596b7e,ivory=0xffe8be,
 brass=0xd39958,copper=0x8e5038,orange=0xff975e,pearl=0xcceaff,blue=0x65bcff,leaf=0x498873;
export const either=[-1,1],tau=2*PI;
export const lit=lamp;
export class Press extends Part{
 // Floors and windows use metres. The label atlas only carries print.
 face(a,b,l,h,c,k=facade,off=0){
   const w=hypot(b[0]-a[0],b[1]-a[1]);
   this.plane([a[0],l,a[1]],[b[0],l,b[1]],[b[0],h,b[1]],[a[0],h,a[1]],c,k,[[off,0],[off+w,0],[off+w,h-l],[off,h-l]])
 }
 rim(loop,y,h,w,c,kind=metal){
   for(let j=0;j<loop.length;j++)this.strip(loop[j],loop[(j+1)%loop.length],y,h,w,c,kind)
 }
 shell(loop,y,h,c,k=facade){
   for(let j=0;j<loop.length;j++)this.face(loop[j],loop[(j+1)%loop.length],y,h,c,k,j*47)
 }
 lamp(x,y,z,w,h,d,c,p=1,a=0){this.profile(x,y,z,w,h,d,lit(c,p),light,a)}
 mesh(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.v,3));
    g.setAttribute('tintSlot',new T.Float32BufferAttribute(this.attr,4));
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
    g.setIndex(this.f);g.computeBoundingBox();g.computeBoundingSphere();
    return g
 }
}
function ledger(){
 const width=2048,height=1664;
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 const c=canvas.getContext('2d');c.fillStyle='#070a11';c.fillRect(0,0,width,height);
 function pool(x,z,col,w,d=w,gain=1){
   const color=typeof col==='number'?col.toString(16).padStart(6,'0'):col.replace('#','');
   c.save();c.translate((x+404.5)*4,(z+928)*4);c.scale(w*4,d*4);
   c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,gain);
   const grad=c.createRadialGradient(0,0,0,0,0,1);
   grad.addColorStop(0,'#'+color+'be');grad.addColorStop(.31,'#'+color+'48');grad.addColorStop(1,'#'+color+'00');
   c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()
 }
 // The luminance atlas also carries contact shadow coverage in alpha.
 function shadow(x,z,w,d,a=0,strength=.59){
   c.save();c.translate((x+404.5)*4,(z+928)*4);c.rotate(a);c.scale(w*4,d*4);
   c.globalCompositeOperation='destination-out';c.globalAlpha=min(1,strength);
   const fall=c.createRadialGradient(0,0,0,0,0,1);
   fall.addColorStop(0,'#000');fall.addColorStop(.42,'#000a');fall.addColorStop(1,'#0000');
   c.fillStyle=fall;c.fillRect(-1,-1,2,2);c.restore()
 }
 const texture=new T.CanvasTexture(canvas);texture.anisotropy=4;
 return {texture,pool,shadow}
}
function groundRules(){
 const map=new Map(),all=[],key=(x,z)=>floor(x/10)+128*floor(z/10);
 function add(loop,margin=.357,owner='prop'){
   const a=loop.map(p=>p[0]),b=loop.map(p=>p[1]);
   const c={x0:min(...a)-margin,x1:max(...a)+margin,z0:min(...b)-margin,z1:max(...b)+margin,loop,owner};
   c.pad=margin*margin;
   c.edges=loop.map(([x,z],i)=>{
     const q=loop[(i+1)%loop.length],u=q[0]-x,v=q[1]-z;
     return [x,z,u,v,1/max(.0000001,u*u+v*v)]
   });
   all.push(c);
   for(let i=floor(c.x0/10);i<=floor(c.x1/10);i++)for(let j=floor(c.z0/10);j<=floor(c.z1/10);j++){
     const id=i+j*128;if(!map.has(id))map.set(id,[]);map.get(id).push(c)
   }
 }
 function solid(x,z,w,d,margin=.353,owner='prop'){
   add([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],margin,owner)
 }
 function obstacle(x,z){
    const items=map.get(key(x,z));if(!items)return null;
    for(const c of items){
      if(x<c.x0||x>c.x1||z<c.z0||z>c.z1)continue;
      let inside=false;
      for(const [a,b,u,v,f] of c.edges){
        const X=x-a,Z=z-b;
        if((Z<0)!==(Z<v)&&X<u*Z/v)inside=!inside;
        const t=min(1,max(0,(X*u+Z*v)*f));
        if((X-u*t)**2+(Z-v*t)**2<c.pad)return c
      }
      if(inside)return c
    }
    return null
 }
 function allowed(x,z){
    if(!northLand(x,z))return false;
    if(z> -570||cove(x,z))return onRing(x,z)&&!obstacle(x,z);
    for(const q of channels){
      if(abs(x-q.x)<q.w/2+.52&&abs(z-q.z)<q.d/2+.52){
        let bridge=false;
        for(const b of q.bridges)if(abs(z-b)<bridgeHalf-.481){bridge=true;break}
        if(!bridge)return false
      }
    }
    const dx=abs(x-platformX);
    if(dx>platformHalf-.49&&dx<platformHalf+.48){
      for(const end of terminals)if(abs(z-end)<32.4)return false
    }
    return !obstacle(x,z)
 }
 return {polygon:add,solid,obstacle,all,allowed}
}
export function production(scene,map,textures,seed=edition){
 const group=new T.Group();group.name='Marea · north of the Meridian';scene.add(group);
 const arts=ledger(),grid=groundRules();
 const distanceList=[],fixed=[],changes=[],events=[];
 const time={value:0},uniforms={lilyGate:{value:new T.Vector3(1,100,1)},bayLight:{value:new T.Vector3()},lakeMirror:{value:map},wetGain:{value:0},randMap:{value:map},roads:{value:arts.texture},letters:{value:textures},time,priority:{value:0},report:{value:0}};
 const shader=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide});
 const pane=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide,depthWrite:false,transparent:true,forceSinglePass:true});
 function add(form,label,far=Infinity,glass=false,options={}){
   if(!form.f.length)return null;
   const geo=form.mesh();
   const mesh=new T.Mesh(geo,options.shader||(glass?pane:shader));
   mesh.name='North · '+label;
   mesh.userData.animated=!!options.moving;
   if(!glass&&!options.moving)mesh.userData.solidRoof=true;
   (options.parent||group).add(mesh);
   mesh.frustumCulled=true;
   if(far!==Infinity)distanceList.push({mesh,box:geo.boundingBox,far});
   if(!glass&&!options.moving)fixed.push(mesh);
   return mesh
 }
 function update(t,camera,playing){
   const p=camera.position;time.value=t;
   const f=camera.userData.lodScale||1;
   group.visible=true;
   if(!group.visible)return;
   for(const entry of distanceList)entry.mesh.visible=entry.box.distanceToPoint(p)*f<entry.far;
   for(const fn of changes)fn(t,p,camera,playing)
 }
 const api=scene.userData.atlasCity={seed,lots:lots(seed),region,stops:gates,districts,group,...grid,fixed,uniforms,changes,events,
   ground:(x,z)=>stationSurface(x,z)??(datum+yardRise(x,z))};
 return {scene,group,api,uniforms,add,update,changes,events,pool:arts.pool,shadow:arts.shadow,...grid}
}
const vertex=`
attribute vec4 tintSlot;
uniform vec3 lilyGate;
uniform float time;
varying vec4 part;
varying vec3 worldP;
varying vec2 coord;
varying vec4 lakeClip;
void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 if(tintSlot.a==39.){
   float lift=1.187+0.83*fract(uv.y*6.31);
   float interval=2.*lift/9.81;
   float t=interval*fract(time/interval+uv.y);
   float spray=lilyGate.z;
   p.y+=spray*t*(lift-4.905*t)-.084*(1.-spray);
   p.xz+=spray*vec2(cos(uv.x),sin(uv.x))*(.217+.314*fract(uv.y*9.78))*t;
 }
 // Rear fans are embedded in a batch. Each blade carries its offset
 // from a fixed hub and the direction of the grille it faces.
 if(tintSlot.a>=57.&&tintSlot.a<=60.){
    float axis=tintSlot.a-57.;
    vec2 ax=axis<.5?vec2(1.,0.):axis<1.5?vec2(0.,-1.):axis<2.5?vec2(-1.,0.):vec2(0.,1.);
    vec2 hub=p.xz-ax*uv.x;
    float center=floor(dot(hub,ax)*4.+.5)*.25;
    float a=time*(1.73+.549*sin(.513*center))+.347*center;
    vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*uv-uv;
    p.xz+=ax*q.x;
    p.y+=q.y;
 }
 if(tintSlot.a==62.||tintSlot.a==63.){
    // Rotate both fins about the fore-aft axle. Subtract span first so
    // all the vertices see the gust at the hinge, even on the tips.
    vec2 span=vec2(.8,-.6);
    float q=abs(uv.x),offset=dot(p.xz,span)-uv.x;
    float gust=sin(1.417*time-.537*offset+.53*sin(.75*time-.238*offset));
    float beat=.348+.292*gust+.119*sin(2.68*time-.982*offset);
    float dx=q*(cos(beat)-1.)-uv.y*sin(beat);
    p.xz+=span*sign(uv.x)*dx;
    p.y+=q*sin(beat)+uv.y*(cos(beat)-1.);
 }
 if(tintSlot.a==61.){
    // Both ends are clamped down. Gusts run from the lake up the sheets.
    float arch=sin(3.14159265*uv.y);
    float q=time*1.42+.53*p.x+.172*p.z;
    p.y+=arch*(.129*sin(q)+.064*sin(1.827*q-uv.x*12.));
    p.z+=.046*arch*sin(q-.8);
 }
 if(tintSlot.a==49.||tintSlot.a==50.){
   // Height along the individual stem is passed in uv.y. A gust
   // crosses the inlet in waves, with the tips trailing the leaves.
   float k=uv.y,wind=.642*time+.371*p.z+.129*p.x;
   float wake=sin(wind)+.47*sin(1.886*wind+1.831)+.144*sin(.75*wind+uv.x+3.2*time);
   float bend=k*k*(.082+.076*wake);
   p.x-=bend;
   p.z+=.049*k*k*sin(.827*wind+.6);
   p.y-=bend*bend*.51;
 }
 if(tintSlot.a>=53.&&tintSlot.a<=55.){
    float phase=.642*time+.371*p.z+.129*p.x;
    float pulse=.071*sin(phase)+.025*sin(1.793*phase+1.361);
    float top=uv.y*uv.y;
    if(tintSlot.a==55.){
       pulse*=.298;
       p.y-=smoothstep(22.,37.,distance(cameraPosition,p.xyz))*.625*uv.y;
    }
    p.xz+=vec2(-pulse,.032*sin(phase*1.3+.331))*top;
 }
 if(tintSlot.a==25.){
   float v=mod(uv.y,2.),phase=p.z*1.4+p.x*.771;
   float gust=sin(1.316*time+phase)+.4*sin(.519*time+p.x*2.086);
   float wave=sin(3.234*time+.911*phase+3.84*v+.64*sin(p.z*8.));
   p.x-=v*v*(.074*wave+.086*gust+.071);
   p.z+=.052*v*gust;
   p.y+=v*v*(.023*abs(wave)+.031*max(0.,gust));
 }
 worldP=p.xyz;part=tintSlot;coord=uv;gl_Position=projectionMatrix*viewMatrix*p;
 // The lake sits four depth units in front of the street paving.
 // At tower height even 9 cm of deck no longer clears that bias.
 // Move each dock as a unit, keeping its own lamps and capping rails above it.
 if(part.a>=128.){
   part.a-=128.;
   float high=smoothstep(42.,131.,cameraPosition.y);
   gl_Position.z-=.00000076*high*gl_Position.w;
 }
 if(part.a==12.||part.a==19.||part.a==49.||part.a==50.||part.a==51.)gl_Position.z-=.00000048*gl_Position.w;
 if(part.a==41.)gl_Position.z-=.000000198*gl_Position.w;
 if(part.a==29.)gl_Position.z-=.000000173*gl_Position.w;
  if(part.a==30.)gl_Position.z-=.000000253*gl_Position.w;
 lakeClip=gl_Position;
}`;
const fragment=noise+measureLight+`
varying vec4 part;
varying vec3 worldP;
varying vec2 coord;
varying vec4 lakeClip;
uniform sampler2D roads,letters,lakeMirror,terraces;
uniform vec3 bayLight;
uniform float wetGain;
uniform vec4 birdWake[5],birdGlint[5];
uniform vec4 launchTrace[16],hullPose;
uniform vec2 hullMotion;
uniform float time,priority,report;
float rng(vec2 n){
 vec3 p=fract(n.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
float line(float x,float a,float b){return 1.-smoothstep(a,b,abs(x));}
vec3 lights(vec2 xz){return texture2D(roads,vec2((xz.x+404.5)/512.,1.-(xz.y+928.)/416.)).rgb;}
vec3 reflected(vec3 r){
 float m=sin(17.*r.x+22.*r.z);
 return mix(vec3(.021,.013,.036),vec3(.154,.217,.395),smoothstep(-.72,.57,r.y))
   +vec3(.158,.068,.026)*exp(-abs(r.y)*12.)*(.6+.4*m)
   +vec3(.15,.17,.21)*smoothstep(.968,1.,sin(15.*r.x+7.*r.z))*smoothstep(-.07,.45,r.y);
}
${waterLily}
${rooftopLight}
void main(){
 vec3 p=worldP,V=normalize(cameraPosition-p);
 float d=length(cameraPosition-p),k=floor(part.a+.5);
 vec3 dx=dFdx(p),dy=dFdy(p),N=normalize(cross(dx,dy));
 vec3 R=reflect(-V,N);
 float f=1.-clamp(dot(N,V),0.,1.),alpha=1.;
 vec3 col=part.rgb,c=vec3(.0);
 vec2 lane=p.xz;
 float near=1.-smoothstep(19.,64.,d);
 float g=noise(p.xy*vec2(7.,16.)+p.z*vec2(14.,11.));
 vec3 sky=reflected(R),lit=lights(lane);
 float rise=max(0.,p.y-4.56);
 if(k==13.||k==39.)c=col*(.98+.04*g);
 else if(k==62.||k==63.){
    vec3 key=normalize(vec3(-.324,.716,-.844));
    float front=.3+.7*abs(dot(N,key));
    float burn=pow(abs(dot(R,key)),16.);
    float span=abs(coord.x);
    vec3 gold=vec3(1.,.621,.317);
    c=col*(.376+.788*front)+vec3(.067,.162,.176)*f*f;
    c+=gold*burn*.753+sky*.072+lit*col*.068;
    c*=.79+.23*smoothstep(.02,.37,span);
    if(k==63.)c=col*(1.6+burn*.822);
 }
 else if(k==61.){
    float sun=.62+.38*dot(N,normalize(vec3(.276,.863,-.591)));
    float rib=.357+.643*(1.-smoothstep(.008,.171,abs(fract(coord.x*3.)-.52)));
    float selvedge=1.-smoothstep(.043,.098,min(coord.x,1.-coord.x));
    vec3 warp=vec3(.039,.038,.026)*rib+vec3(.013,.035,.061)*near*g;
    c=col*(vec3(.337,.426,.582)+sun*vec3(.866,.722,.534)+selvedge*.17)+warp;
    c+=vec3(.063,.115,.162)*pow(f,2.7)+lit*.026;
 }
 else if(k==56.){
    // A diffuse reflector and an amber strip light inside the display.
    float wrap=.5+.5*dot(N,normalize(vec3(-.31,.87,.53)));
    float edge=pow(f,3.);
    c=col*(vec3(.327,.446,.572)+vec3(.987,.806,.419)*wrap+.119*(g-.5));
    c+=sky*edge*.103+vec3(.029,.021,.015)*edge;
    c+=lit*(col*.24+.066)*exp(-rise*.297);
 }
 else if(k>=53.&&k<=55.){
    float h=clamp(coord.y,0.,1.);
    float gust=.477+.218*sin(.751*time+.425*p.z+.278*p.x);
    float lightness=.66+.376*abs(dot(N,vec3(.541,.761,.357)));
    float blade=1.-smoothstep(.0,.32,abs(coord.x));
    float shine=pow(max(.0,dot(N,normalize(V+vec3(.371,.798,.283)))),15.);
    if(k==54.){
       float heart=1.-smoothstep(.137,.673,coord.x);
       float rim=smoothstep(.625,1.,coord.x);
       c=mix(col,vec3(1.,.644,.231),heart)*lightness*(.299+.438*rim+.273*heart+gust*.143);
       c+=vec3(1.,.523,.184)*.966*heart*heart;
       c+=vec3(.12,.27,.26)*shine+.19*col*pow(f,2.);
    }else{
       float tint=.094+(.743+.351*gust)*h*h;
       c=col*tint*lightness+sky*.036*h;
       if(k==55.){
          // Match the lower blade to the moss below it. Near-black tips
          // would flicker as clusters fall below a pixel at walking speed.
          vec3 sod=vec3(.012,.044,.041)+lit*vec3(.042,.093,.062);
          c=mix(sod,c+vec3(.013,.032,.021),.17+.72*h)
           *(.69+.31*lightness);
       }
       c+=vec3(.087,.142,.064)*blade*h*(k==55.?.142:.514);
       c+=vec3(.093,.141,.173)*shine*h+.12*col*pow(f,3.67)*h;
       c+=lit*col*.277*h;
    }
 }
 else if(k==52.){
    // Sawn walnut on the dry side of the two brass thresholds.
    vec2 q=coord;
    float course=(q.y+2.477)/.33,board=floor(course);
    float grain=noise(vec2(.54*q.x,47.*q.y+.412*sin(q.x+12.*q.y)));
    float oils=.695+.301*grain+.237*rng(vec2(board,floor(.23*q.x-.211*mod(board,4.))));
    float edge=abs(fract(course+.5)-.5);
    float fw=fwidth(course);
    float cut=abs(fract(q.x*.234+.772-.213*mod(board,4.)+.5)-.5);
    float mark=1.-smoothstep(.009,.019+fw*.4,edge);
    mark+=.751*(1.-smoothstep(.001,.006+.13*fwidth(q.x),cut));
    oils*=1.-.476*mark*(1.-smoothstep(.041,.213,fw));
    oils=mix(oils,.943,smoothstep(.198,.774,fw));
    float glow=0.;
    for(int j=0;j<2;j++){
       vec2 r=(q-vec2(-.083,2.456+4.514*float(j)))*vec2(.183,.496);
       glow+=exp(-dot(r,r));
    }
    float shadow=smoothstep(2.286,3.54,max(abs(q.y),abs(q.x)-3.546));
    float contact=smoothstep(-6.958,-5.434,q.x);
    c=col*oils*(vec3(.476,.518,.632)+vec3(1.024,.623,.251)*glow);
    c+=(.012+.05*f*f)*sky+vec3(.123,.077,.042)*glow*f*f;
    c*=.321+.679*shadow*contact;
    float sweep=abs(q.x-(.71*(1.-cos(time*.5235988))+3.01*sin(time*.5235988)));
    c+=vec3(.016,.061,.081)*exp(-sweep*3.671-abs(q.y-2.327)*1.573);
 }
 else if(k==49.||k==50.){
   float h=clamp(coord.y,0.,1.);
   float breeze=.63*sin(time*.614+p.z*.35+.14*p.x)+.36*cos(.91*time-.281*p.x+coord.x);
   float fringe=.866+.134*cos(coord.x*4.813);
   float fire=smoothstep(.57,.97,breeze)*(.331+.669*near);
   float side=.79+.271*abs(dot(N,vec3(.542,.783,.301)));
   if(k==49.){
     c=col*mix(.13,.72,h*h)*side+lit*col*.286+sky*.063;
   }else{
     c=col*fringe*side*(.565+.186*h+.483*fire)+col*lit*.247;
     c+=vec3(.158,.102,.051)*pow(f,4.)*(.63+.37*breeze);
   }
 }
 else if(k==51.){
   float stripe=coord.y;
   float tuft=.53*noise(vec2(3.61,4.433)*p.xz)+.47*noise(p.xz*1.387);
   float band=.74+.332*tuft+.104*sin(6.71*stripe+tuft*4.);
   float hi=smoothstep(58.,225.,d);
   c=col*band*mix(.334,1.254,hi)+sky*.066+lit*col*.481+hi*vec3(.074,.032,.005);
 }
 else if(k==48.){
   // A thin sheet falling over a measuring weir. U is metres across
   // the lip and V is time since spilling, computed on the arc itself.
   vec2 w=vec2(coord.x,coord.y-time);
   float vein=noise(w*vec2(28.,3.17)),rip=noise(w*vec2(17.,11.));
   float rim=smoothstep(.81,.998,vein+.23*rip);
   float broken=smoothstep(.632,1.,coord.y*2.92)*smoothstep(.43,.72,rip);
   c=col*(.122+.228*vein+.26*rip)+vec3(.356,.822,.855)*(.718*rim+.471*broken);
   c+=sky*(.24+.38*f)+lit*.065;
 }else if(k==7.)c=col*texture2D(letters,coord).rgb;
 else if(k>=45.&&k<=47.){
    vec2 face=k==45.?vec2(.205,.979):k==46.?vec2(-.08,-.997):vec2(-.75,.661);
    c=mix(vec3(.096,.061,.042),col,smoothstep(-.204,.34,dot(V.xz,face)));
 }
 else if(k==42.||k==43.||k==44.){
    // Dichroic ground plates at the fan. From the back, only the brass ribs
    // reflect. A visitor following the plate can read the correct direction.
    vec2 face=k==42.?vec2(.205,.979):k==43.?vec2(-.08,-.997):vec2(-.75,.661);
    float glint=dot(V.xz,face);
    float lettersMix=smoothstep(-.125,.30,glint);
    float v=dot(p.xz,face);
    float beat=.18+.13*sin(v*25.);
    vec3 back=vec3(.022,.033,.061)+vec3(.31,.174,.073)*beat+sky*.116;
    c=mix(back,col*texture2D(letters,coord).rgb,lettersMix);
 }
 else if(k==37.)c=inPool(coord,V,f,d);
 else if(k==38.)c=fromLip(coord,col);
 else if(k==34.||k==36.){
   float up=clamp(N.y*.57+.58,0.,1.);
   float ray=(.637+.369*sin(3.26*p.x+.154*sin(2.071*p.y)+.638));
   float top=clamp(.449*(p.y-5.367),.063,1.);
   c=col*mix(vec3(.38,.47,.53),vec3(.81,1.13,.76),up)*(.639+.429*top+.494*ray);
   c+=vec3(.14,.269,.182)*(pow(f,2.85)*.84+.214*top);
   c+=vec3(.083,.049,.014)*pow(up,3.6)*ray;
   if(k==36.){
      float gloss=pow(max(0.,dot(N,normalize(V+vec3(.312,.862,-.63)))),19.);
      c=col*(.581+.633*up+.211*top)+vec3(.121,.066,.039)*f*f;
      c+=vec3(.331,.243,.153)*gloss;
   }
 }
 else if(k==32.||k==33.){
   // The light net is evaluated in tank space, so the same caustic crosses
   // the rocks, the fish and the backing wall without UV seams.
   vec2 bed=vec2(p.x+.31*p.y,p.z-.63*p.y);
   float y=clamp((p.y-5.2)/3.12,0.,1.);
   float m=time*.49;
   float r=sin(5.481*bed.x-m+1.673*sin(3.041*bed.y+m));
   float g2=sin(6.216*bed.y+m*.74+.931*cos(4.731*bed.x-.51*m));
   float line=pow(max(0.,1.-abs(.541*r+.459*g2)),6.);
   float side=pow(max(.0,N.y),.37);
   float tint=.42+.34*side+.5*y;
   c=col*vec3(.533,.904,1.08)*tint+vec3(.005,.031,.053)*y;
   if(k==33.)c=mix(vec3(.002,.014,.045),vec3(.026,.293,.41),y*y);
   c+=vec3(.209,.773,.962)*line*((k==33.?.057:.116)+.24*side);
   c+=vec3(.097,.36,.523)*smoothstep(.61,1.,y)*(.194+.52*smoothstep(.379,.936,r));
 }
 else if(k==11.){
   c=sky*(.83+.48*f)+col*.46;alpha=.144+.439*f*f;
 }else if(k==20.){
   vec3 lightMap=texture2D(terraces,coord).rgb;
   float pitch=.736;
   vec2 tile=p.xz/pitch;
   float variation=.796+.33*rng(floor(tile));
   vec2 joint=abs(fract(tile)-.5);
   float mortar=1.-.45*smoothstep(.44,.492,max(joint.x,joint.y))*(1.-smoothstep(.09,.45,fwidth(tile.x)));
   vec3 warmth=max(lightMap-lightMap.ggg,vec3(.0));
   vec3 direct=max(lightMap-.68,vec3(.0));
   c=col*(vec3(.33,.418,.657)*lightMap.g*variation+.46*lightMap*lightMap);
   c+=(vec3(.116,.094,.075)*direct+.156*warmth);
   c+=sky*lightMap*(.091+.14*f);
   c*=mortar*(.92+.14*g);
 }else if(k==22.){
   // A ceramic dot frit under the glass gives the feet a visible floor.
   // Average fine marks away before the dot pitch falls below two pixels.
   vec2 d=vec2(coord.x*1.732,coord.y)*6.6;
   d.x+=mod(floor(d.y),2.)*.5;
   vec2 grid=abs(fract(d)-.5);
   float facet=max(grid.x,.91*grid.y);
   float width=clamp(length(fwidth(coord))*6.6,.003,1.);
   float dotty=(1.-smoothstep(.041,.062+width,facet))*(1.-smoothstep(.121,.41,width));
   float glassEdge=pow(abs(coord.x/2.614),6.);
   // Keep traction at the sides and the approach. The last metre of
   // the central sight glass is clear at the 80th-floor outlook.
   float tread=max(smoothstep(.34,1.15,abs(coord.x)),smoothstep(.98,1.718,coord.y));
   dotty*=tread;
   float support=.5+.5*pow(abs(coord.x/2.614),.64);
   float seam=1.-smoothstep(.007,.012+width*.072,abs(fract((coord.y+.021)/1.398+.5)-.5));
   seam*=tread;
   c=vec3(.009,.044,.072)+.234*sky+vec3(.13,.24,.27)*dotty+vec3(.061,.123,.149)*seam;
   alpha=.023+.081*tread+.187*glassEdge+support*(.42*dotty+.34*seam);
 }else if(k==21.){
   // Low-iron laminated glass on both viewing decks. A large additive
   // reflection at eye height leaves a bright artificial band in the sky.
   float sheen=.034+.128*f*f*f*f;
   c=vec3(.014,.032,.059)+sky*.219+col*.14;
   alpha=sheen;
 }else if(k==26.){
    vec2 leaf=coord;
    float close=1.-smoothstep(4.,12.,d);
    float vein=(line(leaf.x,.019,.051)+.424*line(fract(leaf.y*5.-.493*abs(leaf.x))-.5,.035,.064))*close;
    float headlight=.36+.394*abs(dot(N,normalize(vec3(-.51,.881,.329))));
    float wet=pow(abs(dot(R,normalize(vec3(.027,.887,.465)))),22.);
    c=col*(headlight*vec3(.764,.948,.769)+.194*vein+.204*leaf.y);
    c+=vec3(.168,.304,.243)*(wet*.37+.107*f*f+.037*leaf.y);
    c+=sky*(.023+.139*f*f*f);
 }else if(k==25.){
   float v=mod(coord.y,2.),kind=floor(coord.y*.5);
   float u=coord.x,h=abs(u-.5);
   float fade=1.-smoothstep(7.,31.,d);
   float edge=line(v-.96,.005,.012)+line(v-.932,.002,.006);
   float gusset=line(h-.467,.004,.011);
   float lint=sin(318.*u)*sin(406.*v)*.021*fade;
   float emblem=0.;
   if(kind==0.){
      float trim=line(v-.846,.051,.054)+line(v-.134,.033,.036);
      col=mix(col,col*vec3(.48,.54,.61),trim);
      float star=line(abs(fract(u*8.)-.5)+abs(v-.846)*8.-.308,.02,.071);
      emblem=.65*star*fade;
   }else if(kind==2.){
      col*=.832+.158*smoothstep(.072,.319,v);
      edge+=line(v-.077,.007,.013)+line(h-.03,.004,.011);
   }else{
      float neck=length(vec2(u-.5,v)*vec2(1.,1.53));
      col*=1.-.772*(1.-smoothstep(.189,.215,neck));
      edge+=line(neck-.204,.013,.019)+line(v-.221,.011,.017);
      float stamp=length(vec2(u-.68,v-.365)*vec2(1.,1.235));
      emblem=line(stamp-.059,.009,.013)+line(stamp-.038,.003,.007);
      if(kind>2.)edge+=line(h,.005,.009)+line(h-.022,.004,.009);
   }
   vec3 embroidery=vec3(.84,.65,.42);
   col=mix(col,embroidery,min(.73,fade*(emblem+.361*edge+.167*gusset)));
   float sun=clamp(.4*N.y+.5*N.z+.51,0.,1.);
   c=col*(.162+sun*vec3(.25,.32,.49)+lint)+sky*.021;
   c+=col*vec3(.38,.21,.11)*pow(abs(N.x),3.)*(.423+.37*v);
   c+=vec3(.016,.023,.029)*pow(f,3.);
 }else if(k==24.){
    float on=coord.x<1.?bayLight.x:coord.x<2.?bayLight.y:bayLight.z;
    float yy=coord.y;
    float glow=1.-smoothstep(.033+.98*on,.077+.98*on,yy);
    float pane=pow(clamp(4.*fract(coord.x)*(.5-fract(coord.x)),0.,1.)*4.,.31);
    c=mix(vec3(.059,.027,.014)+vec3(.021,.014,.01)*sin(yy*47.),col*(1.48+1.689*pane),glow);
 }else if(k==18.){
   float tick=mod(time,6.);
   float t=coord.x;
   c=col*(.413+3.12*(1.-smoothstep(.38,.47,abs(tick-t))));
   if(priority>.5)c=mix(c,col*2.36,.57);
 }else if(k==17.||k==8.||k==23.){
   // Each lit unit has a recessed back wall, ceiling and Venetian blind.
   vec2 span=k==8.?vec2(2.48,2.92):vec2(2.07,3.52);
   vec2 uv=coord/span;
   vec2 cell=floor(uv),q=fract(uv);
   vec2 code=cell+vec2(floor((p.y-coord.y+.14)/3.52)*.73,floor(dot(col,vec3(73.,17.,29.))));
   if(k==23.)code=cell+vec2(27.1,33.61);
   float s=rng(code),tone=rng(code+39.);
   vec2 edge=.5-abs(q-.5);
   float aa=min(.184,.31*max(fwidth(uv.x),fwidth(uv.y)));
   float mask=smoothstep(.024-aa,.041+aa,edge.x)*smoothstep(.101-aa,.172+aa,edge.y);
   vec3 shade=col*(.21+.09*N.y+.034*noise(p.xy*2.1))+.009;
   vec3 dark=mix(vec3(.002,.008,.016),sky*(.123+.29*f*f),.59);
   float on=smoothstep(.58,.61,s);
   if(k==8.)on=.411+.47*tone;
    else on*=.454+.71*step(.43,rng(floor(cell/vec2(2.,1.))+code-cell));
   float cool=smoothstep(.67,.72,tone);
   vec3 tint=mix(vec3(.94,.474,.187),vec3(.237,.551,.97),cool);
   tint=mix(tint,col,.16);
   vec2 shift=vec2(dot(R,vec3(N.z,0.,-N.x)),R.y)*.237;
   vec2 uv2=q+shift;
   float room=.58+.38*uv2.y;
   room*=.36+.64*smoothstep(.048,.228,min(uv2.x,1.-uv2.x));
   room*=1.-.57*smoothstep(.108,.137,abs(uv2.y-.53))*(1.-smoothstep(.137,.17,abs(uv2.y-.53)));
   float curtain=smoothstep(.13+.72*rng(code-15.),.161+.72*rng(code-15.),q.x);
   float blind=smoothstep(.691+.27*tone,.718+.27*tone,q.y);
   room*=1.-.58*curtain*(.7+.3*cos(q.x*63.));
   room*=1.-blind*(.64+.17*cos(uv.y*137.)*near);
   room+=.76*line(uv2.y-.741,.008,.062)*line(uv2.x-.45,.113,.311);
   float variant=.25+1.08*pow(rng(code+17.),1.9);
   vec3 win=dark+tint*room*on*variant*(.67+.33*N.y);
   if(k==23.){
      // Set the recessed lights back from the mullion. A hard leading
      // edge, a bottom shelf, deep side reveals and a thin top transom
      // give each stack a readable profile even at an oblique angle.
      vec2 offset=vec2(dot(-V,vec3(-N.z,0.,N.x)), -V.y)/max(.111,1.-f);
      vec2 uv3=q+offset*vec2(.093,.071);
      vec2 inside=.5-abs(uv3-.5);
      float bevel=smoothstep(.034-aa,.049+aa,inside.x)*smoothstep(.108-aa,.136+aa,inside.y);
      float trim=1.-smoothstep(.003+aa,.015+aa,abs(q.y-.671));
      float panel=smoothstep(.231-aa,.261+aa,q.y)*smoothstep(.218-aa,.243+aa,q.x);
      float silhouette=step(.33,variant)*(1.-smoothstep(.003,.014+aa,uv3.y-.221-.048*tone));
      vec3 glazed=dark*.718+win*(.86+.11*panel);
      glazed+=vec3(.073,.112,.159)*(.22+.37*f)*(.56+.39*smoothstep(.43,.82,q.y));
      glazed*=1.-silhouette*.593*(1.-smoothstep(.015,.063,aa));
      mask=smoothstep(.023-aa,.033+aa,edge.x)*smoothstep(.102-aa,.114+aa,edge.y);
      float crossbar=trim*(1.-smoothstep(.01,.063,aa))*(.31+.6*step(.271,tone));
      win=mix(dark*.345+col*.101+on*tint*.052,glazed,bevel)*(1.-crossbar*.761);
      shade+=col*(.087+.181*line(edge.y-.081,0.,.022+aa));
   }
   c=mix(shade,win,mask)+sky*(.013+.082*f*f);
   c+=lit*.06*exp(-rise*.32);
   c*=.66+.34*smoothstep(.032,.119,edge.y);
 }else if(k==40.){
   c=N.y>.8?copperRoof(p,N,R,f,d):col*.263;
 }else if(k==6.||k==27.||k==28.||k==41.){
   vec2 tile=vec2(p.x+.87*floor(p.z*.75),p.z)*vec2(.612,.75);
   if(k==41.)tile=vec2(coord.x*.891+floor((coord.y+2.3)*1.52)*.478,(coord.y+2.3)*1.52);
   if(k==28.)tile=vec2(p.x+.49*floor(p.z*1.58),p.z)*vec2(.854,1.58);
   if(k==27.)tile=vec2(coord.x*.214,coord.y*.146+.31);
   float grit=noise(lane*79.),isle=noise(lane*.77+2.*noise(lane*.149)),wet=smoothstep(.43,.67,isle+.036*g);
   vec2 edge=abs(fract(tile)-.5);
   float joint=1.-smoothstep(.484,.5,max(edge.x,edge.y));
   joint=mix(.52+.48*joint,1.,smoothstep(13.,46.,d));
   float away=smoothstep(22.,92.,d);
   float pooled=noise(.164*lane+2.*noise(lane*.049));
   isle=mix(isle,.463+.44*(pooled-.5),away);
   wet=mix(wet,.486+.541*(pooled-.5),away);
   grit=mix(grit,.497,away);
   float rough=.56+.22*grit+.21*mix(noise(floor(tile)*3.),.49,away)+.19*isle;
   vec2 o=R.xz*(2.16+3.*f+.14*g)+vec2(noise(lane*1.57)-.5,grit-.5)*(.11+wet*.45);
   vec3 reflectedLight=lights(lane+o);
   c=col*(.176+.138*isle)*rough;
   c+=(vec3(.005,.008,.018)+lit*(.19+.131*grit))*(.71+.28*wet);
   c+=reflectedLight*reflectedLight*(.112+1.31*f*f)*(.38+.629*wet);
   c+=sky*(.009+.105*f*f*f)*(.27+.32*wet);
   if(wetGain>.001&&rise<.5){
      vec2 uv=lakeClip.xy/lakeClip.w*vec2(.5,-.5)+.5;
      vec2 dist=vec2(.00073*sin(23.*p.x+7.*g),.0048*(isle-.5)+.018*(grit-.5)*f);
      vec3 other=textureLod(lakeMirror,clamp(uv+dist,.004,.996),1.6+.72*grit).rgb;
      c+=min(other,vec3(3.6))*(.037+.314*f*f+.061*wet)*(.066+.95*wet)*wetGain;
    }
    if(k==27.){
       float tread=abs(abs(coord.y)-1.313);
       float polish=(1.-smoothstep(.071,.393,tread+.047*g))*(1.-away);
       float lineCut=1.-smoothstep(.002,.004,abs(fract(tile.x)-.5));
       joint=1.-near*.264*lineCut;
       c*=.803+.057*grit+.144*polish;
       c+=reflectedLight*(.006+.027*polish)+vec3(.004,.005,.009)*polish;
    }
    c*=joint;
    if(k==41.){
       // The actual four-metre path has flush light wells. Integrate
       // their width at tower height so they neither flicker nor vanish.
       float edge=abs(coord.y+1.928);
       float far=smoothstep(44.,195.,d);
       float pixel=min(1.33,length(vec2(dFdx(coord.y),dFdy(coord.y))));
       float r=.049+.414*pixel;
       float strip=.054/(.054+.392*pixel)*(1.-smoothstep(.086*r,1.944*r,edge));
       float white=1.-smoothstep(.614,.888,abs(fract(coord.x*.1739-.01)*2.-1.));
       float glow=1./(1.+edge*edge*8.);
       float west=1.-smoothstep(-209.,-158.,p.x+4.*sin(.63*p.z));
       vec3 beam=mix(vec3(.41,.942,.817),vec3(1.,.541,.197),west);
       c+=beam*(strip*(.39+.48*white)+(.083+.101*white)*glow);
       float stop=pow(.5+.5*cos(coord.x*.851),3.);
       c+=beam*(.009+.106*stop)*(1.-smoothstep(.22,3.27,edge))*(.53+.471*far);
       c+=beam*far*(.021+.027*wet);
       c+=vec3(.368,.242,.114)*(1.-smoothstep(.017,.026,abs(coord.y-1.936)))*near;
    }
 }else if(k==31.){
   c=surfaceW(p-counterCentre,R,lit,f,d);
 }else if(k==30.){
    vec2 q=vec2(abs(coord.x),coord.y);
    vec2 jet=vec2(q.x-.512,abs(q.y)-.911)*vec2(1.5,1.06);
    float fan=exp(-dot(jet,jet)*2.62);
    vec2 shade=q*vec2(.892,.571);
    float stop=exp(-dot(shade,shade)*1.472);
    vec2 beam=vec2((q.x-.31-.116*q.y)*1.22,(q.y-2.02)*.464);
    float head=exp(-dot(beam,beam)*1.8)*smoothstep(.52,1.39,q.y);
    float ripple=noise(p.xz*vec2(8.,12.));
    c=col*(1.254*fan+.117)+vec3(.87,1.07,1.23)*head;
    alpha=(.282*stop+.287*fan+.254*head)*(.747+.535*ripple);
    alpha*=1.-smoothstep(53.,103.,d);
    if(alpha<.002)discard;
 }else if(k==29.){
   float grit=noise(33.*lane),fade=noise(.419*lane);
   float fleck=smoothstep(.16,.311,grit+.217*(fade-.47));
   c=col*vec3(.227,.253,.312)*(.694+.283*fade);
   c+=(lit*.318+sky*.132*f*f)*(.527+g*.618);
   c*=1.-.735*near*(1.-fleck);
 }else if(k==12.){
   // A submerged breast cuts a dark trough. Capillary rings and a
   // narrow wake move with the heading, scaled for the four ducklings.
   float ridge=0.,trough=0.,curl=0.;
   if(d<66.&&p.x> -239.&&p.x< -119.&&p.z< -663.&&p.z> -855.){
     for(int j=0;j<5;j++){
        vec4 v=birdWake[j],q=birdGlint[j];
        vec2 u=p.xz-v.xy;
        if(q.y<.004||dot(u,u)>32.)continue;
        float a=abs(dot(u,vec2(v.w,-v.z)))*q.x,b=-dot(u,v.zw)*q.x;
        float rr=length(vec2(a,b+.03));
        float distanceToWake=a-.237-.311*b;
        float r=sin(rr*23.-q.z*5.74+.38*b)*exp(-1.514*rr);
        float k=sin(24.*distanceToWake-2.14*q.z+1.21*b)*exp(-3.37*abs(distanceToWake))*
          smoothstep(-.39,.57,b)*(1.-smoothstep(1.24,3.789,b))*(.43+.61*q.w);
        float w=(r+k)*q.y;
        ridge+=pow(max(w,0.),2.);curl+=w;
        trough+=q.y*(1.-smoothstep(.09,.494,length(vec2(a,b*.657))));
     }
   }
   ${launchWater}
   float q=noise(vec2(1.71*p.x,.75*p.z+.33*time))-.5;
   q+=curl*.468;
   vec3 r=normalize(R+vec3(.083*q,.14*q+.024*sin(p.z*35.+time*4.),0.));
   c=vec3(.007,.037,.058)+reflected(r)*(.23+.21*f);
   c+=lights(lane+vec2(r.x*5.4+q,r.z*3.15))*vec3(.247,.332,.492);
   c+=col*.22*line(q,.018,.046)*near;
   if(wetGain>.001){
     vec2 st=lakeClip.xy/lakeClip.w*vec2(.5,-.5)+.5;
     vec2 ofs=vec2(.0019*q+.0007*sin(p.x*3.+p.z*6.+time*2.),(.002*sin(time*.88+p.z*19.)+.022*q));
     vec3 ref=textureLod(lakeMirror,clamp(st+ofs,.004,.996),.93).rgb;
     ref=.58*ref+.21*textureLod(lakeMirror,clamp(st-.43*ofs,.005,.995),1.29).rgb+.21*textureLod(lakeMirror,clamp(st+ofs*1.73,.005,.995),1.79).rgb;
     vec3 dark=vec3(.006,.041,.068);
     c=mix(c,dark+ref*(.375+.564*f*f)+col*(.035+.057*q),wetGain);
   }
   ${lakeBedShader}
   c*=1.-min(1.,trough)*.76;
   c+=min(1.,ridge)*vec3(.174,.312,.383);
  }else if(k==19.){
    // The path curbs compress and darken the near edge. Fine growth
    // disappears continuously with distance, leaving broad moss patches.
    float island=noise(p.xz*.273+.096*sin(p.z));
    float mossBank=.407*noise(p.zx*1.088)+.593*island;
    float crop=noise(vec2(8.531*p.x+1.361*p.z,13.296*p.z+.763*sin(p.x)));
    float grass=noise(vec2(61.*p.x+5.774*p.z,22.481*p.z));
    float fleck=mix(.48,crop*.413+grass*.587,1.-smoothstep(4.,19.,d));
    vec3 wet=mix(col*vec3(.686,.761,.687),vec3(.111,.178,.077),smoothstep(.313,.815,mossBank));
    float edge=1.-smoothstep(0.,.633,coord.y);
    c=wet*(.047+mossBank*.456+fleck*.364)*vec3(.71,.934,1.239)+vec3(.002,.006,.011);
    c+=lit*(.032+wet*.894)+sky*.063*f*f;
    c+=vec3(.031,.043,.02)*smoothstep(.646,.921,fleck)*near;
    c*=1.-.553*edge;
    c+=vec3(.012,.023,.032)*edge*smoothstep(.012,.246,coord.y);
    c+=col*.144*smoothstep(.75,1.,noise(p.xz*23.))*near;
 }else{
   float w=clamp(N.y*.5+.5,0.,1.);
   float grain=near*(g-.5);
   float shiny=k==2.?.57:k==3.?.243:.121;
   if(k==3.)col*=.82+.28*noise(vec2(.54*(p.x+p.z),98.*p.y+.125*sin(p.x)));
   if(k==4.)col*=.7+.39*noise(.64*(p.xy+p.z))+.264*grain;
   if(k==9.)col*=.73+.31*g;
   if(k==14.)col*=.617+.32*smoothstep(.25,.46,abs(fract(p.y*9.)-.5));
   c=col*(mix(vec3(.087,.057,.10),vec3(.44,.537,.788),w)+.083*grain);
   c+=sky*(.021+shiny*pow(f,2.44));
   c+=lit*(.064+col*.89)*exp(-rise*.232);
   c*=.46+.54*smoothstep(.0,.63,rise);
 }
 if(((k<7.||k==9.)||k==14.)&&p.y>=4.591&&p.y<9.73&&p.x>=-249.1&&p.x<=-159.11&&p.z>=-600.62&&p.z<=-580.99)
    c=focusW(p-counterCentre,N,V,col,c,k);
 if(rise<1.62&&(k==41.||k==31.||k==6.||k==19.||k==3.||k==4.||k==27.||k==28.||k==29.)){
   float cover=texture2D(roads,vec2((lane.x+404.5)/512.,1.-(lane.y+928.)/416.)).a;
   c*=mix(vec3(.198,.258,.425),vec3(1.),cover+(1.-cover)*smoothstep(.157,1.61,rise));
 }
 if(p.y>242.29&&p.y<246.1&&p.z< -617.&&p.z> -624.&&p.x> -174.&&p.x< -162.&&k<12.){
   // Inside the dispatch booth. Give the shade, reading lamps and the
   // recessed strip over the pigeonholes distinct pools, in local metres.
   vec3 v=p-vec3(-168.,242.42,-622.223);
   vec3 b=vec3(-.971*v.x-.238*v.z,v.y,.238*v.x-.971*v.z);
   if(abs(b.x)<4.537&&b.z<.474&&b.z> -3.277){
     vec3 bulb=vec3(2.19,1.64,-.69)-vec3(abs(b.x),b.yz);
     float pool=1./(.29+3.47*dot(bulb,bulb));
     vec3 file=vec3(mod(b.x+.554,1.107)-.554,2.574-b.y,-2.621-b.z);
     float shelf=1.56/(1.+6.92*dot(file,file));
     vec3 task=vec3(.15,2.34,-.458)-b;
     float work=1.86/(1.+1.118*dot(task,task));
     vec3 q=vec3(1.,.55,.222)*(pool+shelf+work);
     float gloss=pow(max(dot(reflect(-V,N),normalize(task)),0.),18.);
     c+=col*q*(.371+.477*max(dot(N,normalize(task)),0.));
     c+=q*(.004+.079*gloss);
     if(b.y>1.08&&b.y<1.126)c*=.616+.384*smoothstep(.008,.188,abs(abs(b.x)-1.478));
   }
 }
 float highView=smoothstep(104.,244.,cameraPosition.y);
 float fog=1.-exp(-max(.0,d-9.)*mix(.000645,.000386,highView));
 c*=1.+.079*highView;
 vec3 haze=mix(vec3(.041,.048,.098),vec3(.089,.071,.132),smoothstep(2.,161.,p.y));
 // Keep coloured signals and window lights legible from the observation deck.
 if(k==13.||k==18.)fog*=.6;
 gl_FragColor=vec4(mix(c,haze,fog),alpha);
}`;

import * as T from 'three';
import {gardenFloor,gardenX,gardenZ,benchX,benchZ} from './meridian-grid.js';
import {meridian as towerDatum} from './layout.js';
import {outerShadow} from './horizon.js';
import {apartments} from './apartments.js';
import {curtainWall} from './patina.js';
import {meridianGlass,roomsTexture} from './meridian-glass.js';
import {streetIllumination} from './lamplight.js';
import {atmosphere} from './light.js';
const attributes=`
varying vec2 detailUV;
varying vec3 diffuseBase,positionWorld,faceWorld;
varying vec2 spec;
`;
export const vertexSurface=attributes+`
#include <common>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
attribute vec3 tint;
attribute vec2 style;
void main(){
  vec4 local=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
    local=instanceMatrix*local;
    n=mat3(instanceMatrix)*normal;
  #endif
  vec4 worldPosition=modelMatrix*local;
  positionWorld=worldPosition.xyz;faceWorld=normalize(mat3(modelMatrix)*n);
  vec3 transformedNormal=normalize(mat3(viewMatrix)*faceWorld);
  diffuseBase=tint;
  #ifdef USE_INSTANCING_COLOR
    diffuseBase*=instanceColor;
  #endif
  detailUV=uv;spec=style;
  gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #include <shadowmap_vertex>
  #include <logdepthbuf_vertex>
}
`;
export const surfaceLib=`
uniform sampler2D floodLayer;
#ifdef LINN_REACH
uniform sampler2D northPath,grainMap;
#endif
float stonenoise(vec2 q){
 vec2 a=floor(q),u=fract(q);u=u*u*(3.-2.*u);
   #ifdef LINN_REACH
  // Smooth interpolation on a periodic random lattice. No anisotropic
  // derivatives on sub-pixel gravel and no per-fragment hash expansion.
  return textureLod(grainMap,(mod(a,1024.)+.5+u)*(.0009765625),0.).r;
  #else
  return mix(mix(h1(a),h1(a+vec2(1.,0.)),u.x),mix(h1(a+vec2(0.,1.)),h1(a+1.),u.x),u.y);
  #endif
}
float riverNoise(vec2 p){
 return .61*stonenoise(p)+.267*stonenoise(p*2.393+1.7)+.123*stonenoise(p*5.123-7.11);
}
float innerBox(vec2 f,vec2 lo,vec2 hi,vec2 aa){
 vec2 q=smoothstep(lo-aa,lo+aa,f)*(1.-smoothstep(hi-aa,hi+aa,f));return q.x*q.y;
}
float sheen(vec3 a,vec3 b,vec3 n,float v){
 vec3 u=normalize(a+b);return pow(sat(dot(n,u)),v);
}
vec3 flashProfile(vec3 p,vec3 n){
 return airFlash*(n.y*.5+.6);
}
float fline(float a,float aa,float f){
 return 1.-smoothstep(a-aa,a+aa,abs(f));
}
vec3 finishAir(vec3 color,float d,vec3 p,vec3 cam,vec3 v){
 return aerial(color,-v,d,.5*(p.y+cam.y));
}
`;
const stem=attributes+atmosphere+surfaceLib+streetIllumination+outerShadow+apartments+curtainWall+meridianGlass+`
#include <common>
#include <packing>
#include <shadowmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
uniform bool receiveShadow;
#include <shadowmask_pars_fragment>
vec3 facade(vec3 al,vec3 n,vec3 v,float d,vec3 p,float seed,vec3 diffuse,float sh,float h){
  bool amber=abs(h-23.)<.5;
  bool small=abs(h-33.)<.5;
  float top=1.-step(.74,abs(n.y));
  float yy=amber?3.96:small?3.265:3.525+.57*fract(seed*7.923);
  float wide=amber?1.788:small?2.991:1.33+.652*fract(seed*63.413);
  float mode=floor(fract(seed*39.17)*4.);
  vec2 c=vec2(detailUV.x/wide,p.y/yy-.837);
  vec2 f=fract(c),addr=floor(c),aa=min(vec2(.428),fwidth(c)*.73+.001);
  float vert=mode==1.? .069:mode==2.?.105:.027;
  vec2 lo=small?vec2(.204,.201):vec2(amber?.037:vert,.124+.104*step(mode,.1));
  vec2 hi=small?vec2(.759,.865):vec2(1.-lo.x,.939-.061*step(1.81,mode));
  float win=innerBox(f,lo,hi,aa)*top;
  float layer=h1(vec2(addr.y+seed,seed*47.251));
  float section=h1(vec2(floor((addr.x+.031)*.33334),addr.y)*.9617+seed*38.17);
  float k=h1(addr+seed);
  float section2=h1(floor(addr*vec2(.248,.323))+seed*3.17);
  float work=fract(seed*78.393);
  // Quantise the household key before sampling a virtual room.
  float rowKey=mod(floor(seed*23.+.49)+addr.x*599.+addr.y*309.,1024.);
  float live=.253+.211*section2+.128*work+.203*layer;
  float eve=1.-.22*s01(1244.,1366.,mod(timeLocal,1440.));
  eve*=mix(.52,1.,s01(292.,409.,mod(timeLocal,1440.))+.48*(1.-s01(1.,71.,mod(timeLocal,1440.))));
  float lit=s01(.835,.984,(.448*section+.312*k+.24*layer)+.48*live*eve);
  if(small)lit=homeLife(rowKey);
  float frame=innerBox(f,lo-vec2(.018,.019),hi+vec2(.018,.016),aa);
  float reveal=clamp(frame-win,.0,1.);
  float louvre=innerBox(f,vec2(.0,.011),vec2(1.,.049),aa);
  vec3 R=reflect(-v,n);
  float tone=smoothstep(-.117,.378,R.y);
  float y=sin(addr.x*15.362+seed*84.)*.021;
  vec3 band=skyDiffuse(normalize(vec3(R.x,R.y+y,R.z)));
  float refl=(.066+.39*pow(1.-max(0.,dot(v,n)),3.))*(.64+.47*layer);
  vec3 pane=mix(vec3(.021,.025,.027),band,tone)*refl;
  pane+=sunlight*pow(sat(dot(R,sunDir)),177.)*sh*.68;
  pane+=al*diffuse*(.204+.29*section2);
  pane*=.743+.48*k;
  vec3 C=mix(vec3(1.,.591,.31),vec3(1.,.839,.652),section);
  if(work>.59&&section<.578&&!amber)C=mix(C,vec3(.54,.774,1.),.74);
  if(amber)C*=vec3(1.64,1.177,.867);
  vec2 u=(f-lo)/(hi-lo);
  float inside=innerBox(u,vec2(.072,.626+.209*k),vec2(.92,.88),aa);
  float slats=sin(15.*f.y+section*6.17)*.041;
  float desk=1.-.576*step(k,.431)*(1.-smoothstep(.16,.319,u.y));
  float duct=.581+.217*section+.21*layer;
  float rooms=(.266+.514*section+.373*layer+slats+inside*1.4)*desk*duct;
  pane+=C*lit*(.016+.403*lamps)*max(.019,rooms)*(.336+k*k*.681);
  // Light-weight distant blocks retain a shaded reveal at the sides and
  // a pale sill. Only resolve the room while there is enough screen area.
  if(d<155.&&win>.01){
     vec2 slope=vec2(dot(v,cross(n,vec3(0.,1.,0.))),v.y)/max(dot(n,v),.16);
     vec2 back=f-slope*.154/vec2(wide,yy);
     float cut=innerBox(back,lo,hi,aa);
     vec2 insideUV=(back-lo)/(hi-lo);
     vec3 interior=small?townRoom(insideUV,v,n,1024.+1024.*mod(addr.x*5.+addr.y+floor(seed*.7+.33),6.)+rowKey,d):
        galleryInterior(v,n,c,section*17.36,yy,wide,halfDay,lamps*lit,C,k);
     vec3 glassLayer=interior+band*refl*.831+sunlight*pow(sat(dot(R,sunDir)),171.)*sh*.36;
     pane=mix(pane,mix(al*diffuse*.372,glassLayer,cut),1.-s01(68.,155.,d));
  }
  vec3 shell=diffuse*al*(.814+.206*section2)*(.84+.206*layer)*(1.-.65*louvre);
  shell=mix(shell,vec3(.021,.021,.027)*diffuse,reveal);
  float sill=s01(.094,.024,abs(f.y-.952));
  shell+=.361*diffuse*al*sill;
  shell+=diffuse*al*innerBox(f,vec2(lo.x-.031,lo.y-.033),vec2(hi.x+.031,lo.y-.011),aa)*.54;
  float fade=s01(1200.,4261.,d);
  win=mix(win,(hi.x-lo.x)*(hi.y-lo.y),fade);
  vec3 aura=al*(.114+.854*s01(166.,8.,p.y))*lamps*(amber?.873:.32);
  if(amber){
     pane*=vec3(1.,.728,.49);pane+=aura*.743;
     shell+=aura;
  }
  return mix(shell,pane,win);
}
void main(){
  #include <logdepthbuf_fragment>
  #if defined(LINN_BATCH) || defined(LINN_WINDOW) || defined(LINN_GROUND)
  #define LINN_SMALL 1
  #endif
  #ifdef LINN_GROUND
    const float m=28.;
    float seed=spec.y;
  #else
    float m=floor(spec.x+.5),seed=spec.y;
  #endif
  vec3 P=positionWorld;
  // A mirror camera below sea level must not reflect the underside
  // of the submerged shelf in front of the sky or the sunlit bluffs.
  if(cameraPosition.y<0.&&P.y<0.&&P.z< -2350.)discard;
  vec3 N=normalize(faceWorld);
  if(!gl_FrontFacing)N=-N;
  float d=length(cameraPosition-P);
  vec3 V=normalize(cameraPosition-P);
  vec3 R=reflect(-V,N);
  float fres=pow(1.-sat(dot(N,V)),4.);
  float bright=sat(dot(N,ray));
  float sh=1.;
  #ifdef USE_SHADOWMAP
    if(bright>0.&&cameraPosition.y>=0.)sh=getShadowMask();
  #endif
  vec3 room112=P-vec3(${gardenX.toFixed(3)},${gardenFloor.toFixed(3)},${gardenZ.toFixed(3)});
  bool inGarden=room112.y>=-.036&&room112.y<8.032&&abs(room112.x)<9.913&&room112.z>-.008&&room112.z<8.018;
  float contact=exposureToSky(P);
  if(bright>0.&&d>48.)sh=mix(sh,broad(P,N,bright),s01(52.,86.,d));
  float height=N.y*.5+.5;
  vec3 indirect=ambient*(.095+.224*height)*contact;
  #ifdef LINN_REACH
  sh*=skyShade(P.xz);
  #endif
  vec3 direct=sunlight*(.31831*bright)*sh;
  vec3 a=diffuseBase,emit=vec3(0.);
  float alpha=1.;
  vec3 shade=indirect+direct+flashProfile(P,N);
  vec2 uv=detailUV;
  vec3 c=vec3(0.);
  #if !defined(LINN_BATCH) && !defined(LINN_GROUND)
  if(m>=75.&&m<=78.){
     c=meridianWindow(P,N,V,shade,sh,d,seed,m,alpha);
  }else if(m==79.){
     c=brushedSteel(a,N,V,sh,shade);
  }else
  #endif
  if(m==80.){
     // Neutral laminated panels behind the Formia balconies.
     c=skyInGlass(R,1.255)*vec3(.468,.526,.6)+vec3(.019,.038,.054)*(.38+.55*halfDay);
     float residential=s01(7.34,13.,P.y);
     alpha=.082+.039*halfDay+.207*fres+residential*(.022+.031*halfDay);
  }else if(m==35.){
     c=skyDiffuse(R)*.723+vec3(.036,.068,.083)*(.297+.838*halfDay);
     alpha=.029+.183*fres;
     // The garden's inner sill sits behind one uninterrupted, double-height
     // pane. At a distance the glass conceals the small plants as they cull.
     if(abs(room112.z-8.0205)<.022&&abs(room112.x)<9.92&&room112.y>0.&&room112.y<8.032){
        float film=s01(9.,35.,d);
        float farPane=s01(126.,202.,d);
        vec3 reflection=skyInGlass(R,.79+1.17*s01(285.,1405.,d));
        float x=abs(room112.x);
        float shadowLine=s01(2.,2.36,x)*(1.-s01(8.32,8.61,x));
        float opening=s01(.29,.918,room112.y)*(1.-s01(6.311,7.94,room112.y));
        float shade=.26+.71*exp(-abs(room112.y-4.27)*.637);
        vec3 seatLight=vec3(.292,.147,.065)*shade*lamps*opening*(.66+.32*shadowLine);
        vec3 gardenDay=vec3(.017,.024,.031)*(.27+.83*halfDay);
        c=mix(c,reflection*vec3(.161,.181,.214)+gardenDay+seatLight*farPane,film);
        alpha=mix(alpha,.167+.218*halfDay+.187*fres,film);
        alpha=mix(alpha,.837+.114*halfDay,farPane);
     }
     // At street scale the observation room is a strip of reflective glass.
     // Inside it, retain the transparent anti-glare view out to the horizon.
     if(P.y>${(towerDatum.lounge-.5).toFixed(2)}&&P.y<${(towerDatum.roof-.5).toFixed(2)}){
        float outer=s01(62.,179.,d);
        vec3 upper=skyInGlass(R,mix(1.34,2.451,s01(108.,842.,d)));
        float line=P.y-${towerDatum.lounge.toFixed(2)};
        float rim=.71+.29*s01(.2,2.21,line)*s01(10.11,7.494,line);
        c=mix(c,(upper*vec3(.18,.242,.306)+vec3(.016,.041,.069)*halfDay+vec3(.017,.016,.024)*lamps)*rim,outer);
        // The gallery reads as a lantern from across the water. No veil over the view out.
         float hr=mod(timeLocal,1440.);
         float bright=.5+.5*s01(314.,447.,hr)*(1.-s01(1221.,1378.,hr));
         c+=outer*lamps*bright*vec3(.369,.192,.062)*(.3+.7*s01(2.,6.,line));
         alpha=mix(alpha,.374+.356*fres,outer);
     }
  #ifndef LINN_SMALL
  }else if(m>=40.&&m<48.){
     c=riverOffice(a,P,N,V,d,seed,m,shade,sh);
     // Soft light behind the topmost glass. No illuminated outline.
     if(m==40.&&P.y>592.&&abs(P.x+350.)<26.&&abs(P.z+1180.)<25.){
        float window=s01(.08,.19,fract((P.y-3.39)/4.))*(1.-s01(.81,.92,fract((P.y-3.39)/4.)));
        float fade=s01(270.,910.,d);
        c+=vec3(.111,.071,.042)*lamps*(.454+.546*halfDay)*mix(window,.623,fade)*s01(592.,618.,P.y);
     }
  }else if(m>=48.&&m<=50.){
     c=facadeMetal(a,P,N,V,d,seed,m,shade,sh);
  #endif
  }else if(m==36.){
     // Blackened iron. Tiny changes in roughness catch a trace of sky
     // and warm bank light on the bevel without outlining the silhouette.
     vec2 pewter=vec2(P.x+P.z*.579,P.y-P.z*.656);
     float wear=stonenoise(pewter*307.),flake=stonenoise(pewter*111.);
     float patina=s01(.576,.856,.62*wear+.38*flake)*s01(12.,1.36,d);
     float dew=(.0032+.047*fres)*(.39+.75*wear+.651*wet);
     c=a*shade*(.523+.729*flake);
     c+=skyDiffuse(R)*dew+.08*sunlight*sheen(V,ray,N,43.)*sh;
     c+=vec3(.027,.019,.009)*patina*(.36+.61*halfDay)*(.24+.76*sat(N.y));
     c+=vec3(.265,.148,.069)*lamps*dew*pow(sat(R.y*.53+.47),3.);
  #ifndef LINN_SMALL
  }else if(m==34.){
     float r=riverNoise(P.xz*.093+wavePhase*.071);
     c=mix(a*shade*.72,skyDiffuse(normalize(R+vec3(0.,(r-.5)*.317,0.)))*.659,.46+.52*fres);
     c+=sunlight*pow(sat(dot(R,sunDir)),97.)*.616;
  }else if(m==32.){
     vec2 p=fract(uv);
     vec3 interior=townRoom(p,V,N,seed,d);
     c=interior+(.047+.413*fres)*skyDiffuse(R);
     c+=sunlight*pow(sat(dot(R,sunDir)),203.)*sh*.683;
  }else if(m==22.||m==23.||m==33.){
     c=facade(a,N,V,d,P,seed,shade,sh,m);
  #endif
  }else if(m==72.){
     // A small pool below each pendant and the reflected light that reaches
     // its table, the folded curtains, the plaster and the neighbouring jamb.
     vec3 local=vec3(uv,24.*(spec.x-72.));
     float side=1.-.47*smoothstep(0.,1.75,local.y);
     float core=dot(local,local);
     float wash=side*(.077+1.63/(1.06+core)+.286*exp2(-core*.69));
     float hour=openShop(seed)*(.12+1.14*lamps);
     float edge=.79+.21*sat(1.-abs(local.y)*.35);
     vec3 lampWarmth=vec3(1.,.59,.291);
     if(P.y>300.&&P.y<346.){
        float warm=fract(seed*.3571);
        lampWarmth=mix(vec3(1.,.523,.249),vec3(1.,.774,.527),warm);
     }
     c=a*edge*(.9*shade+hour*wash*lampWarmth);
     c+=.024*hour*wash*vec3(1.,.69,.363);
  }else if(m==61.){
     // Interior lime wash. Very little relief, no masonry, no rain film.
     vec2 plane=vec2(P.x*.814+P.z*.524,P.y+.362*P.z);
     float tint=riverNoise(plane*1.412)-.5;
     float sand=riverNoise(plane*19.73)-.5;
     c=a*(shade*.842+ambient*.123)*(.976+.038*tint+.019*sand);
  }else if(m==60.){
     float lit=openShop(seed);
     c=a*(.014+.186*shade+lit*(.374+1.421*lamps));
  }else if(m==2.||m==20.||m==29.){
     float on=.328+1.411*lamps;
     if(m==2.&&abs(P.y-${(towerDatum.lounge-1.61).toFixed(2)})<1.34&&max(abs(P.x+350.),abs(P.z+1180.))<33.){
        float t=mod(timeLocal,1440.);
        on*=.5+.5*s01(314.,447.,t)*(1.-s01(1221.,1378.,t));
     }
     if(m==29.)on= .016+4.417*pow(sat(cos(3.083*wavePhase+seed*9.023)),17.);
     if(m==20.)on=.704+1.75*lamps;
     c=a*on+shade*a*.19;
  }else if(m==13.||m==30.||m==14.){
     c=(.31+.663*halfDay)*a*.63+skyDiffuse(R)*(.32+.86*fres);
     alpha=clamp(.102+.754*fres+.032*halfDay,.1,.85);
     if(m==14.)alpha=.42;
  }else if(m==1.){
     c=a*(.034+.716*shade)+skyDiffuse(R)*(.133+.456*fres);
     c+=sunlight*pow(sat(dot(R,sunDir)),162.)*sh*.726;
  }else{
     #ifndef LINN_SMALL
     float light=1.;
     if(m==17.||m==73.||m==25.||m==4.||m==24.||m==27.||m==16.){
       bool brick=m==17.||m==73.;
       bool plaster=m==25.;
       bool clad=m==27.||m==16.;
       vec2 spans=brick?vec2(.301,.11):clad?vec2(.319,.167):plaster?vec2(.93,.433):m==24.?vec2(1.044,.656):vec2(.747,.534);
       vec2 cell=uv/spans;
       cell.x+=.5*mod(floor(cell.y),2.);
       vec2 delta=fwidth(uv)/spans;
       float nearMix=1.-s01(.14,.79,max(delta.x,delta.y));
       vec2 id=floor(cell),creep=fract(cell);
       vec2 aa=min(delta*.67+.001,vec2(.268));
       vec2 gap=(brick?.0048:clad?.0038:plaster?.0062:.0046)/spans;
       float slab=innerBox(creep,gap,1.-gap,aa);
       float split=1.-innerBox(creep,gap*1.77,1.-gap*1.77,aa);
       float stone=h1(id);
       a*=mix(1.,.824+stone*.31,nearMix);
       if(brick)a=mix(a,vec3(.509,.417,.329),(1.-slab)*nearMix*.49);
       else a*=1.-(.61*(1.-slab)-.186*(split-(1.-slab)))*nearMix;
       if(d<126.){
          float n=stonenoise(uv*17.15);
          a*=.898+.209*n-.074*abs(sin(uv.y*7.+.0442*uv.x+n));
       }
     }
     if(m==73.||m==74.){
        // Daylight enters through the two arches. A broad amber return
        // comes from the cornice, and moving glints from the river below.
        float edge=max(0.,seed-abs(uv.y));
        float reach=exp(-edge*.346);
        float drift=.47*wavePhase;
        float wash=riverNoise(vec2(uv.x*.28+drift*.19,uv.y*1.78-.16*drift));
        float glint=riverNoise(vec2(uv.x*.49+.38*wash,uv.y*3.11+.41*drift+wash));
        float flicker=.25+.63*wash+.69*smoothstep(.57,.86,glint);
        vec3 sunwash=ambient*.225+sunlight*vec3(.227,.192,.123);
        shade+=sunwash*(.14+.93*reach)*(.58+.46*flicker);
        shade+=vec3(1.,.542,.207)*lamps*(.034+.721*reach+.105*flicker);
        if(m==74.)a*=.8+.2*riverNoise(uv*18.);
     }
     if(m>=64.&&m<=69.||m==71.){
       // Address each brick in the frame of its street. This keeps the
       // courses continuous through the bend without stretching a map.
       bool sett=m==68.;
       bool old=m==65.;
       bool red=m==69.;
       float noise=riverNoise(P.xz*.723);
       if(red){
          float grains=stonenoise(P.xz*54.);
          a*=.796+.39*noise+(.44*grains-.174)*(1.-s01(5.,41.,d));
       }else{
          vec2 pitch=sett?vec2(.138,.094):old?vec2(.241,.119):
                     m==64.||m==71.?vec2(1.131,.369):m==67.?vec2(.6,1.2):vec2(.532,.436);
          vec2 cell=uv/pitch;
          vec2 id=floor(cell),grid=fract(cell),delta=fwidth(uv)/pitch;
          if(old){
             vec2 axis=mat2(.7071,.7071,-.7071,.7071)*uv/.119;
             vec2 key=floor(axis);
             float r=mod(key.x-key.y,4.);
             bool along=r<2.;
             vec2 a0=along?vec2(r,0.):vec2(0.,3.-r);
             id=key-a0;
             pitch=along?vec2(.238,.119):vec2(.119,.238);
             grid=(fract(axis)+a0)*(.119/pitch);
             delta=fwidth(axis)*(.119/pitch);
          }else if(m!=67.){
             cell.x+=.5*mod(floor(cell.y),2.);
             id=floor(cell);grid=fract(cell);
          }
          float grain=h1(id+18.31);
          float seam=sett?.0057:old?.0034:m==64.?.0081:m==67.?.0038:.0042;
          vec2 aa=min(.283*vec2(1.),delta*.516+.001);
          vec2 gap=seam/pitch;
          float face=innerBox(grid,gap,1.-gap,aa);
          float cut=1.-innerBox(grid,gap*1.923,1.-gap*1.923,aa);
          float fade=1.-s01(.29,.948,max(delta.x,delta.y));
          float speckle=stonenoise(P.xz*48.);
          float pigment=(grain-.47)*(sett?.384:old?.271:m==67.?.086:.171);
          a*=1.+.096*(noise-.5)+fade*(pigment+.131*(speckle-.445));
          if(old)a.r*=1.+fade*.142*(h1(id+16.474)-.518);
          a*=1.+fade*(.172*(cut+face-1.)-(m==64.?.694:.519)*(1.-face));
       }
     }
     if(m==71.&&d<82.){
        vec2 onWall=P.xz+P.y*vec2(.622,.117);
        float fuzz=riverNoise(onWall*6.132);
        float grain=stonenoise(onWall*57.);
        float bloom=.21*grain+.5*fuzz+.29*stonenoise(P.xz*1.46);
        float moss=s01(.382,.644,bloom+.231*(1.-P.y));
        float edge=1.-s01(.601,1.411,P.y+fuzz*.366);
        a=mix(a*(1.-edge*.134),vec3(.102,.113,.033)*(.451+grain),moss*edge*.846);
     }
     if(m==70.&&d<87.){
        // Narrow fissures follow the growing axis of the trunk.
        float bark=stonenoise(P.xz*7.723+P.y*.227);
        float flake=stonenoise(P.xz*31.73+bark*1.274+P.y*.331);
        float fissure=stonenoise(P.xz*45.4+bark+P.y*1.949);
        a*=mix(1.,.648+.366*bark+.48*flake+.29*s01(.726,.921,fissure)-.199*s01(.301,.161,flake),s01(87.,12.,d));
     }
     if(m==51.){
        float n=riverNoise(P.xz*vec2(.459,.381));
        float specks=stonenoise(uv*24.235);
        a*=.712+.483*n+(.366*specks-.16)*(1.-s01(11.,109.,d));
        float polish=pow(sat(dot(R,ray)),156.)*sh;
        shade+=.6*polish*sunlight*wet;
     }
     #endif
     if(m==5.){
       float grain=stonenoise(uv*vec2(2.,107.)+4.*stonenoise(uv*.81));
       a*=.712+.448*grain+.157*sin(uv.y*72.+.553*grain);
     }
     #if !defined(LINN_BATCH) && !defined(LINN_WINDOW)
     if(m==63.){
       // The tips disappear first at a distance, leaving mottled fields.
       float straw=stonenoise(P.xz*11.1);
       float bed=riverNoise(P.xz*.39);
       float fieldTint=riverNoise(P.xz*.07);
       a*=.468+.487*fieldTint+.38*bed+.21*straw;
       shade=mix(shade,ambient*.262+sunlight*.202*max(.2,ray.y)+.288*airFlash,.688);
     }
     if(m==62.){
       // Well drained metalled farm tracks, flecks of pale shell in the gravel.
       float soil=riverNoise(P.xz*.88);
       float sand=stonenoise(P.xz*53.+1.93*soil);
       float cob=stonenoise(P.xz*17.9+vec2(53.,-7.));
       float water=wet*s01(.47,.16,soil);
       a*=.67+.544*soil;
       a*=mix(1.,.572+.667*sand+.214*cob,s01(67.,6.,d));
       a+=vec3(.139,.118,.083)*s01(.74,.981,cob)*s01(52.,10.,d);
       a*=1.-.48*water;
       shade+=skyDiffuse(R)*.221*water;
     }
     if(m==28.){
       float fieldsA=riverNoise(P.xz*.0366);
       float field=stonenoise(mat2(.00373,.0017,-.0017,.00373)*P.xz);
       // River grassland: sinuous depressions and patches of tawny rushes
       // at several different scales, without a repeating parcel texture.
       vec2 warp=vec2(field-.5,fieldsA-.5);
       vec2 plain=mat2(.758,.652,-.652,.758)*P.xz;
       float basin=riverNoise(plain*vec2(.00119,.00194)+warp*vec2(.55,.132));
       float silt=s01(.441,.302,basin+.033*field)*s01(473.,1320.,d);
       float dry=s01(.517,.786,basin)*s01(624.,1780.,d);
       a*=mix(vec3(1.),vec3(.416,.691,.642),silt);
       a*=mix(vec3(1.),vec3(1.29,1.117,.837),dry);
       a*=.553+.381*fieldsA+.573*field;
       vec2 loc=(P.xz+vec2(4096.,5120.))*.0001220703125;
       vec3 belt=texture2D(floodLayer,loc).rgb;
       float coast=s01(0.,.068,min(min(loc.x,loc.y),min(1.-loc.x,1.-loc.y)));
       float hay=(belt.r*2.-1.003922)*coast;
       // Managed islands of hay and the dark edges of coppices are fixed
       // in world space so the plan reads the same from the bank and tower.
       vec3 tinge=hay<0.?vec3(.331,.692,.794):vec3(1.801,1.273,.796);
       a*=mix(vec3(1.),tinge,abs(hay));
       float shadeGrass=coast*s01(.006,.88,belt.g);
       a*=mix(vec3(1.),vec3(.294,.468,.47),shadeGrass);
       float lane=coast*s01(.018,.733,belt.b);
       a=mix(a,vec3(.358,.298,.194)*(.813+.296*fieldsA),lane*.82);
       // Dark wet reeds below grass, pale sand where water reaches the turf.
       float marsh=s01(3.069,.447,P.y+.647*(fieldsA-.5));
       a=mix(a,a*vec3(.423,.674,.557),marsh);
       a=mix(a,vec3(.421,.376,.196)*(.713+.427*fieldsA),s01(.926,.077,P.y));
       float grain0=stonenoise(P.xz*1.13+vec2(2.,-3.));
       float tufts=riverNoise(P.xz*5.93);
       float patches=s01(.132,.748,grain0)*s01(380.,17.,d);
       float variation=mix(fieldsA,tufts,s01(94.,12.,d));
       a*=mix(1.,.646+.753*variation,s01(607.,47.,d));
       a*=mix(vec3(.761,.918,.682),vec3(1.043,1.081,.891),patches);
       a=mix(a,a*vec3(.688,.739,.662),s01(.117,.818,variation)*s01(54.,2.,d));
       a=mix(a,a*vec3(1.333,1.017,.747),s01(.496,.838,field)*.61);
       #if !defined(LINN_REACH) || defined(LINN_GROUND)
       if(P.z< -3100.){
          float onCoast=s01(-3100.,-3690.,P.z);
          #ifdef LINN_MEADOW
          float tide=P.y+.239*(fieldsA-.493)+.173*(grain0-.51);
          float streamers=riverNoise(P.xz*vec2(.049,.156)+.697*fieldsA+vec2(.031*P.z,.052*P.x));
          float stands=s01(.19,.881,.671*field+.349*variation+.271*streamers+.25*(basin-.52));
          vec3 dune=mix(vec3(.017,.092,.053),vec3(.325,.371,.083),stands);
          dune*=.762+.423*streamers;
          dune=mix(dune,dune*vec3(.437,.804,.916),s01(.176,.711,.917*streamers+.773*wet-.284*fieldsA)*.59);
          float canopy=s01(.245,.731,variation+.438*(grain0-.5));
          float driftGrass=s01(.367,.636,.63*fieldsA+.29*field+.25*tufts);
          dune*=mix(vec3(.466,.661,.498),vec3(1.089,1.047,.819),driftGrass);
          dune*=.469+.253*grain0+.146*tufts+.249*canopy;
          dune*=mix(.62,1.,s01(12.,54.,d));
          // Coherent streaks travel through the shorter grass beyond the
          // mesh LOD. The same phase and heading bend the close seed heads.
          float gust=.5+.32*sin(P.x*.456+P.z*.218-wavePhase*1.349+1.73*fieldsA)+.18*sin(.189*P.x+P.z*.286-.843*wavePhase);
          dune*=1.+.109*(gust-.538)*s01(247.,58.,d)*min(wind*.498,1.23);
          float crumbs=stonenoise(P.xz*33.27+tufts);
          dune*=mix(1.,.679+.358*crumbs+.25*tufts+.047*sin(.22*P.x+.13*P.z),s01(19.,3.,d));
          dune*=mix(vec3(1.),vec3(.396,.619,.647),.681*silt+.577*shadeGrass);
          vec3 pale=vec3(.617,.518,.33)*(.662+.587*fieldsA+.217*grain0);
          vec3 ochre=vec3(.348,.269,.176)*(.509+.644*fieldsA+.227*tufts);
          float wetlands=s01(.421,.965,field+.253*(grain0-.5)+.284*fieldsA);
          vec3 shore=mix(pale,ochre,s01(.73,.22,tide));
          float sandNoise=stonenoise(P.xz*vec2(18.04,22.8)+.328*grain0);
          float ribbons=riverNoise(P.xz*vec2(2.17,7.37)+.611*fieldsA+.091*grain0);
          float salt=s01(.587,.886,.716*sandNoise+.251*ribbons+.221*tufts);
          float wrack=riverNoise(P.xz*vec2(.441,.764)+vec2(.112,.261)*grain0);
          float raised=s01(.329,.801,.747*wrack+.403*grain0);
          float flecks=stonenoise(P.xz*vec2(103.2,77.93)+.61*tufts);
          float sift=stonenoise(P.xz*vec2(278.1,201.2));
          float close=s01(19.,2.8,d);
          float seam=cos(P.y*38.18+3.41*wrack+1.734*grain0+.881*ribbons);
          float wetEdge=s01(.277,.013,tide+.091*(tufts-.41));
          float saltLine=s01(.639,.191,abs(P.y-.38)*3.41+.18*sandNoise);
          shore*=mix(1.,.608+.217*sandNoise+.335*ribbons+.092*salt+.167*wrack,s01(61.,3.,d));
          shore*=mix(1.,.51+.434*flecks+.252*sift+.139*sandNoise+.1*ribbons+.057*seam,close);
          shore*=1.-.287*raised*saltLine;
          shore=mix(shore,shore*vec3(.411,.532,.581),.724*wetEdge);
          float wetShine=s01(.164,-.027,P.y+.044*(wrack-.343));
          vec3 glisten=mix(vec3(.168,.573,.691),vec3(.899,.966,1.),.221*tufts+.416*wrack);
          shore=mix(shore,glisten*(.86+.144*sandNoise),wetShine*(.144+.612*fres));
          shade+=skyDiffuse(R)*(.052+.201*fres)*wetEdge;
          shade+=sunlight*sh*sheen(V,ray,N,64.)*wetEdge*.4;
          float grasses=s01(.497,.961,tide*.657+.382*fieldsA+.529*(wetlands-.514));
          vec3 earth=mix(shore,dune,grasses);
          float islands=s01(-5391.,-7124.,P.z);
          vec3 farTint=vec3(.037,.076,.128)*(.769+.517*field+.638*basin);
          float belts=s01(.32,.72,.452*field+.548*basin);
          farTint+=vec3(.111,.135,.126)*s01(17.,59.,P.y+13.7*basin)*(.273+.877*belts);
          farTint+=vec3(.08,.093,.067)*s01(6.,.87,abs(P.y-3.));
          earth=mix(earth,farTint,islands);
          a=mix(a,earth,onCoast);
          #else
          float beach=s01(13.2,2.21,P.y+2.67*(field-.5));
          float fan=riverNoise(P.xz*.077+vec2(1.643,.92));
          float stones=riverNoise(P.xz*2.383+P.y*vec2(.71,.62));
          vec3 grit=mix(vec3(.296,.214,.177),vec3(.494,.408,.329),s01(.127,.799,fan));
          grit*=.62+.73*stones+.182*grain0;
          grit*=1.-.548*s01(.56,.791,.603*stones+.296*tufts+.347*(1.-fan));
          grit*=vec3(.939,.971,.966)+.112*sin(.427*P.x+.251*P.z+6.37*fan);
           float fleck=stonenoise(P.xz*36.4+.93*fan)+.176*stonenoise(P.xz*68.704);
           grit*=mix(1.,.488+.867*fleck,s01(79.,18.,d));
          float layer=riverNoise(P.xz*.116+vec2(.038,1.001)*P.y*.61);
          vec2 fault=vec2(P.z+.38*P.x,P.y-.128*P.x+.137*P.z);
           float erosion=riverNoise(fault*vec2(1.427,3.37)+vec2(layer,fieldsA)*.47);
           vec3 rock=mix(vec3(.082,.059,.043),vec3(.214,.166,.111),s01(.18,.833,erosion));
           rock*=.58+.516*layer+.25*grain0+.263*riverNoise(P.xy*4.45);
          float steep=s01(.926,.497,N.y+.238*(fieldsA-.5));
          float cliffTop=s01(494.,177.,length(P.xz-vec2(-2826.,-3931.)))*s01(-2350.,-2691.,P.x);
          a=mix(a,vec3(.183,.143,.081)*(.462+.751*fieldsA+.514*grain0),cliffTop*.832);
          a*=1.-.213*cliffTop*s01(.327,.836,layer+.131*field);
          a=mix(a,grit*(.763+.213*grain0+.19*tufts),beach*onCoast);
          a=mix(a,rock,steep*onCoast);
          a*=1.-.33*onCoast*s01(1.666,.21,P.y+fieldsA*.411);
          // On the other side, pale strata rather than a crown of mountains.
          float cliff=s01(-5638.,-6622.,P.z)*s01(-8817.,-7837.,P.z);
          float flint=s01(.492,.706,fieldsA*.417+layer*.293+.337*field+.286*(1.-N.y));
          vec3 pale=mix(vec3(.784,.843,.906),vec3(.241,.296,.357),flint);
          a=mix(a,pale*(.81+.273*fieldsA),cliff);
          #endif
       }
       #ifdef LINN_REACH
       if(P.z< -1826.){
          float alluvium=s01(-1833.,-1933.,P.z)*s01(-4260.,-3760.,P.z)*s01(-1685.,-1380.,P.x)*s01(198.,-179.,P.x);
          float stormshore=s01(-2937.,-3280.,P.x)*s01(-3550.,-3921.,P.z);
          float change=stonenoise(vec2(dot(P.xz,vec2(.45,.29)),P.y*3.1+fieldsA*.937));
          vec3 lava=mix(vec3(.029,.032,.044),vec3(.137,.107,.083),s01(.284,.762,.476*grain0+.387*change+.237*fieldsA));
          float scree=s01(2.93,.49,P.y+.51*fieldsA+.712*(field-.728)+.411*(grain0-.51));
          float bankGrit=riverNoise(mat2(.16,-.172,.046,.049)*P.xz+field*.335);
          a=mix(a,vec3(.061,.151,.054)*(.537+1.27*fieldsA),s01(.546,.774,bankGrit)*alluvium);
          float stepped=s01(.94,.64,N.y+.183*(fieldsA-.51));
          float tideRim=stormshore*max(stepped,s01(5.1,.3,P.y));
          if(tideRim>.003){
             // Three skew projections keep vertical stacks legible on both
             // axes. Crevices taper and shift at broken ledges.
             vec2 u=vec2(.714*P.x+.699*P.z,P.y+.071*P.x+.019*P.z);
             vec2 v=vec2(.631*P.x-.787*P.z,P.y-.322*P.x+.117*P.z);
             float plane=riverNoise(u*.173+v*.031);
             float strata=riverNoise(v*vec2(.127,.746)+.611*plane+.339*fieldsA);
             float cut=riverNoise(u*vec2(.671,.092)+.276*plane+.167*v.x+.113*strata);
             float vertical=riverNoise(v*vec2(.542,.131)+.301*plane+.562*fieldsA);
             float cracks=s01(.029,.093,abs(cut-.384)+.046*strata)*s01(.234,.486,vertical+.21*cut);
             float ledge=s01(.259,.497,strata+.149*vertical);
             float mica=stonenoise(u*vec2(6.189,4.218)+.69*v+.284*cut);
             change=.542*mica+.458*riverNoise(v*vec2(2.28,1.654)+P.xz*.735);
             vec3 slate=mix(vec3(.022,.027,.035),vec3(.163,.137,.113),s01(.319,.805,.266*strata+.371*vertical+.251*plane+.184*cut));
             slate*=.322+.521*cracks+.263*ledge+.115*change;
             slate+=vec3(.148,.137,.112)*s01(.602,.809,plane+.14*change)*s01(.52,.71,strata);
             slate=mix(slate,vec3(.072,.093,.034)*(.4+vertical+mica),.8*s01(.571,.873,fieldsA)*s01(.279,.736,N.y+cut*.442)*s01(6.,20.,P.y));
             lava=mix(lava,slate,.946);
          }
          a=mix(a,lava*(.643+.68*change+.296*bankGrit),max(alluvium*scree,tideRim));
          if(P.x< -830.&&P.x> -4093.&&P.z> -4530.){
             vec2 distanceMap=texture2D(northPath,(P.xz+vec2(4096.,4576.))/3264.).rg;
             float x=(distanceMap.r-.5)*18.21428;
             float width=1.58-.625*s01(-2919.,-3827.,P.z)+.477*(grain0-.5)+.633*(fieldsA-.5)+.347*(tufts-.5);
             float wear=s01(width+.29,width-.31,abs(x))*distanceMap.g;
             float gravel=stonenoise(P.xz*48.8+.18*tufts);
             vec3 crushed=mix(vec3(.117,.077,.051),vec3(.352,.263,.156),.52*fieldsA+.48*grain0);
             crushed*=.487+.482*tufts+.673*gravel+.068*cos(7.68*x+fieldsA);
             crushed*=1.-.14*s01(.258,.006,abs(abs(x)-.658))-.23*wet;
             // The broad approach remains at the bridge and the coast.
             // Between them only a shoe-worn ribbon crosses the grass.
             float narrow=s01(-2316.,-2490.,P.z)*s01(-3620.,-3436.,P.z);
             float footfall=abs(x+.068*(tufts-.437));
             wear=mix(wear,s01(.388,.224,footfall)*distanceMap.g,narrow);
             float stem=(1.-narrow)*s01(.18,.028,abs(x+.052*fieldsA))*s01(.5,.8,grain0+.16*tufts);
             a=mix(a,crushed,wear*(.912-.463*stem));
          }
       }
       #endif
       #endif
     }
     #endif
     #if defined(LINN_REACH) && !defined(LINN_SMALL)
     if(m==56.){
        vec2 stone=vec2(.778*P.x-.624*P.z,P.y+.116*P.x+.083*P.z);
        vec2 chip=vec2(.688*P.x+.733*P.z,P.y-.236*P.x+.002*P.z);
        float fault=riverNoise(stone*vec2(.48,.193)+P.xz*.139);
        float band=riverNoise(stone*vec2(.334,1.167)+.477*fault+chip.x*.277);
        float joint=s01(.316,.397,band+.093*fault);
        float pore=stonenoise(chip*5.41+1.576*P.xz);
        float soaked=s01(2.41,.164,P.y+.872*fault);
        float spur=riverNoise(chip*vec2(1.313,.714)+fault*.346);
        a*=.109+.44*fault+.43*pore+.195*joint+.254*spur;
        a*=.52+.548*s01(.218,.472,spur+.128*fault);
        a*=mix(vec3(1.),vec3(.304,.34,.371),soaked);
        a=mix(a,vec3(.22,.183,.162),.226*s01(.672,.849,band));
        shade+=soaked*(.093+.283*fres)*skyDiffuse(R);
     }
     #endif
     #ifndef LINN_REACH
     if(m==53.){
       vec2 s=vec2(P.x*.764-P.z*.647,P.y+(P.x*.647+P.z*.764)*.456);
       float grain=stonenoise(s*216.);
       float salt=riverNoise(s*2.94)+.282*riverNoise(s*vec2(61.,29.))+.164*grain;
       float rust=s01(.681,.754,salt);
       float run=riverNoise(P.xz*vec2(61.,43.)+P.y*5.);
       vec3 raw=mix(a,vec3(.125,.034,.023),rust)*(.793+.392*run);
       raw=mix(raw,vec3(.026,.013,.008),s01(.87,.996,salt)*.68);
       raw=mix(raw,vec3(.257,.223,.174),s01(.686,.878,run+.21*grain-.146*rust));
       a=mix(raw,vec3(.296,.167,.108),s01(.616,.943,N.y)*.64)*(.812+.386*grain);
       shade+=skyDiffuse(R)*(.156+.177*fres)+sunlight*sheen(V,ray,N,43.)*sh*.304;
     }
     if(m==52.){
       vec2 s=vec2(P.x+.711*P.z,P.y+.124*P.x-.037*P.z);
       vec2 q=vec2(.38*P.x-.813*P.z,P.y-.291*P.x+.087*P.z);
       vec2 r=vec2(P.x-.47*P.y,P.z+.476*P.y);
       float block=riverNoise(s*vec2(.769,1.41)+.137*P.xz);
       float fracture=riverNoise(q*vec2(1.02,.36)+.643*block);
       float band=riverNoise(s*vec2(.532,2.82)+block*.641+.337*fracture);
       float plate=riverNoise(vec2(r.x*.744+.281*P.y,s.y*.336+.511*q.x)+.5*fracture);
       float ridge=riverNoise(q*3.67-vec2(.23,.09)*P.xz);
       float grit=.608*riverNoise(s*5.41+P.xz*2.47)+.392*ridge;
       float scar=s01(.596,.79,band*.43+grit*.471+.224*block)*(.47+.39*block);
       float salt=s01(.47,.712,N.y*.27+.47*grit+.21*block);
       float joint=riverNoise(vec2(.097*s.x,1.37*s.y+.453*block+.216*band));
       float mineral=s01(.69,.787,block*.344+joint*.716)+.36*salt;
       float darkJoint=s01(.184,.457,joint);
       a=mix(a,vec3(.314,.235,.162),.149*mineral);
       a*=(.263+.776*grit+.342*band+.409*block)*(.462+.544*darkJoint);
       a=mix(a,vec3(.319,.247,.189)*(.48+.62*block),.213*scar+.041*salt);
       // A pair of nonparallel rock sections avoids the stretched marks
       // of an xz-only texture on vertical or undercut ledges.
       float closeUp=s01(167.,18.,d);
       float chips=stonenoise(s*24.+q*7.63+.141*ridge)*.52+.48*stonenoise(r*22.3+q*17.4);
       float cleats=riverNoise(q*vec2(7.932,13.37)+plate*.763+chips*.229);
       float chip=chips*.534+cleats*.574;
       float wetBreak=s01(3.14,.531,P.y+block*1.76);
       float fissure=s01(.094,.008,abs(band-.551+.09*(chips-.47)));
       float facet=.524+.942*chip-.247*fissure;
       a*=mix(1.,facet,closeUp);
       a+=vec3(.039,.031,.024)*closeUp*s01(.766,.939,chip);
       float wear=s01(.439,.767,block*.44+plate*.324+fracture*.441);
       float cleft=s01(.126,.027,abs(fracture-.489+.113*(ridge-.5)));
       float face=s01(.396,.813,plate+.326*(grit-.357))*.62+.31*ridge;
       a=mix(a,a*vec3(1.35,1.141,.927),wear*.474);
       a*=.806+.338*face+.107*wear-cleft*(.15+.153*wear);
       float vein=s01(.081,.013,abs(plate-.529+.153*(ridge-.379)));
       a+=vec3(.051,.041,.032)*vein*s01(.44,.786,.661*wear+.41*band);
       a*=1.-.583*wetBreak;
       shade*=.917+.195*N.y;
       shade+=ambient*(.0228+.136*scar);
       shade+=skyDiffuse(R)*(.128+.419*fres)*wetBreak;
       shade+=sunlight*sheen(V,ray,N,28.)*sh*(.637*wetBreak+.081);
     }
     #endif
     #ifdef LINN_MEADOW
     if(m==55.){
        float damp=.728*s01(.703,.06,P.y)+.272*wet;
        float pore=stonenoise(P.xz*137.5);
        a*=.659+.306*pore+.19*max(.0,N.y);
        shade+=.276*skyDiffuse(R)*damp+.34*sunlight*sheen(V,ray,N,31.)*sh*damp;
     }
     if(m==54.){
        // Translucent woven sailcloth, backlit even on the outbound leg.
        shade+=sunlight*(.125+.113*sat(dot(-N,ray)))*sh+.232*ambient;
        shade+=vec3(.04,.031,.024)*lamps;
     }
     #endif
     if(m==6.||m==15.){
       shade+=sunlight*.156*sat(dot(-N,ray)+.053)*sh;
       shade+=ambient*.029;
     }
     c=a*shade;
     if(m==3.||m==26.){
        c=a*(.64*shade+skyDiffuse(R)*(.287+.761*fres)+(.166*lamps+.011));
        c+=sunlight*sheen(V,ray,N,m==3.?61.:153.)*(m==3.?.81:1.34)*sh*(a+.19);
        if(m==26.)c+=a*.232*lamps;
     }else if(m==10.||m==5.||m==4.){
        c+=skyDiffuse(R)*(.016+.076*fres)+sunlight*.24*sheen(V,ray,N,89.)*sh;
     }
     if(!inGarden&&N.y>.737&&wet>.01&&m!=5.&&m!=28.&&m!=6.&&m!=15.&&m!=4.){
        float pool=riverNoise(P.xz*.897);
        c=mix(c,c*.547+skyDiffuse(R)*(.081+fres*.34),wet*s01(.17,.71,pool));
        c+=wet*sunlight*.404*sheen(V,ray,N,41.)*sh;
     }
  }
  if(m!=2.&&m!=29.&&m!=6.&&m!=20.){
     float polish=m==61.?.019:m==1.||m==3.||m==13.?.761:(m==24.||m>=64.&&m<=69.)?.033+.511*wet:m==17.?.021:.112;
     c+=neighbourhood(P,N,V,d,a,polish);
  }
  if(P.y>${(towerDatum.lounge-.86).toFixed(2)}&&P.y<${(towerDatum.roof-.34).toFixed(2)}&&abs(P.x+350.)<32.&&abs(P.z+1180.)<32.&&m!=35.){
     vec2 w=P.xz-vec2(-350.,-1180.);
     float r=length(w-vec2(0.,9.663));
     float u=(.26+.74*lamps);
     vec3 spot=vec3(1.,.59,.288)*(.17+.46*exp(-r*.156)+.26*exp(-.451*abs(length(w)-23.8)));
     c+=a*u*spot*(.89+.31*N.y);
     c+=u*vec3(.021,.011,.009);
  }
  #if !defined(LINN_BATCH) && !defined(LINN_GROUND)
  // Soft, local bounce for the two sets of pendants, the lift and the skylight.
  // In the dry garden the stone floor stays matte even through a downpour.
  if(inGarden&&m!=35.&&m!=2.&&m!=60.){
     vec3 w=room112;
     w.x=abs(w.x);
     vec3 light=vec3(.117,.094,.065);
     vec3 a1=w-vec3(3.67,3.782,2.43);
     vec3 a2=w-vec3(6.415,4.545,6.48);
     float L1=1./(1.+dot(a1,a1)*.19);
     float L2=1./(1.+dot(a2,a2)*.204);
     float hood=(.5-.5*dot(N,a1)*inversesqrt(.1+dot(a1,a1)))*L1;
     hood+=(.5-.5*dot(N,a2)*inversesqrt(.1+dot(a2,a2)))*.85*L2;
     light+=vec3(1.,.584,.268)*(1.731*hood+.138*exp(-.53*w.z));
     float doorLamp=exp(-.47*w.z-.16*w.x*w.x-.123*abs(w.y-3.35));
     light+=vec3(.401,.311,.241)*doorLamp;
     light+=vec3(.134,.167,.184)*halfDay*(.17+.165*w.z)*(.642+.34*N.z);
     float bedS=length(max(vec2(0.),abs(w.xz-vec2(5.329,1.087))-vec2(2.952,.734)));
     float seatS=length(max(vec2(0.),abs(w.xz-vec2(${benchX},${benchZ}))-vec2(1.223,.361)));
     float treeS=max(0.,length(w.xz-vec2(7.84,5.17))-.844);
     float ao=min(min(treeS,seatS),min(bedS,min(9.249-w.x,w.z)));
     float contactShadow=1.-.63*exp(-2.841*max(ao,0.)-6.07*max(0.,w.y));
     float tend=.364+.434*lamps;
     c=(c+a*light*tend)*contactShadow;
  }
  #endif
  c*=.79+.21*contact;
  c=finishAir(c,d,P,cameraPosition,V);
  if(lamps>.004){
     vec2 relative=(P.xz-vec2(-350.,-1180.))/vec2(395.,569.);
     float layer=exp(-dot(relative,relative))*s01(15.,873.,d)*lamps;
     float foot=exp(-max(0.,P.y-19.)*.0168);
     float beam=s01(216.,57.,abs(P.x+350.));
     c+=vec3(1.,.396,.132)*layer*foot*(.029+.061*beam)*(.837+.163*twilight);
  }
  gl_FragColor=vec4(max(vec3(.0),c),alpha);
}`;
import {reachStudy} from './wind/edition.js';
export function surface(io,glass=false,terrain=false,smallBatch=false){
 const material=new T.ShaderMaterial({
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.lights),...io,meridianAtlas:{value:terrain||smallBatch?null:roomsTexture()}},
    defines:reachStudy?(glass?{LINN_WINDOW:1}:terrain?{LINN_GROUND:1}:smallBatch?{LINN_BATCH:1}:{}):{},
     vertexShader:vertexSurface,fragmentShader:stem,
    side:T.DoubleSide,lights:true,transparent:glass,depthWrite:!glass
 });
 material.shadowSide=T.DoubleSide;
 if(glass)material.forceSinglePass=true;
 return material
}

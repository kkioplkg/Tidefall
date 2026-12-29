import {scales} from './weigh-plan.js';
import * as THREE from 'three';
import {buildDowntownTowers,towerGlazing} from './downtown-towers.js';
import {planObservatory} from './observatory-layout.js';
import {buildEstuary} from './estuary.js';
import {ridgePlan} from './ridge-plan.js';

// The palisade of towers is a real lofted skyline. Coordinates of the ridges use
// the 1920 x 1200 reference as a drafting grid, then resolve to metres once on
// construction. There is no view-dependent reprojection or background plate.
const facadeVertex = /* glsl */ `
  attribute vec4 panel;
  attribute vec4 outline;
  attribute vec4 decks;
  attribute vec3 tint;
  varying vec4 vPanel;
  varying vec4 vOut;
  varying vec4 vDeck;
  varying vec3 vTint;
  varying vec3 vCoord;
  varying vec3 vSite;
  void main(){
    vPanel=panel;
    vOut=outline;
    vDeck=decks;
    vTint=tint;
    vec4 p=modelViewMatrix*vec4(position,1.0);
    vCoord=vec3(uv,length(p.xyz));
    vSite=position;
    gl_Position=projectionMatrix*p;
  }
`;

const facadeFragment = /* glsl */ `
  uniform float uTime,sunWeight,houseLights,lampFraction;
  uniform vec3 sunPosition;
  uniform vec4 uBells;
  varying vec4 vPanel;    // width, face seed, glazing density, style
  varying vec4 vOut;      // lit edge left + right, roofline, backlight
  varying vec4 vDeck;
  varying vec3 vTint;
  varying vec3 vCoord;

  float noise21(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  float stripe(float d,float halfwidth,float footprint){
    return clamp((halfwidth+.5*footprint-abs(d))/footprint,0.,1.)*
      min(1.,2.*halfwidth/footprint);
  }
  ${towerGlazing}
  void main() {
    float x=vCoord.x;
    float y=vCoord.y;
    float dst=vCoord.z;
    float w=vPanel.x;
    float seed=floor(vPanel.y+.5);
    float glazing=vPanel.z;
    bool nearby=vPanel.w>9.;
    float kind=floor(vPanel.w+.5)-(nearby?10.:0.);
    float resolved=nearby?uResolved:0.;
    float px=max(.006,fwidth(x));
    float py=max(.006,fwidth(y));
    float r=w-x;
    float edge=min(x,r);
    float crown=vOut.z-y;
    vec3 light=vTint;
    float bay=.78+.53*fract(seed*.731);
    float flr=1.79+.59*fract(seed*1.39);
    vec2 grid=vec2(x/bay,y/flr);
    vec2 cell=floor(grid);
    vec2 sub=fract(grid)-.5;
    float slow=noise21(floor(grid*vec2(.33,.24))+seed);
    float wn=noise21(cell+seed);
    float row=noise21(vec2(cell.y,seed+19.));
    float col=noise21(vec2(cell.x+5.,seed+61.));
    float rail=noise21(vec2(floor(x*2.5),seed+7.));
    float hue=noise21(vec2(floor(seed*.1),24.));

    // A dark reflective curtain wall. A floor can be on after hours even when
    // the adjacent bay is dark. Suppress the high frequencies at a distance.
    float face=vOut.w;
    float shimmer=.40+.34*col+.13*slow+.08*row+.16*rail;
    float visibility=1.0-smoothstep(.63,1.9,max(px/bay,py/flr));
    float detail=1.0-smoothstep(.21,.87,px);
    float rooflight=exp(-abs(crown)*.45);
    vec3 glass=mix(vec3(.011,.009,.022),vec3(.024,.008,.013),hue*.69);
    if(kind==2.) glass=vec3(.008,.021,.042);
    if(kind==3.) glass=vec3(.014,.014,.025);
    if(kind==4.) glass=vec3(.029,.020,.025);
    glass*=face*(shimmer+.085*detail*rail);
    glass+=vec3(.012,.011,.021)*rooflight;
    float horizontal=stripe(sub.y,.148,py/flr);
    float vertical=stripe(sub.x,.299,px/bay);
    float glazed=horizontal*vertical;
    float floorline=stripe(abs(sub.y)-.44,.024,py/flr);
    float strut=stripe(abs(sub.x)-.44,.035,px/bay);
    float freq=glazing*(.035+.28*slow*slow+.049*col);
    float apartment=smoothstep(.999-freq,.999,wn);
    float rowlit=smoothstep(1.0-.058*glazing,1.,row);
    float highlights=.008+.02*slow+.039*rail;
    float intensity=apartment*(.15+1.27*pow(wn,19.))+
      rowlit*(.27+.65*slow)+pow(wn,115.)*.41*glazing;
    if(kind==4.){
      // Sawtooth bank of horizontal office floors.
      rowlit=max(rowlit,1.-step(.51,mod(cell.y,5.)));
      intensity=.38*intensity+rowlit*(.40+.54*wn+.15*col);
      glazed=horizontal*(.84+.16*vertical);
    }
    float open=.5*smoothstep(.45,2.6,crown)+.5;
    float lamp=mix(.012*glazing,intensity*glazed,visibility)*open;
    lamp*=1.0-smoothstep(580.,1010.,dst)*.66;
    vec3 lit=mix(light,vec3(.75,.83,1.),.7*step(.745,slow));
    glass+=lit*(lamp*1.52*houseLights+.16*highlights*glazed*glazing);
    glass+=mix(vec3(.011,.012,.018),light*.06,col)*
      (floorline*row+.42*strut*rail)*glazing*visibility;
    glass*=.84+.16*smoothstep(.0,.36,edge);
    if(nearby && uResolved>0.){
      glass=mix(glass,occupied(vCoord.xy,w,seed,light,glazing,face),uResolved);
    }

    // Recessed luminous mullions. Thin cores are analytically softened for
    // distant views so they remain continuous during camera motion.
    float level=1.-clamp(y/max(1.,vOut.z),0.,1.);
    float side=vOut.x*stripe(x,.21,px)+vOut.y*stripe(r,.21,px);
    float sleeve=vOut.x*stripe(x-.64,.087,px)+vOut.y*stripe(r-.64,.087,px);
    float spill=vOut.x*exp(-max(0.,x)*.95)+vOut.y*exp(-max(0.,r)*.95);
    float sparkle=noise21(vec2(floor(y*2.17),seed+6.));
    float mask=.49+.36*row+.37*slow+.49*sparkle;
    float glint=.22+.27*row+.76*pow(slow,3.);
    float strip=side*mask+sleeve*glint;
    glass+=light*lampFraction*(strip*(.81+2.89*level)*(1.-.83*resolved)+spill*(.018+.081*level));
    glass+=light*spill*(.081+.6*level)*row*(.10+rail)*(1.-.62*resolved);
    float glitter=noise21(floor(vec2(x,y)*1.9)+seed);
    glass+=light*(.08+.12*level)*spill*(.4+row)*glitter;
    vec4 gap=abs(vDeck-vec4(y));
    float crossbar=min(min(gap.x,gap.y),min(gap.z,gap.w));
    float pulse=stripe(crossbar,.17,py);
    float line=pulse*(2.13+1.04*col)+.153*exp(-crossbar*.81);
    glass+=light*lampFraction*line*(.89+.65*face)*(1.-.85*resolved);
    glass+=light*stripe(crown,.087,py)*glazing*.14;
    // EPOCH controls the circuits in the actual mullions and sky lobbies.
    // A row has the same address from the ferry, skiff and river reflection.
    if(uBells.y>0. && nearby && kind<.5){
      float storey=floor(y/3.91);
      float ahead=(storey+.5)*3.91-uBells.x+(seed-390.)*.015;
      float rise=1.-smoothstep(-8.,10.,ahead);
      float wave=exp(-abs(ahead)*.051);
      float accent=1.37*wave+.53*uBells.z+.82*uBells.w;
      float fired=uBells.y*(rise*.82+wave*.27);
      float lantern=stripe(fract(y/3.91)-.71,.071,py/3.91);
      float room=noise21(vec2(floor(x*.18),storey)+seed);
      float lights=lantern*(.14+.43*room)*smoothstep(.23,.87,room);
      float edgeBeam=(strip*1.85+spill*.29+line*.46)*(1.-.59*resolved);
      vec3 brass=mix(vec3(1.,.406,.08),vec3(1.,.69,.285),.5*uBells.w+.33*wave);
      glass+=brass*fired*(.018*face+lights*.44+edgeBeam)*(.58+accent);
      glass+=brass*uBells.w*exp(-.175*max(0.,crown))*(.093+1.11*stripe(crown,.22,py));
    }
    // Seen from the northern towers, the far offices are backlit above
    // the river fog. Large zones and a few mezzanines survive minification.
    float upper=smoothstep(57.,186.,abs(cameraPosition.y+4.)-4.)*smoothstep(319.,471.,-cameraPosition.z);
    if(upper>0.&&kind<4.5&&vSite.z>-.1){
      float tenant=noise21(floor(vec2(x/6.7,y/8.4))+seed);
      float plate=1.-smoothstep(.323,.451,abs(fract(y/4.132)-.5));
      float leaf=.43+.57*plate;
      float section=smoothstep(.591,.92,tenant)*(.27+.72*leaf);
      float crownAir=1.-smoothstep(2.,19.,crown);
      vec3 warm=mix(vec3(1.,.49,.206),vec3(.232,.61,.947),step(.516,hue));
      glass+=upper*glazing*warm*(section*(.029+.121*glazed*visibility)+.024*crownAir*leaf);
      glass+=upper*lit*(.33*lamp+.017*section);
    }
    if(kind>4.5)glass=light;

    // Sodium light in the river haze, turning violet higher up.
    float frontHero=1.-smoothstep(.5,1.5,kind);
    float ankle=exp(-max(y,0.)*.020);
    float lower=exp(-max(y,0.)*.010);
    float haze=1.-exp(-dst*dst*.000000311);
    vec3 air=mix(vec3(.062,.043,.092),vec3(.165,.060,.064),lower);
    float far=smoothstep(545.,930.,dst);
    air+=vec3(.055,.024,.006)*far*ankle;
    float outer=smoothstep(782.,1015.,-vSite.z)*upper;
    air=mix(air,vec3(.071,.068,.138),outer*.756);
    glass=mix(glass,air,haze);
    // The upper roadway is visible from the decks at the same slant
    // range as the park. Leave the low offices dark between floor lights.
    float scatter=smoothstep(391.,1283.,dst)*outer;
    float skylight=smoothstep(-4.,169.,y);
    glass+=outer*vec3(.003,.006,.014)*(.24+.76*skylight);
    glass+=scatter*vec3(.017,.022,.043);
    if(kind<4.5&&outer>0.){
      float tenant=noise21(floor(vec2(x*.194,y*.247))+seed);
      float late=smoothstep(.764,.976,tenant);
      float room=stripe(fract(y/4.12)-.572,.129,py/4.12);
      float curtain=stripe(fract(x/5.15)-.5,.353,px/5.15);
      glass+=mix(vec3(.339,.696,.96),light,step(.36,hue))*
        outer*late*(.012+.249*room*curtain)*(.93-.55*scatter);
    }
    glass+=light*frontHero*(.004+.019*face)*lower;
    // Split the narrow shafts of the composite tower with a mingling
    // of bronze mullions and the broad glass of the sky lobbies.
    if(nearby&&kind<.5){
       float southeast=(1.-smoothstep(259.,487.,-cameraPosition.z));
       float guide=clamp((.33*spill+strip+.33*pulse),.0,1.619);
       float weather=.49+.51*noise21(floor(vec2(.331*x,.638*y))+seed);
       float up=smoothstep(58.,242.,y);
       vec3 sunEdge=vec3(1.,.623,.235);
       glass+=sunEdge*lampFraction*guide*(.36+1.72*level)*(.88+.52*weather)*southeast;
       glass+=vec3(.032,.021,.009)*lampFraction*apartment*glazed*up*weather;
    }
    if(kind<4.5)glass+=light*ankle*(.022+.054*frontHero)*(1.-.659*outer);
    if(kind<4.5&&sunWeight>.0){
       vec3 norm=normalize(cross(dFdx(vSite),dFdy(vSite)));
       vec3 view=normalize(cameraPosition-vSite),R=reflect(-view,norm);
       float gleam=pow(max(.0,dot(R,sunPosition)),47.);
       float slope=smoothstep(-.08,.496,R.y);
       vec3 sky=mix(vec3(.048,.077,.118),vec3(.107,.188,.237),slope);
       float casing=kind<.5?.296:.089;
       sky+=vec3(.094,.079,.056)*casing;
       glass=glass*(1.-sunWeight*.339)+sky*sunWeight*(.371+.39*glazed+.31*face)*(.79+.21*col);
       glass+=vec3(1.,.77,.43)*sunWeight*gleam*(.17+.696*glazed);
    }
    gl_FragColor=vec4(glass,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Halo, beacon, and searchlight volumes share one additive pass. Their centre
// lines are world coordinates. Only the transverse axis follows the viewer.
const volumeVertex = /* glsl */ `
  uniform float uResolved;
  uniform vec4 uBells;
  attribute vec3 tint;
  attribute vec4 shape;
  attribute vec3 axis;
  varying vec2 vUV;
  varying vec4 vShape;
  varying vec3 vLight;
  void main(){
    vec4 pos=modelViewMatrix*vec4(position,1.);
    vUV=uv;
    float proximity=1.0;
    if(shape.z<.5&&shape.x>20.)proximity=smoothstep(77.,284.,length(pos.xyz));
    else if(shape.z<.5&&shape.y>79.)proximity=1.-uResolved;
    else if(shape.z>1.5)proximity=mix(.026,1.,smoothstep(18.,191.,length(pos.xyz)));
    else if(shape.z>.5)proximity=mix(.074,1.,smoothstep(16.,69.,length(pos.xyz)));
    vLight=tint*proximity;
    if(shape.z<.5 && shape.w<0.){
      // Atmospheric scatter is anchored on the actual lantern, behind
      // nearer geometry. The full and mirrored passes share these uniforms.
      vLight*=uBells.w*smoothstep(41.,182.,length(pos.xyz));
    }
    vShape=shape;
    if(shape.z>1.5){
      vec3 ax=mat3(modelViewMatrix)*axis;
      vec2 across=normalize(vec2(ax.y,-ax.x)+vec2(.00001,0.));
      pos.xyz+=ax*uv.y;
      pos.xy+=across*uv.x*max(shape.x,shape.y);
    }else{
      pos.xy+=shape.xy*uv;
    }
    gl_Position=projectionMatrix*pos;
  }
`;
const volumeFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUV;
  varying vec4 vShape;
  varying vec3 vLight;
  void main(){
    float a;
    if(vShape.z<.5){
      float r=dot(vUV,vUV);
      a=max(0.,exp(-r*4.8)-.0083);
    }else if(vShape.z<1.5){
      float r=dot(vUV,vUV);
      float flash=.53+.65*pow(.5+.5*sin(uTime*2.8+vShape.w),4.);
      float star=exp(-abs(vUV.x)*75.-abs(vUV.y)*4.)+
                 exp(-abs(vUV.y)*96.-abs(vUV.x)*5.);
      a=(exp(-r*287.)+.103*exp(-r*21.)+.013*exp(-r*5.)+.082*star)*flash;
    }else{
      // With multisampling a covered edge pixel can interpolate past the tip.
      float s=clamp(vUV.y,0.,1.);
      float width=mix(vShape.x,vShape.y,s)/max(vShape.x,vShape.y);
      float rx=abs(vUV.x)/max(width,.0001);
      float longitudinal=pow(1.-s,vShape.w);
      a=(.45*exp(-rx*rx*1.8)+.55*exp(-rx*rx*9.))*longitudinal;
      a*=1.-smoothstep(.78,1.,rx);
    }
    gl_FragColor=vec4(vLight*a,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

import {opaque} from './north-visibility.js';
export function buildSkyline(scene) {
  const barrier=opaque(scene);
  const city=new THREE.Group();
  city.name='The Meridian • glass and sodium';
  scene.add(city);
  let rng=0x7615ae;
  function random(){
    rng=(Math.imul(1664525,rng)+1013904223)>>>0;
    return rng/4294967296;
  }
  const gold=[1,.520,.163], pearl=[1,.81,.65], amber=[1,.287,.07];
  const ice=[.29,.63,1], blue=[.17,.38,1], violet=[.70,.36,.91];
  const copper=[1,.436,.22], red=[11,.24,.21];
  const scale=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
  const f=600/Math.tan(57*Math.PI/360);
  // Invert the study drawing's shifted lens once. The camera never
  // influences the positions of the towers or their reflected silhouettes.
  const rise=.76*.165*Math.exp(-Math.pow(.165/.97,6));
  const sn=Math.sin(.165-rise),cs=Math.cos(.165-rise),offset=f*Math.tan(rise);
  function unproject(x,y,d) {
    const row=600-y+offset;
    const s=d/(cs*f-sn*row);
    return [(x-960)*s,1.8+(sn*f+cs*row)*s,2.6-d];
  }
  const clock={value:0};
  const wave=new THREE.Vector4(0,0,0,0);
  const uniforms={...scene.userData.solar.uniforms,uTime:clock,uResolved:{value:0},uLifts:{value:[]},uBells:{value:wave}};
  function batch(spec,vs,fs,add=false){
    const values={},indices=[];
    let count=0;
    for(const attr in spec) values[attr]=[];
    return {
      vertex(...args) {
        let i=0;
        for(const attr in spec) values[attr].push(...args[i++]);
        return count++;
      },
      quad(start){ indices.push(start,start+1,start+2,start,start+2,start+3); },
      finish(name){
        const g=new THREE.BufferGeometry();
        for(const key in spec){
          g.setAttribute(key,new THREE.Float32BufferAttribute(values[key],spec[key]));
          values[key].length=0;
        }
        g.setIndex(indices); g.computeBoundingSphere();
        const mat=new THREE.ShaderMaterial({
          vertexShader:vs,fragmentShader:fs,uniforms,
          transparent:add,depthWrite:!add,forceSinglePass:true,
          blending:add?THREE.AdditiveBlending:THREE.NormalBlending,
          side:THREE.DoubleSide
        });
        const mesh=new THREE.Mesh(g,mat);
        mesh.name=name;
        city.add(mesh);
        indices.length=0;
        return mesh;
      }
    };
  }
  const elevation=()=>batch({position:3,uv:2,panel:4,outline:4,decks:4,tint:3},facadeVertex,facadeFragment);
  const facades=elevation(),closed=elevation(),open=elevation(),doors=[];
  const volumes=batch({position:3,uv:2,tint:3,shape:4,axis:3},volumeVertex,volumeFragment,true);
  const zero=[0,0,0];
  function glow(p,w,h,c,mode=0,t=0,axis=zero){
    const shape=[w,h,mode,t];
    const lower=mode===2?0:-1;
    const first=volumes.vertex(p,[-1,lower],c,shape,axis);
    volumes.vertex(p,[1,lower],c,shape,axis);
    volumes.vertex(p,[1,1],c,shape,axis);
    volumes.vertex(p,[-1,1],c,shape,axis);
    volumes.quad(first);
  }
  function beacon(p,sz=1) {
    glow([p[0],p[1]+.45,p[2]+.45],6.8*sz,6.8*sz,red,1,random()*6.28);
  }
  function beam(a,b,w0,w1,color,falloff=2.35){
    glow(a,w0,w1,color,2,falloff,b.map((x,i)=>x-a[i]));
  }
  const below=[-100,-100,-100,-100];
  const roof=[.020,.017,.029],basalt=[.009,.011,.024];
  function sheet(a,b,c,d,colour=roof) {
    const q=[1,15,.25,5],o=[0,0,0,.2];
    const offset=facades.vertex(a,[0,a[1]],q,o,below,colour);
    facades.vertex(b,[1,b[1]],q,o,below,colour);
    facades.vertex(c,[1,c[1]],q,o,below,colour);
    facades.vertex(d,[0,d[1]],q,o,below,colour);
    facades.quad(offset);
  }
  function searchlight(p,q,w0,w1,color,falloff){
    // Low-profile housings remain in the distant draw call so the shafts
    // always originate at the same optical axis, even across the river.
    const [x,y,z]=p;
    drum(x,z,.91,.73,y-6.7,y-.18,roof,10);
    drum(x,z,.742,.61,y-.18,y,scale(color,.91),10);
    drum(x,z,.61,0,y,y,scale(color,1.23),10);
    beam(p,q,w0,w1,color,falloff);
  }
  function wall(a,b,kind,color,name,index){
    const {lo:l,hi:h,light:li,fac:lit,shade:shade,rails:rails}=a;
    const {lo:r,hi:s,light:ri,rails:to}=b;
    const w=Math.max(.01,Math.hypot(r[0]-l[0],r[2]-l[2]));
    const panel=[w,Math.floor(random()*790)+1,lit,a.plumb?10+kind:kind];
    const left=[li,ri,h[1],shade],right=[li,ri,s[1],shade];
    if(name==='sapphire'||name==='meridian'){
      // Keep the long-range panel completely intact. At street range the
      // opaque wall has real openings and continuous floor and window UVs.
      doors.push(plan=>{
        const cut=plan.clip(name,index);
        barrier([l[0],l[2]],[r[0],r[2]],Math.max(l[1],r[1]),Math.min(h[1],s[1],cut?.lo??Infinity));
        const far=cut?closed:facades;
        const start=far.vertex(l,[0,l[1]],panel,left,rails,color);
        far.vertex(r,[w,r[1]],panel,right,rails,color);
        far.vertex(s,[w,s[1]],panel,right,rails,color);
        far.vertex(h,[0,h[1]],panel,left,rails,color);
        far.quad(start);
        if(!cut)return;
        const put=(t,y)=>{
          const top=h[1]*(1-t)+s[1]*t;
          const Y=y??top;
          return open.vertex([l[0]*(1-t)+r[0]*t,Y,l[2]*(1-t)+r[2]*t],
            [w*t,Y],panel,[li,ri,top,shade],rails,color);
        };
        function rect(a,b,y,H){
          if(b-a<.0001)return;
          const first=put(a,y);put(b,y);put(b,H);put(a,H);open.quad(first);
        }
        const {u,v,lo,hi}=cut;
        const first=put(0,l[1]);put(1,r[1]);put(1,lo);put(0,lo);open.quad(first);
        rect(0,u,lo,hi);rect(v,1,lo,hi);rect(0,1,hi,null);
      });
      return;
    }
    const first=facades.vertex(l,[0,l[1]],panel,left,rails,color);
    facades.vertex(r,[w,r[1]],panel,right,a.plumb?rails:to,color);
    facades.vertex(s,[w,s[1]],panel,right,a.plumb?rails:to,color);
    facades.vertex(h,[0,h[1]],panel,left,rails,color);
    facades.quad(first);
  }

  // Polygon vertices: projected x, depth offset in metres, projected crown y,
  // seam strength, window density, reflected sky, optional crossbar heights.
  // Tops follow the ridgeline. The cold return faces close the hull in 3D.
  const towers=[];
  const ridge=ridgePlan();
  scene.userData.ridge=ridge.streets;
  function landmark(name,datum,floors,d,kind,color,points,depth,belts=[]){
    return loft(d,kind,color,points,depth,belts,806,{name,datum,floors});
  }
  function loft(d,kind,color,points,thickness=20,barHeights=[],bottom=806,detail=null,parcel=false,recede=1) {
    // The old paper skyline occupied the new streets. Keep the backdrop
    // outside the occupied blocks while preserving every surveyed tower.
    if(!detail&&d>585&&d<1020)d=992+(d-585)*.623;
    function point(row,back) {
      const [x,dz,y,line=0,light=.8,shade=1,deck=barHeights]=row;
      const distance=d+dz;
      const hi=unproject(x,y,distance);
      const lo=unproject(x,bottom,distance);
      if(detail?.name==='atrium')lo[1]=scales.slab;
       if(!detail&&d>=990)lo[1]=Math.min(lo[1],-15);
      if(back) {
        hi[2]-=thickness; lo[2]-=thickness;
        // Keep the side where the architecture turns in behind the front
        // cladding from growing outside the designed crown.
        hi[1]-=.6;
      }
      hi[0]=lo[0]=unproject(x,detail?.datum??(y+bottom)*.5,distance+(back?thickness:0))[0];
      const rails=below.map((off,k)=>deck[k]!=null?unproject(x,deck[k],distance)[1]:off);
      // Move a background parcel along the old harbour's optical rays.
      // This is a static world transform. From the lake it now falls
      // behind Rainsail, from the original pier the outline is preserved.
      if(recede!==1){
        for(const p of [lo,hi]){
           p[0]*=recede;p[1]=1.8+recede*(p[1]-1.8);p[2]=2.6+recede*(p[2]-2.6)
        }
        for(let j=0;j<rails.length;j++)if(rails[j]>-100)rails[j]=1.8+recede*(rails[j]-1.8)
      }
      if(detail){
        // Use a single absolute ground plan for the entire height. Matching
        // the painting at this datum keeps every physical post vertical in
        // the streets, in reflections and from the air.
        const floors=detail.name==='meridian'&&x>=603?[62,41]:detail.floors;
        for(let k=0;k<rails.length;k++)rails[k]=floors[k]!=null?floors[k]*3.91:below[k];
        return {lo,hi,light:back?line*.2:line,fac:back?.55:light,shade:back?.72:shade,rails,plumb:true};
      }
      return {lo,hi,light:back?line*.2:line,fac:back?.55:light,shade:back?.72:shade,rails};
    }
    const face=points.map(p=>point(p,false));
    const hull=face.concat(points.map(p=>point(p,true)).reverse());
    if(parcel)ridge.parcel(hull);
    if(detail)towers.push({...detail,face,hull,kind,color});
    for(let i=0;i<hull.length;i++)wall(hull[i],hull[(i+1)%hull.length],kind,color,detail?.name,i);
    for(let i=1;i<face.length;i++){
      sheet(face[i-1].hi,face[i].hi,hull[hull.length-i-1].hi,hull[hull.length-i].hi);
    }
    return face;
  }

  // Distant civic district and industrial foothills, recessed into the haze.
  function block(x,d,w,top,kind,color,lit=.85,edge=.15,steps=0) {
    const u=w*.5,bevel=Math.min(u*.4,5.4);
    const isSlanted=random()>.55;
    const tilt=isSlanted?Math.min(w*.74,26):1.7;
    const ledges=[];
    for(let i=0;i<steps;i++) ledges.push(top+18+31*i);
    const points=[
      [x-u,4,top+tilt,.02,lit*.65,.86],
      [x-u+bevel,1,top,edge*.36,lit,.95],
      [x+u*.28,-.64,top+.28,edge,lit*.75,.54],
      [x+u,3,top+3,.05,lit,.75]
    ];
    return loft(d,kind,color,points,Math.min(w*.56,16),ledges,806,null,true);
  }
  for(let i=0;i<63;i++){
    const x=156+random()*863;
    const falloff=Math.exp(-Math.pow((x-581)/247,2));
    const y=756-random()*(46+91*falloff);
    block(x,780+random()*270,12+random()*40,y,3,random()>.6?pearl:copper,.52,.05);
  }
  for(let i=0;i<34;i++){
    const x=201+random()*677;
    const falloff=Math.exp(-Math.pow((x-577)/257,2));
    const y=772-random()*(65+116*falloff);
    block(x,614+random()*140,9+random()*33,y,3,random()>.65?ice:pearl,.62,.09);
  }
  block(211,692,19,666,3,pearl,.66,.12);
  block(288,684,30,651,4,gold,.86,.06);
  block(460,643,28,557,3,pearl,.75,.24);
  block(490,655,41,591,3,copper,.83,.27);
  block(701,660,28,683,3,pearl,.46,.24);
  block(726,637,33,702,3,ice,.56,.08);
  block(815,599,23,655,3,pearl,1,.34);
  block(846,649,38,662,3,gold,.89,.18);
  block(859,624,28,679,4,pearl,.55,.06);
  block(951,735,23,726,3,pearl,.73,.10);
  loft(620,3,pearl,[
    [743,1,694,.01],[748,0,664,.1,.76],[756,-4,650,.5,.9],
    [758,-3,637,.05],[761,0,640,.42,.96],[763,1,701,.04]
  ],14,[],806,null,false,1.7);

  // West exchange: stacked luminous terraces, two split spires and a search
  // station. The deliberate narrow gaps let the sky read between the blocks.
  loft(612,4,pearl,[
    [330,13,565,.06,.72,1],[347,4,529,.04,.72,.88],
    [361,0,502,.1,.87,1],[382,-3,504,.09,.94,.81],
    [397,3,509,.02,.76,.57],[401,4,585,.04]
  ],34,[567,608,659]);
  // These two existing returns face the new island footway. Preserve the
  // paper silhouette, the parcel dimensions and every seeded window.
  const blade=landmark('westfin',null,[],486,1,copper,[
    [334,8,638,.07,.51,1],[347,1,620,.38,1,.95],
    [356,-1,617,.72,.62,.62],[373,3,603,.17,.68,.75],
    [376,3,566,.48,.56,1],[380,4,566,.11]
  ],15);
  beacon(blade[4].hi,.92);
  const harp=landmark('foundry',null,[10],504,1,amber,[
    [412,3,590,.09,.66,.47],[417,0,585,.26,.82,.45],
    [421,0,591,.65,.45,.52],[424,1,610,.16,.24,.45],
    [429,4,622,.42,.43,.51],[438,3,631,.12,.48,.69],
    [447,3,635,.08,.46,.54]
  ],16,[696]);
  beacon(harp[1].hi,.58);
  const station=landmark('exchange',567,[49,34,30,12],555,3,[.63,.73,.9],[
    [459,4,403,.01,.38,.75],[464,0,397,.14,1,.66],
    [470,-3,396,.46,1.5,.82],[481,-1,396,.16,1.2,1.22],
    [492,5,403,.02,.59,.38]
  ],16,[413,527,553,692]);
  beacon(station[2].hi,.58);
  const lamp=[station[2].hi[0]+2.48,station[2].hi[1]+.56,station[2].hi[2]+.4];
  searchlight(lamp,unproject(536,242,553),1.16,12,[1.63,1.21,.91],3.28);
  glow(lamp,6,6,[.47,.3,.2]);

  // Meridian, the asymmetric amber crown. Glass fins and two disconnected
  // banks of service floors hold the composition from the original painting.
  landmark('atrium',437,[52,37],584,0,gold,[
    [517,0,256,.24,.72,1.21],[540,-3,245,.55,.8,.83],
    // The notch between the two hotel wings opens north from Meridian 60.
    // Keep the existing outside corners and the elevator on the west return.
    [584,3,216,.48,.82,.79],[600,2,340,.24,.73,.72],
    [607,2,340,.16,.78,.8],[611,1,384,.35,.81,.77],
    [651.5,1,384,.32,.85,.76],[655.6,1,318,.22,.89,.71],
    [661,0,279,.76,.78,.65],[664,2,443,.13,.8,.75]
  ],19,[406,512]);
  const tower=landmark('meridian',437,[51,32],545,0,gold,[
    [534,9,249,.09,.90,.81,[384,534]],
    [544,5,234,.84,1,.88,[384,534]],
    [550,0,219,.03,.62,.88,[384,534]],
    [557,-6,204,.08,.39,.73,[383,534]],
    [576,-13,167,.22,.42,.57,[383,534]],
    [589,-12,160,.10,.66,.70,[383,534]],
    [600,-15,155,1.95,.97,1.17,[383,534]],
    [603,-14,155,.23,.78,.48,[294,456]],
    [621,-12,161,.05,.84,.51,[295,456]],
    [631,-8,165,.92,1,.98,[295,457]],
    [636,-3,168,.16,.49,.52,[302,461]]
  ],26);
  beacon(tower[6].hi,1.27);
  const wing=landmark('promenade',437,[51,32],543,0,gold,[
    [515,8,256,.11,.74,.88,[392,537]],
    [520,5,252,.19,.83,.95,[390,536]],
    [532,0,246,.43,1.16,1.01,[385,534]],
    [536,-5,245,1.58,.76,.92,[383,533]],
    [540,-5,248,.29,.57,.83,[383,534]],
    [544,-1,257,.17,.73,.69,[384,534]]
  ],18);
  beacon(wing[3].hi,1.);
  const fin=landmark('spire',437,[60,40],539,0,gold,[
    [635,6,321,.13,.76,.54,[302,460]],
    [643,4,281,.98,.6,.59,[309,463]],
    [645,0,247,.65,.79,.78,[310,464]],
    [653,-4,247,1.28,.78,.63,[315,466]],
    [656,1,253,.14,.67,.45,[317,467]],
    [659,5,265,.13,.66,.63,[320,469]],
    [664,7,327,.25,.74,.78,[322,470]]
  ],15);
  beacon(fin[3].hi,.92);
  for(const [v,size,g] of [[tower[6],38,.63],[wing[3],23,.34],[fin[3],20,.32]]){
    const [x,y,z]=v.hi,cen=[x,y+.25,z+.44];
    glow(cen,size,size,scale(gold,g*.273),0,-1);
    glow(cen,size*1.24,size*.046,scale(pearl,g*.78),0,-1);
    glow(cen,size*.133,size*.18,scale(pearl,g*2.17),0,-1)
  }
  // Needle-thin structural mullions with amber pools of reflected light.
  for (const [x,y,z,k] of [[518,388,541,.17],[536,276,535,.41],[547,381,525,.19],
    [596,313,525,.41],[600,214,525,.43],[630,246,531,.27],[651,345,532,.28]]) {
    const X=unproject(x,437,z)[0];
    const at=Y=>[X,unproject(x,Y,z)[1],2.6-z];
    glow(at(y+157),2.9,95,scale(gold,.13*k));
    glow(at(y+207),.9,122,scale(gold,.63*k));
  }
  // Keep each original midpoint datum and the undecorated far silhouette.
  // The station uses the same metric glass as the other close elevations.
  landmark('junction',null,[],490,1,pearl,[
    [482,9,706,.11,.67],[495,3,685,.22,.64],
    [506,1,674,.07,.71],[514,-1,668,.27,.55],
    [524,3,670,.07,.75]
  ],16);
  landmark('gables',655,[17],469,1,gold,[
    [655,10,560,.35,.93,.46,[632]],[661,3,557,.08,.82,.39,[632]],
    [673,0,556,.17,.92,.34,[630]],[682,-2,565,.17,.91,.57,[627]],
    [691,2,576,.14,.82,.45,[626]],[709,7,582,.04,.92,.51,[623]]
  ],17);
  landmark('sapphire',655,[21],466,2,ice,[
    [573,7,610,.13,.64,.91,[602]],
    [577,4,577,.68,.83,.56,[598]],
    [587,0,560,.90,.74,.54,[592]],
    [597,-2,558,.21,.78,.69,[590]],
    [602,-2,556,.62,.83,.68,[590]],
    [617,4,557,.09,.89,.59,[588]]
  ],15);
  for(const [x,level,height,w,c] of [
    [351,1.35,181,12,amber],[429,1.23,155,9,amber],
    [526,.47,212,9,gold],[544,.48,264,6,gold],[577,1.96,172,4,blue],
    [601,2.84,189,10,ice],[630,.61,241,7,gold],[652,.62,176,7,gold]
  ]) {
    const p=unproject(x,790,461);
    const q=unproject(x+2,790-height,466);
    beam(p,q,w*.59,w*.12,scale(c,level),2.9);
    beam(p,q,.84,.21,scale(c,level*1.81),1.85);
    glow(unproject(x,765,430),w*1.53,height*.31,scale(c,.071*level));
  }
  glow(unproject(489,778,435),173,76,[.056,.012,.004]);
  glow(unproject(607,748,443),82,147,[.034,.015,.004]);
  glow(unproject(748,785,481),83,63,[.047,.019,.006]);

  // Outer wards: low crescents and clusters with independent colour accents.
  // Keep the broad eastward view through to the planet entirely unobstructed.
  const pads=[];
  function ward(x,z,w,d,h,angle,kind,color,edges,windows,detail=0,base=-6) {
    const s=Math.sin(angle),c=Math.cos(angle);
    const lip=.12+random()*.14;
    const slope=random()*.15*h;
    const cut=lower=>lower&&detail===2?slope:0;
    const railHeight=detail>0?h*(.73+random()*.18):-200;
    const plan=[[-.5,-.5+lip],[-.5,.5-lip],[-.5+lip,.5],[.5-lip,.5],
                [.5,.5-lip],[.5,-.5+lip],[.5-lip,-.5],[-.5+lip,-.5]];
    const hull=plan.map(([u,v],i)=>{
      const tx=x+u*w*c+v*d*s,tz=z+v*d*c-u*w*s;
      const height=h-cut(i<2||i===7);
      return {
        lo:[tx,base,tz],hi:[tx,height,tz],light:edges*(i%2?1:.13),
        fac:windows*(i%2?.6:1.),shade:.64+.57*random(),
        rails:[railHeight,detail>1?h*.57:-200,-200,-200]
      };
    });
    for(let i=0;i<8;i++) wall(hull[i],hull[(i+1)%8],kind,color);
    for(let i=1;i<7;i+=2) {
      sheet(hull[0].hi,hull[i].hi,hull[i+1].hi,hull[i+2].hi);
      if(base>12)sheet(hull[0].lo,hull[i].lo,hull[i+1].lo,hull[i+2].lo,basalt);
    }
    if(h>100 && detail>0) pads.push([x,z,w,d,h,angle,detail,color]);
    if(detail && random()<.65) beacon(hull[3].hi,.78);
    if(detail===1 && h>100){
      ward(x,z,w*.5,d*.71,h+7+random()*9,angle,kind,color,.04,.66,0,h-1);
    }
  }
  const palette=[gold,pearl,copper,ice,violet,blue,pearl];
  for(let j=0;j<3;j++){
    const n=62+16*j;
    for(let i=0;i<n;i++){
      const t=(i+random()*.81)/n;
      const theta=(56+248*t)*Math.PI/180;
      const dist=379+j*133+random()*115;
      const arch=.5+.5*Math.cos(28*t+1.54);
      const setback=Math.min(1,t*11,(1-t)*10);
      const h=(24+random()*69+j*22+setback*arch*random()*108)*(.49+.51*setback);
      const color=palette[Math.floor(random()*palette.length)];
      const accent=random();
      const kind=random()<.27?2:3;
      const edge=accent<.34?.11:.38*random();
      const windows=.61+random()*.54;
      const shape=accent>.63?1:(accent>.49?2:0);
      ward(Math.sin(theta)*dist,-Math.cos(theta)*dist,15+random()*37,
        16+random()*32,h,-theta+random()*.46,kind,color,edge,windows,shape);
    }
  }

  // The outer wards interrupt the horizon behind the old tram route.
  for(let side of [-1,1]){
    for(let i=0;i<28;i++) {
      const following=i<15;
      const a=following?327+13*random():(i-15)*26;
      const b=following?-77+29*i:337+26*random();
      ward(side*a,b,35,39,17+random()*43,random()*.13,3,
        random()<.45?pearl:ice,.06,.67,0,-54);
    }
  }
  for(const [x,z,w,d,h,yaw,type,tint] of pads){
    if(type===1){
      const rise=h+14+random()*16;
      ward(x,z,w*.32,d*.31,rise,yaw,2,tint,.15,.48,0,h);
      if(random()<.64) {
        const tip=rise+9+random()*28;
        ward(x,z,.82,.82,tip,yaw,3,tint,.26,.12,0,rise-.4);
        beacon([x,tip,z],.82);
      }
    }else {
      // Reinforced vertical cheeks alternating with small service towers.
      const dx=Math.sin(yaw)*d*.46, dz=Math.cos(yaw)*d*.46;
      for(const side of [-1,1]) {
        const crown=h*(.37+.58*random());
        ward(x+dx*side,z+dz*side,w*.37,d*.38,crown,yaw,2,tint,.59,.59);
      }
    }
  }
  function spar(a,b,r,light=basalt){
    const axis=new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize();
    const left=axis.clone().cross(Math.abs(axis.y)>.98?
      new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0)).normalize().multiplyScalar(r);
    const up=left.clone().cross(axis);
    function flanks(p,v) {
      const q=v.toArray();
      return [p.map((n,i)=>n+q[i]),p.map((n,i)=>n-q[i])];
    }
    for(const flank of [left,up]){
      const [l0,l1]=flanks(a,flank), [r0,r1]=flanks(b,flank);
      sheet(l0,r0,r1,l1,light);
    }
  }
  function drum(x,z,r0,r1,y0,y1,colour,segments=44) {
    const p=(i,r,h)=>[x+r*Math.sin(i*2*Math.PI/segments),h,z+r*Math.cos(i*2*Math.PI/segments)];
    for(let i=0;i<segments;i++){
      sheet(p(i,r0,y0),p(i+1,r0,y0),p(i+1,r1,y1),p(i,r1,y1),colour);
    }
  }
  // Observatory over the southern skyline. A double gallery, twelve radial
  // supports and four guy wires make a legible silhouette down Lantern Row.
  {
    const x=0,z=538;
    const polar=(i,r,h)=>[x+r*Math.sin(i*Math.PI/6),h,z+r*Math.cos(i*Math.PI/6)];
    ward(x,z,45,42,133,.23,3,ice,.34,.88,2);
    ward(x,z,24,24,244,.40,2,ice,.42,1.);
    ward(x,z,16,16,284,.40,3,ice,.67,.89,0,223);
    drum(x,z,10,22,194,204,roof);
    drum(x,z,22,22,204,206,[.13,.31,.57]);
    drum(x,z,22,24,206,211,basalt);
    drum(x,z,24,16,211,221,roof);
    drum(x,z,12,33,225,238,roof);
    drum(x,z,33,33,238,240,scale(ice,2.16));
    drum(x,z,33,37,240,242,basalt);
    drum(x,z,37,37,242,246,basalt);
    drum(x,z,37,38,246,246.7,scale(ice,3.4));
    drum(x,z,38,11,246.7,248,roof);
    drum(x,z,9,4,270,299,roof,14);
    drum(x,z,4,4,299,302,scale(ice,2.8),14);
    drum(x,z,4,.54,302,326,basalt,14);
    beacon([x,326,z],1.41);
    for(let i=0;i<12;i++){
      spar(polar(i,10,198),polar(i,35,242),.83);
      spar(polar(i,11,190),polar(i,35,241),.20,scale(ice,.74));
      if(i%3===0) {
        spar(polar(i,35,247),polar(i,3,303),.38);
        beacon(polar(i,36,248),.89);
      }
      glow(polar(i,35,245),11.4,6.1,scale(ice,.25));
    }
  }
  // Eastern shipping exchange and the suspended western hotel. The bridge
  // volumes are elevated, with an open span visible from the riverside.
  for(const dir of [-1,1]){
    const x=dir*473, z=dir<0?49:-59;
    const lamp=dir<0?[1,.19,.38]:[.093,.78,1.];
    for(const k of [-1,1]){
      const h=dir<0?237+k*18:221+k*31;
      ward(x,z+42*k,48,38,h,.14*dir,3,lamp,.76,.95,2);
      ward(x-dir*14,z+42*k,7,11,h+2,.16*dir,2,lamp,.78,.54);
      ward(x-dir*21,z+48*k,9,8,h-24,.16*dir,3,lamp,1.0,.71);
      for(let offset of [1,7]){
        const p=[x-dir*25,h-28,z+42*k+offset];
        spar([p[0],33,p[2]],p,.53,scale(lamp,1.32));
        glow(p,11,11,scale(lamp,.35));
      }
      if(k===1)beacon([x-dir*14,h+3,z+42*k],1.05);
    }
    const y=dir<0?191:161;
    ward(x,z,21,79,y+.5,0,4,lamp,.37,1.25,0,y-12);
    ward(x,z,12,65,y-58,0,3,lamp,.06,.94,0,y-64);
    for(const floor of [y-12,y-59]) {
      const near=x-dir*(floor===y-12?11:7);
      spar([near,floor,z-30],[near,floor,z+30],.46,scale(lamp,2.18));
      for(let i=-2;i<3;i++){
        glow([near-dir*1.5,floor,z+10*i],12,12,scale(lamp,.12));
      }
    }
    for(let i=-2;i<=2;i++) {
      spar([x-dir*10,y+.5,z+i*10],[x-dir*10,y-12,z+i*10],.61);
    }
    if(dir<0) {
      for(const offset of [-7,7]) {
        const sag=t=>[x+offset,y+6+.036*t*t,z+t];
        for(let t=-32;t<32;t+=4){
          spar(sag(t),sag(t+4),.68);
          spar(sag(t),[x+offset,y,z+t],.24,scale(lamp,.99));
        }
      }
      drum(x,z+42,10,5,249,267,roof,16);
      drum(x,z+42,5,5,267,269,scale(lamp,2.4),16);
      drum(x,z+42,5,.68,269,297,basalt,16);
      beacon([x,297,z+42],1.05);
    }
  }
  // Survey access for the scale model at the assembly. These are the ten
  // existing corner profiles, retained by reference without duplicating vertices.
  scene.userData.civicProfiles=towers;
  scene.userData.returnWorks=towers.find(q=>q.name==='foundry');
  scene.userData.islandShaft=towers.filter(q=>['atrium','meridian','spire','promenade'].includes(q.name));
  const plan=planObservatory(towers);
  for(const draw of doors)draw(plan);
  const nearSkin=open.finish('Meridian · open observation bays');
  const farSkin=closed.finish('Meridian · skyline glazing');
  const updateTowers=buildDowntownTowers(city,towers,uniforms,searchlight,plan);
  facades.finish('Crown, exchange, civic district and outer crescents');
  volumes.finish('Beacon lanterns, light shafts and river haze');
  const updateEstuary=buildEstuary(city,clock);
  return function update(timeSeconds,camera){
    clock.value=timeSeconds;
    scene.userData.epoch?.skyline(timeSeconds,wave);
    nearSkin.visible=updateTowers(timeSeconds,camera);
    farSkin.visible=!nearSkin.visible;
    updateEstuary(timeSeconds);
  };
}

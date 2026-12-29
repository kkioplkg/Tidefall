import * as T from 'three';
import {onSill} from './upper-water-plan.js';
import {inlet,guild} from './inlet-plan.js';
import {buildRiverWards} from './estuary-life.js';
import {random} from './sky.js';

// Secondary districts beyond the flight limits. Windows, rooftop plant,
// window blinds and minor road traffic share a single instanced material.
// Repeat the parcel seed, including on both legs of an offline render.
const masonry=0,glass=1,slab=2,light=3,plant=4,road=5,carriage=6,marker=7;
const tones=[0x2a2431,0x1f2433,0x38313a,0x232431,0x332a31,0x282936,0x423138];
const indigo=0x191927,steel=0x414150,tin=0x292936,iron=0x1c1b26,slate=0x2d313d;
const orange=[1.24,.478,.114],blue=[.158,.446,.78],milk=[.86,.682,.466],red=[1.29,.082,.05];
const tint=(c,g)=>[c[0]*g,c[1]*g,c[2]*g];
const sides=[-1,1];

function envelope(clock){
  return new T.ShaderMaterial({
    uniforms:{uTime:clock,uRun:{value:1}},
    vertexShader:/* glsl */`
      attribute vec2 parcel;
      varying vec3 shade,local,site,scale,n;
      varying vec2 plan;
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        site=p.xyz;shade=instanceColor;n=normal;plan=parcel;
        local=(position+.5)*scale;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:/* glsl */`
      varying vec3 shade,local,site,scale,n;
      varying vec2 plan;
      uniform float uTime,uRun;
      float hash(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float line(float x,float r,float f){
        return max(0.,min(1.,r/f))*(1.-smoothstep(r-f,r+f,abs(x)));
      }
      void main(){
        vec3 ray=cameraPosition-site;
        float dist=length(ray),level=smoothstep(1.,63.,site.y);
        float mode=plan.x,seed=plan.y;
        vec3 c=shade*(.617+.294*n.y+.106*n.z-.211*n.x);
        float u=abs(n.z)>.5?local.x:local.z;
        float w=abs(n.z)>.5?scale.x:scale.z;
        float h=scale.y;
        float hill=smoothstep(55.,213.,cameraPosition.y)*(1.-smoothstep(-443.,-202.,site.z));
        float visibility=1.-smoothstep(350.,932.+253.*hill,dist);
        vec2 st=vec2(u,h-local.y);
        vec2 aa=max(vec2(.005),fwidth(st)*.52);
        if(mode<1.5){
          float cool=step(.618,fract(seed*.217));
          if(abs(n.y)<.5){
            vec2 dim=vec2(w,h);
            float typ=step(.5,mode);
            vec2 size=dim/max(vec2(1.),floor(dim/vec2(mix(2.31+.53*fract(seed),1.64,typ),3.13)+.18));
            vec2 q=st/size,cell=floor(q);
            vec2 f=aa/size,uv=fract(q)-.5;
            float owner=hash(cell+seed);
            float row=hash(vec2(seed,cell.y));
            float zone=hash(vec2(seed+floor(cell.x*.34),cell.y));
            float occupied=smoothstep(.604,.941,owner*.61+zone*.254+row*.136);
            float pane=line(uv.x,mix(.279,.43,typ),f.x)*line(uv.y,mix(.259,.354,typ),f.y);
            float sill=line(uv.y-.314,.027,f.y);
            float trim=line(abs(uv.x)-.468,.019,f.x);
            float blind=line(uv.y+.086,.033,f.y)*step(.549,zone);
            float sky=.5+.5*sin(1.021*seed+ray.x/max(1.,dist)*7.);
            vec3 color=mix(vec3(1.,.481,.198),vec3(.238,.566,.862),clamp(cool*.78+.37*zone,.0,1.));
            vec3 surface=mix(vec3(.006,.007,.012),vec3(.018,.029,.051),typ*sky);
            float entrance=(.097+.53*owner+.47*sill)*occupied*visibility;
            surface+=color*entrance*(1.-.77*blind);
            float fade=1.-smoothstep(.21,.72,max(f.x,f.y));
            c=mix(c,surface,pane);
            c+=shade*(.54*sill+.36*trim)*fade;
            c+=color*(.013+.018*row)*visibility*(1.-fade);
            c*=.57+.43*smoothstep(.0,2.1,min(u,w-u));
            // Storeys near the base catch the light under the street canopy.
            c+=vec3(.124,.047,.009)*exp(-abs(site.y-1.88)*.58)*(.13+owner)*visibility;
            if(mode>.5){
              float inlay=line(abs(uv.y)-.44,.041,f.y);
              c+=color*inlay*step(.959,row)*.369;
            }
          }else{
            vec2 p=local.xz;
            vec2 grid=abs(fract(p/3.1)-.5);
            float gap=line(grid.x-.49,.011,.043)+line(grid.y-.49,.011,.043);
            c*=.667+.23*hash(floor(p/3.1))-.114*gap;
            c+=vec3(.022,.015,.021)*(.15+.57*hash(floor(p/11.)));
          }
        }else if(mode<2.5){
          c*=.812+.148*hash(floor(st/3.91));
        }else if(mode<3.5){
          c=shade;
        }else if(mode<4.5){
          float x=abs(n.y)>.5?local.x:local.y;
          float blade=mix(.27+fract(x*2.79)*.62,.49,smoothstep(.031,.278,fwidth(x)));
          c*=blade;
          c+=vec3(.016,.014,.021)*line(fract(x/3.)-.5,.035,.033);
        }else if(mode<5.5){
          // A few small, opposing pools of light move along the actual
          // divided avenues. The roads are beyond the playable territory.
          bool east=scale.x>scale.z;
          float a=east?local.x:local.z;
          float b=(east?local.z:local.x)-(east?scale.z:scale.x)*.5;
          float f=max(.11,fwidth(a));
          float width=max(.13,fwidth(b));
          float period=31.+16.*fract(seed);
          float travel=a+sign(b)*uTime*(7.08+fract(seed)*2.28);
          float d=abs(fract((travel+seed*46.)/period)-.5)*period;
          float passing=exp(-d*d/(1.47+f*f))*line(abs(b)-1.58,.46,width);
          vec3 vehicle=b>0.?vec3(.971,.515,.193):vec3(.833,.164,.057);
          float pool=exp(-abs(fract(a/23.)-.5)*12.)*line(abs(b)-2.84,1.7,width);
          c=vec3(.009,.008,.014)+vehicle*(passing*.71+pool*.093)*visibility;
        }else if(mode<6.5){
          float q=abs(fract(local.x*.633)-.5);
          float cabin=line(local.y-1.68,.633,aa.y);
          float glow=line(q,.337,aa.x*.633)*cabin;
          float end=1.-step(.5,abs(n.z));
          c*=1.-.76*cabin;
          c+=mix(vec3(.047,.156,.317),vec3(.751,.614,.421),step(.284,hash(floor(local.xy))))*glow*(1.-end);
          c+=vec3(.071,.338,.564)*line(local.y-.621,.076,aa.y);
        }else{
          c=uRun*(shade.r-.5)>0.?vec3(2.,1.54,.916):vec3(1.42,.062,.02);
        }
        // The lower slopes scatter warmer light. Roof silhouettes have
        // lower contrast than the illuminated riverfront and the gold tower.
        float far=smoothstep(368.,1169.,dist);
        vec3 air=mix(vec3(.069,.038,.069),vec3(.138,.062,.067),far*(1.-level*.66));
        float fog=1.-exp(-dist*dist*.00000123);
        c=mix(c,air,fog);
        // Backwater sodium haze at the foot of the exchange. Only affects
        // the middle distance, leaving the nearer roofs and hilltops clear.
        float warmth=smoothstep(290.,595.,dist)*(1.-smoothstep(22.,72.,site.y));
        float inlet=1.-smoothstep(95.,282.,abs(site.x));
        c+=vec3(.021,.008,.004)*inlet*warmth;
        float upland=smoothstep(44.,227.,cameraPosition.y)*smoothstep(277.,635.,dist)*
          (1.-smoothstep(-413.,-112.,site.z));
        vec3 highAir=mix(vec3(.016,.022,.056),vec3(.068,.068,.135),far);
        c=mix(c,c*(1.-fog*.586)*vec3(.653,.812,1.)+highAir*(.091+.526*fog),upland);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

function district(root,shader,rng,name){
  const units=[];
  const part=(x,y,z,w,h,d,color,k=slab,a=0)=>{
    units.push({x,y,z,w,h,d,color,k,a,seed:rng()*991.71});
  };
  function finish(){
    const geo=new T.BoxGeometry(),params=new Float32Array(units.length*2);
    const mesh=new T.InstancedMesh(geo,shader,units.length);
    const M=new T.Matrix4(),S=new T.Vector3(),c=new T.Color();
    units.forEach(({x,y,z,w,h,d,color,k,a,seed},i)=>{
      M.makeRotationY(a).scale(S.set(w,h,d)).setPosition(x,y+h*.5,z);
      mesh.setMatrixAt(i,M);
      mesh.setColorAt(i,Array.isArray(color)?c.setRGB(...color):c.set(color));
      params[i*2]=k;params[i*2+1]=seed;
    });
    geo.setAttribute('parcel',new T.InstancedBufferAttribute(params,2));
    mesh.name=name;root.add(mesh);
    return mesh;
  }
  return {part,finish};
}

// The train is 74 m long. The distant two-deck shed covers its entire
// offstage run, with no new volume in the passenger tunnel or city limits.
function coachSheds(root,shader,rng){
  const {part,finish}=district(root,shader,rng,'Estuary · railway workshops');
  for(const side of sides){
    const b=(x,...args)=>part(side*x,...args);
    const glow=side<0?orange:blue;
    b(249.87,-5.26,64,139.11,5.249,74.2,indigo);
    b(249.87,20.024,64,139.12,1.06,18.52,slate);
    b(249.87,21.084,64,139.12,.24,18.74,steel);
    b(249.87,21.324,64,139.12,.1,18.02,indigo);
    b(319.46,-.1,64,.142,20.17,18.42,steel,plant);
    for(const s of sides){
      b(249.87,0,64+s*8.63,139.12,20.07,1.12,iron,plant);
      b(249.87,6.4,64+s*9.32,139.12,.91,.36,steel);
      b(249.87,11.09,64+s*9.32,139.12,5.88,.36,0x313746,glass);
      b(249.87,18.72,64+s*9.33,139.12,.68,.37,tin);
      for(let j=0;j<14;j++){
        const u=181.27+10.47*j;
        b(u,.02,64+s*9.6,.68,20.12,.74,slate);
        if(j%4===2)b(u+5.16,18.66,64+s*9.64,9.53,.186,.18,glow,light);
      }
      for(let j=0;j<7;j++){
        const x=190.23+j*19.9;
        const w=j%3===1?17.25:14.83,d=11+7.9*rng(),z=64+s*(10.08+d*.5);
        const h=7.81+rng()*9.5+(j%4===0?9.4:0);
        b(x,0,z,w,h,d,tones[(j+(s<0?1:3))%7],masonry);
        b(x,h,z,w+.35,.481,d+.33,indigo);
        b(x+.21,h+.481,z,w*.58,1.47,d*.44,slate,plant);
        if(j===1||j===5){
          b(x,h+.481,z,w-.939,9.18,d-.762,slate,glass);
          b(x,h+9.661,z,w,1.29,d,tin,plant);
          b(x,h+10.951,z,w*.73,2.316,d*.61,tin);
          b(x,h+9.624,z+s*d*.5,w-.72,.161,.149,glow,light);
        }
      }
    }
    for(let j=0;j<5;j++){
      const x=193.72+27.71*j;
      b(x,21.437,64,24.62,2.238,11.61,tin,plant);
      b(x,23.675,64,24.67,.396,11.88,steel);
      if(j%2===1){
        b(x,24.071,64,20.21,18.12,10.59,tones[j],glass);
        b(x,42.191,64,20.43,.91,10.753,indigo);
        b(x,43.101,64,13.29,3.212,7.481,slate,plant);
      }
    }
    // Two quiet residential blocks beyond the workshop, giving the yard
    // a finer silhouette instead of a single blank horizontal wall.
    for(let j=0;j<4;j++){
      const x=193.97+34.73*j,z=17.1;
      const h=(side===1?[48,36,58,22]:[37,63,44,32])[j];
      b(x,-5.22,z,24.33,h+5.22,16.13,tones[j+2],masonry);
      b(x,h,z,24.72,.71,16.47,steel);
      b(x,h+.71,z,16.97,5.86,12.94,tones[j],glass);
      b(x,h+6.57,z,13.21,.721,10.4,tin);
      if(j%2===0)b(x-7,h+6.57,z,.56,4.48,.54,slate);
    }
  }
  finish();
}

// Residential clusters on stepped ground. The ridge stays well below
// the planet. Open saddles separate the hilltops, revealing the next row.
function outerSlopes(root,shader,rng){
  // Keep the pattern of occupied windows independent of the lot layout.
  const lights=random(543091);
  const {part:b,finish}=district(root,shader,lights,'Estuary · outer terraces');
  const spot=(x,z,c,d,r,s)=>Math.exp(-((x-c)*(x-c)/(r*r)+(z-d)*(z-d)/(s*s)));
  for(let j=0;j<15;j++){
    const z0=-570-39.7*j;
    const theta=.083*Math.sin(j*.41);
    for(let k=-28;k<=28;k++){
      const x=k*36+Math.sin(j*.59)*11+(rng()-.5)*4;
      const z=z0+Math.sin(k*.391)*4+(rng()-.5)*3.8;
      if(Math.hypot(x,z)>1164)continue;
      if(x< -92&&x> -347&&z> -623)continue;
      const ridge=spot(x,z,28,-742,91,81)+1.42*spot(x,z,352,-855,116,111)+
        .95*spot(x,z,211,-612,59,42)+.75*spot(x,z,161,-944,88,51)+
        1.21*spot(x,z,593,-694,113,87)+1.11*spot(x,z,-583,-657,96,171)+
        1.46*spot(x,z,734,-531,128,164);
      const river=69+Math.sin(z*.016)*42;
      if(Math.abs(x-river)<17&&z<-653)continue;
      const park=rng();
      if(park<.077&&ridge<.31)continue;
      const w=17+rng()*11,d=18+rng()*12;
      const scale=x>143||x< -429?Math.min(1,Math.max(0,(-z-545)/68)):0;
      const dx=scale*(9.47*Math.sin(z*.027+x*.008)+3.72*Math.sin(z*.045));
      const dz=scale*(10.05*Math.sin(x*.019)+3.89*Math.cos(x*.043-z*.011));
      const a=theta+.057*Math.cos(k*.643)+scale*(.203*Math.sin(z*.022-x*.0043)+.078*Math.cos(x*.039));
      const cos=Math.cos(a),sin=Math.sin(a);
      // Consume the same seed stream even on lots now occupied by the four districts.
      const reclaimed=x> -429&&x<132&&z> -960&&z< -535||inlet(x+dx,z+dz)||
         (x> -842&&x<117&&z< -974);
      const bx=x+dx,bz=z+dz;
      const p=(w,h,d,y,c,mode=masonry,dx=0,dz=0)=>{
        if(reclaimed)return;
        // The upper water garden takes two plots. Still advance the old
        // window seed once per piece so the other slopes don't change.
        if(onSill(bx,bz)){lights();return}
        b(bx+dx*cos+dz*sin,y,bz+dz*cos-dx*sin,w,h,d,c,mode,a);
      };
      const name=Math.floor(rng()*tones.length);
      const bed=1.44+Math.max(0,-z-785)*.048;
      const top=bed+5+Math.floor((rng()*.65+.35)*(2.44+12.47*ridge)+rng()*2.71)*3.21;
      // The saddle just east of the exchange is a protected view to the
      // planet, even from a pedestrian's eye height at the first railing.
      const h=top*(1-.405*spot(x,z,95,-764,96,351));
      const major=top>37&&rng()>.23;
      if(major){
        const dx=(name%2?-1:1)*w*.116;
        p(w,13.26,d,-4,tones[name]);
        p(w*.701,h-9.26,d*.741,9.26,tones[(name+2)%7],glass,dx);
        p(w*.738,.93,d*.767,h,tin,plant,dx);
        p(w*.51,3.77,d*.532,h+.93,tones[name],name%3?masonry:glass,dx);
        if(name<4)p(w*.293,h*.42,d*.553,9.26,tones[1],masonry,-2.92*dx,d*.109);
        if(name===5||name===2)p(w*.69,.236,d*.747,h-3.41,tint(honeyLight(k),.52),light,dx);
        if(rng()>.66)p(1.031,1.22,1.031,h+4.7,tint(red,.63),light,dx);
      }else{
        const steps=z> -868&&name%3===2&&h>=14.;
        const edge=steps?h-6.46:h;
        p(w,edge+4,d,-4,tones[name],name%4===1?glass:masonry);
        if(steps){
          p(w*.691,6.46,d*.821,edge,tones[(name+3)%7],glass,w*.129);
          p(w*.604,1.22,d*.482,h,tin,plant,w*.138);
        }else if(z>-779||park>.72){
          if(name%3===0)p(w*.389,2.43,d*.32,h,iron,plant,-w*.24,d*.267);
          else if(name%3===1)p(w*.73,1.57,d*.283,h,slate,plant,.31,-d*.18);
          else p(w*.33,3.37,d*.64,h,tones[1],masonry,w*.19);
        }
      }
    }
  }
  // Back streets continue around each end of the basin. Stagger their
  // corner towers so there is no hard cut between the two generated grids.
  for(let side of sides){
    for(let j=0;j<23;j++){
      const x=side*(455+j*29.11);
      for(let k=0;k<14;k++){
        const z=-540+k*29.47+(rng()-.5)*4.31;
        if(Math.hypot(x,z)>1152||rng()<.19)continue;
        if(Math.abs(x)<489&&z> -440)continue;
        const center=spot(Math.abs(x),z,582,-501,113,109)+
          1.19*spot(Math.abs(x),z,831,-241,184,104);
        const h=12+(5.28*rng()+center*(8.71+13*rng()))*3.04;
        const blockWidth=17+6*rng(),blockDepth=18+6*rng();
        if(guild(x,z))continue;
        b(x,-4,z,blockWidth,h,blockDepth,tones[(j+k)%7],j%3===0?glass:masonry,.071*side);
        if(h>51)b(x,h-4,z,12.32,5.3,13.51,slate,plant,.071*side);
      }
    }
  }
  finish();
}

function lowerWard(root,shader,rng){
  const {part:b,finish}=district(root,shader,rng,'Estuary · residential waterfront');
  // Vary the massing within each plot, keeping each tier plumb. Avenue
  // centre lines follow gaps between plots; each stops at a real junction.
  const C=-1.5,span=25.7;
  for(let j=0;j<5;j++){
    const z=-419.1-j*26;
    for(let i=0;i<17;i++){
      const x=-18.2+i*span;
      if(j>1&&j<4&&[0,4,11,16].includes(i))continue;
      const h0=rng(),type=Math.floor(rng()*6);
      const w=14.53+4.481*rng(),d=13.34+5.23*rng();
      const c=tones[(i*3+type)%7];
      const relief=5.34+9.3*Math.pow(Math.sin(.47*i-.16*j),2);
      const step=i>1&&i<6?Math.floor(j*.65):0;
      const h=3.01*Math.max(2,Math.floor((5+j*3.67+h0*relief)/3.01)-step);
      const row=j===0||j===1;
      b(x,C,z,w,h-C,d,c,row?masonry:type%2);
      b(x,h,z,w+.406,.44,d+.431,slate);
      if(!row&&type%3===1){
        const sh=i<=5?(i===1?6.52:3.87):2.63+3.25*type;
        b(x,h+.44,z,w*.72,sh,d*.78,tones[(i+j+3)%7],glass);
        b(x,h+.44+sh,z,w*.734,.47,d*.813,indigo);
        b(x-.61,h+.90+sh,z,w*.51,2.84,d*.42,slate,plant);
        if(j===4&&h>20)b(x,h+sh-1.24,z+d*.395,w*.636,.138,.241,tint(honeyLight(i),.51),light);
      }else if(type%3===0){
        b(x-w*.17,h+.44,z,w*.57,3.437,d*.847,tin,masonry);
        b(x-w*.17,h+3.877,z,w*.6,.293,d*.875,steel);
        b(x+w*.332,h+.44,z+1.76,3.67,1.88,d*.371,indigo,plant);
      }else{
        b(x,h+.44,z,w*.53,.764,d*.53,tin,plant);
        if(row){
          b(x+w*.338,h+.44,z-d*.279,2.91,2.74,3.43,c);
          b(x+w*.338,h+3.18,z-d*.279,3.032,.317,3.63,indigo);
        }
      }
      if(j<2&&type%2===0){
        b(x,2.74,z+d*.5+.349,w*.82,.241,1.664,slate);
        b(x,2.683,z+d*.5+1.18,w*.656,.084,.087,tint(honeyLight(i),.44),light);
      }
    }
  }
  for(let j=0;j<=5;j++)b(187.56,-1.47,-406.1-j*26,439.18,.054,5.231,iron,road);
  for(let i=0;i<17;i++)b(-5.35+i*span,-1.47,-470.86,5.629,.089,129.37,iron,road);
  // Replaced by the new foundry blocks. Preserve the customs-house
  // sequence: 28 plot heights and eight former three-part roof sheds.
  for(let n=0;n<28+8*3;n++)rng();
  // The last block between two painted freight roads, set back from the
  // centre lines at x=193+32i, z=-347 and -378. A pedestrian gallery
  // crosses the lane between the customs offices above a 6 m clearance.
  for(let i=0;i<5;i++){
    const x=209+i*32,z=-362.6,h=[10.88,12.26,8.54,15.23,13.77][i];
    b(x,-2,z,20.63,h+2,18.73,tones[i+2],masonry);
    b(x,h,z,21.24,.638,19.26,indigo);
    if(i<2){
      b(x+1.43,h+.638,z,14.67,3.22,11.74,tin,glass);
      b(x+1.43,h+3.858,z,14.84,.396,12.09,slate);
    }else{
      for(const s of sides)b(x+s*4.8,h+.638,z,6.14,1.84,15.36,slate,plant);
    }
    for(const s of sides){
      b(x+8.37*s,-1.312,z+9.73,.72,h+1.36,.742,tin);
      b(x+8.37*s,h-1.7,z+10.14,.46,.88,.152,tint(milk,.67),light);
    }
    b(x,2.61,z+10.1,10.46,.23,1.71,steel);
    b(x,2.52,z+10.97,8.29,.129,.115,tint(orange,.69),light);
    if(i===0||i===3){
      b(x+16,6.27,z+1.01,12.33,3.16,4.09,steel,glass);
      b(x+16,9.43,z+1.01,12.43,.39,4.46,indigo);
      b(x+16,6.156,z+1.01,12.43,.12,4.29,tint(blue,.44),light);
    }
    b(x,-1.713,-389.6,18.7,5.21,10.51,tin,masonry);
    b(x,3.497,-389.6,18.98,.38,10.92,iron);
  }
  freightExchange(b);
  finish();
}
const honeyLight=i=>i%4===0?blue:i%3===0?milk:orange;

// Three staggered office wings step down over sorting galleries between
// the last warehouse row and the end of the commuter line.
function freightExchange(b){
  const base=4.16;
  b(426,-4.73,-382,119.61,base+4.73,40.51,indigo);
  b(426,base,-382,119.78,.61,40.64,slate);
  for(const [i,x,z,w,d,h] of [
    [0,380.7,-377.1,19.42,22.61,31.57],[1,411,-386.3,19.88,21.17,49.89],
    [2,437.83,-382.7,17.44,25.62,36.78]
  ]){
    const lip=i===1?blue:milk;
    b(x,base+.61,z,w,h-base-.61,d,tin,glass);
    b(x,h,z,w+.68,.83,d+.62,steel);
    b(x,h+.83,z,w*.641,3.7,d*.736,iron,plant);
    b(x,h-2.43,z,w+.11,.19,d+.12,tint(lip,.86),light);
    for(const s of sides){
      const side=x+s*(w*.5+.13);
      b(side,base+.61,z+d*.36,.62,h-base+.61,1.53,steel);
      b(side,base+.61,z-d*.412,.62,h-base+.61,1.66,steel);
      b(side+s*.331,base+7.03,z-d*.397,.143,h-base-11,.207,tint(lip,.39),light);
    }
    if(i===1){
      b(x-3.49,base+.61,z+d*.5+4.28,10.67,29.82,8.68,tones[2],masonry);
      b(x-3.49,base+30.43,z+d*.5+4.28,11.19,1.14,9.18,indigo);
      b(x+4.61,h+.83,z-3.9,.63,7.39,.63,steel);
      b(x+4.61,h+8.22,z-3.9,.84,.92,.84,red,light);
    }
    if(i<2){
      b(x+15.2,13.18,z-2.37,15.73,6.46,8.23,tin,glass);
      b(x+15.2,19.64,z-2.37,15.76,.48,8.28,slate);
      b(x+15.2,12.977,z-2.37,15.78,.205,8.29,tint(milk,.49),light);
    }
  }
  for(let j=0;j<2;j++){
    const x=457.1+j*17.69;
    b(x,base+.61,-382,14.87,10.58,29.21,tones[2*j],masonry);
    for(let k=0;k<4;k++)b(x,base+11.19,-393+7.21*k,13.39,1.14,6.11,slate,plant);
  }
  b(212.18,-1.482,-542.14,467.02,.104,6.53,iron,road);
  b(421.32,-1.49,-471.03,7.18,.183,138.73,iron,road);
}

function commuterRail(root,shader,rng){
  const track=district(root,shader,rng,'Estuary · interurban line');
  const {part:b}=track,z=-484.12;
  const y=14.18;
  b(187.4,y-1.346,z,428.12,.77,4.063,tin);
  b(187.4,y-.576,z,428.12,.316,3.882,iron);
  for(const d of sides){
    b(187.4,y-.26,z+d*.74,428.12,.258,.208,steel);
    b(187.4,y-.77,z+d*2.037,428.12,.393,.15,slate);
  }
  for(let k=0;k<22;k++){
    const x=-19.6+k*19.4;
    b(x,-1.52,z,1.74,y-.9+1.52,1.71,tin);
    b(x,y-2.24,z,3.44,.96,3.81,slate);
  }
  for(let i of [0,4,11,16]){
    const x=-18.2+i*25.7;
    const outer=i===0||i===16;
    for(const s of sides){
      b(x,-1.54,z+s*8.58,19.87,y+1.41,11.14,tin,masonry);
      b(x,y-.18,z+s*6.34,22.11,.32,8.68,steel);
      b(x,y+.14,z+s*9.96,17.76,4.41,5.63,iron,glass);
      for(const n of sides)b(x+n*9.24,y+.14,z+s*2.49,.531,4.47,.55,slate);
      b(x,y+4.421,z+11.76*s,19.67,.131,.112,tint(i%2?milk:blue,.481),light);
      const length=outer?28.74:11.69;
      for(const n of outer?[i===0?1:-1]:sides){
        const u=x+n*(11.025+length*.5);
        b(u,y-.443,z+s*2.6,length,.58,1.69,slate);
        b(u,y+.137,z+s*3.36,length,1.06,.134,steel);
        b(u,y+.131,z+s*1.878,length,.025,.122,tint(orange,.42),light);
      }
    }
    b(x,y+4.55,z,22.621,.619,24.912,indigo);
    b(x,y+5.169,z,19.03,1.14,21.62,slate,plant);
    if(outer)b(x+(i===0?-1:1)*8.7,y,z,1.693,4.576,7.51,iron);
  }
  track.finish();
  const train=district(root,shader,rng,'Estuary · night local');
  for(let i=-2;i<=2;i++){
    const x=i*8.72;
    train.part(x,y+.117,z,8.33,2.98,2.829,0x65565c,carriage);
    train.part(x,y+3.097,z,8.34,.23,2.92,steel);
    train.part(x,y+3.327,z,4.44,.29,1.7,tin,plant);
    train.part(x,y+.104,z,8.037,.16,2.928,tin);
    for(const s of sides)train.part(x+2.73*s,y-.019,z,1.46,.214,1.68,iron);
    if(i!==2)train.part(x+4.36,y+.29,z,.5,2.36,2.137,iron);
  }
  for(const s of sides){
    for(const t of sides)train.part(s*21.658,y+.892,z+t*.88,.23,.337,.64,s>0?0xffffff:0,marker);
    train.part(s*20.48,y+2.543,z+s*1.464,1.943,.217,.152,tint(blue,1.36),light);
  }
  const local=train.finish();
  local.userData.animated=true;
  // Analytic timetable with braking and a short dwell at each platform.
  const path=[-2.78,84.6,264.5,377.58,264.5,84.6,-2.78];
  const durations=path.slice(1).map((x,i)=>Math.abs(x-path[i])/15.1+1.6);
  const period=durations.reduce((a,b)=>a+b+2.18,0);
  return t=>{
    let tau=((t+4.1)%period+period)%period;
    for(let i=0;i<durations.length;i++){
      shader.uniforms.uRun.value=i<3?1:-1;
      if(tau<2.18){local.position.x=path[i];return}
      tau-=2.18;
      const d=durations[i];
      if(tau<d){
        const u=tau/d,e=1.6/d;
        const s=u<e?.5*u*u/e:u>1-e?1-e-.5*(1-u)*(1-u)/e:u-.5*e;
        local.position.x=path[i]+(path[i+1]-path[i])*s/(1-e);
        return;
      }
      tau-=d;
    }
  };
}

export function buildEstuary(city,clock){
  const root=new T.Group();root.name='Estuary · outer districts';city.add(root);
  const shader=envelope(clock);
  coachSheds(root,shader,random(238339));
  lowerWard(root,shader,random(337951));
  outerSlopes(root,shader,random(7153167));
  const rail=commuterRail(root,shader,random(85191));
  const wards=buildRiverWards(root,clock);
  return t=>{rail(t);wards(t)};
}

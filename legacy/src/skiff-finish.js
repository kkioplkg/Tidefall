import * as T from 'three';
import {ink} from './lettering.js';
import {gauges} from './skiff-instruments.js';

// Material slots share a single draw call. The canopy and the ion shimmer
// use a second pass so that the cockpit is visible through the real windows.
export const paint=0, alloy=1, carbon=2, rubber=3, trim=4, lamp=5, nav=6,
  thrust=7, brake=8, label=9, screen=10, lens=11, vapour=12, grille=13;
export const pearl=0xc2beb1,onyx=0x151722,graphite=0x373e4b,steel=0x8f9cac,
  bronze=0xa77645,copper=0xd58c4c,navy=0x222e43,suede=0x493a37;
export const ice=[.162,.759,1.21],glacier=[.433,1.124,1.41],mint=[.119,1.41,.889],
  ember=[1.426,.521,.084],pale=[2.82,2.716,2.38],ruby=[2.422,.083,.051],fog=[.056,.112,.144];
const tau=Math.PI*2;

function canvas(w,h){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
  texture.anisotropy=4;
  return {g:c.getContext('2d'),texture};
}
const base='#0f1a28',moon='#cfe5e6',orange='#ffae62',teal='#6eeada',cyan='#83dafa';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function poly(g,vertices,c){
  g.fillStyle=c;g.beginPath();
  vertices.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill();
}
function logo(g,x,y,k,c=moon){
  g.save();g.translate(x,y);g.scale(k,k);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    poly(g,[[4,7],[23,-24],[64,-37],[42,-10],[22,-6],[8,19]],c);
    poly(g,[[7,27],[26,-1],[40,-4],[14,33]],c);
    g.restore();
  }
  poly(g,[[0,-36],[10,-23],[0,-6],[-10,-23]],orange);
  g.restore();
}

function transfers(){
  const {g,texture}=canvas(2048,512);
  function tile(i,fn,bg=base){
    g.save();g.translate(512*(i%4),128*Math.floor(i/4));
    g.beginPath();g.rect(0,0,512,128);g.clip();rect(g,0,0,512,128,bg);fn();
    for(let j=0;j<93;j++)rect(g,(23*i+89*j)%512,(97*j+i*3)%128,j%9+1,1,'#1c1e2953');
    g.restore();
  }
  tile(0,()=>{
    logo(g,71,64,.84);
    ink(g,'parallel','KESTREL',264,65,45,moon,252,8,{slant:.18});
    rect(g,404,23,3,79,orange);
    ink(g,'arcade','09',454,66,53,orange,75,3);
  });
  tile(1,()=>{
    rect(g,6,6,500,116,moon);rect(g,10,10,492,108,base);
    rect(g,18,18,94,92,orange);ink(g,'arcade','TF',65,62,35,base,78,4);
    ink(g,'narrow','KX  0907',291,66,74,moon,284,8);
    for(const x of [124,486])for(const y of [25,103])rect(g,x,y,5,5,moon);
  });
  tile(2,()=>{
    ink(g,'arcade','09',119,62,91,moon,162,4);
    for(let i=0;i<3;i++)poly(g,[[201+i*33,122],[219+i*33,122],
      [283+i*33,8],[265+i*33,8]],i===0?orange:moon);
    ink(g,'mono','TIDAL',429,47,39,moon,126,3);
    ink(g,'mono','FLIGHT',429,91,26,orange,139,6);
  });
  tile(3,()=>{
    rect(g,0,0,512,14,orange);
    ink(g,'mono','INTAKE',139,54,41,orange,206,6);
    ink(g,'mono','KEEP CLEAR',142,97,22,moon,213,7);
    for(let i=0;i<25;i++)rect(g,297+7*i,36,1+(i*5)%6,61,moon);
  });
  tile(4,()=>{
    ink(g,'mono','CHARGE',106,37,31,moon,157,1);
    ink(g,'mono','CELL  A/B',109,92,26,cyan,163,4);
    for(let i=0;i<10;i++){
      rect(g,227+26*i,28,20,70,i===9?'#17343f':teal);
    }
  });
  tile(5,()=>{
    ink(g,'mono','THRUST',123,34,31,moon,163,2);
    ink(g,'mono','VECTOR',122,91,28,orange,164,4);
    for(let i=0;i<7;i++)rect(g,253+33*i,27,19,79,'#406784');
  });
  tile(6,()=>{
    rect(g,0,0,512,128,moon);
    ink(g,'parallel','KESTREL',227,65,58,base,357,4,{slant:.14});
    logo(g,461,65,.55,base);
  });
  tile(7,()=>{
    ink(g,'mono','MAINT  //  HX1',157,43,33,moon,256,4);
    ink(g,'mono','MAGNETIC  LIFT',157,93,25,orange,254,7);
    for(let i=0;i<4;i++)poly(g,[[302+44*i,102],[321+44*i,102],[355+44*i,27],[336+44*i,27]],orange);
  });
  tile(8,()=>{
    rect(g,18,15,108,97,orange);
    ink(g,'arcade','09',71,62,42,base,87,8);
    ink(g,'mono','AERO  /  FLUX',283,41,28,moon,236,2);
    ink(g,'mono','CAUTION   HOT',283,91,26,orange,231,8);
    for(let i=0;i<6;i++)rect(g,432+i*9,23,i%4+2,79,moon);
  });
  tile(9,()=>{
    logo(g,89,63,1.11);
    ink(g,'parallel','KESTREL',327,45,35,moon,312,9,{slant:.14});
    ink(g,'mono','NADIR    /    09',323,96,21,orange,304,8);
  });
  tile(10,()=>{
    for(let i=0;i<5;i++)poly(g,[[3+i*49,113],[28+i*49,113],[89+i*49,13],[64+i*49,13]],i===4?moon:orange);
    ink(g,'mono','N-09',392,63,61,moon,174,6);
  });
  // Worn admission stub, tucked under the starboard air vent.
  tile(11,()=>{
    rect(g,1,0,510,127,'#e5c59b');rect(g,0,3,505,5,'#6b3f3d');
    rect(g,0,120,505,4,'#6b3f3d');
    for(const s of [-1,1]){
      g.save();g.translate(95,59);g.scale(s,1);
      poly(g,[[-3,-2],[21,-33],[61,-29],[53,3],[29,18],[16,34]],'#3a2e35');
      poly(g,[[16,-5],[54,-23],[31,2]],'#c98859');
      g.restore();
    }
    ink(g,'parallel','MOTH',273,49,47,'#222433',177,4);
    ink(g,'mono','LIVE  /  22:10',270,93,19,'#4c3442',193,4);
    for(let i=0;i<11;i++)rect(g,389,6+i*11.1,3.6,6.5,'#54363a');
    for(let i=0;i<18;i++)rect(g,411+i*4.75,21,1.1+i%4,51,'#5f3733');
    ink(g,'mono','049',456,95,20,'#643a3c',67,4);
  });
  for(const [i,name] of ['NAV','CAB','EXT','FAN'].entries()){
    tile(i+12,()=>ink(g,'mono',name,256,62,76,moon,302,11));
  }
  return texture;
}

// Build the physical displays on demand for the current view.
export function finish(){
  const deck=gauges(),marks=transfers();
  const state={value:new T.Vector4()};
  const dynamics={value:new T.Vector4()};
  const uniforms={state,dynamics,marks:{value:marks},deck:{value:deck.texture}};
  const common=`
    varying vec3 wp,n,local,tint;
    varying vec2 tc;
    uniform vec4 state;
    uniform vec4 dynamics;
    flat varying int slot;
  `;
  const vertexShader=common+`
    attribute vec4 tintSlot;
    attribute vec3 mechanism;
    void main(){
      local=position;
      vec3 norm=normal;
      if(mechanism.z!=0.){
        float a=mechanism.z>5.?dynamics.x*.235:
          (state.x*4.26+state.z*1.32)*mechanism.z*state.y;
        mat2 twist=mat2(cos(a),sin(a),-sin(a),cos(a));
        local.xy=mechanism.xy+twist*(position.xy-mechanism.xy);
        norm.xy=twist*norm.xy;
      }
      wp=(modelMatrix*vec4(local,1.)).xyz;
      n=mat3(modelMatrix)*norm;
      tint=tintSlot.rgb;slot=int(tintSlot.w+.01);
      tc=vec2(uv.x,uv.y*4.-3.);
      if(slot==10)tc=uv;
      if(slot==12)tc=vec2(tc.x*4.,tc.y*4.-3.);
      if(slot==12&&local.z>2.54){
        local.z+=max(state.z,0.)*.411;
        wp=(modelMatrix*vec4(local,1.)).xyz;
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`;
  const utilities=`
    float hash(vec2 p){
      vec3 h=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
    }
    float line(float x,float w){
      float aa=max(.001,fwidth(x));
      return (1.-smoothstep(w,w+aa,abs(x)))*min(1.,3.*w/aa);
    }
    // Analytic clear coat. Seen from above, the terminal light bands give
    // way to sky, the sodium crown, and cooler reflected traffic near water.
    vec3 exterior(vec3 r){
      vec2 ray=r.xz/max(.08,length(r.xz));
      float dock=1.-smoothstep(2.,25.,wp.y);
      vec3 warm=vec3(.962,.532,.223),cold=vec3(.409,.664,1.);
      vec3 blue=mix(vec3(.008,.012,.026),vec3(.122,.168,.266),smoothstep(-.25,.87,r.y));
      float strip=wp.y+r.y*8.7+r.z*1.56;
      float glass=line(strip-5.92,.113)+line(strip-6.193,.034);
      float roof=wp.x+wp.z*.23+r.x*5.8+r.z*1.43;
      float lights=abs(mod(roof,4.63)-2.311);
      float width=1.-smoothstep(.383,.866,lights);
      blue+=mix(warm,cold,smoothstep(.12,.75,ray.x))*dock*
        (.172*width+1.624*glass+.69*line(lights-.363,.027))*smoothstep(-.114,.37,r.y);
      vec2 position=wp.xz+ray*26.;
      float a=(position.x+position.y*.396)*.079;
      float id=hash(vec2(floor(a),2.13));
      float horizon=r.y+.225*smoothstep(0.,76.,wp.y);
      float h=1.-smoothstep(.241,.574,abs(horizon));
      float windows=(.59+id*.41)*line(fract(a)-.371,.047);
      vec3 colour=mix(cold,warm,step(.514,id));
      blue+=colour*h*(windows*.467+line(horizon-.109,.011)*.46+line(horizon,.024)*.13);
      vec2 meridian=normalize(vec2(-182.,-540.)-wp.xz);
      float d=length(ray-meridian);
      blue+=warm*pow(max(0.,1.-d*.91),12.)*.668*smoothstep(-.4,.13,r.y);
      blue+=cold*line(r.y-.701,.019)*smoothstep(-.4,.45,r.z)*.737;
      return blue;
    }
    float filterWave(float x){
      return cos(x)*(1.-smoothstep(1.52,4.31,fwidth(x)));
    }
  `;
  const solid=new T.ShaderMaterial({vertexShader,uniforms,side:T.DoubleSide,
    fragmentShader:common+utilities+`
      uniform sampler2D marks,deck;
      void main(){
        vec3 v=normalize(cameraPosition-wp),N=normalize(n),c=tint;
        if(dot(v,N)<0.)N=-N;
        float power=state.y,velocity=state.z;
        float dist=length(cameraPosition-wp);
        float facing=clamp(dot(v,N),.0,1.);
        float rim=pow(1.-facing,3.61);
        vec3 r=reflect(-v,N);
        float top=max(N.y,0.);
        float port=sign(local.x),x=abs(local.x);
        float yaw=dynamics.x;
        float lift=clamp(dynamics.y,-1.,1.);
        float impulse=clamp(abs(dynamics.z)-.19*yaw*port,0.,1.);
        vec2 collar=vec2(x-1.118,local.y-.722);
        float radial=length(collar);
        float recess=smoothstep(2.13,2.24,local.z)*(1.-smoothstep(.247,.471,radial));
        float interior=(1.-smoothstep(.61,.756,x))*(1.-smoothstep(.87,1.34,abs(local.z)));
        if(slot==9){
          c*=texture2D(marks,tc).rgb;
          // Tile 5 on the armrest is a seven-segment thrust bias indicator.
          vec2 panel=vec2(512.,128.)*vec2(tc.x*4.-1.,3.-tc.y*4.);
          float column=(panel.x-253.)/33.;
          if(column>=0.&&column<7.&&panel.y>=27.&&panel.y<106.&&fract(column)<19./33.){
            float pct=max(0.,1.-abs(floor(column)-(3.-yaw*3.)));
            c=mix(vec3(.012,.031,.049),vec3(.729,.321,.081),pct*(.24+.62*power));
          }
        }
        else if(slot==10){
          vec3 display=texture2D(deck,tc).rgb;
          c*=display*(.19+.81*power);
          c+=vec3(.016,.027,.041)*(.136+.71*rim+.27*smoothstep(.5,.99,tc.y));
        }
        else if(slot==8){
          float corner=clamp(-port*yaw,0.,1.);
          c*=.162+power*(.424+.624*corner+.632*max(-velocity,0.));
        }else if(slot==7){
          float high=.22+.93*impulse;
          if(local.y<.35)high=.426+.307*lift+.109*impulse;
          float flare=.021*sin(14.*state.x+local.x);
          c*=.082+power*max(.16,high+flare);
        }
        else if(slot==6)c*=.11+power*(.16+.96*pow(max(0.,cos(4.67*state.x)),19.));
        else if(slot==5)c*=.334+power*(.512+.1*impulse);
        else{
          float lit=max(.0,dot(N,normalize(vec3(-.53,.72,-.39))));
          float key=pow(max(0.,dot(r,normalize(vec3(.523,.72,.465)))),91.);
          float edge=pow(max(0.,dot(r,normalize(vec3(-.643,.677,-.355)))),43.);
          float occlude=mix(.36,1.,smoothstep(.067,.758,local.y));
          float well=(1.-smoothstep(.05,.224,abs(x-.701)))*(1.-smoothstep(.44,.91,abs(local.z)*.22));
          occlude*=1.-.355*well-.192*interior;
          vec2 surface=vec2(local.x+local.y*.52,local.z+local.y*.77);
          float grain=hash(floor(surface*731.))-.5;
          float close=1.-smoothstep(1.34,8.36,dist);
          float micro=close*(1.-smoothstep(.0031,.0093,length(fwidth(surface))));
          vec3 light=vec3(.69,.808,1.)*(.131+.144*top+.052*abs(N.x)+.028*abs(N.z));
          light+=vec3(.102,.088,.074)*lit;
          light+=vec3(.089,.034,.012)*max(0.,N.x*.63-N.z*.516);
          vec3 reflected=exterior(r);
          vec3 spark=vec3(.508,.691,.961)*key+vec3(.626,.363,.172)*edge;
          c*=light;
          if(slot==3||slot==4){
            // Satin top-grain leather, charcoal mouldings and switch caps.
            c*=.903+.312*grain*micro;
            c+=vec3(.019,.027,.037)*rim+vec3(.010,.008,.007)*top;
            c+=power*vec3(.002,.009,.012)*exp(-6.3*abs(local.z+.713));
            if(slot==4)c+=reflected*.051+spark*.103;
          }else if(slot==2||slot==13){
            float weave=filterWave((surface.x+surface.y)*1121.)*filterWave((surface.y-surface.x)*981.);
            c*=slot==2?.913+.091*weave:.641+.309*filterWave(479.*(local.y+local.z*.15));
            c+=vec3(.026,.033,.042)*rim+vec3(.009,.013,.021)*top;
            if(slot==2)c+=reflected*(.016+.117*rim)+spark*.092;
          }else{
            float streak=hash(floor(surface*vec2(873.,179.)))-.5;
            float runoff=hash(floor(surface*vec2(269.,38.)));
            float salt=(1.-smoothstep(.12,.752,local.y))*.215*runoff*close;
            if(slot==1){
              // Anisotropic brushed alloy. Colour tints the reflection
              // on the bronze areas and in the turbine recesses.
              float brushed=.952+.072*filterWave((local.y+local.z*.017)*1019.)+.167*streak*micro;
              vec3 metal=clamp(sqrt(tint)*1.58,.18,1.);
              c*=.76;
              c+=metal*reflected*(.291+.279*rim);
              c+=metal*spark*.642;
              c*=brushed;
            }else{
              float pearl=smoothstep(.17,.38,tint.r);
              float coat=.096+.366*rim+.078*(1.-pearl);
              c+=reflected*coat+spark*(.36+.16*pearl);
              c+=vec3(.017,.023,.035)*rim;
              c+=vec3(.011,.015,.019)*grain*micro;
            }
            c*=1.-salt;
          }
          c*=occlude;
          float wash=power*recess*.641*exp(-10.8*abs(radial-.268));
          c+=vec3(.037,.218,.357)*wash*(.311+.715*impulse);
          float back=exp(-8.*abs(local.z-2.466)-11.*abs(local.y-.69));
          c+=vec3(.117,.007,.003)*back*(.47+.33*power);
          c+=vec3(.011,.022,.043)*interior*max(.0,top);
        }
        float haze=smoothstep(17.,202.,length(cameraPosition-wp));
        gl_FragColor=vec4(mix(c,vec3(.064,.053,.112),haze*.86),1.);
      }`});
  const glass=new T.ShaderMaterial({vertexShader,uniforms,side:T.DoubleSide,transparent:true,
    depthWrite:false,forceSinglePass:true,
    fragmentShader:common+utilities+`
      void main(){
        vec3 v=normalize(cameraPosition-wp),N=normalize(n);
        float edge=abs(dot(N,v)),rim=pow(max(.0,1.-edge),2.6);
        if(slot==12){
          float a=clamp((1.-tc.y)*1.28,0.,1.);
          float power=state.y*(.39+.61*abs(state.z));
          float stream=1.+.19*sin(local.x*18.7+tc.y*4.-state.x*6.116);
          gl_FragColor=vec4(tint,power*(.044+.181*rim)*a*a*stream);
        }else{
          vec3 r=reflect(-v,N);
          float dust=step(.997,hash(floor(local.xz*741.+local.y*103.)));
          float opacity=mix(.404+.43*rim,.012+.111*rim,state.w);
          vec3 c=vec3(.007,.018,.041)+exterior(r)*mix(.491,.189,state.w);
          if(local.z< -2.3)opacity*=.52;
          gl_FragColor=vec4(c,min(.972,opacity+dust*.037));
        }
      }`});
  let display;
  return {solid,glass,prepare(camera){
    if(display)deck.refresh(...display,camera.aspect||1.6);
  },update(t,p,on,inside,speed){
    state.value.set(t,+on,T.MathUtils.clamp(speed/36,-1,1),+inside);
    const manual=p.phase==='free';
    const rudder=manual?p.turn||0:(p.roll||0)*5.7;
    const rise=manual?(p.rise||0)/18:0;
    dynamics.value.set(T.MathUtils.clamp(rudder,-1,1),rise,speed/48,p.roll||0);
    display=[p,on,inside,speed];
  }};
}

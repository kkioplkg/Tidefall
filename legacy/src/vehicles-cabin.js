import * as T from 'three';
import {Hull,LIGHT,LABEL,TRIM,VINYL,FLOOR,STATUS,SAFETY,RAIL,GLASS,METAL,DECAL} from './vehicles-material.js';

const navy=0x243342,slate=0x28313f,dark=0x121723,pearl=0x9aa6b4,steel=0x657c8a;
const amber=[1.82,.68,.137],honey=[.88,.63,.36],cyan=[.073,1.02,1.46],white=[1.69,1.77,1.63];

// The middle coach alone has fully open sight lines. Window frames, doors
// and the articulated step are in exactly the same coordinate system as the
// train's exterior. The blank parts of the wall are actual apertures.
export function middleSide(h,s){
  const strip=(a,b,lo,hi,z,d,c,m=TRIM)=>h.box((a+b)/2,(lo+hi)/2,z*s,b-a,hi-lo,d,c,m);
  const inside=(x,y,z,w,t,c,m=TRIM,n=0)=>h.panel(x,y,z*s,w,t,-s,c,m,n);
  const exterior=(x,y,z,w,t,c,m=METAL,n=0)=>h.panel(x,y,z*s,w,t,s,c,m,n);
  for(const [a,b,n] of [[-7.146,-4.65,1],[-3.05,3.05,4],[4.65,7.146,1]]){
    const w=b-a,x=(a+b)/2,step=w/n;
    strip(a,b,.871,1.598,1.728,.128,pearl);
    strip(a,b,2.707,2.898,1.726,.152,slate);
    exterior(x,1.315,1.802,w,.124,0x304f71);
    exterior(x,1.169,1.807,w,.171,navy);
    exterior(x,1.047,1.815,w,.035,0xb58457);
    inside(x,1.57,1.641,w,.041,navy);
    inside(x,2.785,1.638,w,.019,cyan,LIGHT);
    strip(a,b,1.535,1.573,1.647,.082,steel);
    for(let i=0;i<=n;i++){
      const u=a+i*step;
      strip(u-.076,u+.076,1.574,2.741,1.727,.16,navy);
      strip(u-.021,u+.021,1.611,2.703,1.624,.024,steel,RAIL);
      exterior(u,2.145,1.819,.109,1.129,0x121625);
      if(i===n)continue;
      for(const t of [-1,1]){
        const y=t<0?1.604:2.704;
        strip(u+.061,u+step-.061,y-.021,y+.021,1.722,.196,dark);
        for(const d of [-1,1]){
          const xx=u+(d===1?step-.074:.074),dy=t===1?2.709:1.602;
          h.tri([xx,dy,s*1.635],[xx-.069*d,dy,s*1.635],[xx,dy-.08*t,s*1.635],dark,TRIM);
        }
      }
    }
  }
  // Continuous sill fascia, exterior status plate and a route map above doors.
  for(const side of [-1,1]){
    const x=3.85*side;
    strip(x-.85,x+.85,2.826,2.974,1.716,.177,slate);
    h.box(x,2.82,1.528*s,1.616,.206,.048,dark,TRIM);
    inside(x,2.822,1.501,.966,.189,[1.41,1.36,1.32],STATUS,56);
    for(const j of [-1,1]){
      inside(x+.671*j,2.812,1.498,.181,.032,white,SAFETY);
      h.box(x+.836*j,1.872,1.649*s,.063,1.81,.064,0x6d7e89,TRIM);
      h.box(x+.839*j,1.763,1.591*s,.076,.298,.042,navy,TRIM);
      h.box(x+.838*j,1.786,1.566*s,.031,.104,.019,white,SAFETY);
      h.box(x+.836*j,1.24,1.66*s,.027,.51,.069,0xe2aa57,TRIM);
    }
    for(let j=0;j<7;j++)h.box(x,.974,1.62*s+j*.032*s,1.55,.022,.012,steel,TRIM);
  }
  inside(0,2.819,1.538,1.41,.218,[1.17,1.27,1.25],LABEL,53);
  for(const d of [-1,1])inside(2.107*d,2.818,1.535,1.032,.216,[.92,.98,1.03],LABEL,d*s===1?60:61);
}

// Split door leaf. Its window is deliberately not an opaque black panel.
export function middleLeaf(h,x,s,a){
  const frame=(dx,y,w,r,k)=>h.box(x+dx,y,1.854*s,w,r,.047,k,TRIM);
  frame(0,1.292,.792,.728,0x607583);
  frame(0,2.754,.791,.222,0x536775);
  for(const d of [-1,1]){
    frame(.333*d,2.15,.126,1.017,0x5e6e78);
    h.box(x+.276*d,2.15,1.848*s,.029,1.051,.086,dark,TRIM);
  }
  for(const y of [1.661,2.646])h.box(x,y,1.848*s,.582,.029,.08,dark,TRIM);
  h.box(x-.376*a,1.896,1.816*s,.034,1.876,.033,dark,TRIM);
  h.panel(x,1.506,1.824*s,.475,.113,-s,[.76,.63,.41],DECAL,54);
  h.panel(x,1.166,1.823*s,.724,.09,-s,navy,TRIM);
  h.panel(x-.32*a,1.532,1.822*s,.039,.118,-s,white,SAFETY);
}

// Bent, slotted rail fixtures with an actual opening in every hanging loop.
function strap(h,x,z,side){
  const p=[[-.018,2.756],[.018,2.756],[.116,2.633],[.094,2.592],[-.094,2.592],[-.116,2.633],[-.018,2.756]];
  h.move=[x,2.863,-2];
  h.box(x,2.826,z,.041,.118,.023,0x334352,TRIM);
  h.box(x,2.765,z,.075,.044,.046,steel,RAIL);
  const rim=p.map(([u,y])=>[[x+u,y,z-.009],[x+u,y,z+.009],[x+.813*u,2.65+(y-2.65)*.76,z+.009],
    [x+.813*u,2.65+(y-2.65)*.76,z-.009],[x+u,y,z-.009]]);
  h.skin(rim,side===1?0xd4ac6d:0x8babb5,TRIM);
  h.rail([x-.071,2.594,z],[x+.071,2.594,z],.017,0x413745,TRIM,8);
  h.move=[0,0,0];
}

function bench(h,lo,hi,n,s){
  const center=(lo+hi)/2,width=hi-lo;
  const section=(a,b,profile,k,m)=>h.skin([a,b].map(x=>profile.map(([z,y])=>[x,y,s*z])),k,m);
  h.box(center,1.147,s*1.457,width,.354,.384,navy,TRIM);
  section(lo,hi,[[1.603,1.29],[1.001,1.286],[.924,1.311],[.91,1.354],[.958,1.389],[1.62,1.385]],steel,TRIM);
  h.box(center,1.271,s*1.038,width,.021,.042,cyan,LIGHT);
  h.box(center,1.273,s*1.227,width,.087,.066,dark,TRIM);
  const span=width/n;
  for(let j=0;j<n;j++){
    const a=lo+j*span+.011,b=a+span-.022;
    const velvet=n===3?0x996448:j%3===0?0x346677:0x325368;
    const cushion=[[1.56,1.353],[.984,1.354],[.928,1.375],[.924,1.422],[.987,1.468],[1.38,1.431],[1.55,1.448]];
    section(a,b,cushion,velvet,VINYL);
    section(a,b,[[1.547,1.423],[1.471,1.452],[1.487,1.592],[1.544,1.783],[1.578,1.81],[1.635,1.792],[1.624,1.443]],velvet,VINYL);
    section(a+.018,b-.018,[[1.497,1.644],[1.501,1.661]],0x71909b,VINYL);
    for(const x of [a,b]){
      h.q([x,1.359,s*.948],[x,1.446,s*.948],[x,1.435,s*1.562],[x,1.353,s*1.562],navy,TRIM);
      h.q([x,1.436,s*1.47],[x,1.797,s*1.55],[x,1.79,s*1.632],[x,1.44,s*1.633],navy,TRIM);
    }
    if(j>0&&j%2===0){
      h.rail([a,1.316,s*1.21],[a,1.557,s*1.095],.019,steel,RAIL);
      h.rail([a,1.554,s*1.095],[a,1.567,s*1.445],.022,steel,RAIL);
    }
    for(const u of [.135,.317,.459])if(u<span-.026){
      h.rail([a+u,1.465,s*1.024],[a+u,1.437,s*1.31],.0027,0x192a3d,VINYL,3);
    }
  }
  for(const x of [lo,hi]){
    h.box(x,1.446,1.292*s,.041,.279,.692,0x576d7d,TRIM);
    h.rail([x,1.533,s*1.579],[x,1.592,s*.904],.024,steel,RAIL,8);
    h.rail([x,1.321,s*.921],[x,2.745,s*.921],.026,steel,RAIL,8);
    h.rail([x,2.741,s*.921],[x,2.896,s*.705],.024,steel,RAIL,8);
    h.box(x,1.739,.921*s,.058,.091,.058,0xe49339,TRIM);
  }
}

export function furnishedCoach(){
  const h=new Hull();
  h.box(0,.963,0,14.23,.006,3.409,0x465262,FLOOR);
  h.box(0,2.997,0,14.23,.038,1.443,0x8b8e95,TRIM);
  for(let j=-7;j<=7;j++){
    h.box(j*.932,.969,0,.005,.003,3.384,dark,TRIM);
    h.box(j*.932,2.969,0,.011,.007,1.376,navy,TRIM);
    h.box(j*.932+.384,2.966,0,.077,.003,.194,slate,TRIM);
  }
  for(const s of [-1,1]){
    const strip=(profile,c,m=TRIM)=>h.skin([-7.11,7.11].map(x=>profile.map(([y,z])=>[x,y,s*z])),c,m);
    strip([[2.979,.719],[2.946,.82],[2.941,1.381],[2.879,1.641],[2.812,1.76]],0x8a929b);
    strip([[2.95,.731],[2.93,.816],[2.93,.961],[2.948,1.001]],navy);
    for(let j=-3;j<=3;j++){
      h.box(j*1.978,2.927,s*.849,1.901,.011,.115,white,LIGHT);
      h.box(j*1.978,2.936,s*1.297,1.963,.011,.049,honey,LIGHT);
    }
    for(let j=0;j<6;j++)h.box(0,2.965,s*(.352+j*.033),14.29,.021,.016,navy,TRIM);
    h.rail([-6.86,2.86,.705*s],[6.86,2.86,.705*s],.023,steel,RAIL,10);
    h.box(0,2.896,s*1.581,14.16,.245,.072,navy,TRIM);
    for(let j=-6;j<=6;j++)h.box(j*1.04,2.89,.705*s,.041,.144,.047,0x85949f,RAIL);
    for(let j=-10;j<=10;j++)if(Math.abs(Math.abs(j*.61)-3.85)>.705)strap(h,j*.61,s*.705,s);
    bench(h,-2.851,2.851,10,s);
    bench(h,-6.882,-4.877,3,s);
    bench(h,4.877,6.882,3,s);
    h.box(0,.97,s*.691,14.16,.004,.011,0xac955d,TRIM);
    for(const d of [-1,1]){
      const x=d*3.85;
      h.box(x,.977,s*1.371,1.61,.012,.048,0xffb03c,TRIM);
      for(let j=0;j<13;j++)h.box(x+.114*(j-6),.975,s*1.298,.049,.01,.033,0xc38e4e,TRIM);
      h.panel(d*5.86,2.836,s*1.54,1.08,.225,-s,[.91,.93,1.02],LABEL,62);
    }
    // Bulkhead, recessed gangway doors, access strip and coach number.
    h.box(s*7.042,1.989,0,.104,2.104,3.519,pearl,TRIM);
    h.box(s*6.946,1.94,0,.077,1.963,1.481,navy,TRIM);
    for(const d of [-1,1]){
      h.box(s*6.86,1.89,d*.325,.085,1.82,.639,steel,TRIM);
      h.end(s*6.814,2.138,d*.323,.473,.797,-s,0x0d1929,GLASS);
      h.end(s*6.809,1.537,d*.324,.464,.055,-s,navy,TRIM);
      h.end(s*6.833,2.067,d*.745,.031,1.633,-s,cyan,LIGHT);
      h.end(s*6.982,1.901,d*1.061,.276,.365,-s,slate,TRIM);
      h.end(s*6.974,1.934,d*1.059,.189,.052,-s,amber,LIGHT);
    }
    h.end(s*6.771,2.83,0,1.043,.226,-s,[1.05,1.04,1.07],LABEL,55);
    h.end(s*6.801,1.65,0,.472,.106,-s,[1.05,1.04,1.07],LABEL,63);
  }
  return h;
}

// A single transparent batch for the central coach window panes. Reflections
// are faint enough to preserve the true moving street and platform views.
export function cabinGlass(doors) {
  const h=new Hull();
  for(const s of [-1,1]){
    for(const [a,b,n] of [[-7.146,-4.65,1],[-3.05,3.05,4],[4.65,7.146,1]]){
      const w=(b-a)/n;
      for(let j=0;j<n;j++)h.panel(a+w*(j+.5),2.153,1.736*s,w-.12,1.134,s,0x263a51);
    }
    for(const d of [-1,1])for(const a of [-1,1]){
      h.move=[a*.78,0,-1];
      h.panel(d*3.85+.398*a,2.15,1.85*s,.611,1.066,s,0x263a51);
    }
  }
  const mat=new T.ShaderMaterial({
    uniforms:{doors},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      uniform float doors;
      attribute vec3 mechanism;
      varying vec3 p,wp;
      void main(){
        p=position+vec3(doors*mechanism.x,0.,0.);
        wp=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      varying vec3 p,wp;
      float dust(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){
        vec3 v=normalize(cameraPosition-wp);
        float f=pow(1.-abs(v.z),3.);
        float k=1.-smoothstep(0.,.012,abs(p.y-2.517+.93*v.y));
        float mote=dust(floor(p.xy*161.));
        float dots=step(.985,mote)*.081;
        vec3 tint=vec3(.078,.128,.169)+k*vec3(.197,.193,.142);
        gl_FragColor=vec4(tint,.076+.167*f+dots+.11*k);
      }`
  });
  const mesh=new T.Mesh(h.bake(),mat);mesh.name='03 / clear side windows';return mesh;
}

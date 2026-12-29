import {random} from './sky.js';
const {cos,sin,PI}=Math;
const tau=2*PI;
const metal=0x4b4350,oak=0x815444,gold=0x9e774a,slate=0x34333e,dark=0x211e2a;
const cream=[.621,.305,.102],milk=[1.417,1.181,.808],glacier=[.065,.496,.634];
const angle=Math.atan2(-29,20),reach=16.37;
const dx=-sin(angle),dz=cos(angle);
const wharf=[-120+dx*reach,-108+dz*reach];
export const gardenLaunch={x:wharf[0]+dx*3.331,z:wharf[1]+dz*3.331,yaw:-angle};

// World-space aggregate preserves the contact detail under a low flyover.
// The baked shadows, wet terrace and the brick seams share the terrain pass.
export function gardenPaving(material){
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 q=vMapUv*vec2(750.,-390.)-vec2(375.,23.);
      float grainWidth=max(length(dFdx(q)),length(dFdy(q)));
      float focus=1.-smoothstep(.059,.182,grainWidth);
      if(q.x < -61. && q.x > -202. && q.y < -29. && q.y > -355. && focus>.0 && length(q+vec2(158.,184.))>26.8){
        vec2 p=mat2(.921,.390,-.390,.921)*q;
        vec2 cell=floor(p*vec2(1.33,2.67));
        vec2 seam=abs(fract(p*vec2(1.33,2.67))-.5);
        float grout=smoothstep(.457,.496,max(seam.x,seam.y));
        vec3 seed=fract(floor(p.xyx*11.6)*vec3(.12701,.11483,.11069));
        seed+=dot(seed,seed.zyx+19.63);
        float specks=fract((seed.x+seed.y)*seed.z);
        float block=fract(51.279*fract(dot(cell,vec2(.0631,.1573))));
        float grit=(specks-.5)*(1.-smoothstep(.031,.114,grainWidth));
        vec3 c=diffuseColor.rgb;
        float paved=smoothstep(-.004,.002,c.r-c.g);
        float tile=(block-.5)*.141-grout*.26;
        float moss=(block-.5)*.089+grit*.32;
        diffuseColor.rgb*=1.+focus*(grit*.295+mix(moss,tile,paved));
        if(specks>.963){
          vec2 t=fract(p*11.6)-.5+.41*(fract(seed.xy)-.5);
          float spot=1.-smoothstep(.252,.472,length(vec2(1.8*t.x+t.y,t.y)));
          diffuseColor.rgb+=spot*focus*vec3(.021,.009,.004)*(1.-smoothstep(.032,.101,grainWidth));
        }
      }
    `);
  };
}

// These small scenes use the same batched stone, lamp and wood geometry
// as the existing wharf. Their vertical limits stay under the old pavilion.
export function parkWalks(kit,floor,rod,slab,person){
  const {frame,world,grove,quad,tri,lathe,glow,mul,left,edgeX}=kit;
  const G=-1.7;
  const randomize=random(161532);
  const ring=(x,z,w,d,y,l,r,color,n=72)=>{
    const p=(a,k)=>[x+w*k*cos(a),y,z+d*k*sin(a)];
    for(let j=0;j<n;j++){
      const a=tau*j/n,b=tau*(j+1)/n;
      quad(p(a,l),p(a,r),p(b,r),p(b,l),color);
    }
  };
  function lantern(x,y,z,r,key='amber'){
    const lum=key==='amber'?cream:glacier;
    lathe(x,z,[[y-r*1.79,r*.71],[y-r*1.18,r,metal],[y+r*1.144,r,lum],[y+r*1.377,r*1.26,gold],
      [y+r*1.83,0,dark]],6);
    glow(x,y,z,mul(lum,.79),r*8.3);
    grove.lamp(...world([x,y,z]),key,1.045,8.14);
    const [u,,d]=world([x,y,z]);
    floor.light(u,d,4.59,key==='amber'?'#6f4626':'#205261');
  }
  function bench(x,y,z){
    for(let i=0;i<4;i++)slab(x,y+.392,z+.139*i-.21,2.221,.081,.128,i%2?oak:0x976654);
    for(let i=0;i<3;i++)slab(x,y+.503+i*.155,z-.236,2.217,.133,.072,i%2?oak:0x976654);
    for(const s of [-.886,.886]){
      slab(x+s,y,z-.032,.083,.405,.437,metal);
      slab(x+s,y+.411,z-.277,.08,.55,.086,metal);
      slab(x+s,y+.415,z+.161,.077,.216,.076,metal);
      slab(x+s,y+.603,z,.077,.055,.457,gold);
    }
    const [u,,d]=world([x,y,z]);
    floor.oval(u,d,1.384,1.068,'#100e1ab2');
  }
  // Roof braces, an amber cupola, and a ten-sided stone floor supply a
  // bright human-scale pocket in the long view from the western pier.
  frame(-120,-108,0);
  lathe(0,0,[[-2.7,6.49],[-1.62,6.49,0x4b4142],[-1.614,6.22,0x634944],
    [-1.473,6.22,0x3f3440],[-1.463,5.794,0x795f54]],12);
  const eave=(i,r,y)=>[r*cos(i*tau/10),y,r*sin(i*tau/10)];
  for(let i=0;i<10;i++){
    const [x,,z]=eave(i,4.35,0);
    const [u,,v]=eave(i+.5,4.21,0);
    lathe(x,z,[[ -1.28,.238],[-.98,.231,metal],[-.899,.174,gold]],6);
    rod(eave(i,4.35,1.814),eave(i+.353,4.163,2.612),.058,gold,.045,4);
    rod(eave(i,4.35,1.814),eave(i-.353,4.163,2.612),.058,gold,.045,4);
    rod(eave(i,5.033,2.886),eave(i,2.043,3.93),.042,0x706256,.033,4);
    quad(eave(i,4.32,-1.261),eave(i+1,4.32,-1.261),eave(i+1,1.2,-1.261),eave(i,1.2,-1.261),0x50403d,0x8c6a50);
    tri(eave(i,1.2,-1.263),eave(i+1,1.2,-1.263),[0,-1.263,0],0xaa7745);
    if(i%2===0){
      rod([u,2.576,v],[u,2.224,v],.026,metal,.024,3);
      lantern(u,2.043,v,.104);
    }
    if([1,2,4,6,7,9].includes(i)){
      for(const y of [-.887,-.317])rod(eave(i,4.35,y),eave(i+1,4.35,y),.049,gold,.049,5);
      for(let j=1;j<=3;j++){
        const p=eave(i+j*.25,4.18,-1.27);
        rod(p,[p[0],-.302,p[2]],.044,metal,.042,4);
      }
    }
  }
  lathe(0,0,[[3.898,1.974],[4.16,1.202,0x654b41],[4.32,.976,gold],
    [4.841,.797,mul(cream,.42)],[4.96,.904,gold],[5.469,0,0x30323c]],10);
  for(let i=0;i<10;i++)rod(eave(i,1.01,4.228),eave(i,.845,4.981),.055,dark,.047,4);
  const y=-1.255;
  bench(0,y,-2.67);
  person(-.38,y,-2.674,.1,4,true);
  person(.448,y,-2.641,-.252,3,true);
  // A visitor has set up a tripod to look at the lights on the opposite
  // bank. The other end of the waterfront still has a clear view through.
  const lens=[2.094,y+1.41,.417];
  for(let i=0;i<3;i++){
    const a=tau*i/3;
    rod([lens[0]+.51*cos(a),y,lens[2]+.51*sin(a)],lens,.023,metal,.032,4);
  }
  rod([1.765,y+1.341,.184],[2.448,y+1.637,.633],.076,gold,.115,8);
  rod([2.44,y+1.63,.632],[2.521,y+1.67,.692],.129,metal,.132,7);
  person(1.384,y,-.007,-1.024,1);
  frame();
  // The pontoon lies parallel to the shore here. A raised boardwalk spans
  // the reeds, ending at the lowest concentric step of the pavilion.
  frame(...wharf,angle);
  grove.blockPath([wharf,[-120,-108]],1.563);
  const loc=(x,d)=>{
    const [u,,v]=world([x,0,-d]);return [u,v];
  };
  floor.path([wharf,loc(0,10.37)],2.792,'#08081594');
  const low=-3.16,high=-1.579,end=reach-6.106;
  slab(0,low-.813,0,18.764,.714,2.655,0x352734);
  for(let j=0;j<42;j++)slab((j-20.5)*.443,low-.112,0,.418,.112,2.639,j%3?0x685045:0x795440);
  for(const s of [-1,1]){
    slab(0,low-.206,s*1.32,18.774,.171,.102,0x422f34);
    slab(0,low+.005,s*1.261,18.594,.028,.067,0xa58056);
    for(let j=-2;j<=2;j++){
      if(s<0&&j===0)continue;
      const x=j*4.45;
      slab(x,low-1.428,s*1.224,.246,2.262,.244,0x463336);
      slab(x,low+.816,s*1.224,.269,.084,.269,gold);
      if(j%2===0)lantern(x,low+1.05,s*1.224,.098);
      if(s<0&&j===-1)person(x+.44,low,-.691,.167,4);
    }
    // Narrow criss-cross lines secure the launch without obstructing
    // boarding between the two cleats.
    const u=[s*3.302,low+.142,1.163],v=[s*2.317,-3.262,2.051];
    rod([u[0],low,u[2]],u,.067,metal,.057,6);
    rod([u[0]-.113,u[1],u[2]],[u[0]+.113,u[1],u[2]],.041,gold,.041,4);
    rod(u,v,.019,0xa38a65,.018,4);
  }
  const from=1.32,to=4.432,n=9,tread=(to-from)/n;
  for(let j=0;j<n;j++){
    const d=from+tread*(j+.5),riser=(high-low)*(j+1)/n;
    slab(0,low-.104,-d,2.271,.104+riser,tread,0x524142);
    slab(0,low+riser,-d+tread*.378,2.272,.023,.066,0xad875d);
  }
  slab(0,high-.333,-(to+end)*.5,2.291,.247,end-to,0x423538);
  for(let j=0;j<22;j++){
    const d=(end-to)/22;
    slab(0,high-.097,-to-d*(j+.5),2.305,.097,d-.016,j%4===0?0x70534b:0x7c5f51);
  }
  for(const s of [-1,1]){
    const l=1.075*s;
    for(const a of [.423,.898]){
      rod([l,low+a,-from],[l,high+a,-to],.039,gold,.043,5);
      slab(l,high+a-.039,-(end+to)*.5,.079,.08,end-to,gold);
    }
    for(const [t,d] of [[from,low],[to,high],[(to+end)*.5,high],[end,high]]){
      slab(l,-4.257,-t,.129,d+5.211,.129,metal);
      slab(l,d+.942,-t,.179,.07,.179,gold);
      if(t===to||t===end)lantern(l,d+1.176,-t,.103);
    }
  }
  frame();
  // Clear entries to the cross paths, and a paving strip along each curb.
  const run=(d,y)=>left.map(([x,z])=>[x-d,y,z]);
  for(const d of [11.57,16.49]){
    const a=run(d,-1.734),b=run(d-.116,-1.734);
    for(let i=1;i<a.length;i++)quad(a[i-1],a[i],b[i],b[i-1],0x685144);
  }
  for(let i=0;i<80;i++){
    const z=-42-i*3.91;
    const a=edgeX(left,z),b=edgeX(left,z-.061);
    quad([a-11.63,-1.747,z],[a-16.31,-1.747,z],[b-16.31,-1.747,z-.061],[b-11.63,-1.747,z-.061],0x171924);
  }
  const line=[-59,-82,-126,-176,-207,-230,-284,-309];
  for(const [i,z] of line.entries()){
    const x=edgeX(left,z)-15.489;
    const angle=Math.atan2(-2,edgeX(left,z-1)-edgeX(left,z+1));
    frame(x,z,angle);
    bench(0,-1.747,0);
    if(i===1||i===3||i===6)person(i===3?-.47:.11,-1.743,.022,.15,i,true);
    if(i===3)person(.474,-1.743,.022,-.22,1,true);
    slab(-1.587,-1.756,0,.464,.687,.471,slate);
    slab(-1.587,-1.086,0,.501,.122,.513,metal);
    if(i%2===1){
      slab(1.655,-1.758,.003,.122,1.466,.128,metal);
      lantern(1.655,-.175,0,.158);
    }
  }
  // An early walker and a rust-coloured, white-pawed companion.
  frame(edgeX(left,-186.971)-13.861,-186.971,Math.atan2(-2,edgeX(left,-187.971)-edgeX(left,-185.971)));
  person(0,-1.752,.17,-1.445,2);
  const h=-1.754,fur=0xa35937;
  rod([.927,h+.411,.56],[1.485,h+.439,.56],.142,fur,.163,6);
  rod([1.384,h+.41,.56],[1.507,h+.683,.56],.154,fur,.114,6);
  rod([1.444,h+.646,.56],[1.693,h+.604,.56],.135,0xcd8457,.074,7);
  rod([1.69,h+.599,.56],[1.73,h+.59,.56],.077,dark,.055,6);
  for(const s of [-1,1]){
    rod([1.527,h+.723,.565+s*.076],[1.47,h+.865,.555+s*.134],.064,fur,.01,4);
    for(const x of [1.041,1.451]){
      const u=x+.084*s;
      rod([x,h+.386,.56+s*.077],[u,h+.063,.56+s*.081],.059,fur,.036,4);
      rod([u,h+.056,.56+s*.081],[u+.073,h+.031,.56+s*.081],.046,0xf1d8ae,.043,5);
    }
  }
  rod([1.035,h+.367,.56],[.828,h+.622,.56],.063,fur,.054);
  rod([.828,h+.622,.56],[.901,h+.714,.56],.055,0xf0d1ac,.023);
  rod([.29,h+1.129,.342],[1.395,h+.551,.56],.009,0xcd9578,.009,3);
  floor.oval(edgeX(left,-186.971)-13.39,-187.88,.681,1.143,'#08091487');
  floor.oval(edgeX(left,-186.971)-13.691,-186.971,.53,.411,'#0a081488');
  frame();
  // Exposed shelves of blue-grey rock at the bottom of the reed beds.
  // Upper facets catch some dawn light. The dark faces sink into the bank.
  const rock=random(206168);
  for(let j=0;j<58;j++){
    const z=-41.74-j*4.927+rock()*4.38;
    if((z< -95&&z> -117)||(z< -138&&z> -166))continue;
    const spread=1.8+rock()*1.1,scale=.388+rock()*.714;
    for(let k=0;k<2+(j%2);k++){
      const v=z+k*.966*scale,d=spread+.207*k,x=edgeX(left,v)-d;
      const r=scale*(.945-.257*k),h=-3.405+(d-1.3)*.218;
      const bearing=rock()*tau,tone=k===1?0x353039:j%5===0?0x473e3d:0x313340;
      const points=[];
      for(let b=0;b<5;b++){
        const a=b*tau/5+bearing,l=r*(.645+.42*rock());
        points.push([x+l*cos(a)*.732,h+r*(.037+.247*rock()),v+l*sin(a)]);
      }
      const cap=[x-r*.091,h+.492*r,v+.127*r];
      const toe=([a,b,c])=>[a,h-.418*r,c];
      for(let i=0;i<5;i++){
        const p=points[i],q=points[(i+1)%5];
        tri(p,q,cap,mul(tone,.593+.42*rock()),tone);
        quad(toe(p),toe(q),q,p,dark,mul(tone,.824));
      }
      floor.oval(x,v,r*.857,r*1.262,'#090a14aa');
    }
  }
  // A sunken, inlaid water gauge and two rings of floating amber votives.
  const cx=-158,cz=-184;
  ring(cx,cz,1,1,G+.034,26.774,26.941,0x986f4a,96);
  ring(cx,cz,1,1,G+.041,31.706,31.826,0xa67645,96);
  ring(cx,cz,1,1,G+.021,24.131,24.232,0x36607d,76);
  for(let i=0;i<16;i++){
    const a=(i+.5)*tau/16,r=12.47+4.31*(i%2),x=cx+cos(a)*r,z=cz+sin(a)*r;
    if(Math.abs(z-cz)<3.2)continue;
    const k=i%3===1?glacier:cream;
    floor.light(x,z,2.225,i%3===1?'#1e515a':'#6d4227');
    lathe(x,z,[[G,.333],[G+.074,.381,metal],[G+.127,.225,0x9a704d],[G+.283,.139,k],[G+.303,0,milk]],6);
    glow(x,G+.264,z,mul(k,.457),1.28);
  }
  // Lanterns either side of a doorway in the trees. Pools of light wrap
  // under each hanging lamp. They face the interior, away from the quay.
  for(const [j,[x,z,a]] of [[-127.11,-139,.72],[-128.43,-237,-.91],[-195.93,-126,.018],[-110.55,-178,.177]].entries()){
    frame(x,z,a);
    for(const s of [-1,1]){
      slab(s*4.67,G,0,.143,3.72,.15,metal);
      slab(s*4.67,1.801,0,.232,.113,.238,gold);
      const [u,,v]=world([s*4.67,0,0]);
      floor.light(u,v,5.63,'#613a27');
    }
    const cord=i=>[(i-5)*.934,1.88-.861*sin(i*PI/10),0];
    for(let i=0;i<10;i++){
      rod(cord(i),cord(i+1),.018,dark,.018,3);
      if(i%2===0)continue;
      const [u,v,w]=cord(i);
      lantern(u,v-.155,w,randomize()*.032+.092,j===3&&i===5?'blue':'amber');
    }
    const [p,,q]=world([-5.317,0,0]),[s,,r]=world([5.317,0,0]);
    grove.blockPath([[p,q],[s,r]],1.17);
  }
  frame();
  for(const [x,z] of [[-176,-97],[-167,-265]]){
    ring(x,z,20.16,16.321,G+.022,.974,.983,0x95744e,83);
    ring(x,z,20.16,16.321,G+.023,.947,.95,0x513d36,83);
    for(let j=0;j<18;j++){
      const a=tau*(j+.5)/18;
      if(Math.abs(cos(a))<.32)continue;
      const u=x+18.476*cos(a),v=z+15.071*sin(a);
      slab(u,G,v,.263,.61,.263,metal);
      const tone=j%4===0?'blue':'amber';
      lantern(u,G+.746,v,.089,tone);
    }
  }
}

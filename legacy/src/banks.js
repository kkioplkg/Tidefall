import {left,right} from './bank-lines.js';
import * as THREE from 'three';
import {riverDistrict} from './banks-yard.js';
import {gardens} from './banks-grove.js';
import {gardenLaunch} from './banks-park.js';
import {masonry} from './banks-masonry.js';
import {riverHotel} from './banks-palace.js';
import {isPorticoLot,northQuay} from './approach-quay.js';
import {approachCast} from './approach-visitors.js';
import {arches as archWalk,approaches,quayWalk,steelwalk} from './banks-viaduct.js';

// Old river quarter. The launch view looks down -Z, water Y = -4.
// Bake the small, distant masonry details into vertex colours instead of
// paying for hundreds of light sources in both the main and reflection pass.
export function buildBanks(scene) {
  let seed = 0x54ae75;
  const rand = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 4294967296);
  const pick = a => a[Math.floor(rand()*a.length)];
  const palette = new Map();
  function rgb(c) {
    if (Array.isArray(c)) return c;
    if (!palette.has(c)) palette.set(c, new THREE.Color(c).toArray());
    return palette.get(c);
  }
  const mul = (c,s) => rgb(c).map(x=>x*s);
  const gold = [4.3,1.95,0.29], brass = [0.95,0.42,0.081], cream = [2.9,2.32,1.45];
  const pearl = [2.9,2.9,2.05], blue = [0.23,0.68,1.10];
  const sodium = [7.85,3.25,.096];
  const slate=0x20212b, copper=0x353136, iron=0x141520, ink=0x0c0c15;
  const group = new THREE.Group();
  group.name='Old river quarter';
  scene.add(group);
  const mat = new THREE.MeshBasicMaterial({vertexColors:true, side:THREE.DoubleSide});
  let v=[], col=[], idx=[];
  let ox=0, oz=0, cos=1, sin=0;
  function frame(x=0,z=0,a=0) {ox=x; oz=z; cos=Math.cos(a); sin=Math.sin(a);}
  const world = ([x,y,z]) => [ox+cos*x-sin*z,y,oz+cos*z+sin*x];
  function vertex(p,c) {v.push(...world(p)); col.push(...rgb(c));}
  function quad(a,b,c,d,k,top=k) {
    const i=v.length/3;
    vertex(a,k); vertex(b,k); vertex(c,top); vertex(d,top);
    idx.push(i,i+1,i+2,i,i+2,i+3);
  }
  function tri(a,b,c,k,top=k) {
    const i=v.length/3;
    vertex(a,k); vertex(b,k); vertex(c,top);
    idx.push(i,i+1,i+2);
  }
  function flush(name) {
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    g.setIndex(idx);
    const m = new THREE.Mesh(g,mat);
    m.name=name;
    group.add(m);
    v=[]; col=[]; idx=[]; frame();
    return m;
  }
  function panel(x,y,z,w,h,k,k2=k) {
    const l=x-w*.5,r=x+w*.5;
    quad([l,y,z],[r,y,z],[r,y+h,z],[l,y+h,z],k,k2);
  }
  // Boxes always start at their bottom face.
  function box(x,y,z,w,h,d,k,base=.67) {
    const l=x-w*.5,r=x+w*.5,b=z-d*.5,f=z+d*.5,t=y+h;
    const a=[l,y,b],u=[r,y,b],q=[r,y,f],p=[l,y,f];
    const at=[l,t,b],ut=[r,t,b],qt=[r,t,f],pt=[l,t,f];
    quad(p,q,qt,pt,mul(k,base),k);
    quad(a,p,pt,at,mul(k,.79*base),mul(k,.79));
    quad(q,u,ut,qt,mul(k,.54*base),mul(k,.54));
    quad(u,a,at,ut,mul(k,.52*base),mul(k,.52));
    quad(at,ut,qt,pt,mul(k,1.22));
    quad(a,p,q,u,mul(k,.31));
  }
  function brace(x0,y0,x1,y1,z,w,k) {
    const f=w*.5/Math.hypot(x1-x0,y1-y0),dx=(y0-y1)*f,dy=(x1-x0)*f;
    quad([x0+dx,y0+dy,z],[x0-dx,y0-dy,z],[x1-dx,y1-dy,z],[x1+dx,y1+dy,z],k);
  }
  function lathe(x,z,profile,n=12) {
    for(let s=0;s<n;s++){
      const a=s*2*Math.PI/n,b=(s+1)*2*Math.PI/n;
      const edge=(p,t)=>[x+p[1]*Math.cos(t),p[0],z+p[1]*Math.sin(t)];
      const shade=.68+.35*Math.sin(a-.6);
      for(let j=1;j<profile.length;j++){
        const p=profile[j-1], q=profile[j],c=mul(q[2],shade);
        if(q[1]===0) tri(edge(p,a),edge(p,b),edge(q,b),c,mul(c,1.24));
        else quad(edge(p,a),edge(p,b),edge(q,b),edge(q,a),c,mul(c,1.24));
      }
    }
  }

  // Tiny luminous apertures stay visible at oblique angles and in the water.
  const bulbs=[], radii=[], chroma=[], uv=[], glowIdx=[],tails=[];
  function glow(x,y,z,c,r,trail=0) {
    const i=bulbs.length/3;
    for(const p of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      bulbs.push(...world([x,y,z])); radii.push(r); chroma.push(...rgb(c)); uv.push(...p);tails.push(trail);
    }
    glowIdx.push(i,i+1,i+2,i,i+2,i+3);
  }
  function lantern(x,y,z,c,h=3,r=1.95) {
    grove.lamp(...world([x,y+h,z]),'pearl',1.27,11.6);
    box(x,y,z,.22,.44,.22,copper);
    box(x,y+.35,z,.085,h-.28,.085,iron);
    box(x,y+h-.12,z,.34,.24,.34,c);
    box(x,y+h+.12,z,.47,.08,.47,copper);
    glow(x,y+h,z,c,r);
  }
  function tree(x,y,z,h,shade=1) {
    grove.plant(x,y,z,h,shade,x>0?'town':h<2.2?'shore':'edge');
    // Preserve the established shoreline and downstream window sequence.
    for(let i=0;i<140;i++)rand();
  }
  function edgeX(poly,z) {
    for(let j=1;j<poly.length;j++){
      const [a,b]=poly[j-1],[c,d]=poly[j];
      if(z>=d) return a+(c-a)*(z-b)/(d-b);
    }
    return poly.at(-1)[0];
  }
  const grove=gardens(group,edgeX,left);
  const stone=masonry(group,world,mul,scene.userData.solar);
  const wharfKit={frame,quad,tri,box,panel,brace,lathe,mul,glow};
  const district=riverDistrict(group,{frame,world,quad,tri,box,panel,brace,lathe,grove,
    glow,lantern,mul,flush,edgeX,left,right});
  function terrace(poly,seq,far) {
    for(let i=1;i<poly.length;i++){
      const [x0,z0]=poly[i-1],[x1,z1]=poly[i];
      for(let j=1;j<seq.length;j++){
        const [dx0,y0,c0]=seq[j-1],[dx1,y1,c1]=seq[j];
        const corners=[[x0+dx0,y0,z0],[x1+dx0,y0,z1],[x1+dx1,y1,z1],[x0+dx1,y1,z0]];
        if(poly===left&&dx0<=-1.3)district.land(...corners);
        else quad(...corners,c0,c1);
      }
      const [dx,y]=seq.at(-1);
      district.land([x0+dx,y,z0],[x1+dx,y,z1],[far,y,z1],[far,y,z0]);
    }
    const [x,z]=poly[0];
    for(let i=1;i<seq.length;i++){
      const [d0,h0]=seq[i-1],[d1,h1]=seq[i];
      if(h0!==h1) quad([x+d0,h0,z],[far,h0,z],[far,h1,z],[x+d1,h1,z],ink,slate);
    }
    const [xe,ze]=poly.at(-1);
    quad([far,-5,z],[far,-5,ze],[far,seq.at(-1)[1],ze],[far,seq.at(-1)[1],z],ink,slate);
  }
  terrace(left,[[0,-4.8,ink],[-1,-3.74,0x201b24],[-1.3,-3.4,0x18161b],
    [-3.5,-2.92,0x171517],[-11,-2.1,0x131618],[-11.5,-1.76,0x2a2427],
    [-16.3,-1.76,0x252328],[-17,-1.7,0x18191c]],-350);
  for(let i=0;i<130;i++){
    const z=-33-rand()*321,x=edgeX(left,z)-19-rand()*41;
    tree(x,-1.78,z,3.4+rand()*5.96);
  }
  for(let i=0;i<54;i++){
    const z=-55-rand()*223;
    const planting=(z< -138&&z> -166)?-24:-5.5;
    tree(edgeX(left,z)+planting-rand()*5,-3.06,z,.85+rand()*1.24,.83);
  }
  for(let i=0;i<22;i++){
    const z=-44-i*13.6,x=edgeX(left,z)-12;
    lantern(x,-1.9,z,mul(cream,.17+.44*rand()),2.5,1.52);
  }
  // Brass-banded gazebo on the park walk opposite the player pier.
  {
    const x=-120,z=-108;
    grove.lamp(x,1.8,z,'amber',1.26,13.3);
    lathe(x,z,[[-2.3,5.8],[-1.32,5.8,0x272531],[-1.29,0,0x2b2a34]]);
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5;
      box(x+4.35*Math.cos(a),-1.35,z+4.35*Math.sin(a),.23,4.12,.22,slate);
    }
    lathe(x,z,[[2.6,4.9],[2.69,5,brass],[2.87,5,slate],[3.9,2,0x233039],
      [4.2,1.03,copper],[5,.73,0x242630],[5.5,0,0x2a2936]],10);
    box(x,1.53,z,.43,.92,.43,cream); glow(x,1.8,z,cream,4.15);
  }
  // The western residences now follow the park street grid. Keep the
  // original four draws per lot for the trees and piers further inland.
  for(let i=0;i<34*4;i++)rand();
  // The launch pier looks across the park, so the lowest strip of foliage
  // has to read from the side as well as from across the river.
  {
    const keep=seed;
    // Leave actual gates at the pavilion, jetty and transverse garden paths.
    for(const [a,b] of [[-41,-63.5],[-68.94,-101.4],[-116.81,-148.4],[-154.85,-180.69],[-185.36,-250.47],[-255.81,-307.4]]){
      const n=Math.ceil((a-b)/11.1),step=(a-b)/n;
      for(let j=0;j<=n;j++){
        const z=a-j*step,x=edgeX(left,z)-16.87;
        box(x,-1.99,z,.51,1.52,.49,0x393039);
        box(x,-.48,z,.68,.18,.69,0x42363c);
        if(j===n)break;
        const ax=edgeX(left,z-step)-16.87;
        for(let y of [-.76,-1.26]){
          quad([x,y,z],[ax,y,z-step],[ax,y+.12,z-step],[x,y+.12,z],0x332a32);
        }
      }
    }
    for(let j=0;j<290;j++) {
      const z=-39-rand()*244, x=edgeX(left,z)-.72*rand(), r=.09+rand()*.66;
      lathe(x,z,[[-4.38,r],[-3.98+.17*rand(),r*.74,0x211b26],[-3.79+.3*rand(),0,0x221e26]],5);
    }
    seed=keep;
  }
  flush('West park · tree line & pavilion');
  district.park();

  terrace(right,[[0,-4.8,ink],[0,-3.67,0x0e1015],[.12,-1.67,0x29232a],
    [-.14,-1.55,0x22222a],[-.14,-1.28,0x48434b],[.72,-1.26,0x38323c],
    [.83,-1.26,0x1d1e27],[8,-1.26,0x25212b],[8.18,-1.26,0x2c2833]],365);
  for(let i=0;i<60;i++){
    const z=-41-i*4.86,x=edgeX(right,z);
    box(x,-4.41,z,.63,2.95,.39,0x1c1b23);
    if(i%2===0) box(x-.31,-2.1,z,.11,.17,.27,mul(brass,.29));
  }
  for(let j=0;j<13;j++){
    const z=-46-j*13.5;
    lantern(edgeX(right,z)+1,-1.31,z,mul(cream,.51+.51*rand()),2.85,2.68);
  }
  for(let j=0;j<19;j++){
    const z=-218-j*6.15;
    if(j%2===0 || j===1) {
      const x=edgeX(right,z)+1.1;
      lantern(x,-1.32,z,mul(pearl,.934+1.137*rand()),3.4,4.12);
      glow(x,2.09,z+.32,mul(pearl,j%4===0?.292:.146),8.4);
      glow(x-.423,2.08,z+.411,mul(pearl,j<4?1.24:1.761),1.557,11.31+6.57*Math.sin(j*4.7)**2);
      for(const offset of [1.28,2.95]) {
        const ez=z-offset;
        box(edgeX(right,ez)+.19,-1.318,ez,.157,.499,.177,copper);
        box(edgeX(right,ez)+.19,-.86,ez,.31,.41,.54,mul(pearl,.67));
        panel(edgeX(right,ez)+.19,-.464,ez+.27,.39,.071,copper);
        glow(edgeX(right,ez)-.13,-.66,ez,mul(pearl,.68),2.227);
        if(offset>2)glow(edgeX(right,ez)-.22,-.661,ez,mul(pearl,1.11),1.046,12.63);
      }
    }
    tree(edgeX(right,z)+(j>=5&&j<=7?8.788:6)+2*rand(),-1.36,z,4.1+rand()*4.1,1.624);
  }
  // Covered east-bank terminal. Local X follows the tracks toward the launch quay.
  // Follow the river in depth. A long spine on piers with a lower access
  // road, lamplit side walk and an upper vaulted tram gallery.
  const trackAngle=Math.atan2(169,-44), trackLength=Math.hypot(44,169);
  frame(89,-218,trackAngle);
  const nBays=20, bay=trackLength/nBays;
  const half=trackLength/2;
  box(half,-5,0,trackLength+1,2.61,21.12,0x141522);
  box(half,-2.45,0,trackLength+.95,.52,21.56,0x262430);
  box(half,-1.98,0,trackLength+.94,.23,21.65,0x2e2729);
  box(half,-1.78,10.71,trackLength,1.04,.22,0x17141d);
  box(half,-.76,10.7,trackLength,.07,.26,0x413d45);
  box(half,-1.78,9.83,trackLength,.017,.097,0x826348);
  box(half,-1.78,7.45,trackLength,.017,.097,0x826348);
  for(let i=0;i<nBays;i++){
    const u=i*bay;
    box(u,-4.45,10.69,.45,3.28,.55,0x32262a);
    box(u,-.98,10.76,.4,.33,.46,0x252027);
    box(u+.19,-1.26,10.98,.97,.084,.037,i%4===0?mul(brass,1.21):mul(brass,.28));
    box(u,-1.744,8.47,1.62,.038,.073,0x9a825b);
    box(u,-1.87,6.14,.85,.61,1.21,0x28202a);
    if(i%3===0){
     box(u,-1.78,9.97,.109,2.91,.115,0x463238);
     box(u,1.12,9.68,.123,.116,.74,0x403537);
     box(u,1.076,9.57,.105,.057,.56,mul(blue,.95));
     glow(u,1.04,9.99,mul(blue,.36),1.14);
    }
  }
  box(trackLength/2,1.17,0,trackLength,.6,14.22,0x242027);
  box(trackLength/2,1.76,0,trackLength,.2,14.31,0x52434a);
  box(trackLength/2,1.952,0,trackLength,3.46,12.26,0x121925);
  for(let i=0;i<=nBays;i++){
    const a=i*bay;
    for(const s of [-1,1]){
      box(a,-1.5,s*5.9,.99,2.01,1.05,0x282730);
      box(a,.48,s*5.9,1.75,.68,1.41,0x262630);
      box(a,1.81,s*6.6,.27,3.82,.28,0x302534);
    }
    box(a,-.15,0,.65,1.46,12.75,0x1f1b24);
    if(i===nBays) break;
    const center=a+bay*.5;
    panel(center,-1.27,4.13,bay-.93,2.42,ink,0x1b1926);
    panel(center,.79,4.28,bay-.94,.056,mul(blue,.30));
    for(let k=0;k<4;k++){
      const cx=a+bay*(k+.5)/4;
      panel(cx,2.14,6.21,bay/4-.17,2.88,pick([0x10121c,0x161520,0x101423]),0x223042);
      panel(cx,2.59,6.27,bay/4-.24,.08,0x2d2e39);
      if(rand()>.6) panel(cx,3.84,6.28,bay/4-.32,.14,mul(pick([pearl,blue]),.314+rand()*.682));
      if(rand()>.76) panel(cx,2.82,6.28,bay/4-.38,.54,mul(blue,.063));
    }
    brace(a,2,a+bay*.5,5.23,6.32,.123,iron);
    brace(a+bay*.5,5.23,a+bay,2,6.32,.123,iron);
    if(i%3===1) {
      box(center,4.44,6.61,.27,.12,.47,cream);
      glow(center,4.54,6.98,mul(cream,.45),1.56);
    }
  }
  for(let k=0;k<10;k++){
    const edge=i=>[7.62*Math.cos(i*Math.PI/10),5.45+1.61*Math.sin(i*Math.PI/10)];
    const [z0,y0]=edge(k),[z1,y1]=edge(k+1);
    quad([-.5,y0,z0],[trackLength+.5,y0,z0],[trackLength+.5,y1,z1],[-.5,y1,z1],k%2?0x29242b:0x23222b);
    for(let i=0;i<=nBays;i++){
      const x=i*bay;
      quad([x-.105,y0+.05,z0],[x+.105,y0+.05,z0],[x+.105,y1+.05,z1],[x-.105,y1+.05,z1],0x47404a);
    }
    for(const x of [-.04,trackLength+.04]) tri([x,y0,z0],[x,y1,z1],[x,5.39,0],0x141721);
  }
  box(trackLength/2,5.23,0,trackLength+.95,.3,15.28,0x3a3037);
  box(trackLength/2,5.55,7.58,trackLength+.95,.042,.08,mul(brass,.31));
  box(trackLength/2,5.14,6.56,trackLength,.044,.07,mul(blue,.26));
  district.gallery(trackLength,nBays);
  steelwalk(wharfKit,stone,trackLength,nBays);
  // Arrival shed with illuminated twin portals at the near end.
  frame(46,-41,.015);
  box(0,-4.44,-6,27,3.11,12.14,0x241922);
  box(0,-2.15,-.07,27,.46,.61,0x53413d);
  box(0,-1.68,-6,27,.38,12.08,0x35323b);
  box(0,-1.31,-6,27,3.12,12,slate);
  for(const x of [-7.1,2.6]) {
    panel(x,-1.23,.03,8.8,2.22,ink);
    panel(x,1,.05,8.8,.135,mul(brass,.74));
    for(let i=-2;i<=2;i++) panel(x+i*1.68,-1.21,.06,1.47,2.03,0x1c2031,0x3b302b);
  }
  box(8,1.79,-6,10,6.65,12,0x38313b);
  panel(8.1,2.01,.035,9.32,5.72,0x171826);
  for(let i=0;i<7;i++) panel(4.14+i*1.32,2.16,.06,1.04,5.43,0x26202a,0x4e3e36);
  for(let i=0;i<3;i++) brace(7+i*.94,3.31,5.92+i*.94,6.5,.124,.39,i===1?cream:brass);
  box(8,8.42,-6,10.49,.47,13.21,copper);
  box(-1.15,1.62,1.52,25.1,.32,3.23,copper);
  for(let i=0;i<7;i++) box(-12+i*3.55,1.56,3.1,2.68,.08,.17,mul(cream,.42));
  district.arrival();
  flush('East quay · covered terminus');

  // Riverfront trading houses: individually articulated gables and inset windows.
  const houses=scene.userData.tideHouses=[],porticoLots=[];
  function gable(x,y,z,w,wall,d,rise,paint,roof,floors,cols,light=.28){
    const t=y+wall, b=z-d, l=x-w/2, r=x+w/2, apex=t+rise;
    if(z< -380&&isPorticoLot(x)){
      porticoLots.push({x,y,z,w,wall,d,rise,t,b,apex,paint});
      // Advance the original sequence for windows in the converted bays.
      for(let j=0;j<floors;j++)for(let i=0;i<cols;i++){
        if(rand()<light*(1.14-.51*j/floors)){rand();rand()}
      }
      return;
    }
    // Only two old customs houses have been converted to the night nursery.
    // Keep their river side including the original order of window lights.
    const shop=z< -380&&x>=-154.01&&x< -140;
    if(shop){
      houses.push({x,y,z,w,wall,d,rise,t,b,apex});
      const cut=6.31;
      box(x,y,z-(d-cut)*.5,w,wall,d-cut,paint,1.19);
      for(const side of [-1,1])box(x+side*(w*.5-.08),y,b+cut*.5,.16,wall,cut,paint,1.19);
    }else box(x,y,z-d*.5,w,wall,d,paint,1.19);
    tri([l,t,z],[r,t,z],[x,apex,z],paint,mul(paint,.72));
    if(!shop)tri([r,t,b],[l,t,b],[x,apex,b],mul(paint,.55));
    for(const side of [-1,1]){
      const x1=x+side*(w*.5+.19);
      quad([x,apex+.06,z+.2],[x1,t-.05,z+.2],[x1,t-.05,b-.2],[x,apex+.06,b-.2],mul(roof,side<0?.97:.66));
      brace(x,apex+.06,x1,t-.08,z+.23,.26,roof);
      panel(x+side*(w*.5-.25),y,z+.029,.34,wall,mul(paint,1.31));
    }
    const dh=(wall-.61)/floors, dx=(w-.86)/cols;
    for(let j=0;j<floors;j++){
      const yy=y+.38+j*dh;
      if(j===1 || j===floors-1){
       panel(x,yy-.43,z+.108,w,.22,mul(paint,.45));
       if(!shop)panel(x,yy-.43,b-.108,w,.22,copper);
      }
      for(let k=0;k<cols;k++){
        const xx=x+(k-cols*.5+.5)*dx;
        const lit=rand()<light*(1.14-.51*j/floors), color=lit?mul(pick([gold,cream,brass]),.25+rand()*.55):0x171723;
        if(!shop){
        panel(xx,yy,b-.062,dx*.56,dh*.66,iron);
        panel(xx,yy+.145,b-.076,dx*.413,dh*.538,lit?mul(color,.47):0x101122);
        panel(xx,yy+.145,b-.094,.061,dh*.542,copper);
        panel(xx,yy+dh*.45,b-.103,dx*.51,.065,copper);
        panel(xx,yy-.074,b-.089,dx*.68,.116,mul(paint,1.19));
        }
        panel(xx,yy,z+.062,dx*.54,dh*.66,iron);
        panel(xx,yy+.145,z+.076,dx*.419,dh*.538,color);
        if(lit) panel(xx,yy+.145,z+.094,.054,dh*.55,copper);
        panel(xx,yy-.084,z+.078,dx*.68,.112,mul(paint,1.47));
      }
    }
    for(let i=0;i<2;i++) panel(x+(i-.5)*w*.24,t+.37,z+.08,dx*.43,Math.min(.95,rise*.31),iron);
    panel(x,y-.01,z+.13,w,.31,copper);
    if(shop)return;
    panel(x,t-.23,b-.132,w,.19,copper);
    for(let dir of [-1,1]){
      brace(x,apex+.06,x+dir*w*.5,t-.08,b-.23,.23,roof);
      panel(x+dir*w*.475,y,b-.139,.23,wall,mul(paint,.54));
    }
    box(x+w*.23,apex-.85,b+d*.48,.79,1.37,.79,slate);
  }
  scene.userData.riverHotel=riverHotel({...wharfKit,person:district.person},stone);
  // Retain the old sequence of lights on the belfries and viaduct.
  for(let j=0;j<249;j++)rand();
  for(let i=0;i<13;i++){
    gable(70+i*8,-1.26,-299+rand()*4,7.81,(8.53+rand()*5.74)*(i<2?.626:1),22,2.63,
      pick([0x4c4344,0x4b4047,0x48373a]),0x21222a,4,3,.2);
  }
  // Tram maintenance halls and substation clock.
  frame(41,-297,.19);
  box(0,-1.28,-11,54,7.23,22,0x343038);
  box(0,5.95,-11,55,1.24,23,0x21232d);
  box(0,7.2,-11,49,1.46,20,0x24232a);
  for(let i=-13;i<=13;i++){
    panel(i*1.94,-.7,.026,1.61,5.92,0x121927,0x272631);
    panel(i*1.94,3.4,.11,1.2,.36,rand()>.82?mul(pearl,.61):0x474248);
  }
  box(13,-1.28,-6,13,13.21,12.92,0x48413a);
  box(13,11.94,-6,14.4,.61,13.41,0x2b2833);
  box(13,12.56,-6,11.5,.65,11.65,0x23232d);
  for(let i=-2;i<3;i++){
    const x=13+i*2.29,on=rand()>.57;
    stone.panel(x,7.621,.637,1.706,2.363,on?5:0,on?mul(pearl,.657):[.944,.911,.797]);
    panel(x,7.432,.685,1.951,.162,0x775946);
    stone.panel(x,2.653,.639,1.567,2.419,i===1?4:0,[.583,.475,.363]);
    stone.panel(x,7.715,-12.566,1.658,2.137,i===-1?5:0,[.775,.749,.697]);
  }
  for(const s of [-1,1]){
    const a=13+s*6.561;
    for(let j=0;j<4;j++){
      const z=-11.047+j*2.809;
      stone.face([a,7.661,z],[a,7.661,z+1.697],[a,9.99,z+1.697],[a,9.99,z],j===1?5:0,[.721,.64,.58]);
    }
    box(13+s*6.239,-1.201,.514,.367,12.713,.295,0x4f433b);
    const p=[13+s*6.826,12.891,.518],q=[13+s*6.826,12.891,-12.752];
    tri(p,q,[13+s*2.559,14.039,-6.11],0x201e29);
    const z=s>0?.518:-12.752;
    stone.face([6.174,12.891,z],[19.826,12.891,z],[15.559,14.039,-6.11],[10.441,14.039,-6.11],10,0x24212c,0x403443);
  }
  box(13,14.017,-6.112,5.273,.197,.252,0x372930);
  for(const y of [1.897,6.831,10.677])panel(13,y,.739,13.301,.224,0x725548);
  for(let i=-6;i<=6;i++){
    const x=i*3.864;
    panel(x,.244,-22.061,3.541,4.487,0x181924,0x372d35);
    panel(x,3.806,-22.079,2.967,.316,i%4?0x6b5547:mul(cream,.132));
  }
  frame();
  // Preserve the old-town light pattern when replacing the flat infill.
  for(let i=0;i<62*9;i++)rand();
  flush('Customs houses · long arcade');
  district.yards(stone);

  // A masonry viaduct, with actual arch openings so the sky and the lamps
  // behind them remain visible from changing positions along the promenade.
  const span=15.45, arches=8, length=span*arches;
  frame(-153,-338);
  box(length/2,1.88,0,length+18,.48,10,0x65412d);
  box(length/2,2.36,0,length+19,.32,10.55,0x493232);
  box(length/2,2.68,0,length+20,.19,10.71,0x79563c);
  for(let s=0;s<arches;s++){
    const cx=span*(s+.5), radius=span*.5-1.03;
    const arc=(i,r,h,z)=>[cx-r*Math.cos(Math.PI*i/14),-2.37+h*Math.sin(Math.PI*i/14),z];
    for(let i=0;i<14;i++){
      const a=arc(i,radius,3.21,4.9), b=arc(i+1,radius,3.21,4.9);
      const p=arc(i,radius+.52,3.87,4.9), q=arc(i+1,radius+.52,3.87,4.9);
      const masonry=mul(0x754027,.64+rand()*.43);
      quad(a,b,arc(i+1,radius,3.21,-4.9),arc(i,radius,3.21,-4.9),0x302127,0x161620);
      quad(a,b,q,p,mul(0x996434,.68+rand()*.43));
      quad(p,q,[q[0],1.89,4.9],[p[0],1.89,4.9],masonry,0x3c2725);
      if(i>1&&i<12) {
        quad(arc(i,radius,3.21,4.95),arc(i+1,radius,3.21,4.95),
          arc(i+1,radius+.09,3.33,4.95),arc(i,radius+.09,3.33,4.95),mul(brass,.37));
      }
      // Inner elevation extends through to the opposite parapet.
      quad([a[0],a[1],-4.9],[b[0],b[1],-4.9],[b[0],1.9,-4.9],[a[0],1.9,-4.9],0x372631);
    }
    box(cx,-.06,4.73,.48,.84,.29,mul(sodium,.81));
    glow(cx,.15,5.1,mul(sodium,.713),3.51);
    glow(cx,.12,5.51,mul(sodium,.776),1.81,18.4+6.63*Math.cos(cx)**2);
    for(const s of [-1,1]){
      const x=cx+4.24*s;
      box(x,-1.54,3.76,.42,.88,.24,mul(sodium,.39));
      glow(x,-1.15,4.33,mul(sodium,.426),2.367);
    }
    box(cx,1.34,5,.56,.52,.29,0x9f6b39);
    for(let j=0;j<7;j++){
      const x=span*(s+(j+.5)/7);
      panel(x,2.196,5.454,1.89,.279,mul(sodium,.19+.16*rand()));
      if(j===1||j===5){
        box(x,3.38,5.1,.45,.33,.43,sodium);
        glow(x,3.49,5.46,mul(sodium,.94),3.78);
      }
    }
  }
  for(let i=0;i<=arches;i++){
    const x=i*span;
    box(x,-5.31,0,2.08,2.94,9.81,0x483334);
    box(x,-2.37,0,1.054,4.25,9.81,0x563531);
    lathe(x,4.75,[[-4.88,1.51],[-2.56,1.51,0x3a3031],[-2.4,1.67,0x725043],
      [-2.27,1.49,0x755241],[.27,1.23,0x5a4134],[1.6,.28,0x755441],[1.65,0,0x7a5343]],8);
    lantern(x,2.83,5.08,mul(sodium,1.157),2.01,4.912);
    box(x,2.78,5.07,1.08,.94,.88,0x85523b);
    glow(x,4.93,5.78,mul(sodium,.441),10.22);
    glow(x,3.19,6.07,mul(sodium,.107),19.41);
    glow(x,4.88,5.813,mul(sodium,1.041),2.247,17.38+13.55*Math.sin(i*2.36)**2);
  }
  for(let j=0;j<2;j++){
    box(length/2,2.91+j*.56,5.12,length+8,.12,.14,0x8b5737);
  }
  for(let i=0;i<=138;i++){
    const x=i*length/138;
    panel(x,2.87,5.114,.098,.66,0x4e3127);
    quad([x,2.87,5.048],[x,2.87,5.177],[x,3.53,5.177],[x,3.53,5.048],0x382324);
  }
  archWalk(wharfKit,stone,span,arches);
  approaches(wharfKit,stone,length);
  // A compact gatehouse, crowned by a copper lantern.
  // A clear archway through the guardhouse carries the footway onward.
  for(const s of [-1,1]){
    box(length-2,2.81,s*2.618,5.5,4.92,1.471,0x694839);
    box(length-2,3.336,s*2.618,5.784,.184,1.627,0x54383a);
    box(length-2,5.128,s*2.618,5.719,.252,1.691,0x876044);
  }
  box(length-2,6.24,0,5.5,1.489,4.389,0x694839);
  for(let j=0;j<10;j++){
    const p=(i,k)=>[length-2+k*2.773,5.182+1.072*Math.sin(i*Math.PI/10),1.897*Math.cos(i*Math.PI/10)];
    quad(p(j,1),p(j,-1),p(j+1,-1),p(j+1,1),0x2b2028);
    for(const s of [-1,1]){
      const a=p(j,s),b=p(j+1,s);
      quad(a,b,[b[0],6.274,b[2]],[a[0],6.274,a[2]],j%2?0x80523c:0x704632);
    }
  }
  box(length-2,7.68,0,6.12,.48,7.3,0x553832);
  for(let i=-1;i<=1;i++) panel(length-2+1.31*i,5.15,3.39,.67,1.51,mul(gold,.69));
  lathe(length-2,0,[[8.09,4.86],[10.08,1.2,copper],[10.35,1.05,slate],[10.51,1.16,brass],[11.43,0,copper]],8);
  frame();
  // Stone parapet and tow path under the belfries.
  box(-95,-5,-385,122,5.86,58,0x312130);
  box(-95,.86,-385,122,.53,58.6,0x4f3936);
  box(-95,1.36,-385,122,.32,58.85,0x6e503b);
  quayWalk(wharfKit,stone);
  for(let j=0;j<39;j++){
    const x=-154+j*3.12;
    box(x,-4.61,-355.77,.51,5.43,.65,0x382632);
    if(j%2===1) lantern(x,1.69,-356.71,mul(cream,.43+rand()*.6),2.45,2.09);
  }
  // Old town layers behind the viaduct.
  for(let i=0;i<22;i++) {
    const x=-154+i*10.2;
    const z=-383-rand()*3;
    gable(x, x< -37 ? 1.69:-1.28,z,10.11,5.72+rand()*4.16,x< -49?395.46+z:14.23,
      1.77+rand()*1.4,pick([0x513b38,0x443439,0x523e3a,0x4b393b]),0x352836,3,4,.17);
  }
  // The new nave is open on the axis of the berth. Preserve the exact
  // eighteen lamp choices formerly used by its fixed south facade.
  for(let i=0;i<18;i++)rand();
  function spire(x,z,base,height,r){
    box(x,1.44,z,r*1.91,base-1.44,r*1.95,0x543b37);
    const f=z+r*.975;
    stone.panel(x,1.577,f+.027,r*1.877,base-2.213,9,0x594038,0x85624b);
    stone.panel(x,1.761,f+.101,r*.893,2.826,3,[.691,.627,.59]);
    for(const y of [5.085,base-1.141])box(x,y,z,r*2.061,.154,r*2.064,0x735144);
    for(const y of [6.677,10.717]){
      panel(x,y,f+.074,.417,1.488,iron);
      panel(x,y-.102,f+.086,.755,.163,0x895d45);
    }
    box(x,base-.63,z,r*2.15,.51,r*2.17,copper);
    box(x,base,z,r*1.53,3.52,r*1.62,0x584037);
    const t=base+3.5;
    for(let i=-1;i<=1;i++) panel(x+r*i*.52,base+.39,z+r*.82,r*.23,2.38,i?ink:mul(cream,.67));
    lathe(x,z,[[t,r*1.27],[t+.37,r*1.27,copper],[t+1,r*.85,slate],
      [t+2,r*.87,0x3d2d35],[height-2,.29,0x292533],[height,0,0x564137]],8);
    glow(x,base+1.58,z+r*.86,mul(cream,.48),2.35);
  }
  glow(-58,18.019,-368,mul(cream,.29),5.81);
  box(-30.142,-1.327,-379.283,8.762,2.92,7.214,0x4b3538);
  box(-30.142,1.565,-379.283,8.917,.136,7.313,0x75503c);
  for(let j=0;j<15;j++)box(-29,-1.302,-375.43+.344*j,3.178,2.818-.188*j,.35,0x675044);
  spire(-29,-380,13.94,20.3,2.2);
  for(const s of [-1,1])glow(-99+s*4.519,11.97,-367.17,mul(cream,.287),1.72);
  glow(-99,19.833,-370.936,mul(cream,.299),2.19);
  flush('Amber viaduct · basilica and clock');
  district.finish();
  stone.finish();
  const updateQuay=northQuay(group,porticoLots,houses);
  scene.userData.approachCast=approachCast();

  // Timber pontoons. Keep all craft at their berths, away from the skyline.
  function pontoon(x,z,a){
    frame(x,z,a);
    box(0,-4.21,0,19,.94,2.61,0x2b2426);
    for(let i=-20;i<=20;i++) box(i*.45,-3.28,0,.422,.12,2.61,0x685045);
    for(let i=-2;i<=2;i++){
      box(i*4.49,-4.78,1.17,.27,2.88,.28,0x423338);
      box(i*4.49,-2.07,1.17,.29,.145,.29,mul(cream,.31));
      if(i%2===0) glow(i*4.49,-1.96,1.3,mul(cream,.25),1.28);
    }
    for(let j=0;j<5;j++) box(0,-3.18,-1.5-j*.62,2.22,.25*(j+1),.62,0x423538);
    frame();
  }
  pontoon(125.72,-72,Math.atan2(166,48));
  flush('Timber piers');
  function launch(color) {
    const stations=[[-4.98,.04],[-3.07,1.17],[-1.83,1.49],[3.1,1.39],[4.21,.97]];
    for(let j=1;j<stations.length;j++){
      const [a,r]=stations[j-1],[b,s]=stations[j];
      for(const side of [-1,1]){
        quad([a,-.47,r*.68*side],[b,-.47,s*.68*side],[b,.73,s*side],[a,.73,r*side],ink,color);
        quad([a,.64,(r+.022)*side],[b,.64,(s+.022)*side],[b,.75,s*side],[a,.75,r*side],0x876344);
        quad([a,.75,r*side],[b,.75,s*side],[b,.77,0],[a,.77,0],0x342832);
      }
    }
    quad([4.21,-.47,-.65],[4.21,-.47,.65],[4.21,.75,.97],[4.21,.75,-.97],0x463239);
    box(.18,.74,0,5.2,1.42,2.09,0x594b49);
    for(const s of [-1,1]){
      for(let i=0;i<5;i++){
        panel(-1.85+.96*i,1.28,s*1.058,.79,.66,0x462e24,i===3?mul(cream,.65):mul(brass,.38));
      }
      box(.26,2.06,1.15*s,5.3,.04,.073,mul(brass,.53));
      box(-2.12,2.27,s*.91,.11,.14,.16,s===1?[2.2,.08,.07]:[.08,1.6,1.02]);
    }
    box(.23,2.14,0,5.72,.153,2.48,0x27242a);
    box(.44,2.28,0,.078,1.16,.082,0x564537);
    box(.44,3.42,0,.19,.14,.18,cream);
    box(1.98,2.26,0,.71,.37,1,slate);
    return flush('Moored riverboat');
  }
  const eastern=launch(0x773f32), western=launch(0x32445a);
  eastern.position.set(122.61,-4,-71.1); eastern.rotation.y=-Math.atan2(166,48);
  western.position.set(gardenLaunch.x,-4,gardenLaunch.z); western.rotation.y=gardenLaunch.yaw;
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(bulbs,3));
  geo.setAttribute('radius',new THREE.Float32BufferAttribute(radii,1));
  geo.setAttribute('trail',new THREE.Float32BufferAttribute(tails,1));
  geo.setAttribute('beam',new THREE.Float32BufferAttribute(chroma,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(glowIdx);
  const lamps=new THREE.Mesh(geo,new THREE.ShaderMaterial({
    transparent:true,depthTest:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{...scene.userData.solar.uniforms,eyeY:{value:1.8}},
    vertexShader:`
      attribute float radius,trail;
      uniform float eyeY,lampFraction;
      attribute vec3 beam;
      varying vec2 q;
      varying vec3 tint;
      varying float reflected;
      void main() {
        q=uv;
        vec4 p=modelViewMatrix*vec4(position,1.);
        reflected=step(.5,trail);
        float distant=smoothstep(33.,224.,-p.z);
        if(trail>0.){
          // A grazing reflection of the brighter glass lenses elongates
          // above the virtual lamp. The sea pass supplies ripple and blur.
          if(abs(eyeY+cameraPosition.y+8.)>.01||eyeY>64.||-p.z<33.){
            gl_Position=vec4(3.,3.,3.,1.);return;
          }
          q.y=.5+.5*uv.y;
          p.xy+=vec2(q.x*radius,q.y*trail);
          tint=beam*distant*(1.-smoothstep(7.,64.,eyeY));
        }else{
          float flare=smoothstep(3.,9.,radius);
          tint=beam*clamp(-p.z*.019,.218,1.)*mix(1.,.127+.873*distant,flare);
          p.xy+=uv*radius*mix(1.,.258+.742*distant,flare);
        }
        tint*=lampFraction*lampFraction;
        p.z+=min(radius*.185,.43);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec2 q;
      varying vec3 tint;
      varying float reflected;
      void main() {
        float r=dot(q,q);
        float k=.57*exp(-145.*r)+.125*exp(-33.*r)+.026*exp(-5.8*r);
        if(reflected>.5)k=(.53*exp(-22.*q.x*q.x)+.138*exp(-5.4*q.x*q.x))*exp(-1.57*q.y)*(1.-smoothstep(.59,1.,q.y));
        gl_FragColor=vec4(tint*k,1.);
      }`
  }));
  lamps.name='Quay light haloes';
  group.add(lamps);
  return function update(t,camera){
    if(camera)lamps.material.uniforms.eyeY.value=camera.position.y;
    updateQuay(t,camera);
    district.update(t);
    grove.update(t,camera);
    eastern.position.y=-4+.057*Math.sin(t*1.23);
    eastern.rotation.x=.021*Math.sin(t*.93);
    western.position.y=-4+.047*Math.sin(t*1.39+1);
    western.rotation.x=.018*Math.sin(t*1.15-.48);
  };
}

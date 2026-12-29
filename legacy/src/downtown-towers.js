import {scales} from './weigh-plan.js';
import * as T from 'three';
import {installObservatory} from './observatory.js';
import {stock} from './corona-frame.js';
import {roofs} from './corona-roofs.js';
import {crowns} from './corona-crest.js';
import {gallery} from './corona-bays.js';

// The original distant windows are sub-pixel. From within the district the
// same strips resolve into recessed rooms on the structural 3.91 m grid.
export const storey=3.91;
export const towerGlazing=/* glsl */`
  varying vec3 vSite;
  uniform float uResolved;
  uniform vec3 uLifts[3];

  float lines(float p,float width,float aa){
    return 1.-smoothstep(width-aa,width+aa,abs(p));
  }
  float lampPool(vec3 d){
    return 1./(1.+.17*dot(d,d));
  }
  vec3 occupied(vec2 st,float w,float seed,vec3 tint,float density,float sky){
    vec3 p=vSite;
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    vec3 eye=normalize(cameraPosition-p);
    if(dot(n,eye)<0.)n=-n;
    vec3 tangent=vec3(n.z,0.,-n.x);
    float incidence=max(.059,dot(eye,n));
    float fres=pow(1.-min(1.,incidence),3.);
    vec3 ray=reflect(-eye,n);
    float glare=pow(max(0.,dot(ray,vec3(-.48,.69,.537))),22.);
    float horizon=exp(-3.1*abs(ray.y));
    vec3 skyview=mix(vec3(.009,.005,.016),vec3(.017,.038,.09),smoothstep(-.47,.66,ray.y));
    skyview+=vec3(.031,.012,.023)*horizon+vec3(.094,.103,.124)*glare;
    skyview+=vec3(.009,.008,.013)*sin(6.*ray.x+3.*ray.z);

    float count=max(1.,floor(w/1.71+.5));
    float pitch=w/count;
    vec2 size=vec2(pitch,3.91);
    vec2 tile=st/size;
    vec2 aa=max(vec2(.001),fwidth(tile)*.54);
    vec2 cell=floor(tile),q=fract(tile);
    float floorNo=cell.y;
    float level=noise21(vec2(floorNo+71.,seed));
    float lampId=noise21(vec2(seed+15.96,floor(floorNo*.25)));
    // Whole bays share one room. The two end jambs are integer pane
    // indices even on one-pane corner returns, and ray travel is metric.
    float suites=max(1.,floor(.5+count/(2.097+1.951*level)));
    float roomNo=floor((cell.x+.5)*suites/count);
    float a=floor(roomNo*count/suites+.4999);
    float b=floor((roomNo+1.)*count/suites+.4999);
    vec2 width=vec2(pitch*max(1.,b-a),3.91);
    vec2 id=vec2(seed+.43*floorNo,roomNo+.876*floorNo);
    float tenant=noise21(id),office=noise21(id+16.978),salon=noise21(id-5.67);
    float swing=noise21(id+521.2),blind=noise21(vec2(seed+cell.x,cell.y));
    float wake=cos(salon*6.283+uTime*(.037+.022*office));
    float motion=smoothstep(.526,.631,wake);
    float occupancy=smoothstep(.326,.737,.719*tenant+.218*level+.063*lampId);
    occupancy*=1.-.937*step(swing,.157)*motion;
    float warmTone=smoothstep(.324,.786,lampId*.33+office*.43+.266*tint.r);
    vec3 lamplight=mix(mix(vec3(.318,.618,1.),tint,.317),vec3(1.,.483,.196),warmTone);
    float depth=2.642+1.733*salon;
    vec2 dir=-vec2(dot(eye,tangent),eye.y)/incidence;
    vec2 point=vec2((tile.x-a)*pitch,q.y*3.91);
    vec2 wall=abs(step(vec2(0.),dir)*width-point)/max(abs(dir),vec2(.0001));
    float travel=min(depth,min(wall.x,wall.y));
    vec2 hit=clamp((point+travel*dir)/width,0.,1.);
    float rear=step(depth,travel);
    float side=step(wall.x,min(wall.y,depth));
    float ceiling=step(wall.y,min(wall.x,depth))*step(.0,dir.y);
    float nearWall=length(cameraPosition-p);
    float detail=1.-smoothstep(.039,.157,length(aa));
    vec2 blur=max(vec2(.003),aa*vec2(pitch/width.x,1.)*1.624);
    float roomX=hit.x*rear+travel/depth*side;
    float jamb=min(roomX,1.-roomX);
    float shade=1.-smoothstep(.026,.149,jamb);
    float deck=.097+.186*hit.y-.027*side-.041*shade;
    float wash=lines(fract(2.*roomX)-.5,.077+.363*(1.-hit.y),blur.x+.184);
    float lobe=wash*smoothstep(.308,.83,hit.y)*(1.-smoothstep(.823,.964,hit.y));
    float cut=step(.476,office);
    float cove=lines(hit.y-.853,.016,blur.y)*lines(roomX-.5,.379,blur.x);
    float light=lines(hit.x-.5,.439,blur.x)*lines(travel-(.891+1.118*tenant),.131,aa.y*2.4);
    vec3 glow=lamplight*(deck+(rear+side)*(.188*lobe+.581*cove*cut)+1.823*light*ceiling);
    if(nearWall<154.&&occupancy>.008){
      float close=detail*(1.-smoothstep(99.,154.,nearWall));
      float flank=mix(roomX,1.-roomX,step(salon,.399));
      // Partition, ribbed bookshelves and a small brass wall fitting.
      float book=lines(flank-.746,.194,blur.x)*lines(hit.y-.391,.289,blur.y);
      float seam=lines(fract(hit.y*8.1)-.5,.043,blur.y*8.);
      float grain=noise21(floor(vec2(flank*26.,hit.y*8.1))+id);
      float picture=lines(flank-.294,.169,blur.x)*lines(hit.y-.498,.166,blur.y);
      float print=lines(flank-.294,.153,blur.x)*lines(hit.y-.498,.144,blur.y);
      vec2 iris=vec2((flank-.294)*.875,hit.y-.513);
      float sun=1.-smoothstep(.063-blur.y,.063+blur.y,length(iris));
      float horizon=lines(hit.y-.441-.071*abs(iris.x),.007,blur.y);
      float type=step(.457,swing);
      vec3 art=mix(vec3(.077,.173,.224),vec3(.427,.181,.079),type);
      vec3 layers=lamplight*(.138*seam+.076*grain)*book;
      layers+=print*(art*.518+sun*vec3(.418,.297,.144)+.079*horizon);
      glow=mix(glow,glow*(1.-.751*book-.81*picture)+layers,(side+rear)*close);
      // A distant reader passes behind the furniture at the window.
      // No animation changes the lights in the opening skyline LOD.
      if(swing>.733&&nearWall<96.){
        float t=uTime*(.32+.061*office)+62.41*tenant;
        vec2 person=point+dir*(depth*.718)-vec2(.5*width.x+sin(t)*(.57*width.x+.537),.0);
        person.x*=sign(cos(t));person.y+=.031*cos(10.83*uTime+level);
        float g=aa.x*.714+.084;
        float coat=lines(person.y-1.139,.409,g)*lines(person.x+.046-.066*person.y,.174,g);
        float head=1.-smoothstep(.123-g,.123+g,length(person-vec2(.087,1.619)));
        float feet=lines(person.y-.371,.382,g)*lines(abs(person.x)-(.753-person.y)*.433*abs(sin(5.41*uTime+level)),.076,g);
        glow*=1.-.864*max(coat,max(head,feet))*close*step(depth*.718,travel)*(1.-smoothstep(66.,96.,nearWall));
      }
      // A second plane closer to the viewer carries the table and shade.
      // A full bay of blinds occludes all three interior depths.
      vec2 u=(point+dir*1.151)/width;
      u.x=mix(u.x,1.-u.x,step(.511,salon));
      float front=close*smoothstep(1.152,1.203,travel);
      float pad=lines(u.x-.517,.352,blur.x)*lines(u.y-.211,.017,blur.y);
      float legs=lines(abs(u.x-.517)-.296,.012,blur.x)*step(u.y,.219);
      float seat=lines(abs(u.x-.478)-.138,.058,blur.x)*lines(u.y-.217,.087,blur.y);
      float table=min(1.,seat+pad+legs);
      float x=.198+.437*tenant;
      float y=.353+.062*level;
      vec2 lamp=u-vec2(x,y);
      float screen=lines(lamp.x,.096,blur.x)*lines(lamp.y,.049,blur.y);
      float rim=lines(lamp.x,.104,blur.x)*lines(lamp.y,.059,blur.y);
      float stand=lines(lamp.x,.006,blur.x)*step(.21,u.y)*step(u.y,y);
      float cone=lines(lamp.x,max(.002,.058-.372*lamp.y),blur.x)*lines(lamp.y,.034,blur.y);
      float drop=.512+.206*swing;
      float cable=lines(u.x-.719,.004,blur.x)*step(drop,u.y);
      float shadeR=length((u-vec2(.719,drop))*vec2(1.166,1.646));
      float shadeLight=1.-smoothstep(.078-blur.y,.078+blur.y,shadeR);
      float halo=1.-smoothstep(.0,.236,length(lamp));
      float lightSource=mix(.886*cone+.223*halo,shadeLight*1.411,1.-step(.272,lampId));
      float object=clamp(.941*table+.847*stand+.734*rim*cut+.657*cable*(1.-step(.272,lampId)),.0,1.);
      vec3 face=screen*vec3(.121,.271,.371)*cut+lightSource*vec3(1.,.594,.231)*(1.-cut);
      glow=mix(glow,glow*(1.-object)+face,front);
    }
    float angle=.943-.712*smoothstep(.661,.968,.541*blind+.661*salon-.21*motion);
    float shutter=smoothstep(angle-aa.y,angle+aa.y,q.y);
    float slat=.537+.273*cos(st.y*52.)*(1.-smoothstep(.004,.027,aa.y));
    glow=mix(glow,lamplight*(.19+.199*q.y)*slat,shutter);
    glow+=lamplight*.124*lines(q.y-angle,.008,aa.y);
    glow*=mix(.024,.86,occupancy)*(.219+.877*density);
    float trim=lines(q.x-.5,.008,aa.x)*step(.731,lampId);
    float transom=lines(q.y-.32,.007,aa.y);
    float pane=lines(q.x-.5,.477,aa.x)*lines(q.y-.494,.389,aa.y);
    // Neighboring towers are suggested by a planar reflection. The
    // projection remains vertical all the way up the elevator shaft.
    vec3 image=p+ray*24.363/max(.164,incidence);
    float px=dot(image,tangent)*.0388;
    float edge=lines(fract(px)-.5,.013,.041);
    float orbit=lines(fract(image.y*.0184)-.5,.018,.053);
    float mirror=(.32+fres)*(.133*edge+.041*orbit)*(1.-smoothstep(57.,159.,nearWall));
    vec3 paneColor=skyview*(.32+.583*fres+.173*salon)+glow*(1.-.379*fres);
    paneColor+=tint*(.003+.005*office+.007*sky)+mirror*mix(tint,vec3(.57,.724,.95),.731);
    vec3 frame=vec3(.009,.01,.017)+skyview*.12;
    frame+=vec3(.086,.084,.071)*lines(q.y-.109,.009,aa.y);
    frame+=vec3(.049,.046,.053)*lines(q.x-.982,.012,aa.x);
    vec3 c=mix(frame,paneColor,pane*(1.-clamp(trim+.71*transom,.0,1.)));
    c+=tint*lines(q.y-.04,.011,aa.y)*step(.89,level)*.23;
    c+=tint*exp(-max(.0,min(st.x,w-st.x))*.91)*.05*sky;
    float warm=lampPool(p-uLifts[0])+lampPool(p-uLifts[1]);
    c+=warm*vec3(1.,.485,.163)*.411+lampPool(p-uLifts[2])*vec3(.072,.238,.57);
    return c;
  }
`;

// Baked, indexed structural surfaces, in two levels of detail. Distances
// change the depth of trim only. Nothing shifts the columns or the glass.
const vertex=/* glsl */`
  attribute vec3 metal;
  attribute vec2 spec;
  uniform vec3 uLifts[3];
  varying vec3 site,n,shade;
  varying vec2 st;
  varying float style;

  void main(){
    vec3 p=position;
    if(spec.y>.5)p.y+=uLifts[int(spec.y-.5)].y;
    site=p;n=normal;shade=metal;st=uv;style=spec.x;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`;
const fragment=/* glsl */`
  varying vec3 site,n,shade;
  varying vec2 st;
  varying float style;
  uniform vec3 uLifts[3];
  uniform float uDetailOpacity;
  uniform vec4 uBells;

  float grid(float x,float s,float f){return 1.-smoothstep(s-f,s+f,abs(fract(x)-.5));}
  float hash(vec2 p){vec3 q=fract(p.xyx*.103);q+=dot(q,q.yzx+17.91);return fract((q.x+q.y)*q.z);}
  void main(){
    vec3 ray=cameraPosition-site;
    float d=length(ray);
    vec3 e=ray/max(d,.0001);
    vec3 N=normalize(n);
    if(dot(N,e)<0.)N=-N;
    vec3 r=reflect(-e,N);
    vec2 a=max(vec2(.0001),fwidth(st)*.57);
    float k=style;
    float light=max(.0,dot(N,vec3(-.48,.69,.537)));
    float fres=pow(1.-min(1.,abs(dot(N,e))),3.);
    float glint=pow(max(.0,dot(r,vec3(-.48,.69,.537))),18.);
    vec3 sky=mix(vec3(.041,.022,.03),vec3(.043,.103,.219),smoothstep(-.42,.61,r.y));
    vec3 c=shade*(.209+.448*light)+sky*(.07+.29*fres);
    if(k<1.5){
      float grain=hash(floor(st*vec2(8.,126.)))-.5;
      c+=vec3(.112,.121,.134)*glint+vec3(.014,.012,.008)*grain*(1.-smoothstep(.01,.069,a.y));
      float seam=grid(st.y/3.91+.5,.007,a.y/3.91);
      float bolt=grid(st.y/3.91+.47,.007,a.y/3.91)*grid(st.x/.32,.081,a.x/.32);
      c*=1.-.54*seam;
      c+=vec3(.203,.196,.176)*bolt*(1.-smoothstep(.049,.182,a.x));
      if(k>.5)c*=mix(.23+.84*fract(st.y*7.1),.65,smoothstep(.031,.109,a.y));
      for(int j=0;j<3;j++){
        vec3 p=site-uLifts[j];
        c+=(j==2?vec3(.041,.11,.23):vec3(.235,.113,.052))/(1.+.22*dot(p,p));
      }
    }else if(k<2.5)c=shade;
    else{
      float pane=grid(st.x,.457,a.x);
      float strip=grid(st.y+.1,.017,a.y);
      float ceiling=smoothstep(1.52,2.6,st.y);
      float booth=grid(st.x*1.48,.17,a.x*1.48)*step(st.y,.67);
      float glint=grid(st.x*.45+r.x*.44,.04,a.x*.45);
      float brightness=k<3.5?.637:.141;
      c=shade*brightness*(.36+.67*ceiling+.58*strip)*(1.-.83*booth)*(.22+.78*pane);
      c+=sky*(.324+.62*fres)+glint*vec3(.041,.069,.097);
    }
    if(uBells.y>0. && site.z< -509.){
      float gap=site.y-uBells.x;
      float gain=(1.-smoothstep(-7.,9.,gap))*uBells.y;
      float rim=.23+exp(-abs(gap)*.051)+.37*uBells.z+.64*uBells.w;
      float strength=k<1.5?.026+.058*fres:k<2.5?.56:.081;
      c+=vec3(1.,.49,.119)*strength*gain*rim*smoothstep(510.,517.,-site.z);
    }
    c=mix(c,vec3(.067,.035,.077),1.-exp(-d*d*.00000044));
    gl_FragColor=vec4(c,uDetailOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Geometry is defined in each planar elevation's local coordinates
// (u = metres from left jamb, h = level, v = projection from glass).
const steel=0,vent=1,lit=2,cabin=3,skyroom=4;
const iron=[.021,.021,.036],black=[.006,.008,.014],cool=[.139,.19,.289];
const gold=[.438,.219,.083],bronze=[.198,.086,.039],alloy=[.205,.216,.265];
const honey=[1,.494,.168],ice=[.237,.62,1],opal=[1,.854,.654];
const times=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
const sides=[-1,1];
const tSmooth=t=>{t=Math.min(1,Math.max(t,0));return t*t*(3-2*t)};
const hyp=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);

function batch(){
  const pos=[],normal=[],uv=[],metal=[],spec=[],indices=[];
  function quad(points,c,k,lane){
    const start=pos.length/3;
    const [a,b,h,d]=points;
    const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2];
    const dx=d[0]-a[0],dy=d[1]-a[1],dz=d[2]-a[2];
    const nx=by*dz-bz*dy,ny=bz*dx-bx*dz,nz=bx*dy-by*dx;
    const g=32767/Math.max(.00001,Math.hypot(nx,ny,nz));
    const w=.5*(hyp(a,b)+hyp(h,d)),v=.5*(hyp(a,d)+hyp(b,h));
    for(let i=0;i<4;i++){
      const p=points[i];
      pos.push(...p);metal.push(...c);spec.push(k,lane);
      normal.push(nx*g,ny*g,nz*g);
    }
    uv.push(0,0,w,0,w,v,0,v);
    indices.push(start,start+1,start+2,start,start+2,start+3);
  }
  function finish(city,material,name,animated=false){
    const geo=new T.BufferGeometry();
    for(const [key,data,stride] of [['position',pos,3],['uv',uv,2],['metal',metal,3],['spec',spec,2]])
      geo.setAttribute(key,new T.Float32BufferAttribute(data,stride));
    geo.setAttribute('normal',new T.Int16BufferAttribute(normal,3,true));
    geo.setIndex(indices);geo.computeBoundingSphere();
    const mesh=new T.Mesh(geo,material);
    if(animated){
      geo.boundingSphere.center.y=150;
      geo.boundingSphere.radius+=174;
      mesh.userData.animated=true;
    }
    mesh.userData.solidRoof=!animated;
    mesh.name=name;city.add(mesh);
    return mesh;
  }
  return {quad,finish};
}
function elevation(a,b,buf,lane=0){
  const x=a.lo[0],z=a.lo[2];
  const dx=b.lo[0]-x,dz=b.lo[2]-z;
  const w=Math.hypot(dx,dz);
  const u=dx/w,v=dz/w;
  const world=(r,y,s)=>[x+u*r-v*s,y,z+v*r+u*s];
  const P=a.hi[1],Q=b.hi[1];
  function sheet(p,q,r,s,c,k=steel){
    const corners=[p,q,r,s];
    buf.quad(corners.map(t=>world(...t)),c,k,lane);
  }
  function box(i,y,o,W,H,D,c,k=steel,closed=false){
    const l=i-W*.5,r=i+W*.5,h=y+H*.5,b=y-H*.5,g=o+D*.5,f=o-D*.5;
    sheet([l,b,g],[r,b,g],[r,h,g],[l,h,g],c,k);
    if(f>=.08||closed)sheet([r,b,f],[l,b,f],[l,h,f],[r,h,f],c,k);
    sheet([l,b,f],[l,b,g],[l,h,g],[l,h,f],c,k);
    sheet([r,b,g],[r,b,f],[r,h,f],[r,h,g],c,k);
    sheet([l,h,g],[r,h,g],[r,h,f],[l,h,f],c,k);
    sheet([l,b,f],[r,b,f],[r,b,g],[l,b,g],c,k);
  }
  function beam(x,y,z,X,Y,Z,d,col,k=steel){
    const hx=X-x,hy=Y-y,scale=d/Math.hypot(hx,hy)*.5;
    const du=hy*scale,dv=-hx*scale;
    sheet([x-du,y-dv,z],[x+du,y+dv,z],[X+du,Y+dv,Z],[X-du,Y-dv,Z],col,k);
  }
  function flat(x,y,z,w,h,c,k=steel){
    const a=x-w*.5,b=x+w*.5;
    sheet([a,y-h*.5,z],[b,y-h*.5,z],[b,y+h*.5,z],[a,y+h*.5,z],c,k);
  }
  return {world,w,P,Q,sheet,box,flat,beam};
}

function buildBay(a,b,parts,profile,j,back,cut,lower=2.04){
  const {w,P,Q,box,sheet,flat,beam}=elevation(a,b,parts);
  const cold=profile.name==='sapphire'||profile.name==='exchange'||profile.name==='junction';
  const hue=cold?ice:honey;
  const trim=cold?cool:bronze;
  const edge=cold?alloy:gold;
  const H=Math.min(P,Q);
  const boss=a.light>.51,staff=a.light>.23;
  // The bronze return, inner shadow line and lit reveal follow one shaft.
  const width=Math.min(w*.34,boss?.71:.418),depth=boss?.97:.488;
  if(w<.27)return;
  function sections(x,h,margin=0){
    return cut&&x>=cut.u*w-margin&&x<=cut.v*w+margin?[[lower,cut.lo],[cut.hi,h]]:[[lower,h]];
  }
  for(let [floor,top] of sections(0,P,width)){
    const y=(top+floor)*.5,h=top-floor;
    box(width*.45,y,depth*.42,width,h,depth,trim);
    flat(width*.39,y,depth*.925,width*.74,h,iron);
    if(staff){
      const gain=boss?2.69:1.82;
      flat(width*.31,y,depth*.962,width*.31,h,times(hue,a.light*gain),lit);
      flat(width*.74,y,depth*.942,width*.094,h,edge);
    }
  }
  if(j===profile.face.length-1)box(w-.14,(Q+lower)*.5,.22,.29,Q-lower,.58,edge);
  // Sloping top trim is architectural coping, confined to the very last
  // storey. There is no change to the pitch of the underlying mullions.
  beam(0,P-.33,.323,w,Q-.33,.323,.68,edge);
  beam(0,P-.71,.326,w,Q-.71,.326,.214,iron);
  sheet([0,P,.323],[w,Q,.323],[w,Q,-.22],[0,P,-.22],alloy);
  if(!back&&staff)beam(0,P-.424,.332,w,Q-.424,.332,.059,times(hue,.87),lit);

  // The exposed east returns are broad elevations in their own right
  // when approaching by air. Retain the old street interface below them.
  const returnFace=back&&j===profile.face.length-1;
  const revealBase=returnFace?Math.max(40.96,lower):lower;
  const count=Math.max(1,Math.round(w/1.71));
  if((!back||returnFace)&&w>3.1)for(let k=1;k<count;k++){
    const x=w*k/count,h=P+(Q-P)*k/count-.12;
    const broad=k%3===1;
    const d=broad?.385:.159,r=broad?.127:.07;
    for(const [min,hi] of sections(x,h,r)){
      const lo=Math.max(min,revealBase);
      if(hi<=lo)continue;
      const m=(hi+lo)*.5;
      flat(x,m,d,r,hi-lo,broad?trim:alloy);
      for(let s of sides){
        const u=x+r*s*.5;
        sheet([u,lo,.0],[u,lo,d],[u,hi,d],[u,hi,.0],iron);
      }
      if(broad)flat(x-r*.21,m,d+.009,.021,hi-lo,edge);
    }
  }
  // Regular slab edge and gasket. Behind the steelwork every apartment
  // and all the sky lobbies read against this same datum.
  if(!back||returnFace)for(let floor=Math.max(2,Math.ceil(revealBase/storey));floor*storey<H-.74;floor++){
    const y=floor*storey;
    if(w<1.15||a.rails.some(h=>Math.abs(y-h)<.54))continue;
    if(cut&&y>cut.lo-.037&&y<cut.hi+.05)continue;
    const ledge=floor%4===1,d=ledge?.584:.134,h=ledge?.296:.129;
    sheet([0,y-h,d],[w,y-h,d],[w,y,d],[0,y,d],ledge?trim:iron);
    sheet([0,y,d],[w,y,d],[w,y,.0],[0,y,.0],ledge?edge:trim);
    if(ledge){
      sheet([0,y-h,0],[w,y-h,0],[w,y-h,d],[0,y-h,d],iron);
      if(w>4.5&&floor%12===1)flat(w*.5,y-.189,d+.011,w-.92,.063,alloy);
    }
    if(boss&&floor%3===0){
      box(width*.39,y-.209,depth*.46,width+.163,.416,depth+.193,edge);
      flat(width*.39,y-.202,depth+.149,width+.033,.196,iron);
      flat(width*.39,y-.18,depth+.157,width*.43,.048,times(hue,1.17),lit);
    }
  }
  for(const y of a.rails){
    if(y<lower||y>H-.219)continue;
    if(cut&&y>cut.lo-.037&&y<cut.hi+.05){
      // The three continuous north windows form one room around the
      // gallery entrance. Their headers are on the room shell already.
      if(profile.name==='meridian'&&j>=13&&j<=15)continue;
      for(const s of sides){
        const at=s>0?w-.954:.954;
        box(at,y-.098,.414,1.912,1.06,.971,iron,vent);
        flat(at,y+.15,.923,1.912,.247,times(hue,3.61),lit);
      }
      continue;
    }
    const reach=back?.368:1.042;
    box(w*.5,y-.098,reach*.438,w+.096,1.06,reach,iron,vent);
    flat(w*.5,y+.15,reach*.988,w+.098,.247,times(hue,3.61),lit);
    flat(w*.5,y-.414,reach*.95,w+.089,.13,edge);
    if(back||w<1.37||y+4>H)continue;
    // Balcony slab, glazed balustrade and finned overhead sunshade.
    box(w*.5,y+2.997,.414,w+.057,.165,.96,trim);
    flat(w*.5,y+2.875,.736,w,.071,times(hue,.731),lit);
    flat(w*.5,y+1.66,.407,w-.17,2.47,hue,skyroom);
    flat(w*.5,y+.854,.948,w-.09,.719,trim,skyroom);
    flat(w*.5,y+1.265,.964,w+.015,.107,edge);
    for(let k=0;k<=count;k++){
      const x=(w-.116)*k/count+.058;
      if(k%2===0)box(x,y+1.667,.528,.114,2.72,.271,trim);
      flat(x,y+.821,.986,.062,.917,alloy);
    }
  }
}

// Each lift has its own non-uniform schedule. A Hermite curve with a
// constant-speed middle section avoids the bob of a sine wave at a stop.
function itinerary(levels,speed,dwell,delay){
  const path=levels.concat(levels.slice(1,-1).reverse());
  const legs=path.map((n,j)=>{
    const y=n*storey,end=path[(j+1)%path.length]*storey;
    return {y,end,duration:Math.abs(end-y)/speed+1.84};
  });
  const loop=legs.reduce((sum,{duration})=>sum+dwell+duration,0);
  return t=>{
    let u=((t+delay)%loop+loop)%loop;
    for(const leg of legs){
      if(u<dwell)return leg.y;
      u-=dwell;
      if(u<leg.duration){
        const ramp=Math.min(.28,1.75/leg.duration);
        const q=u/leg.duration;
        const portion=q<ramp?.5*q*q/ramp:q>1-ramp?1-ramp-.5*(1-q)*(1-q)/ramp:q-.5*ramp;
        return leg.y+(leg.end-leg.y)*portion/(1-ramp);
      }
      u-=leg.duration;
    }
    return legs[0].y;
  };
}

function externalLift({face},panel,levels,speed,dwell,delay,index,frame,cars){
  const a=face[panel],b=face[panel+1];
  const shaft=elevation(a,b,frame);
  const {w,P,Q,world,box,flat}=shaft;
  const cold=index===2,trim=cold?cool:bronze;
  const hue=cold?ice:honey,bright=cold?[.57,.89,1]:opal;
  const x=w*.5;
  const high=levels.at(-1)*storey+5.97,low=levels[0]*storey-1.88;
  if(high>Math.min(P,Q)||w<4.27)throw Error('Lift guide exceeds supporting bay');
  const y=(high+low)*.5,h=high-low;
  const R=cold?1.63:1.893;
  const z=.813;
  const exit=index===1?62*storey:index===2?8*storey:null;
  const spans=exit?[[low,exit],[exit+3.098,high]]:[[low,high]];
  for(let [l,u] of spans){
    box(x,(u+l)*.5,.223,R*2+.48,u-l,.536,black,vent);
    flat(x,(u+l)*.5,.508,R*1.91,u-l,iron);
  }
  for(let s of sides){
    const X=x+s*R;
    box(X,y,z,.269,h,.932,trim);
    flat(X,y,z+.479,.095,h,alloy);
    flat(X+s*.128,y,z+.48,.033,h,times(hue,.83),lit);
    for(let [l,u] of spans)flat(x+s*.393,(l+u)*.5,.572,.071,u-l,alloy);
    for(let level=levels[0];level<=levels.at(-1);level+=2){
      box(X,level*storey-.38,.699,.54,.264,1.35,alloy);
      flat(X,level*storey-.38,1.383,.361,.113,iron);
    }
  }
  // Steel brackets and glass landing gates at real stops.
  for(const level of levels){
    const H=level*storey;
    if(H===exit)continue;
    box(x,H+1.36,.651,2.73,2.86,.286,trim);
    flat(x,H+1.33,.831,2.31,2.58,hue,skyroom);
    flat(x,H+1.31,.868,.073,2.59,alloy);
    flat(x,H+2.79,.92,2.44,.094,times(bright,1.65),lit);
    box(x,H-.19,.872,R*1.84,.317,index===0?1.12:.892,trim);
    for(let s of sides){
      const u=x+s*(R+.44);
      box(u,H+1.42,.426,.38,3.491,1.063,trim);
      flat(u,H+1.42,.98,.183,2.73,times(hue,.862),lit);
      flat(u,H+2.84,.986,.218,.093,times(bright,2.1),lit);
    }
  }
  for(let i of [low,high]){
    box(x,i,.93,2*R+.81,.82,2.12,trim,vent);
    flat(x,i,2.011,R*2+.74,.112,times(bright,1.74),lit);
  }

  const car=elevation(a,b,cars,index+1);
  // A chamfered panoramic cabin. Individual metal strips on curved returns
  // give the doors, silhouette and guardrails their own parallax.
  const D=cold?3.21:3.58;
  const pts=[[-R+.21,1.04],[-R+.21,D-.66],[-R+.78,D],
    [R-.78,D],[R-.21,D-.66],[R-.21,1.04]];
  car.box(x,1.465,1.24,2*R-.27,2.94,.62,iron,steel,true);
  for(let i=0;i<pts.length-1;i++){
    const [u,r]=pts[i],[v,q]=pts[i+1];
    const panel=(lo,hi,o,c,k)=>{
      const a=[x+u*(1+o*.103),lo,r+o],b=[x+v*(1+o*.103),lo,q+o];
      car.sheet(a,b,[b[0],hi,b[2]],[a[0],hi,a[2]],c,k);
    };
    panel(-.328,.386,.0,trim,vent);
    panel(.393,2.792,0,bright,cabin);
    panel(2.793,3.33,.0,trim,steel);
    panel(.26,.333,.057,times(hue,1.81),lit);
    panel(2.765,2.89,.062,times(bright,2.19),lit);
    panel(1.19,1.267,.062,alloy,steel);
    panel(3.212,3.314,.034,alloy,steel);
    for(let Y of [-.327,3.33])
      car.sheet([x+u,Y,r],[x+v,Y,q],[x,Y,1.24],[x,Y,1.24],trim);
  }
  for(const [u,r] of pts)car.box(x+u,1.595,r,.118,3.47,.152,alloy,steel,true);
  for(let s of sides){
    car.box(x+s*(R-.074),1.42,1.27,.336,3.74,.495,iron,vent,true);
    car.flat(x+s*(R-.074),1.428,1.53,.137,1.79,times(hue,1.73),lit);
    car.flat(x+s*.47,2.196,D+.019,.138,.218,times(bright,1.422),lit);
    car.box(x+s*.81,3.55,1.86,.458,.54,.496,trim,steel,true);
  }
  car.box(x,3.47,2.146,1.89,.257,.799,black,vent,true);
  car.box(x,-.41,2.146,1.719,.174,.878,iron,vent,true);
  car.flat(x,-.407,2.593,1.21,.098,times(hue,1.74),lit);
  const [X,_,Z]=world(x,0,D+.152);
  const position=new T.Vector3(X,0,Z);
  return {position,levels,travel:itinerary(levels,speed,dwell,delay)};
}

function haze(city,uniforms,cars){
  const pos=[],st=[],lane=[],color=[],idx=[];
  for(let j=0;j<cars.length;j++){
    const {position:p}=cars[j],tint=j===2?ice:honey;
    for(const y of [.31,2.83]){
      const offset=lane.length;
      for(let [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        pos.push(p.x,y,p.z);st.push(u,v);lane.push(j);color.push(...tint);
      }
      idx.push(offset,offset+1,offset+2,offset,offset+2,offset+3);
    }
  }
  const geometry=new T.BufferGeometry();
  for(const [key,array,size] of [['position',pos,3],['uv',st,2],['lane',lane,1],['color',color,3]])
    geometry.setAttribute(key,new T.Float32BufferAttribute(array,size));
  geometry.setIndex(idx);
  const material=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec3 color;attribute float lane;
      uniform vec3 uLifts[3];
      varying vec3 hue;varying vec2 st;
      void main(){
        vec3 p=position;p.y+=uLifts[int(lane+.5)].y;
        vec4 c=viewMatrix*vec4(p,1.);
        hue=color*smoothstep(4.,9.,length(c.xyz));
        c.xy+=uv*vec2(6.71,3.56);
        gl_Position=projectionMatrix*c;
        st=uv;
      }`,
    fragmentShader:`
      varying vec3 hue;varying vec2 st;
      uniform float uResolved;
      void main(){
        float r=dot(st,st);
        float a=.191*exp(-7.41*r)+.361*exp(-105.*r);
        gl_FragColor=vec4(hue*a*uResolved,1.);
      }`
  });
  const mesh=new T.Mesh(geometry,material);
  geometry.computeBoundingSphere();
  geometry.boundingSphere.radius+=297;
  mesh.name='Meridian · travelling glow';
  city.add(mesh);
  return mesh;
}

// A compact mechanical roof at the top of each foreground tower. Light
// from the optical bench also defines the source of the two existing beams.
function roofPlant(parts,x,z,y,lamp,cold){
  const axis=u=>({lo:[x+u,0,z],hi:[x+u,y,z]});
  const {box,world,flat,sheet}=elevation(axis(0),axis(1),parts);
  const top=cold?cool:bronze;
  const tone=cold?ice:honey;
  box(0,y-2.39,0,8.37,4.756,6.96,black,vent,true);
  box(0,y-.94,0,9.29,2,7.83,iron,vent,true);
  box(0,y+.119,0,9.63,.229,8.09,top,steel,true);
  flat(0,y-.314,3.939,8.45,.093,times(tone,1.31),lit);
  for(let s of sides){
    box(0,y+.986,s*3.74,9.17,.093,.089,alloy,steel,true);
    box(s*4.551,y+.986,0,.093,.085,7.47,alloy,steel,true);
    for(let k=-2;k<=2;k++)box(k*2.27,y+.576,s*3.74,.096,.839,.097,alloy,steel,true);
    for(let k=-1;k<=1;k++)box(s*4.551,y+.576,k*1.87,.091,.83,.102,alloy,steel,true);
    for(let k of [0,1])box(s*(3.08+k*.318),y+.521,0,.174,.213,6.31,top,steel,true);
  }
  function ring(a,b,h,H,c,mode=steel){
    for(let k=0;k<20;k++){
      const p=(i,r,h)=>[Math.cos(i*Math.PI/10)*r,h,Math.sin(i*Math.PI/10)*r];
      sheet(p(k,a,h),p(k+1,a,h),p(k+1,b,H),p(k,b,H),c,mode);
    }
  }
  ring(2.904,2.904,y+.226,y+.661,iron,vent);
  ring(2.904,2.272,y+.661,y+.661,top);
  ring(2.272,2.227,y+.661,y+.77,times(tone,1.83),lit);
  ring(2.227,1.63,y+.77,y+.77,iron);
  if(lamp){
    // The actual head, yoke and lens now share the inclined beam axis.
    return world(0,y+2.198,0);
  }
  ring(1.63,1.48,y+.77,y+1.26,ice,skyroom);
  ring(1.48,.09,y+1.26,y+1.319,iron);
  for(let j=-3;j<=3;j++)box(0,y+1.361,j*.339,2.91-.197*Math.abs(j),.098,.079,cool,steel,true);
  box(3.65,y+2.211,-2.76,.223,4.12,.219,alloy,steel,true);
  box(3.65,y+4.345,-2.76,.234,.238,.235,[2.33,.21,.124],lit,true);
}

export function buildDowntownTowers(city,towers,uniforms,beam,plan){
  const structure=batch(),moving=batch(),longRange=batch();
  for(const profile of towers){
    const {hull,face}=profile;
    // The western mills and the five banks of the island also have streets
    // along their returns now. Keep the opening of the north connector and
    // the two inhabited floors continuous with the original surface mesh.
    const island=['exchange','promenade','atrium','meridian','spire','foundry','westfin'].includes(profile.name);
    for(let j=0;j<hull.length;j++){
      if(profile.name==='junction'){
        buildBay(hull[j],hull[(j+1)%hull.length],structure,profile,j,false,null,1.913);
        continue;
      }
      if(j>=face.length&&j<hull.length-1){
        // Seen at eye level through the public lift on the opposite bank.
        // Start above the bridge and the two rear door apertures.
        if(island){
          const lift=profile.name==='atrium';
          buildBay(hull[j],hull[j+1],structure,profile,j,false,plan.clip(profile.name,j),lift?scales.slab:2.04);
        }else if(profile.name==='sapphire'||profile.name==='gables'){
          buildBay(hull[j],hull[j+1],structure,profile,j,false,null,43.01);
        }
        continue;
      }
      const side=j>=face.length-1;
      const shaded=side&&!island&&profile.name!=='sapphire'&&profile.name!=='gables';
      buildBay(hull[j],hull[(j+1)%hull.length],structure,profile,j,shaded,plan.clip(profile.name,j),profile.name==='atrium'?scales.slab:2.04);
    }
  }
  const get=name=>towers.find(t=>t.name===name);
  const detail={value:0};
  const towerUniforms={...uniforms,uDetailOpacity:detail};
  const works=stock(city,towerUniforms);
  roofs(works,get);
  crowns(works,get);
  const people=city.userData.coronaPeople=[];
  gallery(works,get,people);
  roofPlant(structure,-154.82,-469.18,98.63,false,true);
  const east=roofPlant(structure,-126.11,-473.93,100.51,true,false);
  const west=roofPlant(structure,-199.464,-494.84,54.716,true,false);
  beam(east,[-145.21,169.56,-499.4],1.46,7,[1.83,1.29,.83],2.68);
  beam(west,[-191.95,193.34,-501.4],1.73,10,[2.76,1.9,1.25],4.1);
  const cars=[
    externalLift(get('meridian'),3,[3,19,32,51,66,72],6.91,4.1,5.7,0,structure,moving),
    externalLift(get('meridian'),7,[3,14,28,41,62,74],7.42,3.6,25,1,structure,longRange),
    externalLift(get('sapphire'),2,[2,8,14,21],3.89,3.4,10.9,2,structure,longRange)
  ];
  uniforms.uLifts.value=cars.map(c=>c.position);
  const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:towerUniforms,side:T.DoubleSide});
  mat.forceSinglePass=true;
  const parts=[
    structure.finish(city,mat,'Meridian · curtain wall ribs and sky lobbies'),
    moving.finish(city,mat,'Meridian · panoramic elevators',true),
    haze(city,uniforms,cars)
  ];
  const distant=longRange.finish(city,mat,'Meridian · distant cabins',true);
  const visit=installObservatory(city,plan,cars,uniforms.uTime);
  return (t,camera)=>{
    const p=camera?.position;
    const range=p?Math.hypot(p.x+181,p.z+491):550;
    const gain=tSmooth((391-range)/151);
    uniforms.uResolved.value=gain;
    // During the approach, fade fine geometry over the distant skyline.
    // Every sill, instrument and cap stays fixed in world coordinates.
    detail.value=tSmooth((gain-.036)/.634);
    mat.transparent=detail.value<1;
    works.updates(t,camera);
    for(const part of parts)part.visible=detail.value>0;
    if(gain>0)for(const car of cars)car.position.y=car.travel(t);
    const active=range<241;
    distant.visible=detail.value>0&&!active;
    visit(t,camera,active);
    return active;
  };
}

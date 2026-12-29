import * as T from 'three';
import outlines from './letters.json';
import {ink} from './lettering.js';

// No. 09, the South Quay pillar box Rue lent to Lux's paper theatre.
// The proportions of the crown, brass bead, aperture and two lines of
// lettering follow the dispatch shot. All dimensions below are metres.
const {PI,sin,cos}=Math;
const tau=PI*2, R=.238;
const vermilion=0xe34234,red=0xc3312b,garnet=0x751e22,navy=0x202230,black=0x0e1119;
const gilt=0xe4ac63,bronze=0xa8663b,copper=0xc17b48,ivory=0xffecc6,milk=0xfff2d8;
const paint=0,brass=1,iron=2,paper=3,bulb=4,ceramic=5,cast=6,printed=7,inside=8;

// A single small sheet holds the replaceable paper inserts. The relief
// lettering on the pillar is modelled independently from the same type.
function slips(){
 const c=document.createElement('canvas');c.width=512;c.height=512;
 const g=c.getContext('2d');
 const rect=(color,...p)=>{g.fillStyle=color;g.fillRect(...p)};
 const line=(s,x,y,h,color,w,gap=1,f='mono')=>ink(g,f,s,x,y,h,color,w,gap);
 const dark='#172032',straw='#ffd99c',cream='#fff1c9',brick='#bb3928';
 rect('#ead1aa',0,0,512,512);
 // The date stamp in the film reads QUAY 04 53.
 rect(dark,0,0,512,240);rect(straw,7,8,498,224);rect(dark,10,11,492,218);
 line('SOUTH QUAY',256,43,32,straw,323,8);
 rect(straw,29,42,45,3);rect(straw,438,42,45,3);
 line('LAST',105,98,24,cream,108,8);
 line('MAIL',105,138,24,cream,108,8);
 rect(cream,186,78,274,82);line('04:53',323,119,57,dark,236,4);
 rect(straw,40,178,432,2);
 line('NIGHT SERVICE  /  PIER 07',256,201,16,straw,410,1);
 // A worn, hand-numbered hang tag tied to the collection key.
 rect('#f2d49e',0,248,196,264);
 for(let i=0;i<6;i++)rect(i%2?brick:'#234963',7+i*31,486,25,8);
 rect('#a96943',14,324,165,2);rect('#a96943',14,405,165,2);
 line('PAPER MOON',96,304,18,dark,155,4,'narrow');
 line('NEG.  35',96,364,26,brick,158);
 ink(g,'brush','Rue',96,446,39,dark,116,2,{slant:.13});
 // Rue's last two frames, a harbour double exposure between the sprockets.
 rect('#462124',208,256,284,152);
 for(let j of [262,393])for(let i=0;i<16;i++)rect('#e2aa64',214+i*17,j,10,8);
 for(let i=0;i<2;i++){
   const x=217+137*i;
   rect(i?'#c87d4a':'#b76937',x,278,128,107);
   g.fillStyle='#ffd795';g.beginPath();g.arc(x+35+i*57,317,20,0,tau);g.fill();
   rect('#372628',x,358,128,27);
   for(let j=0;j<14;j++){
     const h=12+(j*17+i*11)%29;
     rect('#50332c',x+9*j,364-h,10,h);
   }
   rect(dark,x+62,306,13,59);rect(dark,x+67,292,3,17);
   for(let j=0;j<4;j++)rect('#dda873',x+46+j*3,367+j*4,17-j*3,2);
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 return tex;
}

// Translate the handful of quadratic glyph outlines used in the film to
// solid, lightly rolled enamel. The inner counter and centre dot of 0 matter.
function lettering(letter,height,width,flat){
 const [advance,path]=outlines.mono[letter],outline=new T.ShapePath();
 for(const a of path.matchAll(/([MLQ])([^MLQZ]+)/g)){
   const p=a[2].match(/-?[0-9.]+/g).map((v,i)=>i%2?(-35-Number(v))*height/70:(Number(v)-advance/2)*width/advance);
   if(a[1]==='M')outline.moveTo(...p);
   else if(a[1]==='L')outline.lineTo(...p);
   else outline.quadraticCurveTo(...p);
 }
 const paths=outline.toShapes(false);
 if(flat)return new T.ShapeGeometry(paths,2);
 return new T.ExtrudeGeometry(paths,{
   depth:.004,steps:1,curveSegments:3,bevelThickness:.00085,bevelSize:.00071,bevelSegments:1
 });
}

function shell(){
 // Both LODs share an indexed mesh, material and one draw call. The small
 // parts below are batched once and never traversed during play.
 const pos=[],normal=[],finish=[],uv=[],idx=[],colours=new Map();
 const p=new T.Vector3(),n=new T.Vector3(),matrix=new T.Matrix4(),basis=new T.Matrix3();
 const euler=new T.Euler(),quaternion=new T.Quaternion(),origin=new T.Vector3(),scale=new T.Vector3(1,1,1);
 function part(g,col,surface,at=null,arc=null,area=null){
   if(!colours.has(col))colours.set(col,new T.Color(col));
   const tint=colours.get(col),base=pos.length/3,a=g.attributes;
   if(at){
     const [x,y,z,rx=0,ry=0,rz=0]=at;
     matrix.compose(origin.set(x,y,z),quaternion.setFromEuler(euler.set(rx,ry,rz)),scale);
     basis.getNormalMatrix(matrix);
   }
   for(let i=0;i<a.position.count;i++){
     p.fromBufferAttribute(a.position,i);n.fromBufferAttribute(a.normal,i);
     if(at){p.applyMatrix4(matrix);n.applyMatrix3(basis)}
     if(arc!=null){
        const angle=arc+p.x/R,h=sin(angle),k=cos(angle),r=p.z;
        p.set(h*r,p.y,k*r);n.set(n.x*k+n.z*h,n.y,n.z*k-n.x*h);
     }
     pos.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);
     finish.push(tint.r,tint.g,tint.b,surface);
     if(area){
       uv.push((area[0]+a.uv.getX(i)*area[2])/512,1-(area[1]+(1-a.uv.getY(i))*area[3])/512);
     }else uv.push(0,0);
   }
   if(g.index){for(let i=0;i<g.index.count;i++)idx.push(base+g.index.array[i])}
   else for(let i=0;i<a.position.count;i++)idx.push(base+i);
 }
 function revolve(profile,col,mat=paint,steps=48,from=0,span=tau){
   part(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),steps,from,span),col,mat);
 }
 function band(bottom,top,r1,r2,col,mat=paint,steps=48){
   revolve([[r1,bottom],[r2,top]],col,mat,steps)
 }
 function bead(y,r,depth,height,col,mat=brass,m=48){
   revolve([[r-depth,y-height],[r,y-height*.78],
     [r,y+height*.78],[r-depth,y+height]],col,mat,m);
 }
 function panel(az,u,y,d,w,h,thick,col,mat=paint,rot=0,n=Math.max(1,Math.ceil(w/.024))){
   part(new T.BoxGeometry(w,h,thick,n),col,mat,[u,y,d,0,0,rot],az);
 }
 function button(az,u,y,d,r,h,col,mat=brass,k=12){
   part(new T.CylinderGeometry(r*.94,r,h,k),col,mat,[u,y,d,PI/2],az)
 }
 function screw(az,u,y,d,r=.006,angle=.58){
   button(az,u,y,d,r,.004,copper,brass,8);
   button(az,u,y,d+.0022,r*.78,.0025,gilt,brass,8);
   panel(az,u,y,d+.0037,r*1.16,.00125,.00042,navy,iron,angle);
 }
 function trim(az,y,d,w,h,t,col,mat=brass,thick=.003){
   for(const side of [-1,1]){
     panel(az,side*(w-t)*.5,y,d,t,h,thick,col,mat);
     panel(az,0,y+side*(h-t)*.5,d,w-t*2,t,thick,col,mat);
   }
 }
 function sheet(az,u,y,d,w,h,area,angle=0,tilt=0){
   part(new T.PlaneGeometry(w,h,Math.max(1,Math.ceil(w/.014))),milk,printed,[u,y,d,tilt,0,angle],az,area);
 }
 function wire(points,r,color,mat=brass,steps=11){
   const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
   part(new T.TubeGeometry(path,steps,r,6,false),color,mat);
 }
 function box(x,y,z,w,h,l,color,mat=paint,rz=0){
   part(new T.BoxGeometry(w,h,l),color,mat,[x,y,z,0,0,rz]);
 }
 function cut(points,c,m=paper){
   const shape=new T.BufferGeometry();
   shape.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
   shape.setIndex(points.length===4?[0,1,2,2,3,0]:[0,1,2]);
   shape.computeVertexNormals();part(shape,c,m)
 }

 // Back of the foot is relieved over the low stone rail kerb. The front
 // edge of the rain hood stays behind the promenade's z=.68 walk limit.
 function pedestal(){
   const foot=new T.Shape();
   foot.moveTo(-.249,-.173);foot.lineTo(.249,-.173);foot.lineTo(.249,.123);
   foot.lineTo(.157,.229);foot.lineTo(-.157,.229);foot.lineTo(-.249,.123);foot.closePath();
   const castFoot=new T.ExtrudeGeometry(foot,{depth:.148,bevelSize:.004,bevelThickness:.004,bevelSegments:1});
   castFoot.rotateX(PI/2).translate(0,.154,0);part(castFoot,navy,iron);
   for(const s of [-1,1]){
     box(.241*s,.075,-.001,.014,.096,.235,0x303444,iron);
     for(const i of [-1,1])button(s*PI/2,.091*i,.085,.265,.009,.009,bronze,brass,6);
   }
   for(let i=-4;i<=4;i++)box(i*.032,.087,.23,.017,.098,.009,0x373946,iron);
   revolve([[.0001,.156],[.253,.156],[.261,.166],[.261,.18],[.245,.193],[.237,.213],[.237,.292],[.229,.313]],0x30313c,iron);
   bead(.187,.258,.017,.004,bronze);
   for(let i=0;i<28;i++)panel(i*tau/28,0,.248,.237,.011,.079,.008,0x53515b,iron);
   bead(.302,.247,.023,.011,navy,iron);
   bead(.317,.245,.014,.0052,copper);
   bead(.333,.243,.009,.009,red,paint);
 }
 function crown(low){
   const sides=low?20:48;
   if(!low){
     bead(1.236,.244,.011,.005,garnet,iron);
     bead(1.244,.252,.014,.005,red,paint);
     bead(1.26,.264,.03,.0089,gilt);
     bead(1.274,.255,.014,.004,copper);
     bead(1.342,.258,.015,.005,0xe65743,paint);
   }else band(1.246,1.273,.264,.264,gilt,brass,sides);
   revolve([[.251,1.268],[.256,1.279],[.256,1.338],[.252,1.349],[.21,1.349]],red,paint,sides);
   const arcs=low?5:11,top=[];
   for(let i=0;i<=arcs;i++){
     const a=PI*.5*i/arcs;
     top.push([.218*cos(a),1.344+.146*sin(a)]);
   }
   revolve(top,vermilion,cast,sides);
   if(!low){
     bead(1.352,.225,.013,.005,0xa9342b,paint);
     bead(1.358,.221,.01,.003,copper);
     revolve([[.046,1.484],[.046,1.491],[.029,1.496],[.023,1.508],[.019,1.509]],navy,iron,24);
     bead(1.496,.032,.009,.0026,gilt,brass,16);
     bead(1.515,.018,.008,.004,copper,brass,16);
     revolve([[.011,1.571],[.026,1.578],[.024,1.588],[.019,1.592]],bronze,brass,24);
   }
   band(1.487,1.598,.013,.01,navy,iron,12);
   part(new T.SphereGeometry(.027,low?10:18,low?6:10),0xffc05c,bulb,[0,1.605,0]);
 }
 function hopper(){
   // Hollow aperture, with a returned brass edge, sill and recessed basket.
   const a=tau*5/48,lo=1.085,hi=1.17;
   band(.299,lo,R,R,vermilion,cast);
   revolve([[R,lo],[R,hi]],vermilion,cast,38,a,tau-2*a);
   band(hi,1.264,R,R,vermilion,cast);
   revolve([[.17,lo],[R,lo+.001]],bronze,brass,14,-a,a*2);
   revolve([[R,hi],[.17,hi]],garnet,inside,14,-a,a*2);
   revolve([[.17,lo-.004],[.17,hi+.004]],black,inside,18,-a-.03,a*2+.06);
   for(const s of [-1,1]){
      panel(s*a,0,1.1275,.205,.008,.087,.07,navy,inside);
      panel(s*a,0,1.1275,.24,.01,.091,.008,0x712422,paint);
   }
   panel(0,0,1.081,.241,.348,.012,.014,garnet,paint);
   panel(0,0,1.086,.244,.33,.003,.009,bronze,brass);
   panel(0,0,1.178,.25,.352,.024,.048,copper,brass);
   panel(0,0,1.174,.274,.348,.015,.004,0xf1b26b,brass);
   panel(0,0,1.188,.274,.352,.004,.004,gilt,brass);
   for(const s of [-1,1])screw(0,s*.161,1.176,.276,.0043,s*.31);
   panel(0,0,1.159,.195,.314,.024,.006,0x28252d,inside,.016);
   // A few folded envelopes caught in the light above Rue's film spools.
   for(let i=0;i<4;i++){
     const y=1.093+i*.004;
     panel(0,-.014,y,.201-i*.004,.23-i*.005,.0031,.021,0xb89061,paper,.042);
   }
   for(let i=0;i<10;i++)panel(0,-.11+i*.021,1.104+.0009*i,.195,.008,.004,.006,i%2?0x395263:0x992f28,paper,.23);
   sheet(0,.105,1.106,.201,.067,.035,[210,257,280,149],-.127,-.21);
 }

 function type(low){
   for(const [str,l,hd,wd,step,c,m] of [['POST',.943,.058,.053,.058,milk,ceramic],['09',.859,.053,.052,.056,0xffc269,brass]]){
     for(let i=0;i<str.length;i++){
       const width=(i-(str.length-1)/2)*step;
       part(lettering(str[i],hd,wd,low),c,m,[width,l,low?.248:.2445],0);
     }
   }
 }
 function badge(){
   const y=.905,w=.304,h=.221;
   panel(0,0,y,.239,w+.02,h+.021,.004,garnet);
   panel(0,0,y,.242,w+.012,h+.014,.005,0xd44433);
   trim(0,y,.246,w,h,.006,gilt,brass,.005);
   trim(0,y,.245,w-.019,h-.019,.0022,0xfcc679,brass,.002);
   for(const s of [-1,1])for(const t of [-1,1]){
     const u=s*(w*.5-.002),v=y+t*(h*.5-.002);
     button(0,u,v,.246,.012,.006,gilt);
     button(0,u,v,.25,.0052,.004,navy,iron);
     panel(0,u,v,.252,.006,.0015,.001,0x8f6547,brass,.33*t*s);
   }
   type(false);
   panel(0,0,.69,.241,.226,.128,.009,garnet);
   panel(0,0,.69,.246,.215,.11,.005,bronze,brass);
   sheet(0,0,.69,.249,.211,.101,[1,2,510,236]);
   trim(0,.69,.251,.219,.11,.005,gilt,brass,.005);
   for(const s of [-1,1]){
     panel(0,s*.103,.696,.253,.009,.031,.002,copper,brass);
     screw(0,s*.103,.696,.255,.0044,.3*s);
   }
 }
 function wings(){
   // A die-cast winged star at the foot of the pillar.
   const y=.473;
   button(0,0,y,.237,.052,.009,garnet,paint,20);
   button(0,0,y,.241,.046,.009,bronze,brass,20);
   button(0,0,y,.244,.04,.006,0x7e2926,paint,20);
   for(let j=0;j<4;j++){
     const a=j*PI/2,c=cos(a),s=sin(a);
     cut([[0,y,.25],[.01*(c-s),y+.01*(s+c),.246],[.034*c,y+.034*s,.247]],gilt,brass);
     cut([[0,y,.25],[.034*c,y+.034*s,.247],[.01*(c+s),y+.01*(s-c),.246]],ivory,brass);
   }
   for(let s of [-1,1])for(let i=0;i<3;i++){
     const w=.057-i*.011;
     panel(0,s*(.055+w*.5),y+.012-i*.012,.24,w,.006,.006,bronze,brass,s*.17);
     panel(0,s*(.055+w*.5),y+.014-i*.012,.243,w,.0014,.002,gilt,brass,s*.17);
   }
 }
 function hatch(){
   const az=PI*.494;
   // Inset return, lacquered door and bolted strap hinges.
   panel(az,0,.715,.238,.327,.606,.004,0x4c2024);
   panel(az,0,.715,.241,.315,.594,.004,navy,inside);
   panel(az,0,.715,.244,.305,.584,.008,0xc3332c,cast);
   trim(az,.715,.25,.298,.575,.013,0xe74d39,paint,.006);
   trim(az,.715,.249,.27,.546,.004,0x852429,paint,.005);
   for(const y of [.513,.917]){
     panel(az,.15,y,.25,.09,.048,.008,garnet);
     panel(az,.151,y,.254,.082,.04,.006,red);
     for(let i=-1;i<=1;i++){
        const a=az+.153/R;
        part(new T.CylinderGeometry(.011,.011,.024,12),i?bronze:gilt,brass,
          [sin(a)*.26,y+.025*i,cos(a)*.26]);
     }
     for(const u of [.123,.18])screw(az,u,y,.257);
   }
   for(let j=-1;j<=1;j++){
     panel(az,0,.89+j*.028,.2485,.156,.011,.002,0x581b23);
     panel(az,0,.897+j*.028,.25,.164,.009,.01,red);
   }
   // Ebonite lock escutcheon, old key and a paper claim tag on its ring.
   button(az,-.093,.727,.252,.039,.009,garnet,iron,24);
   button(az,-.093,.727,.259,.033,.012,bronze,brass,24);
   button(az,-.093,.727,.264,.027,.009,gilt,brass,20);
   button(az,-.093,.727,.269,.012,.004,navy,iron);
   panel(az,-.093,.716,.272,.007,.018,.002,navy,iron);
   const alpha=az-.093/R,ox=sin(alpha),oz=cos(alpha);
   panel(alpha,0,.725,.283,.006,.011,.033,bronze,brass);
   part(new T.TorusGeometry(.016,.0028,5,15),copper,brass,[ox*.301,.724,oz*.301,0,alpha-.22]);
   const y=.577;
   wire([[ox*.301,.711,oz*.301],[.287,.698,.111],[.291,.652,.085],[.266,.631,.079],
     [.255,.631,.076],[.266,.653,.092],[.269,.684,.113],[ox*.301,.711,oz*.301]],.0014,0xc7aa86,paper,18);
   // Its outer corner lifts slightly from the door.
   panel(az,-.072,y,.266,.096,.137,.003,0x8a5739,paper,-.117);
   sheet(az,-.072,y,.268,.095,.135,[2,249,190,259],-.117);
   button(az,-.065,y+.054,.269,.008,.003,bronze);
   button(az,-.065,y+.054,.27,.005,.003,navy,iron);
   for(const s of [-1,1])for(const t of [-1,1])screw(az,s*.14,.715+t*.275,.253,.004,s*t*.74);
 }
 function opposite(){
   // The cast seam and the second strap run right around to the riverside.
   const a=-PI/2;
   for(let s of [-1,1]){
     panel(a,s*.156,.788,.239,.017,.867,.008,0xaf2b2a);
     panel(a,s*.156,.788,.244,.005,.856,.003,0xe24b3c);
     for(const y of [.404,1.165])screw(a,s*.156,y,.247,.006,s*1.5);
   }
   const u=.045,y=.84;
   // Fading paper seals from the night run, edges lifted by the rain.
   panel(a,u,y,.24,.134,.078,.004,0xdbc8a9,paper,-.102);
   for(let i=0;i<6;i++)for(let s of [-1,1]){
     const x=i*.021-.052;
     panel(a,u+x,y+s*.032-x*.101,.242,.011,.007,.001,i%2?0x9c4e37:0x365666,paper,-.27);
   }
   for(const s of [-1,1])panel(a,u+s*.031,y+.006-.003*s,.242,.065,.0014,.001,0xa56b43,paper,.453*s-.102);
   button(a,u,y,.243,.016,.004,0x97342e,paint,18);
   const seal=new T.Shape();
   for(let i=0;i<=8;i++){
     const t=PI/4*i,r=i%2?.0036:.012;
     seal[i?'lineTo':'moveTo'](sin(t)*r,cos(t)*r);
   }
   part(new T.ShapeGeometry(seal),0xf8b05a,paper,[u,y,.2454,0,0,-.102],a);
   for(let i=-1;i<=1;i++){
     panel(a,-.019,.543+i*.009,.239,.097,.004,.006,bronze,brass);
     panel(a,.047,.543+i*.009,.24,.015,.004,.005,gilt,brass);
   }
 }
 function plane(){
   // A tiny folded prop under the finial cap. The axial folds, keel and
   // twin scarlet wing stripes use the same cuts as the animated letter.
   const pt=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
   const tip=[.021,1.495,.019],keel=[.156,1.432,.021];
   for(const s of [-1,1]){
     const root=[.152,1.467,.021+s*.006],wing=[.19,1.464,.021+s*.071];
     cut([tip,root,keel],s>0?0xdeb783:0xb4875c);
     cut([tip,root,wing],s>0?0xffefd1:0xf4d291);
     const layer=(p,dy=.0006)=>[p[0],p[1]+dy,p[2]];
     for(const [a,b,c] of [[.048,.094,0xcf3228],[.129,.15,0xaa6a44]]){
       cut([pt(root,tip,a),pt(wing,tip,a),pt(wing,tip,b),pt(root,tip,b)].map(p=>layer(p)),c);
     }
     cut([pt(wing,root,.054),wing,tip].map(p=>layer(p,.001)),0xc32e26);
   }
 }
 pedestal();crown(false);hopper();badge();wings();hatch();opposite();plane();
 const detail=idx.length;
 // Distant silhouette including the slot, bead, lettering field and signal.
 band(.002,.332,.241,.24,navy,iron,20);
 band(.312,1.258,R,R,vermilion,cast,20);
 band(.308,.324,.244,.244,bronze,brass,20);
 crown(true);
 panel(0,0,1.13,.242,.326,.086,.006,navy,inside,0,7);
 panel(0,0,1.178,.25,.327,.025,.047,copper,brass,0,7);
 trim(0,.905,.245,.296,.219,.007,gilt);
 type(true);plane();
 panel(PI*.494,0,.715,.239,.319,.607,.007,garnet,paint,0,9);
 panel(PI*.494,0,.715,.244,.305,.586,.007,red,paint,0,9);
 sheet(PI*.494,-.072,.577,.265,.09,.13,[2,249,190,259],-.117);
 button(0,0,.473,.24,.046,.008,bronze,brass,10);
 panel(0,0,.69,.246,.22,.11,.006,bronze,brass);
 sheet(0,0,.69,.25,.212,.1,[1,2,510,236]);
 const g=new T.BufferGeometry();
 function data(name,d,n){g.setAttribute(name,new T.Float32BufferAttribute(d,n))}
 data('position',pos,3);data('normal',normal,3);data('finish',finish,4);data('uv',uv,2);
 g.setIndex(idx);g.setDrawRange(0,detail);g.computeBoundingSphere();
 return {g,detail,far:idx.length-detail}
}

function enamel(){
 return new T.ShaderMaterial({
   uniforms:{labels:{value:slips()},arrival:{value:0}},
   side:T.DoubleSide,
   vertexShader:`
     attribute vec4 finish;
     varying vec4 vTint;
     varying vec3 vPos,vN,vEye;
     varying vec2 vUv;
     void main(){
       vec4 world=modelMatrix*vec4(position,1.);
       vTint=finish;vPos=position;vN=normal;
       vEye=cameraPosition-world.xyz;vUv=uv;
       gl_Position=projectionMatrix*viewMatrix*world;
     }`,
   fragmentShader:`
     varying vec4 vTint;
     varying vec3 vPos,vN,vEye;
     varying vec2 vUv;
     uniform sampler2D labels;
     uniform float arrival;
     float hash21(vec2 p){
       vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
       q+=dot(q,q.yzx+33.33);
       return fract((q.x+q.y)*q.z);
     }
     float mottled(vec2 p){
       vec2 a=floor(p),b=fract(p);
       b=b*b*(3.-2.*b);
       return mix(mix(hash21(a),hash21(a+vec2(1.,0.)),b.x),
         mix(hash21(a+vec2(0.,1.)),hash21(a+vec2(1.,1.)),b.x),b.y);
     }
     float dint(float v,float r){return 1.-smoothstep(.0,r,abs(v));}
     void main(){
       vec3 p=vPos,V=normalize(vEye),n=normalize(vN);
       if(dot(V,n)<0.)n=-n;
       float m=vTint.w;
       vec3 c=vTint.rgb;
       bool enamelled=m==0.||m==6.;
       float metal=m==1.?1.:m==2.?.47:0.;
       float satin=m==3.||m==7.?1.:0.;
       float r=length(p.xz),dist=length(vEye);
       float nearMask=1.-smoothstep(3.,9.,dist);
       vec2 q=p.xy+vec2(.696,.312)*p.z;
       float casting=mottled(q*27.);
       float grain=(mottled(q*221.)-.5)*nearMask;
       float hammered=mottled(q*87.);
       float worn=0.;
       if(enamelled||metal>.1){
         float foot=1.-smoothstep(.31,.59,p.y);
         float edge=max(max(dint(p.y-1.078,.024),dint(p.y-1.28,.015)),dint(p.y-.324,.052));
         float score=mottled(vec2(q.x*79.,p.y*516.+q.x*104.));
         float chips=smoothstep(.684,.803,hammered*.41+grain*.32+casting*.21+score*.24);
         float scuff=pow(score,11.)*smoothstep(.54,.86,casting)*2.4;
         worn=min(1.,(chips+scuff)*(.58+foot*2.08+edge*2.)*nearMask);
         if(enamelled){
            c=mix(c,mix(vec3(.118,.043,.021),vec3(.43,.267,.168),score),worn);
            c*=1.-foot*(.16+.26*casting);
            float runoff=mottled(vec2(q.x*242.,p.y*9.));
            c*=.969+.09*(runoff-.5)+.088*(hammered-.5);
         }else{
            float oxide=smoothstep(.46,.86,.57*casting+.34*hammered+.14*grain);
            c=mix(c,c*vec3(.21,.45,.58)+vec3(.0,.03,.04),oxide*.74);
         }
         n=normalize(n+vec3(grain,.34*hammered-.17,.5-casting)*(.028+metal*.041));
       }
       if(m==7.)c=texture2D(labels,vUv).rgb;
       c*=1.+grain*.15+(casting-.5)*.08;
       vec3 L=normalize(vec3(1.115,4.93,1.721)-p);
       vec3 fill=normalize(vec3(-.69,.48,.75));
       vec3 R=reflect(-V,n);
       float light=max(0.,dot(n,L)),bounce=max(0.,dot(n,fill));
       float edge=pow(1.-clamp(dot(n,V),0.,1.),3.);
       float cavity=m==8.?.087:1.;
       if(m==6.){
          cavity*=1.-.47*dint(p.y-1.23,.081);
          cavity*=1.-.21*dint(p.y-.335,.04);
          if(p.y>1.34){
            // Soft shadow of the folded paper on the convex shoulder.
            float k=clamp((p.x-.012)*6.14,0.,1.);
            cavity*=1.-.56*dint(p.z-.024+k*.025,.017+k*.086)*
              smoothstep(.0,.034,p.x)*(1.-smoothstep(.102,.173,p.x));
            cavity*=.68+.32*smoothstep(.039,.067,r);
          }else if(p.z>.13){
            float under=dint(p.x,.177)*dint(p.y-1.166,.17);
            cavity*=1.-.34*under;
          }else if(p.x>.21){
            cavity*=1.-.46*dint(p.z-.067,.102)*dint(p.y-.55,.142);
          }
       }
       if(abs(p.x)<.166&&p.z>.125&&p.z<.232&&p.y>1.078&&p.y<1.171)
          cavity*=.17+.71*smoothstep(.17,.235,r);
       float floorMask=.58+.42*smoothstep(.02,.45,p.y);
       vec3 amb=mix(vec3(.098,.085,.126),vec3(.344,.394,.57),n.y*.5+.5);
       vec3 irradiance=amb+vec3(.843,.603,.338)*light+
          vec3(.143,.162,.24)*bounce+vec3(.112,.081,.152)*smoothstep(.01,.82,-n.z);
       if(enamelled)irradiance*=mix(.713,.889,smoothstep(-.48,.61,n.x));
       vec3 base=c*irradiance*(1.-.15*metal);
       vec3 tint=mix(vec3(1.),c*1.38,metal);
       // Broad reflection of the next quay lamp, cool edge of the river
       // and the tall windows of the promenade behind the viewer.
       float shine=pow(max(0.,dot(R,L)),mix(72.,132.,metal));
       float soft=pow(max(0.,dot(R,L)),9.);
       vec3 rays=vec3(1.,.72,.43)*(shine*(.78+metal)+soft*.085);
       float cold=pow(max(0.,dot(R,normalize(vec3(-.83,.68,-.18)))),22.);
       rays+=vec3(.178,.29,.526)*cold;
       float stripe=dint(R.x+.794,.118)*dint(R.y-.015,.762);
       float quay=(.48+.52*mottled(vec2(R.x*13.,R.z*8.)))*dint(R.y-.047,.44);
       rays+=vec3(.098,.119,.23)*stripe+vec3(.119,.069,.037)*quay;
       float nearby=dint(R.x-.56,.072)*dint(R.y+.251,.63)*max(R.z,0.);
       rays+=vec3(.247,.134,.084)*nearby;
       rays+=mix(vec3(.061,.037,.072),vec3(.26,.32,.56),.5+.5*R.y)*(.071+edge);
       base+=rays*tint*(.53+.9*metal+edge*.36)*(1.-.96*satin)*(1.-worn*.67);
       if(m==5.||m==1.)base+=c*.108;
       if(m==7.)base+=c*.09;
       base*=floorMask*cavity;
       if(m==4.){
          float core=pow(max(dot(n,V),0.),1.55);
          base=base*.58+vec3(.32,.118,.024)*(.62+core*.7)+
             arrival*mix(vec3(2.1,.84,.14),vec3(5.,2.95,.95),core);
       }else if(p.y>1.34){
          base+=arrival*vec3(.14,.051,.012)*max(n.y,0.)*dint(r,.174);
       }
       gl_FragColor=vec4(base,1.);
     }`
 });
}

function shadow(){
 const mat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:`varying vec2 at;
     void main(){
       at=vec2(position.x,-position.y);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
   fragmentShader:`varying vec2 at;
     void main(){
       float x=abs(at.x),z=at.y;
       float footprint=max(x-.25,max(z-.229,(x+z-.385)*.707));
       float contact=1.-smoothstep(-.01,.126,footprint);
       vec2 v=(at+vec2(.077,.036))*vec2(1.94,2.33);
       float broad=exp(-1.3*dot(v,v));
       gl_FragColor=vec4(.003,.002,.009,min(.96,contact*.64+broad*.7)*smoothstep(-.179,-.171,z));
     }`
 });
 const s=new T.Mesh(new T.PlaneGeometry(1.84,1.46),mat);
 s.name='Quay · Post footing';s.renderOrder=2;s.rotation.x=-PI/2;s.position.y=.006;
 return s;
}

export function postbox(scene){
 const root=new T.Group();
 root.position.set(-10.115,0,.399);root.name='South Quay · Post 09';
 const {g,detail,far}=shell(),mat=enamel(),body=new T.Mesh(g,mat),shade=shadow();
 body.name='Post 09 · cast iron and enamel';
 root.add(body,shade);scene.add(root);
 const spot={x:root.position.x,y:1.11,z:root.position.z};
 let detailCamera;
 // Street puddles and the river use a second camera, even at arm's length.
 // Their reduced, filtered views only need the light and broad silhouette.
 body.onBeforeRender=(_renderer,_scene,view)=>{
   if(view===detailCamera)g.setDrawRange(0,detail);
   else g.setDrawRange(detail,far);
 };
 function tick(t,camera,playing){
   const d=camera.position.distanceTo(root.position)*(camera.userData?.lodScale||1);
   root.visible=d<96;
   if(!root.visible)return;
   detailCamera=d<8.5?camera:null;
   shade.visible=d<12;
   mat.uniforms.arrival.value=playing&&!scene.userData.film&&scene.userData.airLetter?.arrived
     ?1+.04*sin(t*1.7):0;
 }
 tick.spot=spot;
 return tick;
}

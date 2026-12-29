// Basalt and shingle over eroded sandstone. All outcrops have depth and an
// irregular plan. Wet roots also feed the water's local bathymetry texture.
import {Draw,linear,rng,frame,ring,bronze,wood,slate,glow} from './mesh.js';
import {cape as C,lookout,plankLevel as level,pierWalk as path} from './coast.js';
import {bench} from './commons.js';
const {PI,sin,cos,abs,hypot,max,min,floor,sqrt,pow}=Math,turn=2*PI;
const bed=[0x625348,0x594b43,0x61544a,0x756358,0x554b48,0x746357,0x645c57];
const palette=[0x363334,0x312e30,0x383133,0x4a4141,0x403a37,0x3c3537,0x433938];
const hard=52,corroded=53;
// Longest-edge bisection of exposed shore faces. Both neighbours see
// the same midpoint, including the displacement, independent of winding.
// The cutoff is in metres and fixed for an entire connected formation.
const sqDist=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
function weathered(g,warm,limit){
 const size=limit*limit;
 function split(a,b,c,colour){
    const x=sqDist(a,b),y=sqDist(b,c),z=sqDist(c,a),l=max(x,y,z);
    if(l<=size){
       g.polygon([a,b,c],colour,hard,warm);
       return
    }
    if(l===y)[a,b,c]=[b,c,a];
    else if(l===z)[a,b,c]=[c,a,b];
    const u=(a[0]+b[0])*.5,v=(a[1]+b[1])*.5,t=(a[2]+b[2])*.5;
    const k=min(1.62,sqrt(l)*.077);
    const stripe=sin(.493*u+1.44*v+.125*t)+.49*cos(u*2.09+v*1.21-.574*t);
    const h=sin(3.678*u+1.776*t-1.842*v),j=cos(1.783*u-2.79*t+3.16*v);
    const X=u+k*(.641*stripe+.247*j);
    const Z=t+k*(.645*h+.074*stripe);
    const Y=v+k*(.432*j+.216*h+.117*stripe)*min(1,max(0,v*.41));
    const m=[X,Y,Z];
    split(a,m,c,colour);split(m,b,c,colour)
 }
 return split
}
function formations(p){
 const R=rng(270197),pick=list=>list[floor(R()*list.length)],toss=()=>R()-.5;
 const faces=new Draw('Headland · basalt joints'),detail=new Draw('Headland · scree and wet scree'),gravel=new Draw('Headland · shingle');
 const nearby=new Draw('Headland · split stone'),distant=new Draw('Headland · distant ledges');
 let lumps=0,stones=0;
 const shelf=p.cape.rocks;
 const height=(u,v)=>p.groundAt(C.x+u,C.z-v)??-14;
 function crag(g,u,v,w,d,h,y,a,colour,lean=-.147,shape=0){
    if(!Number.isFinite(y))return;
    const X=C.x+u,Z=C.z-v,A=cos(a),B=sin(a);
    const t=R()*turn,ang=R()*turn,bias=.232*toss(),warm=R();
    const large=max(w,d,h)>3.17;
    const main=u< -33&&u> -253&&v>14&&v<317;
    const fractured=large&&((main&&max(w,d,h)>9.)||(u>75&&u<304&&max(w,d,h)>24));
    const granularity=max(3.44,max(w,d,h)*.097,hypot(u,v)*.0263);
    const split=fractured?weathered(g===faces?nearby:g,warm,granularity):null;
    function panel(a,b,c,t){
       if(!split)g.polygon([a,b,c],t,hard,warm);
       else{
          if(g===faces)distant.polygon([a,b,c],t,hard,warm);
          split(a,b,c,t)
       }
    }
    if(y<.307&&w>.48&&y+h>-.26)shelf.push([X,Z,w,d,A,B,y,h]);
    const parts=large?9+floor(R()*4):6,joints=[],rad=[];
    const strata=large?
       (shape===1?[[0,1.1],[.13,1],[.53,.91],[.64,.786],[.912,.72],[.997,.46]]:
        [[0,.82],[.276,1.03],[.568,.94],[.833,.697],[.996,.31]]):
       [[0,.863],[.46,1],[.93,.49]];
    for(let i=0;i<parts;i++){
       let q=t+i*turn/parts+toss()*.181;
       const round=x=>Math.sign(x)*pow(abs(x),shape===1?.57:.81);
       const k=.93+.326*toss();
       joints.push([round(sin(q))*k,round(cos(q))*k,toss(),R()*.214])
    }
    let prev;
    const lint=shape===1?.184:.233;
    const breakage=min(1.,min(w,d)*1.961/h);
    for(let [k,scale]of strata){
       let loop=[];
       for(let i=0;i<parts;i++){
          const [b,f,q,s]=joints[i];
          const r=scale*(1+.126*toss()+.107*sin(k*8.38+i*2.51+t));
          const x=w*(r*b+lean*k+.102*sin(k*5.11+t)),z=d*(r*f+bias*k);
          const zz=k>.87?k+breakage*(.091*q+lint*b*.471):k+(.074+.064*k)*q+.052*toss();
          loop.push([X+x*A-z*B,y+h*zz,Z+z*A+x*B])
       }
       if(prev){
          for(let i=0;i<parts;i++){
             let j=(i+1)%parts;
             const shade=.69+.445*k+.504*toss(),c=linear(colour,shade);
             panel(prev[i],prev[j],loop[j],c);
             panel(prev[i],loop[j],loop[i],linear(c,1+toss()*.192))
          }
       }
       prev=loop
    }
    for(let i=0;i<parts;i++){
       panel(prev[i],prev[(i+1)%parts],[X+w*lean*A-d*bias*B,y+h*(.988+.069*breakage),Z+d*bias*A+w*lean*B],linear(colour,.947+.331*R()))
    }
    lumps++
 }
 // Each projecting point starts with a tilted mass and splits into
 // narrower columns. The soft rear face lets the grass meet the headland.
 for(let [u,v,w,d,h,y,a]of [
    [-139,71,31,52,52,-5,.208],[-151,136,25,47,51,-4,.218],
    [-157,175,14,33,34,-3,.32],[-171,202,21,26,31,-4,.371],
    [-196,248,19,35,38,-7,.131],[-231,291,24,31,39,-9,-.12],
    [-284,370,32,51,38,-6,-.267],[-379,465,44,57,34,-13,.059],
    [-116,55,15,34,45,-5,.131],[-106,84,17,36,41,-4,.031],
    [-93,37,24,35,29,-5,.397],[-53,26,11,22,21,-5,-.412],
    [-16,3,12,17,41,-5,.22],[11,4,16,17,45,-4,-.334],[38,2,14,18,28,-6,-.153]
 ]){
    if(v>50)u-=v>161?44.16:28.38;
    if(v>110&&v<374){w*=.796;h*=.74}
    crag(faces,u,v,w,d,h,y,a,pick(bed),-.217,1);
    let n=floor(d*.51)+4;
    for(let i=0;i<n;i++){
       const along=2*(i+.19+R()*.52)/n-1;
       const px=u+w*(.59+.469*R()-.278*along*along)+along*d*sin(a);
       const pz=v+d*along;
       const W=2.123+6.03*R();
       crag(faces,px,pz,W,W*(1.111+R()),h*(.483+.558*R()-.232*along*along),y-.31,a+.247*toss(),pick(bed),-.499+.271*toss(),1);
       crag(detail,px+W*.834,pz-2.47,.871+W*.516,3.29,h*(.138+R()*.376),y-.45,a+.66*toss(),pick(palette),-.257,1)
    }
 }
 // Sea stacks at three depths, each with smaller submerged spurs.
 for(let [u,v,w,d,h,a] of [
    [-55,123,8.38,7.81,9.61,.279],[-51,124,6.14,6.18,5.24,.841],[-46,122,3.71,3.8,2.91,-.764],
    [-154,249,13,13,13.8,.531],[-157,252,9,14,18.33,.911],[-141,240,7,12,3.2,.608],
    [-240,334,22,15,14,1.05],[-237,349,17,15,13,-.21],
    [-366,484,25,35,22,-.57],[107,4,11,13,5,.62],[149,-59,33,27,14,.31],
    [239,89,28,46,27,.25],[267,132,13,19,14,.915],[366,175,19,28,24,.716],
    [517,153,23,17,6,.791],[683,266,33,18,11,1.14]
 ]){
    const colour=pick(palette);
    crag(faces,u,v,w,d,h*1.386,-h*.367,a,colour,-.092);
    for(let i=0;i<28;i++){
       const angle=R()*turn,r=.43+.851*R(),W=w*(.177+.276*R()),D=d*(.177+.264*R());
       const x=u+cos(angle)*r*w,z=v+sin(angle)*r*d;
       const H=(1.47-r)*h*(.584+.429*R());
       crag(i%3===0?faces:detail,x,z,W,D,H*1.723,-H*.847,a+.676*toss(),pick(palette),-.11,1)
    }
 }
 // A low and partly submerged sill beyond each point.
 for(let [u,v,w,d,h] of [[-119,247,17,7,3.61],[-108,248,6,3,2.21],[-42,122,7,5,2.286],[-14,89,4.38,4,2.13]]){
    for(let j=0;j<23;j++){
       const W=(.116+.411*R())*w;
       crag(detail,u+1.934*w*toss(),v+1.406*d*toss(),W,.699*W,h*(R()+.624),-h*.57,toss(),pick(palette),-.116)
    }
 }
 // Angular talus spills down to the shingle. Sample actual triangle
 // heights at placement to prevent hovering on the steep shoreline.
 for(let i=0;i<7710;i++){
    let v=-4+R()*268,u=-v*.633+toss()*157-22;
    let y=height(u,v);
    if(y< -1.34||y>36||u> -6&&v<10)continue;
    const w=(.18+pow(R(),4)*2.316)*(y<3?.656:1.09);
    const cliff=y>3.44||(.5+.5*cos(u*.227+sin(v*.133)))>.711;
    if(y<-.25&&R()<.639)continue;
    if(!cliff&&R()<.93)continue;
    let cover=cliff?1.:.36;
    const px=w*cover,q=px*(.394+R()*1.132),H=w*(.19+R()*1.13);
    if(y< -H*.61)continue;
    if(abs(height(u+q*.5,v)-height(u-q*.5,v))>H*1.88)continue;
    const c=R()<.283?pick(palette):pick(bed);
    if(w>1.081&&R()<.727)crag(detail,u,v,w,q,H*1.433,y-H*.639,R()*turn,c);
    else{
       const a=R()*turn,X=C.x+u,Z=C.z-v,l=cos(a),n=sin(a);
       let path=[];
       for(let j=0;j<5;j++)path.push([X+l*px*cos(j*1.257)+n*q*sin(j*1.257),y-.166*H,Z+n*px*cos(j*1.257)-l*q*sin(j*1.257)]);
       const top=[X+toss()*w*.33,y+H*.714,Z+toss()*q*.507];
       for(let j=0;j<5;j++)gravel.polygon([path[j],path[(j+1)%5],top],c,hard,R());
       stones++
    }
 }
 // A line of dark, fissured columns breaks through the upper turf rather
 // than leaving a smooth green dome immediately behind the sea stacks.
 for(let [u,v,w,d,peak]of [[-196,171,21,20,52],[-208,211,23,33,44],
    [-223,247,23,31,37],[-246,294,31,31,28],[-307,375,29,31,31],[-383,389,38,41,35]]){
    crag(faces,u,v,w,d,peak-.41,-2.21,.42,pick(bed),-.061,1);
    for(let j=0;j<27;j++){
       const along=toss()*1.83;
       const x=u+(.267+R()*.513)*w-.143*along*d;
       const z=v+along*d;
       const W=w*(.093+.198*R());
       const H=peak*(.871+.141*R()-.107*along*along);
       crag(faces,x,z,W,W*(.73+.567*R()),H+1.,-2.,.3+.23*toss(),pick(bed),-.224+.357*toss(),1);
       const h=height(x,z);
       if(h>1.46)crag(detail,x+W,z,.61*W,.904*W,4+R()*6,h-4.3,.71,pick(bed),-.134,1)
    }
 }
 // Broken buttresses on the reverse of the point, where a low flat
 // coastal path meets basalt. Footstones sit in the triangulated bank.
 for(let [u,v,span,width]of [[-32,1,23,12],[-39,-23,26,11],[28,6,16,11],[46,-16,31,8],[66,-36,18,5],[39,-85,17,7],[-28,33,23,5]]){
    for(let j=0;j<74;j++){
       const x=u+toss()*width*1.97,z=v+toss()*span*1.76;
       if(abs(x)<14)continue;
       let y=height(x,z);if(y<-.143)continue;
       const w=(.43+R()**2*width*.431),k=(.47+R()*.917)*w;
       const h=min(8.1,max(1.467,k+abs(height(x-w*.61,z)-height(x+.61*w,z))*.39));
       const root=x>0&&hypot(x,z)<42?min(y-h*.81,45.978-h*1.806):y-h*.81;
       crag(j%3===0?faces:detail,x,z,w,k,h*1.61,root,.359+toss()*.919,pick(bed),-.186,1)
    }
 }
 // The ebb side of the strait breaks into ledges. Narrow beds split the
 // long exposed face. Several generations of talus catch the tide below.
 for(let [a,b,w,d,h]of [[107,4,11,13,5],[149,-59,33,27,14],[239,89,28,46,27],[267,132,13,19,14],[366,175,19,28,24],[517,153,23,17,6]]){
    for(let i=0;i<32;i++){
       const theta=-1.98+4.107*(i+R()*.83)/32;
       const r=.757+.291*R();
       const x=a-w*r*cos(theta),z=b-d*r*sin(theta);
       const W=w*(.062+.131*R()),D=d*(.058+.096*R());
       const H=h*(.29+.57*R()-.21*sin(theta*2.84));
       const peak=H*(1.-.27*sin(theta)**2);
       const seam=-.27+.45*toss();
       crag(faces,x,z,W,D,peak+3.5,-3.456,seam,pick(bed),.36,1);
       for(let j=0;j<4;j++){
          const t=1.116+.384*R();
          const footX=a-w*t*cos(theta)+.981*W*toss(),footZ=b-d*t*sin(theta)+D*toss();
          const length=W*(.281+.682*R()),y=height(footX,footZ);
          if(y>3.771)continue;
          const stone=length*(.407+R()*.421);
          crag(detail,footX,footZ,length,length*(.68+.833*R()),stone*1.32,-stone*.47,seam+.961*toss(),pick(palette),.066)
       }
    }
 }
 // The inner stack faces the terrace. Its leeward break is a low
 // staircase of beds, with a few brighter seams above the wet line.
 for(let j=0;j<24;j++){
    const t=(j+R()*.46)/24,x=204+16*t+2.36*sin(t*11.57);
    const z=84-37*t+3.68*sin(t*8.33);
    const w=2.57+2.14*R(),H=(23.4-14.73*t)*(1.12+.11*cos(t*17.)-.17*R());
    crag(faces,x,z,w,w*(.86+.55*R()),H+1.37,-2.24,.43+.159*toss(),pick(bed),.397,1);
    crag(detail,x-w*.91,z-2.54,w*.76,w*.69,2.24+H*(.28+.31*R()),-2.1,.37,pick(palette),.24,1)
 }
 for(let j=0;j<2790;j++){
    const u=72+431*R(),v=.543*(u-141)+toss()*184;
    const y=height(u,v);
    if(y<-.119||y>5.791||sin(.063*u-.117*v)+cos(v*.176-u*.143)<.141)continue;
    const w=.311+pow(R(),3)*1.715;
    if(abs(height(u+w,v)-height(u-w,v))>w*1.372)continue;
    crag(gravel,u,v,w,w*(.52+.73*R()),w*(.573+.792*R()),y-w*.361,.736+toss(),pick(bed),.147)
 }
 // Undercut turf between the cliffs and beach. Follow the steepest
 // exposed edge of the sampled bank. Collapsed ledges fill the recess,
 // leaving a few notches and scattered fragments above the tide.
 for(let v=143.7;v<197.;v+=.942+1.13*R()){
    let top=0,u=-143;
    for(let x=-152;x<-126;x+=.652){
       const slope=height(x-1.17,v)-height(x+1.17,v);
       if(slope>top){top=slope;u=x}
    }
    if(top<1.417)continue;
    const crest=height(u-1.47,v),sill=height(u+2.09,v);
    const z=v+.617*toss(),w=1.04+R()*1.97,d=1.473+R()*1.143;
    const theta=-.17+R()*.929;
    const ledge=.397*cos(v*.224)+.259*sin(v*.527)+.143*sin(v*1.84);
    const exposure=.83+ledge*.599+.337*toss();
    const foot=u+.212+.626*ledge;
    crag(detail,foot,z,w,d,(crest-sill+.497+R()*.713)*exposure+.317,sill-1.04,theta,pick(bed),-.417,R()<.43?1:0);
    if(ledge>-.16){
       const W=w*(.53+.607*R());
       crag(detail,foot+W*.327,z+1.39,W,W*.98,(crest-sill)*.833+1.,sill-1.586,.99-theta,pick(bed),-.58)
    }
    for(let k=0;k<4;k++){
       const x=u+.642+w*.276+R()*2.281,a=z+toss()*3.27,y=height(x,a);
       const W=.411+1.996*R();
       crag(detail,x,a,W,W*(.78+.686*R()),W*(.724+1.119*R()),y-W*.699,theta+2.*toss(),pick(bed),-.18)
    }
    for(let k=0;k<25;k++){
       const x=u+1.338+R()**1.73*7.3,a=v+toss()*5.39,y=height(x,a);
       if(y<.137)continue;
       const W=.074+.375*R()**2;
       crag(gravel,x,a,W,W*(.67+.781*R()),W*(.671+.76*R()),y-W*.516,theta+2.*toss(),pick(bed),-.177)
    }
 }
 // A shingle apron on the seaward lip. Place each stone in the actual
 // waterline triangle so the tiny coves between them stay open.
 for(let v=89.27;v<116;v+=.397+R()*.863){
    let x=-61;
    for(;x< -45&&height(x,v)>0;x+=.173){}
    const w=.317+R()**1.23*1.25;
    const height0=height(x-1.016,v),base=height(x,v);
    if(x>=-45||height0<.35||abs(base)>.351)continue;
    const spur=.515+.356*sin(v*.732+1.)+.192*cos(v*1.57)+.41*toss();
    const flow=.53+.474*spur+.127*cos(v*1.767);
    crag(detail,x+1.82*toss()+.289*spur,v,w*.871,w*(.68+R()*.661),
       (.433+height0)*flow+.673,-.778,R()*turn,pick(bed),-.37);
    for(let j=0;j<3.78*spur-.68;j++){
       let d=.521+.643*R(),y=.423+.424*R();
       crag(detail,x+(1.2+j*1.31)*spur,v+1.5*toss(),d,.767*d,y+.23*spur+.663,-.972,R()*turn,pick(palette),.232)
    }
    for(let i=0;i<11;i++){
       const U=x-.467-5.32*R()**2.3,V=v+4.86*toss();
       const y=height(U,V),diam=.066+.51*R()**2.38;
       if(y<-.21)continue;
       crag(gravel,U,V,diam,diam*(.597+.71*R()),diam*1.15,y-diam*.698,R()*turn,pick(palette))
    }
 }
 p.cape.ceiling.cover(faces);p.cape.ceiling.cover(detail);p.cape.ceiling.cover(gravel);
 p.cape.ceiling.cover(nearby);p.cape.ceiling.cover(distant);
 // A shared distance test prevents the slight difference between the
 // two bounding boxes from ever leaving an unrendered band.
 const near=p.add(nearby,{role:'basalt',cast:true,layer:true});
 const far=p.add(distant,{role:'outer ledges',cast:false,layer:true});
 p.ticks.push(()=>{
    const {x,y,z}=p.camera.position;
    const distance=(x-C.x+57)**2+(z-C.z+151)**2+(y-19)**2;
    near.visible=distance<1043**2;
    far.visible=!near.visible&&distance<7165**2
 });
 p.add(faces,{role:'basalt',cast:true,layer:true,cut:6823});
 p.add(detail,{role:'scree',cast:true,layer:true,cut:862});
 p.add(gravel,{role:'shingle',cast:false,layer:false,cut:431});
 p.cape.blocks=lumps;p.cape.shingle=stones
}
import {windStudy} from './wind/edition.js';
import {meadow} from './wind/scape.js';
export function headland(p){
 if(windStudy){meadow(p,C);return}
 p.cape={rocks:[],benches:[]};
 const ceiling=flightCeiling(p);
 formations(p);belvedere(p);ceiling.end();seaGrass(p)
}


function belvedere(p){
 const g=new Draw('Chalk Sound · headland walk'),d=new Draw('Chalk Sound · weathered rail');
 const {x,z,r,floor:h}=lookout;
 const rust=0x986249,ebony=0x453d38,metal=0x6b6258,brass=0xd4ab6b;
 const edge=(a,t=r)=>[x+sin(a)*t,z-cos(a)*t];
 const point=(a,y,t=r)=>[x+sin(a)*t,h+y,z-cos(a)*t];
 const rail=(a,b,v,H,W,col,k,t=r)=>g.beam(edge(a,t),edge(b,t),h+v,H,W,col,k);
 // The stone drum is embedded in the bluff. An inlaid compass points
 // up-river towards the high city, behind the visitor at the rail.
 g.stick(x,h-2.314,z,2.166,8.746,0x7e6a56,slate,72,8.9);
 g.stick(x,h-.169,z,.166,8.902,0xb39d7c,slate,96);
 g.stick(x,h-.011,z,.014,7.978,0xa79b82,4,96);
 for(let m of [1.17,1.257,3.097,5.66,7.89,8.15])ring(g,x,z,h+.004,m,m<1.5?.046:.023,m<3.2?brass:metal,bronze,96,.011);
 const towards=Math.atan2(-350-x,z+1180);
 for(let i=0;i<48;i++){
    const a=i*turn/48,b=a+turn/48;
    const c=i%12===0?0xcba86a:0x837667;
    g.polygon([point(a-.005,.004,1.384),point(a+.005,.004,1.384),point(a,.004,7.888)],c,4);
    const t=a+towards;
    if(i%3===0){
       const center=point(t,.014,.166),end=point(t,.014,i===0?2.82:i%12===0?1.88:i%6===0?1.53:1.132);
       g.polygon([center,end,point(t-.178,.014,.537)],i?brass:0xefc071,bronze);
       g.polygon([center,end,point(t+.178,.014,.537)],i?0x69523f:0x946a38,bronze)
    }
    let m=i%4===0?7.178:7.503;
    g.beam(edge(t,m),edge(t,7.832),h+.011,.012,.046,metal,4)
 }
 g.stick(x,h+.012,z,.038,.227,0x695c52,bronze,24,.176);
 const count=32,strip=linear(0xffda9e,.374),cap=0xb58860;
 for(let i=0;i<count;i++){
    const a=turn*(i+.003)/count,step=turn/count;
    const [X,Z]=edge(a);
    const F=frame(X,Z,-a);
    const inland=abs(i-count/2)<=8;
    // Leave space for the path from the south and keep the handrail
    // continuous on the cliff side, with a much thinner safety cable.
    if(i===count/2)continue;
    F.box(g,0,h+.073,0,.205,.119,.226,ebony,4);
    F.box(g,0,h+.57,0,.071,1.069,.105,inland?ebony:rust,inland?slate:corroded);
    F.box(g,0,h+.954,.023,.105,.166,.156,inland?0x726156:rust,inland?bronze:corroded);
    if(inland)F.box(g,0,h+.896,0,.111,.038,.166,brass,bronze);
    for(let v of [.159,.843,.978])F.box(d,0,h+v,0,.091,.023,.122,metal,bronze);
    for(let k of [-1,1]){
       const q=F.at(k*.074,.083);
       d.stick(q[0],h+.124,q[1],.017,.016,metal,bronze,6)
    }
    const pin=(m)=>d.pin(F.p(0,h+m,.071),F.p(0,h+m,.109),.019,metal,4,8);
    pin(.973);
    // Sheltered half has a replaceable hardwood cap over the steel.
    // At its two ends a bronze ferrule joins the weathered outer rail.
    if(abs(i-count/2)===8){
       F.box(d,0,h+1.039,0,.079,.14,.117,brass,bronze)
    }
    if(i===count/2-1)continue;
    const shelter=abs(i+.5-count/2)<8;
    const mid=edge(a+step*.5,r-.076);
    p.streetLights.push([mid[0],h+.193,mid[1],0xffb565,1.526,.462,0,0]);
    for(let j=0;j<6;j++){
       const A=a+step*j/6,B=A+step/6;
       if(shelter){
          rail(A,B,1.011,.067,.08,ebony,slate);
          rail(A,B,1.066,.068,.112,cap,wood)
       }else{
          rail(A,B,1.034,.098,.074,rust,corroded);
          rail(A,B,1.091,.019,.082,0xb48c66,corroded)
       }
       // Recess each short lamp inside one bay. The opaque hood and
       // stop ends are behind the uprights, never a ring through them.
       const u=j===0?A+.0182:A,v=j===5?B-.0182:B;
       rail(A,B,.186,.055,.053,ebony,bronze);
       rail(u,v,.156,.014,.039,strip,glow,r-.011);
       for(let k of [.364,.552,.734])d.pin(point(A,k),point(B,k),.0059,0x645e56,bronze,4)
    }
 }
 for(let side of [-1,1]){
    const [u,w]=edge(PI+side*turn/count);
    g.stick(u,h+.126,w,1.23,.131,ebony,4,10);
    g.stick(u,h+1.298,w,.174,.089,linear(0xffdea5,.64),glow,12);
    g.stick(u,h+1.253,w,.05,.14,brass,bronze,12,.114);
    for(let i=0;i<4;i++){
       const X=u+.09*sin(turn*i/4),Z=w+.09*cos(turn*i/4);
       d.stick(X,h+1.3,Z,.184,.0096,ebony,bronze,6)
    }
    g.stick(u,h+1.472,w,.087,.143,brass,bronze,12,.105);
    p.streetLights.push([u,h+1.298,w,0xffc881,3.42,.677,0,0])
 }
 walkway(p,g,d);
 p.cape.ceiling.cover(g);
 p.add(g,{role:'cape terrace',cut:1673,layer:true});
 p.add(d,{role:'cape cables',cut:163,layer:false});
}


// A gap between the two lamps opens onto the landward path. Dark steel
// stringers carry short transverse planks, with an overlook of the city.
function walkway(p,g,d){
 const {x:X,z:Z}=C,{neck,half,landing,end}=path;
 const steel=0x4c4940,deck=[0xa6825d,0x9f7552,0x947052,0xa57e5a,0x98795b],cap=0xbf9264;
 const R=rng(215669);
 function section(a,b,l,n){
    const step=(b-a)/n;
    for(let j=0;j<n;j++){
       const s=a+(j+.5)*step,h=level(s);
       g.box(X,h-.046,Z+s,2*l,.092,step-.006,deck[floor(R()*5)],wood,0,R());
       for(let i of [-1,1]){
          d.stick(X+i*(l-.233),h-.001,Z+s,.004,.012,steel,bronze,6)
       }
    }
    const N=Math.ceil((b-a)/2.779),K=l<2?1:4;
    for(let j=0;j<=N;j++){
       const s=a+(b-a)*j/N,h=level(s);
       g.box(X,h-.166,Z+s,l*2,.214,.134,steel,slate);
       for(let k=-K;k<=K;k+=2){
          const x=X+k/K*(l-.218);
          const y=min(h-.302,p.groundAt(x,Z+s)??0);
          g.box(x,(y+h)/2-.236,Z+s,.132,h-y+.189,.124,steel,slate);
          g.stick(x,y-.287,Z+s,.424,.218,0x736957,slate,8,.151);
          if(j<N){
             const t=s+(b-a)/N;
             g.pin([x,h-.112,Z+s],[x,level(t)-.112,Z+t],.117,steel,slate,5)
          }
       }
    }
 }
 section(8.73,landing,neck+.058,231);section(landing,end,half+.05,62);
 function side(x0,s0,x1,s1,n,last=false){
    const at=(k,r)=>[X+x0+(x1-x0)*k/n,level(s0+(s1-s0)*k/n)+r,Z+s0+(s1-s0)*k/n];
    for(let j=0;j<=(last?n:n-1);j++){
       const [u,h,v]=at(j,0);
       g.box(u,h+.459,v,.082,1.096,.082,steel,slate);
       g.box(u,h+.074,v,.143,.148,.143,steel,slate);
       d.box(u,h+.893,v,.097,.045,.097,cap,bronze);
       for(const dy of [1.031,.186,.441,.714]){
          if(j===n)continue;
          const hand=dy>1;
          (hand?g:d).pin(at(j,dy),at(j+1,dy),hand?.066:.0076,hand?cap:0x655f59,hand?wood:bronze,hand?8:4);
       }
       if(j%4===1&&j<n){
          g.box(u,h+.233,v,.121,.119,.129,0x4a3c32,slate);
          g.box(u,h+.191,v,.129,.037,.136,linear(0xffd79b,.611),glow);
          p.streetLights.push([u,h+.234,v,0xffb970,2.274,1.363,0,0])
       }
    }
 }
 for(let i of [-1,1]){
    side(i*neck,8.614,i*neck,landing,21);
    side(i*neck,landing,i*half,landing,2);
    side(i*half,landing,i*half,end,6)
 }
 side(-half,end,half,end,5,true);
 for(let [u,s,a,id,label,fov] of [
    [-2.95,59.57,Math.atan2(X-2.95+350,Z+59.57+1180),'sound-city','坐下看远处的金塔',35],
    [2.956,55.34,.338,'sound-shore','坐下看海岬',48]
 ]){
    bench(p,g,d,frame(X+u,Z+s,a),level(s),id,label,a,id==='sound-city'?.031:-.033,fov);
    const seat=p.props.pop();p.cape.benches.push(seat)
 }
}
// Conservative local height field for free flight. Rasterised once,
// including the smaller exposed spurs, and eased away from steep edges.
// No per-frame ray casts against the thousands of individual facets.
function flightCeiling(p){
 const cell=1.67,W=779,H=613,heights=new Float32Array(W*H);
 const X=C.x-506,Z=C.z-644;
 function cover(g){
    let P=g.p,I=g.i;
    for(let t=0;t<I.length;t+=3){
       const q=I[t]*3,r=I[t+1]*3,s=I[t+2]*3;
       const h=max(P[q+1],P[r+1],P[s+1]);
       if(h<=.086)continue;
       const a=(P[q]-X)/cell,b=(P[r]-X)/cell,c=(P[s]-X)/cell;
       const u=(P[q+2]-Z)/cell,v=(P[r+2]-Z)/cell,w=(P[s+2]-Z)/cell;
       const i=max(0,floor(min(a,b,c))),e=min(W-1,floor(max(a,b,c)));
       const j=max(0,floor(min(u,v,w))),f=min(H-1,floor(max(u,v,w)));
       for(let y=j;y<=f;y++){
          let k=y*W+i;
          for(let x=i;x<=e;x++,k++)if(h>heights[k])heights[k]=h
       }
    }
 }
 function end(){
    const u=cell*1.018;
    for(let i=W+1;i<W*H;i++)heights[i]=max(heights[i],heights[i-W]-u,heights[i-1]-u);
    for(let i=W*(H-1)-2;i>=0;i--)heights[i]=max(heights[i],heights[i+W]-u,heights[i+1]-u);
    p.cape.clearance=(x,z)=>{
       const a=(x-X)/cell-.5,b=(z-Z)/cell-.5;
       if(a<=0||a>=W-1||b<=0||b>=H-1)return 0;
       const i=floor(a),j=floor(b),k=i+W*j;
       const h=r=>heights[r]+(a-i)*(heights[r+1]-heights[r]);
       return h(k)+(b-j)*(h(k+W)-h(k))
    };
    delete p.cape.ceiling
 }
 return p.cape.ceiling={cover,end}
}
function seaGrass(p){
 const R=rng(146708),g=new Draw('Chalk Sound · sea thrift and marram'),q=new Draw('Chalk Sound · turf');
 // Keep the long line to the tower open. Clumps follow the lee, just
 // below the crest, with a few stunted trees round the lake.
 const {x:X,z:Z}=C;
 const foliage=[0x767a38,0x6b7339,0xbb9e66,0xa29a49,0x757b3e,0xc9b67c];
 for(let [u,v,spread,n,scale]of [[-29,63,21,21,.58],[26,26,16,19,.44],[-36,20,12,11,.48],[6,89,18,11,.48],[163,32,24,19,.65],[72,177,50,37,.85],[-86,112,28,18,.754],[237,248,56,37,1.02],[-88,38,48,69,.753],[-52,73,27,18,.489],[66,99,41,47,.59],[-162,104,62,94,.83],[-182,189,57,76,.712],[-134,290,41,62,.86],[141,48,39,18,.72],[381,98,43,66,.768]]){
    for(let i=0;i<n;i++){
       const x=X+u+spread*(R()-R()),z=Z+v+spread*(R()-R());
       const h=p.groundAt(x,z);
       if(h==null||h<3.411||abs(h-p.groundAt(x+1,z+1))>1.03||abs(x-X)<10||hypot(x-X,z-Z)<15.||abs(.75*(x-X)-.66*(z-Z))<8.4||abs(.57*(x-X)+.82*(z-Z-55))<5.4)continue;
       const size=scale*(.513+R()*.71);
       const type=R()<.423?1:0;
       if(h>8.49||h>6.43&&size<.43)p.elm.add(x,z,size,type,h-.143,.897)
    }
 }
 // A broken strip of lower shrubs on the landward half of each shelf.
 // Protect both views from the deck to the city and to the open sound.
 const S=rng(310443),used=new Set();
 for(let [u,v,L,D,n]of [[181,132,89,39,112],[330,31,93,53,193],[440,-6,113,83,193],[180,48,51,43,63],
    [251,4,28,19,53],[82,93,40,51,157],[-228,21,67,46,125],[-373,-93,83,54,136],
    [-487,-61,109,66,138],[-254,66,138,97,92],[-97,83,64,31,88]]){
    for(let i=0;i<n;i++){
       const a=u+(S()-S())*L,b=v+(S()-S())*D;
       if(abs(a*.75-b*.662)<13||abs(.74*a-.668*(b-59))<12)continue;
       const x=X+a,z=Z+b;
       const h=p.groundAt(x,z);
       const cell=floor(x/3.1)+8192*floor(z/3.1);
       if(h==null||h<2.336||abs(h-p.groundAt(x+1,z+1))>.77||used.has(cell))continue;
       const rising=min(.627,max(.214,h*.078)),m=rising*(.454+S()*.684);
       const wind=sin(x*.094+z*.137)+cos(.073*x-.065*z);
       if(wind<-1.26)continue;
       p.elm.add(x,z,m*.753,S()>.68?0:2,h-.192,.733+S()*.373,1.527);used.add(cell)
    }
 }
 for(let i=0;i<1829;i++){
    const along=-3+78.*R(),side=R()>.5?1:-1;
    const u=side*(1.919+R()*R()*21),x=X+u,z=Z+along;
    if(hypot(u,along)<9.083||along>49.99&&abs(u)<5.187||along<11&&abs(u)<4.7)continue;
    let y=p.groundAt(x,z);if(!y||y<29.227)continue;
    const field=.46*sin(x*.61+z*.317)+.327*cos(z*1.537-x*.479)+.205*cos(u*2.637-along*.671);
    if(field<-.28&&R()<.853)continue;
    const h=(.333+R()*.388)*(1.+field*.42),n=6+floor(R()*8);
    const c=foliage[floor(R()*foliage.length)];
    for(let k=0;k<n;k++){
       const a=R()*turn,b=cos(a),l=sin(a),r=R()*.339,B=.022+R()*.034;
       const X0=x+r*b,Z0=z+r*l,H=h*(.434+R()*.767),y0=p.groundAt(X0,Z0);
       const lean=.091*H+.093;
       const top=[X0+.195*H+lean*b,y0+H,Z0+lean*l];
       q.polygon([[X0-B*l,y0-.109,Z0+B*b],[X0+B*l,y0-.109,Z0-B*b],top],linear(c,.63+.603*R()),6);
       if(R()<.074){
          const [a0,Y0,b0]=top;
          g.polygon([[a0-l*.016,Y0-.033,b0+b*.016],[a0+l*.016,Y0-.033,b0-b*.016],[a0+.034,Y0+.147,b0]],0xe7ca86,6)
       }
    }
 }
 // Grasses cover only the upper, dry side of the eroded bench. The
 // intervening grassless cuts are the paths of run-off from the plateau.
 const thicket=new Draw('Chalk Sound · bank grass'),patch=rng(380722);
 const stalks=[0x747033,0x756539,0x777240,0x6a6328,0x857635,0x888444,0x6f8238,0xa0914e];
 for(let j=0;j<438;j++){
    const u=-160.1+patch()*28,v=132.8+patch()*78;
    const X0=X+u,Z0=Z-v;
    const y=p.groundAt(X0,Z0);
    if(y==null||y<5.31||y>16.2)continue;
    const band=sin(.676*u+.363*v)+sin(.317*v-.034*u)+.531*cos(1.18*v);
    if(band<-.53||abs(p.groundAt(X0+.57,Z0)-y)>.761)continue;
    const D=.409+patch()*1.961;
    const n=4+floor(patch()*14);
    for(let b=0;b<n;b++){
       const az=turn*patch(),l=D*patch(),x=X0+l*sin(az),z=Z0+l*cos(az);
       const h=p.groundAt(x,z);
       if(h==null||h<3.28)continue;
       const size=(.123+.599*patch())*(.745+.233*band);
       const colour=stalks[floor(patch()*stalks.length)];
       for(let k=0;k<8;k++){
          const a=az+k*2.448,dx=cos(a),dz=sin(a);
          const L=size*(.434+patch()*.942),w=.029+.067*patch();
          const X1=x+L*dx*.227,Z1=z+L*dz*.227,Y=h-.093-L*.18;
          const P=[X1+L*(dx*.637+.344),h+L,Z1+L*dz*.637];
          thicket.polygon([[X1+w*dz,Y,Z1-w*dx],[X1-w*dz,Y,Z1+w*dx],P],linear(colour,.534+.643*patch()),6)
       }
    }
 }
 p.add(thicket,{role:'turf',cut:584,cast:false,layer:false});
 p.add(g,{role:'marram',cut:73,cast:false,layer:false});
 p.add(q,{role:'turf',cut:146,cast:false,layer:false})
}

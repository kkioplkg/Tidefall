import * as T from 'three';
import {portraitRows} from './profiles.js';
import {visit} from './inn-visit.js';
import {angle as innAngle,worldPoint as terracePoint,local as terraceLocal} from './aurora-plan.js';

const {sin,cos,atan2,PI,abs,min,max}=Math;
const clamp=n=>min(1,max(0,n));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const windowed=(t,a,b,r=.46)=>ease((t-a)/r)*ease((b-t)/r);
const delta=(x,y)=>atan2(sin(y-x),cos(y-x));

// The bakery wraps yesterday's printed stock round the two loaves. Its
// hand folds and the scores on the crust are modelled in the same mm space
// as the wrists. A single rigid part rides in the crook of the nearer arm.
function parcel(scene){
 const pts=[],tint=[],idx=[];
 const ochre=0xbd793b,wheat=0xe7ad69,fold=0xc2834b,teal=0x236263;
 function face(a,b,c,d,tone,k=1){
   const j=pts.length/3,rgb=new T.Color(tone).multiplyScalar(k);
   for(const p of [a,b,c,d]){pts.push(...p);tint.push(rgb.r,rgb.g,rgb.b)}
   idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 const cross=[[-1,-.9],[-.89,-1],[-.31,-1.03],[.34,-1.029],[.88,-1],[1,-.88],[1,-.32],[.91,.11],[1,.53],
  [1,.9],[.88,1],[.34,1.022],[-.33,1.021],[-.9,1],[-1,.86],[-1,.39],[-.88,-.09],[-1,-.49]];
 function paper(h,r,s,folds=0){
   return cross.map(([x,z],i)=>[x*r+folds*2*cos(4*i),h+folds*(6*sin(i*9)+5*x),z*s]);
 }
 const rows=[paper(0,82,57),paper(14,87,62),paper(49,88,58),paper(59,87,61),paper(65,86,59),paper(69,87,59),
   paper(153,90,64,.46),paper(216,89,66,.92),paper(227,92,65,.74),paper(232,90,66,.8),
   paper(247,93,67,1.43),paper(248,91,65,1.46),paper(236,89,63,1),paper(186,78,54,.54)];
 const stock=[ochre,fold,teal,wheat,teal,0xedbb82,0xe8ac73,0xc48753,fold,wheat,0xffdfad,0xe1a965,0x794729];
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<cross.length;i++){
   const l=(i+1)%cross.length,a=rows[j],b=rows[j+1];
   face(a[i],a[l],b[l],b[i],stock[j],(.986+.064*sin(i*7+j))*(j===0?.6:1));
 }
 const sq=(x,y,z,w,h,c)=>face([x-w,y-h,z],[x+w,y-h,z],[x+w,y+h,z],[x-w,y+h,z],c);
 face([-81,0,-57],[81,0,-57],[81,0,57],[-81,0,57],0x814932);
 face([-79,190,-54],[79,190,-54],[79,190,54],[-79,190,54],0x3b211e);
 for(const s of [-1,1]){
   face([s*87,19,62],[s*52,29,62],[s*63,31,62],[s*85,24,62],0xb37542);
   face([s*80,210,67],[s*55,212,68],[s*68,216,68],[s*79,214,67],0xcc975f);
 }
 // The bakery's ring and three wheat ears are printed on the front fold.
 for(let i=0;i<22;i++){
   const p=(j,r)=>[r*cos(j*PI/11),152+r*sin(j*PI/11),67.92];
   face(p(i,33),p(i+1,33),p(i+1,29),p(i,29),teal);
 }
 for(let i=0;i<3;i++)for(const s of [-1,1]){
   const y=135+i*10;
   face([0,y,68],[16*s,y+8,68],[18*s,y+16,68],[0,y+6,68],teal)
 }
 sq(0,150,68.3,1.8,22,teal);
 function loaf(x,z,tilt,h,r,scoring){
   // Place the rings at the actual scores. Sharing the crust vertices
   // gives a round loaf and keeps the pale interior in a recessed cut.
   const n=22,base=pts.length/3;
   const rings=[0,.099,.156,.91,.943,.965,.982,.995,1];
   for(const f of scoring)for(const ds of [-.087,-.041,-.027,-.018,0,.019,.031,.055,.093])rings.push(f+ds);
   rings.sort((a,b)=>a-b);
   const brown=new T.Color(0xda893d),light=new T.Color(0xffdfa1),crack=new T.Color(0x985228);
   const rgb=new T.Color();
   for(let j=0;j<rings.length;j++)for(let i=0;i<n;i++){
     const t=rings[j],a=i*PI*2/n;
     const slant=t+.079*sin(a)*sin(PI*t),sweep=ease((cos(a)-.23)/.7);
     const d=min(...scoring.map(f=>abs(f-t)));
     const crumb=sweep*ease(1-d/.034),lip=sweep*ease(1-abs(d-.036)/.023);
     const end=Math.sqrt(max(.000001,1-slant**6));
     const radius=r*end*(.927+.081*sin(slant*PI)+.016*sin(6*a+4*t)-.132*crumb+.037*lip);
     const height=181+slant*h;
     pts.push(x+tilt*slant+radius*sin(a),height,z+radius*.939*cos(a));
     rgb.copy(brown).lerp(crack,lip*.72).lerp(light,crumb*.9);
     rgb.multiplyScalar(.886+.199*t+.077*sin(i*1.715+j*4.316)+.072*cos(a*5+7*t));
     tint.push(rgb.r,rgb.g,rgb.b);
     if(j){
       const u=base+n*(j-1)+i,v=base+n*(j-1)+(i+1)%n;
       idx.push(u,v,v+n,u,v+n,u+n)
     }
   }
 }
 loaf(-34,13,-29,255,40,[.328,.562,.798]);
 loaf(39,-15,13,189,37,[.432,.718]);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
 g.setIndex(idx);g.computeVertexNormals();
 const material=new T.MeshStandardMaterial({vertexColors:true,metalness:0,roughness:.82,side:T.DoubleSide,emissive:0x572c0e});
 const bag=new T.Mesh(g,material);bag.name='Aurora · two loaves';bag.userData.animated=true;
 bag.matrixAutoUpdate=false;bag.visible=false;scene.add(bag);
 const local=new T.Matrix4();
 return {bag,place(chest,palm,t){
   const lift=2.6*sin(t*1.61),x=83,y=68+lift,z=207;
   local.makeRotationX(-.082).setPosition(x,y,z);
   material.emissiveIntensity=.296+.224*(scene.userData.innPortraitLight??1);
   bag.matrix.multiplyMatrices(chest,local);bag.matrixWorldNeedsUpdate=true;bag.visible=true;
   palm.set(x+98,y-18,z+25);
 }}
}

// Four thrown cups and four matching saucers, one draw for each group.
// In local cup space the underfoot sits at y=0, the handle faces +X
// and the near lip of the bowl is z=-.047. All distances in metres.
function porcelain(scene,plate=false){
 const pts=[],rgb=[],idx=[];
 const ivory=0xffe5ba,blue=0x35696a,copper=0xda9351;
 const point=(x,y,z,c)=>{
   const tint=new T.Color(c);pts.push(x,y,z);rgb.push(tint.r,tint.g,tint.b)
 };
 const grid=(steps,rings,add)=>{
   const n=pts.length/3;
   for(let i=0;i<rings;i++)for(let j=0;j<steps;j++){
     add(i,j*2*PI/steps);
     if(i){
       const a=n+(i-1)*steps+j,b=n+(i-1)*steps+(j+1)%steps;
       idx.push(a,b,b+steps,a,b+steps,a+steps);
     }
   }
 };
 const lathe=rows=>grid(20,rows.length,(i,t)=>{
   const [h,r,c]=rows[i];point(r*sin(t),h,r*cos(t),c)
 });
 if(plate)lathe([[0,.038,blue],[.003,.061,blue],[.014,.082,ivory],[.016,.082,copper],
    [.017,.079,copper],[.016,.077,ivory],[.009,.057,ivory],[.005,.043,ivory],[.005,.001,ivory]]);
 else{
   lathe([[0,.027,blue],[.003,.032,blue],[.012,.036,blue],[.019,.038,copper],[.022,.039,copper],[.023,.039,ivory],
    [.054,.044,ivory],[.086,.046,ivory],[.091,.046,blue],[.096,.047,blue],[.099,.047,copper],
    [.102,.047,copper],[.102,.044,ivory],[.097,.043,ivory],[.063,.041,0xd0ae89],[.015,.032,0x6c351b],[.013,.001,0x542812]]);
   lathe([[.077,.043,0x97502a],[.076,.037,0x622411],[.076,.001,0x521d0f]]);
   grid(6,11,(j,b)=>{
     const a=(j/10-.5)*PI*1.13,r=.029+.0052*cos(b);
     point(.046+r*cos(a),.057+r*sin(a),.0053*sin(b),ivory)
   });
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.setIndex(idx);g.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.102,roughness:.31,emissive:0x321d10,side:T.DoubleSide});
 const obj=new T.InstancedMesh(g,mat,4);
 obj.name=plate?'Aurora · saucers':'Aurora · four cups';
 obj.frustumCulled=false;obj.visible=false;obj.userData.animated=!plate;scene.add(obj);
 if(!plate)obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
 return obj
}

// The two tables share a bakery, but the order is different. Leave room
// on the rim for four wrists and in the middle for the parasol standard.
// Static service on both tables is collected into a single mesh.
function teaService(scene,tables){
 const pts=[],rgb=[],idx=[];
 const cream=0xffecc7,ink=0x25444a,jade=0x428480,glaze=0xb8d6c5,brass=0xd89650;
 let origin=tables[0];
 const point=(x,y,z,c,k=1)=>{
   const dye=new T.Color(c),p=terracePoint(origin+x,5.192+z);
   pts.push(p.x,y-.466,p.z);rgb.push(dye.r*k,dye.g*k,dye.b*k)
 };
 const grid=(n,m,v)=>{
   const start=pts.length/3;
   for(let i=0;i<m;i++)for(let j=0;j<n;j++){
     v(i,j*2*PI/n);
     if(i){
       const a=start+n*(i-1)+j,b=start+n*(i-1)+(j+1)%n;
       idx.push(a,b,b+n,a,b+n,a+n)
     }
   }
 };
 const turned=(x,z,rows,n=18,pleat=0)=>grid(n,rows.length,(i,a)=>{
   const [y,r,c]=rows[i],q=r+pleat*r*sin(a*9);
   point(x+q*sin(a),y,z+q*cos(a),c,.941+.059*cos(a*5))
 });
 const dish=(x,z,c)=>{
   turned(x,z,[[0,.094,ink],[.003,.109,ink],[.015,.144,c],[.023,.151,c],
     [.026,.149,brass],[.026,.145,brass],[.018,.138,c],[.009,.109,c],[.009,.001,c]],24);
 };
 const petal=(p,q,w,c)=>{
   const a=pts.length/3;
   point(...p,c,.77);
   for(const s of [1,-1])point(...p.map((k,j)=>k*.49+q[j]*.51+s*w[j]),c,.9+s*.1);
   point(...q,c,1.27);idx.push(a,a+1,a+2,a+2,a+1,a+3)
 };
 // Three fluted shells, dark red preserve, a sliced yellow centre.
 dish(.094,-.026,jade);
 for(const u of [.17,2.22,4.35]){
   const x=.094+.065*sin(u),z=-.026+.065*cos(u);
   turned(x,z,[[.009,.034,0x663728],[.014,.041,0xbd6629],[.039,.05,0xe79846],[.044,.047,0xffd67c],
     [.043,.041,0xf6bc62],[.036,.039,0x702831],[.04,.025,0xbf4244],[.046,.012,0xffaa4a],[.046,0,0xffdb76]],24,.031);
   for(let i=0;i<2;i++){
     const a=u+.26*i;
     petal([x,.0464,z],[x+.031*sin(a),.05,z+.031*cos(a)],[.006*cos(a),.004,-.006*sin(a)],cream)
   }
 }
 // A little hand-thrown bud vase. The two branches part above the glaze.
 const vx=-.217,vz=.032;
 turned(vx,vz,[[0,.031,ink],[.005,.038,jade],[.042,.048,glaze],[.079,.043,glaze],[.108,.019,jade],
   [.119,.019,ink],[.126,.023,brass],[.131,.022,cream],[.131,.017,glaze],[.119,.015,ink],[.118,0,ink]],16);
 for(const s of [-1,1]){
   const root=[vx+.006*s,.116,vz],head=[vx+.042*s,s===1?.217:.245,vz+.022*s];
   grid(5,4,(i,a)=>{
     const t=i/3;
     point(root[0]+t*.036*s+.002*sin(a),root[1]*(1-t)+head[1]*t,vz+.022*s*t+.002*cos(a),0x547246)
   });
   const mid=head.map((k,j)=>.68*root[j]+.32*k);
   petal(mid,[vx+.069*s,.195,vz-.018*s],[.004,.012,.01],0x71915d);
   petal(mid,[vx+.017*s,.197,vz+.067*s],[.011,.013,.002],0x476447);
   for(let i=0;i<9;i++){
     const a=i*2*PI/9+.19*s,r=i%2?.021:.031;
     petal(head,[head[0]+r*sin(a),head[1]+.019+.011*sin(a),head[2]+r*cos(a)],[.011*cos(a),.004,-.011*sin(a)],s>0?0xff7f63:cream)
   }
   turned(head[0],head[2],[[head[1],.006,0x925328],[head[1]+.018,.008,0xffae41],[head[1]+.024,0,0xffca57]],8)
 }
 origin=tables[1];
 // A pair of crescent rolls. Alternating rings trace each folded seam.
 dish(.251,.024,cream);
 for(const s of [-1,1]){
   grid(10,21,(i,b)=>{
     const u=i/10-1,a=u*1.15,r=(.013+.023*(1-u*u))*(i%4===0?.846:1);
     const along=.097+r*cos(b);
     const c=i%4===0?0xa85427:i%4===1?0xffc173:0xdf833e;
     point(.251+sin(a)*along,.011+r*(1+sin(b)),.024+s*(cos(a)*along-.039),c,.84+.2*sin(b))
   })
 }
 // A visitor's folded river map, still open at the blue bend.
 const rect=(x,z,w,d,h,c,theta)=>{
   const j=pts.length/3;
   for(const [u,v] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
     point(x+u*w*cos(theta)-v*d*sin(theta),h,z+u*w*sin(theta)+v*d*cos(theta),c)
   }
   idx.push(j,j+1,j+2,j,j+2,j+3)
 };
 for(let j=0;j<4;j++)rect(-.247,-.024,.103,.092,.0007+j*.00067,j===3?cream:0xd59955,-.24+.05*j);
 for(let j=0;j<10;j++){
   rect(-.249+.031*sin(j*.75),-.096+.016*j,.011,.016,.00317+j*.00002,jade,Math.atan(-1.41*cos(.75*j)));
   rect(-.32+.003*j,-.086+.015*j,.012+.008*sin(j*3),.001,.00319,ink,-.09)
 }
 rect(-.196,-.086,.029,.003,.00325,ink,-.09);
 rect(-.192,.011,.013,.018,.00336,0xc34436,-.09);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.setIndex(idx);g.computeVertexNormals();
 const obj=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.74,emissive:0x361d0a,side:T.DoubleSide}));
 obj.name='Aurora · bud vase, preserves and a folded map';obj.visible=false;scene.add(obj);return obj
}

// Each resident has an independent timing curve. The table is fixed
// in the hotel frame. Once lifted, the far end of the trajectory follows
// the actor's head and the lip radius is subtracted in the tilted frame.
function teaPlace(p,i,hand,mugs,plates){
 const rest=new T.Matrix4().makeRotationY(p.yaw).setPosition(p.x,-.466,p.z);
 const cup=new T.Matrix4(),target=new T.Vector3(),pin=new T.Vector3();
 const down=new T.Vector3(hand*.116,.005,.447),off=new T.Vector3();
 const flip=new T.Matrix4().makeRotationY(hand<0?PI:0),gesture=new T.Euler();
 const [y,z]=[[43.12,113.04],[41.86,112.12],[42.89,111.71],[42.15,112.22]][i];
 // Different wrist rolls and sizes. Place the lowest outside knuckle
 // just above the stone at the bottom of each guest's gesture.
 const cushion=[.056,.065,.062,.057][i];
 const a=cos(p.yaw),b=sin(p.yaw);
 const bowl=new T.Matrix4().makeTranslation(down.x,0,down.z).premultiply(rest);
 plates.setMatrixAt(i,bowl);
 function move(head){
   const lift=q.lift,tilt=-.064*lift-.226*q.sip;
   cup.makeRotationX(tilt).premultiply(rest).setPosition(0,0,0);
   off.copy(down).applyMatrix4(rest);
   if(lift&&head){
     pin.set(0,.102,-.047).applyMatrix4(cup);
     target.set(0,y+.58,z+1.49).applyMatrix4(head).sub(pin);
     const arc=sin(PI*lift);
     off.lerp(target,lift);
     off.x+=arc*(a*.036*hand+b*.06);off.y+=arc*.052;
     off.z+=arc*(a*.06-b*.036*hand);
   }
   cup.setPosition(off);
   mugs.setMatrixAt(i,bowl.multiplyMatrices(cup,flip));
   mugs.instanceMatrix.needsUpdate=true
 }
 const q={lift:0,sip:0,hand,place(s,head,palm,mm,t,speech){
   if(s===hand){
     move(head);
     // Curl the thumb over the loop, with the pads clear of the rim.
     palm.makeRotationX(-PI/2).setPosition(s*.09,.054,-.081).premultiply(cup);
   }else{
     // The free hand alternates between the table edge and an open
     // gesture. The cuff and fingertips both stay above the wood.
     const k=speech*(.641+.273*sin(t*3.12+i));
     const roll=-s*(1.253-2.23*k);
     palm.makeRotationFromEuler(gesture.set(-1.526-.19*k,-s*(.187+.34*k),0,'YXZ'));
     palm.multiply(bowl.makeRotationY(roll));
     palm.setPosition(s*(.206+.038*sin(i+t*.75)),cushion+.149*k,.358+.034*sin(.71*t+i)+.029*k).premultiply(rest);
   }
   palm.scale(off.set(mm,mm,mm))
 }};
 move();return q
}
function teaTables(scene,cast,pair){
 const mugs=porcelain(scene),plates=porcelain(scene,true);
 const top=-.768,pavement=-1.245;
 const tables=[-14.241,19.693],haircuts=[4,7,3,6],styles=[2,7,1,4];
 const service=teaService(scene,tables);
 const seats=styles.map((style,i)=>{
   const side=i%2?1:-1,hand=i<2?-1:1;
   const {x,z}=terracePoint(tables[i>>1],5.192+side*.943);
   const yaw=(side===1?PI:0)-innAngle;
   const p={id:portraitRows-8+i,name:['Apricot','Cassis','Verbena','Ceylon'][i],style,act:'idle',
     fixed:true,noBlock:true,private:true,x,y:pavement,z,yaw,chair:top-pavement,seatedStride:.958,
     social:{hair:haircuts[i],hand:-hand}};
   p.cuppa=teaPlace(p,i,hand,mugs,plates);return p
 });
 cast.unshift(...seats);
 return (t,camera)=>{
   const eye=camera.position;
   // Match the furniture's visibility in aurora-square, including its
   // lobby-side cut, so neither the guests nor their cups can float.
   const frame=terraceLocal(eye.x,eye.z);
   const visible=(frame.z>-.45||(eye.y>10&&frame.z> -8.16))&&Math.hypot(frame.x,frame.z-11.48,eye.y-1)<62;
   service.visible=mugs.visible=plates.visible=visible;
   for(let i=0;i<4;i++){
     const p=seats[i],v=i<2?(t+1.47)%27.13:(t+12.63)%29.33;
     p.cuppa.visible=visible;
     if(!visible)continue;
     const first=windowed(v,.48,5.23)+windowed(v,13.7,17.91);
     const second=windowed(v,6.73,11.89)+windowed(v,19.16,24.566);
     const drink=v-(i%2?1.174:7.559);
     p.cuppa.lift=windowed(drink,0,3.716,1.182);
     p.cuppa.sip=windowed(drink,1.184,2.522,.51);
     pair(p,seats[i^1],p.yaw,i%2?second:first,i%2?first:second,0,.946);
     p.social.aside=(i%2?1:-1)*.71*windowed(v,i%2?24.611:24.124,26.883,.74)
   }
 }
}

// A pair on the sheltered pavement west of the porte-cochère and two
// neighbours meeting on the outer lip of the square. None are dialogue
// targets. Their rows are taken from the unassigned end of the pose atlas.
export function innPeople(scene){
 const bread=parcel(scene),base=portraitRows-4;
 const cast=scene.userData.innCast=[6,5,3,0].map((style,i)=>({
   id:base+i,style,name:['Terrace west','Terrace east','By the pool','Morning loaf'][i],
   fixed:true,private:true,act:'idle',x:0,y:-1.258,z:0,speed:0,stride:0,yaw:0,
   social:{hair:[0,1,5,2][i],hand:[-1,1,1,-1][i]}
 }));
 const [a,b,c,d]=cast;
 Object.assign(a,{x:91.61,z:-252.46});Object.assign(b,{x:93.01,z:-253.11});
 Object.assign(c,{x:102.78,z:-250.04});d.delivery=bread;
 const pair=(p,q,yaw,talk,listen,greet,focus=1)=>{
   p.yaw=yaw;
   const r=p.social;
   r.voice=talk;r.listen=listen;r.hello=greet;r.attend=focus;
   r.heading=delta(yaw,atan2(q.x-p.x,q.z-p.z));
   r.other=q.id;r.range=Math.hypot(q.x-p.x,q.z-p.z);
   r.otherFemale=q.style%2===0;
   r.aside=0;
 };
 const tables=teaTables(scene,cast,pair);
 const appointment=visit(scene,c,d,pair);
 const tick=(t,camera,playing)=>{
   bread.bag.visible=false;
   tables(t,camera);
   const w=(t+1.72)%13.83;
   const she=windowed(w,.22,3.57)+windowed(w,8.13,10.72),he=windowed(w,3.81,7.96)+windowed(w,11.03,13.71);
   pair(a,b,1.709+.069*sin(t*.564),she,he,0);
   pair(b,a,-1.011+.073*cos(t*.484),he,she,0);
   // She nods towards the windows. A beat later he follows her glance.
   const seats=(t+1.72)%27.66;
   a.social.aside=windowed(seats,8.51,10.216,.54)*.44;
   b.social.aside=windowed(seats,9.291,11.46,.59)*-.84;
   appointment(t,camera,playing)
 };
 tick(0,{position:{x:0,y:0,z:0}},false);
 return tick;
}

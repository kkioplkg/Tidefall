import * as T from 'three';
import {Hull} from './vehicles-material.js';

// Local axes are right, up and towards the customer. Several thousand
// machined pieces share this geometry and a small table of pivot transforms.
export const pi=Math.PI,tau=2*pi,S=[-1,1],clamp=u=>Math.max(0,Math.min(1,u));
export const satin=1,metal=2,wood=3,enamel=4,velvet=5,floor=6,print=7,glass=8,moon=9;
export const ink=0x151826,night=0x14243b,bole=0x502b30,oak=0x895040,rosewood=0x5f3034,
 bronze=0xa76742,brass=0xdba34d,gilt=0xf7c873,steel=0x9eb7c5,pewter=0x46546b,
 jade=0x236077,carmine=0xa52d48,opal=0x87dbf1,snow=0xffedc4,ivory=0xddd1b2,leather=0x793b38;
const round=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i*tau/n,i));
export class Casting extends Hull{
 constructor(){super();this.transfers=[];}
 // Material IDs 10 and above represent fixed light levels. Higher groups
 // have independent intensity curves, all in one draw call.
 lamp(c,k,fn){
   const old=this.move;this.move=[old[0],c,k];fn();this.move=old;
 }
 part(id,fn){
   const old=this.move;this.move=[id,old[1],old[2]];fn();this.move=old;
 }
 band(x,y,z,r0,r1,d,col,kind=metal,n=48){
   const k=d*.5;
   this.turn(x,y,z,[[r0,-k],[r1,-k],[r1,k],[r0,k],[r0,-k]],col,kind,n);
 }
 turn(x,y,z,profile,col,kind=metal,n=36,axis='z'){
   this.skin(round(n,a=>profile.map(([r,d])=>axis==='z'?[x+r*Math.cos(a),y+r*Math.sin(a),z+d]:
     axis==='y'?[x+r*Math.cos(a),y+d,z+r*Math.sin(a)]:[x+d,y+r*Math.sin(a),z+r*Math.cos(a)])),col,kind);
 }
 cylinder(x,y,z,r,d,col,kind=metal,n=16,axis='y'){
   const ends=S.map(s=>s*d*.5);
   const rows=round(n,a=>ends.map(v=>axis==='z'?[x+r*Math.cos(a),y+r*Math.sin(a),z+v]:
     axis==='y'?[x+r*Math.cos(a),y+v,z+r*Math.sin(a)]:[x+v,y+r*Math.sin(a),z+r*Math.cos(a)]));
   this.skin(rows,col,kind);
   // Detach flat end caps so highlights don't leak from the curved barrel.
   // A fan over the rim needs no duplicate, degenerate centre triangles.
   for(let j=0;j<2;j++){
     const start=this.v.length/3;
     for(let k=0;k<n;k++){
       const i=this.point(rows[k][j],col,kind);
       if(k>1)this.f.push(start,i-1,i);
     }
   }
 }
 disk(x,y,z,r,d,c,k=metal,n=24){this.cylinder(x,y,z,r,d,c,k,n,'z')}
 sphere(x,y,z,r,c,k=metal,n=18,sy=1,sz=1){
   const m=Math.max(6,Math.floor(n*.5));
   this.skin(round(n,a=>Array.from({length:m+1},(_,i)=>{
     const b=pi*(i/m-.5),w=r*Math.cos(b);
     return [x+w*Math.cos(a),y+sy*r*Math.sin(b),z+sz*w*Math.sin(a)];
   })),c,k);
 }
 ring(x,y,z,r,b,c,k=metal,n=48,m=6,axis='z'){
   this.turn(x,y,z,round(m,t=>[r+b*Math.cos(t),b*Math.sin(t)]),c,k,n,axis);
 }
 arc(x,y,z,r,b,start,end,c,k=metal,n=23){
   this.skin(Array.from({length:n+1},(_,i)=>{
      const a=start+(end-start)*i/n;
      return round(5,t=>[x+(r+b*Math.cos(t))*Math.cos(a),y+(r+b*Math.cos(t))*Math.sin(a),z+b*Math.sin(t)]);
   }),c,k);
 }
 // Hard arrises for rectangular spokes and separate bevels on the rims.
 segment(a,b,z,width,d,c,k=metal,w2=width){
   const u=b[0]-a[0],v=b[1]-a[1],l=.5/Math.max(.00001,Math.hypot(u,v));
   const p=(m,q,f)=>[m[0]+v*l*q,m[1]-u*l*q,z+f*d*.5];
   const corners=f=>[p(a,width,f),p(b,w2,f),p(b,-w2,f),p(a,-width,f)];
   const lo=corners(-1),hi=corners(1);
   this.q(...hi,c,k);this.q(...lo,c,k);
   for(let j=0;j<4;j++){const m=(j+1)%4;this.q(lo[j],hi[j],hi[m],lo[m],c,k)}
 }
 radial(x,y,z,a,r0,r1,w,d,c,k=metal,w2=w){
   const p=r=>[x+r*Math.cos(a),y+r*Math.sin(a)];
   this.segment(p(r0),p(r1),z,w,d,c,k,w2);
 }
 label(...args){this.transfers.push(args)}
 transfer(id,x,y,z,w,h,strength=1,angle=0){
   const [left,top,width,height]=area(id),q=(u,v)=>[x+(u-.5)*w*Math.cos(angle),y+(v-.5)*h,z-(u-.5)*w*Math.sin(angle)];
   const i=this.v.length/3;
   for(let [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
     this.point(q(u,v),[strength,strength,strength],print,(left+1+u*(width-2))/2048,1-(top+1+(1-v)*(height-2))/2048);
   }
   this.f.push(i,i+1,i+2,i,i+2,i+3);
 }
}
function area(i){
 if(i===0)return [0,0,1152,1152];
 if(i===1)return [1152,0,896,896];
 if(i===2)return [1152,896,896,256];
 const j=i-3;return [1024*(j%2),1152+224*Math.floor(j*.5),1024,224];
}
function printing(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=2048;
 const ctx=canvas.getContext('2d');
 const gold='#f4c878',white='#ffe8bd',ink='#141b2a',blue='#80d0ee',dim='#ab8157';
 function text(s,x,y,size,c=white,font='Georgia, serif',max=900){
   ctx.fillStyle=c;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=size+'px '+font;ctx.fillText(s,x,y,max);
 }
 function line(points,col,w=2){
   ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();for(let p of points)ctx.lineTo(...p);ctx.stroke();
 }
 function arc(x,y,r,c,w=2,a=0,b=tau){
   ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.stroke();
 }
 function dot(x,y,r,c){
   ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
 }
 function tile(i,draw){
   const [x,y,w,h]=area(i);
   ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();draw(w,h);ctx.restore();
 }
 tile(0,()=>{
   // Open dial. Only numerals, the enamel transfer and the fine engraved
   // graduation are ink. The wheels can be seen through its centre.
   ctx.translate(576,576);
   for(let [r,k] of [[546,1.2],[484,2],[478,1],[413,2],[407,1.4]])arc(0,0,r,dim,k);
   for(let j=0;j<300;j++){
     const a=tau*j/300,cs=Math.cos(a),sn=Math.sin(a),r=j%5===0?522:533;
     line([[r*cs,r*sn],[541*cs,541*sn]],j%5===0?white:dim,j%5===0?1.9:.96);
   }
   const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
   for(let j=0;j<12;j++){
     const a=tau*j/12;
     ctx.save();ctx.rotate(a);
     text(numerals[j],0,-442,56,white,'Georgia, serif',109);
     text(String(j===0?60:j*5).padStart(2,'0'),62,-499,18,blue,'Consolas');
     ctx.restore();
   }
   text('E P O C H',0,-277,37,white);
   text('C H R O N O M E T R Y',0,-248,15,blue,'Bahnschrift');
   for(let s of S){
     line([[s*86,-278],[s*133,-278]],gold,2);
     dot(s*142,-278,3,gold);
   }
   // Engrave the tidal scale below the centre, away from the nameplate.
   for(let j=-15;j<=15;j++){
     const a=j*.069;
     ctx.save();ctx.rotate(a);
     line([[0,173],[0,j%5===0?194:182]],j%5?dim:gold,j%5?1.4:3);
     ctx.restore();
   }
   arc(0,0,201,dim,1.8,.527,pi-.527);
   text('T I D E    /    0 1',0,137,18,white,'Bahnschrift');
   text('L W',-111,98,17,blue,'Bahnschrift');
   text('H W',111,98,17,blue,'Bahnschrift');
 });
 tile(1,(w,h)=>{
   const x=w*.5,y=h*.5;
   for(let [r,k] of [[397,5],[382,3],[319,4],[209,2],[135,2]])arc(x,y,r,dim,k);
   for(let i=0;i<120;i++){
     const a=tau*i/120;
     ctx.save();ctx.translate(x,y);ctx.rotate(a);
     line([[0,-381],[0,i%10===0?-326:i%5===0?-346:-365]],i%10?dim:white,i%10?4:10);ctx.restore();
   }
   for(let j=0;j<12;j++){
     const a=tau*j/12;
     text(String(j||12),x+268*Math.sin(a),y-268*Math.cos(a),78,white);
   }
   text('E P O C H',x,y-114,36,blue);
   text('M A R I N E',x,y+114,21,white,'Bahnschrift');
 });
 const plates=[
   ['E C L I P S E     /     Nº  01','L U N I S O L A R     ·     T I D A L   E S T U A R Y'],
   ['THE    TIDEMAKER','E P O C H     ·     A S T R O N O M I C A L    C L O C K'],
   ['ESCAPEMENT','3 0   T E E T H     /     A N C H O R'],
   ['THE    CARILLON','F O U R    B E L L S     /     E I G H T    S T R I K E S'],
   ['GOLDEN    MERIDIAN','T I D A L     R E G U L A T O R     ·     0 1'],
   ['E P O C H','R E P A I R     A N D     R E S T O R A T I O N'],
   ['OBSERVATIONS','H A R B O R    ·    V O L U M E    X I'],
   ['NADIR','D E P A R T U R E S'],
   ['LUNAR','E A S T     /     0 4']
 ];
 for(let [i,[title,subtitle]] of plates.entries())tile(i+2,(w,h)=>{
   ctx.fillStyle=i===0?'#39251c':ink;ctx.fillRect(0,0,w,h);
   ctx.lineWidth=3;ctx.strokeStyle=dim;ctx.strokeRect(12,12,w-24,h-24);
   for(let x of [28,w-28])for(let y of [28,h-28])dot(x,y,4,gold);
   text(title,w*.5,h*.389,Math.floor(h*.353),white,'Georgia, serif',w*.866);
   text(subtitle,w*.5,h*.761,Math.floor(h*.121),i%2?blue:gold,'Bahnschrift, Arial',w*.826);
 });
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}


const vertex=`
 attribute vec4 tintSlot;
 attribute vec3 mechanism;
 uniform mat4 pivots[48];
 varying vec3 n,p,eye;
 varying vec4 paint;
 varying vec2 light;
 void main(){
   mat4 u=pivots[int(mechanism.x+.5)];
   p=(u*vec4(position,1.)).xyz;
   n=mat3(u)*normal;
   eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
   paint=tintSlot;light=mechanism.yz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }
`;
const fragment=`
 varying vec3 n,p,eye;
 varying vec4 paint;
 varying vec2 light;
 uniform sampler2D grain;
 uniform vec4 eventLight,notes;
 uniform float age;
 float spot(vec2 d){return 1./(1.+dot(d,d));}
 float ridge(float a,float b){return 1.-smoothstep(0.,b,abs(a));}
 float strip(float c,float w){return max(0.,1.-abs(c)/w);}
 vec3 stageLight(vec3 color){
   int channel=int(light.x+.5);
   float i=light.y;
   if(channel==1){
     float wave=.5+.5*cos(i-age*2.46);
     return mix(color*.153,mix(vec3(.015,.395,.88),color,wave*wave)*1.49,eventLight.x);
   }
   if(channel==2){
     float k=fract(i-age*.162);
     return color*(.125+eventLight.x*(.58+4.*(1.-smoothstep(0.,.18,k))));
   }
   if(channel==3)return color*(.13+notes[int(i+.5)]*2.52);
   if(channel==4)return color*(.191+smoothstep(i,i+.25,eventLight.z)*1.48);
   if(channel==5)return color*(.36+eventLight.x*(.63+eventLight.w*1.3));
   if(channel==6)return color*(1.-eventLight.x*.73);
   if(channel==7)return color*(.084+.85*eventLight.x*(.59+.41*cos(i+age*3.15))+.36*eventLight.w);
   if(channel==8)return color*(.22+smoothstep(9.931,10.08,age)*eventLight.z*(1.2+eventLight.w*1.73));
   return color;
 }
 void main(){
   int slot=int(paint.w+.0001);
   vec3 base=paint.rgb;
   if(slot>=10){
     gl_FragColor=vec4(stageLight(base*(paint.w-10.)),1.);return;
   }
   vec3 v=normalize(eye-p);
   vec3 N=normalize(n);
   if(dot(v,N)<0.)N=-N;
   vec3 r=reflect(-v,N);
   float rim=pow(1.-max(0.,dot(v,N)),3.);
   vec2 q=vec2(abs(p.x),p.z);
   vec3 lit=vec3(1.,.675,.357);
   vec3 evening=vec3(.16,.46,.95);
   vec3 k=normalize(vec3(-1.8,4.43,-4.74)-p);
   float dl=max(.0,dot(k,N));
   vec3 b=normalize(vec3(1.9,2.77,-5.93)-p);
   float db=max(.0,dot(b,N));
   float nearClock=spot((q-vec2(.44,-6.84))*vec2(.3,.5));
   float warm=spot((q-vec2(6.594,-5.06))*1.49);
   float front=spot((q-vec2(5.91,-.95))*vec2(.35,1.2));
   float back=spot((q-vec2(7.48,-8.23))*vec2(.52,1.4));
   vec3 fill=vec3(.135,.138,.24)+evening*(.33*front+.15*smoothstep(-5.,-.6,p.z));
   fill+=lit*(.38+.54*dl)*nearClock+vec3(.155,.188,.237)*db;
   fill+=lit*(warm*1.24+.52*front+.96*back);
   fill*=1.-.38*eventLight.x;
   fill+=nearClock*evening*eventLight.x*(.41+eventLight.w*.64);
   float halo=spot(vec2((q.x-2.69)*2.4,(q.y+6.889)*4.5));
   float pulse=spot((p.xy-vec2(0.,2.48))*1.64);
   fill+=halo*evening*(.238+.58*eventLight.x);
   fill+=pulse*lit*(.38+eventLight.w);
   if(q.x>1.64&&q.x<3.59&&p.z< -6.127){
     vec2 litBells=vec2(q.x-2.685,p.y-2.38);
     float ring=dot(notes,vec4(spot((litBells-vec2(-.416,.638))*5.1),
       spot((litBells-vec2(.416,.638))*5.1),spot((litBells-vec2(-.416,-.768))*5.1),
       spot((litBells-vec2(.416,-.768))*5.1)));
     fill+=mix(evening,lit,step(0.,p.x))*ring*1.24;
   }
   // Shadows in the shelf reveals and the downlight pool over each mat.
   if(p.z< -8.151&&q.x>4.04){
     vec2 shelf=abs(fract(vec2((q.x-4.084)/1.814,(p.y-1.144)/1.352))-.5);
     fill*=1.-.72*smoothstep(.307,.523,max(shelf.x,shelf.y));
   }
   if(abs(p.y-.915)<.075&&q.x>4.434&&q.x<9.04&&abs(p.z+5.14)<.54){
     fill*=.65+1.31*spot((vec2(q.x,p.z)-vec2(7.724,-5.11))*4.701);
     if(p.y<.924)fill*=1.-.56*ridge(p.z+5.077,.202)*ridge(max(.0,abs(q.x-6.771)-.697),.241);
   }
   fill*=.54+.46*smoothstep(.03,.69,p.y);
   float speck=texture2D(grain,(p.xy+p.z*vec2(.7,.4))*.84).r-.5;
   vec3 outColor=fill*base;
   if(slot==2){
     // Brushed brass and steel: separate ceiling soft box, horizon and
     // counter reflections. Highlights follow the viewer and rotating bevels.
     float soft=pow(max(0.,dot(r,k)),32.)*2.11+pow(max(0.,dot(r,b)),46.);
     float bars=strip(r.y-.46,.072)*.74+strip(r.y+.35,.038)*.43+
       strip(r.x+.59,.081)*1.16+strip(r.x-.77,.066)*.49;
     vec3 shine=lit*(.072+.75*bars)+evening*(.084+.76*strip(r.x-.36,.046))+
       vec3(1.,.97,.88)*soft;
     float sheen=.68+.28*smoothstep(-.6,.53,r.y);
     float edge=strip(dot(r,vec3(.74,.67,0.))+.26,.039);
     outColor=.531*outColor+(base*.82+.061)*shine*sheen+rim*(.31*base+.033)+edge*(.068+.26*base);
     if(halo>.023)outColor+=evening*halo*(.48*bars+.13*rim+.09*eventLight.x);
     if(p.z< -6.62&&p.z> -7.3&&q.x>1.9&&q.x<3.53&&p.y>1.132&&p.y<3.242)
       outColor*=.72+.26*max(.0,N.y)+.28*strip(r.x-.131,.099);
     outColor*=1.+speck*.18;
   }else if(slot==3){
     vec3 axis=abs(N.y)>.68?vec3(p.x,p.z,p.y):p;
     vec2 wood=vec2(axis.x+.26*axis.z,axis.y+.28*axis.z);
     if(abs(N.x)>.7)wood=p.yz;
     float wave=texture2D(grain,wood*vec2(.009,.12)).r;
     float vein=texture2D(grain,wood*vec2(.042,.315)+wave*.004).r;
     outColor*=.68+.39*wave+.42*vein+.14*speck;
     outColor+=lit*.078*pow(max(.0,dot(r,k)),32.)+rim*.061;
   }else if(slot==4||slot==9){
     float h=pow(max(0.,dot(r,k)),83.)+pow(max(0.,dot(r,b)),132.)*.51;
     outColor+=evening*.059*strip(r.x+.59,.084)+lit*.32*h+rim*vec3(.16,.216,.259);
     if(p.z< -7.037&&q.x<1.585){
       float d=length(p.xy-vec2(0.,2.48));
       outColor+=evening*ridge(d-.997,.361)*(.023+.068*eventLight.x);
       outColor*=.74+.28*smoothstep(.121,1.073,d);
     }
     if(slot==9)outColor+=base*max(.0,dot(N,normalize(vec3(-1.9,.77,.67))))*.84;
   }else if(slot==5){
     outColor*=.48+.25*speck;outColor+=.25*base*rim;
   }else if(slot==6){
     vec2 f=p.xz;
     vec2 cells=abs(fract(f*vec2(.79,1.58))-.5);
     float seam=smoothstep(.49,.499,max(cells.x,cells.y));
     float cloud=texture2D(grain,f*.136).r;
     outColor=base*(.376+cloud*.293+speck*.12)*(1.-seam*.47);
     outColor+=lit*(.013*front+.039*back+.027*warm)+evening*.012*smoothstep(-4.,-.1,p.z);
     // Soft reflected clock and pendants on the dressed marble.
     if(r.z<-.01){
       vec2 hit=p.xy+r.xy*((-6.91-p.z)/r.z);
       hit.y+=speck*.13;
       float radius=length(hit-vec2(0.,2.48));
       float arc=ridge(radius-1.57,.133)+.64*ridge(radius-.984,.128);
       float spread=ridge(abs(hit.x)-2.685,.523)*ridge(hit.y-2.58,2.);
       outColor+=(lit*(arc*.096+spread*.058)+evening*(eventLight.x+.14)*.14*
          ridge(radius-1.44,.31))*smoothstep(-6.8,-5.84,p.z);
     }
     outColor+=lit*(.033+.048*eventLight.x)*nearClock;
     outColor*=1.-.81*ridge(q.y+5.19,.79)*ridge(max(0.,abs(q.x-6.5)-1.48),1.16);
     outColor*=1.-.79*ridge(q.y+6.44,.73)*ridge(max(0.,q.x-3.76),.38);
   }else outColor*=1.+speck*.073;
   gl_FragColor=vec4(outColor,1.);
 }
`;
export function atelier(scene,map){
 const root=new T.Group();
 root.position.set(-208,4.6,-411.5);root.rotation.y=pi;
 root.name='EPOCH · The Tidemaker';root.userData.animated=true;scene.add(root);
 const pivots=Array.from({length:48},()=>new T.Matrix4()),eventLight=new T.Vector4(),notes=new T.Vector4();
 const uniforms={pivots:{value:pivots},marks:{value:printing()},grain:{value:map},
   eventLight:{value:eventLight},notes:{value:notes},age:{value:0}};
 const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,
   side:T.DoubleSide,uniforms});
 // Isolating the handful of alpha-tested enamel transfers allows early
 // depth rejection on all of the other pieces, including nested rings.
 const decals=new Map();
 const labelMaterial=new T.ShaderMaterial({
   uniforms:{marks:uniforms.marks},side:T.DoubleSide,
   vertexShader:`
     attribute vec4 tintSlot;
     varying float intensity;
     varying vec2 tile;
     void main(){
       intensity=tintSlot.x;tile=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
   fragmentShader:`
     uniform sampler2D marks;
     varying float intensity;
     varying vec2 tile;
     void main(){
       vec4 mark=texture2D(marks,tile);
       if(mark.a<.044)discard;
       vec3 ink=mark.a<.97?sqrt(mark.rgb)*(.61+.39*mark.a):mark.rgb;
       gl_FragColor=vec4(ink*intensity,1.);
     }`
 });
 let count=0;
 const pivot=(x,y)=>{
   const id=++count,m=pivots[id];
   if(!m)throw Error('EPOCH pivot capacity exceeded');
   const set=(angle,dx=0,dy=0,dz=0)=>{
     const c=Math.cos(angle),s=Math.sin(angle);
     m.makeRotationZ(angle).setPosition(x+dx-x*c+y*s,y+dy-y*c-x*s,dz);
   };
   set.id=id;return set;
 };
 const batch=(h,name,range=73,order=0,finish=material)=>{
   if(h.transfers.length){
     if(!decals.has(range))decals.set(range,new Casting());
     for(const args of h.transfers)decals.get(range).transfer(...args);
   }
   const obj=new T.Mesh(h.bake(),finish);obj.name=name;obj.userData.range=range;
   obj.renderOrder=order;
   obj.geometry.boundingSphere.radius+=1.2;
   root.add(obj);return obj;
 };
 const seal=()=>{
   for(const [range,h] of decals)batch(h,'EPOCH · Dial transfers / '+range,range,.9,labelMaterial);
   decals.clear();
 };
 function visible(camera,age){
   const p=camera.position;
   const d=Math.hypot(p.x+208,p.z+406.7,p.y-6.67);
   root.visible=d<73&&p.y<20.5&&p.z< -401.51&&!(p.z> -411.21&&Math.abs(p.x+208)>12.22);
   if(!root.visible)return false;
   root.renderOrder=d<12?-.17:0;
   for(const o of root.children)o.visible=d<o.userData.range;
   uniforms.age.value=age;
   return true;
 }
 return {root,pivot,batch,seal,eventLight,notes,visible};
}


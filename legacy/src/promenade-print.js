import * as T from 'three';
import {ink} from './lettering.js';
import {random} from './sky.js';

// A screen-printing sheet shared by both waterfront stalls. Everything on
// the sheet is drawn offline in the scene's coordinate system, including
// miniature postcard interpretations of the city.
export function promenadePrint(root){
 const sheet=document.createElement('canvas');sheet.width=sheet.height=2048;
 const c=sheet.getContext('2d'),rng=random(618);
 const areas={},pos=[],uv=[],col=[],ids=[];
 const pale='#ffedcb',gold='#fbb15f',inkBlue='#192039',peach='#fe876a',green='#10383b',jade='#76e7cf';
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const disk=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 const frame=(x,y,w,h,t,color)=>{c.strokeStyle=color;c.lineWidth=t;c.strokeRect(x,y,w,h)};
 function strokes(d,t,color){
   c.strokeStyle=color;c.lineJoin='round';c.lineCap='round';c.lineWidth=t;c.stroke(new Path2D(d));
 }
 const text=(s,x,y,h,color,width,face='narrow',tracking=6)=>ink(c,face,s,x,y,h,color,width,tracking);
 function area(name,x,y,w,h,fill,fn){
   areas[name]=[x,y,w,h];c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();
   if(fill)rect(0,0,w,h,fill);fn(w,h);
   if(fill)for(let j=0;j<w*h/164;j++)rect(rng()*w,rng()*h,1+rng()*3,.7,rng()<.48?'#00021923':'#ffffff2c');
   c.restore();
 }
 function shell(x,y,r,tone,bg){
   c.save();c.translate(x,y);c.scale(r,r);c.fillStyle=tone;
   c.beginPath();c.moveTo(-.19,.65);c.bezierCurveTo(-1.45,-.42,-.67,-.97,-.43,-.74);
   c.bezierCurveTo(-.24,-1.11,.21,-1.08,.4,-.77);c.bezierCurveTo(.82,-.94,1.24,-.18,.16,.65);
   c.closePath();c.fill();
   for(let j=-3;j<=3;j++){
     const a=j*.267;c.strokeStyle=bg;c.lineWidth=.048;c.beginPath();c.moveTo(0,.53);c.lineTo(Math.sin(a)*1.42,.47-1.44*Math.cos(a));c.stroke();
   }
   disk(0,.47,.23,bg);disk(0,.47,.16,tone);c.restore();
 }
 area('nacre',6,6,1192,295,green,(w,h)=>{
   frame(8,8,w-16,h-16,3,gold);
   // A hand-authored continuous copperplate wordmark, with a second pass
   // to thicken only the downstrokes.
   c.save();c.translate(79,17);c.transform(1.21,-.042,0,.95,0,23);
   const path='M 24 212 C 81 245 145 147 172 46 C 180 11 155 25 147 72 C 144 130 146 177 178 207 C 202 227 229 110 274 49 C 306 5 364 3 361 35 C 359 60 321 77 296 57 M 22 151 C -2 115 27 34 111 50 C 167 60 155 221 182 208 M 206 186 C 278 87 307 112 281 132 C 247 101 210 214 248 205 Q 263 204 291 126 C 252 238 309 202 349 153 C 389 103 400 124 380 144 C 398 83 322 146 330 183 C 337 226 420 165 431 120 Q 431 106 414 119 Q 407 132 452 127 C 401 202 447 214 480 159 C 515 100 563 123 526 149 Q 508 164 477 163 C 472 234 543 167 594 133';
   strokes(path,17,'#c56e45');strokes(path,9,pale);
   strokes('M 141 67 Q 155 176 179 202 M 288 126 Q 269 181 279 192 M 350 137 Q 327 162 334 192 M 502 134 Q 481 146 481 181',14,pale);
   strokes('M 109 241 C 246 193 454 248 610 192 M 352 238 C 398 223 575 221 611 202',5,gold);
   c.restore();
   rect(869,62,2,166,gold);shell(1019,113,61,pale,green);
   text('NIGHT BAR',1017,209,24,gold,216,'mono',12);
 });
 area('moon',6,309,1192,249,inkBlue,(w,h)=>{
   frame(8,8,w-16,h-16,3,'#8684ad');disk(121,119,76,pale);disk(146,92,68,inkBlue);
   for(const [x,y,r] of [[170,124,8],[63,43,4],[201,56,9],[123,78,5],[141,151,4]])disk(x,y,r,gold);
   ink(c,'brush','Paper Moon',668,107,132,pale,821,6,{slant:.12});
   strokes('M 236 199 Q 531 162 748 194',4,peach);
   text('PRINTS + STEMS',933,198,22,jade,349,'mono',4);
 });
 area('menu',1211,6,826,1036,'#142829',(w,h)=>{
   frame(19,19,w-38,h-38,3,'#a98554');frame(31,31,w-62,h-62,1,'#3a6764');
   shell(105,119,48,gold,'#142829');
   text('THE NIGHT SHIFT',474,110,63,pale,556,'narrow',4);
   text('BREWED TO ORDER',456,183,23,jade,511,'mono',9);
   rect(78,228,660,2,gold);
   ['Amber Latte','Night Mocha','Mint Cocoa'].forEach((s,j)=>{
      const y=309+j*193,hue=[gold,peach,jade][j];
      text('0'+(j+1),117,y,47,hue,74,'mono');
      ink(c,'brush',s,465,y,67,pale,539,3,{slant:.1});
      text(['MAPLE   /   SEA SALT','DARK CACAO   /   CHERRY','FRESH MINT   /   OAT'][j],459,y+74,23,hue,533,'mono',5);
      rect(77,y+111,661,1,'#896644');
   });
   text('AFTERGLOW',412,893,56,gold,616,'arcade',7);
   text('SOUTH QUAY    +    20  06',414,962,22,pale,548,'mono',10);
 });
 area('seal',8,571,494,494,null,()=>{
   disk(247,247,241,gold);disk(247,247,230,green);disk(247,247,209,pale);disk(247,247,203,green);
   shell(247,210,124,pale,green);text('NACRE',247,363,42,gold,265,'narrow',10);
 });
 area('window',517,573,322,315,green,()=>{
   frame(9,9,304,297,3,gold);text('PICK',161,96,72,pale,243);text('UP',161,203,84,gold,178);
   rect(44,270,223,5,jade);
 });
 area('dial',846,573,345,201,'#091725',()=>{
   text('09 BAR',173,64,54,jade,270,'mono',6);text('93 C   /   READY',173,140,23,pale,277,'mono',5);
   for(let i=0;i<15;i++)rect(34+i*19,171,12,7,i<9?gold:'#345456');
 });
 area('buy',846,784,345,283,inkBlue,()=>{
   frame(9,9,327,265,3,pale);text('YOUR',173,65,47,peach,230);text('PHOTO',173,134,57,pale,260);
   text('ON PAPER',173,217,38,jade,261);
 });
 area('small',517,900,322,171,green,()=>{
   frame(8,8,306,155,3,gold);text('OPEN',160,84,88,pale,257,'narrow',12);
 });
 for(let j=0;j<8;j++)area('print'+j,7+(j%4)*510,1082+Math.floor(j/4)*376,502,366,'#f8e4cb',(w,h)=>{
   c.save();c.beginPath();c.rect(15,15,w-30,h-72);c.clip();
   const palette=[
    ['#142b4a','#9e5586','#edb067'],['#0a3043','#417c8e','#fee4aa'],['#302755','#da6978','#ffdfb6'],['#163451','#245b67','#79f1cb'],
    ['#32213f','#973963','#e3a15b'],['#142c40','#32618e','#c1e5ec'],['#263060','#66508f','#fdc977'],['#281a49','#b76082','#fbc1aa']
   ][j];
   const [a,b,d]=palette;
   const s=c.createLinearGradient(0,0,0,289);s.addColorStop(0,a);s.addColorStop(.73,b);s.addColorStop(1,d);
   rect(0,0,w,h,s);disk(j%2?173:334,99,60+j*4,d);
   c.save();c.translate(j%2?173:334,99);c.rotate(-.31);
   for(const offset of [-5,0,8])rect(-146,offset,300,2,pale);
   c.restore();
   for(let k=0;k<57;k++)disk(15+465*rng(),rng()*147,1.7*rng(),pale);
   for(let k=0;k<38;k++){
     const x=13+k*13,y=134+rng()*77;
     rect(x,y,14,232-y,a);
     for(let i=0;i<3;i++)rect(x+3,y+4+i*11,3,4,rng()<.5?a:d);
   }
   rect(12,221,475,91,a);
   for(let i=0;i<80;i++)rect(15+rng()*448,224+rng()*77,rng()*49,1+rng()*3,rng()<.3?d:b);
   if(j%3===0){
     for(let i=0;i<5;i++){
       const x=203+i*23,y=53+Math.abs(i-2)*32;
       rect(x,y,21,219-y,a);rect(x+7,y-17,4,17,d);
       for(let l=0;l<4;l++)rect(x+3+l*4,y+4,1.75,195-y,d);
     }
   }else if(j%3===1){
     c.beginPath();c.arc(292,162,90,0,Math.PI*2);c.strokeStyle=d;c.lineWidth=11;c.stroke();
     strokes('M 12 216 L 490 189 M 127 211 L 127 265 M 427 193 L 427 257',11,a);
   }else{
     strokes('M 0 124 Q 200 250 520 155 M 0 131 Q 200 257 520 162',3,a);
     for(let k=0;k<17;k++)disk(22+k*29,136+k*14-k*k*.742,5.7,d);
   }
   c.restore();
   text(['MERIDIAN','LUNAR ARC','AFTERGLOW','TIDEFALL','NADIR','SOUTH QUAY','BLUE HOUR','ORBIT'][j],225,331,23,'#372640',363,'mono',10);
   disk(450,332,10,'#b75362');
 });
 area('ticket',7,1838,670,198,'#ffe5b5',()=>{
   text('PAPER MOON',330,67,62,inkBlue,578,'narrow',6);
   text('ONE PRINT   /   ONE MEMORY',332,146,22,'#824637',565,'mono',6);
 });
 area('box',690,1838,406,198,'#673e34',()=>{
   text('PACIFIC',205,76,64,pale,343);text('ROAST  N  4',206,149,21,gold,301,'mono',3);
 });
 area('sign',1105,1838,916,198,green,()=>{
   frame(10,10,895,178,3,gold);text('N A C R E',462,77,68,pale,708,'narrow',10);text('QUAY  /  09',462,151,25,gold,398,'mono',7);
 });
 const rotation=new T.Euler(),v=new T.Vector3();
 function panel(name,x,y,z,w,h,yaw=Math.PI,pitch=0,roll=0,gain=1){
   const first=pos.length/3,[u,l,d,a]=areas[name];
   rotation.set(pitch,yaw,roll,'YXZ');
   for(const [i,j] of [[0,0],[1,0],[1,1],[0,1]]){
     v.set((i-.5)*w,(j-.5)*h,0).applyEuler(rotation);
     pos.push(x+v.x,y+v.y,z+v.z);col.push(gain,gain,gain);
     uv.push((u+1+i*(d-2))/2048,1-(l+1+(1-j)*(a-2))/2048);
   }
   ids.push(first,first+1,first+2,first,first+2,first+3);
 }
 function finish(){
   const tex=new T.CanvasTexture(sheet);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
   const geo=new T.BufferGeometry();geo.setIndex(ids);
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
   const mat=new T.MeshBasicMaterial({map:tex,alphaTest:.42,vertexColors:true,side:T.DoubleSide});
   const mesh=new T.Mesh(geo,mat);mesh.name='Letterpress · cart graphics';root.add(mesh);
 }
 return {panel,finish};
}

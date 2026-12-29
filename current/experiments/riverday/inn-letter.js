// The words, stamp and fibre drawing are the original in legacy/src/aurora-letter.js.
// A print faces up until the card is turned over on the table.
import * as T from 'three';

export const note=['外婆，','你叫了一辈子的新港，','从我记事起，就叫旧港了。','我明早去星港。','今晚，还是老地方。'];

function stationery(){
 const c=document.createElement('canvas');c.width=1590;c.height=1052;
 const p=c.getContext('2d'),tau=2*Math.PI;
 const rule=(x,y,l,color='#96754d',w=1.6)=>{p.fillStyle=color;p.fillRect(x,y,l,w)};
 function dot(x,y,r,line,fill,w=3){
   p.beginPath();p.arc(x,y,r,0,tau);
   if(fill){p.fillStyle=fill;p.fill()}
   if(line){p.lineWidth=w;p.strokeStyle=line;p.stroke()}
 }
 const field=p.createLinearGradient(140,170,1482,1040);
 field.addColorStop(0,'#f9efdc');field.addColorStop(.31,'#fff8e6');field.addColorStop(1,'#eaddc5');
 p.fillStyle=field;p.fillRect(0,0,c.width,c.height);
 const ink='#305460',foil='#854023';
 const small=(s,x,y,w=28,color=foil,font='Georgia, serif')=>{
   p.font=w+'px '+font;p.fillStyle=color;p.fillText(s,x,y)
 };
 rule(82,117,900,foil,2);rule(82,126,900,foil,1);
 small('A U R O R A',84,90,37);
 small('·     O L D    F E R R Y    L A N D I N G',410,87,25);
 rule(1045,84,2,'#ba8863',879);
 rule(1053,84,1,'#ba8863',879);
 // A scalloped stamp: the profile of the bridge over Oros.
 p.save();p.translate(1361,212);p.rotate(.046);
 p.fillStyle='#fff9e8';p.fillRect(-126,-145,252,290);
 for(const i of [-1,1]){
   for(let y=-132;y<=132;y+=22)dot(i*126,y,6,null,'#efe3cf');
   for(let x=-121;x<=121;x+=22)dot(x,i*145,6,null,'#efe3cf')
 }
 p.fillStyle='#1b515e';p.fillRect(-112,-128,224,256);
 p.strokeStyle='#fff5d0';p.lineWidth=2;p.strokeRect(-104,-120,208,240);
 small('O  R  O  S',-64,-77,26,'#fff5d0');
 dot(13,-25,37,'#debc78','#efdba3');
 for(let l=0;l<7;l++){
   p.beginPath();p.ellipse(13,5,88,26+l*4,-.39,3.12,6.48);
   p.strokeStyle=l%3?'#f6d490':'#c48968';p.lineWidth=2.4;p.stroke()
 }
 dot(57,-51,9,'#ebc576','#8a3c27',1);
 p.fillStyle='#203442';p.fillRect(-96,44,192,66);
 rule(-98,43,196,'#ddad6a',3);rule(-80,48,160,'#ddad6a',1);
 for(let i=-1;i<=1;i++){
   p.beginPath();p.arc(60*i,78,25,Math.PI,2*Math.PI);p.lineWidth=3;p.strokeStyle='#fee6ba';p.stroke()
 }
 small('T I D E F A L L',-75,105,19,'#fff0c5');
 p.restore();
 p.save();p.translate(1230,309);p.rotate(-.17);p.globalAlpha=.69;
 for(let i=0;i<4;i++){
    p.beginPath();p.moveTo(-123,i*14-18);
    for(let j=0;j<=7;j++)p.quadraticCurveTo(-123+j*44+22,(j%2?1:-1)*17+i*14-18,-123+(j+1)*44,i*14-18);
    p.lineWidth=3;p.strokeStyle='#534839';p.stroke()
 }
 dot(0,0,103,'#534839',null,4);dot(0,0,94,'#534839',null,2);
 small('PIER',-32,-38,21,'#534839');small('0 4',-20,65,25,'#534839');p.restore();
 rule(1116,553,388);rule(1116,723,388);rule(1116,893,388);
 small('R I V E R    P O S T',1120,969,22);
 let n=85283;
 const rand=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/(2**32)};
 function hand(line,x,y,size=63){
   p.font=size+'px "STKaiti","KaiTi","Kaiti SC","FangSong","Noto Serif SC",serif';
   p.fillStyle=p.strokeStyle='#081e26';p.lineWidth=3.38;p.lineJoin='round';
   for(const ch of line){
     p.save();p.translate(x,y+(rand()-.5)*5);p.rotate((rand()-.62)*.052);
     p.transform(.97+rand()*.04,0,-.072+rand()*.024,.988+rand()*.044,0,0);p.strokeText(ch,0,0);p.fillText(ch,0,0);p.restore();
     x+=size*(.995+.042*rand());y-=.78+rand()*.853
   }
 }
 hand(note[0],94,286,69);
 hand(note[1],152,451);hand(note[2],102,584);
 hand(note[3],154,785);hand(note[4],102,921);
 hand('河畔旅店',1131,521,57);hand('靠窗那桌',1131,692,57);
 p.globalAlpha=.21;
 for(let i=0;i<84000;i++){
   const x=rand()*1590,y=rand()*1052;
   p.fillStyle=rand()<.4?ink:'#e4bf8c';p.fillRect(x,y,.6+rand()*2.7,.45+rand()*.75)
 }
 const tex=new T.CanvasTexture(c);tex.anisotropy=8;return tex
}

const {PI,max,min,sin,cos,atan}=Math;
function print(){
 const c=document.createElement('canvas');c.width=630;c.height=410;
 const p=c.getContext('2d');
 p.fillStyle='#f1debd';p.fillRect(0,0,630,410);
 const sky=p.createLinearGradient(0,20,0,298);
 sky.addColorStop(0,'#184754');sky.addColorStop(.62,'#518e91');sky.addColorStop(1,'#efad65');
 p.fillStyle=sky;p.fillRect(22,20,586,311);
 p.fillStyle='#ffdf94';p.beginPath();p.arc(442,189,82,0,2*PI);p.fill();
 for(let i=0;i<2;i++){
    p.fillStyle=i?'#153842':'#29717c';
    for(let j=0;j<27;j++){
       const h=(176/(1+Math.abs(j-8))+(sin(12.12*j+i)+1.3)*23)/(1+i);
       p.fillRect(22+j*21,264-h,26,h+8)
    }
 }
 p.fillStyle='#447477';p.fillRect(22,271,586,61);
 p.fillStyle='#e7b872';
 for(let j=0;j<13;j++)p.fillRect(393+j*3+sin(j*2.74)*20,273+j*4.4,99-j*6,2.3);
 p.fillStyle='#183e40';p.fillRect(22,256,586,11);p.strokeStyle='#183e40';p.lineWidth=19;
 for(let j=0;j<5;j++){p.beginPath();p.arc(80+j*117,325,54,PI,2*PI);p.stroke()}
 p.fillStyle='#673824';p.font='23px Georgia,serif';p.fillText('A U R O R A   /   L I N N',26,381);
 p.font='italic 26px Georgia,serif';p.fillText('Old Harbour',458,381);
 return new T.CanvasTexture(c)
}
export function letter(q){
 const root=new T.Group(),pivot=new T.Group(),over=new T.Group(),p=q.p;
 p.scene.add(root);root.add(pivot);pivot.add(over);
 over.rotation.z=PI;
 const y=.763;
 root.position.set(...q.pt(-.138,y,-.161));
 root.rotation.y=q.F.a+PI+.126;
 const mesh=(parent,map)=>{
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const ob=new T.Mesh(new T.PlaneGeometry(.209,.136),new T.MeshBasicMaterial({map,color:0xf2e1c9}));
    ob.rotation.x=-PI/2;ob.position.y=.0019;
    parent.add(ob)
 };
 mesh(pivot,print());
 pivot.add(new T.Mesh(new T.BoxGeometry(.209,.003,.136),new T.MeshBasicMaterial({color:0xc69563})));
 let made=false,reading=false,phase=0;
 function show(open){
    reading=open;
    if(open&&!made){mesh(over,stationery());made=true}
    if(!open){phase=0;pivot.rotation.z=pivot.position.y=0}
 }
 function advance(dt){
    if(!reading)return;
    phase=min(1,phase+dt*1.53);
    const a=PI*phase*phase*(3-2*phase);
    pivot.rotation.z=a;pivot.position.y=.109*sin(a)
 }
 function view(){
    // The same card fills the frame in portrait and in landscape.
    const d=max(.179,.238/p.camera.aspect),a=root.rotation.y;
    const {x,y,z}=root.position;
    return {x:x+.028*sin(a),y:y+.389,z:z+.028*cos(a),a,b:-PI/2+atan(.028/.389),
       fov:atan(.5*d/.389)*360/PI,shift:0,near:.038}
 }
 root.visible=false;
 p.ticks.push(()=>{root.visible=p.camera.position.distanceToSquared(root.position)<21*21});
 return {show,advance,view,at:root.position,get phase(){return phase}}
}

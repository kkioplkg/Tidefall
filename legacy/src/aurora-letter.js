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
   p.fillStyle=p.strokeStyle='#102632';p.lineWidth=1.074;p.lineJoin='round';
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

export function foldedCard(parent,items,uniforms){
 const stock=items.get('rag'),front=items.get('card');
 const rest=.77439+.00288,axis=new T.Group(),swing=new T.Group();
 axis.position.set(.151,-1.546,rest);axis.rotation.z=-.218;
 parent.add(axis);axis.add(swing);axis.updateWorldMatrix(true,true);
 for(const obj of [stock,front])swing.attach(obj);
 const back=new T.Mesh(new T.PlaneGeometry(.209,.136),new T.ShaderMaterial({
   uniforms:{lamp:uniforms.lamp,walls:uniforms.walls,daylight:uniforms.daylight,letter:{value:null}},
   vertexShader:`varying vec2 coord;
   void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform sampler2D letter;
   uniform float lamp,walls,daylight;varying vec2 coord;
   void main(){
     vec3 light=vec3(.245,.29,.368)+vec3(.452,.28,.133)*lamp+vec3(.137,.096,.042)*walls+vec3(.42,.365,.334)*daylight;
     vec3 ink=pow(texture2D(letter,coord).rgb,vec3(2.034));
     gl_FragColor=vec4(ink*light*(1.-.105*length(coord-.41)),1.);
   }`
 }));
 back.rotation.y=Math.PI;back.position.z=-.00126;back.name='Aurora / a note home';swing.add(back);
 const soft=new T.Mesh(new T.PlaneGeometry(.273,.207),new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{lift:{value:0}},
   vertexShader:'varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 coord;uniform float lift;void main(){
     vec2 d=max(abs(coord-.5)-vec2(.315-.26*lift,.275),vec2(0.));
     gl_FragColor=vec4(.035,.016,.004,.4*lift*(1.-smoothstep(.0,.193,length(d))));
   }`
 }));
 soft.position.z=-.00096;soft.visible=false;axis.add(soft);
 let side=false,turn=0;
 function flip(){
    side=!side;
    back.material.uniforms.letter.value??=stationery();
    return side
 }
 function step(dt){
    turn=Math.min(1,Math.max(0,turn+(side?1:-1)*dt/.98));
    const s=turn*turn*(3-2*turn),a=s*Math.PI,air=Math.sin(a);
    swing.rotation.y=-a;swing.position.z=.134*air+.00063*s;
    swing.position.x=-.031*air;swing.rotation.x=.097*air;
    soft.material.uniforms.lift.value=air;soft.visible=air>.006;
    back.visible=turn>.001
 }
 step(0);
 return {flip,step,get back(){return side}}
}

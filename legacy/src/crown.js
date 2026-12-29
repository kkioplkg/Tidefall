import * as T from 'three';
import {onFlightLane,hasCabin} from './south-frontage.js';
import {forge} from './crown-forge.js';
import {skyHomes} from './skyhomes.js';

// Upper storeys of the south quay. All fittings follow the surveyed rectangles
// in buildStreets. The renderer only advances the machinery and sign currents.
const TAU=Math.PI*2;
const colours={
  iron:0x232236, cobalt:0x222f46, alloy:0x687189, dark:0x141625,
  glass:0x183649, silver:0x9babc0, enamel:0x5d2f48, zinc:0x485266,
  copper:0x906451, ruby:0xff475f, brass:0xffaf53, snow:0xd9f4ff,
  teal:0x4effe3, cyan:0x62c4fc, pink:0xff637d, ice:0x83bdff,
};

// Draw the upper advertising boards in a single local texture. The six large
// graphics are vector illustrations rather than copies of the shops below.
function printWorks(){
  const c=document.createElement('canvas');
  c.width=3072; c.height=1536;
  const g=c.getContext('2d');
  const ads=[
    ['AKARI','MOTION PICTURES','NIGHT SWIM','FILM  /  02:18','#ff674d','#ffdaa0','#360b22'],
    ['ABYSS','PELAGIC LABS','B L U E   D A T A','DEPTH  /  4100 M','#63f9ef','#dbfaff','#001e45'],
    ['ORBIT','AEROSPACE','W E   L I F T','TRANSFER  /  LUNA','#72caff','#f2faff','#25185d'],
    ['VESPER','SOUTHERN AIR','D U S K   L I N E','FLIGHT  /  06:42','#ff9f4d','#ffeed7','#3c0b26'],
    ['MONO','RADIO CLUB','A F T E R H O U R S','98.6  /  STEREO','#fc638e','#ffd6b8','#3d0b45'],
    ['SELENE','LUNAR HOTEL','L U C I D   S L E E P','SUITE  /  1208','#ac91ff','#7af9f9','#151c4b'],
  ];
  function line(a,b,k,color) {
    g.beginPath();g.moveTo(...a);g.lineTo(...b);
    g.strokeStyle=color;g.lineWidth=k;g.stroke();
  }
  function circle(x,y,r,color,w=0) {
    g.beginPath();g.arc(x,y,r,0,TAU);
    if(w){g.lineWidth=w;g.strokeStyle=color;g.stroke()}
    else {g.fillStyle=color;g.fill()}
  }
  function wash(x,y,r,color) {
    const l=g.createRadialGradient(x,y,1,x,y,r);
    l.addColorStop(0,color+'a0');l.addColorStop(1,color+'00');
    g.fillStyle=l;g.fillRect(x-r,y-r,r*2,r*2);
  }
  function text(t,x,y,h,color,weight=700,width=450,align='center') {
    g.font=weight+' '+h+'px Consolas, monospace';
    g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';
    g.fillText(t,x,y,width);
  }
  function poly(points,color){
    g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);
    g.closePath();g.fillStyle=color;g.fill();
  }
  function ink(path,color,width=0){
    const shape=new Path2D(path);
    if(width){g.lineWidth=width;g.strokeStyle=color;g.stroke(shape)}
    else{g.fillStyle=color;g.fill(shape)}
  }
  function crop(x,y,w,h){
    g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
  }
  // A family of single-line, plotted letterforms. Each corporate mark has a
  // different stroke, slant and tracking, but a shared 10-unit cap height.
  const alphabet={
    A:'M0 10 L4.1 0 L8.2 10 M2.9 7 H7', B:'M0 10 V0 H5 Q8 0 8 2.5 T5 5 H2 M5 5 Q8.5 5 8.5 7.5 T5 10 H0',
    E:'M8 0 H0 V10 H8 M2.7 5 H7',I:'M4 0 V10',K:'M0 0 V10 M8 0 L2.4 5 L8 10',
    L:'M0 0 V10 H8',M:'M0 10 V0 L4 6 L8 0 V10',N:'M0 10 V0 L8 10 V0',
    O:'M4 0 Q8 0 8 5 Q8 10 4 10 Q0 10 0 5 Q0 0 4 0 Z',
    P:'M0 10 V0 H5 Q8 0 8 3 Q8 6 5 6 H2.5',
    R:'M0 10 V0 H5 Q8 0 8 3 Q8 5.6 5 5.6 H3 L8 10',
    S:'M8 0 H2 Q0 0 0 2 L0 3 Q0 5 3 5 H5 Q8 5 8 7 V8 Q8 10 6 10 H0',
    T:'M0 0 H8 M4 0 V10',V:'M0 0 L4 10 L8 0',Y:'M0 0 L4 5 L8 0 M4 5 V10'
  };
  function word(id,x,y,w,h,tint){
    const s=ads[id][0];
    const [track,stroke,slant]=[[11.3,1.72,-.22],[13.5,1.05,0],[11.3,2.23,-.16],
      [12.1,1.01,-.26],[10.75,2,0],[14,.69,0]][id];
    g.save();g.translate(x,y);g.scale(w/((s.length-1)*track+8),h/10);
    g.transform(1,0,slant,1,-5*slant,0);
    g.translate(-((s.length-1)*track+8)*.5,-5);
    g.lineJoin=id===1||id===4?'round':'bevel';
    g.lineCap=id===4?'round':'square';
    for(const letter of s){
      ink(alphabet[letter],tint,stroke);g.translate(track,0);
    }
    g.restore();
  }
  const paper='#06091a';
  ads.forEach(([brand,en,sub,line2,hue,tone,bg],id)=>{
    crop(512*id,0,512,1024);
    const grad=g.createLinearGradient(0,0,160,920);
    grad.addColorStop(0,paper);grad.addColorStop(.47,bg);grad.addColorStop(1,paper);
    g.fillStyle=grad;g.fillRect(0,0,512,1024);
    for(let j=0;j<15;j++){
      line([32,92+j*43],[480,92+j*43],1.1,hue+'45');
      if(j<11)line([41+43*j,93],[41+43*j,692],1.1,hue+'45');
    }
    wash(245,376,297,hue);
    circle(256,370,206,tone+'93',1.8);
    circle(256,370,190,hue+'80',1);
    for(let j=0;j<96;j++){
      const t=TAU*j/96,r=207-(j%6===0?14:6);
      line([256+r*Math.cos(t),370+r*Math.sin(t)],
        [256+215*Math.cos(t),370+215*Math.sin(t)],j%6===0?3:1,tone+'c8');
    }
    if(id===0){
      // Two broad ink strokes for a koi leaping into a ring of sun.
      circle(256,346,150,hue);
      for(let j=0;j<4;j++){
        g.beginPath();g.ellipse(225,513,145+j*31,25+j*7,.15,0,TAU);
        g.strokeStyle=tone+'bc';g.lineWidth=3;g.stroke();
      }
      ink('M 315 349 Q 433 279 469 356 Q 405 380 359 413 Z',paper);
      ink('M 182 429 C 126 307 273 245 285 221 Q 335 102 397 113 Q 362 163 395 221 C 447 301 366 439 215 480 L 106 474 Q 68 478 87 455 Q 135 426 182 429',paper);
      ink('M 111 458 Q 141 442 196 437 C 339 411 374 300 353 214 C 325 284 234 271 178 357 Q 159 393 161 423',tone);
      ink('M 191 412 C 174 303 311 288 343 248 Q 310 320 295 376 Q 245 419 191 412',hue);
      ink('M 180 451 C 339 483 315 541 303 604 Q 258 527 189 512 L 160 480 Z',tone);
      ink('M 284 219 Q 292 126 430 98 Q 379 164 353 227 Q 320 215 284 219',tone);
      ink('M 165 423 Q 45 408 44 335 Q 132 356 197 306',hue);
      for(let j=0;j<9;j++){
        ink('M '+(190+5*j)+' 483 Q '+(270+j*2)+' 511 299 589',hue,2.3);
        ink('M '+(288+j*6)+' 212 Q 366 130 416 109',hue,2.1);
      }
      circle(139,454,10,tone);circle(137,455,5,paper);
      ink('M 93 465 Q 39 480 26 523 M 112 470 Q 69 500 41 560',tone,3);
    }else if(id===1){
      // A sonar plate and a translucent siphonophore.
      circle(243,315,145,bg);circle(243,315,130,hue,3);
      for(let i=0;i<32;i++){
        const v=i/31,u=132+239*v;
        g.beginPath();g.moveTo(u,332);
        g.bezierCurveTo(u+39*v,456+i*2,u-118,536+i*3,u-36,567+46*Math.sin(i*.28));
        g.lineWidth=i%6===0?5:1.9;g.strokeStyle=i%6===0?tone:hue+'b0';g.stroke();
      }
      for(let i=0;i<21;i++){
        g.beginPath();g.ellipse(248,337,160-i*6,155,-.13,Math.PI,TAU);
        g.strokeStyle=i%3===0?tone:hue;g.lineWidth=3;g.stroke();
      }
      for(let i=0;i<10;i++){
        g.beginPath();g.ellipse(248,333,160,5+i*3.1,-.13,0,TAU);
        g.strokeStyle=tone;g.lineWidth=2;g.stroke();
      }
    }else if(id===2 || id===3){
      circle(256,366,153,bg);
      for(let i=-18;i<=18;i++){
        const w=Math.sqrt(147*147-i*i*64);
        line([256-w,366+8*i],[256+w,366+8*i],4.9-i*.15,hue);
      }
      g.save();g.translate(252,382);g.rotate(id===2?-.85:-.54);
      poly([[-375,-15],[-14,-8],[-14,8],[-377,24]],tone);
      for(let i=0;i<3;i++)line([-410,-30-i*7],[-128,-30-i*5],1.9,tone);
      poly([[-171,-33],[-83,-33],[-185,-172],[-52,-158],[56,-32],[188,-8],[259,0],[191,25],[58,41],[-55,149],[-185,170],[-85,33],[-172,33]],paper);
      poly([[-141,-21],[-12,-20],[-150,-143],[-57,-130],[40,-23],[167,-11],[220,0],[-141,0]],tone);
      poly([[-153,1],[207,1],[109,20],[54,23],[-59,128],[-147,145],[-25,22],[-154,25]],hue);
      line([-162,-19],[-162,17],8,paper);
      g.restore();
      if(id===3){
        for(let j=0;j<18;j++){
          let x=j*30,y=594-42*Math.sin(j*.44)-26*Math.sin(j*1.24);
          g.fillStyle=paper;g.fillRect(x,y,31,658-y);
          line([x+4,y+3],[x+4,y+32],2,hue);
        }
      }
    }else if(id===4){
      for(let k=0;k<43;k++){
        g.beginPath();
        for(let i=0;i<=110;i++){
          const x=31+i*4.1;
          const y=190+k*8.6+98*Math.sin(x*.016+k*.1)*Math.sin(x*.009);
          if(!i)g.moveTo(x,y);else g.lineTo(x,y);
        }
        g.lineWidth=3;g.strokeStyle=k%5?hue:tone;g.stroke();
      }
      g.save();g.translate(249,353);g.rotate(-.14);
      g.fillStyle=paper;g.fillRect(-199,-53,397,106);
      text('98.6',0,0,112,tone,900,361);g.restore();
    }else{
      circle(256,370,144,tone);
      circle(309,331,137,bg);
      for(let j=0;j<8;j++) {
        g.beginPath();g.ellipse(256,376,260,48+j*6,-.43,-.8,3.45);
        g.strokeStyle=hue;g.lineWidth=2.4;g.stroke();
      }
      circle(354,275,26,tone);circle(343,264,9,'#ffffff');
    }
    text('S O U T H   /   0'+(id+1),41,45,22,tone,700,290,'left');
    text('T F',471,45,24,hue,900,116,'right');
    line([39,77],[474,77],3,hue);
    word(id,256,729,389,id===4?109:75,tone);
    text(en,256,838,44,hue,700,410);
    text(sub,257,897,25,tone,500,421);
    line([37,945],[471,945],2,hue);
    text(line2,36,975,22,hue,600,292,'left');
    for(let k=0;k<32;k++){
      const x=357+k*3.5;
      line([x,965],[x,993],1+.78*(k%3),tone);
    }
    g.restore();
    // Wide complementary marquees for the plant room rooflines.
    crop(id%3*1024,1024+Math.floor(id/3)*256,1024,256);
    g.fillStyle=paper;g.fillRect(0,0,1024,256);
    g.save();g.translate(128,128);
    if(id===0){
      circle(0,0,89,hue);
      ink('M-93 32 L-43 -28 L-11 -4 L37 -54 L113 38 Z',paper);
      line([-86,48],[86,48],4,tone);
    }else if(id===1){
      for(let n=0;n<7;n++){
        g.beginPath();g.arc(0,0,89-11*n,n*.39,n*.39+4.5);
        g.strokeStyle=n%3?hue:tone;g.lineWidth=6.5;g.stroke();
      }
    }else if(id===2){
      circle(0,0,79,hue,8);
      poly([[-76,98],[57,-57],[0,55],[-1,-6]],tone);
      line([-112,61],[96,-56],3,hue);
    }else if(id===3){
      for(let j=-8;j<=8;j++){
        const w=Math.sqrt(76*76-81*j*j);
        line([-w,j*9],[w,j*9],6-(j*.23),hue);
      }
    }else if(id===4){
      for(let j=-5;j<=5;j++){
        const w=25+58*Math.pow(Math.cos(j*.73),2);
        line([j*17,-w],[j*17,w],11,j%3===0?tone:hue);
      }
    }else{
      circle(0,0,82,hue);circle(26,-26,77,paper);
      g.rotate(-.38);g.beginPath();g.ellipse(0,4,111,33,0,0,3.67);
      g.strokeStyle=tone;g.lineWidth=7;g.stroke();
    }
    g.restore();
    word(id,601,104,578,94,tone);
    text(en.split('').join(' ')+'   /   0'+(id+1),608,201,32,hue,900,677);
    line([973,33],[973,221],3,hue);
    g.restore();
  });
  const tex=new T.CanvasTexture(c);
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  return tex;
}

// Box and pipe fixtures. The seams, fasteners and louver blades are evaluated
// in metres, so their physical pitch doesn't change with the size of the duct.
const common=/*glsl*/`
  uniform float elapsed;
  float h2(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1099,.1162,.1287));
    q+=dot(q,q.yzx+31.7);return fract((q.x+q.y)*q.z);
  }
  float strip(float d,float r,float aa){
    return 1.-smoothstep(max(r-aa,0.),r+aa,abs(d));
  }
  float square(vec2 q, vec2 extent,vec2 aa){
    vec2 f=1.-smoothstep(extent-aa,extent+aa,abs(q));
    return f.x*f.y;
  }
  vec3 haze(vec3 c,float h,float d){
    // Dense local mist thins rapidly at the edge of the quay. Across the
    // water use the much softer extinction of the surrounding skyline.
    float m=max(0.,d-9.);
    float depth=.00057*m+.176*(1.-exp(-m*.0189));
    float up=smoothstep(5.,98.,h);
    vec3 sky=mix(vec3(.043,.022,.059),vec3(.077,.063,.131),up);
    sky=mix(sky,vec3(.044,.024,.038)+.007*up,smoothstep(97.,415.,d));
    return mix(sky,c,exp(-depth));
  }
`;
function metals(elapsed){
  return new T.ShaderMaterial({
    uniforms:{elapsed},
    vertexShader:/*glsl*/`
      attribute vec2 finish;
      varying vec3 base,wp,n;
      varying vec4 uvSize;
      varying vec2 stamp;
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        vec3 dimension=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
        vec2 wh=vec2(abs(normal.x)>.5?dimension.z:dimension.x,abs(normal.y)>.5?dimension.z:dimension.y);
        uvSize=vec4(wh*uv,wh); wp=p.xyz; base=instanceColor;stamp=finish;
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `,
    fragmentShader:common+/*glsl*/`
      varying vec3 base,wp,n;
      varying vec4 uvSize;
      varying vec2 stamp;
      void main(){
        vec3 ray=cameraPosition-wp;
        float d=length(ray);
        vec3 eye=ray/max(.001,d);
        vec3 normal=normalize(n);
        float f=1.-clamp(dot(normal,eye),0.,1.);
        vec2 st=uvSize.xy,wh=uvSize.zw;
        vec2 edge=min(st,wh-st),aa=max(fwidth(st)*.57,vec2(.0002));
        float k=floor(stamp.x+.5);
        float rim=max(strip(edge.x,.011,aa.x),strip(edge.y,.011,aa.y));
        float seam=strip(edge.x-.073,.013,aa.x)+strip(edge.y-.083,.013,aa.y);
        float diffuse=.32+.57*max(0.,dot(normal,vec3(-.47,.79,-.36)));
        float grain=(h2(floor(st*vec2(6.,127.)))-.5)*(1.-smoothstep(.02,.20,aa.y));
        float bounce=.6+.4*smoothstep(9.,54.,wp.y);
        vec3 sky=vec3(.010,.014,.030)*(.72+.76*normal.y);
        vec3 halfDir=normalize(eye+vec3(-.47,.79,-.36));
        float gloss=pow(max(0.,dot(halfDir,normal)),25.);
        vec3 c=base*diffuse*.68*bounce*(.91+.29*grain);
        c+=vec3(.08,.118,.183)*(.43*f*f+.59*gloss)+sky*.49;
        c+=vec3(.041,.046,.061)*rim;
        c+=vec3(.062,.015,.026)*max(0.,-normal.y)*exp(-max(0.,wp.y-11.)*.073);
        if(k<.5){
          float screw=length(edge-.081);
          float stud=strip(screw,.021,max(aa.x,aa.y))*(1.-smoothstep(.017,.058,max(aa.x,aa.y)));
          c+=vec3(.13)*stud;
          c*=1.-.19*min(1.,seam);
        }else if(k<1.5){
          // Extruded ventilation louvers and a perforated return grille.
          float l=fract(st.y*9.7);
          float blade=(.32+.91*l)*(.71+.29*smoothstep(.01,.18,l));
          blade=mix(blade,.81,smoothstep(.026,.11,aa.y));
          float vertical=strip(fract(st.x*.61)-.5,.016,.61*aa.x);
          c=mix(c,c*blade*(1.-.74*vertical),smoothstep(.05,.09,min(edge.x,edge.y)));
          c*=.72+.28*smoothstep(.02,.22,min(edge.x,edge.y));
          c+=vec3(.012,.021,.034)*rim;
        }else if(k<2.5){
          float on=mod(floor(st.x*1.53+st.y*1.53),2.);
          c=mix(c,vec3(.47,.185,.026),on*.72);
        }else if(k<3.5){
          c=base*stamp.y;
        }else if(k<4.5){
          float pulse=.58+.68*pow(.5+.5*cos(elapsed*2.1+wp.x),6.);
          c=base*stamp.y*pulse;
        }
        gl_FragColor=vec4(haze(c,wp.y,d),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

// The largest pieces use single, indexed quads. Their relief, panel joins,
// light spill, fans and recessed office volumes have a fixed world scale.
function panelShader(elapsed,printMap){
  return new T.ShaderMaterial({
    uniforms:{elapsed,printMap:{value:printMap}},
    vertexShader:/*glsl*/`
      attribute vec4 spec;
      attribute vec3 tangentU;
      attribute vec3 tangentV;
      attribute vec3 ink;
      varying vec3 wp,paint,localEye;
      varying vec2 st,wh;
      varying vec4 code;
      void main(){
        wp=position;
        vec3 ray=cameraPosition-position;
        vec3 t=normalize(tangentU),b=normalize(tangentV),n=cross(t,b);
        localEye=vec3(dot(ray,t),dot(ray,b),dot(ray,n));
        st=uv;wh=vec2(length(tangentU),length(tangentV));
        code=spec;paint=ink;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:common+/*glsl*/`
      uniform sampler2D printMap;
      varying vec3 wp,paint,localEye;
      varying vec2 st,wh;
      varying vec4 code;
      void main(){
        float k=floor(code.x+.5);
        float seed=floor(code.y+.5);
        vec2 p=st*wh,q=st-.5;
        vec2 aa=max(vec2(.0001),fwidth(p)*.6);
        vec2 edge=min(p,wh-p);
        // MSAA pixel centres may be outside a thin, edge-on roof or sign.
        float cut=max(0.,min(edge.x,edge.y));
        float d=length(localEye);
        vec3 eye=localEye/max(d,.001);
        float fres=1.-max(.0,eye.z);
        float noise=h2(floor(p*vec2(12.,17.)));
        vec3 c=vec3(0.);
        if(k<.5){
          // Wet seam-sealed roof membranes, safety lines and pooled reflections.
          vec2 units=p*vec2(.61,.313);
          vec2 off=abs(fract(units)-.5);
          float seam=max(strip(.5-off.x,.008,aa.x*.61),strip(.5-off.y,.005,aa.y*.313));
          float drains=strip(edge.y-.43,.077,aa.y)+strip(edge.x-.43,.066,aa.x);
          float tile=h2(floor(units)+seed);
          float oil=.4*noise+.6*h2(floor(p*3.3));
          float stain=h2(floor(p*.76));
          float glow=exp(-cut*1.3);
          float mask=smoothstep(.33,.96,oil*.53+.65*stain);
          c=vec3(.027,.032,.049)*(.58+.69*tile+.24*noise);
          c+=vec3(.055,.066,.093)*fres*fres*(.24+.73*mask);
          c*=1.-.51*seam;
          c*=1.-.71*glow;
          c+=paint*.052*exp(-abs(cut-.37)*2.13);
          c*=1.-min(.63,.47*drains);
          float zone=strip(cut-1.11,.043,min(aa.x,aa.y));
          float dash=step(.42,fract((p.x+p.y)*.59));
          c+=vec3(.157,.077,.02)*zone*dash*code.w;
        }else if(k<1.5){
          // Grate, motor hub, swept impeller blades and outer bolt ring.
          vec2 v=q*2.;float r=length(v);
          float ang=atan(v.y,v.x+.00001);
          float detail=1.-smoothstep(.014,.075,aa.x/wh.x);
          float rotor=fract((ang-.61*r-elapsed*(1.37+.004*seed))*.955);
          float blade=smoothstep(.13,.28,rotor)*(1.-smoothstep(.58,.76,rotor));
          float grille=strip(fract(r*13.)-.5,.096,.051);
          float studs=strip(fract(ang*1.91)-.5,.11,.04)*strip(r-.918,.02,.008);
          float radial=strip(fract(ang*.955)-.5,.017,.011);
          vec3 behind=mix(vec3(.004,.006,.012),vec3(.051,.058,.080),blade);
          behind+=paint*.124*exp(-abs(r-.79)*11.);
          c=mix(behind,vec3(.095,.11,.154),max(grille,radial)*detail);
          c=mix(c,vec3(.163,.195,.235),1.-smoothstep(.14,.19,r));
          c=mix(c,vec3(.038,.047,.060),smoothstep(.82,.85,r));
          c+=vec3(.17,.19,.22)*(studs+.52*strip(r-.85,.019,.01));
          c+=paint*.19*strip(r-.995,.013,.014);
        }else if(k<2.5){
          // Recessed curtain wall. Intersect the eye ray with an interior box,
          // retaining a stationary floor, ceiling and back wall on every orbit.
          vec2 count=max(vec2(1.),floor(wh/vec2(code.z,3.26)+.5));
          vec2 room=st*count,idx=floor(room),uv=fract(room);
          vec2 a=aa*count/wh;
          vec2 halfUV=uv-.5;
          vec2 ray=-eye.xy/max(.04,eye.z);
          vec2 speed=ray*vec2(1.,.74);
          vec2 hit=mix(vec2(0.),vec2(1.),step(vec2(0.),speed));
          vec2 depth=abs(hit-uv)/max(abs(speed),vec2(.001));
          float back=min(.74,min(depth.x,depth.y));
          vec2 inside=uv+speed*back;
          float ceiling=step(depth.y,.74)*step(depth.y,depth.x)*step(0.,speed.y);
          float wall=step(depth.x,.74)*step(depth.x,depth.y);
          float roomID=h2(idx+vec2(seed,seed*.5));
          float tenant=h2(vec2(floor(idx.x*.33),idx.y)+seed);
          float row=h2(vec2(idx.y,seed));
          float lamp=smoothstep(.54,.78,roomID*.45+.42*tenant+.13*row);
          float office=step(.67,row);
          float blind=step(uv.y,1.-.51*smoothstep(.4,.88,tenant));
          float slat=sin(uv.y*144.)*(1.-smoothstep(.007,.024,a.y));
          float desk=1.-.87*square(inside-vec2(.41,.11),vec2(.24,.11),a);
          float monitor=square(inside-vec2(.44,.248),vec2(.091,.066),a)*step(.59,back);
          float stripLamp=strip(inside.x-.52,.255,a.x)*strip(back-.35,.031,a.y)*ceiling;
          vec3 tint=mix(vec3(1.,.493,.206),mix(vec3(.42,.78,1.),paint,.36),smoothstep(.28,.71,tenant));
          float interior=(.20+.20*ceiling-.084*wall+.11*inside.y)*desk;
          interior=(interior+.93*stripLamp)*lamp*mix(.77,1.24,office);
          vec3 roomCol=tint*interior*mix(.29+.13*slat,1.,blind);
          roomCol+=vec3(.075,.148,.25)*monitor*lamp;
          float reflec=.55+.34*sin((wp.y+.7*wp.x+wp.z)*.13);
          roomCol+=vec3(.014,.022,.043)*(.81+reflec*fres);
          roomCol+=paint*(.005+.039*fres*fres)*(.41+.68*row);
          float window=square(halfUV,vec2(.459,.377),a);
          float border=square(halfUV,vec2(.479,.394),a);
          float divider=strip(halfUV.x,.009,a.x);
          float rail=strip(halfUV.y+.19,.007,a.y);
          float lip=strip(abs(halfUV.y)-.448,.012,a.y);
          vec3 al=vec3(.057,.073,.096);
          c=vec3(.013,.015,.028)+vec3(.023,.026,.048)*fres;
          c=mix(c,al*.5,border);
          c=mix(c,roomCol,window*(1.-max(divider,.76*rail)));
          c+=al*.62*lip;
          c*=.43+.57*smoothstep(.0,.68,cut);
          if(code.w<0.){
            vec2 delta=abs(vec2(q.x*wh.x,p.y+code.w));
            vec2 halfSize=code.x>2.1?vec2(min(8.84,(wh.x-1.47)*.5),2.17):
              vec2(4.84,min(9.9,wh.y*.38));
            vec2 excess=max(vec2(0.),delta-halfSize);
            c+=paint*.122*exp(-.92*length(excess));
          }
        }else if(k<3.5){
          bool wide=code.w>.5;
          vec2 origin=wide?vec2(mod(seed,3.)*1024.,1024.+floor(seed/3.)*256.):vec2(seed*512.,0.);
          vec2 span=wide?vec2(1024.,256.):vec2(512.,1024.);
          vec2 atlas=(origin+vec2(2.)+(span-4.)*vec2(st.x,1.-st.y))/vec2(3072.,1536.);
          c=texture2D(printMap,vec2(atlas.x,1.-atlas.y)).rgb;
          float pulse=.96+.04*cos(elapsed*.82+seed);
          float sweep=1.-smoothstep(.0,.19,abs(st.y-fract(elapsed*.063+seed*.35)));
          float pixel=1.-smoothstep(.004,.046,aa.x);
          float lines=1.-.18*pixel*smoothstep(.74,.86,fract(p.y*16.));
          c*=lines*(pulse+.087*sweep)*code.z;
          c+=paint*.017*exp(-cut*3.2);
          c+=vec3(.006,.012,.023)*fres;
        }else if(k<4.5){
          // An L-shaped equipment foot shadow is encoded as a soft rectangle.
          float softness=smoothstep(.0,code.z,cut);
          c=mix(vec3(.019,.023,.037),vec3(.005,.008,.015),softness);
        }else if(k<5.5){
          // Mechanical identification panel with maintenance stripes.
          vec2 f=fract(p*vec2(.5,.74));
          float pin=strip(length(f-.085),.013,.014);
          c=paint*(.10+.04*noise)+vec3(.014,.015,.033);
          c*=.6+.4*smoothstep(.02,.13,cut);
          c+=vec3(.101,.13,.181)*pin;
          float seam=strip(f.x,.006,aa.x)+strip(f.y,.009,aa.y);
          c*=1.-.47*min(1.,seam);
          float accent=strip(edge.y-.14,.024,aa.y);
          c+=paint*accent*code.z;
        }else if(k<6.5) {
          // Convex glass lift cores. Thin reinforcing ribs are in metres,
          // cabin lights travel on a fixed pair of external rails.
          float floors=fract((wp.y+1.27)/3.26);
          float deck=strip(floors-.49,.067,aa.y/3.26);
          float light=step(.63,h2(vec2(seed,floor((wp.y+1.27)/3.26))));
          float rib=strip(edge.x,.054,aa.x);
          float track=step(.75,fract(seed*.25));
          float reflected=pow(max(0.,1.-abs(dot(eye,vec3(.77,0.,.63)))),6.);
          float phase=elapsed*.17+floor(seed/4.)*1.17;
          float cab=strip((st.y-.49-.405*sin(phase))*wh.y,1.46,.37);
          float line=strip(st.x-.37,.046,aa.x/wh.x);
          c=vec3(.008,.017,.036)+paint*(.012+.088*reflected+.044*fres);
          c+=paint*(.045+.09*light)*deck*(.55+.45*cos(floors*17.1));
          c+=paint*track*(.069+.75*line)*(.46+.16*light);
          c+=mix(paint,vec3(1.),.43)*cab*track*.66;
          c=mix(c,vec3(.044,.056,.091),rib*.88);
          c+=paint*.071*exp(-abs(st.x-.7)*9.)*light;
        }else{
          c=paint*code.z;
        }
        gl_FragColor=vec4(haze(c,wp.y,d),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

export function buildCrown(scene) {
  const {towers,podiums}=scene.userData;
  if(!towers?.length||!podiums?.length)return ()=>{};
  const root=new T.Group();root.name='Upper wards · Airworks';
  scene.add(root);scene.userData.crown=root;
  const elapsed={value:0},sheet=printWorks();
  let state=0x127947;
  const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const rgb=new Map(),key=hex=>{
    if(!rgb.has(hex))rgb.set(hex,new T.Color(hex).toArray());
    return rgb.get(hex);
  };
  const {iron,cobalt,alloy,dark,glass,silver,enamel,zinc,copper,ruby,brass,snow,teal,cyan,pink,ice}=colours;
  const batches=new Map(),m=new T.Matrix4(),v=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();
  const identity=new T.Quaternion(),up=new T.Vector3(0,1,0);
  function solid(x,y,z,w,h,d,col,mode=0,power=1,rot=identity,round=false){
    if(w<.001||h<.001||d<.001)return;
    // Macro and micro architecture share a shader. Split into districts for
    // frustum culling and keep tubular pieces in one compact, six-sided batch.
    const id=round?12:((x< -88?0:x<0?1:x<88?2:3)+(z>64?4:0));
    if(!batches.has(id))batches.set(id,{p:[],c:[],k:[],round});
    const buf=batches.get(id);
    m.compose(v.set(x,y,z),rot,s.set(w,h,d));m.toArray(buf.p,buf.p.length);
    buf.c.push(...key(col));buf.k.push(mode,power);
  }
  function beam(a,b,w,col,round=false,mode=0,power=1) {
    const [x,y,z]=a; v.set(b[0]-x,b[1]-y,b[2]-z);
    const h=v.length();if(h<.001)return;
    q.setFromUnitVectors(up,v.normalize());
    solid((x+b[0])*.5,(y+b[1])*.5,(z+b[2])*.5,w,h,w,col,mode,power,q,round);
  }
  function pipe(x,y,z,X,Y,Z,w,col) {beam([x,y,z],[X,Y,Z],w,col,true)}
  const geo={position:[],uv:[],tangentU:[],tangentV:[],spec:[],ink:[],indices:[]};
  const stacks=[];
  function panel(at,u,b,kind,seed,x,y,col) {
    const n=geo.position.length/3;
    for(const [i,j] of [[0,0],[1,0],[1,1],[0,1]]){
      for(let k=0;k<3;k++)geo.position.push(at[k]+(i-.5)*u[k]+(j-.5)*b[k]);
      geo.uv.push(i,j);geo.tangentU.push(...u);geo.tangentV.push(...b);
      geo.spec.push(kind,seed,x,y);geo.ink.push(...key(col));
    }
    geo.indices.push(n,n+1,n+2,n,n+2,n+3);
  }
  const floor=(x,y,z,w,d,kind,k,col,alpha=1)=>panel([x,y,z],[w,0,0],[0,0,-d],kind,k,.53,alpha,col);
  // Local units are left-to-right, height and distance off the wall.
  function frame(x,z,nx,nz,span){
    const pt=(u,y,o)=>[x+nz*u+nx*o,y,z-nx*u+nz*o];
    const box=(u,y,o,w,h,d,col,k=0,p=1)=>solid(...pt(u,y,o),nx?d:w,h,nx?w:d,col,k,p);
    const line=(a,b,w,col,round=false,k=0,p=1)=>beam(pt(...a),pt(...b),w,col,round,k,p);
    const skin=(u,y,o,w,h,kind,k,param,a,col)=>panel(pt(u,y,o),[nz*w,0,-nx*w],[0,h,0],kind,k,param,a,col);
    return {x,z,nx,nz,span,pt,box,line,skin};
  }
  function fronts(x,z,w,d){
    return [frame(x,z-d/2,0,-1,w),frame(x+w/2,z,1,0,d),
      frame(x,z+d/2,0,1,w),frame(x-w/2,z,-1,0,d)];
  }

  // Fans sit in recessed cowls. A thin plinth and a maintenance grille wrap
  // the radiator cabinet, with an insulated supply and return pair.
  function chiller(x,y,z,w,d,accent,side=1) {
    const depth=d,fan=Math.min(2.16,depth-.35,w*.47-.21);
    floor(x,y+.012,z,w+1.24,d+1.27,4,0,dark);
    solid(x,y+.21,z,w+.13,.35,d+.08,dark);
    solid(x,y+.9,z,w,1.23,d,zinc,1);
    solid(x,y+1.53,z,w+.09,.18,d+.08,iron);
    for(let j of [-1,1]){
      const X=x+w*.238*j;
      solid(X,y+1.67,z,fan,.17,fan,dark);
      floor(X,y+1.765,z,fan*.98,fan*.98,1,Math.floor(rnd()*115),accent);
      for(let k of [-1,1]){
        solid(x+(w*.5-.1)*j,y+.86,z+d*.49*k,.15,1.3,.084,alloy);
      }
    }
    solid(x,y+.85,z+side*(d*.5+.012),.41,1.17,.109,iron);
    solid(x,y+1.17,z+side*(d*.5+.073),.27,.086,.013,accent,3,1.27);
    if(y>24&&Math.abs(x)<140&&Math.floor(x*9.1)%2===0)stacks.push([x,y+1.77,z,accent]);
    for(let j of [-1,1]){
      const X=x+side*(w*.5+.42),Z=z+j*.41;
      pipe(x,y+.9,Z,X,y+.9,Z,.184,alloy);
      pipe(X,y+.98,Z,X,y+.06,Z,.184,alloy);
      solid(X,y+.59,Z,.24,.12,.24,copper);
    }
  }
  function aerial(x,y,z,h,accent,strong=false) {
    const height=h*.76,legs=strong?4:3;
    const r=strong?1.14:.57;
    solid(x,y+.49,z,r*2.2,.94,r*2.2,iron,1);
    pipe(x,y,z,x,y+h,z,.11,alloy);
    for(let i=0;i<legs;i++){
      const angle=TAU*i/legs;
      const dx=Math.cos(angle)*r,dz=Math.sin(angle)*r;
      beam([x+dx,y+.6,z+dz],[x+dx*.11,y+height,z+dz*.11],.116,alloy);
      if(strong) {
        for(let k=0;k<4;k++){
          const t=.14+k*.196,u=t+.196;
          beam([x+dx*(1-t),y+height*t,z+dz*(1-t)],
            [x-dz*(1-u),y+height*u,z+dx*(1-u)],.077,zinc);
        }
        pipe(x+dx*2.72,y+.25,z+dz*2.72,x,y+h*.62,z,.039,zinc);
      }
    }
    for(let j=0;j<3;j++)solid(x,y+h*(.52+j*.068),z,r*.38,.18,r*.38,accent,3,1.18);
    solid(x,y+h,z,.21,.28,.21,ruby,4,4.5);
  }
  function collector(x,y,z,angle){
    // Reflector ribs and an offset feed arm, mounted on the utility core.
    const v=Math.sin(angle),u=Math.cos(angle);
    const pole=(a,b,c)=>[x+u*a+v*(c*.82-b*.572),y+2.3+b*.82+c*.572,z-v*a+u*(c*.82-b*.572)];
    pipe(x,y,z,x,y+2.35,z,.27,alloy);
    const point=(t,r)=>pole(r*Math.cos(t),r*Math.sin(t),.117*r*r);
    for(let k=0;k<16;k++){
      const a=TAU*k/16,b=TAU*(k+1)/16;
      beam(point(a,2.06),point(b,2.06),.112,alloy);
      beam(point(a,0),point(a,2.06),.09,zinc);
      if(k%4===0)beam(point(a,1.65),pole(0,0,1.81),.067,silver);
    }
    solid(...pole(0,0,1.81),.27,.31,.27,snow,3,1.05);
  }
  const posterHues=[0xff794c,0x54ebf0,0x78bfff,0xffad50,0xef568c,0xb590ff];
  function media(f,y,index,h,offset=0,wide=false,power=1.08){
    const {box:b,skin,line:l}=f,col=posterHues[index];
    const w=h*(wide?4:.5),left=offset-w*.5,right=offset+w*.5;
    const low=y-h*.5;
    // Twin rails, a service ledge and brackets. Break the perimeter at each
    // hinge; signs should sit on a real frame, not float against a window.
    b(offset,y,.73,w+.25,h+.29,.34,dark);
    b(offset,y,.94,w+.08,h+.18,.09,alloy);
    skin(offset,y,1.,w,h,3,index,power,wide?1:0,col);
    for(const side of [-1,1]){
      const u=offset+w*.36*side;
      b(u,y,.22,.34,h+.7,.52,zinc);
      b(offset+(w*.5+.16)*side,y,.72,.17,h+.42,.65,iron);
      for(let j=0;j<3;j++){
        const Y=y+(j-1)*h*.38;
        b(u,Y,.49,.61,.2,.84,alloy);
        b(offset+side*(w*.5+.18),Y,.87,.17,.45,.39,copper);
      }
    }
    b(left-.12,y+h*.22,1.081,.067,h*.51,.047,col,3,1.36);
    b(right+.15,low+h*.19,1.083,.067,h*.33,.047,col,3,.81);
    b(offset,low-.43,.79,w+1,.17,1.51,iron);
    b(offset,low-.39,1.56,w+.79,.083,.054,alloy);
    for(const k of [-1,1])l([offset+k*w*.41,low-1.37,0],[offset+k*w*.41,low-.44,1.31],.112,zinc);
    if(!wide){
      b(left-.38,low+.54,1.36,.052,1.81,.087,silver);
      for(let i=0;i<4;i++)b(offset+(i-1.5)*w*.3,low-.52,1.27,w*.19,.031,.073,col,3,.92);
    }
  }
  // Stylised structural piers. Ribbed recess, corner flashing, utility
  // collars and paired exterior mains on selected faces.
  function riser(f,u,base,top,col,strength=0,plumbing=false){
    const {box:b,line:l}=f,h=top-base,y=(base+top)/2;
    b(u,y,.19,.82,h,.47,iron);
    b(u-.39,y,.39,.12,h,.31,alloy);
    b(u+.39,y,.37,.10,h,.27,zinc);
    if(plumbing) {
      for(const k of [-1,1]){
        const p=u+k*.14;
        l([p,base,.58],[p,top-.23,.58],.191,k===1?copper:alloy,true);
        l([p,top-.23,.58],[p,top-.23,-.13],.191,alloy,true);
      }
      for(let j=1;j<Math.min(11,h/4);j++) b(u,base+j*4,.61,.83,.126,.24,iron);
    }else{
      b(u,y,.424,.54,h-.23,.105,zinc,1);
      if(strength>0){
        b(u-.28,base+h*.47,.552,.063,h*.69,.059,col,3,strength);
        b(u+.23,base+h*.82,.53,.076,h*.21,.06,col,3,strength*.69);
      }
    }
  }
  function truss(f,u,w,bottom,height,col){
    const {box:b,line:l}=f,n=Math.max(2,Math.floor(height/6.4));
    for(let side of [-1,1])b(u+w*.5*side,bottom+height*.5,.63,.26,height,.49,alloy);
    for(let i=0;i<n;i++){
      const y=bottom+i*height/n,dir=i%2===0?1:-1;
      l([u-w*.5*dir,y,.56],[u+w*.5*dir,y+height/n,.56],.247,zinc);
      b(u,y,.58,w+.22,.11,.56,iron);
      b(u-w*.5*dir,y+.21,.93,.48,.19,.066,col,3,.77);
    }
  }
  function ledge(f,base,depth,col,lit=false) {
    const {box:b,span:w}=f;
    b(0,base,.04,w+.54,.41,depth*1.65,iron);
    b(0,base+.27,depth*.8,w+.24,.16,.133,alloy);
    b(0,base-.18,depth*.78,w+.36,.12,.147,zinc);
    if(lit)b(-w*.13,base-.24,depth*.83,w*.66,.057,.081,col,3,.92);
  }

  function guard(f,y,span,offset=0,depth=.28){
    const {box:b}=f;
    b(offset,y+.98,depth,span,.068,.066,alloy);
    b(offset,y+.51,depth,span,.047,.05,zinc);
    const count=Math.max(2,Math.floor(span/3.45));
    for(let k=0;k<=count;k++)b(offset+span*(k/count-.5),y+.51,depth,.067,1.04,.069,zinc);
  }
  // Loft a service gallery into the exposed corner of a tower. The hull is
  // solid all the way around so the structures also hold up from above.
  function gallery(t,side,forward,radius,accent,phase) {
    const {x,z,w,d,bottom,height,add}=t;
    const X=x+side*(w*.5-radius*.39),Z=z+forward*(d*.5-radius*.39);
    const base=bottom+.49,top=bottom+height+.28+add*.39;
    const point=(a,r,y)=>[X+r*Math.sin(a),y,Z+r*Math.cos(a)];
    function band(r0,r1,y0,y1,mode,col,boost=0){
      const count=28;
      for(let i=0;i<count;i++){
        const a=TAU*i/count,b=TAU*(i+1)/count;
        const p=[point(a,r0,y0),point(b,r0,y0),point(b,r1,y1),point(a,r1,y1)];
        const u=[Math.cos((a+b)/2),0,-Math.sin((a+b)/2)].map(v=>v*TAU*Math.max(.01,r0,r1)/count);
        const v=[Math.sin((a+b)/2)*(r1-r0),y1-y0,Math.cos((a+b)/2)*(r1-r0)];
        const n=geo.position.length/3;
        for(let k=0;k<4;k++){
          geo.position.push(...p[k]);geo.uv.push(k===0||k===3?0:1,k>1?1:0);
          geo.tangentU.push(...u);geo.tangentV.push(...v);
          geo.spec.push(mode,phase+i,boost,1);geo.ink.push(...key(col));
        }
        geo.indices.push(n,n+1,n+2,n,n+2,n+3);
      }
    }
    const r=radius;
    band(.02,r,base,base+2.3,5,zinc);
    band(r,r,base+2.3,top-4.6,6,accent);
    band(r,r*1.28,top-4.6,top-3.26,5,alloy);
    band(r*1.28,r*1.28,top-3.26,top-.4,6,accent);
    band(r*1.28,r*1.31,top-.4,top-.09,7,accent,1.9);
    band(r*1.31,r*.55,top-.09,top+.96,5,zinc);
    band(r*.55,.01,top+.96,top+1.33,5,iron);
    for(let h=base+4;h<top-6;h+=12.93){
      band(r+.014,r+.18,h,h+.27,5,iron);
      band(r+.18,r+.18,h+.27,h+.41,7,accent,.72);
      band(r+.18,r+.03,h+.41,h+.6,5,alloy);
    }
    for(let i=0;i<7;i++){
      const a=TAU*i/7;
      beam(point(a,r+.25,base+2),point(a,r+.25,top-4),.19,alloy);
      beam(point(a,r+.25,top-4),point(a,r*1.28,top-3.1),.19,iron);
    }
    beam([X,top+.4,Z],[x,top-.7,z],.42,zinc);
    beam([X,top-5.8,Z],[x,top-7.4,z],.47,zinc);
  }
  function plantRoom(t,i,accent) {
    const {x,z,w,d,bottom,height}=t;
    const base=bottom+height+.27, h=2.63;
    const R=w*.53,D=d*.41;
    floor(x,base+.003,z,R+.91,D+.97,4,0,dark);
    fronts(x,z,R,D).forEach((f,j)=>{
      const {box:b,skin,span}=f;
      b(0,base+.17,.071,span+.36,.28,.26,iron);
      b(0,base+h-.11,.11,span+.39,.24,.33,zinc);
      for(const side of [-1,1])b(side*(span*.5-.07),base+h*.5,.13,.196,h,.27,alloy);
      if(j%2){
        b(0,base+h*.52,.08,span-.71,h-.89,.28,zinc,1);
      }else{
        skin(0,base+h*.5,.045,span-.23,h-.27,5,2,.21,0,zinc);
        const u=-span*.26;
        b(u,base+1.181,.14,1.46,2.31,.091,iron);
        b(u,base+1.211,.19,1.22,2.21,.071,alloy);
        b(u,base+1.73,.236,.64,.47,.03,glass);
        b(u+.49,base+1.2,.27,.057,.31,.057,copper);
        b(u,base+2.37,.26,1.67,.063,.34,accent,3,1.32);
        b(span*.17,base+1.63,.17,span*.34,1.06,.27,iron,1);
        b(span*.17,base+.82,.11,span*.35,.126,.15,brass,2);
        for(const side of [-1,1]){
          const L=span*.412+side*.13;
          f.line([L,base,.33],[L,base+2.91,.33],.138,side===1?copper:silver,true);
          f.line([L,base+2.91,.33],[L,base+2.91,-1.56],.138,zinc,true);
        }
      }
    });
    for(let j=0;j<3;j++) {
      const X=x-w*.36,Z=z+(j-1)*2.3;
      solid(X,base+.92,Z,1.67,1.64,1.36,iron,1);
      solid(X,base+1.57,Z,1.689,.071,1.39,zinc);
      pipe(X,base+.72,Z,x-R*.3,base+.72,Z,.181,alloy);
      solid(X-.87,base+.92,Z,.07,.17,.68,accent,3,.48);
    }
    const u=x+R*.5+.98;
    for(let i=0;i<2;i++){
      const X=u+.39*i;
      pipe(X,base+.31,z-D*.45,X,base+.31,z+D*.46,.21,i===0?copper:zinc);
      pipe(X,base+.31,z+D*.46,x,base+.31,z+D*.46,.21,zinc);
    }
    solid(u+.17,base+.21,z,1.09,.33,.35,dark);
    // Drain stack, perimeter hazard marking and a counterbalanced ladder.
    const edge=z-D*.5-.54;
    for(let side of [-1,1]){
      pipe(x+.26*side,base,edge,x+.26*side,base+3.36,edge,.071,zinc);
      for(let k of [.49,2.47])solid(x+.26*side,base+k,edge+.28,.084,.088,.58,zinc);
    }
    for(let j=0;j<9;j++)solid(x,base+j*.34,edge,.56,.043,.043,alloy);
    solid(x,base+.043,edge-.43,2.46,.061,.18,brass,2);
  }
  function industrialTerrace({x,z,w,d,h},i) {
    const Y=h+5.454,accent=x>0?(x>55?cyan:teal):(x< -55?ruby:brass);
    floor(x,Y,z,w+.61,d+.61,0,i,accent);
    const sides=fronts(x,z,w,d),near=z<64?0:2;
    sides.forEach((f,j)=>{
      const {box:b,span,skin}=f;
      // Shop bays on the lower floors determine the spacing of service ducts.
      // Occupied display bays are left unobstructed.
      const count=Math.max(1,Math.round(span/(j%2||z<64||j===0?8.6:10.8)));
      const width=span/count;
      for(let n=0;n<count;n++){
        const u=width*((n+.5)-count*.5);
        if(n%4===1||onFlightLane(f.x,f.z)&&hasCabin(Math.sign(f.x),n))continue;
        const y0=9.19, y1=Y-1.37;
        skin(u,(y0+y1)*.5,.031,width-.32,y1-y0,2,i*79+j*17+n,1.67,1.,accent);
        if(n%3===(i+j)%3&&y1-y0>6.2){
          const y=y1-1.48;
          const q=u-width*.18;
          b(q,y,.42,3.86,1.51,1.09,iron);
          b(q+.78,y,1.003,1.97,1.25,.17,alloy,1);
          skin(q-.89,y,1.01,1.28,1.28,1,i*32+3,0,0,accent);
          b(q,y-.84,.54,4.27,.14,1.26,zinc);
          b(q+.74,y-.935,1.07,1.93,.051,.086,accent,3,.55);
          f.line([q+1.72,y-.82,1.02],[q+1.72,y-1.54,.02],.105,zinc);
          f.line([q-1.72,y-.82,1.02],[q-1.72,y-1.54,.02],.105,zinc);
        }
      }
      b(0,Y-.19,.42,span+.73,.88,.66,iron);
      b(0,Y+.29,.43,span+.89,.146,.71,zinc);
      b(0,Y-.13,.773,span-.2,.49,.041,alloy,1);
      b(0,Y-1.03,.18,span+.54,.35,.84,dark);
      b(0,Y-1.24,.53,span-.2,.064,.047,alloy);
      b(0,Y-1.01,.7,span+.38,.041,.066,zinc);
      for(let k of [-1,1]){
        const u=k*(span*.5-.32);
        riser(f,u,9.22,Y+.37,accent,0,k===1);
        b(u,Y-1.32,.42,.61,.35,.78,enamel);
      }
      const bays=Math.max(3,Math.floor(span/7.26));
      for(let k=0;k<bays;k++){
        const u=span*((k+.5)/bays-.5),length=span/bays;
        if(k%4===(i+j)%4) {
          b(u,Y-.47,.89,length*.75,.17,.32,iron);
          b(u,Y-.566,.94,length*.52,.04,.17,accent,3,1.35);
        }
        if(k%3===1 && j!==near){
          b(u,Y+.57,.074,length*.88,1.11,.51,iron);
          b(u,Y+.62,.37,length*.79,.74,.19,zinc,1);
          b(u,Y+1.15,.041,length*.92,.104,.69,alloy);
        }
      }
      if(j===near||j===near+1){
        guard(f,Y+.26,span-.75,0,.27);
      }
    });
    const local=towers.filter(t=>Math.abs(t.x-x)<w*.5&&Math.abs(t.z-z)<d*.5);
    for(const t of local){
      floor(t.x,Y+.018,t.z,t.w+1.95,t.d+1.95,4,0,dark);
      const back=t.z-t.d*.5-(z-d*.5),front=z+d*.5-(t.z+t.d*.5),side=front>back?1:-1;
      const gap=Math.max(front,back);
      if(gap<3.86)continue;
      const Z=z+side*(d*.5-2.25);
      chiller(t.x-t.w*.16,Y+.05,Z,5.63,2.58,accent,side);
      if(gap>6.7){
        const X=t.x+t.w*.325;
        for(let k=0;k<3;k++){
          const px=X+.42*k;
          pipe(px,Y+.54,Z,px,Y+.54,t.z+t.d*.5*side,.247,k===2?copper:alloy);
          pipe(px,Y+.64,Z,px,Y-.05,Z,.247,zinc);
        }
        solid(X+.42,Y+.37,Z-side*.89,1.42,.52,.38,dark);
        solid(X+.42,Y+.37,t.z+side*(t.d*.5+.96),1.42,.52,.38,dark);
      }
    }
  }
  podiums.forEach(industrialTerrace);
  // Inward-facing hero boards are composed separately. They form sight lines
  // at the market crossing, the passenger concourse and the radio quarter.
  const adPlan=new Map([
    [2,[0,4,true,.29]],[11,[0,4,false,.49]],[17,[0,1,false,.37]]
  ]);
  function towerDetail(t,i){
    if(t.bespoke)return;
    const {x,z,w,d,bottom,height,add,core}=t;
    const start=core?20.2:bottom+.5,end=bottom+height;
    const high=end-start,rows=fronts(x,z,w,d);
    const east=x>49,west=x< -49;
    const sector=east?[teal,cyan,ice,cyan]:west?[ruby,brass,pink,brass]:[pink,brass,ice,teal];
    const accent=sector[(i*7+1)%4];
    const variation=(i*13+Math.floor(rnd()*4))%4;
    const ad=adPlan.get(i);
    const outerSide=z>125?0:x>150?3:1;
    const active=z<64?2:0,lateral=x<0?1:3;
    rows.forEach((f,j)=>{
      const {box:b,span,skin,line:l}=f;
      const show=core?j===outerSide:j===active||j===lateral||j===0;
      const edge=span*.5-.39;
      const color=west?enamel:east?glass:cobalt;
      const sign=ad?.[0]===j;
      const skinWidth=span-1.14;
      if(core&&!show)return;
      if(variation!==1||j%2===0||sign){
        const sh=sign?(ad[2]?Math.min(4.42,(span-2.61)/4):Math.min(20,high*.76,(span-3.2)*2)):0;
        const sy=sign?sh/2+(high-sh)*ad[3]:0;
        skin(0,(start+end)*.5,.043,skinWidth,high-.17,sign&&ad[2]?2.2:2,11+i*5+j,
          1.37+variation*.19,sign?-sy:.86,sign?posterHues[ad[1]]:accent);
      }
      if(!show){
        b(-edge,(start+end)*.5,.17,.53,high,.49,zinc);
        b(edge,(start+end)*.5,.064,.39,high,.32,color);
        return;
      }
      riser(f,-edge,start,end+.26,accent,(j===active||i%3===0)?1.28:0,j===lateral&&i%4===0);
      b(edge,(start+end)*.5,.29,.62,high,.69,color);
      b(edge+.34,(start+end)*.5,.42,.16,high,.37,alloy);
      if(i%2===0)b(edge-.23,start+high*.37,.66,.084,high*.48,.065,accent,3,1.14);
      // A service shaft on the sunny side, with vented panels below each
      // transfer floor and paired aluminum mullions on the opposite edge.
      if(!sign&&(variation===2||variation===3)){
        const u=span*(variation===2?-.29:.31),wide=variation===2?2.27:1.22;
        b(u,start+high*.48,.31,wide,high*.96,.71,color);
        b(u,start+high*.48,.725,wide*.73,high*.946,.165,zinc,1);
        b(u+wide*.5,start+high*.48,.75,.15,high*.96,.36,alloy);
        if(variation===3)b(u-wide*.35,start+high*.41,.849,.067,high*.73,.047,accent,3,.87);
      }
      const count=Math.ceil(high/(variation===1?10.1:15.7));
      for(let q=1;q<count;q++){
        const y=start+q*high/count;
        if(sign){
          const h=ad[2]?Math.min(4.42,(span-2.61)/4):Math.min(20,high*.76,(span-3.2)*2);
          const cy=start+h/2+(high-h)*ad[3];
          if(Math.abs(y-cy)<h*.5+1.4)continue;
        }
        if((q+1)%3===0||variation===1){
          ledge(f,y,1.07,accent,(q+i+j)%4===0);
          if(j===active&&q%2===0)guard(f,y+.18,span-.55,0,.76);
        }else{
          b(0,y,.16,span+.14,.27,.58,zinc);
          b(0,y-.28,.15,span-.21,.55,.37,iron,1);
          if(i%3===0)b(span*.26,y-.43,.36,span*.34,.066,.076,accent,3,.92);
        }
      }
      if(!core&&high>25&&j===active&&!sign){
        if(west||variation===0)truss(f,-span*.19,span*.41,start+.43,high-.86,accent);
        else {
          const s=span*.31;
          for(let n=-1;n<=1;n++){
            const u=n*s*.69;
            b(u,start+high*.5,.40,.16,high,.71,alloy);
            if(n===1)b(u,start+high*.67,.786,.087,high*.395,.04,accent,3,.91);
          }
        }
      }
      ledge(f,end-.67,.95,accent,i%4===1&&j===active);
      b(0,end-1.33,.25,span-.46,.86,.47,iron,1);
      if(sign){
        const wide=ad[2];
        const h=wide?Math.min(4.42,(span-2.61)/4):Math.min(20,high*.76,(span-3.2)*2);
        const cy=start+h/2+(high-h)*ad[3];
        media(f,cy,ad[1],h,i===2?-.79:0,wide,wide?1.41:1.11);
      }
    });
    // Rooftop mechanical floors. The curtain wall returns to a narrower
    // footprint, creating a terrace beneath the flying outriggers.
    floor(x,end+.254,z,w+.29,d+.29,0,i+31,accent,0);
    const top=end+add;
    if(add>.1){
      const cx=x-w*.1,td=d*.74,tw=w*.64;
      const crown=fronts(cx,z,tw,td);
      crown.forEach((f,j)=>{
        const {span,box:b,skin}=f;
        const trim=span*.5-.17;
        skin(0,end+add*.5,.048,span-.44,add-.51,2,i*5+j+120,1.32,1,accent);
        b(-trim,end+add*.5,.22,.48,add,.49,iron);
        b(trim,end+add*.5,.19,.42,add,.46,zinc);
        b(0,top-.85,.19,span+.23,1.05,.46,iron,1);
        b(0,top-.23,.31,span+.27,.29,.57,alloy);
        if(j===active||j===outerSide||j===0){
          const k=variation===1?-.5:.5;
          b(0,top-1.42,.45,span*.82,.094,.054,accent,3,1.39);
          b(k*(span-.94),end+add*.58,.52,.128,add*.82,.087,accent,3,1.1);
          if(!core&&add>9&&(i+j)%3===0)truss(f,0,span*.64,end+1.03,add-2.64,accent);
        }
      });
      floor(cx,top+.405,z,tw+.22,td+.22,0,i+78,accent,.78);
      // Outboard trusses step the silhouette away from a single box.
      if(!core)for(const side of [-1,1]){
        const a=[x+w*.45,end+.28,z+d*side*.25],b=[x+w*.46,top+1.69,z+d*side*.21];
        beam(a,b,.54,variation%2===0?alloy:cobalt);
        beam(b,[cx+tw*.39,top-1.2,z+d*side*.21],.47,zinc);
        beam([a[0],end+.47,a[2]],[cx+tw*.46,top-.9,z+d*side*.21],.24,alloy);
        solid(b[0],b[1],b[2],.31,.24,.31,ruby,4,1.96);
      }
      const ux=cx-tw*.185,uz=z-td*.228;
      const unitWidth=Math.min(5.42,tw*.45),unitDepth=Math.min(2.73,td*.29);
      chiller(ux,top+.415,uz,unitWidth,unitDepth,accent);
      solid(cx-tw*.28,top+1.38,z+td*.16,tw*.33,2.35,td*.24,zinc,1);
      solid(cx-tw*.28,top+2.63,z+td*.16,tw*.34,.23,td*.25,dark);
      if(!core&&(i%4===0||i===5))collector(cx-tw*.29,top+2.73,z+td*.16,rnd()*TAU);
      else if(i%3===1)aerial(cx-tw*.29,top+2.73,z+td*.16,5+rnd()*7,accent,!core);
      const near=crown[0];
      guard(near,top+.4,tw-.2,0,.09);
    }else{
      const Y=end+2.915;
      plantRoom(t,i,accent);
      floor(x,Y,z,w*.53,d*.41,0,i+141,accent,0);
      chiller(x,Y+.02,z,Math.min(w*.45,6.53),3.24,accent);
      if(i%2===0)collector(x+w*.31,end+.26,z+d*.28,rnd()*TAU);
      else aerial(x+w*.31,end+.26,z+d*.28,7+rnd()*6,accent,true);
      for(let j=0;j<3;j++) floor(x-w*.36,end+2.027,z+(j-1)*2.3,1.24,1.24,1,i*9+j,accent);
      for(const j of [0,2])guard(rows[j],end+.19,w-.4);
    }
  }
  towers.forEach(towerDetail);
  const homes=skyHomes(scene,root,elapsed,common);
  forge({root,towers,elapsed,common,colours,key,solid,beam,media,frame,chiller,homes});
  const updateHomes=homes.finish();
  gallery(towers[18],-1,-1,3.57,teal,76);
  gallery(towers[2],-1,-1,3.21,0xff5683,108);
  // The cold-water mains cross above the rail line, leaving the middle
  // sight line open for the southern observatory.
  for(const index of [3,7]){
    const north=towers[index],south=towers[index+10];
    if(!north||!south)continue;
    const x=north.x,start=north.z+north.d*.5,end=south.z-south.d*.5;
    const y=Math.min(north.bottom+north.height-3,south.bottom+south.height-3,index===7?35.7:43);
    const col=index===3?pink:teal;
    if(end<start||y<24)continue;
    for(let i=-1;i<=1;i++){
      const X=x+i*.97;
      pipe(X,y,start-.1,X,y,end+.1,i===0?.86:.59,i===0?alloy:zinc);
    }
    const span=end-start;
    for(const k of [-1,1]){
      const X=x+1.61*k;
      solid(X,y-.71,(start+end)*.5,.28,.49,span,iron);
      solid(X,y+.87,(start+end)*.5,.24,.24,span,alloy);
      const count=Math.ceil(span/3.86);
      for(let j=0;j<count;j++){
        const z0=start+span*j/count,z1=start+span*(j+1)/count;
        const sign=j%2===1?1:-1;
        beam([X,y+.75*sign,z0],[X,y-.75*sign,z1],.19,zinc);
        solid(X,y,z0,.24,1.68,.25,cobalt);
        if(j%4===1)solid(X,y-.99,(z0+z1)*.5,.26,.067,(z1-z0)*.82,col,3,1.68);
        if(k===1)solid(x,y-.61,z0,3.57,.19,.29,zinc);
      }
    }
  }
  const mat=metals(elapsed);
  for(const [id,b] of batches){
    const geometry=b.round?new T.CylinderGeometry(.5,.5,1,7,1,true):new T.BoxGeometry();
    geometry.setAttribute('finish',new T.InstancedBufferAttribute(new Float32Array(b.k),2));
    const mesh=new T.InstancedMesh(geometry,mat,b.c.length/3);
    mesh.instanceMatrix.array.set(b.p);
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(b.c),3);
    mesh.name=b.round?'Cooling pipes':'Cladding '+id;
    mesh.computeBoundingSphere();root.add(mesh);
  }
  const g=new T.BufferGeometry();
  for(const [attr,dim] of Object.entries({position:3,uv:2,tangentU:3,tangentV:3,spec:4,ink:3})){
    g.setAttribute(attr,new T.Float32BufferAttribute(geo[attr],dim));
  }
  g.setIndex(geo.indices);
  const panels=new T.Mesh(g,panelShader(elapsed,sheet));panels.name='Glass, membranes and media';
  root.add(panels);
  // Cool, humid exhaust leaving a handful of running condenser banks.
  // Particle positions are functions of elapsed time, including during seeks
  // while the cinematic camera is being exported frame by frame.
  if(stacks.length){
    const vapor=new T.ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{elapsed},
      vertexShader:`
        uniform float elapsed;
        varying vec3 tint;
        varying vec2 st;
        varying float gain;
        void main(){
          float id=float(gl_InstanceID);
          float a=fract(.139*elapsed+id*.076923077+floor(id/13.)*.677);
          float gust=sin(id*3.7+elapsed*.95);
          vec3 p=instanceMatrix[3].xyz;
          p.x+=a*a*3.47+gust*a*1.1+.7*sin(id);
          p.y+=a*7.41;
          p.z+=a*a*1.68+sin(id*4.45+elapsed*.63)*a;
          vec4 v=modelViewMatrix*vec4(p,1.);
          float sz=1.87+5.3*a;
          v.xy+=position.xy*vec2(sz,sz*1.14);
          st=uv-.5;
          tint=mix(vec3(.115,.161,.225),instanceColor,.24*(1.-a));
          gain=smoothstep(.005,.11,a)*(1.-smoothstep(.18,.98,a))*
            (1.-smoothstep(94.,161.,-v.z))*smoothstep(.7,3.,-v.z);
          gl_Position=projectionMatrix*v;
        }
      `,
      fragmentShader:`
        varying vec3 tint;
        varying vec2 st;
        varying float gain;
        void main(){
          float a=1.-smoothstep(.04,.52,length(st));
          gl_FragColor=vec4(tint,a*a*gain*.17);
        }
      `
    });
    const plumes=new T.InstancedMesh(new T.PlaneGeometry(),vapor,stacks.length*13);
    plumes.name='Condenser mist';
    stacks.forEach(([x,y,z,col],i)=>{
      for(let j=0;j<13;j++){
        plumes.setMatrixAt(i*13+j,m.makeTranslation(x,y,z));plumes.setColorAt(i*13+j,new T.Color(col));
      }
    });
    plumes.computeBoundingSphere();plumes.boundingSphere.radius+=12;
    root.add(plumes);
  }
  return (time,camera)=>{elapsed.value=time;updateHomes(time,camera);};
}

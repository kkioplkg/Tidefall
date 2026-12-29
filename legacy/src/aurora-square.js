import * as T from 'three';
import {random} from './sky.js';
import {M,P} from './aurora-craft.js';
import {bookOnTable} from './aurora-journal.js';
import {terrace} from './aurora-terrace.js';
import {postOffice} from './quay-mail.js';
import {shopFrames} from './aurora-shops.js';
import {fountains} from './aurora-water.js';
const {PI,sin,cos,hypot,abs}=Math;
const court=11.481,rl=5.688,low=-1.26;
function beds(parent,kit){
 const draw=kit.batch(parent),r=random(518116),jade=[0x35705a,0x67946c,0x558548,0x94ae6d,0x426358];
 const flower=[0xe29882,0xc95048,0xfad8a2,0xecc1e0,0xffebc4,0xcd7765];
 const body=kit.batch(parent);
 // The grass and petals have a fold down the middle, caught by the lanterns.
 const leaf=new T.BufferGeometry();
 leaf.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.5,.39,.24,0,.49,.34,.5,.39,.24,-.27,.68,.71,0,.744,.758,.27,.68,.71,.06,.786,1.11],3));
 leaf.setIndex([0,1,2,0,2,3,1,4,5,1,5,2,2,5,6,2,6,3,4,7,5,5,7,6]);leaf.computeVertexNormals();
 const bloom=new T.BufferGeometry();
 bloom.setAttribute('position',new T.Float32BufferAttribute([0,-.1,0,-.43,.16,.38,.01,0,.69,.481,.16,.39,.033,.28,1],3));
 bloom.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);bloom.computeVertexNormals();
 function tuft(x,z,y,d){
   const a=r()*2*PI;
   for(let u=0;u<9;u++){
     const angle=a+2.4*u,q=.84+r()*.38;
     draw.add(leaf,x,y,z,d*(.151+.22*r()),d*q*(.58+.52*r()),d*(.24+.432*r()),jade[Math.floor(r()*5)],M.leaf,.79+.878*r(),[.042,angle,-.36+.74*r()])
   }
 }
 function petals(x,z,y,base){
   let top=y+.19+r()*.34,xx=x+(r()-.5)*.172,zz=z+(r()-.5)*.131;
   draw.rod([x,y,z],[xx,top,zz],.006,0x628250,M.leaf,.887,4);
   const a=r()*PI,rad=.041+.041*r(),t=flower[r()<.71?base:Math.floor(r()*6)];
   const tilt=r()*.69;
   for(let j=0;j<6;j++){
      draw.add(bloom,xx,top,zz,rad,rad,rad,t,M.leaf,1.24+.618*r(),[.124+tilt,a+j*PI/3,.2]);
   }
   draw.cyl(xx,top+.008,zz,rad*.271,.018,0xf9cf65,M.leaf,1.218,rad*.129,6)
 }
 for(const side of [-1,1])for(let n=2;n<=5;n++){
   const x=n*side*rl;
   body.box(x,-1.103,court,4.686,.299,4.906,0x594c41,M.stone);
   for(const dir of [-1,1]){
      const lip=court+dir*2.334;
      // A timber edge on the low bank doubles as seating around the tree.
      for(let j=0;j<9;j++){
          body.box(x+dir*2.258,-.844,court+(j-4)*.532,.235,.144,.528,0xb3a08b,M.stone);
          body.box(x+(j-4)*.473,-.836,lip,.468,.116,.246,0xbdab8f,M.stone)
      }
      body.box(x,-.965,court+dir*2.453,4.665,.034,.041,P.oxide,M.brass);
      for(let j=-2;j<=2;j++)body.box(x,-.759,lip-dir*(.137+j*.082),3.728,.067,.075,j%2?0x875435:0x99613f,M.oak,1.09);
      for(let a of [-1.96,-1.21,0,1.21,1.96]){
        body.box(x+a,-.797,lip-dir*.162,.073,.093,.503,P.deep,M.copper);
        body.box(x+a,-.773,lip+dir*.112,.076,.056,.058,P.brass,M.brass)
      }
      for(let j of [-1.941,1.941]){
        const u=x+j,v=court+dir*1.932;
        body.cyl(u,-.597,v,.061,.483,P.olive,M.copper,.94,.031,8);
        body.cyl(u,-.332,v,.096,.179,0xffcd83,M.local,1.461,.119,10);
        body.cyl(u,-.203,v,.14,.068,P.deep,M.copper,1,.066,10);
        body.cyl(u,-.241,v,.137,.014,P.brass,M.brass,1,.137,10)
      }
   }
   for(let i=0;i<145;i++){
      const a=(r()-.5)*4.062,b=(r()-.5)*3.918;
      if(hypot(a,b)<.295)continue;
      tuft(x+a,court+b,-.788,.156+r()*.379)
   }
   for(let i=0;i<62;i++){
      const a=(r()-.5)*4.036,b=(r()-.5)*3.743;
      if(Math.max(abs(a),abs(b))<1.029)continue;
      petals(x+a,court+b,-.686,(n+Math.round(r()))%6)
   }
   // Copper plates from the year these plane trees were planted.
   body.box(x-side*2.36,-1.021,court,.074,.154,.531,P.brass,M.brass);
 }
 draw.end('Planters · hellebores, forget-me-nots and grasses');
 body.end('Sitting ledges · oak and copper');
}
export function square(group,kit,city){
 const shops=shopFrames(group,kit),post=postOffice(group,kit);
 kit.sign(group,'Aurora Hotel',0,2.512,4.184,6.764,.55,[['A   U   R   O   R   A',.67,.501]],0,'#ffe3a4','#173534');
 const court=new T.Group();
 court.name='Aurora · fountain court';group.add(court);
 const leaves=new T.Group();
 const book=city.guestbook=bookOnTable(court,kit);
 court.add(leaves);beds(leaves,kit);terrace(leaves,kit);fountains(court,kit);stonework(court,kit);lanterns(court,kit);
 return (t,p,y)=>{
    shops(p,y);post(t,p,y);book.tick(t,p,y);
    const distance=hypot(p.x,p.z-11.48,y-1.);
    court.visible=distance<126&&(p.z>-.45||(y>10&&p.z> -8.16));
    leaves.visible=distance<62
 }
}
function stonework(parent,kit){
 const q=kit.batch(parent),salt=random(439),pave=0x837567;
 // Reuse the level of the resident foot contacts. Flush brass is easy to
 // follow from the arrival crossing, even in a downpour.
 q.box(0,-1.277,11.702,57.8,.061,19.835,pave,M.court,.736);
 for(const s of [-1,1]){
   for(const [x,w,t,n] of [[1.17,.092,P.dark,1],[1.113,.022,P.bright,2],[1.238,.013,P.bright,2],[.779,.018,0x86705b,1]]){
      q.box(x*s,-1.241,10.955,w,.009,18.33,t,n)
   }
   for(const x0 of [0,1,2,3]){
      const x=(8.104+x0*5.688)*s;
      for(const z of [7.474,15.994])q.box(x,-1.242,z,.953,.01,.043,P.oxide,M.copper);
   }
   for(const z of [3.98,4.21,7.11,17.771,18.991]){
      const span=z<8?23.72:26.87;
      q.box((span*.5+1.27)*s,-1.244,z,span,.008,.058,P.oxide,M.copper)
   }
   for(let i=0;i<25;i++){
     const z=2.403+i*.72;
     q.box(.92*s,-1.241,z,.058,.012,.058,i%3?P.brass:P.bright,M.brass,1,[0,PI/4,0])
   }
   for(const x of [0,8.134,11.114,16.841,22.552,28.121]){
     for(let i=0;i<6;i++){
        const xx=(x+salt()*.974)*s,z=17.84+salt()*2.3;
        q.box(xx,-1.237,z,.06+salt()*.159,.009,.043,0x985832,M.leaf,.79+salt()*.311,[0,PI*salt(),0])
     }
   }
 }
 // A pattern of sun and tide set into the centre of the pavement.
 for(const z of [5.701,12.31,18.59]){
   q.cyl(0,-1.2403,z,.73,.009,0x393e40,M.stone,.78,.73,48);
   for(const r of [.22,.61,.68])
     q.hoop(0,-1.234,z,r,.012,P.bright,M.brass,1,[PI/2,0,0]);
   for(let i=0;i<16;i++){
      const a=i*PI/8,v=!(i%4);
      q.box(.415*sin(a),-1.233,z+.415*cos(a),v?.044:.021,.003,v?.359:.221,P.brass,M.brass,.917,[0,a,0])
   }
 }
 // A broad diagonal crossing between the platform and the paved square.
 for(let i=0;i<22;i++){
    const t=i/21,u=-17.62*(1-t)-.91*t,v=33.02*(1-t)+20.437*t;
    const w=3.21+Math.min(i,21-i)*.132;
    q.box(u,-1.248,v,w,.014,.429,0xb8af96,M.stone,.693,[0,-.92,0]);
    for(const side of [-1,1]){
      q.box(u+side*.636*(w*.5+.19),-1.243,v+side*.787*(w*.5+.19),.126,.012,.073,i%3?P.brass:P.bright,i%3?M.copper:M.local,.562,[0,-.92,0])
    }
 }
 q.end('Alluvial limestone · inlaid promenade');
}
function lanterns(parent,kit){
 const b=kit.batch(parent);

 for(const sign of [-1,1]){
    for(let i=1;i<=5;i++){
       const x=i*sign*rl,z=6.46;
       b.cyl(x,-.978,z,.132,.481,P.deep,M.copper,1,.117);
       for(const h of [-.739,1.377,1.845])b.cyl(x,h,z,.127,.074,P.oxide,M.brass);
       b.cyl(x,1.904,z,.19,.117,P.deep,M.copper,1,.091,8);
       b.cyl(x,2.036,z,.063,.181,P.brass,M.brass,1,.039,9);
       b.cyl(x,2.148,z,.117,.062,P.deep,M.brass);
       for(const a of [0,PI/2,PI,PI*1.5]){
          b.rod([x+.14*sin(a),1.34,z+.14*cos(a)],[x+.175*sin(a),1.825,z+.175*cos(a)],.011,P.oxide,M.copper)
       }
       for(const [height,r] of [[-.681,.151],[-.605,.102],[.25,.081],[1.267,.097]])
          b.cyl(x,height,z,r,.032,P.bright,M.brass);
       if(i===5)continue;
       const festoon=u=>[x+rl*sign*u,2.151-.474*4.*u*(1-u),z+.031*sin(u*4)];
       for(let j=0;j<16;j++){
          const a=festoon(j/16),c=festoon((j+1)/16);
          b.rod(a,c,.0091,P.dark,M.dark,1,5);
          if(j%2===0)continue;
          const [u,h,v]=a;
          b.cyl(u,h-.042,v,.029,.074,P.oxide,M.copper,1,.021,7);
          b.ball(u,h-.114,v,[.047,.064,.047],j%4===1?0xffcd8b:0xffe9c4,M.local,2.143,8)
       }
    }
    for(let j=2;j<=5;j++){
      const x=sign*rl*j;
      for(let i=0;i<3;i++){
        const a=i*2.0944+1.021*j;
        const X=x+1.3*cos(a),Z=court+1.28*sin(a);
        b.cyl(X,-.773,Z,.108,.053,P.deep,M.copper,1,.094,9);
        b.cyl(X,-.738,Z,.083,.028,0xffdb97,M.local,.968,.083,9)
      }
    }
 }
 b.end('The tables at dusk · opal lights');
}

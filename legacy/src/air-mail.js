// AIR MAIL · a small, original paper theatre for Lux's projector.
// Four hand-coloured plates, drawn directly at the gate resolution.
// The letter is a folded sheet, with banking in three dimensions.
import {ink} from './lettering.js';
const {cos,sin,PI,min,max,floor,pow,abs,sqrt}=Math;
const tau=PI*2,W=1200,H=720;
const clamp=(a,b=0,c=1)=>Math.min(c,Math.max(b,a));
const smooth=(a,b,v)=>{const r=clamp((v-a)/(b-a));return r*r*(3-2*r)};
const noise=k=>{const q=sin(k*157.3271+1.7)*86433.1319;return q-floor(q)};
const paper='#fce8b5',ivory='#fff4cf',red='#e94d3b',vermilion='#ff7043',copper='#e79a5b',
 navy='#112632',night='#0a1725',coal='#101c2b',blue='#28536a',jade='#438488',mint='#8bc7ae',butter='#ffca69';
const mono='mono';
function theatre(g){
  const rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  function disc(c,x,y,w,h=w,a=0){g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.fillStyle=c;g.fill()}
  function ring(c,x,y,w,h=w,l=2,a=0){g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.lineWidth=l;g.strokeStyle=c;g.stroke()}
  function stroke(c,w,...v){g.beginPath();g.moveTo(...v[0]);for(const a of v.slice(1))g.lineTo(...a);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  function form(c,...v){g.beginPath();g.moveTo(...v[0]);for(const a of v.slice(1))g.lineTo(...a);g.fillStyle=c;g.fill()}
  function inkPath(c,d,w=0){const p=new Path2D(d);if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}else{g.fillStyle=c;g.fill(p)}}
  function mount(x,y,a,s,f){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);f();g.restore()}
  function wash(c1,c2,y=0,h=720){
    const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,c1);q.addColorStop(1,c2);
    rect(q,0,y,W,h)
  }
  function glint(x,y,size,c=paper){
    mount(x,y,0,size,()=>form(c,[0,-1],[.18,-.21],[.74,0],[.18,.18],[0,1.17],[-.2,.19],[-.77,0],[-.2,-.16]))
  }
  function cloud(x,y,s,c){
    mount(x,y,0,s,()=>{
      inkPath(c,'M-195 0h58q14-19 54-14q45-63 124-17q43-6 58 20h71l27 11z');
      rect(c,-83,7,345,2);rect(c,218,-5,103,2);rect(c,-287,-1,114,1)
    })
  }
  function sky(t,inkwell=false){
    wash(inkwell?night:'#163443',inkwell?'#32636b':'#64a7a3',0,559);
    const cx=872-6*t,cy=244+6*sin(t*.37);
    for(let i=0;i<101;i++){
      const r=noise(i),x=noise(i+4)*1270-7*t,y=430*noise(14+i*3);
      if(i%11===3)glint(x,y,6+4*r+2*sin(t*3+i),mint);else disc(mint,x,y,.6+1.37*r)
    }
    ring(mint,cx,cy,218,218,1.1);
    disc(butter,cx,cy,184);
    g.save();g.beginPath();g.arc(cx,cy,184,0,tau);g.clip();
    wash(paper,'#fa7750',cy-183,371);
    for(let i=0;i<28;i++){
      const y=cy+9+i*6.42;
      rect('#a9443d6d',cx-199,y,398,i*.095)
    }
    g.restore();
    ring(inkwell?paper:butter,cx,cy,317,36,3.5,-.211);
    ring(butter,cx,cy,339,47,1,-.211);
    disc(vermilion,cx-237*cos(t*.4),cy+55*cos(t*.4)-27*sin(t*.4),12);
    for(let j=0;j<8;j++){
      const x=(noise(j)*1980+1500-t*(10+j*1.45))%1980-360;
      cloud(x,95+j*54,.55+noise(j*21)*1.23,j%3===0?'#b8d0a779':'#71aca899')
    }
    for(let i=0;i<6;i++)stroke('#9bb89d7a',1,[0,399+i*8],[1200,399+i*8]);
  }
  function blocks(s,baseline,offset,c,side){
    g.save();g.translate(0,baseline);g.scale(s,s);
    const k=floor(offset/56),m=offset-k*56;
    for(let i=-1;i<W/(56*s)+2;i++){
      const a=i+k,h=27+noise(a*1.15)*132,w=34+noise(a)*32;
      const x=i*56-m;
      rect(c,x,-h,w,h+4);rect(side,x,-h,w*.22,h+4);
      if(a%4===0)form(c,[x,-h],[x+w*.69,-h-32],[x+w,-h]);
      if(a%3===0){rect(c,x+5,-h-19,w*.38,23);rect(c,x+10,-h-42,2,36);disc(red,x+11,-h-42,2.3)}
      for(let j=0;j<3;j++)for(let l=14;l<h-6;l+=14)if(noise(a*77+l+j*5.34)>.53)
        rect(l%3?butter:mint,x+w*(.33+j*.19),-l,4.3,5.2)
    }
    g.restore()
  }
  function harbour(t,scroll=1){
    sky(t);
    blocks(.74,474,scroll*t*26,'#46787b','#568582');
    blocks(1.02,530,scroll*t*54,blue,'#203e56');
    blocks(.94,536,scroll*t*94,navy,night);
    wash('#508688','#122d3a',536,194);
    for(let i=0;i<137;i++){
      const z=noise(i*3.7),x=(noise(i)*1550+6200-scroll*t*(11+z*54))%1550-160;
      rect(i%11?i%2?'#193e4f':'#659792':butter,x,540+z*179,13+z*noise(i+1)*138,1.4+2*z)
    }
    const position=1048-scroll*43*t;
    mount(position,544,0,.85,()=>{
      form(night,[-67,0],[-28,-223],[29,-223],[67,0]);
      form(red,[-58,0],[-27,-220],[16,-220],[23,0]);
      form('#f2cd8e',[-46,-87],[20,-87],[20,-47],[-51,-47]);
      form('#f2cd8e',[-32,-182],[19,-182],[19,-140],[-39,-140]);
      rect(night,-44,-232,88,13);rect(paper,-25,-270,50,38);
      for(let j=-1;j<=1;j++)rect(navy,j*25-2,-270,4,38);
      form(night,[-40,-270],[0,-304],[40,-270]);
      stroke(night,3,[0,-304],[0,-339]);
      disc(red,0,-339,5);
      const q=sin(t*1.4);
      form('#ffde8d50',[0,-265],[q*870,-339],[q*870,-166],[0,-245])
    });
  }
  function stamp(x,y,s,colour){
    mount(x,y,-.177,s,()=>{
      ring(colour,0,0,66,66,3);ring(colour,0,0,58,58,1.5);
      ink(g,mono,'04 53',0,-14,18,colour,85,4);
      ink(g,mono,'QUAY',0,17,14,colour,58,4);
      for(let i=-1;i<=1;i++)stroke(colour,2,...Array.from({length:24},(_,j)=>[62+j*6,i*15+4*sin(j*.5)]))
    })
  }
  function border(x,y,w,h,c,d){
    g.lineWidth=4;g.strokeStyle=c;g.strokeRect(x,y,w,h);
    g.lineWidth=1.5;g.strokeRect(x+d,y+d,w-2*d,h-2*d);
    for(const a of [x,x+w])for(const b of [y,y+h]){disc(c,a,b,6.5);disc(coal,a,b,2.6)}
  }
  function letter(x,y,s,a,t){
    mount(x,y,a,s,()=>{
      rect('#03182487',-151,-81,314,185);
      rect('#ffedbc',-154,-90,308,180);
      for(let side of [-90,80])for(let i=0;i<10;i++){
        const j=-153+i*31;form(i%2?red:blue,[j,side+10],[j+13,side+10],[j+19,side],[j+6,side])
      }
      form('#d9b384',[-154,-80],[0,52],[154,-80]);
      form(paper,[-149,-80],[0,28],[150,-80]);
      form(ivory,[-154,80],[0,-3],[154,80]);
      form('#ffe5a6',[-151,-80],[0,28],[151,-80]);
      stroke(copper,1.5,[-152,-80],[0,31],[153,-80]);
      disc('#bb3732',0,25,18);disc(red,-1,23,15);glint(-1,23,11,butter);
      glint(-21,12*t+9,4,butter)
    })
  }
  function plane(x,y,a,bank,pitch,s){
    // Camera-space depth sorting, two wings, keel and airmail stripes.
    const vertex=([u,v,w])=>{
      const h=v*cos(bank)-w*sin(bank),d=v*sin(bank)+w*cos(bank);
      const l=u*cos(pitch)+d*sin(pitch),z=620-u*sin(pitch)+d*cos(pitch);
      return [l*620/z,h*620/z,z]
    };
    const pt=(a,b,k)=>a.map((v,i)=>v*(1-k)+b[i]*k);
    mount(x,y,a,s,()=>{
      const tip=[139,0,0],sects=[];
      for(const dir of [-1,1]){
        const root=[-83,7,dir*9],wing=[-151,-18,dir*111],keel=[-73,46,0];
        const fore=dir===1?ivory:paper,dark=dir===1?copper:'#dd9d68';
        sects.push([dir,root,wing,fore,dark]);
        sects.push([dir,root,keel,dark,red])
      }
      sects.sort((a,b)=>vertex(b[2])[2]-vertex(a[2])[2]);
      for(const [dir,root,wing,c,d] of sects){
        const face=(col,...pts)=>form(col,...pts.map(p=>vertex(p).slice(0,2)));
        face(c,root,wing,tip);
        if(wing[1]<0){
          face(red,pt(root,tip,.05),pt(wing,tip,.05),pt(wing,tip,.092),pt(root,tip,.092));
          face(d,pt(root,tip,.12),pt(wing,tip,.12),pt(wing,tip,.138),pt(root,tip,.138));
          face(red,pt(wing,root,.038),wing,tip)
        }else face(d,root,pt(wing,root,.55),tip)
      }
    })
  }
  function leader(t){
    rect('#ca9259',0,0,W,H);
    const angle=(t/.8%1)*tau-PI/2;
    g.fillStyle='#edc883';g.beginPath();g.moveTo(600,360);g.arc(600,360,900,-PI/2,angle);g.fill();
    for(const r of [285,260,244])ring(navy,600,360,r,r,r===260?5:1.7);
    rect(blue,0,359,1200,2);rect(blue,599,0,2,720);
    ink(g,'narrow',String(3-floor(t/.8)),600,361,355,navy,207);
    for(const x of [140,1060]){
      glint(x,360,39,navy);
      ink(g,mono,'LUX',x,460,25,navy,106,7)
    }
  }
  function title(t){
    harbour(t*.54,.58);
    g.save();g.globalAlpha=.39;rect(coal,0,0,W,H);g.restore();
    border(33,34,1134,652,butter,8);
    ink(g,mono,'PORT  CINEMA     /     NO. 07',600,146,22,ivory,530,8);
    for(const j of [-1,1])glint(600+297*j,145,14,butter);
    mount(598,313,-.096,1,()=>{
      for(const [offset,c] of [[11,navy],[6,red],[0,ivory]])
        ink(g,'narrow','AIR MAIL',offset,offset,218,c,786,9,{slant:.106});
      for(let j=0;j<3;j++)rect(ivory,-393,132+7*j,790,2)
    });
    ink(g,mono,'A   PICTURE   BY   LUX',602,595,19,butter,356,6);
    plane(t*444-281,536-62*t+35*sin(t*4),-.08+.166*cos(t*4),.53*sin(t*3),-.33,.65)
  }
  function dispatch(u){
    harbour(2+.28*u,.31);
    const p=smooth(1.02,3.1,u);
    // A red letter box on the old quay.
    for(let i=0;i<18;i++){
      const x=i*76-50;rect(navy,x-5,550,11,200);
      form(navy,[x,487],[x+17,535],[x,566],[x-17,535]);
      disc(navy,x,555,12)
    }
    rect(night,0,584,W,20);rect(copper,0,584,W,4);
    mount(222-278*smooth(3.27,5.6,u),461,0,1.12,()=>{
      rect('#8b3833',-129,-112,258,371);
      rect(red,-117,-112,211,385);
      disc(red,-13,-166,112,74);
      rect('#ac372e',-134,-165,265,53);rect(red,-136,-166,253,46);
      rect(butter,-143,-125,278,9);
      stroke(night,12,[-10,-239],[-10,-294]);disc(butter,-10,-301,13);
      rect(navy,-88,-71,158,47);rect(copper,-91,-83,167,16);
      border(-85,9,151,118,butter,5);
      ink(g,mono,'POST',-10,49,31,ivory,112,6);
      ink(g,mono,'09',-10,93,28,butter,56,6)
    });
    const k=smooth(2.7,3.39,u);
    const x=215+383*smooth(.02,1.52,u)+867*pow(clamp((u-3.13)/1.9),1.65);
    const y=403-124*p-122*k+19*sin(u*3.66);
    const crease=smooth(0,.73,k),flap=smooth(.23,1,k);
    if(crease<1)mount(x,y,-.08-.28*sin(u*2.27),1,()=>{
      g.scale(1-.2*crease,Math.max(.01,1-crease));
      letter(0,0,.14+1.04*sin(PI*.5*smooth(.1,1.26,u)),0,u)
    });
    if(flap>0)plane(x,y,-.26+sin(u*4.3)*.084,1.44*(1-flap)+.44,-.26,flap*1.05);
    for(let i=0;i<11;i++){
      const r=clamp((u-2.66-i*.032)/1.17),d=153*sin(PI*r);
      glint(592+d*cos(i*7.98),254+d*sin(i*7.98),max(.01,d*.096),ivory)
    }
  }
  function flight(u){
    harbour(u+2,1.96);
    const a=smooth(-.2,2,u),k=smooth(3.9,6.38,u);
    let x=-211+774*a+947*k,y=324-82*sin(u*1.223)-109*k;
    for(let i=0;i<14;i++)glint(x-222-i*41,y+25*sin(u*3-i*.58)+35*cos(i*.45),9*(1-i/15),paper);
    plane(x,y,-.19*cos(u*1.223),.58+.24*cos(u*1.37),-.23-.19*sin(u*1.26),1.13+.37*sin(u*.84));
    for(let i=0;i<6;i++){
      const k=(1287-u*505+265*i),y=541+111*sin(3.732*i);
      if(k< -430||k>1560)continue;
      cloud(k,y,1.32,i%2?'#9bc6aeef':'#faded3bf')
    }
  }
  function ray(x,y,s,a,t){
    const f=sin(t*3.64);
    mount(x,y,a,s,()=>{
      // The far wing dives before the near one lifts.
      const w=-159-99*cos(t*3.64+.52);
      inkPath(jade,'M-67 0Q-36 '+(w*.89)+' 65 '+w+'L50 -38L148 -8Z');
      inkPath(mint,'M-21 -11C-135 -6 -209 24 -410 -41Q-317 13 -139 17L20 19Z');
      inkPath('#73beb1','M-177 15C-101 -61 68 -80 171 -11Q175 -4 116 17Q37 70 -177 15Z');
      inkPath('#bcd9af','M-136 17Q51 46 170 -11Q58 86 -136 17Z');
      inkPath(mint,'M104 -34 Q144 -34 206 -82 Q193 -33 167 -10Z');
      inkPath(paper,'M129 -4 Q170 -2 203 -28 Q190 2 135 15Z');
      disc(night,132,-19,6);disc(ivory,134,-21,2.6);
      for(let i=0;i<19;i++)disc(paper,-105+i*11,-23-19*sin(i*PI/21),2+2*noise(i));
      const d=159+141*f;
      inkPath('#226674','M-126 0Q-70 31 -213 '+d+'Q15 '+(d*.81)+' 59 0Z');
      inkPath('#489796','M-126 0Q-70 31 -213 '+d+'Q-48 '+(d*.63)+' -3 -12Z');
      for(let j=0;j<4;j++){
        const k=j*.14;
        stroke(mint,2.8,[-58-38*k,4],[-57-79*k,d*.38],[-172-44*k,d*.875])
      }
      for(let i=0;i<12;i++)glint(-151+noise(i*3)*102,d*(.2+noise(i+3)*.46),3.2+2.8*noise(i),ivory)
    })
  }
  function estuary(u){
    sky(u+6,true);blocks(.6,515,49*u,blue,navy);
    wash('#25435c',night,512,238);
    for(let i=0;i<16;i++)cloud(1390-(i*222+u*88)%1860,486+i*13,1.43,i%3?'#43889192':'#609c9b68');
    for(let i=0;i<45;i++)rect(mint,1290-(i*351+u*60)%1520,523+191*noise(i),13+44*noise(87+i),1.5);
    const a=clamp((u-.46)/5.0),up=4*a*(1-a);
    for(let i=0;i<91;i++){
      const k=clamp(1.56*u-1.18-1.3*noise(i));
      const x=52+438*noise(i*31)+67*k;
      const y=564-4*k*(1-k)*(71+112*noise(13+i));
      disc(mint,x,y,1.9+3*(1-k),5+3*noise(i*2),.147-.44*k)
    }
    const x=60+1083*a,y=809-478*up,roll=.64*(a-.5);
    const b=clamp(u/6),p=-127+1488*b;
    plane(p,247+63*cos(u*1.41)-136*up,.096*sin(u*1.72),.52+.19*sin(u),-.4,.56);
    ray(x,y,.94,roll,u);
    for(let j=0;j<11;j++)cloud(1500-(230*j+u*102)%2090,649+42*sin(j),1.63,j%2?blue:'#255167');
    rect(blue,0,691,1200,81)
  }
  function cat(u){
    sky(u,true);blocks(1.23,489,u*21,blue,night);
    rect(night,0,416,1200,304);
    for(let j=0;j<5;j++)rect(navy,0,462+j*63,1200,3);
    for(let j=0;j<15;j++){
      const x=j*97-24;const y=75+66*sin(PI*j/13);
      const tw=1+.21*sin(u*2.31+j);
      if(j)stroke(navy,6,[x-97,75+66*sin(PI*(j-1)/13)],[x,y]);
      stroke(night,5,[x,y],[x,y+19]);disc('#fbae4e33',x,y+29,31*tw);disc(butter,x,y+29,10,15);disc(ivory,x-2,y+27,5,8)
    }
    // The discarded last seat becomes a throne.
    mount(822,390,0,1,()=>{
      g.beginPath();g.roundRect(-211,-174,446,358,71);g.fillStyle='#863b39';g.fill();g.strokeStyle=butter;g.lineWidth=6;g.stroke();
      for(let i=0;i<10;i++)disc('#c85c48',-165+i%5*86,-109+120*floor(i/5),8.5);
      rect('#d95437',-266,171,539,56);rect('#962c29',-247,226,512,101);rect(butter,-254,234,532,6);
      rect('#5a2f2d',-79,251,166,55);ink(g,mono,'07',5,280,39,butter,67,12);
      const b=sin(u*3.171);
      inkPath(blue,'M22 167C213 143 354 241 319 '+(15+b*39)+'Q277 '+(-5+b*39)+' 280 52 Q297 165 183 114L85 108Z');
      disc(paper,38,104,131,73,-.07);disc(navy,84,98,83,65,.14);disc(vermilion,108,124,71,38);
      mount(-63+9*cos(2*u),64-33*smooth(.92,2.21,u)+b*4,-.09+.183*sin(2.13*u),1,()=>{
        form(paper,[-99,-10],[-83,-132],[-36,-70],[24,-70],[96,-117],[80,-16]);
        disc(paper,-6,2,94,80);
        inkPath(navy,'M-82 -131L-41 -75 Q-19 -67 -23 -17 Q-31 28 -96 4L-99 -22Z');
        inkPath(vermilion,'M38 -59L96 -117L88 -21Q76 65 15 10Q0 -16 38 -59Z');
        const h=1-smooth(.02,.15,abs(u-3.14)),v=(1-h)*smooth(1.08,1.74,u);
        for(let i of [-1,1]){
          const x=38*i-8,y=-7;
          disc(coal,x,y,19,1.91+19*v);
          if(v>.17){
            disc(i<0?mint:butter,x,y,15,14*v);
            disc(night,x-6,y+1,7,12*v);
            disc(ivory,x+3,y-5*v,4)
          }
          for(let j=0;j<3;j++)stroke(paper,2,[i*66,22+j*5],[i*132,12+j*17])
        }
        form('#a74436',[-17,11],[3,11],[-6,19]);stroke(navy,2,[-6,19],[-5,26]);
        inkPath(navy,'M-22 24Q-13 34 -5 26Q5 33 13 23',2.5)
      });
      const paw=smooth(2.46,3.35,u)*(1-smooth(4.15,5.41,u));
      disc(paper,-46,161,43,20);
      stroke(paper,38,[-78,143],[-168-56*paw,159-75*paw]);
      disc(paper,-174-54*paw,158-75*paw,35,21,-.13)
    });
    const drop=smooth(1.44,3.61,u),flip=smooth(1.79,2.61,u),glide=smooth(.03,2.9,u);
    const x=-260+701*glide,y=289+69*sin(u*2.387)*(1-drop)+284*drop;
    const a=-.05+.214*u-.84*smooth(2.14,3.58,u);
    if(flip<.74)plane(x,y,a,.59+.17*sin(u)-.86*flip,-.35,.85*(1-smooth(.16,.74,flip)));
    if(flip>.14)mount(x,y,u<3.58?a:-.124,1,()=>{
      g.scale(1,smooth(.14,1,flip));letter(0,0,.87,0,u)
    });
    if(u>3.32)stamp(359,554,.68*smooth(3.32,3.61,u),navy)
  }
  function card(item,u){
    rect('#172a36',0,0,W,H);
    border(29,30,1142,660,butter,6);
    mount(600,360,-.018+.008*sin(u),.94+.044*smooth(0,4,u),()=>{
      rect(paper,-512,-308,1024,616);
      rect(navy,-492,-285,984,516);
      const q=item.img,scale=min(984/q.width,516/q.height);
      g.drawImage(q,-q.width*scale/2,-27-q.height*scale/2,q.width*scale,q.height*scale);
      ink(g,'narrow','TIDEFALL',-389,269,34,navy,188,6);
      ink(g,mono,item.en,482,265,21,navy,null,4,{align:'right'});
      stamp(-441,176,.76,red)
    })
  }
  function finale(u){
    rect('#103039',0,0,W,H);
    border(39,37,1122,646,butter,9);
    for(const k of [0,1,2])ring(blue,600,371,571-12*k,146-k*8,1.31,-.386);
    for(let i=0;i<49;i++)glint(79+noise(i+9)*1040,98+noise(102-i)*515,1.9+5*noise(i*1.22),mint);
    disc('#103039',600,352,380,149);
    ink(g,'brush','The End',600,321,135,paper,544,2);
    ink(g,mono,'FOR   FLICKER',600,451,22,butter,262,9);
    for(let i of [-1,1])glint(600+i*348,347,33+8*sin(u*3),vermilion)
  }
  function expose(t,photos=[]){
    g.save();g.scale(g.canvas.width/W,g.canvas.height/H);
    const end=delivery+photos.length*hold,shot=clamp(floor((t-delivery)/hold),0,photos.length-1);
    if(t<2.4)leader(t);
    else if(t<6.4)title(t-2.4);
    else if(t<11.4)dispatch(t-6.4);
    else if(t<17.4)flight(t-11.4);
    else if(t<23.4)estuary(t-17.4);
    else if(t<delivery)cat(t-23.4);
    else if(t<end&&photos[shot]?.img?.naturalWidth)card(photos[shot],(t-delivery)%hold);
    else finale(t-end);
    const fade=min(smooth(0,.31,t),1-smooth(end+2.67,end+3.47,t));
    if(fade<1){g.globalAlpha=1-fade;rect(night,0,0,W,H)}
    g.restore();
  }
  return expose
}
export const delivery=29.4,hold=4.6;
export const duration=count=>delivery+hold*count+3.5;
export function airMail(width=1200){
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.round(width*.6);
 const ctx=canvas.getContext('2d',{alpha:false});
 const expose=theatre(ctx);
 return {canvas,expose}
}

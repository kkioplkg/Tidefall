import {nearVertex,nearFragment,nearTest} from './sightline.js';
import * as T from 'three';
import {residentLook,shoeTint,RECORDER,TEACUP,BAG,REVERSE,DUO,SHORT,WIDE,MONO} from './wardrobe-looks.js';

// Base sRGB values shared with the face mesh. The transform texture stores
// them already converted to linear light, the same way as vertex colours.
export const skinTones=[0xe4b398,0xc98a69,0xf0bca3,0x925b45,0xb97558,0xe4ae87,0xda9d7c,0xa6694c];
const swatches=[
  [[0xe9dac2,0x61203f,0x29324b,0xb49880,0x39ede8],[0x8c3459,0xeee5ce,0x242737,0xd78c73,0x56bdd1],[0x343035,0x99cbd3,0x525878,0x775a6a,0xdd945d]],
  [[0x266074,0xe4dfcb,0x8f94a6,0x253759,0xdf8848],[0xa9563c,0xf4eddc,0x43557a,0x5b313a,0xdcdf96],[0x473858,0xd9cfcb,0x536373,0x272943,0xee6774]],
  [[0xc08a5c,0x2d2337,0x383548,0x87553e,0x7c4061],[0xa69c82,0x272734,0x334961,0x574548,0xe7ac6b],[0x486277,0xdfcdb3,0x28323d,0x363047,0xb3cee1]],
  [[0x2c344a,0xf4e9d4,0x333a52,0xa6afcc,0xb0445e],[0x4c3f54,0xefe4d5,0x49445d,0xb4bccd,0x307786],[0x305563,0xd9c6a4,0x3a4256,0x77b6bd,0xd0925e]],
  [[0xae3b66,0xe9dbd1,0x272c41,0xe89d87,0x76e2c8],[0x365fab,0xe6cbaf,0x293352,0x64afc8,0xe4b656],[0x287776,0xe7dcbb,0x272f3f,0x92c7b6,0xeb7590]],
  [[0x7e865d,0xf2dfc3,0x354766,0x55614b,0xefa557],[0xa25b45,0xded6b8,0x393a51,0x814232,0xe8b773],[0x487293,0xe2d1bd,0x313646,0x354e74,0xefbc6a]],
  [[0x306c70,0xe8d2bb,0x283140,0x264457,0xf6ad64],[0x704475,0xecdbce,0x393957,0x473148,0xe59187],[0x884337,0xd4beab,0x413147,0x572c31,0xf3bc64]],
  [[0x823852,0xebe2d1,0x596383,0xe1c8a6,0xefa15a],[0x354468,0xead7c7,0x9f9791,0xb8c8d4,0x76d2dc],[0x40534a,0xdec6a9,0x36304a,0xbdab94,0xf4ac5a]]
];
export function dyes(values,offset,style,id,name){
  const {colors,cut,print}=residentLook(style,id,swatches[style],name);
  for(let i=0;i<6;i++){
    new T.Color(i===5?skinTones[style]:colors[i]).toArray(values,offset+i*4);
    values[offset+i*4+3]=i===0?cut:i===1?style*8+print:1;
  }
  const shoes=new T.Color(shoeTint(style,id));
  values[offset+11]=shoes.r;values[offset+15]=shoes.g;values[offset+19]=shoes.b;
}

// Original embroidered labels and wrist display. One alpha atlas is shared
// by all outfits. Transparent areas reveal actual cloth underneath.
function patches(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const g=canvas.getContext('2d');
  const poly=(c,...points)=>{
    g.fillStyle=c;g.beginPath();g.moveTo(...points[0]);
    for(const p of points.slice(1))g.lineTo(...p);
    g.closePath();g.fill();
  };
  const txt=(str,y,h,tone,font='Arial')=>{
    g.fillStyle=tone;g.font='900 '+h+'px '+font;
    g.textAlign='center';g.fillText(str,128,y,230);
  };
  const bone='#f9ebd7',gold='#ecab56',red='#dd545d',navy='#202237',mint='#9ee5d6';
  for(let i=0;i<16;i++){
    g.save();g.translate((i%4)*256,(i>>2)*256);
    if(i===1){
      for(let j=0;j<5;j++)poly(j<3?bone:gold,[32+38*j,161],[61+38*j,80],[78+38*j,80],[49+38*j,161]);
      txt('T  I  D  E    /    0 9',206,32,bone);
    }else if(i===4){
      for(let j=0;j<3;j++)poly(j===0?mint:bone,[29+j*39,196-j*26],[106+j*39,90-j*26],[145+j*39,90-j*26],[71+j*39,196-j*26]);
    }else if(i===7){
      g.font='900 212px Georgia';g.textAlign='center';g.lineWidth=25;g.strokeStyle=navy;g.strokeText('R',126,203);
      g.lineWidth=16;g.strokeStyle=bone;g.strokeText('R',126,203);g.fillStyle=gold;g.fillText('R',126,203);
    }else if(i>=8&&i<12){
      const j=i-8;
      g.lineWidth=7;g.strokeStyle=bone;g.beginPath();g.arc(128,125,101,0,Math.PI*2);g.stroke();
      g.fillStyle=navy;g.fill();
      g.fillStyle=j%2?red:gold;
      g.beginPath();g.arc(128,125,69,0,Math.PI*2);g.fill();
      for(let k=0;k<4;k++)poly(navy,[42,128+12*k],[215,128+12*k],[215,133+12*k],[42,133+12*k]);
      poly(bone,[32,168],[127,68],[157,117],[221,62],[152,159],[124,118]);
      txt(['LYRA','NO. 13','MARE','R I V E R'][j],204,22,bone);
    }else if(i===12){
      g.fillStyle='#153635';g.fillRect(0,0,256,256);
      g.strokeStyle=gold;g.lineWidth=5;g.strokeRect(6,7,244,242);
      for(let j=-3;j<=3;j++)poly(gold,[121,124],[132,124],[139+j*26,44+j*j*3],[117+j*26,44+j*j*3]);
      txt('NACRE',190,49,bone,'Georgia');txt('QUAY   /   09',225,19,mint);
    }else if(i===13){
      g.fillStyle=navy;g.fillRect(0,0,256,256);
      g.fillStyle=bone;g.beginPath();g.arc(120,91,62,0,2*Math.PI);g.fill();
      g.fillStyle=navy;g.beginPath();g.arc(149,68,56,0,2*Math.PI);g.fill();
      g.strokeStyle=bone;g.lineWidth=5;g.strokeRect(6,7,244,242);
      txt('PAPER MOON',214,39,bone,'Georgia');
    }else if(i===14){
      for(let j of [-1,1]){
        g.save();g.translate(128,110);g.scale(j,1);
        g.lineWidth=8;g.strokeStyle='#fca4cf';g.stroke(new Path2D('M0 5 Q36 -66 109 -74 Q100 -15 37 1 Q 80 8 72 38 Q 51 74 0 5 M 0 6 L 32 -54'));
        g.restore();
      }
      txt('M O T H',230,38,bone,'Georgia');
    }else if(i===15){
      g.fillStyle='#031221';g.fillRect(0,0,256,256);
      g.strokeStyle='#4dd5c4';g.lineWidth=9;g.beginPath();g.arc(121,126,101,1.93,7.12);g.stroke();
      g.strokeStyle='#ef9956';g.lineWidth=7;g.beginPath();g.arc(121,126,89,3.55,5.04);g.stroke();
      txt('WED    17',89,21,mint);
      txt('22 09',151,53,bone);
      txt('ORBIT   07',182,16,gold);
    }
    g.restore();
  }
  const tex=new T.CanvasTexture(canvas);
  tex.colorSpace=T.SRGBColorSpace;tex.flipY=false;tex.anisotropy=4;
  return tex;
}

export function fabric(poses,spill){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{archiveSeat:{value:-1},pilotSeat:{value:-1},cupSeat:{value:-1},poses:{value:poses},spill:{value:spill||null},badges:{value:patches()}},
    vertexShader:`
      attribute float seat;
      ${nearVertex}
      attribute float pattern;
      uniform float pilotSeat,cupSeat,archiveSeat;
      attribute vec4 dye,tailor;
      attribute vec2 seam;
      uniform highp sampler2D poses;
      varying vec3 world,N,base,local,tag,lamp,heat;
      varying float textile;
      void attach(int b,vec3 positionLocal,vec3 normalLocal,out vec3 pos,out vec3 nn){
        ivec2 px=ivec2(b*3,int(seat));
        vec4 u=texelFetch(poses,px,0),v=texelFetch(poses,px+ivec2(1,0),0),w=texelFetch(poses,px+ivec2(2,0),0);
        vec4 p=vec4(positionLocal,1.);
        pos=vec3(dot(p,u),dot(p,v),dot(p,w));
        nn=vec3(dot(normalLocal,u.xyz),dot(normalLocal,v.xyz),dot(normalLocal,w.xyz));
      }
      void main(){
        closePass=nearCover;
      int row=int(seat),b=int(tailor.x);
        vec4 primary=texelFetch(poses,ivec2(48,row),0);
        int bits=int(primary.w),mask=int(pattern);
        // The reserved 16th bit is stored in the shared signed short buffer.
        if(mask==-32768)mask=32768;
        // The cut mask is constant over each detached part. Rejected
        // triangles collapse outside the clip volume before skinning.
        if(abs(mask)==32765){
          if(((bits&${TEACUP})!=0)!=(mask>0)){
            gl_Position=vec4(2.,2.,2.,1.);return;
          }
        }else if(abs(mask)==32766){
          if((bits&${RECORDER})==0||((seat==archiveSeat)!=(mask>0))){
            gl_Position=vec4(2.,2.,2.,1.);return;
          }
        }else if(abs(mask)==32767?((seat==pilotSeat||(seat==cupSeat&&b==15))!=(mask>0)):mask!=0&&(((bits&abs(mask))!=0)!=(mask>0))){
          gl_Position=vec4(2.,2.,2.,1.);return;
        }
        vec4 secondary=texelFetch(poses,ivec2(49,row),0);
        int style=int(secondary.w)/8;
        vec3 pp=position,nn0=normal;
        if((bits&${REVERSE})!=0&&mask==${BAG}){pp.x=-pp.x;nn0.x=-nn0.x;}
        if((bits&${SHORT})!=0&&b==1&&seam.x<0.)pp.y+=.52*max(0.,-pp.y-44.);
        if((bits&${WIDE})!=0&&(b==4||b==10)){
          float lower=1.-smoothstep(-551.,-158.,pp.y);
          pp.xz*=1.+lower*.145;
        }
        attach(b,pp,nn0,world,N);
        if((b==7||b==13)&&pp.y>-102.){
          // The inner sleeve head is sewn to the chest. Let the outer
          // portion rotate with the arm, especially on seated gestures.
          float s=b==7?-1.:1.;
          float across=((style&1)==0?168.:183.)*s;
          float under=1.-.44*smoothstep(4.,56.,s*pp.x);
          float pinned=smoothstep(-102.,15.,pp.y)*under;
          vec3 anchor,normalAtSeam;
          attach(1,pp+vec3(across,446.,0.),nn0,anchor,normalAtSeam);
          world=mix(world,anchor,pinned);
          N=mix(N,normalAtSeam,pinned);
        }
        if(seam.y>.0001){
          vec3 pos,nn;
          if(seam.x<0.){
            int thigh=int(-seam.x);
            attach(thigh,pp+vec3(thigh==4?96.:-96.,43.,0.),nn0,pos,nn);
          }else attach(b+1,pp+vec3(0.,seam.x,0.),nn0,pos,nn);
          world=mix(world,pos,seam.y);N=mix(N,nn,seam.y);
        }
        if((b==1||b==3)&&position.y<288.){
          // The seat is 89 mm below the hip pivot. Raise the coat front
          // above the lap and gather the excess train onto the seat.
          vec4 root=texelFetch(poses,ivec2(54,int(seat)),0);
          float hip=texelFetch(poses,ivec2(1,int(seat)),0).w;
          float sitting=1.-smoothstep(.70,.79,(hip-root.y)/max(.1,root.w));
          float lap=(1.-smoothstep(-15.,189.,position.y))*smoothstep(-9.,96.,position.z);
          float lift=seam.x<0.?.014:.098;
          if(b==3){
            lap=(1.-smoothstep(157.,288.,position.y))*smoothstep(-9.,75.,position.z);
            lift=.084;
          }
          world.y+=lift*lap*sitting*root.w;
          float seatY=hip-.084*root.w;
          float beneath=max(0.,seatY-world.y);
          world.y+=sitting*beneath*1.026;
          if(beneath>0.&&sitting>.01){
            vec2 forward=vec2(texelFetch(poses,ivec2(3,int(seat)),0).z,texelFetch(poses,ivec2(5,int(seat)),0).z);
            world.xz+=forward*590.*beneath*sitting;
          }
        }
        N=normalize(N);
        base=dye.rgb;
        int slot=int(dye.a);
        bool arm=b==7||b==8||b==13||b==14;
        if((bits&${DUO})!=0&&arm&&mask==0&&slot==(style==7?3:0))slot=style==7?1:3;
        if((bits&${MONO})!=0&&slot==3&&mask==0)slot=0;
        if(slot<6)base*=slot==0?primary.rgb:slot==1?secondary.rgb:texelFetch(poses,ivec2(48+slot,row),0).rgb;
        if(slot==7)base*=vec3(texelFetch(poses,ivec2(50,row),0).w,texelFetch(poses,ivec2(51,row),0).w,texelFetch(poses,ivec2(52,row),0).w);
        textile=(slot==0||slot==3)&&tailor.y!=2.?mod(secondary.w,8.):0.;
        local=position*.001;tag=tailor.yzw;
        if(seat==archiveSeat&&(bits&${RECORDER})!=0&&(b==9||(b==8&&position.y< -175.))&&mask!=32766){
          // The archive glove uses the existing finger bones, not a rigid
          // mitten. Dyed split leather inside and a ribbed outside facing.
          if(slot==5){
             float pad=b==9?smoothstep(102.,133.,-position.y)+smoothstep(42.,52.,position.z)*smoothstep(54.,86.,-position.y):0.;
             float edge=b==9?smoothstep(2.,19.,-position.x):0.;
             base=mix(mix(vec3(.0144,.053,.070),vec3(.041,.117,.121),edge),
                 vec3(.462,.132,.046),min(pad,1.)*smoothstep(-.94,.285,nn0.x));
             tag.x=b==9?9.:8.;textile=0.;
          }else if(b==9&&tag.x==1.)base=vec3(.021,.053,.057);
        }
        lamp=texelFetch(poses,ivec2(56,int(seat)),0).xyz-world;
        heat=texelFetch(poses,ivec2(57,int(seat)),0).rgb;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,
    fragmentShader:`
      ${nearFragment}
      uniform sampler2D spill,badges;
      varying vec3 world,N,base,local,tag,lamp,heat;
      varying float textile;
      void main(){
      ${nearTest}
        vec3 n=normalize(N),view=cameraPosition-world;
        float d=length(view);view/=max(.001,d);
        if(dot(n,view)<0.)n=-n;
        vec3 ray=reflect(-view,n);
        float f=1.-max(dot(n,view),0.),fr=f*f;
        vec2 at=vec2((world.x+192.)/384.,1.-(world.z+36.)/192.);
        vec3 bounce=texture2D(spill,clamp(at,.001,.999)).rgb;
        if(any(lessThan(at,vec2(0.)))||any(greaterThan(at,vec2(1.))))bounce=vec3(0.);
        if(world.z<-350.){
          vec2 row=abs(vec2(world.x+151.,world.z+420.));
          float salon=max(1.-smoothstep(4.,11.,abs(row.x-27.)),0.);
          bounce=vec3(.07,.112,.22)+vec3(.39,.174,.059)*salon*smoothstep(5.,13.,row.y);
        }
        float m=floor(tag.x+.5);
        vec3 color=base;
        if(m==6.||m==10.){
          vec4 label=texture2D(badges,tag.yz);
          if(label.a<.38)discard;
          color=label.rgb;
        }
        float closeUp=1.-smoothstep(1.3,3.4,d);
        if(textile>.5&&d<13.&&m!=6.){
          vec2 t=local.xy+vec2(.72,.16)*local.z;
          float pin=abs(fract(t.x*41.)-.5);
          float h=abs(fract(t.y*16.)-.5),v=abs(fract(t.x*16.)-.5);
          float a=1.-smoothstep(3.3,13.,d);
          if(textile<1.5){
            float plaid=step(.3,h)+step(.3,v);
            color*=1.-.22*plaid*a;
            color+=a*vec3(.063,.034,.014)*(1.-smoothstep(.009,.026,min(h,v)));
          }else if(textile<2.5){
            color*=1.+a*.49*(1.-smoothstep(.026,.081,pin));
          }else if(textile<3.5){
            float chevron=fract(42.*t.y+abs(fract(28.*t.x)-.5));
            color*=1.+.15*a*(2.*chevron-1.);
          }else if(textile<4.5){
            float lane=abs(fract(t.y*6.)-.5);
            color=mix(color,color*.41+vec3(.024,.042,.08),a*step(.28,lane));
            color+=a*vec3(.044,.032,.023)*(1.-smoothstep(.007,.023,abs(lane-.22)));
          }else{
            float star=sin(dot(t,vec2(88.,214.)))*sin(dot(t,vec2(218.,-95.)));
            color+=a*vec3(.057,.021,.081)*smoothstep(.78,.97,star);
          }
        }
        if(m==0.||m==7.||m==8.||m==9.||m==1.){
          vec2 uv=local.xy+vec2(.64,.87)*local.z;
          float grain=fract(52.982*fract(dot(uv,vec2(19.614,93.23))))-.5;
          float rib=m==8.?sin(uv.x*1340.):sin(dot(uv,vec2(1771.,1281.)))*sin(dot(uv,vec2(981.,-1786.)));
          float twill=sin(dot(uv,vec2(848.,512.)));
          color*=1.+closeUp*(grain*.22+rib*(m==8.?.19:.071)+(m==7.?.088:.018)*twill);
        }
        vec3 l=normalize(vec3(-.52,.81,.24)),r=normalize(vec3(.73,.31,-.55));
        float key=max(dot(n,l),0.),fill=max(dot(n,r),0.);
        vec3 ambient=mix(vec3(.128,.104,.145),vec3(.36,.42,.58),n.y*.5+.5);
        vec3 lit=color*(ambient+vec3(.66,.596,.53)*key+vec3(.16,.25,.43)*fill+bounce*1.04);
        vec3 localLight=normalize(lamp+vec3(.0001));
        float strength=clamp(max(heat.x,max(heat.y,heat.z)),0.,1.);
        lit*=1.-.34*strength;
        lit+=color*heat*(.041+.96*max(0.,dot(n,localLight)));
        float gloss=m==2.?1.:m==1.?.49:m==3.?.19:m==9.?.14:m==5.?.096:.022;
        float shine=pow(max(dot(normalize(view+l),n),0.),mix(11.,98.,gloss));
        float rim=pow(max(dot(normalize(view+r),n),0.),mix(12.,106.,gloss));
        lit+=(shine*vec3(1.,.85,.69)+rim*vec3(.34,.74,1.2))*(.012+.31*gloss);
        lit+=fr*(vec3(.035,.073,.165)+bounce*.23)*(.33+gloss);
        lit+=heat*(.043*fr+(.017+.29*gloss)*pow(max(dot(n,normalize(view+localLight)),0.),mix(13.,85.,gloss)));
        if(m==1.||m==2.){
          float sky=exp(-20.*abs(ray.y-.42))+.46*exp(-28.*abs(ray.y+.37));
          lit+=sky*(vec3(.19,.26,.46)+bounce)*gloss;
        }
        if(m==3.)lit+=color*vec3(.127,.073,.051)*(1.-key);
        if(m==4.||m==10.)lit=color*1.47;
        float haze=1.-exp(-.000016*d*d);
        gl_FragColor=vec4(mix(lit,vec3(.043,.063,.13),haze),1.);
      }
    `
  });
}

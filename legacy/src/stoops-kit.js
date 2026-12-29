import * as T from 'three';
import {ink} from './lettering.js';

// Local axes are right, up, out. Each block is one indexed draw, including
// the moving fabric and rotors. Index ranges trim fittings with distance.
export const METAL=1,WOOD=2,GLAZE=3,LAMP=4,WEAVE=5,PANE=6,LEAF=7,
  CLOTH=8,MESH=9,VENT=10,PRINT=11,ROTOR=12,CANE=13,HOUR=14,MINUTE=15,SECOND=16;
const tau=Math.PI*2;
const tint=new Map();
const table=c=>{
  if(Array.isArray(c))return c;
  if(!tint.has(c))tint.set(c,new T.Color(c).toArray());
  return tint.get(c);
};

function atlas(){
  const paper=document.createElement('canvas');
  paper.width=512;paper.height=512;
  const g=paper.getContext('2d');
  for(const [i,text] of ['BAND  98.6','AC / 04','M-17','SOLAR','CH. 03','TAPE','AIR','NOVA'].entries()){
    const y=i*64;
    g.fillStyle=i===0?'#4a2c24':'#192337';
    g.fillRect(0,y,512,64);
    g.fillStyle=i%2===0?'#df9c65':'#a8cabb';
    for(let k=0;k<4;k++)g.fillRect(25+9*k,y+13,5,37);
    ink(g,i%2===0?'mono':'parallel',text,257,y+32,33,'#eedcb9',Math.min(308,42*text.length),5);
    g.fillRect(451,y+16,33,3);g.fillRect(451,y+34,28,5);
  }
  const t=new T.CanvasTexture(paper);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  return t;
}

export function makeHouseMaterial(scene){
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:{value:0},fade:{value:new T.Vector3(1,1,1)},art:{value:atlas()},spill:{value:scene.userData.spill}},
    vertexShader:/*glsl*/`
    attribute vec4 finish;
    attribute vec3 reflected;
    uniform float time;
    uniform vec3 fade;
    varying vec3 p,n,wp,eye,rgb,soft;
    varying vec2 st;
    flat varying int id;
    flat varying float weight;
    void main(){
      p=position;n=normal;
      rgb=finish.rgb*1.5;soft=reflected*2.;st=uv;
      int type=int(finish.a*255.+.5);
      id=type%32;
      weight=fade[type/32];
      if(id==8){
        float a=time*1.57+position.x*1.84;
        p.z+=pow(1.-st.y,1.6)*(.067*sin(a)+.024*cos(a*2.135));
      }else if(id==7){
        p.x+=st.y*.029*sin(2.1*time+p.x*3.11+p.y*1.35);
        p.z+=st.y*.014*sin(time*1.445+p.y*5.);
      }else if(id==12||id>=14){
        float a=id==12?time*2.4:id==14?.794125-time*.00014544:
          id==15?-3.03687-time*.001745329:-.10471976*time;
        mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
        p.xy=uv+r*(p.xy-uv);
        n.xy=r*n.xy;
      }
      vec4 w=modelMatrix*vec4(p,1.);
      wp=w.xyz;
      eye=(cameraPosition-w.xyz)*mat3(modelMatrix);
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,
    fragmentShader:/*glsl*/`
    uniform sampler2D art,spill;
    varying vec3 p,n,wp,eye,rgb,soft;
    varying vec2 st;
    flat varying int id;
    flat varying float weight;
    float hash(vec2 v){
      vec3 q=fract(v.xyx*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float line(float x,float w,float aa){
      return 1.-smoothstep(w,w+aa,abs(x));
    }
    void main(){
      if(weight<.999){
        float screen=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(weight<=screen)discard;
      }
      float d=length(eye);
      vec3 V=eye/max(d,.001);
      vec3 N=n*inversesqrt(max(dot(n,n),.000001));
      if(dot(N,V)<0.)N=-N;
      float rim=pow(1.-clamp(dot(V,N),.0,1.),3.);
      vec2 planar=abs(N.y)>.606?p.xz:abs(N.z)>.61?p.xy:p.zy;
      vec2 aa=max(vec2(.00008),fwidth(planar));
      float grain=(hash(floor(planar*97.))-.5)*(1.-smoothstep(.006,.024,aa.x));
      vec3 c=rgb;float spec=.034;
      if(id==1||id==12||id==10)spec=.237;
      if(id==2){
        float detail=sin(planar.y*61.+sin(planar.x*3.4+planar.y*16.));
        c*=.862+.1*detail*(1.-smoothstep(.024,.081,aa.y));
      }
      if(id==3)spec=.153;
      if(id==5||id==8){
        spec=.008;
        float weave=.28*sin(planar.y*182.)*(1.-smoothstep(.006,.026,aa.y));
        c*=.938+weave;
        if(id==8){
          float aaY=max(.011,fwidth(st.y));
          if(rgb.r>.27&&rgb.g<.19){
            c+=vec3(.48,.33,.19)*line(st.y-.493,.026,aaY);
          }else if(rgb.b>.225){
            c*=1.-.5*line(fract(st.y*6.)-.456,.084,aaY*4.);
          }
        }
      }
      if(id==7){
        c*=.67+st.y*.45;
        spec=.042;
      }
      if(id==9||id==10||id==13){
        float stride=id==13?15.:id==9?25.:27.;
        vec2 cell=planar*stride;
        vec2 a=aa*stride;
        float l=line(fract(cell.y)-.5,.121,max(.035,a.y*.61));
        float crossbar=line(fract(cell.x)-.5,.095,max(.034,a.x*.67));
        if(id==10)c*=.21+.92*l;
        else c*=.35+.85*max(crossbar,l);
      }
      vec3 light=texture2D(spill,vec2((wp.x+192.)/384.,1.-(wp.z+36.)/192.)).rgb;
      light*=1.-smoothstep(3.5,14.,wp.y);
      vec3 bounce=vec3(.171,.199,.315)*(.91+.41*N.y)+light*.39+soft;
      vec3 specLight=vec3(.062,.086,.173)*rim;
      float shine=pow(max(.0,dot(reflect(-V,N),vec3(.226,.881,.413))),23.);
      float occlusion=.59+.41*smoothstep(.02,.54,p.z);
      vec3 outc=(c*(bounce+grain*.081)+spec*specLight*2.13+shine*spec*.42)*occlusion;
      if(id==4||id>=14)outc=rgb;
      if(id==11)outc=rgb*texture2D(art,st).rgb;
      if(id==6){
        // A shallow, linen-lined window box behind the physical jambs.
        // The gauze is in front of the frosted inner screen.
        vec2 inner=st-clamp(.071*V.xy/max(.095,V.z),vec2(-.77),vec2(.77));
        float u=inner.x,v=inner.y;
        float s=hash(floor(rgb.gb*614.));
        float b=.63+s*.33;
        float roll=(1.-smoothstep(.0,.013,abs(v-b)));
        float blind=smoothstep(b,b+.012,v);
        float fold=sin(39.*st.x+sin(18.*st.x)*1.39+st.y*.46);
        float fabric=.59+.24*fold+.107*cos(st.x*82.);
        float panel=1.-smoothstep(.017,.038,abs(fract(u*1.47)-.5));
        float curtain=smoothstep(.11+s*.31,.14+s*.31,abs(st.x-.5));
        float wash=1.-smoothstep(.11,.87,length(vec2(u-.38,v-.595)));
        float shadow=.38+.62*smoothstep(-.08,.46,v);
        vec3 room=rgb*(.35+.63*wash)*shadow;
        room*=1.-.4*panel;
        room*=1.-blind*(.61+.08*cos(v*81.));
        room*=mix(1.,fabric,curtain);
        room+=.114*rgb*roll;
        vec2 edge=min(st,1.-st);
        room*=.45+.55*smoothstep(.0,.087,min(edge.x,edge.y));
        outc=room+vec3(.012,.016,.033)+vec3(.044,.083,.159)*rim;
      }
      float k=max(0.,d-10.);
      float haze=.00065*k+.176*(1.-exp(-k*.019));
      vec3 air=mix(vec3(.043,.022,.059),vec3(.077,.063,.131),smoothstep(4.,70.,wp.y));
      gl_FragColor=vec4(mix(air,outc,exp(-haze)),1.);
    }`});
}

export function tools(seed){
  let u=0,level=0;
  const verts=[],attr=[],tex=[],light=[],faces=[[],[],[]];
  const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  function point(p,t,c,k){
    const i=verts.length/3;
    verts.push(p[0]+u,p[1],p[2]);tex.push(k===ROTOR||k>=HOUR?t[0]+u:t[0],t[1]);
    attr.push(...table(c),k+32*level);
    return i;
  }
  const area=[[0,0],[1,0],[1,1],[0,1]];
  function q(a,b,c,d,color,kind=0,uv=area){
    const i=point(a,uv[0],color,kind);
    point(b,uv[1],color,kind);point(c,uv[2],color,kind);
    faces[level].push(i,i+1,i+2);
    if(d){point(d,uv[3],color,kind);faces[level].push(i,i+2,i+3)}
  }
  function skin(rows,c,k=0){
    const n=rows[0].length;
    for(let i=0;i<rows.length;i++)for(let j=0;j<n;j++){
      const a=point(rows[i][j],[j/(n-1),i/(rows.length-1)],c,k);
      if(i*j)faces[level].push(a-n-1,a-n,a,a-n-1,a,a-1);
    }
  }
  function panel(x,y,d,w,h,c,k=0,uv=area){
    q([x-w/2,y-h/2,d],[x+w/2,y-h/2,d],[x+w/2,y+h/2,d],[x-w/2,y+h/2,d],c,k,uv);
  }
  function print(x,y,d,w,h,id,glow=.71){
    const hi=.997-id*.125,lo=hi-.12;
    panel(x,y,d,w,h,[glow,glow,glow],PRINT,[[.007,lo],[.993,lo],[.993,hi],[.007,hi]]);
  }
  function box(x,y,z,w,h,d,c,k=0){
    const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z+d/2,a=z-d/2;
    const A=[l,b,a],B=[r,b,a],C=[r,t,a],D=[l,t,a];
    const E=[l,b,f],F=[r,b,f],G=[r,t,f],H=[l,t,f];
    q(E,F,G,H,c,k);q(A,E,H,D,c,k);q(F,B,C,G,c,k);
    q(D,H,G,C,c,k);q(A,B,F,E,c,k);
    if(a>.052)q(B,A,D,C,c,k);
  }
  function rod(p,s,r,c,k=METAL,n=5){
    const start=new T.Vector3(...p),end=new T.Vector3(...s),a=end.clone().sub(start).normalize();
    const U=new T.Vector3(0,1,0);
    if(Math.abs(a.y)>.96)U.set(1,0,0);
    U.cross(a).normalize().multiplyScalar(r);
    const V=new T.Vector3().crossVectors(a,U);
    const delta=Array.from({length:n+1},(_,i)=>U.clone().multiplyScalar(Math.cos(i*tau/n)).addScaledVector(V,Math.sin(i*tau/n)));
    skin([start,end].map(p=>delta.map(q=>p.clone().add(q).toArray())),c,k);
  }
  function pipe(points,r,c,k=METAL,n=5){
    for(let i=1;i<points.length;i++)rod(points[i-1],points[i],r,c,k,n);
  }
  function lathe(x,y,d,pts,c,k=METAL,n=10,fwd=false){
    skin(Array.from({length:n+1},(_,i)=>pts.map(([h,r])=>{
      const a=Math.cos(i*tau/n)*r,b=Math.sin(i*tau/n)*r;
      return fwd?[x+a,y+b,d+h]:[x+a,y+h,d+b];
    })),c,k);
  }
  function lamp(x,y,d,c,power=1,falloff=1.8){
    light.push([x+u,y,d,table(c).map(v=>v*power),falloff]);
  }
  function finish(parent,mat,name,x,z,nx){
    const g=new T.BufferGeometry(),bounce=[];
    const base=faces[0].length,mid=base+faces[1].length;
    g.setIndex(faces.flat());
    for(let i=0;i<verts.length;i+=3){
      const x=verts[i],y=verts[i+1],d=verts[i+2];
      let a=0,b=0,c=0;
      for(const [X,Y,D,col,f] of light){
        if(Math.abs(x-X)>4.45||Math.abs(y-Y)>4.15)continue;
        const w=1./(1.+f*((x-X)**2+(y-Y)**2+(d-D)**2));
        a+=col[0]*w;b+=col[1]*w;c+=col[2]*w;
      }
      bounce.push(a,b,c);
    }
    // Keep edge positions precise in the long street view and pack only
    // low-frequency quantities like lamp bounce and the metallic finish.
    g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));
    const packed=(a,k)=>Math.max(0,Math.min(255,Math.round(a*k)));
    const inks=Uint8Array.from(attr,(v,i)=>i%4===3?v:packed(v,170));
    g.setAttribute('finish',new T.Uint8BufferAttribute(inks,4,true));
    g.setAttribute('reflected',new T.Uint8BufferAttribute(Uint8Array.from(bounce,v=>packed(v,127.5)),3,true));
    g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
    const normals=Int8Array.from(g.attributes.normal.array,v=>Math.round(v*127));
    g.setAttribute('normal',new T.Int8BufferAttribute(normals,3,true));
    const o=new T.Mesh(g,mat);o.name=name;
    o.rotation.y=nx*Math.PI*.5;o.position.set(x,0,z);
    parent.add(o);
    const fade=new T.Vector3(1,1,1);
    const depth=Math.max(Math.abs(g.boundingBox.min.x),Math.abs(g.boundingBox.max.x));
    const last=z>64?59:79;
    o.onBeforeRender=()=>{
      mat.uniforms.fade.value.copy(fade);
      mat.uniformsNeedUpdate=true;
    };
    return (eye,f)=>{
      const dx=(eye.x-x)*nx,dz=Math.max(0,Math.abs(eye.z-z)-depth);
      const far=f*Math.hypot(dx,eye.y-9.7,dz);
      o.visible=dx>-.06&&far<last&&dx*f<49;
      if(o.visible){
        g.setDrawRange(0,far<25.6?g.index.count:far<47?mid:base);
        const blend=Math.min(1,(last-far)/7,(49-dx*f)/5);
        fade.set(blend,Math.min(blend,(47-far)/5),Math.min(blend,(25.6-far)/3.7));
      }
    };
  }
  return {rand,q,skin,box,panel,print,pipe,rod,lathe,lamp,finish,
    move(v){u=v},detail(t,fn){const keep=level;level=Math.max(level,t);fn();level=keep}};
}

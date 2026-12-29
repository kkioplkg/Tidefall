import * as T from 'three';

// The nine terraced roofs share one batch, from the square all the
// way to the 62nd floor. Dimensions are relative to the last storey. Positive
// local Z always looks onto the square, including on the opposite row.
const sun=0xffd59e,ice=0x95dfeb,ruby=0xf16853,bark=0x975739,oak=0xca8356,
      bone=0xe4d4bf,dusk=0x343047,clay=0xab503d,graphite=0x262c3c,iron=0x49546a,
      pewter=0x9197a8,copper=0xb78456,teal=0x366876,reed=0x517d63;
const tau=2*Math.PI,S=[-1,1],cap=1.4195,deck=.133;
const steel=1,gold=2,timber=3,leaf=4,panel=5,water=6,grille=7;
const lum=[ice,sun,ice,sun,ice,sun,sun,ice,sun];
const coats=[0x47455b,0x324c57,0x414a5b,0x68483e,0x304956,0x643d38,0x504453,0x83624d,0x394555];

const vertexShader=/* glsl */`
attribute vec4 finish;
uniform float pulse;
uniform vec4 site[9];
varying vec4 tone;
varying vec3 pt;
void main(){
  tone=finish;pt=position;
  // Sweep seconds around EPOCH's fixed axle using the game's own clock.
  if(finish.a==5.*64.+12.){
    vec2 axle=site[5].xy+vec2(0.,.96);
    float a=.104719755*pulse;
    pt.xz=axle+mat2(cos(a),sin(a),-sin(a),cos(a))*(pt.xz-axle);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
}
`;
const fragmentShader=/* glsl */`
varying vec4 tone;
varying vec3 pt;
uniform vec4 site[9];
uniform float pulse;
float band(float d,float halfWidth){
  float w=max(.0001,fwidth(d));
  return 1.-smoothstep(halfWidth-.55*w,halfWidth+.55*w,abs(d));
}
float seam(float d,float spacing,float w){
  float k=abs(fract(d/spacing+.5)-.5)*spacing;
  return band(k,w)*(1.-smoothstep(spacing*.24,spacing*.76,fwidth(d)));
}
float softBox(vec2 p,vec2 halfSize,float feather){
  vec2 r=abs(p)-halfSize;
  return 1.-smoothstep(-feather,feather,max(r.x,r.y));
}
float halo(vec2 p,vec2 radius){
  vec2 q=p/radius;
  return exp(-dot(q,q));
}
vec3 deckFinish(vec3 base,float id){
  bool inset=id>29.;
  int index=int(id-(inset?30.:20.)+.5);
  vec4 ref=site[index];
  vec2 p=pt.xz-ref.xy;
  if(ref.y> -420.)p.y=-p.y;
  vec2 rim=ref.zw;
  vec2 main=rim*vec2(.48,.449);
  vec2 q=vec2(p.x,p.y+.96);
  vec2 delta=abs(q)-main;
  vec2 lip=rim-abs(p);
  float edge=min(lip.x,lip.y),box=max(delta.x,delta.y);
  vec3 lamp=index==0||index==2||index==4||index==7?vec3(.29,.72,1.):vec3(1.,.52,.22);
  vec3 col=base;
  if(inset){
    float joint=max(seam(q.x,.17,.007),seam(q.y+floor(q.x/.17)*.943,2.7,.012));
    float arc=sin(11.*q.x)*.044+cos(25.*q.x)*.029;
    float glow=exp(-abs(delta.x)*1.8)+exp(-abs(delta.y)*2.);
    vec3 wood=base*(.67+arc-.37*joint)+lamp*(.026+.108*glow);
    vec2 stair=p-vec2(.8-main.x,.16-main.y);
    wood*=1.-.83*softBox(stair,vec2(.48,1.15),.41);
    if(index==3){
      vec2 booth=vec2(abs(p.x)-main.x*.5,q.y);
      wood+=lamp*.133*halo(booth,vec2(1.72,2.12));
      wood*=1.-.71*softBox(booth,vec2(1.,1.24),.532);
      wood*=.36+.64*smoothstep(.412,1.09,main.y-abs(q.y));
    }else if(index==1){
      wood*=1.-.82*softBox(vec2(p.x-.467,q.y),vec2(2.76,1.667),.377);
      wood*=1.-.77*softBox(vec2(p.x-.467,q.y+main.y-.64),vec2(2.8,.395),.381);
    }else if(index==2){
      wood*=1.-.71*softBox(q-vec2(.3,.28),vec2(1.76,1.5),.319);
      wood*=smoothstep(.03,.788,main.x-abs(p.x));
    }else{
      wood*=.31+.29*seam(q.x+.515,1.95,.172);
    }
    col=wood;
  }else{
    // Storm drains, modular inlays, flush service hatches and embedded
    // lighting leave the full setback clear of both doors and flight paths.
    float fade=smoothstep(0.,1.1,edge)*smoothstep(0.,.79,box);
    float joint=max(seam(p.x,1.142,.014),seam(p.y,.762,.012));
    float run=seam(p.y,.149,.008);
    if(index==3||index==7||index==5)joint=max(run,seam(p.x+.45*floor(p.y/.149),2.94,.012));
    float fine=(.67+.083*sin(46.*p.y+sin(p.x))+.061*cos(6.87*p.x));
    col=base*(.38+.49*fade)*(fine-.34*joint);
    vec2 wing=abs(vec2(abs(p.x)-rim.x*.634,p.y))-vec2(.115*rim.x,1.49);
    col*=.53+.47*smoothstep(.0,.73,max(wing.x,wing.y));
    float vent=band(lip.y-.64,.18)*smoothstep(1.9,2.6,lip.x);
    col=mix(col,vec3(.018,.021,.038)+.106*seam(p.x,.123,.011),vent);
    if(index==1){
      // VECTOR's narrow all-weather running loop wraps around the court.
      vec2 end=abs(p)-rim+vec2(4.56);
      float lane=length(max(vec2(0.),end))-3.32;
      float stripe=band(lane,.663);
      float ticks=seam(p.x,1.94,.028)*band(p.y-rim.y+1.22,.293);
      vec3 rubber=vec3(.046,.084,.108)+vec3(.014,.031,.046)*cos(p.x*.417+p.y*.063);
      col=mix(col,rubber+vec3(.315,.185,.104)*ticks,stripe);
      col+=vec3(.162,.245,.284)*band(abs(lane)-.631,.031);
      col+=vec3(.421,.143,.061)*band(lane,.091)*step(end.x,.137)*step(p.y,.1);
      col+=vec3(.217,.286,.31)*band(p.x+4.523,.11)*stripe;
    }else{
      float zGuide=lip.y-(index==7?1.96:1.46);
      float slot=band(zGuide,.268)*smoothstep(2.51,2.62,lip.x);
      float seg=abs(mod(p.x+.917,1.834)-.917);
      col=mix(col,vec3(.011,.018,.03)+.023*seam(p.y,.096,.029),slot);
      float hatch=band(abs(zGuide)-.25,.019)+band(seg-.827,.022);
      float bulbs=step(seg,index==7?.189:.531);
      if(index==3||index==6)bulbs*=step(.3,cos(1.703*p.x+.12));
      if(index==4||index==8)bulbs*=step(-1.,p.y);
      col+=slot*(hatch*vec3(.108,.079,.061)+lamp*band(zGuide,.052)*bulbs*.58);
      col+=lamp*slot*.089*exp(-14.*zGuide*zGuide);
      col+=lamp*.149*exp(-abs(box)*2.05)*step(abs(q.x),main.x+.29);
      col+=lamp*.087*exp(-3.*abs(edge-1.5));
      float pool=halo(vec2(seg,zGuide),vec2(.771,.531));
      col+=lamp*.074*pool*smoothstep(2.6,3.,lip.x);
      float grate=band(lip.x-1.39,.619)*smoothstep(2.29,2.531,lip.y);
      if(index!=3&&index!=7)
        col=mix(col,vec3(.012,.019,.032)+vec3(.073,.089,.11)*seam(p.y,.197,.034),grate*.83);
      col+=vec3(.172,.133,.099)*band(edge-.94,.021);
      if(index==3||index==7){
        vec2 q=vec2(abs(p.x)-rim.x*.65,p.y-rim.y*.57);
        float access=softBox(q,vec2(1.39,.523),.015);
        float cuts=max(seam(q.x,.491,.037),seam(q.y,.91,.028));
        col=mix(col,vec3(.056,.062,.094)+lamp*(.16+.093*cos(3.112*q.x))*(1.-cuts),access);
        col+=lamp*.088*halo(q,vec2(1.248,.876));
        col+=lamp*.086*halo(vec2(p.x,p.y-rim.y*.51),vec2(2.4,.556));
      }else if(index==0||index==4||index==8){
        vec2 q=vec2(p.x,p.y-rim.y*.55);
        float hazard=band(q.y,.299)*smoothstep(1.82,1.92,lip.x);
        vec3 line=index==8?vec3(.394,.172,.036):vec3(.078,.125,.136);
        col=mix(col,vec3(.009,.021,.041)+line*seam(p.x+.785*q.y,.663,.125),hazard*.72);
      }else{
        vec2 q=p-vec2(0.,.451*rim.y);
        float glass=softBox(q,vec2(3.493,.458),.034);
        col=mix(col,vec3(.014,.032,.064)+lamp*.268*(1.-seam(q.x,.593,.037))*(1.-seam(q.y,.997,.066)),glass);
      }
    }
  }
  return col;
}
void main(){
  vec3 dx=dFdx(pt),dy=dFdy(pt),axis=cross(dx,dy);
  vec3 N=axis*inversesqrt(max(dot(axis,axis),1.e-21));
  vec3 V=cameraPosition-pt;
  float dist=max(length(V),.01);
  V/=dist;
  float id=floor(tone.a+.5);
  float mat=mod(id,64.);
  vec3 c=tone.rgb;
  float up=max(0.,N.y);
  vec3 R=reflect(-V,N);
  float edge=pow(1.-abs(clamp(dot(N,V),-1.,1.)),3.);
  float glint=pow(max(0.,dot(R,vec3(.538,.71,-.452))),14.);
  float grain=sin(179.*pt.x+sin(62.*pt.z)+pt.y*73.)*sin(93.*pt.y+96.*pt.z);
  if(mat>19.5){
    c=deckFinish(c,mat)+vec3(.055,.067,.071)*glint;
  }else if(mat<9.5){
    float rim=mat==1.||mat==2.?.13:.026;
    float spec=mat==2.?.4:mat==1.?.31:.081;
    float fill=.25+.39*up+dot(N,vec3(.045,.02,-.117));
    if(mat==3.){
      float s=pt.y*1.731+pt.z;
      c*=.89-.37*seam(s,.132,.007)+.053*sin(s*36.+sin(pt.x*2.7));
    }else if(mat==4.){
      fill+=.19;
    }else if(mat==5.){
      fill+=.24;
      c*=1.-.57*max(seam(pt.x,.238,.009),seam(pt.z,.166,.007));
      c+=vec3(.077,.099,.153)*smoothstep(.47,.91,R.y);
      spec=.4;
    }else if(mat==6.){
      vec2 q=pt.xz;
      float v=sin(q.x*6.5-q.y*7.4+.53*pulse)+cos(q.y*13.2+sin(q.x*7.9)-.64*pulse);
      float crest=.1+v*.073+sin(q.y*25.+v)*.047;
      c+=vec3(.18,.65,.75)*crest+vec3(.043,.125,.168);
      c+=vec3(.33,.457,.52)*glint*max(0.,v);
      c*=1.-.14*max(seam(q.x,.234,.008),seam(q.y,.234,.01));
      fill=1.08;
    }else if(mat==7.){
      c*=.86-.65*seam(pt.y+.63*pt.z,.098,.022);
    }
    c=c*(fill+.037*grain)*vec3(.96,.95,1.061)+vec3(.63,.74,.91)*(spec*glint+rim*edge);
    int i=int(floor(id/64.));
    vec4 origin=site[i];
    vec2 q=pt.xz-origin.xy;
    q.y=q.y*(origin.y< -420.?1.:-1.)+.96;
    if(i==3){
      float spot=halo(vec2(abs(q.x)-origin.z*.24,q.y),vec2(1.153,1.377));
      float bar=halo(vec2(q.x,q.y+origin.w*.45-.464),vec2(3.7,.555));
      c+=vec3(1.,.531,.212)*(.169+1.23*c)*(.9*spot+.55*bar)*(.23+.77*up);
    }
    if(i==2||i==4){
      float row=i==2?halo(vec2(q.x,q.y+origin.w*.45-.68),vec2(2.94,.643)):
        halo(q,vec2(2.411,2.717));
      c+=vec3(1.,.722,.354)*(.176+.63*c)*row;
    }
    if(i==1)c+=vec3(.043,.123,.182)*halo(q-vec2(.46,.13),vec2(1.985,1.292))*(.36+.6*up);
  }
  vec3 haze=mix(vec3(.109,.059,.069),vec3(.064,.05,.091),smoothstep(0.,53.,pt.y));
  gl_FragColor=vec4(mix(haze,c,exp(-max(0.,dist-8.)*.00113)),1.);
}
`;

// Compact indexed geometry. A common vertex format lets furniture,
// fixture trims and weatherproof surfaces use one depth-writing pass.
function batch(){
  const xyz=[],finish=[],color=new T.Color(),idx=[[],[],[]];
  function polygon(points,col,mat=0,tier=0,energy=1){
    const start=xyz.length/3;
    color.set(col).multiplyScalar(energy);
    for(const p of points){
      xyz.push(...p);finish.push(color.r,color.g,color.b,mat);
    }
    for(let j=2;j<points.length;j++)idx[tier].push(start,start+j-1,start+j);
  }
  function finishBlock(root,material){
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    geom.setAttribute('finish',new T.Float32BufferAttribute(finish,4));
    geom.setIndex(idx.flat());
    geom.computeBoundingSphere();
    const mesh=new T.Mesh(geom,material);
    mesh.name='Waterline · roof gardens';
    geom.computeBoundingBox();
    const bounds=geom.boundingBox;
    const shell=idx[0].length,forms=shell+idx[1].length,full=forms+idx[2].length;
    mesh.onBeforeRender=(renderer,scene,camera)=>{
      const p=camera.position,dist=bounds.distanceToPoint(p)*(camera.userData.lodScale||1);
      // Aerial approaches keep every structural silhouette. Only the
      // below-horizon reflection and distant views from the street can
      // drop the frames and furnishings behind the parapets.
      const hidden=p.y<0||(p.y<14&&dist>345);
      geom.setDrawRange(0,hidden?shell:dist<75?full:forms);
    };
    root.add(mesh);
  }
  return {polygon,finishBlock};
}

function lot(batch,forms,o,end,n,front,ledges){
  const {w,d,cx,cz}=o,W=w*.5+.21,D=d*.5+.21;
  const A=w*.24,B=d*.2245,zc=-.96;
  const pit=n===1||n===2||n===3||n===4;
  const y0=pit?-1.21:deck;
  const L=-A+.11,R=A-.11,F=pit?Math.min(zc+B-.11,d*.5-5.13):zc+B-.11,K=zc-B+.11;
  const diameter=F-K,center=(F+K)*.5;
  const light=lum[n];
  const finish=n===1||n===3||n===5?copper:iron;
  const world=(x,y,z)=>[o.x+x,end+y,o.z+front*z];
  let tier=0;
  function poly(points,col,mat=0,energy=1){
    batch.polygon(points.map(([x,y,z])=>world(x,y,z)),col,n*64+mat,tier,energy);
  }
  function skin(points,y,top,col,mat=0,energy=1,floor=false){
    const lower=points.map(([x,z])=>[x,y,z]),upper=points.map(([x,z])=>[x,top,z]);
    for(let k=0;k<points.length;k++){
      const j=(k+1)%points.length;
      poly([lower[k],lower[j],upper[j],upper[k]],col,mat,energy);
    }
    poly(upper,col,mat,energy);
    if(floor)poly(lower,col,mat,energy);
  }
  function box(x,y,z,w,h,d,c,m=0,angle=0,energy=1,under=false){
    const C=Math.cos(angle),T=Math.sin(angle);
    const corners=[[-w*.5,d*.5],[w*.5,d*.5],[w*.5,-d*.5],[-w*.5,-d*.5]];
    skin(corners.map(([a,b])=>[x+a*C-b*T,z+a*T+b*C]),y,y+h,c,m,energy,under);
  }
  function strip(x,y,z,w,d,c,m=0,angle=0,energy=1){
    const C=Math.cos(angle)*.5,T=Math.sin(angle)*.5;
    poly([[-w,d],[w,d],[w,-d],[-w,-d]].map(([a,b])=>[x+a*C-b*T,y,z+a*T+b*C]),c,m,energy);
  }
  function glow(x,y,z,w,h,d,c=light,l=1.37){
    box(x,y,z,w,h,d,c,10,0,l,true);
  }
  function round(x,y,z,r,h,c,m=0,s=10,energy=1){
    const p=[];
    for(let i=0;i<s;i++)p.push([x+r*Math.sin(i*tau/s),z+r*Math.cos(i*tau/s)]);
    skin(p,y,y+h,c,m,energy);
  }
  function ring(x,y,z,r,t,c,m=0,count=26,l=1){
    for(let i=0;i<count;i++){
      const a=i*tau/count,b=(i+1)*tau/count;
      poly([[a,r],[a,r-t],[b,r-t],[b,r]].map(([q,f])=>[x+Math.sin(q)*f,y,z+Math.cos(q)*f]),c,m,l);
    }
  }

  // Keep the original chamfer, overhang and slab underside. Lower only
  // the service recess behind the glazed rooms, outside the public HALO loft.
  const outline=[[-W+cx,D],[W-cx,D],[W,D-cz],[W,-D+cz],[W-cx,-D],[-W+cx,-D],[-W,-D+cz],[-W,D-cz]];
  const hole=[[L,F],[R,F],[R,F],[R,K],[R,K],[L,K],[L,K],[L,F]];
  const level=(p,y)=>[p[0],y,p[1]];
  for(let i=0;i<8;i++){
    const j=(i+1)%8,u=outline[i],v=outline[j],a=hole[i],b=hole[j];
    const path=[u,v,b];if(i%2===0)path.push(a);
    poly(path.map(p=>level(p,deck)),coats[n],20+n);
    const underside=p=>world(p[0],-.134,p[1]);
    const m=pit?b:[0,0],k=pit?a:m;
    forms.face(underside(u),underside(v),underside(m),underside(k),9);
    if(pit&&!(i%2))poly([level(a,y0),level(b,y0),level(b,deck),level(a,deck)],bark,timber);
  }
  strip(0,y0,center,R-L,diameter,pit?bark:graphite,pit?30+n:1);
  if(pit)strip(0,y0-.16,center,R-L,diameter,graphite);
  if(pit)for(const [x,z,wid,dep] of [[0,F,R-L,.12],[0,K,R-L,.12],[L,center,.12,diameter],[R,center,.12,diameter]]){
    box(x,y0-.16,z,wid,.162,dep,iron);
  }
  tier=1;

  const astro=n===0||n===6;
  const green=n===4;
  const sundeck=n===7;
  const dial=n===5;
  const court=n===1;
  const bay=n===8;
  const bistro=n===3;
  const library=n===2;
  const mast=n%3===0;
  const c0=zc-B,c1=zc+B;
  // The outer steel edges and chassis remain at their previous heights.
  // All furnishings sit inside the existing flight clearance.
  function chassis(){
    if(sundeck)return;
    const roof=cap-.129,pole=cap-.146;
    if(astro||dial||bay){
      box(0,deck,zc,2*A-.24,.771,2*B-.3,graphite,grille);
      for(const side of S){
        box(0,.324,zc+side*(B-.134),2*A-.38,.476,.096,iron,grille);
        glow(0,.684,zc+side*(B-.077),A*1.48,.061,.069,light,.734);
        box(A*side-side*.121,deck,zc,.112,.823,2*B-.3,copper,gold);
      }
      box(0,.88,zc,2*A,.141,2*B,finish,steel,0,1,true);
      box(0,1.021,zc,2*A-.246,.1,2*B-.196,graphite,grille);
    }
    for(const s of S){
      const u=s*(A-.082),z=zc+s*(B-.079);
      box(u,roof,zc,.164,.129,2*B,finish,steel,0,1,true);
      box(0,roof,z,A*2-.329,.129,.158,finish,steel,0,1,true);
      for(const side of S){
        const x=(A-.105)*side;
        box(x,deck,z,.16,pole-deck+.033,.17,iron,steel);
        box(x,deck,z,.198,.229,.157,finish,steel);
      }
      if(pit){
        box(s*(A-.146),deck,center,.12,.46,diameter,finish,timber);
        const open=s<0?1.24:0;
        box(open*.5,deck,zc+s*(B-.121),2*A-.318-open,.29,.213,iron,grille);
        box(open*.5,.419,zc+s*(B-.121),2*A-.318-open,.047,.226,bone,steel);
        glow(0,deck-.42,s>0?F-.027:K+.027,A*1.69,.055,.059,light,1.8);
      }
    }
    if(green){
      const count=Math.ceil(B*2/1.84);
      for(let j=1;j<count;j++){
        const z=c0+2*B*j/count;
        box(0,cap-.077,z,2*A-.31,.077,astro?.116:.082,finish,steel,0,1,true);
      }
    }else if(pit){
      const count=Math.ceil(A*2/1.86);
      for(let j=1;j<count;j++){
        const x=-A+2*A*j/count;
        box(x,cap-.096,zc,bay?.189:.101,.096,2*B-.29,finish,steel,0,1,true);
      }
    }
    if(mast){
      round(0,y0,0,.192,cap-y0,copper,gold,8);
      round(0,cap,0,.059,3.272-cap,copper,gold,8);
      round(0,3.2495,0,.084,.123,ruby,10,8,1.91);
      round(0,1.55,0,.131,.091,iron,steel,8);
      round(0,1.67,0,.107,.061,bone,steel,8);
    }
  }
  chassis();

  function sprig(x,y,z,size,key,c=reed){
    // Paired angular leaves with different tips and a lower colour.
    const count=6;
    for(let i=0;i<count;i++){
      const a=tau*i/count+key,dx=Math.cos(a),dz=Math.sin(a),depth=size*(.83+.15*Math.sin(i*2.79+key));
      const px=x+dx*depth*.37,pz=z+dz*depth*.37;
      const h=y+depth*.62;
      poly([[x,y,z],[px-dz*size*.191,h,pz+dx*size*.191],[x+dx*depth*.729,y+depth,z+dz*depth*.729],
        [px+dz*size*.191,h,pz-dx*size*.191]],i%2?c:0x799b63,leaf);
    }
  }

  // The former machine wings become planters, sun loungers or cooling
  // intakes. Match each panel, weather cap and circular mounting flange.
  function outrigger(side){
    const x=side*.317*w,sideWidth=.115*w,lid=.106*w;
    if(sundeck){
      box(x,deck,0,sideWidth,.537,3.01,bark,timber);
      box(x,.666,0,lid,.079,2.77,oak,timber);
      for(const j of S){
        const u=x+j*.651;
        box(u,.743,0,.841,.157,2.149,graphite,steel);
        box(u,.899,0,.818,.147,2.052,0xdacbaf);
        box(u,1.046,-.782,.763,.056,.447,bone);
        box(u,1.046,.411,.647,.054,.519,j===side?teal:clay);
        box(u,1.091,.493,.642,.013,.039,bone);
        box(x+j*(sideWidth-.099)/2,.67,0,.099,.352,3.01,oak,timber);
        box(x+j*(lid-.119)/2,.745,0,.119,.3595,2.77,copper,gold);
        round(x,.741,j*.71,.115,.478,sun,10,8,1.49);
        round(x,1.218,j*.71,.162,.0355,copper,gold,8);
        glow(x,.445,j*1.511,sideWidth*.563,.061,.028,light,.838);
      }
      return;
    }
    if(bay||n===0){
      box(x,deck,0,sideWidth,.274,3.01,graphite,steel);
      box(x,.405,0,sideWidth,.617,3.01,bay?teal:iron,grille);
      box(x,1.022,0,lid,.0825,2.77,bay?iron:0x232b42,bay?steel:panel);
      for(const s of S){
        glow(x,.799,s*1.508,lid*.549,.059,.041,bay?sun:ice,.818);
        const u=x+(lid-.17)*s*.5;
        box(u,.274,0,.14,.748,3.008,bay?copper:pewter,steel);
        if(bay){
          box(x,1.105,.71*s,.804,.117,.967,s===side?oak:0x9a5839,timber);
          for(let i of S)box(x+.248*i,1.209,.71*s,.053,.0445,.947,graphite);
          strip(x,1.251,.71*s,.214,.261,bone,10,0,.711);
        }else{
          for(let j=-3;j<=3;j++){
            box(x,1.1,.71*s+.132*j,.779,.1535,.084,j%2?pewter:iron,steel);
          }
        }
      }
      return;
    }
    const garden=pit&&(!green||side===-1);
    const foil=garden?bark:iron;
    box(x,deck,0,sideWidth,garden?.469:.889,3.01,foil,garden?timber:grille);
    if(garden){
      box(x,.602,0,lid,.033,2.77,graphite);
      for(const s of S){
        box(x+s*(sideWidth-.109)/2,.601,0,.109,.421,3.01,bark,timber);
        box(x,.922,s*.71,sideWidth,.1,.096,copper,gold);
        box(x+s*(lid-.114)/2,1.022,0,.114,.0825,2.77,copper,gold);
        box(x,.601,s*1.441,sideWidth,.421,.128,bark,timber);
        box(x,1.022,s*1.335,lid,.0825,.1,copper,gold);
      }
    }else box(x,1.022,0,lid,.0825,2.77,pewter,steel);
    for(const s of S){
      const u=x+s*(sideWidth*.5-.053);
      box(u,.217,0,.105,.817,.119,finish,steel);
      glow(x,.73,1.517*s,sideWidth*.62,.084,.034,light,.857);
      const z=.71*s;
      if(garden){
        // Cold-climate grow lights supported by the planter itself.
        for(const j of S)box(x+j*.383,1.02,z,.056,.235,.047,copper,gold);
        ring(x,1.2255,z,.493,.072,light,10,6,.78);
        ring(x,1.2535,z,.408,.032,copper,gold,10);
        sprig(x,.636,z,.59,n+s,0x91c477);
        for(let i of S){
          sprig(x+i*lid*.269,.636,z,.491,n+i,0x93ab65);
          sprig(x+i*lid*.172,.636,z+i*.228,.436,n+i+.738,0x6c9973);
        }
      }else{
        round(x,1.1045,z,.493,.097,copper,gold,6);
        round(x,1.2015,z,.408,.019,graphite,0,10);
        tier=2;
        for(let j=0;j<7;j++){
          const a=tau*j/7;
          strip(x+.222*Math.cos(a),1.229,z+.222*Math.sin(a),.253,.086,pewter,1,a-.33);
        }
        round(x,1.2205,z,.093,.033,iron,steel,8);
      }
      tier=1;
    }
  }
  for(const s of S)outrigger(s);

  function stair(){
    // Seven full-depth risers up to the rear service walk.
    const x=L+.704,rise=(deck-y0)/7,run=.291;
    for(let i=0;i<7;i++){
      const z=K+run*(i+.5),h=rise*(7-i);
      box(x,y0,z,.981,h,run,graphite,steel);
      strip(x,y0+h+.012,z,.981,run-.033,i===0?copper:oak,timber);
      if(i%2===0)glow(x,y0+h-.066,z+run*.5,.793,.027,.029,light,1.24);
    }
    const u=x+.489;
    for(let i=0;i<=2;i++)box(u,deck-rise*3*i,K+run*(.5+3*i),.046,.827,.049,copper,gold);
    const z0=K+run*.5,z1=z0+6*run,h0=deck+.827,h1=h0-rise*6;
    for(const a of S)poly([[u+a*.026,h0,z0],[u+a*.026,h1,z1],[u+a*.026,h1-.058,z1],[u+a*.026,h0-.058,z0]],bone,steel);
    poly([[u-.026,h0,z0],[u+.026,h0,z0],[u+.026,h1,z1],[u-.026,h1,z1]],copper,gold);
    tier=2;
    for(let j=0;j<3;j++){
      const x=R-.492-j*.167;
      box(x,y0,F-.064,.118,.38+j*.07,.116,j%2?copper:iron,steel);
    }
    tier=1;
  }
  function booth(x,z,width,side,c){
    box(x,y0,z,width,.315,.694,graphite,steel);
    box(x,y0+.315,z,width,.163,.688,c);
    box(x,y0+.287,z+.371*side,width,.632,.176,c);
    box(x,y0+.911,z+.371*side,width,.046,.193,copper,gold);
    for(const s of S)box(x+s*(width*.5-.038),y0+.468,z,.076,.171,.676,bark,timber);
    tier=2;
    for(let j=-1;j<=1;j++)box(x+j*width*.296,y0+.486,z+.229*side,width*.279,.318,.132,
      j===0?0xd28a62:0xbf8c70,0,.099*j);
    tier=1;
  }
  function pendant(x,z,bottom,r,c){
    round(x,bottom+r*.69,z,.018,cap-bottom-r*.69,iron,steel,6);
    round(x,bottom,z,r*.878,r*.77,c,10,8,1.76);
    round(x,bottom+r*.717,z,r,.058,copper,gold,8);
    round(x,bottom+r*.71+.058,z,r*.524,.062,clay,gold,8);
  }
  function setting(x,y,z,seat){
    round(x,y,z,.156,.022,bone,0,10);
    round(x,y+.022,z,.114,.019,seat>0?0xb7523e:oak,0,8);
    box(x+.249,y,z+.049*seat,.131,.022,.184,0xb49d8b);
    box(x-.214,y,z,.022,.019,.23,pewter,steel);
    round(x+.164,y,z-.211*seat,.049,.107,bone,steel,7);
  }
  function dinner(){
    const spacing=2*A/Math.ceil(2*A/1.86);
    for(const s of S){
      const x=s*(A-1.5*spacing),z=center+.149;
      for(const dir of S)booth(x,z+dir*1.009,2.341,dir,dir>0?clay:0x783744);
      for(const dir of S){
        const u=x+dir*.702;
        box(u,y0,z,.129,.746,.644,iron,steel);
        box(u,y0+.044,z,.409,.071,.722,copper,gold);
        pendant(s*(A-spacing*(dir===1?1:2)),z,.624,.257,sun);
      }
      const y=y0+.792;
      box(x,y-.097,z,2.182,.079,1.147,oak,timber);
      strip(x,y,z,2.083,1.043,0xd5a878,timber);
      strip(x,y+.011,z,.257,1.033,0x704053);
      tier=2;
      for(const a of S)for(const b of S)setting(x+a*.58,y+.016,z+b*.31,b);
      round(x,y+.022,z,.087,.218,teal,steel,8);
      sprig(x,y+.234,z,.263,7);
      round(x-.16,y+.029,z-.11,.063,.15,sun,10,8,1.52);
      tier=1;
    }
    // A serving counter with a rail for glassware.
    box(.344,y0,K+.37,6.307,.906,.53,bark,timber);
    box(.344,y0+.906,K+.37,6.452,.076,.661,oak,timber);
    glow(.344,y0+.818,K+.641,6.27,.047,.04,sun,1.9);
    for(const dir of S){
      const z=F-.534;
      box(dir*2.579,y0,z,3.618,.566,.53,graphite,steel);
      for(let i=-2;i<=2;i++)sprig(dir*2.58+i*.674,y0+.563,z,.64+.26*Math.cos(i*2),i);
      // Pleated cloth side valances clip onto the steel canopy.
      const border=dir*(A-.152),edge=dir*(A-spacing);
      for(let i=0;i<6;i++){
        const low=c0+.224+i*.877,high=low+.788;
        const m=.5*(border+edge);
        for(const x of [border,edge]){
          poly([[x,1.332,low],[m,1.178,low],[m,1.178,high],[x,1.332,high]],i%3?0x993d36:0xda895a);
        }
      }
    }
    tier=2;
    for(let i=0;i<15;i++){
      const u=-2.363+.311*i+(i>7?.57:0),k=.12+.049*(i%4);
      round(u,y0+.984,K+.421,.08,k,[teal,bone,copper][i%3],steel,6);
      round(u,y0+.984+k,K+.421,.034,.073,bone,steel,6);
    }
    tier=1;
  }
  function club(){
    // Recreation room, 2.74 × 1.525 m table and 15.25 cm net.
    const x=.467,z=center+.035,y=y0+.76;
    for(const s of S){
      box(x+s*.986,y0,z,.101,.723,1.105,graphite,steel);
      box(x+s*.986,y0+.113,z,.173,.077,1.387,pewter,steel);
      booth(x+s*1.29,K+.569,2.24,-1,teal);
    }
    box(x,y-.121,z,2.74,.121,1.525,0x236095);
    strip(x,y+.015,z,2.74,.029,bone,10,0,.928);
    for(const s of S){
      strip(x,y+.014,z+s*.739,2.74,.033,bone,10,0,.931);
      strip(x+s*1.349,y+.014,z,.033,1.48,bone,10,0,.931);
      box(x,y-.04,z+s*.854,.049,.237,.049,bone,steel);
    }
    box(x,y,z,.022,.1525,1.772,graphite,grille);
    glow(x,y+.1525,z,.032,.021,1.81,bone,.926);
    strip(x,y0+.012,z,5.481,3.093,0x21505b);
    for(const s of S){
      strip(x,y0+.029,z+s*1.519,5.46,.051,bone);
      strip(x+s*2.701,y0+.029,z,.051,3.084,bone);
      glow(x+s*.87,cap-.19,z,1.153,.078,.164,ice,1.461);
    }
    box(.1,cap-.117,z,2*A-.38,.081,.142,iron,steel);
    for(const side of S){
      const u=R-.424,q=z+side*.785;
      box(u,y0,q,.626,.49,1.267,0x4a3541,timber);
      sprig(u,y0+.48,q,.827,side);
      sprig(u,y0+.48,q-.39,.514,side+3);
    }
    tier=2;
    for(const s of S){
      const u=x+s*.897,q=z+.347*s;
      round(u,y+.022,q,.118,.042,s>0?ruby:graphite,0,10);
      strip(u+.1*s,y+.035,q-.146,.067,.184,oak,3,.71*s);
    }
    round(x-.57,y+.016,z-.169,.041,.072,bone,10,8,1.24);
    box(L+.469,y0,F-.643,.443,.423,.418,pewter);
    round(L+.469,y0+.422,F-.643,.058,.19,clay,steel,7);
    tier=1;
  }
  function bookGarden(){
    const q=center+.317;
    for(let i=0;i<2;i++){
      const z=q+(i===0?1:-1)*1.02;
      booth(.33,z,3.059,i===0?1:-1,i===0?0x3c6474:0x486065);
    }
    strip(.33,y0+.011,q,3.464,2.661,0x644059);
    for(const side of S){
      const x=.33+side*.672;
      round(x,y0+.036,q,.082,.504,copper,gold,8);
      round(x,y0+.507,q,.522,.078,oak,timber,12);
      tier=2;
      for(let k=0;k<3;k++){
        box(x+.074,y0+.586+.039*k,q,.283,.039,.36,[clay,teal,bone][k],0,.463*k);
      }
      round(x-.221,y0+.588,q+.212,.073,.092,bone,0,8);
      tier=1;
    }
    const back=K+.34;
    box(.513,y0,back,4.837,1.766,.47,bark,timber);
    for(let j=0;j<4;j++){
      const y=y0+.06+j*.409;
      box(.513,y,back+.245,4.818,.046,.307,copper,gold);
      glow(.513,y+.351,back+.262,4.704,.037,.276,sun,1.22);
      tier=2;
      for(let k=0;k<25;k++){
        box(-1.689+.18*k,y+.044,back+.25,.133,.181+.05*((k+j)%3),.178,
          [bone,oak,clay,ice,reed,teal][(k*5+j+j*k)%6]);
      }
      tier=1;
    }
    for(const s of S){
      const x=s*(R-.506);
      box(x,y0,q+.62,.831,.572,3.45,iron,steel);
      for(let j=0;j<5;j++)sprig(x,y0+.56,q-.69+j*.619,.602+.47*Math.sin(j*1.97)**2,j);
      pendant(x,q+.379,.571,.218,ice);
      box(x*.5,cap-.063,q+.379,Math.abs(x),.062,.067,iron,steel);
    }
    // Partial shade above the shelves, open over the readers' tables.
    for(let i=0;i<5;i++)box(0,1.201,K+.225+i*.228,2*A-.39,.09,.152,oak,timber,0,1,true);
  }
  function farm(){
    for(let x of [-1.53,.44,2.333]){
      box(x,y0,center,1.247,.591,diameter-.569,teal,steel);
      box(x,y0+.591,center,1.076,.099,diameter-.73,graphite);
      for(const side of S){
        box(x+side*.553,y0+.583,center,.073,.117,diameter-.684,copper,gold);
        glow(x+side*.553,y0+.689,center,.029,.042,diameter-.697,light,.829);
      }
      for(let i=0;i<8;i++){
        const z=K+.616+i*(diameter-1.23)/7;
        const key=i*2.639+x;
        sprig(x+.17*Math.sin(key),y0+.679,z,.711+.258*Math.cos(key),key,
          x<0?0x89b570:x>1?0xd2b45b:0x54ab7d);
        sprig(x-.261,y0+.679,z+.116,.463,key+2);
      }
      box(x,1.19,center,.147,.146,diameter-.31,pewter,steel,0,1,true);
      glow(x,1.11,center,.159,.078,diameter-.311,x<0?0xefaaca:sun,1.689);
    }
    for(let j=0;j<4;j++){
      const q=K+.69+j*1.338;
      box(0,1.224,q,2*A-.29,.022,.144,copper,gold);
    }
  }

  if(pit)stair();
  if(court)club();
  if(bistro)dinner();
  if(library)bookGarden();
  if(green)farm();

  // Keep HALO's full apartment ceiling. The water sits in a raised
  // 1.26 m tray reached by a stair, with two private sun decks alongside.
  function plunge(){
    const r=A-1.393,b=B-.197;
    box(0,deck,zc,2*r+.184,1.097,2*B-.095,teal,grille);
    box(0,1.221,zc,2*r,.175,2*b,0x1a5681,water);
    for(const s of S){
      const z=zc+s*b;
      box(0,1.163,z,r*2+.179,cap-1.163,.318,bone);
      glow(0,.923,zc+s*(B-.04),A*1.275,.05,.057,ice,.941);
      const u=s*(A-.685);
      const run=.312,steps=7;
      box(u,deck,c0+B-run*steps*.5,1.26,cap-deck,2*B-steps*run,oak,timber);
      for(let i=0;i<steps;i++){
        const q=c1-run*(i+.5),height=(cap-deck)*(i+1)/(steps+.14);
        box(u,deck,q,1.26,height,run,oak,timber);
        strip(u,deck+height+.013,q,1.192,.071,copper,gold);
      }
      box(s*(A-.044),deck,zc,.088,cap-deck,2*B,teal,grille);
      box(s*r,1.226,zc,.138,cap-1.226,2*b+.12,bone);
      // Submerged ceramic treads and parallel steel grab strips.
      for(let j=0;j<3;j++){
        const q=zc+1.147+j*.31;
        strip(s*(r-.682),1.411,q,.837,.09,ice,10,0,.55+.153*j);
      }
      for(const dx of S)strip(s*(r-.682)+dx*.432,1.414,zc+1.586,.061,1.24,pewter,steel);
    }
    tier=2;
    for(let k=-6;k<=6;k++)strip(k*.563,1.41,zc,.324,.045,ice,10,0,.48);
    for(let j=0;j<4;j++){
      const x=Math.sin(j*16.27)*3.18,z=zc-.91+Math.sin(j*7.825);
      ring(x,1.414,z,.127+j*.049,.014,ice,10,20,.671);
    }
    tier=1;
  }
  function collector(){
    // A solar-thermal comb on a slip-ring mount behind PHOTON.
    for(const s of S){
      const u=s*A*.528;
      box(u,1.121,zc,A-.48,.104,B*2-.491,0x303e66,panel);
      for(let j=-2;j<=2;j++){
        const q=zc+j*.983;
        box(u,1.213,q,A-.483,.048,.779,j%2?0x263664:0x384f80,panel);
        box(u,1.258,q-.385,A-.483,.047,.063,pewter,steel);
        box(u+s*(A-.821)*.451,1.277,q,.128,.047,.489,ice,10,0,.683);
      }
      box(u,1.224,zc,.115,.083,B*2-.439,copper,gold);
      glow(u,1.242,zc+s*(B-.271),A*.727,.027,.059,ice,1.244);
    }
    round(0,1.121,0,.899,.137,iron,steel,20);
    round(0,1.258,0,.782,.048,0x405e88,panel,20);
    ring(0,1.319,0,.649,.058,ice,10,24,1.708);
    ring(0,1.322,0,.449,.095,copper,gold,24);
    for(const s of S)box(0,1.244,zc+s*.847,2*A-.381,cap-1.244,.049,pewter,steel);
  }
  function transitDial(){
    const radius=B-.337;
    round(0,1.121,zc,radius,.091,dial?oak:teal,steel,40);
    round(0,1.212,zc,radius-.201,.039,0x152238,panel,40);
    ring(0,cap,zc,radius-.037,.057,copper,gold,40);
    for(let k=0;k<40;k++){
      const a=k*tau/40,b=(k+1)*tau/40;
      for(const r of [radius-.037,radius-.094]){
        poly([[a,1.211],[a,cap],[b,cap],[b,1.211]].map(([q,h])=>[Math.sin(q)*r,h,zc+Math.cos(q)*r]),copper,gold);
      }
    }
    ring(0,1.263,zc,radius-.116,.044,light,10,48,1.421);
    ring(0,1.267,zc,radius-.499,.061,copper,gold,40);
    const count=dial?12:8;
    for(let j=0;j<count;j++){
      const a=j*tau/count,r=radius-.329;
      strip(Math.cos(a)*r,1.278,zc+Math.sin(a)*r,.232,.088,j%3?bone:light,10,a,1.117);
    }
    if(dial){
      for(const a of [.711,2.11]){
        const len=a<1?1.358:.941;
        strip(.411*len*Math.cos(a),1.299,zc+.411*len*Math.sin(a),len,.081,a<1?sun:ruby,10,a,1.682);
      }
      strip(.525,1.324,zc,1.83,.033,ruby,12,0,1.83);
      round(0,1.297,zc,.175,cap-1.297,copper,gold,12);
      tier=2;
      for(let j=0;j<60;j++){
        const a=j*tau/60,r=radius-.254;
        strip(Math.cos(a)*r,1.281,zc+Math.sin(a)*r,.117,.033,bone,10,a,.812);
      }
      tier=1;
    }else{
      // A miniature orrery at the SOL club.
      for(let i=0;i<4;i++){
        const r=.323+i*.274,a=i*1.711;
        ring(0,1.284,zc,r,.024,i%2?pewter:copper,steel,25);
        round(Math.cos(a)*r,1.286,zc+Math.sin(a)*r,.087,.041,i%2?sun:ice,10,9,1.282);
      }
      round(0,1.283,zc,.181,.064,sun,10,12,2.084);
    }
    for(const s of S){
      const width=A-radius-.627,u=s*(A-.221-width*.5);
      box(u,1.11,zc,width,.096,2*B-.572,iron,grille);
      box(s*(A+radius)*.5,1.177,zc,A-radius+.019,cap-1.177,.092,copper,gold);
      if(dial){
        for(const j of S){
          round(u,1.193,zc+j*.911,.782,.043,0x242c41,steel,14);
          ring(u,1.255,zc+j*.911,.654,.067,copper,gold,24);
          ring(u,1.249,zc+j*.911,.526,.024,sun,10,24,.865);
          round(u,1.232,zc+j*.911,.273,.051,iron,steel,12);
        }
      }else{
        for(let j=-2;j<=2;j++){
          const z=zc+j*.763;
          box(u,1.197,z,width-.061,.071,.638,j%2?0x214158:0x415474,panel);
          box(u,1.261,z+.116,width-.061,.041,.092,pewter,steel);
        }
      }
    }
  }
  function freight(){
    // A short belt links a parcel locker and a drone cradle.
    const x=-.536;
    round(x,1.121,zc,1.741,.094,iron,steel,24);
    round(x,1.213,zc,1.553,.039,dusk,steel,24);
    ring(x,1.259,zc,1.488,.082,sun,10,30,1.106);
    ring(x,1.262,zc,.858,.039,pewter,steel,20);
    box(x,1.253,zc,.896,.108,.437,bone,steel);
    box(x,1.342,zc,.569,.056,.287,teal,panel);
    for(const s of S)for(const i of S){
      const q=zc+s*.562,u=x+i*.621;
      strip(x+i*.413,1.325,zc+s*.369,.667,.104,bone,steel,s*i*.712);
      round(u,1.285,q,.301,.055,graphite,steel,10);
      ring(u,1.355,q,.289,.058,i<0?ice:ruby,10,12,.962);
      strip(u,1.353,q,.431,.078,bone,steel,s+i*.773);
    }
    const dock=A-1.006;
    box(dock,1.141,zc,1.41,.045,4.834,iron,grille);
    for(let i=-2;i<=2;i++){
      const z=zc+i*.882;
      box(dock,1.186,z,1.137,.126,.713,i%2===0?oak:teal);
      for(const s of S)box(dock+s*.377,1.311,z,.069,.027,.712,graphite);
      strip(dock+.113,1.341,z+.163,.179,.167,bone,10,0,.73);
    }
    for(const s of S){
      for(let j=0;j<4;j++){
        strip(-1.923+j*.612,1.139,zc+s*2.114,.346,.172,sun,10,-.923,.791);
      }
    }
  }

  if(sundeck)plunge();
  if(n===0)collector();
  if(n===6||dial)transitDial();
  if(bay)freight();

  // The narrower setbacks are partly sheltered by the upper floor.
  // Use each existing handrail length and leave the built-in planters free.
  function furnishLedge({x,y,rail,spread,delta},id){
    const cx=x-o.x,h=y-end+.135,z=(rail-o.z)*front;
    const length=spread-6.513;
    const working=n===0||dial;
    const q=z-Math.min(.607,delta*.424);
    const w=Math.min(1.89,length*.2);
    const lamp=green||n===0?ice:sun;
    function bench(u,m){
      box(u,h,q,w,.268,.497,graphite,steel);
      box(u,h+.267,q,w,.112,.479,m);
      box(u,h+.331,q-.223,w,.313,.091,m);
      box(u,h+.638,q-.223,w,.034,.107,copper,gold);
      for(const j of S)box(u+j*(w*.5-.049),h+.369,q,.098,.178,.474,oak,timber);
      box(u-.064,h+.381,q+.04,.393,.059,.267,bone,0,.327);
      box(u-.031,h+.439,q+.042,.384,.041,.27,teal,0,.191);
    }
    function desk(u,sign){
      const d=u+sign*(w*.5+.491);
      round(d,h,q,.061,.492,copper,gold,6);
      round(d,h+.476,q,.329,.064,oak,timber,10);
      round(d,h+.538,q,.089,.161,lamp,10,8,1.291);
      round(d,h+.697,q,.103,.029,copper,gold,8);
      round(d-.19,h+.537,q+.104,.054,.114,bone,0,7);
    }
    function planter(u,width,c){
      box(u,h,q,width,.31,.493,c,timber);
      box(u,h+.308,q,width-.091,.039,.38,graphite);
      for(let j=0;j<4;j++)sprig(u+width*(j-1.5)*.224,h+.344,q,.328+.14*Math.sin(j*2.91+id),j,green?0x92af86:0x81a673);
    }
    function machine(u){
      box(u,h,q,w,.647,.527,iron,grille);
      box(u,h+.638,q,w+.064,.079,.577,pewter,steel);
      box(u,h+.16,q+.267,w-.109,.343,.019,graphite,grille);
      for(let j=-1;j<=1;j++)box(u+j*.343,h+.209,q+.285,.071,.247,.039,copper,gold);
      glow(u,h+.527,q+.28,w*.476,.033,.03,lamp,.96);
      for(let j of S)ring(u+j*w*.22,h+.739,q,.194,.059,graphite,steel,9);
    }
    for(const side of S){
      const u=cx+side*(length*.5-w*.554);
      if(working)machine(u);
      else if(green||side===1&&library&&id===0)planter(u,w,bark);
      else{
        bench(u,library?0x457984:bistro?0x9b4d42:0x764255);
        desk(u,-side);
      }
    }
    if(length>10.7)planter(cx,2.384,working?iron:bark);
    if(green)planter(cx,2.141,copper);
    const run=Math.min(.337*length,2.39);
    for(const side of S){
      const u=cx+side*.261*length;
      box(u,h+.182,z-.121,run+.114,.111,.123,iron,steel);
      glow(u,h+.206,z-.181,run,.039,.037,lamp,.93);
    }
  }
  tier=2;
  ledges.forEach(furnishLedge);


}

const pending=new WeakMap();
export function waterline(root,forms,o,end,n,front,count,ledges){
  let data=pending.get(root);
  if(!data){
    const group=new T.Group();
    group.name='Waterline · terraces';group.userData.sites=count;root.add(group);
    data={group,sites:[],block:batch()};
    pending.set(root,data);
  }
  const {group,sites,block}=data;
  sites[n]=new T.Vector4(o.x,o.z,o.w*.5,o.d*.5);
  lot(block,forms,o,end,n,front,ledges);
  if(sites.length===count){
    const pulse=root.parent?.getObjectByName('Downtown · black mica')?.material.uniforms?.pulse||{value:0};
    const material=new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,uniforms:{site:{value:sites},pulse}});
    block.finishBlock(group,material);
    pending.delete(root);
  }
}


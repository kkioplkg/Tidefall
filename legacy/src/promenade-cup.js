import * as T from 'three';
import {random} from './sky.js';

// Three crema patterns on a single atlas. The geometry, handle and gold
// inlay share a single draw; switching blends only changes a uniform.
function crema(){
  const paper=document.createElement('canvas');paper.width=1536;paper.height=512;
  const g=paper.getContext('2d'),rng=random(586);
  const width=512;
  const paint=(d,color)=>{g.fillStyle=color;g.fill(new Path2D(d))};
  const lathe=(d,color,w)=>{g.lineWidth=w;g.strokeStyle=color;g.stroke(new Path2D(d))};
  for(let i=0;i<3;i++){
    g.save();g.translate(width*i+256,256);
    const gradient=g.createRadialGradient(0,0,23,1,3,255);
    gradient.addColorStop(0,['#c97939','#5b261f','#816046'][i]);
    gradient.addColorStop(.82,['#b46236','#763423','#885435'][i]);
    gradient.addColorStop(.91,['#eb9650','#984831','#9e7441'][i]);
    gradient.addColorStop(.981,'#d89759');
    gradient.addColorStop(1,'#703621');
    g.fillStyle=gradient;g.fillRect(-256,-256,width,width);
    const milk='#fff0cc';
    g.lineCap='round';
    if(i===0){
      for(let n=0;n<7;n++){
        const y=-32+n*25,w=135-n*7;
        for(const s of [-1,1]){
          g.save();g.translate(0,y);g.scale(s,1);
          paint('M 0 16 Q '+(w*.78)+' 26 '+w+' -49 Q '+(w*.74)+' 4 0 1 Z',milk);
          g.restore();
        }
      }
      paint('M 0 -109 C -93 -186 -152 -95 0 -44 C 152 -95 93 -186 0 -109',milk);
      lathe('M 0 -84 Q 13 15 1 177',milk,8);
    }else if(i===1){
      const heart='M 0 -73 C -89 -185 -218 -25 0 115 C 218 -25 89 -185 0 -73';
      g.rotate(.29);
      for(let n=0;n<4;n++){
        g.save();g.scale(1.63-n*.29,1.63-n*.29);
        paint(heart,n%2?'#913920':milk);g.restore();
      }
      g.beginPath();g.arc(0,4,193,-.15,5.56);g.strokeStyle='#f2c993';g.lineWidth=8;g.stroke();
    }else{
      for(let j=0;j<12;j++){
        g.rotate(Math.PI/6);
        paint('M 0 -15 C 96 -209 -97 -194 0 -15',j%2?'#fedba4':milk);
      }
      for(let s of [-1,1]){
        g.save();g.scale(s,1);g.rotate(s*.35);
        paint('M 4 -6 Q 34 -84 99 -89 Q 105 -32 4 -6','#467a46');
        lathe('M 3 -5 L 83 -71','#9cb669',4);
        g.restore();
      }
    }
    for(let j=0;j<2750;j++){
      const a=rng()*2*Math.PI,r=228*Math.pow(rng(),.23),b=.45+2.4*rng();
      g.beginPath();g.arc(r*Math.cos(a),r*Math.sin(a),b,0,2*Math.PI);
      g.fillStyle=rng()<.5?'#3d151037':'#ffffd445';g.fill();
    }
    g.restore();
  }
  const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  return map;
}

export function porcelain(root){
  const rows=[
    [0,0,1],[.052,0,1],[.056,.002,1],[.056,.008,1],[.057,.0085,0],
    [.059,.017,0],[.064,.062,0],[.064,.063,1],[.0645,.066,1],[.0645,.067,0],
    [.071,.145,0],[.071,.146,1],[.0715,.15,1],[.0715,.151,2],[.0717,.157,2],
    [.071,.16,2],[.069,.161,2],[.066,.16,2],[.065,.158,2],[.065,.149,2],
    [.065,.149,3],[.061,.1485,3],[.056,.148,3],[0,.148,3]
  ];
  const pts=[],styles=[],ids=[],n=60;
  function section(point,style,sides){
    const first=pts.length/3;
    for(let j=0;j<sides;j++){
      pts.push(...point(j*2*Math.PI/sides));styles.push(style);
      if(first){
        const a=first+j,b=first+(j+1)%sides;
        ids.push(a-sides,b-sides,a,b-sides,b,a);
      }
    }
  }
  for(const [r,y,tag] of rows)section(a=>[r*Math.sin(a),y,r*Math.cos(a)],tag,n);
  const handle=new T.CatmullRomCurve3([[.064,.132,0],[.098,.134,0],[.12,.111,0],[.113,.069,0],[.087,.044,0],[.059,.038,0]].map(p=>new T.Vector3(...p)));
  for(let j=0;j<=24;j++){
    const pt=handle.getPoint(j/24),t=handle.getTangent(j/24),r=j===0||j===24?.013:.0082,first=pts.length/3;
    for(let k=0;k<11;k++){
      const a=k*2*Math.PI/11;
      pts.push(pt.x+r*Math.sin(a)*t.y,pt.y-r*Math.sin(a)*t.x,pt.z+r*Math.cos(a));styles.push(j<3||j>21?1:0);
      if(j){
        const u=first+k,w=first+(k+1)%11;
        ids.push(u-11,w-11,u,w-11,w,u);
      }
    }
  }
  const geo=new T.BufferGeometry();geo.setIndex(ids);
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  geo.setAttribute('part',new T.Float32BufferAttribute(styles,1));
  geo.computeVertexNormals();
  const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{foam:{value:crema()},drink:{value:0}},
    vertexShader:`attribute float part;varying vec3 p,n,eye;varying float kind;
      void main(){p=position;n=normal;kind=part;
        vec4 w=modelMatrix*vec4(position,1.);eye=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`varying vec3 p,n,eye; varying float kind;uniform sampler2D foam;uniform float drink;
      void main(){
        vec3 v=normalize(eye),N=normalize(n);
        if(dot(v,N)<0.)N=-N;
        vec3 l=normalize(vec3(-.42,.71,-.42)),r=normalize(vec3(.75,.39,.68));
        float key=max(0.,dot(N,l)),side=max(0.,dot(N,r));
        float fr=pow(1.-clamp(dot(v,N),0.,1.),3.);
        float spec=pow(max(0.,dot(N,normalize(l+v))),57.);
        float gloss=pow(max(0.,dot(N,normalize(r+v))),110.);
        vec3 R=reflect(-v,N);
        float strip=exp(-abs(R.y-.44)*31.)*(.56+.44*cos(R.x*21.));
        vec3 val=drink<.5?vec3(.89,.28,.044):drink<1.5?vec3(.53,.042,.126):vec3(.104,.52,.38);
        if(kind>.5)val=kind<1.5?vec3(.91,.543,.185):vec3(.98,.871,.683);
        float grain=fract(52.982*fract(dot(floor(p.xy*883.+p.z*139.),vec2(.06711056,.00583715))));
        val*=.97+.071*grain;
        vec3 c=val*(vec3(.41,.32,.37)+vec3(.79,.56,.37)*key+vec3(.24,.33,.41)*side)*(.78+.22*smoothstep(.0,.036,p.y));
        c+=(spec*.66+strip*.15)*vec3(1.,.75,.51)+(gloss*.7+fr*.23)*vec3(.45,.66,.95);
        if(kind<.5&&p.z<-.045){
          vec2 shell=vec2(p.x,p.y-.092);
          float radius=length(shell),angle=atan(shell.x,shell.y);
          float pearl=length(shell-vec2(0.,-.003));
          float nearEdge=1.-smoothstep(.023,.0247,radius+.0014*cos(14.*angle));
          float mark=nearEdge*step(abs(angle),.98)*smoothstep(.17,.31,abs(cos(13.*angle)));
          mark=max(mark,1.-smoothstep(.004,.005,pearl));
          c=mix(c,vec3(.91,.687,.41)*(1.+.46*key),mark);
        }
        if(kind>2.5){
          vec2 uv=vec2(.5-p.x/.131,.5+p.z/.131);uv.x=(uv.x+drink)/3.;
          c=texture2D(foam,uv).rgb*vec3(1.1,.95,.91);
          c*=1.-.36*smoothstep(.053,.066,length(p.xz));
        }
        gl_FragColor=vec4(c,1.);
      }`
  });
  const cup=new T.Mesh(geo,mat);cup.position.set(11.71,1.097,10.69);cup.name='Nacre · selected drink';root.add(cup);
  return {mesh:cup,pour:id=>{mat.uniforms.drink.value=id}};
}

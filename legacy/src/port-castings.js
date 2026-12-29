// The ironwork at the old port is seen from both sides. A mould of a
// lily, two turned rings and a fin on each leaf catch different bits of
// light when walking beside the water.
import * as T from 'three';
const {sin,cos,PI,pow}=Math;

export function castings(){
 const v=[],ix=[],patina=[];
 const ovoid=(paths,frames,n)=>{
    const first=v.length/3;
    for(let i=0;i<=frames;i++){
      const u=i/frames;
      for(let j=0;j<n;j++){
        const a=2*PI*j/n,[x,y,z,g]=paths(u,cos(a),sin(a),a);
        v.push(x,y,z);patina.push(g);
        if(i){
           const b=first+(i-1)*n+j,c=first+(i-1)*n+(j+1)%n;
           ix.push(b,b+n,c,c,b+n,c+n)
        }
      }
    }
 };
 function turned(points,res=22){
    ovoid((u,c,s)=>{
       const [y,r,d,l,p]=points[Math.round(u*(points.length-1))];
       const ridge=pow(1.-Math.abs(c),3.51);
       return [r*c,y,d*s*(1.+ridge*l),p]
    },points.length-1,res)
 }
 function leaf(f){
    const curve=new T.CatmullRomCurve3([
      [0,.119,.025],[.024,.176,.036],[.074,.222,.041],
      [.133,.219,.035],[.17,.183,.027],[.173,.149,.016],[.154,.126,.001]
    ].map(([x,y,r])=>new T.Vector3(x*f,y,r)));
    ovoid((u,c,s)=>{
       const p=curve.getPoint(u),t=curve.getTangent(u);
       const d=Math.sqrt(t.x*t.x+t.y*t.y),r=p.z;
       const ridge=1.+.164*pow(1.-Math.abs(c),4.);
       return [p.x+r*c*t.y/d,p.y-r*c*t.x/d,r*s*ridge*(.904-.217*u),.86+.13*c*f+.17*Math.abs(c)]
    },30,19)
 }
 function mesh(){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(v,3));
   g.setAttribute('wear',new T.Float32BufferAttribute(patina,1));
   g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
   v.length=ix.length=patina.length=0;
   return g
 }
 turned([[-.062,.047,.045,0,.86],[.008,.043,.043,0,.86],[.036,.043,.043,0,.93],
   [.043,.055,.055,0,.97],[.047,.068,.068,0,1.34],[.056,.072,.072,0,1.32],[.064,.068,.068,0,.961],
   [.071,.048,.048,0,.52],[.084,.044,.043,0,.4],[.093,.047,.046,0,.68],
   [.098,.06,.06,0,1.2],[.102,.064,.064,0,1.56],[.112,.062,.062,0,1.39],[.118,.047,.047,0,.62],
   [.131,.042,.039,.04,.66],[.153,.027,.029,.093,.71],[.179,.024,.026,.182,.81],
   [.209,.027,.03,.31,.94],[.235,.045,.034,.45,.93],[.27,.053,.035,.521,.93],
   [.299,.054,.033,.594,.964],[.34,.048,.028,.604,.96],[.388,.032,.017,.701,1.08],
   [.429,.011,.007,.46,1.13],[.453,.0001,.0001,0,1.3]],28);
 leaf(-1);leaf(1);
 const lily=mesh();
 turned([[-.074,.029,.027,.0,.81],[-.029,.026,.026,.0,.86],[-.004,.027,.027,0,.69],
         [.004,.034,.034,0,1.23],[.016,.033,.033,0,1.24],[.023,.029,.029,.0,.852],
         [.074,.032,.024,.274,.88],[.135,.034,.021,.396,.947],
         [.182,.029,.017,.57,.849],[.226,.018,.011,.492,1.03],[.274,.002,.002,0,1.47]],14);
 const spear=mesh();
 let n=7612;
 const flecks=new Uint8Array(256*256*4);
 for(let i=0;i<flecks.length;i++)flecks[i]=(n=Math.imul(n,1664525)+1013904223)>>>23;
 const grain=new T.DataTexture(flecks,256,256);
 grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;grain.generateMipmaps=true;
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.needsUpdate=true;
 const material=new T.ShaderMaterial({side:T.DoubleSide,
  uniforms:{sand:{value:grain}},vertexShader:`
     attribute float wear;
     varying vec3 point,n;
     varying float rubbed;
     void main(){
        mat4 trans=modelMatrix*instanceMatrix;
        point=(trans*vec4(position,1.)).xyz;
        n=mat3(trans)*normal;rubbed=wear;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
     }`,
  fragmentShader:`uniform sampler2D sand;
    varying vec3 point,n;varying float rubbed;
    void main(){
       vec3 view=normalize(cameraPosition-point);
       vec2 uv=point.xy+vec2(.351,-.75)*point.z;
       vec4 coarse=texture2D(sand,uv*.147);
       vec4 p=texture2D(sand,uv*1.184),f=texture2D(sand,uv*3.23);
       vec3 N=normalize(n);
       if(dot(N,view)<0.)N=-N;
       N=normalize(N+((p.xyz-.5)*.226+(f.xyz-.5)*.13+(coarse.yxz-.5)*.122));
       float light=.32+.68*max(.0,N.y);
       vec3 r=reflect(-view,N);
       float rim=pow(1.-max(.0,dot(N,view)),3.);
       float glint=pow(max(.0,dot(r,normalize(vec3(-.689,.282,-.511)))),11.);
       float damp=smoothstep(.13,.86,coarse.w+p.w*.223);
       float scale=rubbed*(.741+.37*p.a+.163*coarse.r);
       vec3 iron=mix(vec3(.0028,.0037,.0057),vec3(.0054,.0074,.0061),damp);
       vec3 spec=vec3(.019,.024,.036)*max(.0,r.y)*max(.0,N.y)*(.39+damp*.51);
       spec+=vec3(.029,.016,.009)*glint;
       vec3 oxide=vec3(.019,.009,.0047)*smoothstep(.76,.932,.5*p.a+.3*coarse.w+.2*f.a);
       gl_FragColor=vec4((iron*light+spec*(.57+p.w)+oxide*light)*scale+rim*vec3(.0037,.0031,.0063),1.);
    }`});
 return {lily,spear,material}
}

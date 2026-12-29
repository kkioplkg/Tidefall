import * as T from 'three';

// The banks fit in a single envelope material. Bay spacing is in metres;
// all state, including the clock hands, is a function of film time.
const vertex=/*glsl*/`
 attribute vec3 pattern;
 varying vec3 site,n,uvm,span,paint,code;
 void main(){
   mat4 m=modelMatrix*instanceMatrix;
   mat3 basis=mat3(m);
   span=vec3(length(basis[0]),length(basis[1]),length(basis[2]));
   n=normalize(basis*(normal/(span*span)));
   vec3 a=position;
   if(pattern.x>6.5&&pattern.x<7.5){
     float leaf=sin(dot(position,vec3(11.32,16.84,4.86))+pattern.z);
     a*=.914+.142*leaf;
     n=normalize(mix(n,normalize(basis*position),.55));
   }
   uvm=a*span;
   vec4 p=m*vec4(a,1.);
   site=p.xyz;paint=instanceColor;code=pattern;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`;
const fragment=/*glsl*/`
 varying vec3 site,n,uvm,span,paint,code;
 uniform float time;
 float hash(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float band(float d,float radius,float aa){
   return 1.-smoothstep(radius-aa,radius+aa,abs(d));
 }
 float hand(vec2 p,float a,float reach,float f){
   vec2 h=vec2(sin(a),cos(a));
   return band(length(p-h*clamp(dot(p,h),-.06,reach)),.037,f);
 }
 void main(){
   vec3 V=cameraPosition-site;
   float dist=max(.01,length(V)),aa=clamp(length(fwidth(uvm))*.32,.004,.67);
   vec3 v=V/dist,N=normalize(n);
   float mode=code.x,intensity=code.y,key=code.z;
   float side=step(.64,abs(n.x));
   vec2 xy=vec2(mix(uvm.x,uvm.z,side),uvm.y);
   vec2 dimensions=vec2(mix(span.x,span.z,side),span.y);
   float sun=dot(vec3(.578,.74,-.339),N);
   vec3 c=paint*(.242+.122*sun+.113*n.y);
   float fresnel=pow(1.-clamp(dot(v,N),0.,1.),3.);
   c+=vec3(.007,.014,.025)*fresnel;
   if(mode<.5){
     c+=paint*intensity;
     if(abs(n.y)>.58&&min(span.x,span.z)>3.){
       vec2 edge=span.xz*.5-abs(uvm.xz);
       c*=.65+.35*smoothstep(.0,1.85,min(edge.x,edge.y));
       c+=vec3(.052,.017,.006)*exp(-length(uvm.xz-.26*span.xz)*.53)*max(n.y,0.);
     }
   }else if(mode<4.5){
     // A shaded shop plinth, apartments, steel factory glazing, infill lofts.
     bool loft=mode>1.5&&mode<2.5,works=mode>2.5&&mode<3.5,kiosk=mode>3.5;
     if(abs(n.y)<.6){
       vec2 count=max(vec2(1.),floor(dimensions/vec2(works?4.1:loft?2.22:2.82,works?4.9:3.21)+.46));
       vec2 tile=(xy/dimensions+.5)*count,q=abs(fract(tile)-.5);
       vec2 grid=floor(tile),grain=vec2(.013)+min(vec2(.36),.71*fwidth(tile));
       vec2 id=grid+key*vec2(31.,13.)+43.*side;
       float apartment=hash(floor(grid*vec2(.5,1.))+key+side*.29);
       float light=hash(id),type=hash(-id+1.7);
       float h=works?.219:(loft?.301:kiosk?.346:.247);
       float w=works?.344:(loft?.378:kiosk?.402:.278);
       float pane=band(q.x,w,grain.x)*band(q.y,h,grain.y);
       float frame=band(q.x,w+.029,grain.x)*band(q.y,h+.023,grain.y)-pane;
       float level=smoothstep(-1.8,9.,site.y);
       c*=.53+.36*level+.11*light;
       c*=1.-.46*band(q.y-.485,.054,grain.y);
       c+=paint*.27*band(q.y-h,.041,grain.y);
       c+=vec3(.061,.049,.054)*frame;
       c*=.78+.22*smoothstep(.14,.62,fract(tile.y));
       float choice=mix(apartment,light,.23);
       float lit=smoothstep(.544,.742,choice+(kiosk?.24:works?-.071:0.));
       vec3 lamp=mix(vec3(1.17,.491,.143),vec3(.147,.429,.749),step(works||loft?.541:.751,type));
       lamp=mix(lamp,vec3(.994,.856,.68),.52*step(.76,type));
       float blinds=1.-.74*step(.58,type)*smoothstep(.49,.58,fract(tile.y));
       float bars=1.-.57*band(q.x,.033,grain.x);
       float floorGlow=.45+.52*smoothstep(.18,.78,fract(tile.y));
       float curtain=smoothstep(.22,.51,fract(tile.x))*step(.51,hash(id+3.5));
       blinds*=floorGlow*(1.-curtain*.64);
       if(works)bars*=1.-.57*band(q.y-.15,.022,grain.y);
       vec3 glass=vec3(.003,.005,.012)+vec3(.011,.018,.034)*(.28+fresnel+.33*light);
       // Recessed rooms move with the ray, window frames stay anchored.
       vec2 interior=fract(tile)-.5;
       vec2 slope=vec2(v.x*n.z-v.z*n.x,v.y);
       interior-=slope*.25/(.37+abs(dot(N,v)));
       float wall=band(interior.x,.384,grain.x)*band(interior.y,.337,grain.y);
       float desk=band(interior.x-.14*(light-.5),.191,grain.x)*band(interior.y+.168,.08,grain.y);
       float room=(.612+.413*wall)*(1.-.64*desk*step(.301,type));
       float glow=band(interior.x,.168,grain.x)*band(interior.y-.171,.038,grain.y);
       glass+=vec3(.023,.034,.064)*fresnel*wall;
       c=mix(c,glass+lamp*intensity*(.18+.89*light)*lit*bars*blinds*(room+glow*.62),pane);
       c+=lamp*lit*intensity*.041*exp(-dot(q,q)*5.);
       c+=paint*.12*band(q.x-.47,.019,grain.x);
       c+=vec3(.047,.021,.014)*exp(-abs(site.y-1.)*.72)*smoothstep(.53,.87,hash(id));
     }
   }else if(mode<5.5){
     // Louvered mechanical screens.
     float k=abs(n.y)>.67?uvm.z:uvm.y;
     c*=.636+.395*smoothstep(.007,.15,abs(mod(k,.427)-.213));
   }else if(mode<6.5){
     // Skylights and standing seam roofs.
     vec2 p=uvm.xz,st=abs(fract((p+span.xz*.5)/vec2(1.331,2.017))-.5);
     if(n.y>.65){
       float rim=1.-.66*smoothstep(.414-.21*aa,.471+.23*aa,max(st.x,st.y));
       float fleck=hash(floor(p/vec2(1.331,2.017))+key);
       c*=rim*(.84+.23*fleck);
       c+=rim*intensity*(.7+.31*fleck)*paint;
       c+=vec3(.021,.045,.082)*rim*(.16+fresnel);
     }
   }else if(mode<7.5){
     float stripe=hash(floor((site.xz+site.y*.51)*5.37)+key);
     c=paint*(.183+.171*n.y+.142*sun+.173*stripe);
     c+=vec3(.047,.021,.007)*intensity*max(.0,.19-n.y);
     c+=vec3(.012,.026,.047)*fresnel;
   }else if(mode<8.5&&abs(n.y)<.65){
     vec2 p=xy/dimensions.y;
     p.x*=n.z-n.x;
     float r=length(p),f=.22*aa;
     float dial=1.-smoothstep(.386-f,.421+f,r);
     float ring=band(r-.426,.022,.008+f);
     float minute=fract(.5+atan(p.x+.0001,p.y)*1.90986);
     float ticks=band(minute-.5,.11,.02+f)*smoothstep(.31,.343,r);
     float sub=band(fract(minute*5.)-.5,.058,.025+f)*smoothstep(.358,.371,r);
     float hands=hand(p,.718+time*.001746,.318,.007+f)+hand(p,-.987+time*.0001454,.21,.007+f);
     float annulus=.41+smoothstep(.128,.39,r)*.59;
     float line=band(r-.308,.004,.005+f);
     c=mix(c,vec3(.773,.348,.102)*annulus*(1.-.91*min(1.,hands+ticks+sub*.57+line*.51)),dial);
     c+=vec3(.852,.363,.093)*ring;
     c+=vec3(.476,.193,.048)*(band(r-.04,.02,f+.007)+band(r-.461,.007,f+.004));
     c+=vec3(.079,.047,.021)*band(r-.475,.042,f+.01);
   }else if(mode>8.5&&mode<9.5){
     c*=.58;
     c+=vec3(.051,.087,.166)*(.243+fresnel);
   }else if(mode>9.5&&mode<10.5){
     c+=paint*intensity*(.76+.32*smoothstep(.52,.91,sin(time*2.41+key)));
   }else if(mode>10.5&&mode<11.5&&n.y>.7){
     vec2 q=abs(uvm.xz);
     float line=max(band(q.x,.086,aa),band(length(q)-1.87,.088,aa));
     line=max(line,band(length(q-vec2(7.9,0.))-3.539,.077,aa));
     line=max(line,band(max(q.x-8.516,q.y-4.817),.081,aa));
     c+=vec3(.246,.225,.167)*line;
   }else if(mode>11.5){
     float u=mod(site.z+.665,1.078);
     if(abs(n.y)>.7)c*=.73+.47*smoothstep(.12,.28,u);
   }
   float haze=1.-exp(-dist*dist*.00000148);
   vec3 air=mix(vec3(.084,.045,.066),vec3(.059,.044,.084),smoothstep(0.,36.,site.y));
   gl_FragColor=vec4(mix(max(c,vec3(.001)),air,haze),1.);
 }`;

export function bendMaterial(clock){
  return new T.ShaderMaterial({uniforms:{time:clock},vertexShader:vertex,fragmentShader:fragment});
}

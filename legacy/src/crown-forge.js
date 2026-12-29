import * as T from 'three';
import {spires} from './south-spires.js';

// Civic architecture on the inner quay. All the floors below are sections
// through actual volumes. Nothing is projected onto the old box towers.
const TAU=2*Math.PI,cos=Math.cos,sin=Math.sin;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const mix=(a,b,t)=>a.map((x,i)=>x+t*(b[i]-x));
const off=([x,y,z],u,v,w)=>[x+u,y+v,z+w];
const GLAZING=0,PLATE=1,VENT=2,LIGHT=3,PHASE=4,OPAL=5,LOUNGE=6,GALLERY=7,LEAF=8;

// Use the existing folded surfaces as the envelopes of small sprays of
// leaves. Keep cutouts in their own draw so the towers retain early depth
// rejection. The roof map, including the clearance above trees, is unchanged.
function foliage(elapsed,common){
  return new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{elapsed},
    vertexShader:`
      attribute vec3 paint;attribute vec4 finish;
      varying vec3 wp,ink,n; varying vec2 st; varying float seed;
      void main(){
        wp=position;st=uv;ink=paint;n=normal;seed=finish.y;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:common+`
      varying vec3 wp,ink,n; varying vec2 st; varying float seed;
      void main(){
        float d=length(wp-cameraPosition),f=max(.004,min(.085,length(fwidth(st))));
        vec2 u=st-vec2(.0,.23);
        float h=sin(seed*7.39);
        float wind=.021*sin(elapsed*.83+wp.x+wp.z*.57);
        vec3 c=vec3(.0);
        float field=-1.;
        for(int j=0;j<3;j++){
          float k=float(j);
          vec2 tip=vec2(1.-k*k*.102,.05+.301*k+.041*h);
          float x=clamp(dot(u,tip)/dot(tip,tip),0.,1.);
          float bend=sin(3.14159*x);
          float y=dot(u,vec2(-tip.y,tip.x))-(.041*h+wind)*bend;
          float width=(.161+.019*h)*sqrt(bend+.0001)*(1.23-.38*x)+.009;
          float a=width-abs(y);
          if(a>field){
            float mid=strip(y,.007,f);
            float veins=strip(fract(9.*x-abs(y)*3.84)-.5,.059,f*7.);
            float side=.94+.18*smoothstep(-.037,.015,y);
            float light=.46+.37*abs(n.y)+.19*x;
            c=ink*light*side*(.39+.31*k)*(.61+.32*bend+.08*h);
            c+=vec3(.055,.078,.021)*(.87*mid+.36*veins)*(1.-smoothstep(.015,.063,f));
            c+=vec3(.031,.065,.043)*(1.-smoothstep(.002,.026,a));
            field=a;
          }
        }
        if(field<.0)discard;
        gl_FragColor=vec4(haze(c,wp.y,d),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

// The pitch is fixed in metres. Reflected light and the sight line into each
// recessed window move with the eye while the wall and floors stay fixed.
function enamel(elapsed,common){
  return new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{elapsed},
    vertexShader:`
      attribute vec4 finish;
      attribute vec3 paint;
      varying vec3 wp,ink,norm;
      varying vec2 st;
      varying vec4 mat;
      void main(){
        wp=position;mat=finish;ink=paint;st=uv;norm=normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:common+`
      varying vec3 wp,ink,norm;
      varying vec2 st;
      varying vec4 mat;
      float sleeve(vec2 p,vec2 a,vec2 b,float r,float s,float f){
        vec2 e=b-a;
        float k=clamp(dot(p-a,e)/dot(e,e),0.,1.);
        return 1.-smoothstep(-f,f,length(p-a-e*k)-mix(r,s,k));
      }
      float commuter(vec2 p,float phase,float f){
        // Distances are in metres. The far wall diffuses the moving shadows.
        float stride=sin(phase),bob=.045*stride*stride;
        p.y+=bob;
        float body=sleeve(p,vec2(0.,.872),vec2(.053,1.318),.143,.149,f);
        body=max(body,sleeve(p,vec2(.064,1.413),vec2(.074,1.561),.061,.11,f));
        body=max(body,1.-smoothstep(.098-f,.098+f,length(p-vec2(.103,1.579))));
        for(int j=0;j<2;j++){
          float s=j==0?-1.:1.;
          vec2 joint=vec2(s*stride*.203+.065,.448);
          vec2 stepAt=vec2(s*stride*.381,.0+max(.0,s*cos(phase))*.123+bob);
          body=max(body,sleeve(p,joint,vec2(.0,.88),.064,.094,f));
          body=max(body,sleeve(p,joint,stepAt,.068,.048,f));
          vec2 cuff=vec2(-s*stride*.243+.06,.817);
          body=max(body,sleeve(p,vec2(.08,1.308),cuff,.072,.048,f));
        }
        return body;
      }
      void main(){
        float k=mat.x,seed=mat.y,power=mat.z,width=mat.w;
        vec3 ray=cameraPosition-wp;
        float d=length(ray);
        vec3 eye=ray/max(.001,d);
        vec3 n=normalize(norm);
        if(dot(eye,n)<0.)n=-n;
        float fres=pow(1.-min(1.,abs(dot(n,eye))),3.);
        vec2 aa=max(fwidth(st)*.57,vec2(.0004));
        float sun=max(0.,dot(n,vec3(-.43,.79,-.42)));
        vec3 reflected=reflect(-eye,n);
        float elevation=smoothstep(-.47,.62,reflected.y);
        float arch=dot(reflected.xz,vec2(-.83,.56));
        float skyBand=pow(max(0.,1.-abs(arch-.24)),8.);
        float gloss=pow(max(0.,dot(reflected,vec3(-.43,.79,-.42))),14.);
        float floorWash=1.-smoothstep(20.,77.,wp.y);
        vec3 sky=mix(vec3(.012,.008,.02),vec3(.026,.088,.17),elevation);
        sky+=vec3(.063,.08,.097)*skyBand+.32*gloss*vec3(.7,.83,1.);
        sky+=vec3(.059,.017,.029)*max(0.,-reflected.y)*floorWash;
        vec3 c=vec3(0.);
        if(k<.5 || k>5.5){
          // Use whole panes on each wall, including the two strips left
          // either side of a cut bay. The sign of the U axis is tied to
          // the original edge, independent of the viewer-facing normal.
          float nominal=k>6.5?2.02:k>5.5?1.23:1.35+.26*h2(vec2(seed,71.));
          float count=max(1.,floor(width/nominal+.5));
          float bay=k>6.5?nominal:width/count;
          vec2 pitch=vec2(bay,3.25);
          vec2 t=st/pitch,cell=floor(t),uv=fract(t),q=uv-.5,f=aa/pitch;
          float level=h2(vec2(seed,cell.y));
          float unit=h2(cell+seed);
          float rooms=max(1.,floor(count/(2.39+level*1.79)+.5));
          // Round divisions to real mullions. Adjacent panes now share
          // a single chamber with a floor, ceiling, side and rear planes.
          float address=floor((cell.x+.5)*rooms/count);
          float begin=floor(address*count/rooms+.4999);
          float end=floor((address+1.)*count/rooms+.4999);
          float extent=max(1.,end-begin);
          vec2 key=vec2(address+seed*.21,cell.y+seed*.64);
          float tenant=h2(key),decor=h2(key+31.432),shade=h2(key-.343);
          float schedule=h2(key+17.126);
          float window=cos(6.283*shade+elapsed*(.039+.026*level));
          float afterHours=smoothstep(.496,.601,window)*step(schedule,.174);
          float bright=smoothstep(.33,.704,tenant*.76+level*.24+.074*unit);
          bright*=1.-.92*afterHours;
          if(k>5.5)bright=.55+.42*tenant;
          vec3 tangent=normalize(vec3(norm.z,0.,-norm.x)+vec3(.00001));
          vec2 dir=-vec2(dot(eye,tangent),eye.y*bay/3.25)/max(.072,dot(eye,n));
          vec2 origin=vec2(t.x-begin,uv.y);
          vec2 bounds=vec2(extent,1.);
          vec2 tWall=abs(step(vec2(0.),dir)*bounds-origin)/max(abs(dir),vec2(.0001));
          float depth=1.58+.49*shade;
          float back=min(min(tWall.x,tWall.y),depth);
          vec2 at=clamp((origin+back*dir)/bounds,0.,1.);
          float side=step(tWall.x,min(depth,tWall.y));
          float roof=step(tWall.y,min(depth,tWall.x))*step(.0,dir.y);
          float rear=step(depth,back);
          float office=step(.58,decor);
          vec2 blur=max(vec2(.004),f*vec2(1.38,1.23));
          float detail=1.-smoothstep(.036,.127,length(f));
          float ceiling=strip(back-.926,.057,.019+f.y)*strip(at.x-.51,.376,.017+f.x)*roof;
          float lamp=strip(at.y-.888,.029,blur.y)*strip(at.x-.5,.406,blur.x)*rear;
          float wash=.097+.208*at.y-.069*side-.024*(1.-rear);
          float light=bright*(wash+.67*lamp*office+1.43*ceiling);
          vec3 tint=mix(mix(vec3(.38,.687,1.),ink,.462),vec3(1.,.432,.161),
             smoothstep(.34,.82,.52*shade+.29*level+.24*(1.-office)));
          vec3 interior=tint*light*power;
          if(d<165. && bright>.001){
            float nearDetail=(1.-smoothstep(93.,165.,d))*detail;
            float tilt=step(.5,shade);
            vec2 v=vec2(mix(at.x,1.-at.x,tilt),at.y);
            float H=side*back/depth+v.x*rear;
            float corner=1.-smoothstep(.002,.174,abs(fract(H)-.5)*-1.+.5);
            float soffit=smoothstep(.769,.968,v.y);
            float downLight=1.-smoothstep(.049,.144+.322*(1.-v.y),abs(fract(H*2.)-.5));
            float bounce=downLight*(1.-.83*soffit)*smoothstep(.18,.76,v.y);
            interior*=1.+nearDetail*((side+rear)*(.88*bounce-.394*corner-.53*soffit)-.39*(1.-rear-side-roof));
            vec2 frameAt=vec2(v.x-.537,v.y-.549);
            float frame=square(frameAt,vec2(.228,.148),blur);
            float art=square(frameAt,vec2(.212,.131),blur);
            float moon=1.-smoothstep(.064-blur.y,.064+blur.y,length(frameAt*vec2(1.28,1.)+vec2(.071,-.018)));
            float valley=1.-smoothstep(-.018,.018,frameAt.y+.061-.51*abs(frameAt.x+.035));
            float spot=step(.412,schedule);
            float screen=1.-smoothstep(.18,.359,length(frameAt));
            vec2 shelfPos=vec2(v.x-.145,v.y-.431);
            float shelf=square(shelfPos,vec2(.103,.388),blur);
            float board=strip(fract(v.y*7.73)-.5,.056,blur.y*7.73);
            float book=h2(floor(v*vec2(29.,7.73))+key);
            float shadows=1.-smoothstep(.011,.116,abs(v.x-.094));
            interior*=1.-rear*nearDetail*(.61*frame+.68*shelf+.127*shadows);
            interior+=rear*nearDetail*bright*(shelf*(tint*(.105*book+.207*board)+vec3(.051,.019,.011))+
                art*(spot*(vec3(.82,.43,.166)*moon+vec3(.026,.094,.143)*(1.-valley))+
                (1.-spot)*screen*vec3(.11,.086,.134)));
            // A second depth for the occasional moving figure. This is
            // behind the desk, so a lowered blind covers all three layers.
            if(schedule>.768 && d<94.){
              vec2 k=(origin+dir*1.386)/bounds;
              float local=elapsed*(.401-.142*level)+29.41*schedule;
              vec2 l=vec2((k.x-.5)*bay*extent-3.69*sin(local),k.y*3.25);
              l.x*=sign(cos(local));
              float figure=commuter(l,5.93*elapsed,.047+aa.x);
              interior*=1.-.916*figure*nearDetail*smoothstep(1.347,1.411,back)*(1.-smoothstep(67.,94.,d));
            }
            // The desk sits nearer to the glass than the occupant. A
            // floor lamp, a frosted globe or a low pendant lights the seat.
            vec2 u=(origin+dir*.868)/bounds;
            float nearPlane=smoothstep(.837,.907,back)*nearDetail;
            u.x=mix(u.x,1.-u.x,tilt);
            float pendant=step(.27,decor)*(1.-office);
            float couch=1.-step(.277,decor);
            float mx=.213+.186*schedule,head=.387+.069*tenant;
            float edge=.118-.077*schedule;
            float table=square(u-vec2(.382,.231),vec2(.312,.016),blur);
            float leg=strip(abs(u.x-.382)-.27,.014,blur.x)*step(u.y,.226);
            float chair=square(u-vec2(.592,.213),vec2(.069,.105),blur);
            float settee=square(u-vec2(.58,.142),vec2(.25,.156),blur);
            float pillow=square(vec2(u.x+.285*u.y,u.y)-vec2(.747,.277),vec2(.066,.067),blur);
            float tall=step(.146,decor)*couch;
            float x=mix(mx,edge,couch),y=mix(head,.513+.087*tall,couch);
            float post=strip(u.x-x,.0067,blur.x)*step(u.y,y)*step(.226*(1.-couch),u.y);
            float shadeR=length((u-vec2(x,y))*vec2(1.14,1.));
            float cone=mix(square(u-vec2(x,y),vec2(.071-.27*(u.y-y),.043),blur),
                           1.-smoothstep(.056-blur.y,.056+blur.y,shadeR),tall);
            float monitor=square(u-vec2(mx,head),vec2(.101,.061),blur);
            float bezel=square(u-vec2(mx,head),vec2(.113,.069),blur);
            float glow=1.-smoothstep(.0,.213,shadeR);
            float trace=strip(sin(u.y*172.+mx*33.),.31,blur.y*57.);
            float cord=mix(.712,.39,pendant)+.072*level;
            float hang=.561+.169*tenant;
            float cable=strip(u.x-cord,.004,blur.x)*step(hang,u.y);
            float saucer=length(vec2(u.x-cord,(u.y-hang)*2.12));
            float pendantLight=1.-smoothstep(.093-blur.x,.093+blur.x,saucer);
            float silhouette=mix(min(1.,table+leg+chair+office*bezel),settee+.087*pillow,couch);
            silhouette=clamp(.943*silhouette+.71*post*(1.-pendant)+.723*cable*pendant,0.,1.);
            float lampLight=cone*couch+pendantLight*pendant*1.47;
            float halo=pendant*(1.-smoothstep(.0,.41,saucer))+glow*couch;
            interior*=1.-silhouette*nearPlane;
            interior+=nearPlane*bright*(vec3(1.,.448,.168)*(lampLight+.28*halo)+
                      (.97+.13*trace)*mix(vec3(.092,.268,.636),vec3(.141,.399,.314),schedule)*monitor*office);
          }
          float closed=clamp(.91-.61*smoothstep(.48,.851,shade+.26*unit)+.135*(tenant-.47),.211,.946);
          float blind=smoothstep(closed-f.y,closed+f.y,uv.y);
          float slat=.45+.235*sin(st.y*44.)*(1.-smoothstep(.021,.08,aa.y));
          interior=mix(interior,tint*bright*slat*(.126+.234*uv.y),blind);
          interior+=tint*bright*.114*strip(uv.y-closed,.009,f.y);
          // The specular contribution is evaluated on a planar street
          // reflection. All reflected edges stay vertical as the car rises.
          vec3 image=wp+reflected*20.5/max(.138,dot(eye,n));
          float X=dot(image,tangent);
          float slots=fract((X+.71)*.054);
          float mirror=1.-smoothstep(.016,.064,abs(slots-.157));
          float ribbon=strip(fract(image.y*.021)-.5,.011,.026);
          float farShine=(.008+.052*mirror+.021*ribbon)*(.8+fres)*(1.-smoothstep(54.,119.,d));
          vec3 glass=sky*(.245+.717*fres+.089*unit)+vec3(.49,.67,.99)*farShine;
          glass+=ink*(.008+.014*level+.034*skyBand)+interior*(.911-.34*fres);
          float joins=strip(abs(q.x)-.5,.016,f.x);
          float pane=square(q,vec2(.458,.378),f);
          float bar=strip(q.y+.21,.011,f.y)+.83*strip(q.x,.009,f.x)*step(.826,level);
          float sill=strip(q.y+.401,.014,f.y);
          c=mix(vec3(.004,.007,.013)+sky*.12,glass,pane*(1.-min(1.,bar)));
          c+=vec3(.053,.077,.109)*(.76*joins+sill+.28*strip(q.y+.223,.006,f.y));
          c+=tint*bright*.072*strip(q.y+.38,.011,f.y);
          // When only an MSAA subsample is inside a distant edge, the centre
          // UV can fall metres beyond it. Attenuation must never turn into gain.
          float jamb=max(.0,min(st.x,width-st.x));
          c+=ink*.038*exp(-.88*jamb);
          c*=.72+.28*smoothstep(.0,.93,jamb);
          c+=ink*.082*strip(q.y+.449,.018,f.y)*step(.78,level);
          if(k>6.5){
            // A warm pedestrian gallery with a second layer of windows.
            // The passage is populated on the far side of the glazing.
            vec2 farUV=vec2(st.x+clamp(dir.x,-2.,2.)*.68,uv.y+clamp(dir.y,-1.,1.)*.108);
            float walker=(farUV.x-1.116*elapsed)/3.61;
            float r=h2(vec2(floor(walker),seed));
            vec2 G=vec2(fract(farUV.x/2.02)-.5,farUV.y);
            vec2 p=vec2(3.61*(fract(walker)-.5)-.917*(r-.47),2.32*(farUV.y-.028));
            p.y*=.91+.174*r;
            float figure=commuter(p,elapsed*5.43+r*6.28,.039+aa.x)*step(.29,r);
            float farRail=strip(G.y-.36,.025,f.y)+strip(abs(G.x)-.47,.026,f.x);
            vec3 hall=mix(vec3(.081,.098,.144),ink,.71)*(.36+.31*uv.y+.3*unit);
            hall*=1.-min(1.,farRail)*.62;
            hall*=1.-.95*figure;
            hall+=vec3(.98,.59,.33)*strip(uv.y-.895,.031,f.y);
            c=mix(c,hall+sky*.73,square(q,vec2(.485,.458),f));
          }
        }else if(k<2.5){
          vec2 p=st*vec2(.49,.68),tile=abs(fract(p)-.5);
          float lam=strip(tile.y-.5,.013,aa.y*.68);
          float seam=strip(tile.x-.5,.008,aa.x*.49);
          float grain=h2(floor(st*vec2(6.,116.)))-.5;
          float wt=.62+.28*h2(floor(p)+seed)+.28*grain*(1.-smoothstep(.014,.083,aa.y));
          c=ink*wt*(.29+.61*sun)*power+sky*(.22+.54*fres);
          c*=1.-min(1.,lam+seam)*.57;
          c+=vec3(.091,.084,.088)*strip(tile.x-.478,.004,aa.x*.49)*(1.-smoothstep(.02,.06,aa.x));
          c+=vec3(.124,.147,.19)*strip(length(tile-.427),.015,max(aa.x,aa.y))*(1.-smoothstep(.015,.073,max(aa.x,aa.y)));
          if(seed< -1.5){
            vec2 lamp=st-vec2(width*.5,1.19);
            float glow=exp(-dot(lamp,lamp)*.79);
            float floorSeam=strip(fract(st.x*3.63)-.5,.028,aa.x*3.63);
            c+=ink*glow*(1.16+.14*grain-.29*floorSeam);
          }
          if(k>1.5){
            float l=fract(st.y*6.4);
            float blade=mix(.26+.78*l,.63,smoothstep(.041,.14,aa.y));
            c*=blade*(1.-.67*seam);
            c+=ink*.04*smoothstep(.85,.98,l);
          }
        }else if(k<4.5){
          c=ink*power;
          if(k>3.5){
            float angle=atan(wp.y-61.,wp.x+.00001);
            float wave=.5+.5*cos(angle*3.-elapsed*seed);
            float kick=pow(wave,32.);
            c*=.34+.49*wave+2.6*kick;
            c+=vec3(.59,.64,.92)*kick;
          }
        }else{
          float bar=strip(fract(st.x*.94)-.5,.012,aa.x);
          float l=strip(fract(st.y*.68)-.5,.011,aa.y);
          float state=.44+.36*cos(st.x*.83+sin(wp.y*.38));
          c=ink*(.026+.063*state+.14*fres)*power+sky*(.77+fres)+vec3(.011,.014,.023);
          c*=1.-min(.53,.29*bar+.46*l);
        }
        gl_FragColor=vec4(haze(c,wp.y,d),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

export function forge({root,towers,elapsed,common,colours,key,solid,beam,media,frame,chiller,homes}){
  const {iron,cobalt,alloy,dark,glass,silver,zinc,copper,ruby,brass,teal,cyan,pink,ice}=colours;
  const jade=0x4eeec8,carmine=0xfc565f,amber=0xff9942;
  const sapphire=0x498aff,violet=0xb67dfc,pearl=0xffdfb6;
  const material=enamel(elapsed,common),leaves=foliage(elapsed,common);
  let pos=[],st=[],rgb=[],finish=[],idx=[],norm=[],blades=[];
  const v1=new T.Vector3(),v2=new T.Vector3();
  function flush(name){
    const geo=new T.BufferGeometry();
    for(const [a,data,n] of [['position',pos,3],['uv',st,2],['paint',rgb,3],['finish',finish,4]])
      geo.setAttribute(a,new T.Float32BufferAttribute(data,n));
    if(blades.length){
      geo.addGroup(0,idx.length,0);
      geo.addGroup(idx.length,blades.length,1);
      idx.push(...blades);
    }
    geo.setIndex(idx);
    geo.setAttribute('normal',new T.Int16BufferAttribute(norm,3,true));
    const mesh=new T.Mesh(geo,blades.length?[material,leaves]:material);
    mesh.name=name;root.add(mesh);
    pos=[];st=[];rgb=[];finish=[];idx=[];norm=[];blades=[];
  }
  function face(a,b,c,d,col,kind=PLATE,seed=0,gain=1,span=0,sheet=null){
    const i=pos.length/3,w=span||.5*(dist(a,b)+dist(c,d));
    const wall=kind===GLAZING||kind>=OPAL;
    const v=.5*(dist(a,d)+dist(b,c));
    const shade=key(col);
    const pts=[a,b,c,d];
    for(let j=0;j<4;j++){
      const p=pts[j],q=pts[(j+1)%4],r=pts[(j+3)%4];
      pos.push(...p);rgb.push(...shade);finish.push(kind,seed,gain,w);
      v1.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]);
      v2.set(r[0]-p[0],r[1]-p[1],r[2]-p[2]);
      v1.cross(v2).normalize();
      if(v1.lengthSq()<.5)v1.set(0,1,0);
      norm.push(32767*v1.x,32767*v1.y,32767*v1.z);
    }
    if(kind===LEAF)st.push(0,0,1,0,1,1,0,1);
    else if(sheet)st.push(sheet[0],a[1],sheet[1],a[1],sheet[1],c[1],sheet[0],c[1]);
    else if(kind===GALLERY)st.push(0,0,w,0,w,3.25,0,3.25);
    else if(kind===PLATE&&seed===-1)st.push(a[0],a[2],b[0],b[2],c[0],c[2],d[0],d[2]);
    else st.push(0,wall?a[1]:0,w,wall?b[1]:0,w,wall?c[1]:v,0,wall?d[1]:v);
    (kind===LEAF?blades:idx).push(i,i+1,i+2,i,i+2,i+3);
  }
  function link(a,b,w,col,gain=0){
    beam(a,b,w,col,false,gain>0?3:0,gain||1);
  }
  // Storeys and their exposed roof slabs share a flat datum at every level.
  function section([y,x,z,w,d,cut=.18],sides=8){
    const k=1-2*cut;
    const oct=[[-k,-1],[k,-1],[1,-k],[1,k],[k,1],[-k,1],[-1,k],[-1,-k]];
    const points=[];
    for(let i=0;i<sides;i++){
      const t=i*TAU/sides;
      const [u,v]=sides===8?oct[i]:[cos(t),sin(t)];
      const X=u*w*.5,Z=v*d*.5;
      points.push([x+X,y,z+Z]);
    }
    return points;
  }
  const extend=(p,x,z,r,h=0)=>{
    const dx=p[0]-x,dz=p[2]-z,s=r/Math.max(.001,Math.hypot(dx,dz));
    return off(p,dx*s,h,dz*s);
  };
  function cap(loop,x,y,z,col){
    const hub=[x,y,z];
    for(let i=0;i<loop.length;i++){
      const a=loop[i],b=loop[(i+1)%loop.length];
      const p=mix(a,hub,.862),q=mix(b,hub,.862);
      face(a,b,q,p,col,PLATE,-1);
      face(p,q,hub,hub,col,PLATE,-1);
    }
  }
  function flange(loop,x,z,width,h,col,led=0,light=1.29){
    const pts=(i,r,y)=>extend(loop[i%loop.length],x,z,r,y);
    for(let i=0;i<loop.length;i++){
      const A=(r,y)=>pts(i,r,y),B=(r,y)=>pts(i+1,r,y);
      face(A(-.13,-h),B(-.13,-h),B(width,-h),A(width,-h),dark);
      face(A(width,0),B(width,0),B(-.13,0),A(-.13,0),zinc);
      face(A(width,-h),B(width,-h),B(width,0),A(width,0),col,h>.54?VENT:PLATE);
      if(led){
        face(A(width+.022,-h*.73),B(width+.022,-h*.73),
          B(width+.022,-h*.37),A(width+.022,-h*.37),led,LIGHT,0,light);
      }
    }
  }
  function loft(id,sections,tint,opts={}){
    const {sides=8,rails=[0,2,4,6],led=[0,4],trim=zinc,
      style=GLAZING,glassGain=.96,light=1.23,crown=true}=opts;
    const loops=sections.map(s=>section(s,sides));
    const n=sections.length-1;
    for(let k=0;k<n;k++){
      const a=loops[k],b=loops[k+1];
      const [,x,z]=sections[k],[,X,Z]=sections[k+1];
      for(let j=0;j<sides;j++){
        const next=(j+1)%sides;
        const p=a[j],q=a[next],r=b[next],s=b[j];
        const span=(dist(p,q)+dist(r,s))*.5;
        const kind=span<(style===LOUNGE?1.67:2.4)?OPAL:style;
        // Keep the full UV run across the jambs of a real open bay.
        if(!homes.cut(id,j,p,q,r,(A,B,C,D,u,v)=>face(A,B,C,D,tint,kind,id*17+j,glassGain,span,[u,v]))){
          face(p,q,r,s,kind===VENT?trim:tint,kind,id*17+j,glassGain);
        }
        const rib=rails.includes(j);
        if(rib||led.includes(j)){
          const A=(u,d,h)=>extend(mix(p,q,u),x,z,d,h);
          const B=(u,d,h)=>extend(mix(s,r,u),X,Z,d,h);
          const width=Math.min(.29,.46/span);
          face(A(0,.056,0),A(width,.056,0),B(width,.056,0),B(0,.056,0),trim);
          face(A(0,.056,0),A(0,.43,0),B(0,.43,0),B(0,.056,0),dark);
          face(A(width,.056,0),A(width,.43,0),B(width,.43,0),B(width,.056,0),trim);
          face(A(0,.43,0),A(width,.43,0),B(width,.43,0),B(0,.43,0),rib?alloy:trim);
          if(led.includes(j)){
            face(A(width*.23,.459,0),A(width*.66,.459,0),B(width*.66,.459,0),
              B(width*.23,.459,0),tint,LIGHT,0,light);
          }
        }
      }
    }
    const [y,x,z]=sections[n];
    if(crown){
      cap(loops[n],x,y,z,cobalt);flange(loops[n],x,z,.58,.49,alloy,tint,1.64);
    }
    return loops;
  }

  // The occupied towers share the same floor grid. Each wall is extruded
  // straight up. Where the plan changes a horizontal slab connects the two
  // footprints, leaving an actual roof deck outside the transfer floor.
  function floors(id,x,z,w,d,lo,hi,tint,opts={}){
    const {trim=zinc,cut=.096,lit=false,style=GLAZING,light=1,
      rails=[0,1,2,3,4,5,6,7],sides=8,beacon=[],ledges=true}=opts;
    const a=[lo,x,z,w,d,cut],b=[hi,x,z,w,d,cut];
    const [bottom,top]=loft(id,[a,b],tint,{sides,trim,style,glassGain:light,rails,led:beacon,crown:false});
    cap(top,x,hi,z,dark);
    flange(top,x,z,.44,.46,trim,lit?tint:0,.74);
    // Suspended window-washing rails sit below the concrete floor edges.
    // The horizontal joints are continuous around chamfered corners.
    if(ledges)for(let row=Math.ceil((lo+1.3)/3.25);row*3.25<hi-1;row++){
      if((row+id)%3!==0)continue;
      const y=row*3.25;
      const loop=section([y,x,z,w,d,cut],sides);
      for(let j=0;j<sides;j++){
        const p=loop[j],q=loop[(j+1)%sides];
        const A=extend(p,x,z,.246),B=extend(q,x,z,.246);
        face(p,q,B,A,zinc);
        face(A,B,off(B,0,-.20,0),off(A,0,-.20,0),trim);
        face(off(A,0,-.20,0),off(B,0,-.20,0),off(q,0,-.20,0),off(p,0,-.20,0),iron);
      }
    }
    if(sides===8&&hi-lo>9){
      // A fixed structural bay width keeps the mullions and floor lines
      // dead straight at close range from the launch lane.
      for(let j of [0,2,4,6]){
        const p=bottom[j],q=bottom[j+1],span=dist(p,q);
        const count=Math.max(2,Math.round(span/(id%2?5.47:4.71)));
        const dir=[0,1,0,-1][j/2],cross=[-1,0,1,0][j/2];
        for(let n=1;n<count;n++){
          const m=mix(p,q,n/count);
          const left=r=>off(m,dir*r-cross*.09,0,cross*r+dir*.09);
          const right=r=>off(m,dir*r+cross*.09,0,cross*r-dir*.09);
          const h=hi-lo-.29;
          for(let [a,b,c] of [[left(0),left(.29),iron],[left(.29),right(.29),trim],[right(.29),right(0),iron]])
            face(a,b,off(b,0,h,0),off(a,0,h,0),c);
        }
      }
    }
    return top;
  }

  // Rooftop lounge with a timber canopy, seats and little table lanterns.
  // Downlights leave a soft pool of light on the floorboards.
  function pavilion(x,y,z,accent,guardSide=1){
    const c=0x82584c;
    solid(x,y+.094,z,6.43,.19,4.17,iron);
    solid(x,y+.206,z,6.1,.076,3.93,c);
    for(let s of [-1,1]){
      for(let t of [-1,1])solid(x+2.69*s,y+1.51,z+1.69*t,.139,2.79,.139,alloy);
      solid(x+2.69*s,y+2.89,z,.154,.27,3.94,iron);
      solid(x,y+2.87,z+1.69*s,6.1,.18,.19,copper);
      solid(x,y+2.73,z+1.69*s,4.63,.053,.074,pearl,3,1.38);
      solid(x+s*1.64,y+.47,z,1.06,.41,2.57,iron);
      solid(x+s*1.64,y+.714,z,1.08,.13,2.53,0xa26451);
      solid(x+s*2.05,y+.96,z,.19,.63,2.61,c);
      solid(x+s*1.64,y+.412,z-1.3,.91,.076,.037,brass,3,1.23);
    }
    for(let j=-4;j<=4;j++)solid(x+j*.681,y+3.06,z,.451,.139,4.12,c);
    for(let j of [-1,1]){
      solid(x,y+.58,z+j*.66,.26,.69,.24,zinc);
      solid(x,y+.913,z+j*.66,1.32,.073,.941,alloy);
      solid(x,y+1.076,z+j*.66,.17,.31,.18,pearl,3,1.84);
      const A=[x+j*1.71-1.26,y+.25,z-1.19],B=off(A,2.52,0,0);
      face(A,B,off(B,0,0,2.38),off(A,0,0,2.38),0x996346,PLATE,-3,.59);
    }
    const Z=z+guardSide*2.26;
    planter(x,y,Z,accent,guardSide);
  }
  function planter(x,y,Z,accent,guardSide){
    solid(x,y+.379,Z,6.03,.752,.75,gunmetal);
    solid(x,y+.773,Z,6.11,.101,.79,copper);
    solid(x,y+.18,Z+guardSide*.401,5.63,.051,.067,accent,3,.92);
    for(let j=0;j<16;j++){
      const a=x-2.8+j*.375;
      const h=y+1.12+.39*(.5+.5*sin(j*2.717+x));
      for(let k=0;k<3;k++){
        const dx=.38*cos(k*2.094+j),dz=.38*sin(k*2.094+j);
        const p=[a,y+.81,Z],q=[a+dx,h-.17,Z+dz],b=[a-dz*.53,h+.11,Z+dx*.53];
        face(p,q,b,[a-dx*.28,y+.88,Z-dz*.28],j%3===0?0x60ad87:0x39785d,LEAF,j*3+k);
      }
    }
  }
  const gunmetal=0x2c3446;
  function fence(x,y,z,w,tint){
    for(const h of [.44,1.14])solid(x,y+h,z,w,.068,.061,zinc);
    solid(x,y+.124,z,w,.22,.23,iron);
    solid(x,y+.273,z,w-.13,.052,.057,tint,3,.56);
    const n=Math.ceil(w/2.33);
    for(let k=0;k<=n;k++)solid(x+w*(k/n-.5),y+.62,z,.073,1.16,.066,alloy);
  }
  // Stainless parapets with regularly-spaced bolted shoes. The garden
  // guardrails follow all eight edges of the chamfered footprint.
  function gardenRail(x,y,z,w,d,cut,tint){
    const pts=section([y,x,z,w-.24,d-.24,cut]);
    for(let i=0;i<8;i++){
      const a=pts[i],b=pts[(i+1)%8];
      for(let [h,r,col,g] of [[.12,.2,iron,0],[.46,.041,alloy,0],[1.12,.074,zinc,0],[.224,.04,tint,.39]])
        link(off(a,0,h,0),off(b,0,h,0),r,col,g);
      const n=Math.ceil(dist(a,b)/2.46);
      for(let k=0;k<n;k++)solid(...off(mix(a,b,k/n),0,.58,0),.079,1.12,.079,alloy);
    }
  }
  function sapling(x,y,z,h){
    solid(x,y+.395,z,1.49,.78,1.49,iron,1);
    solid(x,y+.803,z,1.52,.104,1.52,copper);
    solid(x,y+.16,z,1.53,.043,1.53,pearl,3,.92);
    const foot=[x,y+.82,z],crown=off(foot,0,h*.69,0);
    link(foot,crown,.158,0x764e44);
    for(let j=0;j<11;j++){
      const r=(1-j*.056)*h*.42,a=j*2.4+x;
      const root=off(foot,0,h*(.187+j*.047),0);
      const end=off(root,r*cos(a),h*.271,r*sin(a));
      link(root,end,.059,0x895741);
      // Groups of folded leaves catch uplight from the rim of the planter.
      for(let k=0;k<8;k++){
        const t=k*TAU/8,v=(k&1)?.21:.44;
        const p=off(end,.6*cos(t),.21,.58*sin(t)),q=off(end,.37*cos(t+.53),v+.15,.37*sin(t+.53));
        const g=k%3===1?0x6bb97f:k%3===0?0x417b5b:0x367561;
        face(off(end,0,-.16,0),p,q,off(end,0,.52,0),g,LEAF,k+j*1.37);
      }
    }
  }
  function deckLamp(x,y,z){
    solid(x,y+1.24,z,.096,2.47,.096,alloy);
    solid(x,y+2.32,z,.254,.526,.254,0xffc480,3,3.47);
    solid(x,y+2.639,z,.38,.119,.38,copper);
    const A=[x-1.19,y+.031,z-1.19],B=off(A,2.38,0,0);
    face(A,B,off(B,0,0,2.38),off(A,0,0,2.38),0x925739,PLATE,-3,.18);
  }

  // Two upright hotel cores flank the western atrium. Four transfer trusses
  // carry the cantilevered floors around a clear diamond in each elevation.
  // Each diagonal has two straight chords connected through gusset plates.
  const mid=-34.667,axisZ=34.25,base=42.25,shoulder=71.5,crownY=100.75;
  for(let side of [-1,1]){
    const west=side<0,id=west?3:4,tint=west?0xffaf75:0xff7963;
    const t=towers[id],x=mid+17.41*side,z=axisZ;
    floors(id,t.x,t.z,t.w,t.d,t.bottom+.09,base,tint,{cut:.076,trim:copper,lit:true});
    if(!west)media(frame(t.x+t.w*.5,t.z,1,0,t.d),29.66,5,4.67,1,true,1.26);
    const W=12.6,D=18.17;
    floors(id+100,x,z,W,D,base,crownY,tint,{cut:.067,trim:zinc,beacon:[west?0:1,west?5:4]});
    // The skyline-facing side is protected by a continuous plant riser.
    const out=x+side*(W*.5+.17);
    solid(out,(base+crownY)*.5,z,1.04,crownY-base,3.32,iron,1);
    for(let k of [-1,1]){
      solid(out+side*.44,(base+crownY)*.5,z+k*1.63,.42,crownY-base,.39,copper);
      solid(out+side*.66,(base+crownY)*.5,z+k*1.63,.076,crownY-base,.063,tint,3,.73);
    }
    // Straight edges of individual stepped balconies meet the diagonal
    // bracing; no glass is stretched across a change of direction.
    for(let n=0;n<9;n++){
      const offset=(n+1)*11.25/9,w=11.45-offset;
      if(w<1.2)continue;
      const cx=mid+side*(11.32-w*.5);
      for(let y of [base+n*3.25,crownY-(n+1)*3.25]){
        const h=y+3.25;
        solid(cx,y+.083,z,w+.184,.218,D-.09,iron);
        solid(cx,h-.167,z,w+.16,.28,D-.04,zinc);
        const A=[cx-w*.5,y+.18,z-8.69],B=[cx+w*.5,y+.18,z-8.69];
        for(let k of [0,17.38]){
          const a=off(A,0,0,k),b=off(B,0,0,k);
          face(a,b,off(b,0,2.83,0),off(a,0,2.83,0),tint,n%4===1?LOUNGE:GLAZING,391+id*9+n,.82);
        }
        const u=side<0?B:A;
        face(u,off(u,0,0,17.38),off(u,0,2.83,17.38),off(u,0,2.83,0),tint,GLAZING,n+311,.79);
      }
    }
    for(let k of [-1,1]){
      const wall=z+k*9.25;
      const outside=mid+side*11.25;
      for(let lo of [base,crownY]){
        const a=[mid,lo,wall],b=[outside,shoulder,wall];
        const q=off(a,side*1.17,0,0),r=off(b,side*1.17,0,0);
        link(a,b,.498,alloy);link(q,r,.47,copper);
        link(off(a,0,0,k*.266),off(b,0,0,k*.266),.113,tint,1.17);
        for(let m=0;m<9;m++){
          const a0=mix(a,b,m/9),a1=mix(a,b,(m+1)/9);
          const x=m%2===0?a0:a1,y=m%2===0?a1:a0;
          link(x,off(y,side*1.17,0,0),.154,alloy);
          solid(...a0,.64,.383,.623,copper);
        }
      }
      solid(outside,shoulder,wall,2.37,1.46,.72,cobalt,1);
      solid(outside,shoulder,wall+k*.39,1.82,.134,.076,tint,3,1.31);
    }
    const y=west?120.25:113.75;
    floors(id+9,x,z,W,D,crownY,y,amber,{trim:copper,lit:true,style:GLAZING});
    if(west)chiller(x,y+.03,z-3.59,5.32,3.17,amber);
    else pavilion(x,y+.05,z+2.7,amber);
    fence(x,y+.1,z-8.96,10.49,amber);
    const mast=[x-side*3.83,y,z+5.93];
    link(mast,off(mast,0,6.67,0),.174,alloy);
    solid(...off(mast,0,6.76,0),.292,.312,.292,ruby,4,2.73);
    if(!west){
      // Two public terraces on the setback below the atrium. The south
      // edge is visible on the approach from the launch platform.
      const u=t.x,front=t.z+t.d*.5,rear=t.z-t.d*.5;
      fence(u,base+.02,front-.17,18.45,tint);
      fence(u,base+.02,rear+.17,18.45,tint);
      planter(u-4.72,base+.03,front-1.71,tint,1);
      planter(u+3.44,base+.03,front-1.71,tint,1);
      deckLamp(u-.68,base+.03,front-1.75);
      pavilion(u+2.36,base+.03,rear+4.76,tint,-1);
      sapling(u-4.15,base+.03,rear+2.5,2.38);
      deckLamp(u+7.21,base+.03,rear+3.12);
    }
  }
  for(let upper of [false,true]){
    const west=upper?mid-11.11:towers[3].x+towers[3].w*.5;
    const east=upper?mid+11.11:towers[4].x-towers[4].w*.5;
    const w=east-west+.4,x=(east+west)*.5,y=upper?crownY:35.75;
    const top=upper?y+6.5:base-.027;
    floors(84,x,axisZ,w,18.26,y,top,pearl,{trim:copper,cut:.04,lit:true,style:LOUNGE,light:.94});
    const loop=section([y,x,axisZ,w,18.26,.04]);
    cap(loop,x,y,axisZ,dark);flange(loop,x,axisZ,.39,.48,cobalt,brass);
    for(let side of [-1,1]){
      solid(x,y+3.25,axisZ+side*9.26,w-.27,.22,.19,alloy);
      solid(x,y+.172,axisZ+side*9.36,w-.66,.092,.12,pearl,3,.71);
    }
    if(upper)pavilion(x,top+.02,axisZ,pearl,-1);
  }
  {
    const {x,z,w,d,bottom}=towers[1];
    floors(1,x,z,w,d,bottom+.05,45.5,amber,{trim:alloy,lit:true});
    floors(1,x,z+2.5,w-2.93,d-8,45.5,58.5,amber,{trim:copper});
    chiller(x,58.53,z-2.7,5.4,3,brass);
    fence(x,45.55,z-d*.48,w-1.36,pearl);
  }
  flush('Paired atrium · west quay');

  // A quiet stepped glass tower faces the eastern side of the avenue.
  // Parallel service cores and rooftop galleries stand over the film studio.
  {
    const t=towers[5],x=t.x,z=t.z;
    floors(5,x,z,18.91,20.42,t.bottom+.09,39,0x62dfcc,{trim:alloy,cut:.119,lit:true});
    floors(105,x,z,17.96,19.86,39,74.75,0x8acea9,{cut:.116,trim:glass,beacon:[1,4]});
    floors(205,x+1.02,z+.97,15.37,16.64,74.75,94.25,0xb1ecff,{trim:zinc,lit:true});
    floors(305,x+2.41,z+2.04,11.44,13.08,94.25,107.25,ice,{trim:glass});
    const sx=x+7.39;
    solid(sx,65.2,z+.88,2.84,88,4.19,iron,1);
    for(let k of [-1,1]){
      solid(sx,65.2,z+2.05*k+.88,3.11,88,.34,alloy);
      solid(sx+1.53,78.81,z+1.61*k+.88,.068,59.86,.089,teal,3,.79);
    }
    media(frame(x,z-10.21,0,-1,19),28.76,0,17.59,0,false,1.32);
    chiller(x+1.9,107.29,z-.07,5.26,2.67,teal);
    fence(x+2.41,107.33,z-4.46,9.21,teal);
    const mast=[sx,109.27,z+1.87];
    link(mast,off(mast,0,6.28,0),.19,alloy);
    solid(...off(mast,0,6.36,0),.31,.31,.31,ruby,4,3.8);
  }
  // Faceted observation drum and petals around an open, offset oculus.
  {
    const x=47.5,z=28.22;
    const rails=Array.from({length:12},(_,i)=>i*2);
    floors(6,x,z,21.7,23,17.94,35.75,violet,{sides:24,style:LOUNGE,trim:alloy,rails,lit:true});
    floors(106,x,z,27.56,27.56,35.75,41.44,ice,{sides:24,style:LOUNGE,trim:zinc,rails,lit:true,ledges:false});
    const shoulder=section([35.75,x,z,27.56,27.56],24);
    cap(shoulder,x,35.75,z,dark);
    flange(shoulder,x,z,.27,.48,alloy,violet);
    for(let i=0;i<24;i+=2){
      const a=i*TAU/24;
      link([x+cos(a)*10.23,31.77,z+sin(a)*11.14],[x+cos(a)*13.49,35.55,z+sin(a)*13.49],.44,alloy);
    }
    const top=([u,v])=>{
      const R=13.5*Math.cos(v*1.13);
      return [x+cos(u)*R+1.91*v,41.46+sin(v*1.13)*14.86+sin(u+.8)*2.1*v,z+sin(u)*R+.6*v];
    };
    for(let i=0;i<24;i++){
      const a=i*TAU/24,b=(i+1)*TAU/24;
      for(let k=0;k<7;k++){
        const p=top([a,k/7]),q=top([b,k/7]),s=top([a,(k+1)/7]),r=top([b,(k+1)/7]);
        face(p,q,r,s,i%3?0x8f77e8:0x62dedb,OPAL,i,.84);
        if(i%2===0){
          const P=extend(p,x,z,.46,.57),S=extend(s,x,z,.46,.57);
          face(p,P,S,s,alloy);
          link(P,S,.21,silver);
          if(i%6===0)link(off(P,0,.134,0),off(S,0,.134,0),.094,0xaa8dff,1.61);
        }
        if(k===6){
          face(r,s,off(s,0,-1.38,0),off(r,0,-1.38,0),alloy,VENT);
          link(r,s,.33,brass,1.31);
        }
      }
    }
    // Brass altitude circle and an off-axis optical receiver just inside
    // the open shutters. The suspended blue lens is visible from above.
    const nest=[[41.34,x,z,12.8,12.8],[45.24,x,z,14.8,14.8],[49.1,x+1,z,11.2,11.2]];
    loft(106,nest,amber,{sides:24,led:[],rails:[],style:OPAL});
    const axis=(u,r,h)=>[x+1.86+r*cos(u),54.1+h+r*sin(u+.8)*.344,z+.6+r*sin(u)];
    for(let j=0;j<48;j++){
      const a=TAU*j/48,b=TAU*(j+1)/48;
      for(let [R,S,H,D,k,c,g] of [[6.38,6.72,.14,.77,PLATE,copper,1],
         [6.74,6.78,.43,.18,LIGHT,amber,1.23],[5.47,5.72,.28,.87,PLATE,alloy,1],
         [5.54,5.68,1.17,0,LIGHT,pearl,1.17],[3.28,3.49,-.8,1.79,VENT,zinc,1]]){
        face(axis(a,R,H+D),axis(b,R,H+D),axis(b,S,H+D),axis(a,S,H+D),c,k,0,g);
        if(D>0)face(axis(a,S,H),axis(b,S,H),axis(b,S,H+D),axis(a,S,H+D),c,k,0,g);
      }
      face(axis(a,3.28,.82),axis(b,3.28,.82),axis(b,1.68,1.9),axis(a,1.68,1.9),sapphire,OPAL,3,1.2);
      face(axis(a,1.68,1.9),axis(b,1.68,1.9),axis(b,.1,2.3),axis(a,.1,2.3),ice,LIGHT,0,.79);
      if(j%4===0){
        link(axis(a,5.51,.96),axis(a,6.71,.77),.2,copper);
        link(axis(a,3.2,.47),axis(a,5.5,.6),.087,alloy);
      }
    }
    const meridian=u=>[x+1.86+cos(u)*6.27,55+sin(u)*6.27+.74*cos(u),z+.6-2.77*cos(u)];
    for(let i=0;i<24;i++){
      const a=meridian(i*Math.PI/24),b=meridian((i+1)*Math.PI/24);
      link(a,b,.23,copper);link(off(a,0,0,-.145),off(b,0,0,-.145),.076,pearl,1.75);
      if(i%6===0)link(a,axis(i*Math.PI/24,1.41,1.79),.057,alloy);
    }
    for(let j=0;j<12;j++){
      const a=j*TAU/12;
      const p=top([a,0]),q=top([a,.34]);
      const A=extend(p,x,z,1.11,.52),B=extend(q,x,z,.61,.7);
      link(A,B,.44,zinc);link(p,A,.47,iron);
      link(extend(A,x,z,.246),extend(B,x,z,.246),.08,j%3===0?amber:ice,1.13);
    }
  }
  // Twin vertical shafts mark the rail control building. The small glazed
  // bridge connects equal floor levels and leaves a slit of sky above.
  {
    const x=73.16,z=28.47;
    floors(7,x,z,18.11,22.49,17.97,45.5,cyan,{trim:glass,lit:true,cut:.066});
    media(frame(x+9.08,z,1,0,22),33.71,2,4.59,0,true,1.24);
    for(let s of [-1,1]){
      const h=s>0?100.75:81.25,a=x+s*5.61;
      floors(71+s,a,z,7.74,20.25,45.5,h,s<0?ice:cyan,{cut:.077,trim:zinc,beacon:[1,4]});
      chiller(a,h+.04,z-2.26,4.79,3.06,ice);
      const mast=[a,h,z+5.8];
      link(mast,off(mast,0,5.64,0),.12,silver);
      solid(...off(mast,0,5.72,0),.247,.297,.247,ruby,4,2.8);
    }
    floors(171,x,z,4.31,12.2,68.25,71.5,pearl,{style:LOUNGE,ledges:false,rails:[]});
    cap(section([68.25,x,z,4.31,12.2,.096]),x,68.25,z,iron);
  }
  // A faceted but plumb control lantern beyond the station.
  {
    const x=115.5,z=30.42;
    floors(8,x,z,17.8,24.76,21.19,48.75,ice,{cut:.096,trim:alloy,lit:true});
    floors(81,x,z,17.16,23.32,48.75,97.5,ice,{sides:16,trim:cobalt,rails:[0,2,4,6,8,10,12,14],beacon:[5,11]});
    floors(82,x,z,17.19,23.35,97.5,104,pearl,{sides:16,style:LOUNGE,light:.98,trim:copper});
    floors(83,x,z,13.74,18.04,104,120.25,ice,{sides:16,trim:alloy,lit:true});
    media(frame(x,z-12.42,0,-1,18),34.7,3,18.66,0,false,1.31);
    chiller(x,120.28,z-2.71,5.35,3.22,ice);
    const p=[x,120.3,z+4.15];
    link(p,off(p,0,7.79,0),.21,alloy);solid(...off(p,0,7.91,0),.31,.36,.31,ruby,4,3.68);
  }
  flush('Studios and rail offices · east quay');

  // South approach. All setbacks are centred on the same lift core.
  // The lower residential blocks have occupied terraces on the river side.
  for(let [id,tint,h1,h2,h3] of [
    [10,amber,78,104,117],[13,0xe9a077,65,87.75,104],
    [14,0xffad64,39,48.75,0],[15,0x6eccc3,52,78,84.5],
    [16,0x90c7fc,55.25,74.75,0],[19,ice,78,113.75,130]
  ]){
    const {x,z,w,d,bottom}=towers[id];
    const trim=id===13||id===14?copper:zinc;
    const cut=id%2?.083:.119;
    const cn=id===14||id===15;
    floors(id,x,z,w,d,bottom+.055,h1,tint,{cut,trim,lit:cn});
    const w2=cn?w-1.94:w*.861,d2=id===15?d-6.48:id===14?d-2.2:d*.77;
    const z2=id===15?z-2.55:z;
    floors(100+id,x,z2,w2,d2,h1,h2,tint,{cut,trim:cn?alloy:zinc,beacon:cn?[]:[1,5],
      style:id===14?LOUNGE:GLAZING,light:id===14?.87:1,lit:!cn});
    const w3=w2*.77,d3=d2*.727;
    if(h3)floors(200+id,x,z2,w3,d3,h2,h3,tint,{trim:alloy,cut,style:id===15?LOUNGE:GLAZING});
    const y=(h3||h2)+.04,W=h3?w3:w2,D=h3?d3:d2;
    if(id===13)media(frame(x,z-d*.5,0,-1,w),bottom+17.5,3,3.97,0,true,1.44);
    if(id===14)media(frame(x+w*.5,z,1,0,d),bottom+8.2,5,12.27,.44,false,1.35);
    if(id===14||id===15)gardenRail(x,y,z2,W,D,cut,tint);
    else for(let s of [-1,1])fence(x,y,z2+s*(D*.5-.148),W*(1-cut*1.96),tint);
    if(id===14){
      pavilion(x+1.22,y,z+1.74,tint,-1);
      chiller(x-4.43,y,z-4.49,4.51,2.34,tint);
      planter(x+3.07,y,z-5.42,tint,-1);
      planter(x-1.96,y,z+5.78,tint,1);
      deckLamp(x+2.33,y,z+5.42);
      deckLamp(x-5.94,y,z+2.96);
      sapling(x+5.74,y,z+4.57,2.67);
      sapling(x-5.49,y,z-.41,2.19);
      // Glazed stair hut next to the mechanical plant.
      floors(514,x-.15,z-3.82,3.33,3.12,y,y+2.88,amber,
        {style:LOUNGE,light:1.63,trim:copper,ledges:false,lit:true});
    }else if(id===15){
      const Y=h1+.028,Z=z+d*.5-2.94;
      gardenRail(x,Y,z,w,d,cut,tint);
      pavilion(x+1.78,Y,Z-.23,tint,1);
      planter(x-5.14,Y,Z+1.89,tint,1);
      deckLamp(x-5.12,Y,Z+.26);
      deckLamp(x+6.22,Y,Z+.85);
      sapling(x-8.32,Y,Z-.36,2.34);
      sapling(x+8.16,Y,Z-.74,2.68);
      chiller(x-3.74,y,z2,4.84,2.56,tint);
      pavilion(x+2.42,y,z2,tint,-1);
    }else if(id===13){
      // Leave the round north lantern clear. The services and the second
      // antenna share the exposed south apron, either side of a walkway.
      chiller(x+2.44,y,z+5.69,5.27,3.01,tint);
      const mast=[x-3.86,y,z+5.824];
      solid(...off(mast,0,.418,0),1.12,.828,1.13,iron,1);
      link(mast,off(mast,0,5.874,0),.176,alloy);
      for(let s of [-1,1])link(off(mast,s*.992,.06,.951),off(mast,0,2.482,0),.066,copper);
      solid(...off(mast,0,5.966,0),.27,.273,.27,ruby,4,3.11);
    }else if(id===16){
      pavilion(x,y,z-.17,tint,-1);
      chiller(x,y,z+D*.326,4.51,2.34,tint);
    }else{
      const mast=[x-W*.172,y,z+D*.303];
      link(mast,off(mast,0,8.11,0),.176,alloy);
      solid(...off(mast,0,8.23,0),.33,.38,.33,ruby,4,3.37);
      chiller(x,y,z-D*.141,5.43,3.06,tint);
    }
  }
  spires({towers,colours,solid,face,beam,link,floors,section,cap,flange});
  // A covered pedestrian bridge between two occupied floors. Keep the
  // lower and upper chords connected to their respective landings.
  {
    const x=35.82,y=65,z=92.12;
    const a=[y,x,z,11.1,7.84,.071],b=[y+6.5,x,z,11.1,7.84,.071];
    loft(191,[a,b],brass,{style:LOUNGE,glassGain:1.23});
    const loop=section(a);
    cap(loop,x,y,z,iron);flange(loop,x,z,.32,.61,zinc,teal);
    for(let side of [-1,1]){
      for(let h of [.11,6.23])solid(x,y+h,z+4.08*side,10.34,.25,.36,zinc);
      for(let k=0;k<3;k++){
        const p=[x-4.98+3.32*k,y+(k%2?6.23:.11),z+4.13*side];
        const q=off(p,3.32,k%2?-6.12:6.12,0);
        link(p,q,.32,alloy);
      }
    }
    chiller(x,y+6.53,z,4.66,2.2,teal);
  }
  // These caps match the four enclosed passages below. Their dimensions
  // leave the original steel mullions and handrails in front of the glass.
  for(let [x,z,y,tone] of [[0,49,15.8,0xffba82],[-95,33,21.5,ice],
    [95,99,16.1,0xc991f3],[-95,105,13.9,pearl]]){
    const roof=y+3.52;
    for(let s of [-1,1]){
      const Z=z+1.992*s;
      const a=[x-8.08,y+.636,Z],b=[x+8.08,y+.636,Z];
      face(a,b,off(b,0,2.32,0),off(a,0,2.32,0),tone,GALLERY,z+s);
      for(let k of [-1,1])solid(x+8.74*k,y+1.79,Z,1.28,2.73,.147,iron,1);
      solid(x,roof+.094,z+s*2.11,18.89,.19,.151,zinc);
      solid(x,roof+.117,z+s*1.74,18.97,.11,.41,iron,1);
      for(let k of [-1,1])solid(x+5.53*k,roof+.189,z+s*1.74,3.34,.053,.094,tone,3,.91);
    }
    solid(x,roof+.159,z,16.46,.307,2.73,zinc);
    for(let j=-4;j<4;j++){
      const x0=x+2.02*j,X=x0+1.01;
      solid(X,roof+.369,z,1.95,.092,2.64,glass);
      solid(X,roof+.426,z,1.82,.035,2.41,0x334762,1);
      solid(x0,roof+.443,z,.099,.093,2.92,alloy);
      if(j%3===0)solid(X,roof+.472,z,1.67,.041,.081,pearl,3,.64);
    }
    solid(x+8.08,roof+.443,z,.099,.093,2.92,alloy);
  }
  flush('Prismatic quarter · south');

  // NADIR. The orbital frame is entirely behind the launch pad. Its axis is
  // shared by the remote blue observatory at the end of the street.
  const height=61,depth=144;
  const point=(a,r,z)=>[cos(a)*r,height+sin(a)*r,depth+z];
  // Sweep a capped, annular beam. Handling both sides lets pilots approach
  // from the south without seeing a transparent or unlit back wall.
  function band(R,S,z,d,A,B,col,kind=PLATE,gain=1,seed=0){
    const count=Math.max(1,Math.ceil((B-A)*108/TAU));
    for(let i=0;i<count;i++){
      const a=A+(B-A)*i/count,b=A+(B-A)*(i+1)/count;
      const u=point(a,R,z),v=point(b,R,z),w=point(b,S,z),p=point(a,S,z);
      face(u,v,w,p,col,kind,seed,gain);
      if(!d)continue;
      const q=point(a,R,z+d),r=point(b,R,z+d),s=point(b,S,z+d),t=point(a,S,z+d);
      face(q,r,s,t,col,kind,seed,gain);
      const edge=kind===PLATE?cobalt:col;
      face(u,v,r,q,edge,kind,seed,gain);
      face(p,w,s,t,edge,kind,seed,gain);
      if(i===0)face(q,t,p,u,edge,kind,seed,gain);
      if(i===count-1)face(r,s,w,v,edge,kind,seed,gain);
    }
  }
  // Three load paths around an open flight corridor, from outer fairing
  // through a slotted ceramic liner to a pair of counter-running filaments.
  band(24.38,28.32,-4.13,8.26,0,TAU,dark);
  band(24.65,25.94,-4.32,8.64,0,TAU,alloy,VENT);
  band(24.24,24.81,-4.96,9.92,0,TAU,copper);
  band(24.09,24.27,-4.57,9.14,0,TAU,0xff8051,PHASE,1.41,.996);
  band(23.84,24.11,-3.51,7.02,0,TAU,iron);
  band(23.77,23.97,-2.66,.43,0,TAU,amber,PHASE,2.73,1.67);
  band(23.77,23.97,2.21,.43,0,TAU,0x9affff,PHASE,2.12,-1.09);
  band(23.28,23.72,-.73,1.46,0,TAU,copper);
  band(23.05,23.41,-.64,1.28,0,TAU,pearl,PHASE,1.72,1.422);
  for(let k=0;k<12;k++){
    const a=k*TAU/12,b=(k+1)*TAU/12;
    const keyway=k%3===1;
    const tone=keyway?0x7b4c4e:cobalt;
    band(26,29.56,-5.41,10.82,a+.008,b-.008,tone);
    band(26.5,29.95,-5.56,11.12,a+.022,b-.022,keyway?copper:zinc,VENT);
    band(27.89,29.87,-5.73,11.46,a+.03,b-.03,iron);
    band(26.82,27.08,-5.656,11.312,a+.054,b-.054,keyway?pearl:amber,LIGHT,1.57);
    band(29.31,29.61,-5.821,11.642,a+.096,b-.096,carmine,PHASE,1.27,-1.22);
    band(28.11,28.73,-5.926,11.852,a+.112,b-.112,tone,VENT);
    // Parallel key plates clamping the long sections to the inner shroud.
    band(24.91,30.26,-6.41,12.82,a-.029,a+.029,zinc);
    band(25.93,30.46,-6.62,13.24,a-.017,a+.017,dark);
    band(26.34,29.57,-6.69,13.38,a-.007,a+.007,keyway?amber:ice,LIGHT,1.72);
    for(let j=0;j<13;j++){
      const t=a+.058+(b-a-.116)*j/12;
      const selected=j%3===0;
      const stop=selected?25.72:25.39;
      for(let sign of [-1,1]){
        const z=4.46*sign;
        face(point(t-.0026,24.91,z),point(t+.0026,24.91,z),
          point(t+.0026,stop,z),point(t-.0026,stop,z),selected?pearl:copper,LIGHT,0,selected?1.38:1.04);
      }
    }
    for(let side of [-1,1]){
      const z=side*5.93;
      for(let j of [.066,.101,.424,.459]){
        link(point(a+j,27.86,z),point(a+j,29.82,z),.21,alloy);
        link(point(a+j,29.75,z),point(a+j,29.79,side*3.62),.25,zinc);
      }
    }
    if(keyway)continue;
    const t=(a+b)*.5;
    for(let edge of [-1,1]){
      const z=edge*5.91;
      link(point(t-.043,29.87,z),point(t-.061,31.39,z),.27,copper);
      link(point(t+.043,29.87,z),point(t+.061,31.39,z),.27,copper);
      link(point(t-.061,31.39,z),point(t+.061,31.39,z),.48,zinc);
      link(point(t-.047,31.61,z),point(t+.047,31.61,z),.105,pearl,1.37);
      solid(...point(t,31.87,z),.42,.45,.42,ruby,4,3.61);
    }
  }
  // Hydraulic yokes and forward leaning outriggers. No footings intersect
  // the walkway; the shops underneath retain their original vertical bays.
  for(let side of [-1,1]){
    const c=side<0?carmine:amber;
    floors(125+side,30.17*side,144,20.89,22.22,23.72,32.5,c,
      {cut:.11,lit:true,trim:copper});
    const loops=floors(128+side,35.71*side,144,9.4,16.26,32.5,94.25,c,
      {cut:.112,beacon:[0,3],trim:alloy});
    const eye=loops[side===1?5:4];
    link(eye,off(eye,0,7.74,0),.156,zinc);solid(...off(eye,0,7.96,0),.46,.43,.46,ruby,4,3.8);
    for(let edge of [-1,1]){
      const x0=side*22,x1=side*33,z=depth+edge*7.94;
      link([x0,24.71,z],[x1,53.27,z],1.26,iron);
      link([x0+side*.82,24.47,z],[x1+side*.86,53.27,z],.26,alloy);
      for(let j of [0,1,2]){
        const a=[side*(13.93+3.45*j),24.18,z-edge*.64*j];
        const b=[side*(19.8+3.54*j),43.67+4*j,z-edge*1.87];
        link(a,b,1.25,copper);link(off(a,0,0,edge*.78),off(b,0,0,edge*.78),.087,amber,1.21);
      }
      link([side*33.28,93.77,z],[side*17,85,depth+edge*5.41],.27,silver);
      link([side*33.28,89,z],[side*21,81,depth+edge*5.41],.19,copper);
    }
    solid(32*side,61,depth,8.2,7.23,12.47,cobalt,1);
    for(let edge of [-1,1]){
      for(let j=-1;j<=1;j++)solid(32.95*side,61+j*1.23,depth+edge*6.42,4.5,.58,.42,copper);
    }
    link([37.61*side,32,135.84],[37.61*side,53.3,135.84],.41,zinc);
    link([37.61*side,32,135.59],[37.61*side,53.3,135.59],.142,c,1.22);
  }
  solid(0,24.16,143,83.84,.38,25.91,iron);
  solid(0,24.45,143,83.99,.26,26.2,alloy);
  solid(0,24.67,143,83.75,.18,26.16,dark);
  // Vertically fluted metal fins stand in the joints between existing
  // retail fronts, leaving the public lower walkway completely clear.
  for(let j=-4;j<=4;j++){
    const x=j*28/3;
    const facade=frame(x,130,0,-1,28/3);
    if(Math.abs(j)>1)facade.skin(0,15,.137,8.95,17.16,2,354+j,1.31,1,j%2?amber:ice);
    facade.box(0,23.55,.27,9.42,.56,.85,zinc,1);
    facade.box(0,23.84,.55,9.23,.13,.31,copper);
    facade.box(0,23.27,.78,8.52,.063,.082,j%2?ice:brass,3,.94);
    const X=x+4.65;
    solid(X,15,129.63,.6,17.89,.79,cobalt);
    solid(X,15.91,129.28,.41,15.58,.38,copper);
    solid(X,17.6,129.04,.082,11.29,.054,pearl,3,.83);
    for(let k=0;k<3;k++)solid(X,11.21+k*5.42,129.26,.77,.33,.79,alloy);
  }
  // Departure hall and bespoke cut-metal logotype seen from the north.
  {
    const a=[24.42,0,143,48.32,23.61,.183],b=[30.45,0,143,43.6,23.61,.183];
    loft(226,[a,b],pearl,{style:LOUNGE,led:[],glassGain:1.81});
    for(let j of [-1,1]){
      solid(17.56*j,27.84,131.54,7.86,5.88,1.92,iron,1);
      for(let k=0;k<5;k++){
        const x=(15.21+k*1.22)*j;
        link([x,25.62,130.47],[x+.71*j,29.94,130.47],.42,alloy);
        link([x,25.62,130.16],[x+.71*j,29.94,130.16],.107,brass,1.56);
      }
    }
    solid(0,27.84,131.18,27.92,5.31,1.78,dark);
    solid(0,27.89,130.31,27.83,4.94,.16,iron,1);
    solid(0,30.36,130.6,28.45,.45,1.62,copper);
    solid(0,25.25,130.6,28.45,.19,1.54,alloy);
    const marks=[
      [[[0,0],[0,1],[1,0],[1,1]]],
      [[[0,0],[.47,1],[.57,1],[1,0]],[[.34,.36],[.83,.36]]],
      [[[0,0],[0,1],[.72,1],[1,.75],[1,.24],[.74,0],[.16,0]]],
      [[[.26,0],[.26,1]]],
      [[[0,0],[0,1],[.79,1],[1,.84],[1,.64],[.8,.46],[.32,.46]],[[.53,.46],[1,0]]],
    ];
    for(let i=0;i<5;i++){
      const glyph=marks[i],offset=[0,4.72,9.57,14.16,16.84][i];
      for(let stroke of glyph)for(let n=1;n<stroke.length;n++){
        const pt=([u,v],z)=>[10.12-offset-3.42*u-.43*v,26.28+3.15*v,z];
        const a=stroke[n-1],b=stroke[n];
        link(pt(a,130.089),pt(b,130.089),.592,copper);
        link(pt(a,129.705),pt(b,129.705),.312,i===1?amber:pearl,2.36);
      }
    }
    for(let k of [-1,1]){
      for(let r of [11.62,12.49]){
        const p=[k*r,29.24,129.91],q=[k*(r-.74),27.79,129.91],s=[k*r,26.36,129.91];
        link(p,q,.14,amber,1.37);link(q,s,.14,amber,1.37);
      }
    }
  }
  flush('NADIR · phase gate');

  // On the approach side the tiled streets end at the old sea wall. Carry
  // the terminal out over the lower basin floor, with a separate draw for
  // the apron and another for all outbuildings. The flight axis stays open.
  function apron(){
    const floor=.182;
    const plane=new T.PlaneGeometry(534,169);
    plane.rotateX(-Math.PI/2);
    plane.translate(0,floor,240.28);
    const pavement=new T.ShaderMaterial({
      uniforms:{elapsed},
      vertexShader:`
        varying vec3 wp;
        void main(){wp=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
      `,
      fragmentShader:common+`
        varying vec3 wp;
        float grid(float x,float size){return abs(mod(x+size*.5,size)-.5*size);}
        // Constant energy even if the line narrows to less than one pixel.
        float paint(float p,float size,float a){
          return strip(p,size,a)*min(1.,(1.67*size)/a);
        }
        void main(){
          vec2 xz=wp.xz;
          float x=abs(xz.x),z=xz.y;
          float d=distance(wp,cameraPosition);
          vec2 aa=max(vec2(.014),fwidth(xz)*.56);
          float a=max(aa.x,aa.y);
          float grain=h2(floor(xz*1.72));
          float tile=h2(floor(xz/vec2(6.,9.)));
          float joint=min(grid(x,6.),grid(z,9.));
          float stepZ=grid(z-197.,44.);
          float axial=1.-smoothstep(16.9,17.2,x);
          float lane=1.-smoothstep(4.,4.6,min(grid(x-20.,71.),stepZ));
          float cut=1.-.26*paint(joint,.041,a);
          vec3 c=mix(vec3(.022,.022,.032),vec3(.008,.009,.015),max(lane,axial));
          c*=cut*(.63+.42*tile+.26*grain);
          float wear=.57+.42*grain;
          float line=paint(x-14.82,.094,aa.x)+paint(x-15.23,.053,aa.x);
          float median=paint(x,.187,aa.x)*paint(grid(z,9.),2.68,aa.y);
          float retread=paint(x-5.1,.68,aa.x)+paint(x-6.6,.51,aa.x);
          c*=1.-retread*.24*wear;
          float threshold=paint(grid(x,1.67),.44,aa.x)*paint(grid(z-178.,120.),4.8,aa.y)*step(x,11.4);
          float arrow=paint(grid(z-191.-x*.52,30.),.47,aa.y)*step(x,4.5)*step(.82,x);
          vec3 brass=vec3(1.,.492,.174),ice=vec3(.277,.754,1.);
          c+=vec3(.192,.179,.153)*wear*(threshold+line+.83*median);
          c+=brass*.17*wear*arrow;
          float wave=.5+.5*cos((z+elapsed*16.)*.137);
          float lamp=paint(x-16.51,.172,aa.x)*paint(grid(z-161.,5.9),.59,aa.y);
          c+=mix(ice,brass,step(z,180.)+step(290.,z))*lamp*(.72+.68*pow(wave,4.));
          c+=ice*.025*exp(-abs(x-16.51)*.78);
          if(x>19.){
            float thread=paint(abs(x-23.)-.244,.06,aa.x);
            float light=paint(stepZ,.143,aa.y)*paint(grid(x,5.25),.43,aa.x);
            c+=brass*(thread*.085*wear+light*.34);
            float radius=length(vec2(x-37.4,grid(z-175.,44.)));
            float circle=paint(radius-8.86,.112,a);
            float inner=paint(radius-6.6,.21,a);
            float stripe=paint(grid(x,1.41),.31,aa.x)*paint(abs(x-37.4),3.75,aa.x);
            float apron=paint(radius,4.81,a);
            c+=brass*.15*wear*(circle+.61*inner+apron*stripe);
            float bay=floor((z-153.)/44.);
            if(mod(bay+step(.0,wp.x),2.)<1.&&bay<4.){
              c*=.23+.77*smoothstep(4.,9.,radius);
            }
            c+=mix(ice,brass,step(0.,wp.x))*.087*exp(-.43*abs(x-51.2))*smoothstep(14.,20.,stepZ);
            float hash=paint(grid(x+z*.61,1.47),.442,a)*paint(abs(x-47.7),.88,aa.x);
            c+=brass*.12*hash*wear;
            c*=.68+.32*smoothstep(.0,4.,max(51.-x,16.2-stepZ));
            c+=vec3(.11,.157,.24)*paint(grid(x-106.,56.),.126,aa.x)*paint(grid(z,7.),1.42,aa.y);
            c*=1.-.54*smoothstep(108.,266.,x);
          }
          c*=.24+.76*smoothstep(155.7,165.,z);
          gl_FragColor=vec4(haze(c,wp.y,d*.64),1.);
        }
      `
    });
    const surface=new T.Mesh(plane,pavement);
    surface.name='NADIR · approach lights';
    root.add(surface);
    // Local mesh helpers keep these remote elements in one cullable batch.
    const module=(x,y,z,w,h,d,col,kind=PLATE,gain=1)=>{
      const bottom=section([y,x,z,w,d,0]),roof=section([y+h,x,z,w,d,0]);
      for(let j=0;j<8;j+=2)face(bottom[j],bottom[j+1],roof[j+1],roof[j],col,kind,x+z,gain);
      face(roof[0],roof[1],roof[3],roof[5],col,kind===LIGHT?LIGHT:PLATE,-1,gain);
    };
    const rear=324.78;
    const red=0xff6558;
    // Parked service launches at alternating bays. Four ducted rotors sit
    // on a broad load floor with a glazed, forward sloped crew compartment.
    function launch(x,z,tint,sign){
      const bottom=section([.61,x,z,9.57,4.04,.222]);
      const waist=section([1.88,x,z,11.08,4.63,.192]);
      const crown=section([2.36,x+.73*sign,z,9.04,4.11,.137]);
      const foot=section([2.35,x-2.21*sign,z,3.33,3.86,.19]);
      const lid=section([3.34,x-1.62*sign,z,2.11,3.45,.147]);
      for(let i=0;i<8;i++){
        const n=(i+1)%8;
        face(bottom[i],bottom[n],waist[n],waist[i],iron);
        face(waist[i],waist[n],crown[n],crown[i],silver);
        face(foot[i],foot[n],lid[n],lid[i],sapphire,OPAL,i,1.4);
      }
      cap(crown,x,2.36,z,cobalt);cap(lid,x-1.62*sign,3.34,z,zinc);
      module(x+sign*2.36,2.39,z,4.47,1.05,3.34,copper,VENT);
      module(x+sign*2.36,3.46,z,4.39,.17,2.21,tint,LIGHT,.14);
      for(let s of [-1,1]){
        module(x-5.42*sign,1.86,z+.91*s,.246,.134,.81,ice,LIGHT,1.39);
        module(x+3.1*s,.184,z,.83,.52,3.12,zinc);
        module(x+3.1*s,1.17,z,1.38,.62,8.34,zinc);
        for(let k of [-1,1]){
          const X=x+s*3.1,Z=z+k*3.94;
          const p=(i,r,h)=>[X+r*cos(i*TAU/12),h,Z+r*sin(i*TAU/12)];
          for(let j=0;j<12;j++){
            face(p(j,1.38,.99),p(j+1,1.38,.99),p(j+1,1.67,2.21),p(j,1.67,2.21),cobalt);
            face(p(j,1.67,2.21),p(j+1,1.67,2.21),p(j+1,1.31,2.21),p(j,1.31,2.21),alloy);
            face(p(j,1.31,2.21),p(j+1,1.31,2.21),[X,1.97,Z],[X,1.97,Z],dark,PLATE,-1);
            if(j%3!==0)face(p(j,1.63,2.25),p(j+1,1.63,2.25),p(j+1,1.54,2.25),p(j,1.54,2.25),tint,LIGHT,0,.87);
          }
        }
      }
    }
    face([-267,-5.17,rear],[267,-5.17,rear],[267,floor,rear],[-267,floor,rear],iron,VENT);
    for(let side of [-1,1]){
      const x=side*267;
      face([x,-5.17,155.78],[x,-5.17,rear],[x,floor,rear],[x,floor,155.78],iron,VENT);
      face([x,-5.17,155.78],[side*154,-5.17,155.78],[side*154,floor,155.78],[x,floor,155.78],iron,VENT);
      const tone=side===1?brass:ice;
      // Paired medium-intensity guide lights and touchdown boards.
      for(let j=0;j<10;j++){
        const z=163.8+j*16.1;
        module(side*19.34,floor,z,.54,.81,2.63,dark);
        module(side*19.34,floor+.81,z,.34,.125,2.27,j%4===0?amber:ice,LIGHT,.94);
      }
      // Barrel-vault maintenance sheds. Each contains a segmented hangar
      // shutter and a glazed clerestory looking over the taxi circle.
      for(let j=0;j<4;j++){
        const z=175+j*44,front=51.1+2.68*sin(j*3.61+side);
        if(j%2===(side<0?0:1))launch(37.4*side,z,tone,side);
        for(let u=0;u<=j%3;u++){
          const x=side*(32.5+u*3.13);
          module(x,floor,z-13,2.97,1.82,4.04,u%2?copper:zinc,VENT);
          module(x,2.01,z-13,2.79,.19,3.84,iron);
          module(x,2.24,z-13.9,2.41,.02,.38,tone,LIGHT,.21);
        }
        const D=36.76+4.21*cos(j*5.3),H=10.85+2.06*sin(j+side);
        const W=16.73,drum=6.53+3.51*cos(j*.93+side);
        const profile=(a,d,r=0)=>[(front+d)*side,H+(drum+r)*sin(a),z+(W+r)*cos(a)];
        module((front+D*.5)*side,floor,z,D,H-floor,W*2,cobalt,VENT);
        module((front-.174)*side,.27,z,.43,H-1.21,W*1.74,dark,VENT);
        module((front-.438)*side,.29,z,.13,H-1.4,.41,alloy);
        for(let e of [-1,1]){
          module((front-.54)*side,.21,z+e*W*.85,1.13,H+.33,.66,zinc);
          module((front-1.14)*side,H*.22,z+e*W*.85,.134,H*.65,.193,tone,LIGHT,.83);
          module((front+D*.514)*side,H-.46,z+e*(W+.15),D*.94,.16,.12,tone,LIGHT,.39);
        }
        module((front-.2)*side,H-.33,z,1.86,.66,W*2.1,zinc);
        module((front-.851)*side,H-.436,z,.71,.135,W*1.23,tone,LIGHT,1.14);
        for(let k=0;k<14;k++){
          const a=k*Math.PI/14,b=(k+1)*Math.PI/14;
          const p=profile(a,0),q=profile(b,0),r=profile(b,D),s=profile(a,D);
          const col=k===6||k===7?glass:j===2?0x3c323f:0x283348;
          face(p,q,r,s,col,k===6||k===7?OPAL:PLATE,j,.59);
          face(p,q,[q[0],H,q[2]],[p[0],H,p[2]],tone,GLAZING,j*4,.57);
          face(s,r,[r[0],H,r[2]],[s[0],H,s[2]],iron,VENT);
          for(let n=0;n<5;n++){
            const t=n*D*.25;
            face(profile(a,t-.24,.14),profile(b,t-.24,.14),profile(b,t+.24,.14),profile(a,t+.24,.14),zinc);
            if(n===0&&k%3!==1){
              face(profile(a,t-.32,.11),profile(b,t-.32,.11),profile(b,t-.32,.29),profile(a,t-.32,.29),tone,LIGHT,0,.84);
            }
          }
        }
        if(j%2===0){
          for(let t of [.24,.76])module((front+D*t)*side,H+drum+.23,z,.24,.32,.46,red,LIGHT,1.21);
        }
        // Floodlight towers on either side of each crossing.
        const pole=side*(j%2?26.4:42.48),Z=z+20.44;
        const height=18.41+(j%3)*3.14;
        module(pole,floor,Z,.4,height,.46,zinc);
        module(pole,floor+height-.35,Z,.85,.53,4.5,iron);
        for(let t=-1;t<=1;t++)module(pole-side*.36,height-.47,Z+t*1.32,.34,.23,.932,pearl,LIGHT,.99);
        module(pole,height+.27,Z,.19,.24,.22,red,LIGHT,1.32);
      }
      module(side*27.43,floor,314,14.47,2.85,3.14,cobalt);
      module(side*27.43,3.08,314,14.36,.13,1.33,amber,LIGHT,.68);
      for(let k=0;k<8;k++){
        const x=side*(1.53+k*2.32);
        module(x,floor,314,1.24,.46,.68,iron);
        module(x,.68,314,1.24,.14,.41,red,LIGHT,.72);
      }
      // Staggered freight terminal. Small bays repeat on a structural grid,
      // while sawtooth skylights on the taller blocks catch the blue horizon.
      for(let i=0;i<5;i++){
        for(let j=0;j<5;j++){
          const id=i*7+j*5+side*3;
          const x=side*(116+i*32.4+3.74*cos(id*.681));
          const z=174+j*31.61+1.4*sin(id);
          const w=21.77+3.35*cos(id*1.81),d=22.42+3.17*sin(id*.78);
          const h=6.5+10.6*(1+sin(81.35*id))+(j%2)*3.85;
          if((id+12)%4===0){
            // Cylindrical coolant reservoirs in a shared low bund.
            module(x,floor,z,w,1.27,d,dark);
            for(let k of [-1,1]){
              const cx=x+w*k*.219;
              const p=section([1.32,cx,z,w*.394,w*.394],12);
              const q=section([h*.688,cx,z,w*.394,w*.394],12);
              for(let r=0;r<12;r++){
                const n=(r+1)%12;
                face(p[r],p[n],q[n],q[r],zinc,PLATE,id,.65);
                face(q[r],q[n],[cx,h*.688+.74,z],[cx,h*.688+.74,z],cobalt,PLATE,-1);
                if(r<6&&k===side)face(off(q[r],0,.04,0),off(q[n],0,.04,0),
                  extend(q[n],cx,z,-.25,.12),extend(q[r],cx,z,-.25,.12),amber,LIGHT,0,.37);
              }
            }
          }else{
            const lower=section([floor,x,z,w,d,.142]);
            const upper=section([h,x,z,w*.95,d*.84,.113]);
            for(let k=0;k<8;k++){
              const n=(k+1)%8;
              const opaque=(id+k)%3!==0;
              face(lower[k],lower[n],upper[n],upper[k],opaque?cobalt:tone,opaque?VENT:GLAZING,id,.47);
            }
            cap(upper,x,h,z,iron);
            const gx=x-w*.13;
            module(gx,h,z-d*.09,w*.53,1.93,d*.47,cobalt,VENT);
            if(j>0&&i%2===0){
              for(let k=-1;k<=1;k++){
                const Z=z+k*d*.174-d*.09;
                face([gx-w*.234,h+1.96,Z-1.2],[gx+w*.234,h+1.96,Z-1.2],
                  [gx+w*.234,h+2.75,Z+.85],[gx-w*.234,h+2.75,Z+.85],zinc);
                module(gx,h+2.02,Z+.87,w*.469,.52,.13,ice,LIGHT,.16);
              }
            }
            if((id+6)%3===1){
              module(x,h,z,.25,5.48,.3,zinc);
              module(x,h+5.48,z,.3,.39,.3,red,LIGHT,1.3);
            }
            if(h>11)module(x,h-1.67,z-d*.445,w*.58,.22,.35,tone,LIGHT,.42);
          }
        }
      }
    }
    flush('NADIR · hangars and freight');
  }
  apron();
}

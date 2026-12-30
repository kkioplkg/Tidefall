// Two planes of original interior artwork. Back walls, cabinetry and shelves
// occupy the top half. Furnishings in front have a separate alpha channel.
// Draw once, never allocate per tower, frame or apartment.
import * as T from 'three';
let shared;
export function roomsTexture(){
 if(shared)return shared;
 if(typeof document==='undefined')return null;
 const sheet=document.createElement('canvas');
 sheet.width=sheet.height=1280;
 const c=sheet.getContext('2d');
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const ellipse=(x,y,rx,ry,col,a=0)=>{
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fill()
 };
 function wash(x,y,w,h,r,s,t){
    const ramp=c.createLinearGradient(x,y,x,y+h);
    ramp.addColorStop(0,r);ramp.addColorStop(.53,s);ramp.addColorStop(1,t);
    rect(x,y,w,h,ramp)
 }
 function lamp(x,y,w){
    rect(x-.67,0,1.34,y,'#503e30');
    ellipse(x,y+1,w*.55,w*.237,'#403f3b');
    rect(x-w*.603,y+.3,w*1.21,w*.138,'#645446');
    ellipse(x,y+w*.175,w*.535,w*.099,'#fff4c2')
 }
 const timber='#664f3b',dark='#372f2a',chalk='#e2d7bc';
 let state=97121;
 const R=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 const inks=['#9f6044','#646d70','#cfa868','#c3b8a0','#617564','#424c57','#a49770','#794a37'];
 const rnd=()=>inks[Math.floor(R()*8)];
 function books(x,y,w,h){
    rect(x-3,y-2,w+6,h+4,timber);rect(x,y,w,h,dark);
    const n=Math.max(2,Math.round(h/18)),s=h/n;
    for(let j=1;j<=n;j++){
       const b=y+j*s;
       if(R()<.16){
          for(let i=0;i<2;i++)rect(x+3+i*.47*w,b-s*.74,w*.438,s*.63,rnd())
       }else for(let i=x+3;i<x+w-6;){
          const t=1.5+R()*3.2,alt=s*(.52+R()*.284);
          if(R()<.81){
             rect(i,b-alt,t,alt,rnd());
             if(R()<.3)rect(i,b-alt*.61,t,1.04,'#d3b78a')
          }
          i+=t+R()*.97
       }
       rect(x-2,b-2,w+4,2.3,'#82694b');
       rect(x,b,w,2,'#24190855')
    }
    for(let t=x+45;t<x+w;t+=46)rect(t,y,2,h,timber)
 }
 function frieze(x,y,w,h,v){
    rect(x-3,y-1,w+7,h+6,'#43382466');rect(x-2,y-2,w+4,h+4,dark);rect(x,y,w,h,chalk);
    rect(x+3,y+3,w-6,h*.74,['#5f8793','#a38766','#73827e','#7f8b9e'][v%4]);
    ellipse(x+w*.684,y+h*.358,h*.144,h*.144,'#e3ca91');
    rect(x+3,y+h*.567,w-6,h*.362,rnd());
    rect(x+4,y+h*.618,w*.394,h*.048,'#c8b694')
 }
 function plant(x,y,h){
    rect(x-h*.156,y-h*.24,h*.312,h*.24,'#845b46');
    for(let j=0;j<10;j++){
       const a=(R()-.5)*2.24,s=h*(.23+.144*R());
       ellipse(x+s*.73*Math.sin(a),y-h*.21-s*.91*Math.cos(a),s*.236,s,
          ['#46583b','#263e37','#6b7847','#637357'][j%4],a)
    }
 }
 function table(x,y,w){
    for(let k of [.05,.95])rect(x+w*k-1.3,y,2.6,31,dark);
    rect(x-1,y-1,w+2,4,timber);rect(x-1,y-1,w+2,1.17,'#bc9b76')
 }
 function chair(x,y,v){
    rect(x-11,y-34,22,23,v);
    rect(x-13,y-16,26,3.7,'#5a4435');
    for(let s of [-10,9])rect(x+s,y-14,2,14,dark)
 }
 for(let j=0;j<16;j++){
    const module=j%4,left=j%3===1,wall=j<4?'#e0d5ba':j<8?'#bcbab0':j<12?'#c3b8a9':'#dbd3c7';
    c.save();c.translate(j%4*320,Math.floor(j/4)*160);
    c.beginPath();c.rect(0,0,320,160);c.clip();
    wash(0,0,320,160,'#73604c',wall,'#948575');
    rect(0,0,320,18,'#6d6151');rect(0,16,320,1.2,'#eadabe');
    rect(0,142,320,18,'#766248');rect(0,139,320,3.5,timber);
    const door=left?22:257;
    rect(door-3,42,44,99,dark);wash(door,45,39,95,wall,'#967860','#604a36');
    rect(door+3,45,1,93,'#574638');rect(door+28,94,6.5,1.6,'#eacf90');
    const x=left?77:14;
    if(module===0){
       // Wall of books beside a writing recess.
       books(x,28,79,108);books(x+145,28,72,108);
       frieze(x+95,42,34,47,j);
       rect(x+83,105,60,13,timber);rect(x+91,102,27,3,chalk)
    }else if(module===1){
       // Dining room and fitted kitchen.
       for(let i=0;i<6;i++){
          rect(x+i*36,33,35,39,i===2?dark:'#a28a6a');
          rect(x+i*36,102,35,34,'#86654f')
       }
       rect(x,72,215,1.5,'#fff2bf');rect(x-2,97,220,6,timber);
       for(let i=0;i<6;i++)rect(x+24+i*4,88-R()*6,3,11,rnd());
       plant(x+171,97,35)
    }else if(module===2){
       // Home with a pair of prints, or an unbroken projection screen.
       if(j===10){rect(x+35,48,134,60,'#433f3d');rect(x+38,51,128,54,'#6a7679')}
       else{frieze(x+44,38,66,48,j);frieze(x+119,38,45,48,j+1)}
       rect(x+22,108,181,24,timber);plant(x+181,109,57);
       for(let i=0;i<4;i++)rect(x+39+i*2,104-3*i,25,3,rnd())
    }else{
       // Shared office with clerestory, notes and filing cabinets.
       rect(x,42,149,56,timber);rect(x+2,44,145,52,'#d7cbb7');
       for(let i=0;i<9;i++)rect(x+9+i*15,47+17*R(),10,15+R()*21,rnd());
       books(x+168,31,48,105)
    }
    c.restore();c.save();c.translate(j%4*320,640+Math.floor(j/4)*160);
    c.beginPath();c.rect(0,0,320,160);c.clip();
    const t=left?88:43;
    if(module===2){
       rect(t,119,159,33,'#5b4e43');
       const a=['#546d68','#8a6749','#625d58','#82554a'][Math.floor(j/4)];
       for(let i=0;i<3;i++){
          rect(t+2+i*52,109,51,31,a);rect(t+i*52,134,52,7,'#af9673')
       }
       rect(t+12,115,24,18,'#b39776');rect(t+118,112,20,22,'#d0ba82');
       table(t+169,110,29);rect(t+183,78,1.8,33,dark);rect(t+174,75,21,12,'#f7deb2')
    }else{
       const W=module===1?138:169;
       for(let i=0;i<3;i++)chair(t+18+i*.401*W,145,i%2?timber:'#616964');
       table(t,116,W);
       if(module===1)plant(t+54,116,28);
       else for(let i=0;i<(j===4?1:2);i++){
          const x=t+29+i*85;
          rect(x+14,102,2,15,dark);rect(x,91,37,21,'#333e47');rect(x+1,92,35,18,'#718088')
       }
    }
    if(j%5!==2)plant(j%2===0?282:31,151,64+R()*60);
    if(module===1)for(let k of [0,1])lamp(t+43+65*k,63+R()*5,28);
    else if(module!==2)lamp(t+76,53,52);
    c.restore()
 }
 const map=new T.CanvasTexture(sheet);
 map.flipY=false;map.name='Meridian · rear walls and loose furniture';
 map.minFilter=T.LinearMipmapLinearFilter;
 shared=map;return map
}
// Front glass is shared by the full rooms and the cuboid interiors.
// Keep the same reflection, mullion scale, slab height and viewing angle.
export const meridianGlass=`
#if !defined(LINN_BATCH) && !defined(LINN_GROUND)
uniform sampler2D meridianAtlas;
vec4 roomSheet(vec2 tile,vec2 st,float lod,float front){
  vec2 q=vec2(st.x,1.-st.y);
  vec2 pad=vec2(.00625,.0125)*exp2(lod);
  vec2 uv=(tile+clamp(q,pad,1.-pad))*vec2(.25,.125);
  return textureLod(meridianAtlas,uv+vec2(0.,.5*front),lod);
}
vec3 suites(vec3 n,vec3 v,vec2 f,float width,float pitch,float room,float kind,float on,vec3 heat,float lod){
  // Intersect the virtual bay in metres. Project a second plane at the
  // table independently of the rear wall; both scroll behind the jambs.
  vec2 dir=vec2(-dot(v,cross(n,vec3(0.,1.,0.))),-v.y)/(max(.082,dot(v,n))*vec2(width,pitch));
  vec2 t=mix(f,1.-f,step(vec2(0.),dir))/max(abs(dir),vec2(1.e-5));
  float deep=3.7+1.23*kind;
  float depth=min(deep,min(t.x,t.y));
  vec2 edge=f+dir*depth;
  vec2 st=f+dir*min(1.62,depth);
  float side=step(t.x,min(deep,t.y));
  float cap=step(t.y,min(deep,t.x));
  float lid=cap*step(.5,edge.y);
  float back=1.-max(side,cap);
  float y=depth/deep;
  if(fract(kind*9.361)>.534){edge.x=1.-edge.x;st.x=1.-st.x;}
  vec2 tile=vec2(floor(mod(room,4.)),floor(room*.25));
  vec3 paint=roomSheet(tile,edge,lod,.0).rgb;
  vec4 table=roomSheet(tile,st,lod,1.);
  vec3 plaster=mix(vec3(.315,.315,.297),vec3(.501,.452,.398),kind);
  vec3 pigment=mix(plaster*(.86-.347*y),.09+.83*paint*paint,back);
  float grain=abs(fract(5.*y)-.5);
  float seam=1.-s01(.003,.023,grain);
  pigment*=1.-side*(.31*seam+.284*step(edge.y,.06));
  vec3 oak=vec3(.167,.121,.087)*(.91+.087*cos(edge.x*104.));
  vec3 floorTile=mix(oak,plaster*1.31,lid);
  pigment=mix(pigment,floorTile*(.68+.26*(1.-y)),cap);
  float pendant=(1.-s01(.012,.035,abs(y-.583)))*s01(.1,.136,edge.x)*(1.-s01(.86,.88,edge.x));
  float cans=(1.-s01(.014,.045,abs(y-.433)))*(1.-s01(.024,.068,abs(fract(edge.x*3.)-.5)));
  float task=lid*mix(pendant,cans,step(.48,kind))*(1.-s01(1.6,3.,lod));
  float frontMask=step(1.627,depth)*table.a;
  float fixture=s01(.766,.966,table.r);
  vec3 work=mix(pigment,table.rgb*table.rgb*.689,frontMask);
  float shade=s01(.0,.106,min(min(f.x,1.-f.x),f.y))*.31+.69;
  float light=.329+1.218*(1.-y*.46)*s01(.0,.82,edge.y);
  vec3 roomLight=work*(.022+halfDay*.139)+on*heat*(work*light+.65*frontMask*fixture+1.17*task);
  return roomLight*shade;
}
vec3 meridianWindow(vec3 p,vec3 n,vec3 v,vec3 light,float shadow,float d,float seed,float code,inout float alpha){
  bool civic=code==76.||code==78.;
  bool realRoom=code>76.;
  vec2 bay=detailUV,ij=floor(bay),f=fract(bay);
  vec2 px=fwidth(bay);
  float diag=max(px.y,px.x*1.27);
  float pitch=civic?5.541:4.016;
  float width=realRoom?(civic?6.2:7.824):mod(seed,32.);
  float address=realRoom?19.:floor(seed/32.);
  vec2 addr=ij+vec2(address,address*.713);
  float key=h1(addr+3.43),kind=h1(addr+.822);
  float plan=mod(ij.x*2.+ij.y+address+4.*floor(key*4.),16.);
  float mood=h1(vec2(ij.y,address+.614));
  float local=mod(timeLocal,1440.);
  float sun=halfDay*(1.-storm*.74);
  float evening=s01(304.,451.,local)*(1.-s01(1221.,1422.,local));
  float rate=mix(.052,(civic?.361:.201)+mood*.163,evening);
  // Rooms on a common distribution circuit often stay on in pairs.
  float pairID=floor((ij.x+floor(mood*3.))*.5);
  float wing=h1(vec2(pairID+.713*address,ij.y+address*.729));
  float occupied=mix(wing,h1(addr+77.34),.232);
  float live=realRoom?openShop(seed):1.-s01(rate-.017,rate+.098,occupied);
  float useLevel=.164+.329*h1(addr+34.582)+.184*kind;
  float on=live*(lamps+.036)*useLevel;
  vec3 heat=mix(vec3(1.,.498,.218),vec3(1.,.796,.574),kind);
  if(!civic&&mood<.18)heat=mix(heat,vec3(.78,.807,.91),.318);
  vec3 rf=reflect(-v,n);
  float dotEye=sat(dot(v,n)),grazing=pow(1.-dotEye,3.85);

  float day=halfDay*(.673+.327*shadow);
  float west=step(.5,abs(n.x));
  vec3 sky=skyInGlass(rf,.76+1.27*s01(285.,1405.,d));
  vec3 tint=mix(vec3(.764,.859,.962),vec3(.756,.877,.887),west);
  vec3 bank=vec3(.081,.137,.189)*(.061+.761*day);
  vec3 upper=mix(skyDiffuse(rf),sky,.68);
  vec3 water=mix(bank,upper*tint,s01(-.229,.23,rf.y));
  vec3 film=water*(.126+.673*grazing)+vec3(.011,.017,.024)*(.401+.648*day);
  film+=sky*tint*(.056+.089*sun)*s01(.033,.21,rf.y);
  film+=sunlight*pow(max(.0,dot(rf,sunDir)),181.)*shadow*.217;
  film*=.908+.084*kind+.068*mood;
  float fine=1.-s01(.073,.211,diag);
  float visibility=1.-.785*grazing;
  // Floor and head transoms leave more than 3.5 metres of clear height.
  float seam=abs(fract(f.x*3.+.5)-.5);
  vec2 aa=min(vec2(.355),px*.614+.0005);
  float edge=s01(.016-3.*aa.x,.016+3.*aa.x,seam);
  float clear=edge*s01(.034-aa.y,.034+aa.y,f.y)*(1.-s01(.923-aa.y,.923+aa.y,f.y));
  clear=mix(clear,.864,s01(.043,.253,diag));
  vec3 bars=(vec3(.109,.135,.151)*light+.034*water)*(.65+.27*s01(.922,.998,f.y));
  vec3 average=heat*(.244+.211*mood)*mix(on,.47*rate*lamps,s01(.72,2.3,diag));
  average+=vec3(.036,.043,.051)*(.198+sun*.804);
  float lod=clamp(log2(176.*diag+.134),0.,3.18);
  vec3 home=average;
  float grain=fract(kind*34.117);
  float closeUp=realRoom?(1.-s01(.025,.127,diag))*(1.-s01(147.,233.,d)):0.;
  if(fine>.001&&closeUp<.999){
     home=mix(average,suites(n,v,f,width,pitch,plan,kind,on,heat,lod),fine);
     // Some apartments have a blind; all receive the same exterior reflection.
     float draw=key>.78?.143+kind*.368:.047+.107*kind;
     float screenU=mod(plan,2.)==0.?f.x:1.-f.x;
     float mask=(1.-s01(draw,draw+.018,screenU))*step(.36,kind)*fine;
     if(grain>.71){
        float hem=.968-.321*kind+.061*cos(2.*floor(f.x*3.)+key*6.);
        mask=max(mask,fine*s01(hem,hem+.022,f.y));
     }
     float weave=.5+.139*cos((grain>.71?f.y*118.:f.x*229.))*(1.-s01(.3,1.8,lod));
     vec3 drape=vec3(.279,.264,.234)*(.175+day*.417+heat*on*.903);
     home=mix(home,drape*weave*(.75+.239*f.y),mask*.921);
  }
  vec3 normal=mix(bars,film+visibility*home,clear);
  if(realRoom){
     float through=(.824-.223*halfDay-.572*grazing)*clear;
     alpha=1.-closeUp*through;
     vec3 veil=film*1.054+vec3(.009,.019,.035)*halfDay+vec3(.002,.003,.005)*(1.-halfDay);
     vec3 cover=mix(bars,veil,clear);
     normal=(normal*(1.-closeUp)+cover*closeUp)/max(.179,alpha);
  }
  return normal;
}
vec3 brushedSteel(vec3 a,vec3 n,vec3 v,float shadow,vec3 light){
  vec3 r=reflect(-v,n);
  float edge=pow(1.-sat(dot(n,v)),3.);
  vec3 k=mix(vec3(.035,.064,.097)*(.23+.77*halfDay),skyInGlass(r,2.73),s01(-.28,.13,r.y));
  vec3 c=a*(light*.614+k*(.193+.392*edge));
  c+=sunlight*sheen(v,ray,n,99.)*shadow*a*.817;
  c+=vec3(.029,.035,.048)*lamps*a;
  return c;
}
#endif
`;

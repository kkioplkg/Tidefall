// Deep reveals, warm uplights and coherent office floors. At the skyline
// the analytic window pattern is integrated towards its projected area.
export const curtainWall=`
uniform sampler2D skyProbe;
vec3 skyInGlass(vec3 d,float rough){
 vec2 uv=.5+.495*d.xz/(1.+max(0.,d.y));
 vec3 c=textureLod(skyProbe,uv,rough).rgb;
 return min(c,vec3(2.83));
}
vec3 galleryInterior(vec3 v,vec3 n,vec2 bay,float seed,float height,float pitch,float day,float on,vec3 lamp,float glass){
 // Four 1.5 m bays share a room. Trace first to the reveal, then to
 // whichever of the floor, ceiling or end walls the ray meets.
 float phase=fract(seed*.379);
 vec2 span=vec2(4.*pitch,height);
 vec2 local=vec2(fract((bay.x+floor(phase*4.))*.25),fract(bay.y));
 vec3 eye=vec3(local*span/vec2(1.,1.),0.);
 vec2 delta=vec2(-dot(v,cross(n,vec3(0.,1.,0.))),-v.y)/max(.127,dot(n,v));
 float depth=3.68+phase*3.06;
 vec2 walls=(mix(vec2(0.),span,step(vec2(0.),delta))-eye.xy)/(sign(delta+.00001)*max(abs(delta),vec2(.00001)));
 float travel=max(.0,min(min(walls.x,walls.y),depth));
 vec3 hit=vec3((eye.xy+delta*travel)/span,travel/depth);
 vec2 p=hit.xy;
 float ceiling=step(.998,hit.y),flooring=1.-step(.001,hit.y);
 float opposite=step(.994,hit.z);
 float strips=smoothstep(.193,.26,hit.z)*(1.-smoothstep(.736,.78,hit.z));
 float spots=(1.-smoothstep(.013,.043,abs(fract(hit.x*2.)-.5)))*strips*ceiling;
 vec3 wall=mix(vec3(.36,.302,.224),vec3(.38,.438,.457),phase);
 vec3 a=wall*mix(.81,.29,hit.z)*(.5+.5*hit.y);
 a+=vec3(.326,.376,.409)*ceiling*(.89-.41*hit.z);
 a*=1.-.681*flooring;
 float shelf=innerBox(vec2((p.x-.1)*1.41,p.y),vec2(.07,.35),vec2(.73,.74),vec2(.018));
 a*=1.-opposite*shelf*.362;
 vec2 desk=(eye.xy+delta*1.42)/span;
 float table=innerBox(desk,vec2(.152,.204),vec2(.81,.248),vec2(.009));
 float screen=innerBox(vec2(fract(desk.x*2.),desk.y),vec2(.44,.247),vec2(.728,.379),vec2(.012));
 float divider=1.-smoothstep(.005,.034,abs(desk.x-.583));
 float hitDesk=smoothstep(1.411,1.49,travel);
 float use=floor(mod(floor(seed*4.41+.5)+floor(bay.y)+floor(bay.x*.25),3.));
 if(use<.5){
    // Open workroom, monitors and a pair of pinboards.
    a*=1.-hitDesk*max(table,screen)*.476;
 }else if(use<1.5){
    // Long meeting table, high-backed chairs and projection panel.
    float chairs=innerBox(vec2(fract(desk.x*5.),desk.y),vec2(.32,.053),vec2(.706,.313),vec2(.016));
    float panel=innerBox(p,vec2(.243,.345),vec2(.745,.752),vec2(.019));
    a*=1.-opposite*panel*.364;
    a*=1.-hitDesk*max(chairs,table)*.449;
 }else{
    // A passage seen at an angle. Tall doors replace the desk plane.
    float jamb=innerBox(vec2(fract(p.x*3.),p.y),vec2(.111,.003),vec2(.609,.71),vec2(.016));
    a*=1.-opposite*jamb*.491;
    spots*=.37;
    spots+=.63*ceiling*step(.61,fract(hit.z*3.))*step(.121,hit.x)*step(hit.x,.818);
 }
 a*=1.-(1.-step(2.199,travel))*divider*.48;
 a*=.692+.308*smoothstep(.0,.18,min(min(local.x,1.-local.x),abs(local.y)));
 vec3 c=a*(.16+.158*day)+lamp*on*(a*1.86+vec3(2.431*spots+.163*ceiling));
 return c*(.453+.559*glass);
}
float galleryKey(vec3 p){
 vec2 q=abs(p.xz-vec2(-350.,-1180.));
 return 1.-s01(85.,119.,max(q.x,q.y));
}
vec3 eveningWash(vec3 p,vec3 n){
 // Reflected light on bronze. The four lit reveals themselves are geometry.
 float y=p.y-3.24;
 float u=abs(n.z)>.515?p.x+350.:p.z+1180.;
 float ridge=min(abs(u+1.1),abs(u-24.4));
 float root=.108*exp(-max(0.,y-11.)*.029);
 float accent=.086*exp(-ridge*.48)*(1.-s01(490.,555.,y));
 float crown=.157*s01(580.,615.,y);
 return vec3(1.,.579,.264)*(root+accent+crown+.029)*lamps*(.58+.38*abs(n.z));
}
vec3 facadeMetal(vec3 a,vec3 p,vec3 n,vec3 v,float dist,float seed,float h,vec3 light,float shadow){
 vec3 r=reflect(-v,n);
 float f=pow(1.-sat(dot(n,v)),3.);
 float green=galleryKey(p);
 float edge=s01(.896,1.,abs(n.z));
 vec3 sky=mix(skyDiffuse(r),skyInGlass(r,h==48.?2.38:2.98),.724*s01(-.06,.18,r.y));
 float ground=s01(.1,-.35,r.y);
 sky=mix(sky,vec3(.22,.209,.179)*(.08+halfDay*.521),ground);
 float ribs=clamp(sin(dot(p,vec3(32.,.0,23.))),-.83,.83);
 float k= .817+.216*edge+.068*ribs*(1.-s01(15.,80.,dist));
 vec3 brushed=a*vec3(.911,.943,.964)+vec3(.027,.024,.027);
 if(h==48.)brushed=mix(brushed,brushed*vec3(.934,1.042,1.14)+vec3(.038,.043,.041),halfDay*.86);
 vec3 c=brushed*(.531*light+(.216+.686*f)*sky*k);
 c+=vec3(1.,.998,.952)*halfDay*(.009+.021*edge)*(.17+.83*shadow);
 c+=sunlight*sheen(v,ray,n,h==48.?131.:64.)*a*1.578*shadow;
 // Brushed copper catches a broad sky reflection. Keep its warmth
  // separate from the reflected blue panes, particularly at noon.
  if(h==48.){
     float sunny=.294*green*halfDay*(1.-.843*storm);
     float bevel=s01(.37,.82,abs(n.x))*s01(.32,.78,abs(n.z));
     float key=dot(n,normalize(vec3(-.524, .317, .971)));
     float axial=.131+.453*s01(.25,1.,key)+.787*bevel+.192*f;
     vec3 skyEdge=skyInGlass(normalize(r+vec3(.0,.195,.0)),2.66);
     vec3 copper=mix(brushed*vec3(1.47,1.073,.747),vec3(.938,.703,.42),.142);
     // Bronze sunshades have a warmer diffuse return than the steel.
     float face=s01(.267,.891,n.z);
     vec3 skin=mix(vec3(.938,.621,.286),brushed,.539);
     c+=copper*sunny*(.349+.651*shadow)*(.106+.928*axial)*(.371+.812*skyEdge);
     c+=skin*sunny*(.027+.151*face+.091*bevel)*(.61+.39*shadow);
  }
  if(h==48.||h==50.){
    float index=fract(seed);
    float hair=index<.214?.24:index<.82?.54:1.126;
    c+=eveningWash(p,n)*hair*green*.434;
    c+=lamps*green*(vec3(.019,.011,.004)+a*.077)*(.387+f)*k;
    if(h==50.)c*=.294;
 }else{
    // MERIDIAN's metal surrounds reflect the street uplight, not an
    // orange wall wash. Fade the plinth above the 6 m eave. Leave
    // the high tower, neighbours and the far river view independent.
    vec2 delta=abs(p.xz-vec2(-350.,-1180.));
    float nearWing=(1.-s01(79.,81.7,delta.x))*(1.-s01(64.,65.8,delta.y))
       *(1.-s01(43.,46.5,p.y))*(1.-s01(291.,616.,dist));
    vec3 warm=vec3(.281,.193,.102)*exp(-max(0.,p.y-18.)/61.);
    vec3 low=vec3(.174,.119,.063)*exp(-max(0.,p.y-9.24)/5.94)+vec3(.018,.023,.036);
    c+=a*mix(warm,low,nearWing)*lamps;
 }
 return c;
}
vec3 riverOffice(vec3 a,vec3 p,vec3 n,vec3 v,float d,float seed,float h,vec3 light,float shadow){
 bool main=h==40.,tower=h==41.,water=h==42.,home=h==43.,marble=h==44.,podium=h==45.,lamp=h==46.,hotel=h==47.;
 vec3 rf=reflect(-v,n);
 float floorPitch=main?4.0:home?3.426:podium?4.868:hotel?3.372:3.965;
 float mullion=main?1.537:water?1.442:home?2.26:hotel?1.672:podium?2.076:1.623+.288*fract(seed);
 // Windows occupy bays, with grouped interior occupancy, sunscreens and
 // the ceiling of the room behind them. V is world calibrated.
 vec2 bay=vec2(detailUV.x/mullion,(p.y-3.24)/floorPitch+.018);
 vec2 px=fwidth(bay),aa=min(vec2(.443),vec2(.002)+.61*px);
 vec2 f=fract(bay),ij=floor(bay);
 float wide=home?.148:hotel?.211:marble?.085:main?.046:.036;
 vec2 lo=vec2(wide,home?.218:hotel?.184:main?.167:.123),hi=vec2(1.-wide,home?.851:hotel?.875:main?.852:.916);
 float pane=innerBox(f,lo,hi,aa);
 // At walking range resolve a 15 cm glass setback in metres. The
 // exposed reveal stays opaque even when viewing at a grazing angle.
 vec2 viewShift=vec2(dot(v,cross(vec3(0.,1.,0.),n)),v.y)/max(.184,dot(v,n));
 vec2 inner=f-.151*viewShift/vec2(mullion,floorPitch);
 float thickness=(1.-s01(51.,149.,d))*(1.-innerBox(inner,lo,hi,aa));
 float recess=thickness*pane;
 pane-=recess;
 float box=innerBox(f,lo-.026,hi+.025,aa);
 float casing=max(0.,box-pane);
 // The face attribute is interpolated. Round it before hashing so that a
 // change of viewpoint cannot change which suite is occupied.
 float u=mod(floor(seed*17.+.491),991.);
 float floorMood=h1(vec2(ij.y,u*2.043));
 float room=h1(vec2(floor(ij.x*.25),ij.y)+vec2(u,u*.375));
 float strip=h1(floor((ij+u*3.41)*vec2(.111,.184)));
 float area=h1(floor(ij*vec2(.087,.077))+u*13.);
 float grain=h1(ij+u);
 float riser=1.-s01(.35,.45,abs(fract(bay.x*.083333+.145)-.5));
 float under=1.-innerBox(f,vec2(0.,.033),vec2(1.,.936),aa);
 float facing=sat(dot(n,v));
 float fresnel=.062+.613*pow(1.-facing,3.81);
 float reflection=smoothstep(-.349,.429,rf.y);
 float vertical=pow(max(0.,dot(normalize(rf.xz+.0001),vec2(.937,.349))),8.);
 float streak=stonenoise(vec2(floor(detailUV.x*.56),u*.41));
 vec3 bounce=mix(vec3(.17,.198,.243)*(.043+.43*halfDay),skyDiffuse(normalize(rf+vec3(0.,.049*streak,0.))),reflection);
 vec3 realSky=skyInGlass(rf,(main?.531:.783)+s01(320.,1621.,d)*1.721);
 bounce=mix(bounce,realSky,s01(.018,.161,rf.y)*.774);
 vec3 silver=skyDiffuse(normalize(vec3(rf.x,max(.15,rf.y),rf.z)));
 vec3 portal=(.051+.354*fresnel)*bounce+silver*(.013+.082*vertical)*(.39+.611*streak);
 portal*=main?vec3(.782,.859,.94):water?vec3(.644,.826,.936):vec3(.86,.923,.947);
 if(main){
    portal+=realSky*vec3(.041,.052,.058)*s01(-.03,.211,rf.y);
    portal*=1.+.248*halfDay;
    portal+=vec3(.081,.133,.179)*halfDay*(.197+.239*reflection+.067*riser);
 }else if(tower||lamp)portal*=1.+.108*halfDay;
 // A common reflection across adjacent bays lets the full mass read
  // before the small interior lights and the individual glazing bars.
  float noon=halfDay*(1.-.886*storm)*s01(.013,.416,rf.y);
  if(main||tower||water||lamp){
     float distant=s01(155.,828.,d);
     vec3 tint=main?vec3(.829,.916,.936):water?vec3(.674,.902,1.):vec3(.74,.881,.946);
     float depth=main?.139:water?.136:.081;
     vec3 bank=realSky*(.654+fresnel*.95)+.124*silver;
     portal+=tint*bank*(.628+.372*shadow)*depth*noon*(.651+.389*distant);
  }
  portal+=a*light*(.106+.139*area);
 portal+=sunlight*pow(max(0.,dot(rf,sunDir)),mix(150.,54.,s01(120.,960.,d)))*shadow*.285;
 float interp=s01(.348,1.28,max(.683*px.x,px.y));
 if(main||tower||water||lamp)interp=max(interp,s01(.162,.841,max(.891*px.x,px.y))*.858*halfDay);
  float divider=.846+.106*strip+.167*streak;
 float jamb=s01(.0,.174,f.x)*(1.-s01(.83,1.,f.x));
 float lintel=1.-.671*(1.-s01(.042,.199,f.y));
 float baseOnly=sat((31.-p.y)*.037);
 float groups=(home||hotel)?.40:podium?.30:marble?.16:.202;
 float local=mod(timeLocal,1440.);
 float evening=s01(308.,446.,local)*(1.-s01(1206.,1380.,local));
 float quiet=(home||hotel)?.10:podium?.10:.03;
 float useRate=mix(quiet,groups,evening);
 float live=1.-s01(useRate-.009,useRate+.009,room);
 // Keep an occasional staffed floor in the business district overnight.
 if((tower||main)&&mod(ij.y+floor(u*.063),57.)==7.)live=max(live,.86*(1.-evening));
 float lampUse=lamps+.007;
 vec3 warmth=mix(vec3(1.,.483,.204),vec3(.778,.853,1.),smoothstep(.37,.86,area));
 if(main)warmth=mix(vec3(1.,.514,.143),vec3(1.,.823,.557),strip);
 if(water)warmth=mix(vec3(.131,.439,.871),vec3(.569,.795,1.),floorMood);
 if(home||hotel)warmth=mix(vec3(1.,.331,.119),vec3(1.,.744,.427),strip);
 float shade=.637+.174*floorMood+.091*strip+.123*grain;
 vec2 parallax=vec2(dot(cross(n,vec3(0.,1.,0.)),v),v.y)/max(.27,facing);
 vec2 inside=f-parallax*vec2(.431,.317);
 float ceiling=innerBox(vec2(fract(inside.x*.796),inside.y),vec2(.14,.614),vec2(.729,.749),min(.349*px+.001,.198));
 float blind=step(.723,grain)*smoothstep(.181,.472,f.y);
 float blinds=mix(1.,.22+.128*sin(f.y*46.22),blind*(1.-interp));
 float furniture=.774+.195*s01(.16,.46,inside.y)+.18*(grain-.5);
 float roomLight=shade*(.443+.236*floorMood+.472*ceiling)*blinds*furniture;
 float filtered=mix(live,useRate,s01(1.3,3.24,max(px.x*.25,px.y)));
 float attention=mix(live*roomLight,filtered*(.397+.211*area),interp);
 float courtyard=mix(.364,.103,s01(5.,146.,p.y));
 vec3 lit=warmth*lampUse*attention*(courtyard+(main?.295:home?.32:.225));
 vec3 glow=vec3(.0);
 if(water||lamp){
    float band=water?(.056+.286*sq(sin(bay.x*.151))):.316;
    glow=vec3(.143,.397,.815)*(.037+.414*band)*lamps*(.256+.763*exp(-p.y*.009));
    glow*=.648+.337*strip+.117*floorMood;
    glow+=vec3(.003,.018,.031)*halfDay;
 }
 vec3 wall=a*light*(.756+.186*strip+.201*streak)*(.804+.196*riser);
 if(marble||home||hotel)wall*=1.31;
 if(main){
    vec3 uplight=eveningWash(p,n);
    glow+=uplight*(.009+.117*baseOnly);
    wall+=uplight*.027;
    wall*=.718;
    wall=mix(wall,wall*.756+portal*.225,s01(213.,711.,d)*noon);
 }
 if(d<174.&&facing>.12&&abs(n.y)<.372){
    vec3 interior=galleryInterior(v,n,bay,u+area,floorPitch,mullion,halfDay,lampUse*live,warmth,room);
    lit=mix(lit,interior*blinds,(1.-s01(89.,171.,d))*(1.-interp)*s01(.126,.53,facing));
 }
 // A closed shop shade sits behind the glass, so street and sky
 // reflections survive. Dedicated walk-in frontages use real panes (35).
 if(podium&&p.y<9.15){
    float shutBy=1061.+138.*room;
    float closed=max(1.-s01(349.,397.,local),s01(shutBy-13.,shutBy+5.,local));
    float fabric=closed*s01(9.15,8.016,p.y);
    float amount=.71+.245*floorMood;
    float mask=fabric*s01(.98-amount,.98-amount+.029,f.y);
    float seams=.061*cos(92.*f.y)*(1.-interp);
    vec3 shadeCloth=mix(vec3(.243,.216,.179),vec3(.113,.146,.141),strip);
    lit=mix(lit*(1.-.842*fabric),shadeCloth*(light*.284+.012+seams*.097),mask);
 }
 // Private street entrances opposite East Walk. The mezzanine shares
 // the household's warm blinds. Preserve sky and sun in the glass.
 if(podium && p.x> -274. && p.x< -231. && p.z> -1253. && p.z< -1121.){
    float family=h1(vec2(floor(ij.x/2.),u+ij.y));
    float reading=s01(.18,.73,family);
    float screen=1.-s01(.29+.59*family,.34+.59*family,f.y);
    vec3 innerLight=lit*vec3(.815,.502,.237)*(.17+.463*reading);
    lit=mix(lit,innerLight,s01(7.82,8.62,p.y));
    float pleat=.902+.071*sin(f.x*29.6)+.032*cos(f.x*112.);
    lit+=vec3(.231,.177,.113)*(light+.009)*(.149+.831*family)*screen*pleat;
    portal*=.669+.227*reading;
 }
 portal=portal*divider+lit+glow;
 vec3 frame=light*a*.681+.043*silver;
 frame*=1.-.634*thickness;
 float sill=innerBox(f,vec2(lo.x-.021,lo.y-.034),vec2(hi.x+.021,lo.y+.008),aa);
 frame+=sill*(light*a*.637+.087*silver);
 float approx=(hi.x-lo.x)*(hi.y-lo.y);
 pane=mix(pane,approx,interp);casing*=1.-interp;
 vec3 diffuse=mix(wall,portal,pane);
 diffuse=mix(diffuse,frame,casing);
 float localAO=mix(lintel*(.783+.217*jamb),.901,interp);
 float occlusion=(.774+.226*localAO)*(1.-.143*under*(1.-interp));
 return mix(wall,diffuse*occlusion,1.-s01(.36,.859,abs(n.y)));
}
`;

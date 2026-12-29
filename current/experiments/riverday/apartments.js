// Layered room proxies. No render targets, reflection cameras or imported
// apartment photographs. Tangent-space intersections give the end wall,
// side walls, ceiling and two closer planes their own parallax.
export const apartments=`
float homeLife(float rank){
 float from=rank<102.?201.+mod(rank,13.):rank<410.?198.+mod(rank,31.):
          rank<697.?63.+mod(rank,22.):240.+mod(rank,14.);
 float to=rank<102.?12.+mod(rank,31.):rank<410.?246.+mod(rank,27.):
          rank<697.?87.+mod(rank,28.):260.+mod(rank,14.);
 return openShop(from*300.+to);
}
float roomRect(vec2 p,vec2 centre,vec2 radius,float aa){
 vec2 gap=abs(p-centre)-radius;
 float rad=min(.019,.47*min(radius.x,radius.y));
 float sd=length(max(gap+rad,0.))+min(0.,max(gap.x,gap.y)+rad)-rad;
 return 1.-smoothstep(-aa,aa,sd);
}
vec3 townRoom(vec2 uv,vec3 v,vec3 n,float key,float d){
 float addr=floor(key+.43);
 bool placed=addr>=1024.;
 float rank=placed?mod(addr,1024.):floor(h1(vec2(addr*117.1,73.)) * 1024.);
 float kind=placed?floor(addr/1024.)-1.:mod(rank,6.);
 float k=fract(rank*.0715);
 float hour=homeLife(rank);
 float power=hour*(.002+.637*lamps)*(.689+.501*k);
 vec3 warmLight=mix(vec3(1.,.463,.169),vec3(1.,.752,.443),fract(rank*.427));
 vec2 p=clamp(uv,0.,1.);
 float aa=clamp(.00082*d+.018,.023,.183);
 float fall=smoothstep(84.,207.,d);
 float lit=power*(.384+.504*k);
 vec3 distant=warmLight*lit+vec3(.028,.023,.02)*(.089+halfDay);
 if(d>209.)return distant;
 vec2 slope=vec2(-dot(v,cross(vec3(0.,1.,0.),n)),-v.y)/max(.128,dot(v,n));
 vec2 span=vec2(3.041,3.218);
 vec2 start=vec2(.515,.536)+p*vec2(2.012,2.134);
 if(mod(rank,2.)<1.){start.x=span.x-start.x;slope.x=-slope.x;}
 vec2 border=mix(vec2(0.),span,step(vec2(0.),slope))-start;
 vec2 travel=border/(sign(slope+.000001)*max(vec2(.00001),abs(slope)));
 float reach=3.174+.751*k;
 float z=clamp(min(travel.x,travel.y),0.,reach);
 vec3 hit=vec3((start+slope*z)/span,z/reach);
 float end=step(.998,hit.z);
 float top=step(.997,hit.y);
 float ground=1.-step(.003,hit.y);
 vec2 at=vec2(mix(hit.z,hit.x,end),hit.y);
 float rail=roomRect(at,vec2(.5,.294),vec2(.51,.012),aa);
 float frame=roomRect(at,vec2(.522,.592),vec2(.204,.143),aa);
 float art=roomRect(at,vec2(.522,.592),vec2(.173,.117),aa);
 float books=roomRect(at,vec2(.255,.429),vec2(.206,.361),aa);
 vec3 wall=mix(vec3(.393,.337,.273),vec3(.213,.297,.276),k*.794);
 wall*=.84+.261*at.y-.224*rail;
 // A framed print with a sinusoidal skyline broken up by the glass.
 float paint=1.-smoothstep(.5,.557,at.y+.037*sin(at.x*23.+k*19.));
 vec3 printColour=mix(vec3(.259,.273,.269),vec3(.139,.188,.179),paint);
 wall=mix(wall,mix(vec3(.116,.092,.071),printColour,art),frame*.813);
 float nearZ=1.374+.19*k;
 vec2 nearP=(start+slope*nearZ)/span;
 vec2 mid=(start+slope*2.32)/span;
 float nearHit=smoothstep(nearZ-.06,nearZ+.03,z);
 float midHit=smoothstep(2.27,2.35,z);
 float silhouette=0.;
 float bright=0.;
 if(kind<.5){ // sofa, low table and a framed print
   silhouette=max(midHit*roomRect(mid,vec2(.505,.158),vec2(.351,.149),aa),nearHit*roomRect(nearP,vec2(.524,.173),vec2(.196,.026),aa));
   wall=mix(wall,vec3(.11,.065,.036),roomRect(at,vec2(.19,.445),vec2(.023,.23),aa)*end);
 }else if(kind<1.5){ // high cupboards, hob, pendant over an island
   float doors=roomRect(vec2(fract(at.x*3.),at.y),vec2(.5,.612),vec2(.481,.154),aa+.019);
   wall=mix(wall,vec3(.128,.107,.077),max(doors,1.-smoothstep(.254,.273,at.y)));
   bright+=roomRect(at,vec2(.557,.432),vec2(.32,.009),aa)*.527;
   silhouette=midHit*roomRect(mid,vec2(.513,.135),vec2(.376,.144),aa);
 }else if(kind<2.5){ // books and a writing desk
   float spines=.587+.137*sin(at.x*63.+3.12*sin(at.y*4.1));
   float stripes=smoothstep(.061,.463,abs(fract(at.y*7.32)-.5));
   wall*=1.-books*(.438+.119*stripes-.18*spines);
   float table=roomRect(nearP,vec2(.438,.258),vec2(.319,.024),aa);
   table+=.754*roomRect(nearP,vec2(.246,.325),vec2(.012,.064),aa);
   float chair=roomRect(nearP,vec2(.631,.231),vec2(.095,.119),aa);
   silhouette=nearHit*max(table,chair);
   bright+=nearHit*roomRect(nearP,vec2(.245,.408),vec2(.065,.045),aa);
 }else if(kind<3.5){ // empty room, panelled door ajar on the landing
   float jamb=roomRect(at,vec2(.752,.331),vec2(.136,.332),aa);
   wall=mix(wall,vec3(.063,.045,.035),jamb);
   bright+=roomRect(at,vec2(.624,.323),vec2(.016,.301),aa)*.619;
 }
 wall=mix(wall,vec3(.436,.411,.35),top);
 wall=mix(wall,vec3(.106,.068,.052),ground);
 float shade=roomRect(nearP,vec2(.419+.188*k,.754),vec2(.084,.044),aa)*nearHit;
 float cable=roomRect(nearP,vec2(.419+.188*k,.894),vec2(.004,.123),aa)*nearHit;
 float glow=1.-smoothstep(.06,.61,distance(nearP,vec2(.419+.188*k,.746)));
 float spanEdge=min(min(at.x,1.-at.x),min(at.y,1.-at.y));
 wall*=.817+.183*smoothstep(.01,.21,spanEdge);
 wall=mix(wall,vec3(.109,.085,.071)+.034*k,.634*max(silhouette,cable));
 vec3 room=wall*(.035+.334*halfDay)+warmLight*power*(wall*(.916+.706*glow)+vec3(.443*shade+.282*bright+.076*glow));
 // The near fabric is attached to the reveal. It moves very little
 // against the glass, even when the furniture slips out of sight.
 vec2 gauze=p+slope*.048;
 float folds=.713+.098*cos(gauze.x*49.)+.076*cos(gauze.x*26.+.448);
 float fringe=kind==4.?.058:.181+.189*k;
 float curtain=smoothstep(fringe-aa,fringe+aa,abs(gauze.x-.5));
 vec3 drape=vec3(.774,.619,.459)*(.026+.137*halfDay)+warmLight*power*.73;
 room=mix(room,drape*folds,curtain*.794);
 if(kind==5.){
    float slat=smoothstep(.48-aa,.48+aa,gauze.y)*(.715+.192*cos(gauze.y*86.));
    room=mix(room,drape*.381,slat);
 }
 float jamb=1.-smoothstep(.009,.103,min(min(p.x,1.-p.x),min(p.y,1.-p.y)));
 return mix(room*(1.-.454*jamb),distant,fall);
}
`;

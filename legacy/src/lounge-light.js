// A separate material variant keeps the moving light rig out of the other
// tenants' shaders. Coordinates are in metres, local to the proscenium.
export const theatre=`
vec3 mothRig(vec3 p,vec3 N,vec3 E,float gloss,float finish,vec3 base){
  vec3 magenta=vec3(1.,.124,.276),mint=vec3(.144,.693,1.),gold=vec3(1.,.571,.239);
  vec3 ambient=vec3(.078,.053,.113)*(.86+.44*N.y);
  vec3 spot=vec3(clamp(p.x,-3.77,3.77),3.193,-1.446);
  vec3 c=ambient+luminanceAt(spot-p,N,E,magenta*1.11,gloss);
  // Amber bar and a wine-red backlight. The opposite wall is cooler.
  spot=vec3(-2.79,2.39,clamp(p.z,-7.31,-2.226));
  c+=luminanceAt(spot-p,N,E,gold*3.12,gloss);
  spot=vec3(-4.12,1.5,clamp(p.z,-7.483,-2.017));
  c+=luminanceAt(spot-p,N,E,magenta*1.45,gloss);
  spot=vec3(4.061,1.81,clamp(p.z,-7.407,-1.581));
  c+=luminanceAt(spot-p,N,E,mint*2.37,gloss);
  spot=vec3(2.52,2.658,p.z< -4.89?-6.46:-3.31);
  c+=luminanceAt(spot-p,N,E,gold*2.65,gloss);
  float pulse=.94+.06*sin(clock*4.6);
  spot=vec3(.276,2.98,-9.631);
  c+=luminanceAt(spot-p,N,E,vec3(4.84,3.91,3.26),gloss);
  spot=vec3(p.x>0.?2.361:-2.361,2.14,-11.347);
  c+=luminanceAt(spot-p,N,E,(p.x>0.?magenta:mint)*3.89,gloss);
  spot=vec3(.19,2.48,-11.8);
  c+=luminanceAt(spot-p,N,E,gold*2.7*pulse,gloss);
  spot=vec3(0.,3.306,-4.7);
  c+=luminanceAt(spot-p,N,E,vec3(.98,.71,1.46),gloss);
  // A bowed wooden floor with grazing reflections from the moon, the
  // crescent counter, and the light bar along the front of the riser.
  vec3 result=base;
  if(finish== -6.){
    float board=floor((p.z+.06)*6.4);
    vec2 wood=vec2(p.x*.52,p.z*18.3+board*234.);
    float grain=.69+.31*noise(wood+noise(wood*.12)*2.91)+.196*noise(wood*vec2(1.,7.));
    float seam=1.-.46*smoothstep(.473,.499,abs(fract((p.z+.06)*6.4)-.5));
    vec3 R=reflect(-E,normalize(N+vec3(.031,.0,.049)*(noise(wood*vec2(9.,3.))-.5)));
    float f=pow(1.-max(0.,dot(N,E)),3.);
    vec3 sheen=vec3(0.);
    vec3 ray=normalize(vec3(.41,2.441,-11.764)-p);
    sheen+=gold*pow(max(.0,dot(R,ray)),32.)*.753;
    ray=normalize(vec3(clamp(p.x,-2.79,2.79),.182,-8.927)-p);
    sheen+=magenta*pow(max(.0,dot(R,ray)),113.)*.581;
    ray=normalize(vec3(-2.303,.913,clamp(p.z,-7.584,-2.62))-p);
    sheen+=gold*pow(max(.0,dot(R,ray)),73.)*.616;
    ray=normalize(vec3(3.82,1.725,clamp(p.z,-7.54,-1.33))-p);
    sheen+=mint*pow(max(.0,dot(R,ray)),64.)*.441;
    vec2 disco=p.xz-vec2(-.24,-4.741);
    float g=atan(disco.x,disco.y)+.27*clock;
    vec2 tile=vec2(sin(g),cos(g))*length(disco)*4.73;
    float glint=1.-smoothstep(.093,.278,length(fract(tile)-.5));
    float rays=smoothstep(.694,.859,noise(floor(tile)+.5));
    sheen+=mix(mint,magenta,sin(g)*.5+.5)*glint*rays*1.591*(1.-smoothstep(3.,5.61,length(disco)));
    float edge=smoothstep(0.,.79,4.396-abs(p.x));
    float table=length((p.xz-vec2(2.101,p.z< -4.89?-6.46:-3.31))*vec2(1.,.843));
    float occlusion=mix(.17,1.,smoothstep(.216,.874,table))*mix(.36,1.,edge);
    float stool=length(vec2(p.x+1.922,abs(p.z+5.37)-1.63));
    occlusion*=mix(.22,1.,smoothstep(.12,.68,stool));
    float bar=length((p.xz-vec2(-4.409,-5.37))/vec2(2.115,2.812));
    occlusion*=mix(.39,1.,smoothstep(.99,1.24,bar));
    if(N.y>.85 && p.y>.19 && p.y<.26 && p.z< -8.83)
      occlusion*=mix(.36,1.,smoothstep(.29,.98,length((p.xz-vec2(.0,-10.38))*vec2(.84,1.3))));
    result=(base*(c+.122)*grain+sheen*(.134+.424*f)*grain)*seam*occlusion;
  }else{
    float edge=min(4.44-abs(p.x),12.37+p.z);
    float occ=(.55+.45*smoothstep(.01,.41,edge))*(.5+.5*smoothstep(.032,.46,p.y));
    float fab=finish== -5.? .71+.58*noise(135.*p.xy+p.z*87.):1.;
    float silk=finish== -5.?pow(1.-abs(dot(N,E)),2.)*.136:.0;
    result=(base*c*fab+gloss*c*.071+base*silk)*occ;
  }
  return result;
}`;

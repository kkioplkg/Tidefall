// Rowan and the passer-by both stay on their own paths. Only soften
// someone between the follow camera and the player's shoulders. Keep
// dialogue, seated two-shots, cinema and first person unchanged.
const {hypot,min,max}=Math;
function smooth(v){
 const q=max(0,min(1,v));return q*q*(3-2*q)
}
export function obscurity(eye,hero,p){
  if(!hero||hero===p||hero.helm||hero.chair||hero.archive||p.hero||p.chair||p.helm)return 0;
  const x=p.x-eye.x,z=p.z-eye.z;
  if(x*x+z*z>32.49||Math.abs(p.y-hero.y)>2.54)return 0;
  const dx=hero.x-eye.x,dz=hero.z-eye.z,len=hypot(dx,dz);
  if(len<.39)return 0;
  const along=(x*dx+z*dz)/len;
  if(along<-.44||along>len-.18)return 0;
  const across=Math.abs(x*dz-z*dx)/len;
  const u=max(0,along/len);
  const height=eye.y+u*(hero.y+1.33-eye.y)-p.y;
  const range=.81-.28*u;
  return smooth((range-across)/.337)*smooth((along+.44)/.391)*smooth((len-.18-along)/.415)
     *smooth((height+.23)/.285)*smooth((2.18-height)/.35)
}
// All opaque layers use the same screen-door threshold, so a half faded
// coat does not reveal overlapping layers of hair, skin and limbs.
export const nearVertex='attribute float nearCover; varying float closePass;';
export const nearFragment='varying float closePass;';
export const nearTest=`
 if(closePass>0.){
    float cut=fract(52.982*.99*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(cut<closePass)discard;
 }`;

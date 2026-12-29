// Metres in the bearing frame of AUREOLE / 47. Each orbit of the light
// carrier passes 28 physical guides and a pair of spring fingers on each.
export const pivotHeight=3.184,tilt=-.451;
export function shuttle(q){
   const r=2.224,s=-r*Math.sin(q);
   return [s*Math.cos(tilt),pivotHeight+s*Math.sin(tilt),-r*Math.cos(q)]
}

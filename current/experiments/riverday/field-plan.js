// Shared survey. The tower-facing ridges and the two camera-local
// rings of summer grain refer to exactly the same five parcels.
const {abs,cos,sin,min}=Math;
export const firstSeed=37;
export const northPlots=[
    [-361.82,-1938.629,48,92,.061,1],[-321.14,-2024.06,57,76,-.043,2],
    [-284,-2098,46,58,.061,1],[-116.88,-2069.07,48,87,.116,3],[-226.65,-1977.12,39,51,-.117,0]
 ];

// Positive inside the sown area. Distances are local to a single parcel.
// A different amount of the corners is left fallow in each field.
export function fieldEdge(w,d,id){
 const a=w/2,b=d/2,s=min(a,b),power=4.74+1.16*cos(id*3.517);
 return (x,z)=>{
    const radius=(abs(x/a)**power+abs(z/b)**power)**(1/power);
    const reserve=2.27+.5*sin(.274*x+id)+.67*cos(.182*z+.084*x-id)+.356*sin(.357*z-.268*x+id);
    return (1-radius)*s-reserve
 }
}

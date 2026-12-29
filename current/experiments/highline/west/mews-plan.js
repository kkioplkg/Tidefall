// The village precedes the glass towers. Frontages lie on the local X
// axis. Public space extends toward +Z. Street station heights are shared
// by the receiver grid, floor collision and the Blender export.
const {PI,sin,cos,abs,hypot,min,max}=Math;
const district=(name,x,y,z,a,depth,lots)=>{
 let w=lots.reduce((t,q)=>t+q[0],0);
 const u=cos(a),v=sin(a),left=-.5*w;
 const at=(i,j)=>[x+u*i+v*j,z-v*i+u*j];
 const uv=(X,Z)=>[u*(X-x)-v*(Z-z),v*(X-x)+u*(Z-z)];
 let t=left;
 const houses=lots.map(([width,n,code,sign,accent,shop],index)=>{
    const start=t;t+=width;
    return {index,code,sign,accent,shop,width,n,start,i:start+width*.5,end:t}
 });
 return {name,x,y,z,a,depth,w,uv,at,houses}
};
const sand=0xcca37a,honey=0xbd8958,chalk=0xe7c79f,rose=0xb46549,brick=0x97462f,ivory=0xd5c5a8,fawn=0xb7946f;
export const sideRow=district('Linden',-360.295,5.321,-504,-PI/2,9.078,[
 [8.417,3,0,'INDIGO',chalk,'ceramics'],
 [8.745,4,1,'KITE  AND  KEEL',rose,'sailing'],
 [10.15,3,2,'THE LINDEN',sand,'inn'],
 [8.146,2,3,'STILL',ivory,'fruit']
]);
export const southRow=district('Calder',-418.852,5.498,-418.611,PI,8.647,[
 [8.149,2,3,'NOON',honey,'cafe'],
 [7.874,3,0,'VERVE',ivory,'florist'],
 [10.184,4,2,'PORT  OF  CALL',brick,'books'],
 [7.801,3,1,'WHITETHORN',chalk,'clocks'],
 [8.462,2,0,'HELIOS',fawn,'music']
]);
export const mews=[sideRow,southRow];
export function walkway(x,z,y){
 if((x< -376||z> -473)&&(z< -435||x< -455||x> -383))return y;
 for(let row of mews){
    const [u,v]=row.uv(x,z);
    const t=min(1,max(0,1-max(abs(u)-row.w*.5-1.049,v-4.241,-v-row.depth-1.)/9.731));
    y+=(row.y-y)*t*t*(3.-2.*t)
 }
 return y
}
export function keepTree(x,z){
 for(let row of mews){
    const [u,v]=row.uv(x,z);
    if(abs(u)<row.w*.5+1.766&&v<5.523&&v> -row.depth-3.)return false
 }
 // Outside the shop envelopes, leave a shallow slot for the footpath.
 return true
}
export function aisle(line){
 const E=sideRow.at,S=southRow.at;
 return [
    line('Linden walk',3.543,[[-385.13,-518.09],[-377.811,-521.451],[-370.134,-522.276],E(-15.826,3.296),E(-7,3.337),E(4,3.07),E(13.418,3.21),[-366.457,-486.111],[-369.26,-489.31]],1),
    line('Linden cross',2.77,[[-376.63,-505.61],[-371.225,-506.351],E(-.734,3.204)],1),
    line('Calder walk',3.373,[[-388.17,-424.13],[-395.484,-423.066],S(-17.177,3.142),S(-8,3.173),S(3,3.316),S(15.72,3.092),S(21.444,3.606),[-441.335,-427.547],[-437.7,-434.372]],1),
    line('Calder cross',2.51,[[-418.51,-429.442],[-419.617,-426.441],S(1.713,3.226)],1)
 ]
}

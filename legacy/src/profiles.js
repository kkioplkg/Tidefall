import * as T from 'three';

// Every resident keeps one identity across changes of outfit, gesture,
// camera distance and mirrors. RGB entries are converted to linear space.
const hair=[
  0x241a21,0x5f3928,0x875140,0x364259,0x2e182c,0x976250,
  0x24232a,0x502537,0x433432,0xb5764c,0x54361e,0x413454,
  0x384449,0x1b3235,0x76575a,0xaab8b9,0x524a47,0xaba18d
];
const eye=[0x553322,0x688a99,0x385859,0x835531,0x5e6e47,0x513427,0x786752,0x261915,0x497f7e];
const frames=[0x384451,0x975739,0xdba557,0xa1b4b7,0x432032,0x161729,0x565483];
// Story residents have the same eyes, age, haircut, and morph seed even
// if other neighbours join the registry ahead of them. Only names in
// this local cast get overrides; passing travellers retain their variety.
const principal={
 Rowan:[274,4,[8,2,-1,.27]],
 Maren:[302,2,[2,4,-1,.48]],Joss:[303,3,[12,1,0,.75]],Venn:[304,5,[15,4,3,.54]],
 Leda:[305,2,[17,6,-1,.66]],Ira:[306,1,[1,2,5,.38]],Avril:[307,4,[14,1,-1,.32]],
 Nima:[308,6,[10,1,-1,.24]],Pike:[309,1,[15,6,2,.73]],
 // stable seed, cut, [pigment, iris, frames, age]
 Arun:[101,3,[15,3,-1,.936]],
 Lark:[102,2,[13,3,-1,.197]],
 Hugo:[106,1,[1,2,-1,.41]],
 Fran:[107,4,[7,4,-1,.346]],
 Dahlia:[108,6,[9,4,2,.497]],
 Asha:[123,2,[16,3,-1,.814]],
 Paz:[124,4,[7,0,2,.711]],
 Vika:[125,0,[14,6,-1,.218]],
 Rei:[126,4,[2,1,4,.249]],
 Theo:[127,3,[15,2,-1,.862]],
 Dane:[128,7,[11,4,6,.377]],
 Lars:[129,5,[10,5,-1,.47]],
 Hana:[220,6,[4,2,-1,.402]],
 Otto:[221,3,[15,1,-1,.696]],
 Ines:[222,4,[2,8,3,.473]],
 Pavel:[223,3,[16,0,0,.452]],
 Gia:[224,4,[13,5,-1,.196]],
 Wes:[225,7,[3,3,-1,.38]],
 Astrid:[226,2,[10,1,1,.315]],
 Noel:[227,5,[6,4,-1,.326]]
};
export const portraitRows=448;
const named=new Map();
export function identify(actors){
 named.clear();
 for(const {name,id} of actors)if(Object.hasOwn(principal,name))named.set(id,principal[name]);
}
const specific={
 // pigment, iris, frame finish (-1 for none), age
 0:[13,2,-1,.16],1:[0,3,-1,.26],2:[16,6,-1,.62],3:[7,0,2,.42],
 4:[0,8,-1,.16],5:[6,4,-1,.48],6:[1,5,5,.31],7:[3,4,-1,.13],
 10:[13,3,-1,.4],11:[10,6,0,.29],14:[11,2,-1,.47],17:[12,4,-1,.22],
 18:[8,7,0,.52],20:[11,3,-1,.23],21:[2,4,-1,.17],24:[15,7,3,.83],
 25:[7,3,-1,.46],26:[1,4,-1,.18],27:[17,6,1,.68],29:[1,6,2,.18],
 30:[6,7,-1,.36],31:[5,0,4,.12],32:[0,7,-1,.38],34:[15,3,-1,.92],
 37:[3,6,-1,.45],40:[13,5,-1,.66],41:[2,4,-1,.36],42:[10,0,0,.44],
 46:[11,5,-1,.63],48:[16,2,1,.78],49:[7,3,-1,.16],52:[11,4,-1,.17],
 54:[17,4,2,.65],55:[0,5,0,.27],56:[9,3,-1,.39],57:[4,4,1,.44],
 58:[5,0,3,.56],59:[6,2,-1,.27],60:[15,5,-1,.29],
 61:[11,8,-1,.11],62:[16,6,-1,.38],63:[4,1,-1,.42],64:[12,0,0,.38],
 65:[9,3,-1,.33],72:[10,6,5,.24],73:[0,1,-1,.36],74:[1,7,-1,.15],
 75:[6,2,-1,.28],76:[7,6,-1,.23],77:[4,0,2,.53]
};
const styles=[0,1,3,6,4,7,2,5,
 4,5,2,7,6,1,4,3,7,0,5,2,1,6,1,2,
 3,4,3,0,5,2,1,4,7,6,1,0,3,6,1,5,2,
 2,1,0,3,4,7,6,5,2,3,7,0,4,6,3,
 5,0,1,2,6,0,7,4,3,6,6,3,1,2,4,7,4,3,6,7,2,5];
// Separate the hair draw list from the faces. Fit within the same head
// envelope, including the ears, over all the gesture blend shapes.
export function haircut(id,base){
 const h=named.get(id)?.[1]??styles[id]??((base+2*(1+id%3))%8);
 return h%2===base%2?h:base;
}
const columnCount=6;
export function identity(i){
 const person=named.get(i);
 if(person)i=person[0];
 let seed=4096^(i*31337+713);
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const signed=()=>2*rand()-1;
 const [h,iris,frame,age]=person?.[2]??specific[i]??[Math.floor(rand()*16),Math.floor(rand()*9),rand()<.24?Math.floor(rand()*7):-1,.17+.52*rand()];
 const pigment=new T.Color(hair[h]).toArray(),eyes=new T.Color(eye[iris]).toArray();
 const frameColor=new T.Color(frames[Math.max(0,frame)]).toArray();
 const round=frame<0?0:i%3===0?1:i%3===1?.71:.27;
 return [
  ...pigment,i===61?.36:h===15?.92:.72+.21*rand(),...eyes,.71+.23*rand(),
  signed()*.135,6*signed(),4.6*signed(),signed()*.078,
  signed()*.145,age,rand()<.29?.15+rand()*.45:0,signed()*2.12,
  ...frameColor,round,
  .27+.67*rand(),signed()*2.34,rand(),signed()*1.52
 ];
}
export function identities(){
 const rows=portraitRows,a=new Float32Array(columnCount*4*rows);
 for(let i=0;i<rows;i++)a.set(identity(i),columnCount*4*i);
 const map=new T.DataTexture(a,columnCount,rows,T.RGBAFormat,T.FloatType);
 map.magFilter=map.minFilter=T.NearestFilter;
 map.needsUpdate=true;
 return map;
}

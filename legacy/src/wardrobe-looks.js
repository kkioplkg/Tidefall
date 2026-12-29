// A resident's cut and fabric are independent of their portrait. The values
// are small integers stored in the two unused alpha channels of the dye row.
// The same flags drive all three detail levels and the reflected pass.
export const RECORDER=32768,TEACUP=65536;
export const BAG=1,SCARF=2,MANTLE=4,VEST=8,SLEEVE=16,POUCH=32,APRON=64,STAGE=128,
  REVERSE=256,DUO=512,SHORT=1024,WIDE=2048,MONO=4096,NO_INK=8192,FASTEN=16384;
const b=BAG,s=SCARF,m=MANTLE,v=VEST,h=SLEEVE,p=POUCH,d=DUO,r=REVERSE,
  t=SHORT,w=WIDE,f=MONO,n=NO_INK,c=FASTEN;
const dark=0x202438,ink=0x242130,denim=0x303b55,pale=0xeee0cb,ice=0xb5d3df,sea=0x1e4954;
const custom=[
 [0xcaa560,dark,denim,0x86432e,0xf5d194], // honey / indigo
 [0x3d526a,pale,0x483e45,0x1b3445,0xea7553], // stone blue
 [0x765052,pale,ink,0x4b3647,0xe99874], // smoked rose
 [0xcead8f,0x4e3348,0x675565,0x9d705b,0x81c5bc], // parchment
 [0x563b75,ice,0x374260,0x322246,0xe78cba], // violet
 [0x284850,0xe6ad7b,dark,0x5b807c,0xe4c294], // oxidised brass
 [0x984834,0xfbe0ae,0x27394a,0x602c2c,0xd9b966], // terracotta
 [0x2d2c3c,0xb5646e,0x272736,0x151925,0xefa66f], // graphite
 [0x70866f,0xefdcc7,denim,0x334744,0xb3e1be], // laurel
 [0x2d6481,0xf9ddba,0x343857,0xb1d5d6,0x78e0c6], // surf
 [0xddd4c0,sea,0x736d5e,0x82665a,0xb36f43], // linen
 [0x572b40,0xf0bd94,0x382337,0x864758,0xf39d62], // blackberry
 [0x422e4e,0x30203b,0x241c35,0xa04677,0xf1a2d3], // stage
 [0x9e6143,0xf0dfbe,denim,0x195354,0xf0b35e], // Nacre
 [0x6e3c5e,0xf4dbbe,dark,0x343650,0xff9773], // Paper Moon
 [0x303342,0xf4dabb,ink,0x462137,0xef976a], // Moth
 [0x573936,0xeadfc8,0x424253,0x365567,0xd38e68], // brownstone
 [0xc37367,0x2c3552,0x465976,0xe9b490,0xa9efe0], // sunrise
 [0xd0a975,0x35273a,0x263143,0x6b3926,0x6ad6d6], // Tess, sand and oxidised brass
 [0x294251,0xf1c499,0x252237,0x1b2639,0xeda163], // Rook, South Loop
 [0x6e304a,0xffcb92,0x292540,0xf1dfc7,0xe6946a], // Orrin, side B
 [0xc4843e,0xefecc8,0x303f3d,0x174249,0xc6ed83] // June, shadehouse
];
// Within each body cut the rows list [resident, dye set, components,
// textile pattern]. A negative dye index selects the original colourways.
const cast=[
 [[0,-1,b,0],[12,-2,m|h,1],[19,9,b|r|d,2],[31,7,s|w,4],[37,10,p|h|d|c,0],[45,11,b|r|f|c,3],[52,2,v|w,2],[61,12,STAGE|n,5]],
 [[1,-1,b,0],[11,-2,h|p|d,1],[18,1,v|w,0],[26,8,s|f|n,3],[32,7,b|d,4],[38,9,p|n,0],[42,3,s|b|h,2],[55,11,v|h|f,1]],
 [[6,18,STAGE,0],[8,-2,h|p|t|c,1],[21,-3,m,3],[27,4,s|t,2],[35,11,b|r|w|c,4],[41,8,m|t|d,0],[59,1,s|f,1]],
 [[2,19,STAGE|c,0],[13,-2,h|f|c,1],[16,5,s,3],[24,2,v|w,0],[34,1,s|f|w,4],[64,7,h|d|c,2]],
 [[4,-1,b,0],[10,21,STAGE|w,1],[17,-2,h|d,2],[25,11,s|w|n,0],[29,4,m|n,5],[47,10,p|d,3],
   [49,6,b|r|h,4],[53,1,h|p|n,0],[60,-3,v|d,2],[63,17,s|n,5]],
 [[7,-1,b,0],[15,-2,p|h|d,1],[22,-3,v,0],[28,16,s|w,3],[30,7,h|f|n|c,4],[44,9,v|h,2],[46,8,h|w|c,1],[50,6,p|d,5],[56,13,APRON|n,0]],
 [[3,-1,b,0],[14,-2,h|t|p|c,2],[23,-3,s|w,1],[33,10,m|t,3],[40,9,b|r|t|h|c,0],[43,0,s|f,4],[54,1,m|w,0],[57,14,APRON|n,1],[65,11,h|d|t,5]],
 [[5,20,STAGE,0],[9,-2,h|p|n,3],[20,-3,v|w,0],[36,4,s|d|n,4],[39,6,b|h,1],[48,5,s|f,2],[51,8,v|h|n,1],[58,1,p|d,0],[62,15,APRON|f|n,0]]
];
const catalogue=cast.map(rows=>new Map(rows.map(([id,key,cut,print])=>[id,{key,cut,print}])));

export function residentLook(style,id,base,wearer=''){
 if(wearer==='Apricot')return {cut:TEACUP|SHORT|NO_INK,print:3,colors:[0x9e3f50,0x532f43,0x473c42,0x6f3445,0xedb875]};
 if(wearer==='Cassis')return {cut:TEACUP|NO_INK,print:0,colors:[0x285e57,0xe2ae93,0x303749,0x906055,0xcee5c2]};
 if(wearer==='Verbena')return {cut:TEACUP|NO_INK,print:1,colors:[0x425d62,0xf3daaf,0x564b39,0x284044,0xdaad75]};
 if(wearer==='Ceylon')return {cut:TEACUP|NO_INK,print:0,colors:[0x86465c,0xe2d2a2,0x4e3444,0xe2b093,0xe6dfd7]};
 if(wearer==='Terrace west')return {cut:NO_INK,print:3,colors:[0x8a3d36,0xffefd5,0x413440,0x673333,0xd8a36d]};
 if(wearer==='Terrace east')return {cut:NO_INK,print:1,colors:[0x3b6760,0xeee5d6,0x334056,0x3c544c,0xe1b264]};
 if(wearer==='By the pool')return {cut:SCARF|NO_INK,print:0,colors:[0x394458,0xf1e6ca,0x493936,0xae6139,0xe4b26d]};
 if(wearer==='Morning loaf')return {cut:NO_INK,print:0,colors:[0xc48e54,0xf1e6d7,0x34364f,0x996236,0xdc9758]};
 if(style===6&&wearer==='Leda')return {cut:VEST|NO_INK,print:0,colors:[0x244957,0xeadec6,0x20314b,0x9fc5c7,0x447c7b]};
 if(id===255)return {cut:RECORDER|NO_INK,print:0,colors:[0x326c6d,0xf4e6cd,0x334561,0x245052,0xc5a272]};
 if(id===123)return {cut:SCARF|SLEEVE|NO_INK,print:0,colors:[0xc27646,0xf9d799,0x2b3549,0x95382e,0xffb462]};
 if(id===124)return {cut:VEST|SLEEVE|NO_INK,print:1,colors:[0x216f71,0xe0bc93,0x232c42,0x782f38,0xffbb62]};
 if(id===125)return {cut:BAG|SLEEVE|NO_INK,print:2,colors:[0xa63537,0xede5cb,0x343e50,0x8d512c,0x7bd4dd]};
 if(style===4&&id===185)return {cut:APRON|SLEEVE|NO_INK,print:0,colors:[0x276e78,0xffcf92,0x253453,0x933634,0xf6ae51]};
 if(style===6&&id===108)return {cut:APRON|STAGE|NO_INK|SLEEVE,print:0,colors:[0xf2d9ac,0xa93f41,0x323448,0x246561,0xffb654]};
 const match=catalogue[style].get(id);
 if(match){
   const {key,cut,print}=match;
   return {cut,print,colors:key<0?base[-key-1]:custom[key]};
 }
 const variant=(id*13+Math.floor(id/8)*3+style*5)%8;
 const opts=[b,s,h|p|d,0,s|w,p|d|n,style===2||style===6?m:v,f|h];
 const cut=style===3?(opts[variant]&~(b|p))|h:opts[variant];
 return {cut,print:(id+style*5)%6,colors:custom[(id*7+style*3)%12]};
}

// The welt retains the original colour. Leather and canvas uppers get a
// separate tint, including dress codes at the three counters and on stage.
const leathers=[0x282732,0x784039,0x302336,0x865637,0x37313c,0x23222a,0x33344b,0x65464d];
const sneakers=[0x192436,0xf9e8ce,0x784f55,0x315968,0xe1ceb9,0x4f3a56,0xc3d4de,0x9a5736];
export function shoeTint(style,id){
 if(id===255)return 0xede1c6;
 if(id===61)return 0x39213d;
 if(id===56)return 0x8f5734;
 if(id===57||id===62)return 0x292031;
 if(id===4)return 0xebdece;
 const set=style===2||style===3?leathers:sneakers;
 return set[(id*5+style*3+Math.floor(id/8)*3)%8];
}

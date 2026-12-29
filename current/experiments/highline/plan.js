// Coordinates are Tidefall metres, Y up, -Z north. The same profiles are
// consumed by the game, flight survey, shop drawings and DCC export.
export const x0=-216.5,z0=-562.8;
export const rise=3.91,datum=4.6,crown=80*rise,mist=128*rise,roof=200*rise,tip=800;
export const sea={bottom:412,top:521,base:[x0,z0]};
export const climbLimit=948;
export const lift={x:-190.92,z:-552.28,w:4.36,d:4.74,door:-188.74,apron:-186.25,
 levels:[{id:'crown',floor:80,y:crown,name:'星仪台'},{id:'drift',floor:128,y:mist,name:'云中庭'},{id:'solarium',floor:200,y:roof,name:'望天台'}]};
export function bevel(x,z,w,d,r=3,skew=1){
 const a=x-w*.5,b=x+w*.5,l=z-d*.5,h=z+d*.5;
 return [[a+r*skew,l],[b-r,l],[b,l+r],[b,h-r*skew],[b-r*skew,h],[a+r,h],[a,h-r],[a,l+r*skew]]
}
export const inset=(loop,k)=>{const [x,z]=mean(loop);return loop.map(([u,v])=>[x+(u-x)*k,z+(v-z)*k])};
export function mean(points){const [x,z]=points.reduce(([x,z],[a,b])=>[x+a,z+b],[0,0]);return [x/points.length,z/points.length]}
export function cuts(loop,l,r){return loop.map(([x,z],i)=>{const [u,v]=loop[(i+1)%loop.length];return [[x,z],[u,v],i]})}
export function winding(x,z,loop,pad=0){
 let flag=false;
 for(const [[u,v],[X,Z]] of cuts(loop)){
  if((v>z)!==(Z>z)&&x<(X-u)*(z-v)/(Z-v)+u)flag=!flag;
  if(pad){const dx=X-u,dz=Z-v,t=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)));
    if((x-u-dx*t)**2+(z-v-dz*t)**2<pad*pad)return pad<0}
 }
 return flag
}
// A vertical pier at a given plan coordinate never wanders with height.
// Only the last roof cut is oblique. Major loads pick up the three existing
// footprints of Meridian, Exchange and Atrium, with an enlarged west core.
export const mass=[];
function wing(name,loop,min,max,traits={}){
 mass.push({name,loop,min,max:typeof max==='number'?loop.map(()=>max):max,...traits});
}
// Rain Court's path curves through the base of this wing. The inhabited
// floors step out over the narrower foundations at the fourth level.
wing('Foot',bevel(-219.5,-561.9,29.6,27.8,4.1,1.54),14.31,337.64,{style:1});
wing('Portico',[[-223.8,-553.5],[-206,-553.5],[-198.8,-546.5],[-198.8,-530.7],[-203.4,-526.82],[-220.1,-526.82],[-225.26,-533.73],[-225.26,-550.1]],-3.3,[335,349,358,358,352,337,334,335],{style:1,hero:[4,3]});
wing('Exchange',bevel(-250.52,-561.3,24.55,25.81,5.6,.625),172.44,[403,423,428,428,419,407,396,396],{style:2,hero:[3,4,6]});
wing('Suites',bevel(-249.74,-562.8,15.9,16.8,4.2,.67),400,[421,435,438,438,435,423,419,419],{style:1});
wing('Gallery',bevel(-228.69,-581.62,28.5,40.22,5.55,1.38),269.83,[503,538,545,546,543,516,498,498],{style:0,hero:[5,0]});
wing('North',bevel(-216.23,-588.65,28.81,24.72,4.5,1.6),281.65,[555,582,587,587,582,562,554,548],{style:2,hero:[0,3]});
wing('Quoin',bevel(-218.98,-565.85,39.32,51.65,6.65,1.4),281.07,374.59,{style:1,hero:[5,3],lobby:true});
wing('Balcony',bevel(-200.05,-582.3,46.67,26.97,4.55,1.18),351.23,472.36,{style:2,hero:[1,2]});
wing('Annex',bevel(-183.6,-583.4,24.9,20.48,4.18,.9),401.91,498.13,{style:1});
wing('Head',bevel(-218.39,-562.42,45.94,42.76,7.25,1.39),362.53,599.86,{style:0,lobby:true,hero:[3,4,5]});
wing('Sail',bevel(-247.5,-562.67,29.96,39.06,4.69,1.42),374.81,[577,601,624,624,610,574,564,569],{style:2,hero:[5,6]});
wing('Copper',bevel(-221.16,-560.46,39.54,36.22,7.33,.72),575.16,675.43,{style:1,hero:[3,4]});
wing('Morning',bevel(-203.87,-567.07,18.55,31.66,4.55,1.47),594.45,717.05,{style:2,hero:[2]});
wing('Windward',bevel(-231.28,-564.11,24.89,33.86,5.34,.87),645.52,753.65,{style:0,hero:[5,4,1]});
wing('Lantern',bevel(-211.31,-565.23,29.6,23.88,5.47,1.332),702.91,781.92,{style:0,hero:[2,3,4]});
wing('Crest',bevel(-230.78,-565.67,19.11,24.96,3.82,1.21),741.35,781.21,{style:2,hero:[6]});
// The low western root is wholly inside the old ring path. At 23F the
// main overhang starts above it, reaching out over the quay. The south
// end straddles an arcade, leaving the wet courtyard below it in daylight.
wing('Abutment',[[-265.83,-577.34],[-255.64,-577.34],[-251.98,-571.74],[-251.98,-560.18],[-256.61,-553.44],[-265.39,-553.44],[-269.01,-558.15],[-269.01,-572.81]],16.14,152.03,{style:1,hero:[4,6]});
wing('Colonnade',bevel(-263.09,-562.37,39.08,40.8,8.2,1.31),98.71,[298,339,342,342,331,308,286,286],{style:1,hero:[4,5,6],lobby:true});
wing('Belfry',bevel(-255.45,-561.09,32.1,31.25,5.58,1.27),299.13,[449,478,491,491,480,453,438,438],{style:2,hero:[4,6]});
wing('Dock',bevel(-266.48,-582.39,26.44,33.88,5.96,.66),125.44,[368,387,396,396,389,373,366,366],{style:0,hero:[0,5,6]});
wing('Quayside',bevel(-247.65,-580.48,38.87,36.95,8.02,1.25),361.45,[499,562,579,579,567,521,488,488],{style:1,hero:[7,0,6]});
wing('Sunroom',bevel(-229.87,-541.33,37.11,25.42,7.25,.7),134.19,[457,527,532,529,523,483,461,456],{style:0,hero:[3,4,5]});
wing('South',bevel(-225.36,-544.94,31.68,19.21,4.43,.86),453.36,[604,633,646,645,638,617,611,604],{style:1,hero:[5,4,3]});
wing('Ridge',bevel(-232.82,-574.84,27.74,32.52,6.96,.88),546.46,[684,723,740,740,738,696,677,677],{style:2,hero:[0,1,6]});
wing('EastRidge',bevel(-208.86,-581.57,26.01,31.28,6.114,1.09),537.49,[675,635,639,648,675,683,681,679],{style:1,hero:[1,2]});
wing('Rain foundation',bevel(-217.26,-564.391,23.794,22.383,3.328,1.221),-3.2,15.11,{style:1});
wing('Western foundation',[[-264.75,-577.19],[-255.66,-577.19],[-251.98,-571.82],[-251.98,-562.38],[-256.44,-557.65],[-264.93,-557.65],[-268.41,-561.89],[-268.41,-573.21]],-3.6,17.34,{style:1});
// A smaller counterweight on the leeward side anchors the tower in the
// old flower market. The east end leaves the quay bridge and 62F arc clear.
wing('Market footing',bevel(-306.14,-543.91,33.72,15.96,3.252,1.456),-4.1,29.211,{style:1,hero:[1,3,4,6],lobby:true});
wing('Market house',bevel(-306.611,-544.911,38.422,22.611,4.438,1.118),26.84,[172,198,207,211,200,178,167,161],{style:0,hero:[1,2,4,5,7]});
wing('Loom',bevel(-290.81,-548.212,24.82,24.43,5.115,1.313),71.45,[367,406,407,403,398,378,366,361],{style:2,hero:[2,3,4,5,6]});
wing('Loom stair',bevel(-282.17,-563.047,17.46,22.338,2.51,.659),182.099,[393,428,434,436,431,417,401,385],{style:1,hero:[0,5,6]});
wing('South pier',bevel(-307.08,-547.122,17.18,19.06,3.162,.756),139.11,[241,256,263,269,257,256,239,238],{style:1,hero:[2,4,5,6]});
wing('Sleeve',bevel(-258.677,-546.425,22.68,27.681,4.09,1.417),282.22,[475,498,498,489,486,468,461,462],{style:0,hero:[2,3,4,5]});
wing('Harbour front',bevel(-231.52,-539.422,26.274,25.42,4.7,1.339),171.377,[471,503,506,498,489,480,452,461],{style:1,hero:[4,5]});
wing('Meridian south',bevel(-210.435,-540.308,22.17,19.26,3.336,.797),315.55,[523,566,561,567,564,542,512,511],{style:0,hero:[2,3,4]});
wing('Sunshower',bevel(-217.323,-539.513,23.36,23.215,4.711,1.285),512.554,[656,689,696,699,692,649,631,649],{style:1,hero:[3,4,5,6]});
wing('Catena',bevel(-257.172,-563.655,23.34,26.75,5.253,.786),449.69,[583,621,627,636,629,597,579,559],{style:0,hero:[5,6,7]});
wing('Gnomon',bevel(-248.99,-559.213,17.552,22.299,4.272,1.231),544.188,[670,714,718,717,709,692,681,667],{style:2,hero:[5,6,7]});
wing('Aurora',bevel(-207.67,-585.946,24.52,19.679,4.328,1.46),549.728,[668,628,611,639,647,676,681,671],{style:0,hero:[0,1,2]});
wing('Instrument',bevel(-204.558,-566.011,16.112,27.163,3.739,.871),662.581,[725,711,705,732,749,762,766,750],{style:1,hero:[1,2,3]});
wing('Sundial',bevel(-220.27,-552.161,32.912,19.336,4.256,1.247),611.554,[749,777,778,778,771,735,730,734],{style:0,hero:[3,4,5]});
wing('Apex stair',bevel(-235.497,-565.512,18.771,31.668,3.784,1.269),703.914,[757,771,777,777,767,750,751,742],{style:1,hero:[5,6,7]});
// The new flat roof does not replace the ring gallery, instrument or pier.
export const highPlate=bevel(-212.75,-563.785,68.77,54.31,11.88,.71);
export const deckPlate=bevel(-181.76,-575.21,47.98,63.06,8.2,.69);
export const eastPier={x:Math.max(...highPlate.map(v=>v[0])),z:-570.688,y:roof+.033};
export const centerBox=[x0-8.4,x0+7.27,z0-6.13,z0+5.515];
export const targets=[
 ['eagle','金塔全景','FROM THE QUAY',-.72,3.27,.043,.511,78,'ground'],
 ['blooms','花汀街','FLORET  /  QUAY',-275.808,-560.156,1.604,.083,69,'ground'],
 ['mill','花汀东桥','MILL BRIDGE',-296.132,-572.487,-2.922,.143,67,'ground'],
 ['chime','铜花广场','CLOCK SQUARE',-342.316,-561.994,-3.041,.282,62,'ground'],
 ['orangery','河畔橘园','ORANGERIE',-359.318,-548.365,1.618,.156,68,'ground'],
 ['arc62','月相廊','LUNAR ARCADE  /  62',-190.41+79.197*Math.sin(4.44),-564.54-63.756*Math.cos(4.44),.151,.135,73,'deck'],
 ['higher','星仪台换乘','SKY LIFT  /  80',-184.3,lift.z,Math.PI/2,.039,64,'crown'],
 ['weather','云中庭','CLOUD COURT  /  128',-180.165,-547.99,-.286,.018,72,'drift'],
 ['summit','望天台','SUN TERRACE  /  200',-186.62,-580.142,2.208,.036,71,'solarium'],
 ['skylark','云雀号环航','SKYLARK  07  /  200',eastPier.x-2.711,eastPier.z,-Math.PI*.5,.209,72,'solarium'],
 ['windowseat','云上的咖啡馆','SOL  /  200',-213.2,-558.8,.215,-.261,61,'solarium'],
 ['rainwheel','花汀铜阀','THE VALVE  /  128',-191.452,-568.96,Math.PI/2,.008,77,'drift'],
 ['limb200','上缘星盘','OROS  /  200',-197.36,-552.28,-Math.PI/2,.033,63,'solarium'],
 ['sundown','云上海湾','OLD HARBOUR  /  200',-208,-537.51,3.53,-.443,68,'solarium']
].map(([id,title,label,x,z,a,b,fov,level])=>({id,title,label,x,z,a,b,fov,level}));

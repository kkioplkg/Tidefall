import {parcels,weighMarks} from './weigh-letter.js';
import {platformLetter} from './line-letter.js';
import {switchLetter} from './switch-letter.js';
import {waterLetter} from './lake-letters.js';
import {houseLetters} from './house-letters.js';
import * as T from 'three';
import {metal,print,grate,ink,iron,slate,brass,ivory,pearl,light,lit} from './north-engine.js';
// Paint only the enamel and lettering. Posts, clamps and illuminated rims
// are separate solids so the signs have a readable edge from a cross street.
const warm='#ffca81',cold='#98e5ff',rust='#ff8250',fern='#89ffc4',north='#b7baff',milk='#ffefcd';
const inventory=[
 ['foldroof','FOLD   42','S T A I R S     /    D R Y I N G   D E C K',cold,3],
 ['herbroof','GRAFT 46','S T A I R S     /    H E R B   B E D S',fern,2],
 ['alley42','FOLD','4 2    /    S T R E E T    E X I T',milk,3],
 ['alley46','GRAFT','4 6    /    S T R E E T    E X I T',milk,2],
 ['valve','RETURN','W A T E R    /    0 2',cold,1],
 ['wind','DRIFTWOOD','W I N D     H A R P     /     0 8',cold,2],
 ['stairsback','LIFT     62','E N T R Y    /    N O R T H   W I N D O W',milk,0],
 ['returnbook','Second Hand','B O O K    R E T U R N',warm,1],
 ['match','TURN 12','T A B L E   U N D E R    R A I L',north,3],
 ['umbrella','RAIN STOP','S H A R E D    U M B R E L L A S',cold,2],
 ['wash','COMMUNAL','L A U N D R Y    /    2 4  H',cold,3],
 ['homeb','AMBER COURT','B A N K    H O U S E S     /   B',milk,3],
 ['folds','First Floor','B O O K S    &    B R E A D',milk,0,'script'],
 ['beds','NIGHT GARDEN','S L E E P    /    A F T E R    S H I F T',fern,2],
 ['park','STARMERE','L A K E     /     N O R T H',fern,3],
 ['raincourt','Rain Court','P A S S A G E    /    W E S T   Q U A Y',fern,2,'script'],
 ['pumphead','After Rain','R E T U R N   P U M P    /    W E S T',milk,1,'script'],
 ['weightroom','WEIGH HOUSE','T O   L I N E   1 2    /    T U R N   R I G H T',warm,0],
 ['northisle','MERIDIAN','I S L A N D    /    N O R T H',warm,0],
 ['isle','MERIDIAN ISLE','O R B I T A L    /    6 2',warm,0],
 ['rim','SKYWALK','W   /   S   /   E   /   N',milk,0],
 ['cap','ZENITH','M E R I D I A N     /    8 0',warm,0],
 ['reed','Driftwood','N O R T H    L A K E',milk,2,'script'],
 ['home','BANK HOUSES','C R E S C E N T     /     04',warm,3],
 ['pass','NORTH ARCADE','M E R I D I A N    /    N O R T H',warm,0],
 ['window','NORTH WINDOW','6 2     /     S I G N A L   D E C K',milk,0],
 ['dock','RIVET','W E S T     /     L O C K   01',rust,1],
 ['evidence','TIME PUNCH','E X I T    /    N I G H T    S H I F T',milk,1],
 ['dry','Drydock','B A S I N    L I F T     ·     W  7',rust,1,'script'],
 ['pressure','TIDE WORKS','B A L L A S T    /    T H R E E',rust,1],
 ['pump','INTAKE','P U M P    H A L L    0 4',cold,1],
 ['produce','Sunfold','F I R S T   C R O P    /    E A S T',fern,2,'script'],
 ['garden','NURSERY','C L I M A T E    H A L L     03',fern,2],
 ['receipt','WEIGH IN','D I S P A T C H    /    S L I P S',milk,2],
 ['canal','SEED CANAL','G L A S S    /    D R I F T',fern,2],
 ['terminal','NORTH SEAM','N    /    L I N E    1 2',north,3],
 ['south','MERIDIAN','S    /    L I N E    1 2',warm,0],
 ['switch','NEXT LOAD','S E A T S    /    C R A T E S',cold,3],
 ['vacant','EMPTY RUN','0 0     ·     0 0    /    4 7',north,3],
 ['full','NORTH SEAM','1 2     /     L A S T  S H I F T',milk,3],
 ['seats','06   SEATS','L O C K   C R E W    /    1 2',warm,3],
 ['crates','06   CRATES','S U N F O L D    /    1 2',fern,2],
 ['quay','RECEIVING','N I G H T   M A R K E T    /    S',cold,0],
 ['folk','Last Bowl','B R O T H   &   B R E A D',warm,0,'script'],
 ['flight','AIR TAXI','W A T E R F R O N T     /     6  7  8',cold,3],
 ['laneW','WEST    /    06','R I V E T    B A S I N',rust,1],
 ['laneE','EAST    /    07','S U N F O L D',fern,2],
 ['laneN','NORTH    /    08','S E A M    T E R M I N A L',north,3],
 ['laneM','SOUTH    /    01','G O L D    T O W E R',warm,0],
 ['tram','M    12    N','L I N E    T W E L V E',north,3],
 ['slip','NO. 47','F I E L D   /   A U D I O',cold,0],
 ['exit','SAPPHIRE','L I N E  1 1    /    O L D   Q U A Y',cold,0],
 ['gear','Offcut','O I L S    &    P A R T S',rust,1,'script'],
 ['coil','INDUCTION','S T O V E   R E P A I R',cold,1],
 ['drip','Leeward','S A L T    T E A    /    2 4 H',fern,2,'script'],
 ['sown','Canopy','S E E D    L I B R A R Y',milk,2,'script'],
 ['glove','RELAY','F A S T   P A R C E L S',cold,3],
 ['sleep','Half Light','C A B I N S   /   S H O W E R S',north,3,'script'],
 ['dawn','DAWN','N I G H T    E D I T I O N',milk,0],
 ['echo','Echo','S O U N D    /    T A P E',warm,0,'script'],
 ['roost','ROOST','C R E W    K I T C H E N',rust,1],
 ['skylight','GRAFT','C U T T I N G S    /    G I F T S',fern,2],
 ['drift','Drift','T H E    L A S T    C O F F E E',milk,3,'script'],
 ['fold','FOLD','L A U N D R Y   /   0 2',north,3],
 ['turn','TURNBACK','0 1     /     R A I L   S H E D',north,3],
 ['mid','ECLIPSE','A R C A D E    /    M E R I D I A N',warm,0],
 ['parts','RECAST','L O C K   /    F O U N D R Y',rust,1],
 ['kitchen','DAYBREAK','P U B L I C   K I T C H E N',fern,2],
 ['herb','Salt Leaf','B R E A D    /    C R O P',milk,2,'script'],
 ['night','M A R E A','T I D A L     S U R V E Y',cold,0],
 ['line12','NORTH WINDOW','T H E    T W E L F T H    L I N E',milk,3],
 ['updeck','80   ZENITH','U P   /   O B S E R V A T O R Y',warm,0],
 ['downdeck','01   ISLAND','D O W N    /    M E R I D I A N',cold,0],
 ['backdeck','62   SKYWALK','D O W N    /    N O R T H    L I F T',milk,0],
 ['starmere','STARMERE','N O R T H     /    L A K E V I E W',north,3],
 ['bridgeW','DOCK BRIDGE','W A L K    /    W E S T    Q U A Y',milk,1],
 ['walkE','SEED CANAL','W A L K    /    E A S T    B A N K',fern,2],
 ['stairsN','LINE    12','W A L K    /    N O R T H    R A M P',north,3],
 ['pier','LAKE SPUR','M E R I D I A N    /    8 0',milk,0],
 ['lockhouse','LOCK LIGHTS','W A T E R    /    L E V E L    R O O M',rust,1],
 ['bench','SIDE   A','P U B L I C    /    L I S T E N I N G',north,3],
 ['house','House Keys','R O O M S    /    A F T E R   H O U R S',milk,0,'script'],
 ['untie','Eddy','S A I L    /    M A K E R S',cold,3,'script'],
 ['atlas','ATLAS','D O M E    /    R E A D I N G',cold,0],
 ['flick','Flick','F I L M    /    P R O J E C T I O N',rust,1,'script'],
 ['knit','Spindle','W O O L    /    A N D    C O T T O N',fern,2,'script'],
 ['late','Midnight','B O W L S    /    E A S T    0 3',warm,0,'script'],
 ['tidemark','TIDE   GAUGE','M E R I D I A N    /    P U B L I C',cold,0],
 ['brass','Ever Brass','M E R I D I A N    /    N O .  4',warm,0,'script'],
 ['braid','BRAID','C A B L E   /   F E R R Y',north,3],
 ['care','Moss','P L A N T S   /   C U T T I N G S',fern,2,'script'],
 ['rain','RAINFALL','C A T C H M E N T   /   0 3',fern,2],
 ['book','LEDGER','D I S P A T C H    /    4 7',north,3],
 ['stern','TERN  03','S O U T H    /    S T A R M E R E',fern,2],
 ['ntern','TERN  03','N O R T H    /    S T A R M E R E',fern,2],
 ['nightseal','LOCAL 7B','W O R K   L O G',milk,0],
 ['intake','INTAKE','S T A R M E R E   /   0 3',fern,2],
 ['spares','RESERVE','A U R I C   /   7 B',warm,1],
 ['highlift','CROWN  80','D E S C E N T    /    G A L L E R Y    6 2',warm,0],
 ['newsday','Late edition','T H E   I S L A N D   P R E S S    /    0 4 . 5 3',milk,1,'script'],
 ['newstype','TYPE CASE','C O P Y    /    P L A T E    /    I N K',fern,2],
 ['noctua','NOCTUA','0 4    /    I N S P E C T I O N',milk,0],
 ['third','Third Kettle','L A M P F L O W E R    /    T E A',fern,2,'script'],
 ['divider','No. 47','D I V I D I N G    H E A D',warm,2],
 ['arcworks','ARC WORKS','0 4    /    M E R I D I A N',warm,0],
 ['camshaft','CROWN DRIVE','R I S E    /    S E T',milk,0],
 ['recoil','TAKE-UP','N O R T H    /    N o .  0 2',cold,1],
 ['worklamp','Night Glass','L A M P S    /    H A N D    B L O W N',warm,1,'script'],
 ['arcstop','04   ARC WORKS','0 1    I S L A N D      /      6 2    S K Y W A L K',milk,0],
 ...parcels,
 ['fanS','SOUTH PIER','',warm,0],
 ['fanN','NORTH PIER','',cold,1],
 ['fanE','TURN   12','',north,3],
 ['loft32','RIB & LINE','LOFT  32   /   G U L L',warm,0],
 ['gauge09','PARALLAX','0 9    /    E A S T    D A T U M',warm,0],
 ['lowMark','STILL 09','S E T T L I N G    B E D S',warm,0],
 ['toSeam','NORTH SEAM','P L A T F O R M',north,3],
 ['toLake','STARMERE','L A K E   /   P I E R',fern,2],
 ['wheelStamp','RAIN WHEEL','M I S T   G A R D E N S',cold,3],
 ['lakeBloom','MOONVINE','E A S T    G A R D E N S',north,1],
 ['meridianEnd','MERIDIAN','S O U T H    /    L I N E    1 2',warm,3],
 ['weave'],['paper'],['silverfilm'],['yardKey'],
 ['crocus','CROCUS','C U T   F L O W E R S     /     7 9',milk,0],
 ['bellows','BELLOWS','A I R   B A N K    /    7 1',milk,0],
 ['graftRack','Sundrop','N I G H T   N U R S E R Y    /   5 7',milk,2,'script']
];
const rows=Math.ceil(inventory.length/8);
const lookup=new Map(inventory.map(([id],i)=>[id,i]));
function emblem(c,k){
 c.lineJoin='round';c.lineCap='round';
 const line=(...points)=>{
    c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);c.stroke()
 };
 const arc=(r,x=0,y=0,s=0,e=6.284)=>{c.beginPath();c.arc(x,y,r,s,e);c.stroke()};
 c.lineWidth=4;
 if(k===0){
   arc(38,0,0,2.36,7.07);line([-23,18],[-15,-16],[0,6],[15,-16],[23,18],[0,35],[-23,18]);arc(2.6,0,-24)
 }else if(k===1){
   for(let j=0;j<6;j++){c.rotate(1.04719755);line([-10,-32],[0,-39],[10,-32],[10,-22])}
   arc(19);line([-12,3],[-4,-7],[6,7],[12,-3])
 }else if(k===2){
   line([-32,21],[0,39],[32,21]);line([-24,10],[0,24],[24,10]);line([0,23],[0,-18]);
   c.beginPath();c.moveTo(0,8);c.bezierCurveTo(-31,-1,-28,-19,-23,-33);c.bezierCurveTo(-12,-31,8,-22,0,8);c.stroke();
   c.beginPath();c.moveTo(3,12);c.bezierCurveTo(1,-12,15,-22,31,-22);c.bezierCurveTo(28,-4,20,12,3,12);c.stroke()
 }else{
   for(let j=0;j<3;j++){const s=12+j*11;line([-s,-20],[0,s-15],[s,-20]);line([-s,7],[0,12+s*.82],[s,7])}
   arc(3,0,-30)
 }
}
function airTile(c){
 c.fillStyle='#251e29';c.fillRect(0,0,512,128);
 c.fillStyle='#ffb86c';c.strokeStyle='#ffca88';c.lineWidth=3;
 c.fillRect(12,13,98,102);c.fillStyle='#371f25';
 c.textBaseline='middle';c.textAlign='center';
 c.font='900 61px "Bahnschrift","Arial Black",sans-serif';c.fillText('71',60,69,91);
 c.fillStyle='#ffe9ba';c.font='850 66px "Bahnschrift","Arial Black",sans-serif';
 c.fillText('BELLOWS',312,54,345);
 c.fillStyle='#ffbf7e';c.font='bold 19px Consolas,monospace';
 c.fillText('R I V E T    /    A I R    B A N K',310,99,329);
 c.lineWidth=2;c.beginPath();c.moveTo(128,13);c.lineTo(498,13);c.moveTo(128,114);c.lineTo(498,114);c.stroke()
}
function saffronTile(c){
 const gold='#ffc77a',silk='#ffe8b2';
 c.fillStyle='#132534';c.fillRect(0,0,512,128);
 c.lineWidth=3;c.strokeStyle=gold;
 for(const s of [-1,1]){
    c.beginPath();c.moveTo(65,99);c.bezierCurveTo(66+s*31,87,69+s*34,73,65+s*39,39);
    c.bezierCurveTo(68+s*12,51,65+s*14,56,65,78);c.stroke()
 }
 c.beginPath();c.moveTo(65,83);c.bezierCurveTo(46,51,56,38,65,18);
 c.bezierCurveTo(75,36,84,54,65,83);c.fillStyle=silk;c.fill();
 c.fillStyle=gold;c.fillRect(63,88,4,23);c.fillRect(118,24,1,82);
 c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle=silk;
 c.font='500 68px Georgia,serif';c.fillText('C R O C U S',141,77,295);
 c.font='620 34px Georgia,serif';c.fillText('79',452,44,44);
 c.font='600 16px Consolas,monospace';c.fillStyle=gold;c.fillText('B U L B S     A N D     B L O O M S',145,107,328)
}
export function enamel(){
 const C=document.createElement('canvas');C.width=4096;C.height=rows*128;
 const c=C.getContext('2d');
 for(let i=0;i<inventory.length;i++){
   const [name,title,sub,col,family,style]=inventory[i];
   c.save();c.translate(i%8*512,(i>>3)*128);
   if(name==='bellows'){airTile(c);c.restore();continue}
   if(name==='crocus'){saffronTile(c);c.restore();continue}
   if(switchLetter(c,name)||waterLetter(c,name)||platformLetter(c,name)||weighMarks(c,name,title,sub)||houseLetters(c,name,title,sub)){c.restore();continue}
   const g=c.createLinearGradient(0,0,0,128);
   g.addColorStop(0,['#43333a','#552f33','#144644','#22254c'][family]);g.addColorStop(.92,'#081222');
   c.fillStyle=g;c.fillRect(0,0,512,128);
   c.strokeStyle=col;c.lineWidth=1.6;c.strokeRect(8,8,496,112);
   c.fillStyle=col;c.textBaseline='middle';
   c.save();c.translate(64,62);emblem(c,family);c.restore();
   c.textAlign='center';
   c.font=style?'italic 700 73px Georgia,serif':'850 61px "Arial Black","Segoe UI",sans-serif';
   c.shadowColor=col;c.shadowBlur=5;
   c.fillText(title,298,style?49:48,372);
   c.font='bold 17px Consolas,monospace';c.shadowBlur=0;c.fillStyle='#e6f4ff';c.fillText(sub,298,95,363);
   c.restore()
 }
 const tex=new T.CanvasTexture(C);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex
}
export function sign(h,id,x,y,z,w,angle=0,gain=1.94,caseCol=iron,trim=brass){
 const i=lookup.get(id);
 if(i===undefined)throw Error('Unprinted street plate '+id);
 const high=w*.25,b=.026+w*.013,l=.037+w*.017;
 h.place(x,y,z,angle,()=>{
   h.box(0,0,-l,w+.034,high+.034,2*l,caseCol,grate);
   for(const a of [-1,1]){
     h.box(0,a*(high+b)/2,-l,w+.037+b*2,b,2*l+.031,trim,metal);
     h.box(a*(w+b)/2,0,-l,b,high,2*l+.037,trim,metal)
   }
   const W=w*.5,H=high*.5;
   const uv=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[(i%8+(3+506*u)/512)/8,1-((i>>3)+(3+122*(1-v))/128)/rows]);
   h.plane([-W,-H,.017],[W,-H,.017],[W,H,.017],[-W,H,.017],[gain,gain,gain],print,uv)
 })
}

// A flush enamel tile, composed in the same atlas as the high street signs.
// 'to' is up the page. The letter baselines follow the path, not world X.
export function mosaic(h,id,top,from,to,w,depth,gain){
 const i=lookup.get(id),dx=to[0]-from[0],dz=to[1]-from[1],r=Math.hypot(dx,dz);
 if(i==null||r<.01)throw Error('Unprinted tile '+id);
 const p=(a,b)=>[from[0]+(b*dx-a*dz)/r,top,from[1]+(a*dx+b*dz)/r];
 const u=w*.5,v=depth*.5;
 const uv=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[(i%8+(3+506*u)/512)/8,1-((i>>3)+(3+122*(1-v))/128)/rows]);
 h.plane(p(-u,-v),p(u,-v),p(u,v),p(-u,v),[gain,gain,gain],({fanN:42,fanS:43,fanE:44})[id]||print,uv)
}

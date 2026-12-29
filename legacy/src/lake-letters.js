// Three park operators kept the same enamel frames. Each trade cuts
// its own copper die rather than sharing one botanical symbol.
const sea='#70ede1',ice='#a0e1ff',ivory='#fff0c4',punch='#ff8863',milk='#fffaf0',rose='#ec9b72',slate='#0b192c',iris='#c5caff';
export function waterLetter(c,id){
 if(!['ntern','stern','wind','rain','toSeam','toLake','meridianEnd','wheelStamp','lakeBloom'].includes(id))return false;
 const mark=(s,c0,w)=>{const p=new Path2D(s);if(w){c.strokeStyle=c0;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=c0;c.fill(p)}};
 const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 const field=(col,base)=>{
   const fill=c.createLinearGradient(42,0,368,128);fill.addColorStop(0,col);fill.addColorStop(1,base);
   rect(fill,0,0,512,128)
 };
 const type=(msg,font,x,y,w,col)=>{
   c.font=font;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(msg,x,y,w)
 };
 const heavy='900 73px "Arial Black","Segoe UI",sans-serif',small='700 22px Consolas,monospace';
 c.lineCap='round';c.lineJoin='round';
 if(id==='ntern'||id==='stern'){
    const north=id==='ntern',t=north?sea:ivory;
    field('#10374b','#0b182b');
    mark('M10 90 V12 H372 L386 22 H498 V112 H396 M13 110 H99','#448387',2.5);
    // The two old nursery leaves open like the wings of a tern. The
    // fork in the tail points at the same ridge as the bow below it.
    mark('M16 36 Q47 39 72 61 Q85 48 117 15 Q103 52 83 64 L103 65 L87 71 Q78 83 65 82 L45 92 L57 78 L34 81 L54 72 Q37 50 16 36Z',milk);
    mark('M14 39 Q46 57 57 72 L40 65 Z M76 67 Q95 56 111 31 Q107 53 88 67Z',t);
    mark('M97 64 L119 63 L98 70 Z',punch);
    dot(90,67,2.5,slate);
    mark('M29 96 Q47 87 64 94 T100 94 M50 104 Q63 101 74 104 T96 104',t,3.3);
    c.save();c.translate(240,51);c.transform(1,0,-.177,1,0,0);
    type('TERN',heavy,0,3,223,milk);c.restore();
    mark('M366 31 L346 85',punch,5);
    type('03','italic 900 76px Bahnschrift,Arial',421,57,111,t);
    type(north?'N O R T H    /    J E T T Y':'S O U T H    /    J E T T Y',small,244,101,257,t)
 }else if(id==='wind'){
    field('#381929','#22172a');
    mark('M46 10 H464 Q501 10 501 48 V107 M12 28 V88 Q12 117 46 117H471','#a7684c',3);
    mark('M22 39 Q27 16 46 23 Q72 41 108 20 Q90 88 49 98 Q37 95 36 70 Q31 41 22 39Z',ivory,4.8);
    for(let i=0;i<8;i++){
       const x=39.6+i*7.62;
       mark('M'+x+' '+(33+Math.sin(i*.522)*4)+' V'+(i<2?77+6*i:89-((i-1)**1.54)*2.67),rose,3.3)
    }
    mark('M36 103 Q56 116 86 95 M90 84 Q103 71 106 52',rose,3.5);
    type('Driftwood','italic bold 81px Georgia,serif',289,56,319,ivory);
    type('W I N D    H A R P',small,265,101,232,rose);
    type('08','700 25px Consolas',471,48,42,rose)
 }else if(id==='rain'||id==='wheelStamp'){
    field('#0e2847','#131834');
    mark('M11 61 H23 M32 113 H474 L501 87 M495 13 H38 L12 37','#619bb9',3);
    // The instrument is the hanging drop, separate from the two
    // open sails on the skyline. A halo carries the three tank colours.
    mark('M63 17 Q49 41 43 54 C23 86 53 105 73 98 Q100 89 88 58 Q78 41 63 17Z',ice,4.8);
    mark('M64 44 Q83 70 72 82 Q61 92 52 80 Q45 70 64 44Z',milk);
    mark('M27 53 C-4 75 117 92 111 62 Q110 56 101 53',sea,4);
    for(let j=0;j<3;j++)dot(147+j*140,104,3,[rose,sea,iris][j]);
    type(id==='rain'?'RAINFALL':'RAIN WHEEL','400 65px Bahnschrift,"Segoe UI",sans-serif',300,49,353,ice);
    type('M I S T    G A R D E N S',small,299,91,277,sea)
 }else if(id==='lakeBloom'){
    field('#25193c','#322054');
    mark('M20 92 Q66 71 94 20 Q105 96 30 98 M26 89 L80 61',iris,4);
    type('MOONVINE','700 58px Bahnschrift,sans-serif',296,52,355,milk);
    type('E A S T   /   G A R D E N S',small,293,100,293,iris)
 }else{
    const rail=id==='toSeam',tower=id==='meridianEnd',t=rail?iris:tower?ivory:sea;
    field(rail?'#29305b':tower?'#573527':'#123945','#101927');
    if(rail||tower){
       mark('M20 15 H103 L122 34 V109 H20Z',t);
       type('12','900 70px Bahnschrift,Arial',70,64,88,slate);
       for(const z of [43,83])rect(slate,z,96,17,5)
    }else{
       mark('M14 45 Q40 67 60 53 Q93 31 121 43 M21 66 Q53 84 71 72 T115 65 M31 88 Q65 102 98 85',t,6);
       dot(65,31,9,ivory)
    }
    type(rail?'NORTH SEAM':tower?'MERIDIAN':'STARMERE','800 51px Bahnschrift,"Segoe UI",sans-serif',307,48,342,milk);
    type(rail?'P L A T F O R M':tower?'S O U T H    S T O P':'L A K E    /    P I E R',small,307,93,238,t);
    rect(t,132,91,34,4);rect(t,448,91,34,4)
 }
 return true
}

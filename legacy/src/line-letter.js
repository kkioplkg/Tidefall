// Two small vitreous enamel signs. The signal cabin stencils its letters
// with two parallel rails. The market keeps its gold-leaf sign and two bells.
export function platformLetter(c,id){
 if(id!=='switch'&&id!=='quay')return false;
 const path=(d,ink,w=0)=>{
    const p=new Path2D(d);
    if(w){c.strokeStyle=ink;c.lineWidth=w;c.stroke(p)}
    else{c.fillStyle=ink;c.fill(p)}
 };
 const stroke=(d,v,w=2)=>path(d,v,w);
 const fill=(v,x,y,w,h)=>{c.fillStyle=v;c.fillRect(x,y,w,h)};
 const inside=(hue,haze)=>{
    const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,hue);g.addColorStop(1,haze);
    fill(g,0,0,512,128)
 };
 const text=(v,msg,font,x,y,w)=>{
    c.textAlign='center';c.fillStyle=v;c.font=font;c.fillText(msg,x,y,w)
 };
 c.lineJoin='round';c.lineCap='round';
 if(id==='switch'){
   inside('#1e4160','#071527');
   const cyan='#86eafa',cream='#e4faff',rust='#fc8357';
   stroke('M11 117V11H426L446 30H501V117Z','#668cbc',2);
   path('M418 6H506V30H447Z',cyan);
   for(let j=0;j<4;j++)path('M'+(448+13*j)+' 10h7l11 15h-7Z','#102140');
   // The two diagonals form the station monogram, repeated on its eaves.
   for(const y of [0,16,32]){
       c.save();c.translate(2,y);
       path('M21 48H44L68 28H93L58 58H21Z',y===16?cream:cyan);
       c.restore()
   }
   path('M55 99H91L99 92H63Z',rust);
   c.save();c.translate(111,33);c.transform(1,0,-.149,1,0,0);
   const marks={
    N:'M1 49V0H5L33 49H37V0',E:'M30 0H1V49H30M2 24H24',
    X:'M0 0L36 49M36 0L0 49',T:'M0 0H36M18 0V49',
    L:'M1 0V49H30',O:'M19 0C4 0 1 4 1 24S4 49 19 49 37 46 37 24 34 0 19 0Z',
    A:'M0 49L16 0H22L39 49M6 35H33',D:'M0 0H15Q36 0 36 20V29Q36 49 15 49H0Z'
   };
   for(const l of 'NEXT LOAD'){
      if(l===' '){c.translate(15,0);continue}
      stroke(marks[l],cream,9.3);
      stroke(marks[l],'#458aa7',1.62);c.translate(l==='E'||l==='L'?45:48,0);
   }
   c.restore();
   text('#afcde4','S E A T S    /    C R A T E S','bold 16px Consolas,monospace',277,109,274);
   for(let a of [108,407]){fill(cyan,a,100,50,2);fill(cyan,a+12,105,38,1)}
 }else{
   inside('#773429','#2e1724');
   const cream='#ffdd9c',ochre='#c6814c';
   stroke('M11 31Q32 29 32 11H480Q480 29 501 31V97Q480 99 480 117H32Q32 99 11 97Z',ochre,2.5);
   stroke('M16 33Q36 32 36 16H476Q476 32 496 33V95Q476 96 476 112H36Q36 96 16 95Z','#f7ab64',1);
   c.save();c.translate(77,64);
   for(const s of [-1,1]){
     c.save();c.scale(s,1);
     stroke('M3 -22Q22 -29 30 -2L40 11L6 21L12 4Q15 -6 3 -22',cream,3);
     stroke('M9 11L32 4M19 22Q28 31 30 19',cream,3);
     stroke('M31 -25L36 -32M38 -18L44 -22M42 -11L49 -12',ochre);
     c.restore()
   }
   stroke('M-5 -27C-16 -42 16 -42 5 -27',cream,3);
   c.restore();
   c.save();c.translate(6,-2);
   text('#2a161f','Arrivals','italic 700 87px Georgia,serif',296,88,328);
   c.translate(-3,-3);text(cream,'Arrivals','italic 700 87px Georgia,serif',296,88,328);
   c.restore();
   stroke('M122 97C149 85 191 94 227 94M408 94C442 94 457 88 476 62',ochre);
   text('#ffc595','R E C E I V I N G    •    1 2','bold 16px Georgia,serif',311,107,258);
 }
 return true
}

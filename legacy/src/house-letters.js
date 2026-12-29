// Lacquer, etched lettering, porcelain and ribbon tube. One canvas atlas,
// including the small sleeves on the projecting brass signs.
const tau=2*Math.PI;
const papaya='#ff9765',chai='#ffe0a5',frost='#f6fcff',mint='#9ff2c0',sapphire='#90deff',aqua='#94fff1',iris='#ceb4ff';
const ids=new Set(['herbroof','foldroof','loft32','gauge09','lowMark','echo','bench','fold','wash','gear','parts','folds','herb','sown','skylight','care','kitchen','roost','match','umbrella','returnbook','fanS','fanN','fanE']);
export function houseLetters(c,id,title,caption){
 if(!ids.has(id))return false;
 const line=(color,width,...pts)=>{
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();for(const [x,y]of pts)c.lineTo(x,y);c.stroke()
 };
 const arc=(x,y,r,color,w,a=0,b=tau)=>{
    c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 };
 const panel=(color)=>{c.fillStyle=color;c.fillRect(0,0,512,128)};
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const word=(word,col,x,y,font,w,outline=0)=>{
    c.font=font;c.fillStyle=c.strokeStyle=col;
    if(outline){c.lineWidth=outline;c.strokeText(word,x,y,w)}
    else c.fillText(word,x,y,w)
 };
 const small=(text,x=303,y=102,color=chai,n=373)=>word(text,color,x,y,'bold 18px Consolas,monospace',n);
 const med=(t,c,x,y,n)=>word(t,c,x,y,'900 68px "Arial Black",sans-serif',n);
 c.textAlign='center';c.textBaseline='middle';c.lineCap='round';c.lineJoin='round';
 if(id==='herbroof'||id==='foldroof'){
   const east=id==='herbroof',hot=east?mint:frost;
   panel(east?'#163331':'#283654');
   line(hot,8,[17,101],[42,101],[42,81],[65,81],[65,60],[87,60],[87,41],[112,41]);
   line(chai,6,[23,63],[59,27],[59,45]);line(chai,6,[59,27],[41,27]);
   line(hot,3,[134,17],[134,111]);
   word('STAIRS',hot,315,51,'900 73px Bahnschrift,"Arial Black",sans-serif',342);
   word(east?'GRAFT  46    /    HERB DECK':'FOLD  42    /    DRYING DECK',chai,315,101,'bold 22px Consolas,monospace',344)
 }else if(id==='loft32'){
   panel('#0e2b37');
   for(let d of [-1,1]){
     const x=69;
     const wing=(a,b)=>[x+a*d,b];
     for(let j=0;j<3;j++)line([chai,papaya,aqua][j],4,wing(0,49+j*12),wing(22,31+j*12),wing(47,27+j*8));
     line(chai,2,[18,78],[69,96],[120,78]);
     line(chai,3,[17,64],[69,89],[121,64]);
     box(10,d===1?8:117,490,2,d>0?papaya:chai)
   }
   word('LOFT',chai,253,56,'italic 800 85px Georgia,serif',225);
   word('32',aqua,427,55,'bold 86px Bahnschrift,monospace',101);
   small('R I B    &    L I N E',301,101,papaya,328)
 }else if(id==='gauge09'||id==='lowMark'){
   const head=id==='gauge09';
   panel(head?'#0c202b':'#282338');
   const tone=head?chai:mint;
   for(let s of [-1,1]){
      box(6,63+s*55,500,2,tone);
      for(let j=0;j<32;j++)box(153+j*11,64+s*49-(s>0&&j%4===0?5:0),2,j%4?3:8,j%4?papaya:tone);
      arc(69,64,41,chai,3,1.571*s-1.388,1.571*s+1.388);
      arc(69,64,33,mint,3,s>0?-1.37:1.77,s>0?1.37:4.91);
      box(68,64+s*31-8,2,16,papaya);
      box(69+s*36-10,63,20,2,papaya);
   }
   word('09',frost,70,65,'bold 38px Consolas,monospace',50);
   word(head?'PARALLAX':'OUTFALL',tone,313,52,'italic 800 60px "Segoe UI",sans-serif',337);
   small(head?'E A S T   /   S I G H T   L I N E':'T H R E E    F I L T E R S',309,94,head?mint:chai,335);
 }else if(id==='echo'||id==='bench'){
   panel('#231c3b');
   for(let i=0;i<3;i++){
      arc(63,64,15+11*i,i===2?iris:sapphire,4,-2.46,2.46);
      arc(85,64,15+11*i,i===2?iris:sapphire,4,.741,5.542)
   }
   word(id==='echo'?'ECHO':'A   /   B',iris,301,56,'italic 900 83px "Arial Black",sans-serif',354,4);
   for(let j=0;j<3;j++)box(121,16+j*9,68-j*17,3,[sapphire,iris,iris][j]);
   for(let j=0;j<3;j++)box(394+j*17,76+j*9,84-j*17,3,[iris,iris,sapphire][j]);
   small(id==='echo'?'T A P E    E X C H A N G E':'P L A Y    B O T H    S I D E S',301,109,aqua)
 }else if(id==='wash'||id==='fold'){
   panel('#06273c');
   for(let x of [14,491])box(x,14,7,100,sapphire);
   for(let i=0;i<3;i++){
      const y=46+i*19;
      line(i===1?frost:aqua,5,[37,y],[54,y-9],[77,y],[91,y-9],[122,y])
   }
   med('F O L D',frost,304,51,333);
   small('4 2   /   L A U N D R Y    24 H',302,98,aqua)
 }else if(id==='gear'||id==='parts'){
   panel('#401f21');
   for(let j=0;j<42;j++)box(11+j*12,9,3,j%3?5:12,chai);
   arc(64,69,32,chai,3,-2.639,2.633);arc(64,69,24,papaya,4,-.668,3.957);
   line(frost,4,[64,38],[64,69],[49,80]);
   word(id==='gear'?'OFFCUT':'RECAST',chai,303,62,'italic bold 74px Georgia,serif',371);
   small(id==='gear'?'C L O C K S     /     N O.   52':'S H I P   /   W E S T   L O C K',298,107,papaya)
 }else if(id==='folds'||id==='herb'||id==='returnbook'){
   panel('#36142b');
   for(let x of [10,502])line(chai,2,[x,16],[x,112]);
   for(let i=0;i<2;i++)line('#d68760',2,[18,11+106*i],[494,11+106*i]);
   for(let j=0;j<4;j++){
      const w=17+j*7;
      line(j===0?papaya:chai,3,[67-w,33+j*3],[67-w,66+j*5],[67,79+j*5],[67+w,66+j*5],[67+w,33+j*3])
   }
   word(id==='returnbook'?'Second Hand':id==='folds'?'First Floor':'Salt Leaf',chai,292,55,'italic bold 70px Georgia,serif',347);
   small(id==='returnbook'?'B O O K    R E T U R N':'B R E A D    &    B O O K S',294,97,'#ffb289')
 }else if(id==='sown'||id==='skylight'||id==='care'){
    panel(id==='sown'?'#233527':'#062f31');
    for(let k=0;k<4;k++){
       const y=k*16+17;
       line(k%2?mint:chai,3,[28,y+8],[69,y+32],[108,y+8])
    }
    line(frost,3,[69,19],[69,106]);
    word(id==='sown'?'Canopy':id==='skylight'?'GRAFT':'Moss',mint,302,51,id==='skylight'?'900 68px "Arial Black",sans-serif':'italic 700 78px Georgia,serif',352);
    small(id==='sown'?'S E E D    L I B R A R Y':'B A N K    G A R D E N S',300,101,chai);
    for(let j=0;j<2;j++)line(aqua,2,[486+j*8,23],[486+j*8,104])
 }else if(id.startsWith('fan')){
    const turn=id==='fanE',tint=turn?iris:id==='fanN'?aqua:chai;
    panel(turn?'#1b1c35':'#102533');
    if(turn){
       for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(23+i*26,26+j*26,22,22,(i+j)%2?'#424563':tint)
    }else{
       line(tint,7,[32,49],[32,33],[95,33],[95,49]);
       line(tint,9,[63,33],[63,76]);
       for(const y of [84,100]){
          line(tint,4,[18,y],[33,y-5],[48,y],[63,y-5],[78,y],[93,y-5],[108,y])
       }
    }
    line(tint,4,[132,24],[132,104]);
    word(title,tint,317,67,'bold 68px Bahnschrift,"Arial Black",sans-serif',331)
 }else if(id==='match'){
    panel('#1e273e');
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(24+i*27,24+j*27,23,23,(i+j)%2?'#4a4d82':chai);
    med('TURN   12',iris,298,54,347);
    small('T A B L E    U N D E R    R A I L',296,100,frost)
 }else if(id==='umbrella'){
   panel('#163c4d');
   arc(66,67,41,mint,4,3.142,6.284);
   line(chai,4,[26,67],[107,67]);line(chai,4,[66,67],[66,96],[58,104],[51,99]);
   med('RAIN   STOP',aqua,301,52,358);small(caption,298,100,frost)
 }else{
   panel('#4c2121');
   for(let i=0;i<3;i++)arc(69,66,15+11*i,i===2?chai:papaya,6,3.142,6.284);
   for(let i=0;i<3;i++)box(26+i*9,71+10*i,89-18*i,5,i%2?papaya:chai);
   word(id==='kitchen'?'Daybreak':'ROOST',chai,298,51,id==='kitchen'?'italic bold 77px Georgia,serif':'bold 72px "Arial Black",sans-serif',356);
   small(id==='kitchen'?'N E I G H B O U R   K I T C H E N':'T H E    L A S T    B O W L',299,101,'#ffc1ab')
 }
 return true
}

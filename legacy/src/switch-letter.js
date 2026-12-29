// Stencilled archive mark. Paired fork slots are echoed by the three
// actual track centres and by the notches in the hand lever.
export function switchLetter(c,id){
 const record={
   weave:['NIGHT WEAVE','N O R T H    S E A M     /     M U S E U M','','#ffe1a1','#c1c3ff'],
   paper:['ATLAS','D O M E    /    R E A D I N G','75','#ffbc55','#b1eaff'],
   silverfilm:['FLICK','P R O J E C T I O N    /    N I G H T S','76','#ff9975','#ffdea3'],
   yardKey:['TURN','M A N U A L    /    S W I T C H','03','#a5edff','#ffe9b3']
 }[id];
 if(!record)return false;
 const [name,caption,index,col,ink]=record;
 const rect=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const path=(v,colour,w)=>{
    c.beginPath();
    for(let [x,y] of v)c.lineTo(x,y);
    c.strokeStyle=colour;c.lineWidth=w;c.stroke()
 };
 const night='#0d1526',white='#fff8dc';
 const g=c.createLinearGradient(0,0,512,108);g.addColorStop(0,'#173751');g.addColorStop(.611,night);g.addColorStop(1,'#331e32');
 rect(g,0,0,512,128);
 rect(col,8,8,496,2);rect(ink,8,118,496,2);
 c.lineCap='round';c.lineJoin='round';
 const bolt=(x,y,r,q)=>{c.fillStyle=q;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 if(id==='silverfilm'){
   for(let j of [0,1]){
     const X=37+j*39;bolt(X,56,20,col);bolt(X,56,14,night);
     for(let i=0;i<5;i++)bolt(X+9*Math.cos(1.2566*i),56+9*Math.sin(1.2566*i),3,ink)
   }
   path([[20,87],[91,87],[85,94],[25,94]],ink,3)
 }else if(id==='paper'){
    for(let j of [-1,1]){
       path([[57,93],[57+j*27,84],[57+j*35,87],[57+j*35,49],[57+j*27,46],[57,55],[57,93]],col,4);
       path([[57+j*6,45],[57+j*22,36]],ink,3)
    }
    bolt(57,34,6,ink)
 }else{
   for(let k of [-1,0,1]){
      const x=56+31*k,y=31+11*Math.abs(k);
      path([[x,y],[56+8*k,76],[56+8*k,99]],k?col:ink,4.37);
      bolt(x,y,6.137,white)
   }
   path([[25,85],[56,66],[87,85]],ink,2.31)
 }
 const title=(s,x,y,w,color,font)=>{
   c.font=font;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)
 };
 c.save();c.translate(252,56);c.transform(1,0,-.172,1,0,0);
 title(name,0,0,286,white,id==='weave'?'900 59px Arial':'900 78px Arial');
 c.restore();
 title(caption,251,97,283,col,'bold 17px Arial');
 rect(ink,403,24,2,79);rect(col,411,24,2,79);
 if(index)title(index,458,69,74,ink,'bold 73px monospace');
 else{
   // The old signal fan has no service number.
   for(let i=-3;i<=3;i++){
      const a=i*.307;
      path([[458,82],[458+37*Math.sin(a),82-48*Math.cos(a)]],i===0?white:ink,i===0?6:3)
   }
   path(Array.from({length:31},(_,j)=>[458+37*Math.sin((j-15)*.0614),82-48*Math.cos((j-15)*.0614)]),col,4);
   bolt(458,82,12,col);bolt(458,82,7,night);bolt(458,82,4,white)
 }
 return true
}

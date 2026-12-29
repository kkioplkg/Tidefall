import {ink} from './lettering.js';
import {master} from './field-sound.js';
// A private fifth sleeve. Coloured splices are the player's actual waveform.
export function cassette(order){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d'),t=master(order);
 const aqua='#71d2c9',amber='#f6c78f',paper='#fff2d0',blue='#80b5f6',bg='#142438';
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const disc=(x,y,r,col,w=0)=>{
   g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke()}else{g.fillStyle=col;g.fill()}
 };
 const word=(font,name,x,y,h,w,col,sep=6)=>ink(g,font,name,x,y,h,col,w,sep);
 rect(0,0,512,512,bg);
 word('mono','T I D E F A L L   /   7 B',177,36,15,293,aqua);
 word('narrow','05',445,37,36,55,amber);
 g.save();g.beginPath();g.rect(0,70,512,328);g.clip();
 for(let i=0;i<84;i++)rect(0,70+i*4,512,1,'#6795ab31');
 for(const [j,x] of [138,374].entries()){
   disc(x,201,111,bg);
   const tint=[blue,amber,aqua][order[j*2]];
   for(let i=0;i<9;i++)disc(x,201,110-i*8,tint,i===0?4:1.3);
   disc(x,201,39,tint);disc(x,201,11,bg);
   for(let i=0;i<3;i++){
      const theta=i*2.0944+.481*j+.69;
      disc(x+24*Math.cos(theta),201+24*Math.sin(theta),7,bg)
   }
 }
 rect(0,321,512,77,bg);
 for(let k=0;k<150;k++){
   const h=2+t.envelope[k*6]*36;
   rect(33+3*k,359-h,2,h*2,[blue,amber,aqua][order[Math.floor(k/50)]])
 }
 g.restore();
 word('parallel','FIRST LIGHT',256,437,43,406,paper);
 word('mono','ROWAN   /   WIRE ROOM',256,485,17,312,aqua,12);
 return c
}

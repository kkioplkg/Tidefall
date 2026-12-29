// Only text and printed linework are painted. Frames, fins, distance
// markers, balance arms and wayfinding arrows have their own geometry.
export const parcels=[
   ['weighWest','WEIGH HOUSE','E A S T   E X I T     /     L I N E   1 2'],
   ['weighEast','WEIGH HOUSE','W E S T   E X I T     /     R I V E T'],
   ['goBasin','RIVET BASIN','W E S T   B R I D G E     ·     G A N T R Y'],
   ['goSeam','NORTH SEAM','E A S T   B R I D G E     ·     P L A T F O R M'],
   ['scale','TARE','M E R I D I A N    /    0 6   L O C K S'],
   ['isleClock','ISLAND','M E R I D I A N    /    S O U T H'],
   ['seamClock','NORTH','S E A M    /    T E R M I N A L'],
   ['seatworks','RETURN WORKS','S E A T   F I T T I N G    /    R E P A I R'],
   ['westYard','THE FOUNDRY','C A S T     /     R E T U R N     /     R E P A I R'],
   ['eastYard','First Light','E A S T     /     G L A S S H O U S E S'],
   ['greenStair','NORTH SEAM','1 2    /    M E R I D I A N   S O U T H'],
   ['islePass','MERIDIAN','I S L A N D    /    W E I G H   H O U S E'],
   ['porch12','STATION','M E R I D I A N    /    N O R T H B O U N D'],
   ['porchW','LOCK 01','R I V E T   B A S I N    /    N O R T H']
];
const plates=new Set(parcels.map(p=>p[0]));
export function weighMarks(c,name,title,sub){
   if(!plates.has(name))return false;
   const door=name.startsWith('weigh');
   const north=name==='goSeam'||name==='greenStair'||name==='porch12',basin=name==='goBasin'||name==='porchW';
   const amber=basin||name==='isleClock'||name==='seatworks'||name==='westYard'||name==='islePass';
   const pale=amber?'#ffcd86':door?'#ffda9a':'#afedda';
   const ground=amber?'#3a1c21':'#112e37';
   c.fillStyle=ground;c.fillRect(0,0,512,128);
   c.lineCap='round';c.lineJoin='round';
   const arc=(x,y,r,s=0,t=6.28319)=>{c.beginPath();c.arc(x,y,r,s,t);c.stroke()};
   const line=(...p)=>{c.beginPath();for(let [x,y]of p)c.lineTo(x,y);c.stroke()};
   c.strokeStyle=pale;c.fillStyle=pale;c.lineWidth=2;
   line([3,8],[509,8]);line([3,120],[509,120]);line([114,26],[114,103]);
   c.textAlign='center';c.textBaseline='middle';
   if(north||basin){
      c.font='bold 73px "Arial Black",Arial';
      c.fillText(north?'12':'W',59,67,83);
      for(let y of [19,105])line([35,y],[83,y])
   }else{
      c.lineWidth=2.6;arc(59,64,42);arc(59,64,36,.082,3.06);
      line([59,33],[59,91]);line([44,90],[74,90]);arc(59,46,4);
      for(let i of [-1,1]){
         const x=59+21*i,y=46+i*4;
         line([59,46],[x,y],[x-12,y+22],[x+12,y+22],[x,y]);
         arc(x,y+19,11,.32,2.826)
      }
   }
   c.fillStyle=door?'#fff2cc':'#e9fbe6';
   c.font=door?'700 51px Georgia,serif':name==='eastYard'?'italic bold 63px Georgia,serif':'900 55px "Arial Black",Arial';
   c.fillText(title,313,50,366);
   c.fillStyle=pale;c.font='bold 16px Consolas,monospace';
   c.fillText(sub,313,94,352);
   return true
}

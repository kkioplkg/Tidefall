import {rows,plants} from './nadir-lounge.js';
// A local map keeps the two superimposed walkable floors legible at the
// south edge of the compressed city chart. Always keep north at the top.
export function terminalPlan({c,player,step,level,data,box,type,dot,path,hits,close,select}){
 const upper=level==='gallery',gold='#ffca7b',ice='#83e5dd',paper='#f0f0dc',grey='#98b6c6',blue='#0e2536',night='#081725';
 const status=data.terminal.passes.status(data.terminal.now||0);
 box(0,0,1180,830,night);
 for(let y=0;y<830;y+=23)path([[0,y],[1180,y]],'#35597220',1);
 type('N A D I R',49,62,gold,34);
 type('南环空港     /     候机厅',261,61,paper,26);
 type('北  ↑',838,57,grey,22);
 const tab=(name,x,y,w,f)=>{
   box(x,y,w,54,'#224354');
   type(name,x+w*.5,y+35,paper,23,true);hits.push({x,y,w,h:54,do:f})
 };
 tab('回到全城地图  ↗',920,24,216,close);
 for(let i=0;i<2;i++){
   const left=i?607:44,active=!!i===upper,col=active?ice:grey;
   box(left,104,530,554,active?'#163949':'#10283a');
   box(left,104,530,4,col);
   type(i?'03    观景看台':'02    出发层',left+24,149,col,25);
   if(active)type('当前位置',left+396,148,paper,20);
   const k=17.15,X=x=>left+265+k*x,Y=z=>188+k*z;
   const rect=(x,d,w,h,c)=>box(X(x-w/2),Y(d-h/2),k*w,k*h,c);
   const point=p=>[X(p.x),Y(p.z-130)];
   const label=(text,x,d,tone=paper,size=19)=>{
     const width=size*text.length+9;
     box(X(x)-width*.5,Y(d)-size*.59,width,size+4,'#071523e5');
     type(text,X(x),Y(d)+size*.35,tone,size,true)
   };
   rect(0,13,28,26,active?'#345568':'#2b455b');
   if(i){
     rect(0,3.46,9.72,6.92,night);rect(0,12.803,19.55,11.82,night);
     rect(0,24.086,10.28,3.86,night);
   }
   for(const s of [-1,1]){
     const x=s*8.012;
     rect(x,13.43,2.84,10.57,'#111f32');
     for(let j=0;j<19;j++)rect(x,8.33+j*.561,2.673,.113,'#92b4be');
     const h=i?-1:1;
     path([[X(x),Y(13.43-2*h)],[X(x),Y(13.43+2*h)]],gold,3);
     path([[X(x-.6),Y(13.43+h)],[X(x),Y(13.43+2*h)],[X(x+.6),Y(13.43+h)]],gold,3);
     label(i?'下楼':'上楼',x,13.37,gold);
   }
   for(const [u,y,d,n,s] of rows){
     if(!!i!==(y>0))continue;
     for(let j=0;j<n;j++)rect(-u+(j-(n-1)/2)*.859,d,.754,.609,'#94afb9');
   }
   for(const [u,y,d]of plants)if(!!i===(y>0))dot(X(-u),Y(d),6,'#6fbc9d');
   if(!i){
     rect(-8.81,3.78,5.81,2.71,'#897455');label('行李带',-8.81,3.78);
     rect(11.46,0,3.02,1.28,gold);label('电梯',11.37,1.42,gold);
     dot(X(0),Y(7.2),35,'#c0803c');dot(X(0),Y(7.2),30,blue);
     label('取票',0,7.2,gold);
     rect(0,25.58,8.53,.292,ice);label('跑道窗',0,24.022,ice);
     label('起降坪',5.05,-.412,grey,17);
   }else{
     rect(7.848,5.13,4.27,2.113,'#897455');label('咖啡',7.848,5.13,gold);
     label('行星仪',0,7.2,gold);label('候机',-8.54,4.982);
     rect(0,21.84,9.01,.29,ice);label('跟拍台',0,20.324,ice)
   }
   if(active){
      if(step?.path?.length){
        const trail=[player,...step.path].map(point);
        path(trail,night,7);path(trail,ice,3);
        for(const q of trail.slice(1))dot(...q,5,ice)
      }
      const [x,y]=point(player);
      dot(x,y,15.2,'#071622cd');c.save();c.translate(x,y);c.rotate(-player.a);
      path([[0,-19],[10,12],[0,6],[-10,12],[0,-19]],'#061723',2.5,paper);c.restore();
   }
 }
 const {flight}=status;
 type(flight.id+'    /    '+flight.name+'     '+flight.phase,51,713,gold,25);
 type('到跑道窗或连桥中央按 E 跟拍，G 查看观景票。',51,769,paper,22);
 type('已盖章   '+status.seen.length+' / 3',723,714,ice,23);
 tab('候机厅地点卡  ↗',918,698,218,()=>select('gate'))
}

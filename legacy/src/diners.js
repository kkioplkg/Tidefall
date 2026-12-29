// Two people from the same neighbourhood, meeting at the arrivals lights.
// Their lines and gestures run on the same beat, even from the window outside.
const company={
 Niko:['SUNDOG · 背着船票的人','第一班船还有半个钟头。面包得慢慢烘，快了，外头黑了里头还凉着。','这张船票早就过期了。那年我差点坐它走了，最后在这儿吃了顿早饭，留下来了。'],
 Miri:['SUNDOG · 看飞机','你看，最靠南那个位置还空着。看见飞机灯从玻璃上划过去，伸手就能碰到。','我姐从空港打电话来，总问我到家没。我说快了，其实我还在这里看她那班起飞。'],
 Hugo:['临窗 · 接人','她说十年了，留个记号吧，不然怎么认。我说行，给你带一束花。','我花都忘了买。结果她一出门，还是一眼就看见我了。'],
 Fran:['临窗 · 刚到家','我下飞机的时候，他正拿着那张纸看。我的名字就写在上面，歪歪扭扭的。','那是十年前我给他写的地址。说好有空来玩，他竟然一直装在钱包里。']
};
export function regulars(scene,actors){
 for(const guest of scene.userData.supper?.people||[]){
   const {name,yaw}=guest,[role,line,reply]=company[name];
   const a={...guest,id:actors.length,role,line,reply,job:'local',signal:'',
     diner:true,fixed:true,offset:0,period:29.6,speed:0,stride:0,until:0,act:'idle',
     sample(t){
       const sec=((t%29.6)+29.6)%29.6;
       this.lookYaw=0;this.lookPitch=0;this.yaw=yaw;
       if(this.chair){
         const reunion=name==='Hugo';
         const telling=reunion?(sec<5.7||sec>14.1&&sec<17.75):(sec>6.2&&sec<13.6||sec>18.54&&sec<24.1);
         const turn=sec>24.1?Math.sin((sec-24.1)*Math.PI/5.5):0;
         this.act=telling?'talk':'idle';
         this.lookYaw=(reunion?-.93:.93)*turn+.05*Math.sin(t*.77);
         this.lookPitch=telling?.046*Math.sin(1.31*t):.098*Math.sin(3.2*t)*Math.cos(t*.72)-turn*.126;
       }else if(name==='Niko'){
         this.act=sec<4.6?'talk':sec<12.2?'wrist':'idle';
         this.yaw+=.38*Math.cos(.64*t);
         this.lookPitch=.144+.112*Math.sin(.71*t);
       }else{
         this.act=sec<5?'watch':sec>25?'wrist':'idle';
         this.lookYaw=.64*Math.sin(.61*t);
         this.lookPitch=-.08+.16*Math.cos(t*.92)
       }
       return this
     }
   };
   actors.push(a)
 }
}

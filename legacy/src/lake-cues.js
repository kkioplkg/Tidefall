import {local} from './dispatch-plan.js';
// Read the current waypoint, never the direction of the camera. The
// long route at the garden gate and the short one under the canopy
// can be traversed in either direction or left halfway through.
export function lakeCue(p,id,step){
 const {x,z}=p;
 if(id&&z< -913&&Math.abs(x+179.56)<10){
    if(id==='cascade')return '坐看六叠泉　·　长椅朝水的一侧可以坐下';
    if(id==='rain'||id==='gardenarc')return '从两张长椅中间穿过　·　绕过树池回到接雨林'
 }
 if(z> -798||x< -232||x> -87||z< -913)return '';
 const [u,v]=local(x,z);
 const street=Math.abs(u)<12.228&&v> -3.942&&v<3.18;
 const pier=Math.abs(x+161.66)<3.34&&z>=-844.54&&z< -822;
 const apron=z< -843.96&&z> -878&&x>=-166.1&&x<=-96.8;
 const up=z< -834&&z> -878.6&&x> -99.331;
 const walk=x>=-164.79&&x<=-118&&z>=-848.737&&z< -808.1;
 const byWheel=x< -163.12&&x> -198.5&&z< -845;
 const ramp=x> -121.237,over=z< -869.02;
 const bow=x< -147.496&&z< -857.312;
 if(!id){
    if(street)return '调度楼　·　橱窗里的小车和 12 号线同时到站';
    if(apron&&x< -148&&z> -855)return '燕鸥码头　·　向东穿廊乘车，向西沿湖到长椅';
    if(apron&&x> -140&&z< -870)return '沿薄荷灯带往西进公园　·　向东转上北缝车站';
    return ''
 }
 const south=step?.z>z+.975;
 if(id==='seam'){
    if(pier)return '沿栈桥向北上岸，在分岔口向右沿紫线去北缝';
    if(up)return z< -853?'沿坡向南上站台，找 12 号线':'向南到北缝总站　·　试排台在站台东侧';
    if(street)return '穿过调度楼向东北走　·　出廊接上车站坡道';
    if(apron){
       if(ramp||over&&x> -143)return '沿地灯向东，到坡脚右转上站台';
       if(bow||over)return '沿灯带向东穿过双拱，直走到 12 号线坡脚';
       return '向东北穿过调度楼　·　紫色地线通往 12 号线'
    }
    if(byWheel)return z< -865?'向东穿过双拱　·　到坡脚右转上站台':'沿湖向东，到燕鸥风标找 12 号线紫色箭头'
 }
 if(id==='reedjetty'){
    if(pier)return z< -831?'沿木栈桥向南，到右手的燕鸥船牌下借艇':'北栈桥　·　燕鸥船牌下按 E 借艇';
    if(up)return z> -870?'沿坡道向北下站台，到坡脚向西转':'往西走，双拱前左转去燕鸥码头';
    if(street)return '穿过调度楼向西南走　·　燕鸥风标下是北栈桥';
    if(apron){
       if(x< -157)return '朝南走上木栈桥　·　西侧船牌下借艇';
       if(bow||over&&x< -128)return '沿地灯向西，出双拱往南去燕鸥码头';
       if(ramp)return (x> -113?'双拱前往左折进调度楼':'往西南进调度楼')+'　·　沿绿箭头去北栈桥';
       return '朝西南走到燕鸥风标，向南上栈桥'
    }
    if(byWheel)return z< -860?'朝南回到湖边小径，再往东找燕鸥风标':'沿湖向东走到燕鸥风标，向南上木栈桥';
    if(walk)return '沿湖向西北走到燕鸥风标　·　转向南上北栈桥'
 }
 if(id==='cascade'){
    if(pier)return '向北上岸，向西沿湖走到接雨林';
    if(up&&z> -870)return '沿坡道向北下站台，到坡脚向西转';
    if(street||apron&&x> -156)return '沿灯带往西进公园　·　找三把集水伞';
    if(byWheel){
       if(z> -889)return '向北到接雨林，穿过三座集水伞';
       if(z> -905)return x< -185?'沿池边往北绕，透过两片树丛看瀑布':'从中央池侧面绕到北边的树池之间';
       if(Math.abs(x+179.56)<5.91)return '两张长椅中间的铜纹通向六叠泉望台';
       return x< -180?'沿树池往东，到木平台上的一对长椅':'沿树池往西，到木平台上的一对长椅'
    }
 }
 if(id==='rain'||id==='gardenarc'){
    if(pier)return '向北上岸后沿湖向西，去'+(id==='rain'?'接雨林':'北岸木椅');
    if(up&&z> -870)return '沿坡道向北下站台，到坡脚向西转';
    if(up||apron&&x> -144&&over)return '向西出双拱　·　顺着薄荷色灯带进公园';
    if(street)return '出廊向西进公园　·　沿着湖边小径走';
    if(apron&&x> -156)return '沿湖往西去'+(id==='rain'?'接雨林　·　找圆伞下的雨轮':'北岸木椅　·　水边可以望见金塔');
    if(byWheel||apron||z< -872&&x< -158){
       if(id==='rain'&&z>=-877&&z< -861&&x> -165)return '沿灯带向西绕过树池，从树池尽头向北去接雨林';
       if(id==='gardenarc')return z< -857?'朝南走向湖边　·　长椅前面是金塔倒影':'沿水边走到北岸木椅，向南看金塔';
       if(z< -889&&Math.abs(x+182.638)<4.87)return '接雨林　·　走到黄铜雨轮前按 E';
       return z< -857?'向北到集水伞下，找池边的雨轮':x< -166?'从两座树池之间向北，找绿伞下的雨轮':'沿湖向西，过了栈桥转向北找三把集水伞'
    }
 }
 if(id==='vine'||id==='sail'){
    if(pier)return '向北上岸，沿湖往东去'+(id==='vine'?'月藤花廊':'雨帆观景处');
    if(byWheel||apron&&x< -152)return '沿湖往东过燕鸥栈桥　·　再沿东岸向南走';
    if(walk&&south)return id==='vine'?'朝东南沿湖，穿过六重花拱到铜月上':'沿东岸朝南走　·　水边有一处雨帆观景点'
 }
 return ''
}

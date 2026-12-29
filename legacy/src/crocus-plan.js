// No. 79 supplies crocus bulbs to the lake beds. Its south-west face looks
// down the water at the bridge. +u points to the south-east, +v faces out.
export const gardenCut=12.3;
const C=Math.SQRT1_2;
export function lightwell(parcel){
 const {l,r,t,b}=parcel;
 const x=l+gardenCut*.5,z=b-gardenCut*.5;
 function point(u,v){return [x+C*(u-v),z+C*(u+v)]}
 function outline(q,depth,bevel){
    const L=l+q,R=r-q,T=t+q,B=b-q;
    const d=gardenCut+depth/C-q;
    const a=Math.min(bevel,(R-l-d)*.62,(b-d-T)*.62);
    return [[L+a,T],[R-.84*a,T],[R,T+.84*a],[R,B-a],[R-a,B],[l+d,B],[L,b-d],[L,T+a]]
 }
 const low=outline(.706,8.367,1.648),mid=outline(1.69,10.826,2.538);
 // A triangular gable, never a sheared stack of glass storeys.
 const crown=outline(2.65,11.942,1.159);
 const spans=[-1,0,1].map(i=>({id:i,u:i*5.205,w:5.096,eave:7.972-Math.abs(i)*.262,
   ridge:17.924+(1-Math.abs(i))*2.967,top:19.77+(1-Math.abs(i))*3.241}));
 return {x,z,yaw:-Math.PI*.25,point,low,mid,crown,spans,width:gardenCut/C}
}

// The three scale lamps share a switch. The relay first lifts the pan
// brake, then powers the lights of the corresponding span, in depth order.
export const batches=[
  {name:'紫花',ink:0xc7a1ff,turn:2.107,
   note:'紫花留给三十六号种子图书馆。去年有人在借阅册的日期旁画了第一朵。'},
  {name:'金盏',ink:0xffad52,turn:3.182,
   note:'金色这一盘送到南桥花坡。那十五只布鸟底下，最先见光的总是东边那一行。'},
  {name:'蔷红',ink:0xff7092,turn:2.653,
   note:'红花送往五十六号街坊厨房。有人把空牛奶瓶洗干净，摆了整整一窗台。'}
];
export const bulbLift=.543+1/.79;
export function crocusRelay(){
 const {sin,cos,exp,min,max}=Math;
 let picked=-1,when=-100,count=0,old=-1;
 function read(t){
    if(t<when){old=-1;when=-100}
    const age=t-when,busy=age<1.91;
    // Ring down from the zero mark. Release the previous pan first.
    const ring=v=>1-exp(-4.62*v)*(cos(v*13.54)+.3412*sin(v*13.54));
    const load=min(1.296,max(0,age-.116)),lift=ring(load);
    const settle=i=>i===picked?(busy?lift:1):i===old&&age<.62?max(0,1-ring(age)):0;
    return {picked,previous:old,next:(picked+1)%3,count,busy,age,loads:[settle(0),settle(1),settle(2)],
      light:age<.543||picked<0?0:min(1,(age-.543)*.79)}
 }
 function weigh(t){
    const q=read(t);
    if(q.busy)return [batches[picked].note];
    old=picked;picked=q.next;when=t;count++;
    return [batches[picked].note,picked]
 }
 return {read,weigh}
}

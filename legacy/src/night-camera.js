// Camera negative Z is north. All movements, including lens pulls, are
// executed by the game renderer on the original geometry at each sample.
import {plant} from './stair-gait.js';

const {atan2,sin,cos,PI,min,max}=Math;
const clamp=x=>max(0,min(1,x)),mix=(a,b,u)=>a+u*(b-a);
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const line=(a,b,t)=>a.map((u,i)=>mix(u,b[i],t));
const frame=([x,y,z,a,b,fov],upright=true)=>({x,y,z,a,b,fov,upright});
const hero=(x,y,z,yaw,t,speed,stepping=false)=>{
 const stride=1.307+.096*speed;
 const beat=(t*speed/stride+.12)%1;
 const q={id:255,private:true,hero:true,name:'Rowan',x,y:y+.011,z,yaw,
    act:speed?'walk':'idle',style:0,beat,speed,stride:t*speed,run:0,jump:0,impact:0,air:0,
    stepping,ground:y,lookPitch:stepping?-.094:.023,lookYaw:.154*sin(t*.814)};
 if(stepping){
   const steps=q.treads=plant(q,false,false,1.01);
   if(steps){q.beat=steps.beat;q.foot0=steps.feet[0].local;q.foot1=steps.feet[1].local;return q}
   q.stepping=false;
 }
 for(let j=0;j<2;j++){
    const p=(beat+j*.5)%1,len=stride*.245;
    const swing=clamp((p-.49)/.51);
    const forward=len*(p<.49?1-2*p/.49:2*smooth(swing)-1);
    q['foot'+j]=[forward,0,swing]
 }
 return q
};
const at=(id,end,sim,from,to,settings={})=>({id,end,sim,from,to,...settings});
export const reel=[
  at('fence',6,6.141,[.166,1.617,3.196,.037,.043,58.7],[0,1.8,2.6,0,.165,57],{flat:true,age:[-5.859,0],rack:[3.07,112,.0026]}),
  at('arrival',11,14.912,[49.77,.926,-8.68,.597,-.176,57],[49.365,.326,-10.33,.498,-.136,54]),
  at('first-light',15.5,30.76,[2.316,.247,-49.95,.708,-.093,43],[-1.892,.48,-54.24,.193,-.091,39],{flat:true,rate:.74}),
  at('crossing',20.75,10.08,[-73.5,67.19,-189.12,.352,.084,63],[-103.751,92.12,-294.61,.454,.059,58],{age:[10.4,20]}),
  at('downtown',25.5,23.159,[-90.13,61.444,-420.86,.88,.094,69],[-107.883,46.28,-429.475,.806,-.033,64]),
  at('gates',29.25,6.92,[-150.717,6.252,-397.79,.007,.545,73],[-151.12,6.009,-405.81,.026,.203,69]),
  at('eighteen',35.75,11.7,[],[],{character:true}),
  at('nima',39,10.713,[-156.853,33.037,-468.701,2.533,-.091,54],[-157.308,32.959,-468.481,2.297,-.074,46],{flat:true,rack:[2.91,2.07,.0041]}),
  at('cable',43.25,6.173,[-159.648,33.032,-482.132,.186,.011,67],[-162.757,32.85,-498.05,.192,.007,60]),
  at('glass-lift',47.5,45.312,[],[]),
  at('threshold',52,23.07,[-169.996,236.181,-533.06,.91,.124,69],[-173.31,236.212,-536.754,1.032,.099,70]),
  at('council',55.25,34.61,[-178.108,236.491,-543.789,2.039,.241,73],[-179.719,236.527,-544.801,2.925,.294,69]),
  at('last-vote',58.25,14.714,[-174.356,236.336,-535.42,.744,-.212,54],[-174.802,236.247,-536.212,.842,-.285,50],{flat:true,rack:[2.298,1.184,.004]}),
  at('seventeen',61.25,8.986,[-187.532,236.296,-548.619,1.456,-.166,71],[-189.277,236.104,-548.382,1.291,-.143,64]),
  at('forty-seven',64.25,60.74,[-191.763,236.094,-542.348,-.148,-.087,58],[-191.43,236.097,-543.037,.047,-.184,55],{flat:true,rack:[2.24,1.31,.0034]}),
  at('broadcast',67.25,19.117,[-174.869,236.57,-551.776,-.883,.164,69],[-173.544,236.529,-551.238,-.624,.101,65]),
  at('builders-model',70.5,15.961,[-186.318,244.483,-539.142,1.91,.13,57],[-185.98,244.658,-537.268,1.338,.072,53],{rack:[3.018,3.21,.0038]}),
  at('migration',74.5,44.56,[-175.581,244.262,-532.084,.675,.259,62],[-178.389,244.294,-532.313,.473,.412,57]),
  at('the-window',77.75,57.986,[-177.809,236.402,-552.502,-.212,.138,63],[-177.049,236.68,-553.97,-.133,.211,58],{age:[106,122]}),
  at('wire',81,24.707,[-171.703,236.631,-541.339,-1.559,.062,56],[-169.711,236.681,-541.622,-1.44,.024,59]),
  at('porcelain',84,17.727,[-156.938,32.731,-468.683,2.273,-.095,52],[-157.243,32.744,-468.014,2.661,-.014,41],{flat:true,rack:[2.023,1.461,.0041]}),
  at('beyond',90,31.091,[-.372,1.546,2.982,.051,.064,60],[0,1.8,2.6,0,.165,57],{flat:true,age:[385,420]})
];
let prev=0;for(const q of reel){q.start=prev;q.span=q.end-q.start;prev=q.end}

// Both the film negative and the local screening call this sampler.
// It never drives the game clock, issues a card or records a vote.
export function nightCamera(m,t,clip=reel.find(q=>t<q.end)||reel.at(-1)){
 const c=m.scene.userData;
 const {start,span,id}=clip,s=t-start,u=clamp(s/span);
 const v=.5*u+.5*smooth(u),sim=clip.sim+s*(clip.rate||1);
 let p;
 if(id==='eighteen'){
    // The negative lead places tread 1 at the attack of the first heel.
    const speed=(5.72/18)/.3184,z=-444.55-speed*(s-.148);
    const y=4.6+3.22*clamp((-444.55-z+.15889)/5.72);
    const f=hero(-156.422,y,z,PI,s,speed,true);
    const yEye=4.6+3.22*clamp((-444.49-z+.1)/5.72);
    const duck=.793*sin(u*PI)**2;
    p=frame([-156.074-.266*u,yEye+1.317-duck,z+2.623,-.026+.058*u,.004+.051*u+atan2(duck,2.856),62],false);
    p.figure=f
 }else if(id==='glass-lift'){
    const z=.342+s/20.8;
    p={...c.observatory.civic.ride(z,true),upright:true,montage:{lift:{index:1,route:'civic',u:z,up:true}}}
 }else p=frame(line(clip.from,clip.to,v),!clip.flat);
 if(id==='council')p.b+=.081*sin(v*PI);
 if(id==='threshold'){
    const th=.764;const f=hero(-171.474-sin(th)*s*.893,234.6,-535.614-cos(th)*s*.893,PI+th,s,.893);
    p.figure=f
 }
 if(clip.age)p.skyTime=mix(...clip.age,u);
 else p.skyTime=clamp((t-6)/71)*118;
 if(clip.rack){const [a,b,c]=clip.rack;p.rack=[mix(a,b,smooth((u-.01)*1.976)),c]}
 return {...p,sim,film:true}
}

// All airside machinery and the ticket counter share one scene clock.
// Hand scrubbing the film must put the same hull at the same stand.
export const flights=[
 {id:'W06',code:'ORY',name:'ORRERY',title:'环仪站',primary:'#ffb75d',dark:'#662648',hull:0xdd622b},
 {id:'E07',code:'LUN',name:'LUNAR',title:'月海',primary:'#93f7df',dark:'#0d4c50',hull:0x138e98},
 {id:'S18',code:'HEL',name:'HELIO',title:'日心港',primary:'#ff9687',dark:'#422343',hull:0xbe4051}
];
export const period=68,takeoff=45;
const mod=(v,m)=>(v%m+m)%m;
export const flightAt=i=>flights[mod(i,flights.length)];
export const easing=u=>{let x=Math.min(1,Math.max(0,u));return x*x*(3-2*x)};
export const range=(v,a,b)=>easing((v-a)/(b-a));
export const landingAt=i=>period*i-17;
export const takeoffAt=i=>landingAt(i)+takeoff;
export const ticketAt=t=>Math.ceil((t-takeoffAt(0)+.08)/period);
export const arrival=i=>landingAt(i)+23;
export const stand=196.6;
export function choreograph(t){
 const flight=service(t),{a,i}=flight;
 const back=range(a,16.42,25.27);
 const decel=Math.max(0,1-a/17),accel=Math.max(0,(a-51)/17);
 const x=0,z=stand+109*decel**1.72+117*accel**1.996;
 const air=1-range(a,24.47,28.98)+range(a,45,51.01);
 const lift=7.87*air+182*decel**2.31+191*accel**2.2+346*(decel**7+accel**7);
 const pct=range(a,28.73,29.16),settle=(a<30&&a>28.7)?Math.sin(pct*Math.PI)*.081:0;
 const y=2.112+lift-settle+air*.113*Math.cos(a*1.832);
 const roll=.029*Math.sin(2*Math.PI*back)-.061*decel+.06*accel;
 const yaw=(i%2===0?1:-1)*Math.PI*(1-back);
 const pitch=.239*accel+.146*decel+.07*air*Math.sin(a*.67);
 const gear=range(a,12.98,16.33)-range(a,48.41,52.96);
 const thrust=1-range(a,28.85,31.139)+range(a,40.13,44.56);
 const vector=Math.PI*.5*(range(a,4.28,13.85)-range(a,50.66,62.98));
 return {flight,x,y,z,air,yaw,pitch,roll,thrust,gear,vector}
}
export function service(t){
 const i=Math.floor((t+17)/period),a=t-landingAt(i);
 const n=a<21?0:a<28?1:a<40?2:a<45?3:a<53?4:5;
 return {i,a,n,...flightAt(i),due:takeoff-a,status:['INBOUND','PARKING','ON STAND','READY','LIFT','AIRBORNE'][n],
   phase:['进场','转向','停靠','离港准备','升空','已起飞'][n]};
}

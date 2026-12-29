import {ink,night,slate,alloy,silver,bronze,brass,cream,teak,enamel,maroon,
 peach,pearl,sky,mint,ice,metal,cloth,timber,tile,lampGlass,light,lamp,PI,S} from './auric-kit.js';
import {rail,west,deck} from './crosstown.js';

export function saloon(h,q,g,api){
 // Full-length seats with end perches and a deliberately empty central
 // vestibule. The end lamps and shoe lights are visible across the court.
 h.box(0,.003,0,13.849,.013,2.774,0x8e827b,tile);
 h.box(0,.012,0,14.073,.018,1.196,0x63474b,cloth);
 for(const s of S){
    h.box(0,.023,.625*s,13.68,.021,.054,brass);
    q.box(0,2.348,.747*s,12.492,.071,.193,bronze);
    h.led(0,2.294,.748*s,12.521,.052,.132,pearl,2.361);
    for(const a of S){
       const x=4.309*s,z=1.068*a;
       h.box(x,.207,z,4.428,.317,.452,ink);
       h.led(x,.159,.828*a,4.267,.046,.037,peach,1.177);
       h.box(x,.358,z,4.536,.119,.561,teak,timber);
       for(let j=-3;j<=3;j++){
          const u=x+.641*j,c=j%2?0x246064:0x1f525d;
          h.box(u,.429,z,.624,.109,.531,c,cloth);
          h.box(u,.71,a*1.325,.619,.495,.138,c,cloth);
          q.box(u,.926,a*1.239,.539,.038,.043,brass)
       }
       for(const r of S){
          const X=x+r*2.242;
          h.rail([X,.036,.854*a],[X,2.417,.854*a],.031,brass,metal,8);
          q.box(X,.65,1.086*a,.071,.102,.518,teak,timber);
          q.box(X,.496,1.153*a,.068,.242,.359,slate)
       }
       q.rail([s*2.057,2.088,a*.727],[s*6.564,2.088,a*.727],.024,brass,metal,8);
       for(let j=0;j<5;j++){
          const v=(2.572+j*.826)*s;
          q.box(v,1.984,a*.728,.039,.237,.035,ink);
          q.ring(v,1.821,a*.726,.083,.014,0xffac64,metal,12,4)
       }
       q.box(x,2.063,1.191*a,4.361,.063,.454,teak,timber);
       for(let i=-2;i<=2;i++)q.box(x+.857*i,2.157,1.381*a,.056,.287,.191,alloy)
    }
 }
 for(let j=0;j<8;j++){
    const u=(j-3.5)*1.591;
    q.box(u,2.442,0,1.562,.083,.921,teak,timber);
    q.led(u,2.396,0,.904,.016,.066,pearl,1.721)
 }
 // Opposite wall route diagram in wire and lamps, well below the sightline.
 h.box(0,.842,-1.33,2.134,.137,.213,teak,timber);
 h.box(0,.523,-1.329,1.783,.476,.091,ink);
 for(const s of S){
    q.disk(s*.615,.536,-1.277,.094,.037,lamp(s<0?peach:sky,1.793),light,16);
    q.disk(s*.615,.536,-1.254,.052,.025,night,metal,16);
    h.led(s*.258,.538,-1.268,.529,.026,.015,pearl,1.413)
 }
 // North-facing commuters, viewed against the lit interior.
 for(const [n,x,sign,style]of [['reader',3.012,-1,3],['first boat',5.56,1,7],['visitor',-4.946,-1,6],['visitor 2',-4.328,-1,0],['lunch box',-2.981,1,2]]){
    api.people.push({name:'11 · '+n,x:west+x,coach:x,y:deck+.032,z:rail+sign*1.052,style,chair:.467,yaw:sign>0?PI:0})
 }
}

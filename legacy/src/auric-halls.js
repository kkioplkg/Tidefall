import {opaque} from './north-visibility.js';
import {nocturne} from './auric-nocturne.js';
import {lantern} from './auric-lantern.js';
import {Part,PI,tau,S,lerp,lamp,nudge,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
 sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,
 metal,timber,concrete,tile,glazing,light,grate,glass,lampGlass,facade,leaf} from './auric-kit.js';
const {cos,sin,hypot,max,min,abs}=Math;
// Both civic buildings face the existing cross street, from across
// the service lanes. Coordinates for the two sections are in metres.
// z = 0 is the outside of the stonework, +z looks towards Downtown.
export function ushers({api}){
  // These two residents are on the opposite bank of the side canals.
  // Keep them out of the player collision and the address book.
  api.people.push({name:'Nocturne · Matinée',x:-231.677,y:4.598,z:-424.563,yaw:1.257,style:2});
  api.people.push({name:'Lantern · Returns',x:-42.937,y:4.599,z:-425.013,yaw:-1.431,style:7})
}
export function halls(work){
  function address(x,z,s,name,model){
    const h=new Part(),q=new Part(),g=new Part(),d=new Part();
    const basis=(u,y,v)=>[x+v*s,2.148+y,z-u*s];
    const bulb=(u,y,v,c,p,a,b=a,k=a)=>work.bulb(...basis(u,y,v),c,p,k,b,a);
    // The shell has a deep reveal instead of a second wall behind the
    // glass. The front 4–6 m are modelled all the way to the return.
    function masonry(w,D,Y,W,tint,col,finish){
       const barrier=opaque(work.scene),A=x-W*s,B=x+D*-s;
       barrier([A,z-w*.5+1],[A,z+w*.5-1],2.898,2.148+Y);
       for(const k of S)barrier([A-s,z+k*w*.5],[B+s,z+k*w*.5],2.898,2.148+Y);
       h.podium(footprint(0,-D*.5,w,D,1.223),-.077,.814,ink,slate,concrete);
       h.podium(footprint(0,-(D+W)*.5,w,D-W,.793),.656,Y-.656,slate,iron,tile);
       h.podium(footprint(0,-(D+W)*.5,w+.21,D-W+.148,.836),Y-.29,.424,col,ink);
       for(let a of S){
         const u=a*(w*.5-.754);
         h.box(u,(Y+.28)*.5,-(W+.34)*.5,1.506,Y-.297,W-.19,col,concrete);
         h.box(u,Y-.27,-(W+.34)*.5,1.643,.438,W+.053,finish);
         h.led(u,1.114,-.249,1.482,.137,.044,tint,.781);
         const px=a*(w*.5+.021),N=Math.floor((Y-1.6)/3.31);
         for(let j=0;j<=8;j++){
            const v=-1.13-j*(D-2.262)/8;
            if(j<8){
              const k=v-(D-2.262)/8;
              h.plane([px,1.38,v],[px,1.38,k],[px,Y-.98,k],[px,Y-.98,v],lamp(tint,.69),facade,[[j,0],[j+1,0],[j+1,N],[j,N]]);
            }
            h.box(px,(Y+.386)*.5,v,.229,Y-1.394,.146,finish);
         }
         for(let j=0;j<=N;j++){
            const y=1.38+(Y-2.36)*j/N;
            h.box(px,y,-D*.5,.357,.197,D-2.01,iron);
         }
       }
       h.plane([-w*.5+1.21,1.23,-D-.014],[w*.5-1.21,1.23,-D-.014],
         [w*.5-1.21,Y-.776,-D-.014],[-w*.5+1.21,Y-.776,-D-.014],lamp(tint,.471),facade,
         [[0,0],[12,0],[12,4],[0,4]]);
       for(let i=-5;i<=5;i++){
         h.box(i*(w-2.42)/12,(Y+.434)*.5,-D-.143,.255,Y-1.815,.313,finish);
       }
       const K=w-1.77;
       h.podium(footprint(0,-1.566,K,5.288,.72),.678,1.542,stone,iron,tile);
       h.podium(footprint(0,-1.721,K+.26,5.717,.86),2.167,.263,finish,stone);
       h.led(0,2.139,1.095,K-1.69,.11,.072,tint,.748);
       // A lightwell and fans on the service roof.
       for(const a of S){
         const u=a*w*.304,v=-D+3.307;
         h.box(u,Y+.489,v,4.47,.773,3.562,iron,grate);
         h.box(u,Y+.893,v,4.58,.123,3.679,slate);
         for(let j of S){
           d.cylinder(u+j*1.081,Y+1.016,v,.944,.193,ink,metal,12);
           for(let k=-3;k<=3;k++)d.box(u+j*1.081,Y+1.143,v+k*.21,1.71,.067,.089,alloy);
         }
         h.led(u,Y+.731,v+1.786,3.947,.075,.087,tint,.81)
       }
    }
    model({h,q,d,g,basis,bulb,work,masonry});
    for(const [part,label,range,glass]of [[h,'',Infinity],[q,' · bays',171],[g,' · glazing',126,true],[d,' · close',81]]){
       if(!part.f.length)continue;
       // Freeze positions into world space. This lets the renderer use
       // separate bounds for the glazing and small metalwork.
       for(let j=0;j<part.v.length;j+=3){
         const u=part.v[j];part.v[j]=x+s*part.v[j+2];part.v[j+1]+=2.148;part.v[j+2]=z-s*u
       }
       work.add(part,name+label,range,{glass})
    }
  }
  address(-228.843,-420.244,1,'Nocturne',nocturne);
  address(-45.174,-420.536,-1,'Lantern',lantern);
}

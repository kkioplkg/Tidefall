// These rooms are viewed through the two front windows, from outside.
// Heights are measured from the sill. The counter, lamp and wall occupy
// different depth planes even when the rest of the house is simplified.
import {wood,bronze,porcelain,cloth,gypsum} from './mesh.js';
import {brass,ink,paper,oak} from './streetkit.js';
import {pear,fruit,linen,rosette,frameGreen} from './tender.js';

const terra=0xaa5238,pine=0x416055;
export function eveningRoom(q,kitchen,hours){
 const back=kitchen?0xe1bc8b:0xe6cfab;
 q.box(0,.747,-2.46,3.21,3.045,.109,back,gypsum);
 for(let s of [-1,1]){
    q.box(s*1.58,.752,-1.396,.099,3.018,2.19,back,gypsum);
    q.box(0,.764+s*1.473,-1.35,3.21,.139,2.164,linen,gypsum)
 }
 const x=kitchen?-.297:.357,h=kitchen?1.301:.921,z=kitchen?-1.05:-1.494;
 q.light(x,h-.066,z,kitchen?4.37:3.169,kitchen?2.872:2.329,kitchen?0xffca86:0xffac6b,hours);
 q.post(x,h,z,2.201-h,.016,ink,bronze,8);
 q.post(x,h+.024,z,.181,.236,kitchen?pine:terra,wood,16,.091);
 q.bulb(x,h,z,.306,.039,.288,hours,0xffd590,q.shell,1.316);
 q.bulb(x,h-.039,z,.088,.119,.087,hours,0xffebc9);
 if(kitchen){
    q.trim(0,-.261,-1.977,2.921,.864,.703,pine,wood);
    q.box(0,.196,-1.962,2.996,.087,.752,0xbd8954,wood);
    for(let j=-2;j<=2;j++){
       q.trim(.575*j,-.241,-1.619,.552,.748,.055,frameGreen,wood);
       q.bit(.575*j,-.01,-1.556,.211,.027,.08,brass,bronze)
    }
    q.trim(0,.87,-2.194,2.936,.067,.332,oak,wood);
    for(let j=-4;j<5;j++){
       const y=.188+.072*Math.cos(2.917*j);
       q.post(j*.252,.9,-2.189,y,.082,j%2?paper:terra,porcelain);
       q.post(j*.252,.902+y,-2.189,.024,.087,oak,wood);
       q.bit(j*.252,1.002,-2.102,.081,.049,.011,j%2?pine:paper,cloth)
    }
    for(let j=0;j<7;j++)q.post(.571,.242+j*.027,-1.911,.027,.14,paper,porcelain,13,.155);
    q.post(-.137,.232,-1.792,.154,.117,terra,porcelain,12,.146);
    rosette(q,-.137,.391,-1.792,.313,2.8);
    // Pears set out to ripen on a striped tea towel.
    q.trim(-.036,.181,-.681,1.11,.082,.563,0x976242,wood);
    q.trim(-.158,.228,-.681,.391,.012,.531,paper,cloth);
    for(let s of [-1,1])q.bit(-.158+s*.104,.236,-.68,.019,.01,.499,pine,cloth);
    for(let j=0;j<3;j++)fruit(q,-.315+j*.126,.293,-.594-.099*(j%2),.068,pear)
 }else{
    q.box(.41,-.023,-1.571,1.617,.104,.876,0x975a35,wood);
    for(let s of [-1,1]){
       q.trim(.369+s*.615,-.349,-1.396,.079,.674,.081,oak,wood);
       for(let j=0;j<4;j++)q.trim(.37+s*.874,-.036,-1.497+(j-1.5)*.132,.058,.668,.058,oak,wood);
       q.trim(.37+s*.874,.261,-1.497,.069,.097,.532,oak,wood)
    }
    q.trim(.087,.88,-2.376,1.172,.718,.081,0x78452e,wood);
    q.trim(.087,.88,-2.323,1.08,.642,.026,linen,cloth);
    q.trim(.087,.88,-2.296,.94,.572,.019,0x91aab0,cloth);
    q.trim(.087,.719,-2.275,.941,.25,.023,0x59725e,cloth);
    q.line([-.103,.951,-2.28],[-.103,.951,-2.247],.118,0xffda7d,cloth,21);
    q.post(-.137,.03,-1.474,.192,.072,0x809986,porcelain,12,.039);
    for(let j=-2;j<=2;j++){
       const y=.456+.059*Math.cos(2.171*j);
       q.line([-.137,.21,-1.474],[-.137+.072*j,y,-1.487],.007,pine,cloth);
       q.post(-.137+.072*j,y,-1.487,.066,.057,j%3?0xd78d33:linen,cloth,6,.046)
    }
    for(let j=0;j<3;j++)q.bit(.443,.053+.059*j,-1.307,.319,.056,.299,j%2?terra:paper,cloth,.114*j)
 }
}

// A lined bay can be read in daylight. The light is on one side, so
// neighbouring rooms never look like a row of identical orange panels.
export function quietRoom(q,w,h,hours,seed){
 const s=seed%2===0?1:-1,n=(seed%4)*.016;
 q.box(0,h*.5,-.416,w+.012,h,.054,seed%2?0xb99a79:0x8e8378,gypsum);
 q.trim(0,h*.367,-.339,w,.058,.113,0x6d4f37,wood);
 for(let i=0;i<4;i++)q.bit(s*(.023+.066*i),h*.365+.141,-.327,.058,.177+.043*(i%3),.097,
    [0x86633c,paper,0x557276,terra][i],wood);
 if(!hours)return;
 q.bulb(-s*.117,h*.579,-.379,w*.52,h*.716,.01,hours,0xffc187,q.shell,.026+n);
 q.bulb(-s*.167,h*.634,-.305,.133,.112,.04,hours,0xffd698,q.detail,.441);
 q.trim(-s*.167,h*.643+.083,-.304,.221,.053,.051,0x936238,wood)
}

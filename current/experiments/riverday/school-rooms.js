// Elm School. Three working bays have a real recess, a glazed opening,
// a floor and a rear wall. Their depth reads from along the pavement.
import {brick,cloth,gypsum,wood,bronze} from './mesh.js';
import {brass,ink,paper} from './streetkit.js';
import {ellipsoid} from '../highline/detail.js';

const {sin,cos,PI}=Math;
const pine=0x365745,cream=0xe6d4ac,oak=0xa0683d,walnut=0x76452d;
const red=0xb44833,blue=0x31718a,green=0x638b55,sun=0xf7bf57;
const covers=[red,pine,blue,green,cream,sun,walnut];

export const studios=[-1,1,2];
export function schoolWalls(q){
 // Fill the back and upper floors, then insert the piers between the
 // three open bays. The original block and flight outline stay intact.
 const brickwork=0xb26444;
 q.box(0,5.446,0,43.61,4.026,14.31,brickwork,brick);
 q.box(0,1.71,-2.507,43.61,3.46,9.296,brickwork,brick);
 const front=(l,r,y,h)=>q.box((l+r)*.5,y,4.648,r-l,h,5.014,brickwork,brick);
 let start=-21.805;
 for(let j of studios){
    const x=j*3.934;
    front(start,x-1.818,1.71,3.46);
    q.box(x,.247,7.034,3.636,.534,.242,brickwork,brick);
    q.box(x,3.237,7.034,3.636,.41,.242,brickwork,brick);
    start=x+1.818
 }
 front(start,21.805,1.71,3.46)
}
function books(q,x,h,z,n,idx){
 for(let k=0;k<n;k++){
    const y=.209+.073*cos(6.997*k+idx),v=x+.072*k;
    q.bit(v,h+y*.5,z,.068,y,.179,covers[(k+idx)%7],wood);
    q.bit(v,h+.06,z+.091,.046,.015,.007,paper)
 }
}
function desk(q,id){
 for(let s of [-1,1]){
    for(let x of [-.394,.394])q.bit(x,.356,.219*s,.042,.704,.043,pine,49);
    q.bit(s*.394,.338,0,.042,.039,.421,pine,49);
    for(let z of [.398,.741])q.bit(s*.161,.197,z,.034,.399,.036,walnut,wood);
    q.bit(.153*s,.546,.748,.037,.368,.029,walnut,wood)
 }
 q.trim(0,.708,0,.944,.057,.596,oak,wood);
 q.trim(0,.607,.021,.824,.129,.457,walnut,wood);
 q.trim(0,.401,.564,.414,.049,.395,oak,wood);
 q.trim(0,.699,.742,.393,.158,.042,covers[id%4],wood);
 const exercise=q.sub(.108,.047,.174*sin(id*3));
 exercise.bit(0,.745,0,.299,.019,.198,covers[id%6],cloth);
 exercise.bit(0,.758,.006,.284,.014,.181,paper,gypsum);
 exercise.bit(.108,.773,0,.012,.009,.173,sun,wood);
 if(id%3===0)return;
 q.post(-.272,.735,-.105,.122,.047,covers[(id+2)%7],49,10,.053,q.tiny);
 for(let k=1;k<=4;k++)q.line([-.272,.811,-.105],[-.272+.054*cos(k*3.7),.93+.037*sin(k),-.105+.041*sin(k*3.7)],
    .007,covers[(id+k)%7],wood,6,.004,q.tiny)
}
function chart(q,j){
 q.trim(0,1.729,-4.893,3.108,1.694,.081,oak,wood);
 q.trim(0,1.729,-4.845,3.014,1.588,.026,j===2?0x283e53:pine,wood);
 q.trim(0,.912,-4.814,3.177,.036,.148,walnut,wood);
 if(j!==2){
    // From a pressed leaf to the jar club's short recipe.
    for(let s of [-1,1]){
       const centre=.719*s,z=-4.823;
       if(j===1){
          for(let x of [-.22,.22])q.line([centre+x,1.27,z],[centre+x,2.074,z],.011,cream);
          for(let y of [1.271,2.071,2.138])q.bit(centre,y,z,.45,.021,.017,paper);
          for(let k=0;k<5;k++)ellipsoid(q.tiny,...q.pt(centre+.123*cos(k*2.39),1.424+.09*k,z+.01),
             .074,.074,k%2===0?0xf6935f:sun,cloth)
       }else{
          q.line([centre,1.223,z],[centre,2.239,z],.012,paper);
          for(let k=0;k<6;k++){
             const y=1.429+.111*k,x=(k%2?.24:-.24)*(1-.059*k);
             q.line([centre,y,z],[centre+x,y+.147,z],.064,0x95c498,cloth,8,.001)
          }
       }
    }
    q.bit(0,1.721,-4.819,.511,.024,.016,paper);
    for(let s of [-1,1])q.line([.277,1.721,-4.819],[.137,1.721+.114*s,-4.819],.015,paper);
    return
 }
 // The class laid out the orbit and its two observation dates in chalk.
 const pt=(k,r)=>[-.309+r*cos(k*PI/18),1.728+r*(.321*sin(k*PI/18)+.223*cos(k*PI/18)),-4.82];
 for(let r of [.42,.93]){
    for(let i=0;i<36;i++)q.line(pt(i,r),pt(i+1,r),.009,paper,cloth,4);
    ellipsoid(q.tiny,...q.pt(...pt(j*3,r)),.066,.066,r>.8?0x98cdd2:sun,cloth)
 }
 ellipsoid(q.tiny,...q.pt(-.309,1.728,-4.825),.123,.123,cream,cloth);
 for(let k=0;k<4;k++)q.bit(.978,2.102-.113*k,-4.819,.486+.128*sin(j+k),.017,.014,paper,cloth)
}
function clipping(q,x,h,r,k,j){
 const g=q.tiny,z=.063;
 const c=covers[(k+j+9)%7],v=(dx,dy,dz=0)=>q.pt(x+dx*r,h+dy*r,z+dz);
 if(j===1){
    // Folded paper swallows, two creases and a trailing tail.
    for(let s of [-1,1]){
       const a=v(0,.336,.017),b=v(0,-.298,.016);
       g.polygon([a,v(.641*s,.187),v(s,.659),b],s>0?c:cream,cloth);
       g.polygon([a,b,v(.386*s,-.714)],s>0?paper:c,cloth)
    }
 }else if(j===-1){
    // The pressed leaves are pinned between the sill and the sunlight.
    for(let s of [-1,1])g.polygon([v(0,-.921),v(.522*s,-.2,.013),
       v(.512*s,.375,.011),v(.06,1),v(0,.147,.022)],s>0?green:sun,cloth);
    q.line([x,h-r*1.379,z],[x,h+r*.728,z+.019],.007,pine,wood,5,.007,g)
 }else{
    for(let t=0;t<8;t++){
       const p=t*PI/4;
       g.polygon([v(0,0,.008),v(.379*cos(p-.3927),.379*sin(p-.3927)),
          v(cos(p),sin(p)),v(.379*cos(p+.3927),.379*sin(p+.3927))],t%2?sun:cream,cloth)
    }
 }
}
function display(q,j){
 const sill=q.sub(0,-.143,0,.672);
 // Terracotta pots for the seedlings. A little orrery by the raised blind.
 if(j===-1){
    for(const x of [-1.171,-.416,.296,1.142]){
       sill.post(x,0,0,.166,.082,red,brick,12,.117);
       sill.post(x,.145,0,.04,.124,oak,wood);
       for(let k=1;k<=7;k++){
          const a=4.263*k+3.14*x;
          sill.line([x,.174,0],[x+.154*sin(a),.491+.184*cos(k*1.92+x),.117*cos(a)],.041,green,cloth,6,.002)
       }
    }
 }else if(j===1){
    for(let k=0;k<3;k++){
       const x=.278+.35*k,h=.214+.099*k;
       sill.post(x,.014,0,h,.117,k===2?red:0xc2672b,49,14,.113);
       sill.post(x,.011+h,0,.034,.13,cream,cloth,14,.121);
       sill.post(x,.001+h,0,.02,.127,green,cloth,14,.127);
       sill.bit(x,.12, .113,.14,.082,.011,paper)
    }
    books(sill,-1.294,0,-.01,6,j)
 }else{
    books(sill,-1.316,0,-.01,7,j);
    const u=.43;
    sill.post(u,0,0,.05,.139,walnut,wood);
    sill.line([u-.031,.034,0],[u+.068,.607,0],.011,brass,bronze,6);
    ellipsoid(q.detail,...sill.pt(u,.341,0),.196,.196,j===1?blue:0xda8843,cloth,16,10);
    for(let k=0;k<24;k++){
       const ring=i=>[u+.243*cos(i*PI/12),.341+.091*sin(i*PI/12)+.041*cos(i*PI/12),.235*sin(i*PI/12)];
       sill.line(ring(k),ring(k+1),.011,brass,bronze,6)
    }
 }
 for(let k=0;k<4;k++){
    const x=-1.199+.802*k,h=1.703+.287*cos(k*2.324+j);
    q.line([x,2.637,.068],[x,h+.091,.068],.004,cream,cloth,4,.004,q.tiny);
    clipping(q,x,h,.132+.038*sin(k+j),k,j)
 }
}
export function classroom(q,j){
 const lining=j===2?0xa8c4ba:j===1?0xf5c48d:0xe3d3ad;
 const colour=j===-1?pine:j===1?0x854431:0x416476;
 q.trim(0,.036,-2.518,3.632,.067,4.931,oak,wood);
 for(let i=0;i<8;i++)q.bit(0,.071,-.427-.583*i,3.598,.004,.008,walnut,wood);
 q.trim(0,3.339,-2.518,3.634,.096,4.946,cream,gypsum);
 q.trim(0,1.671,-4.973,3.635,3.341,.087,lining,gypsum);
 for(let s of [-1,1]){
    q.trim(s*1.784,1.673,-2.519,.087,3.34,5.041,lining,gypsum);
    q.trim(s*1.732,.479,-2.519,.043,.908,5.041,colour,wood);
    q.trim(s*1.71,.95,-2.519,.076,.061,5.041,oak,wood);
    q.box(s*1.713,1.765,.022,.215,2.626,.298,cream,4);
 }
 for(let y of [.548,2.989])q.box(0,y,.026,3.61,.197,.284,cream,4);
 q.trim(0,.636,-.131,3.341,.072,.626,oak,wood);
 const notice=q.sub(j<0?1.714:-1.714,-2.956,j<0?-PI*.5:PI*.5);
 notice.trim(0,1.987,0,2.546,1.248,.047,oak,wood);
 for(let k=0;k<4;k++){
    const x=-.88+.591*k,y=1.978+.084*cos(k*2+j);
    notice.bit(x,y,.029,.463,.73,.01,k===2?0xd7ddce:paper);
    notice.bit(x,y+.121,.039,.369,.302,.014,covers[(k+4+j)%7],cloth);
    for(let n=0;n<3;n++)notice.bit(x,y-.096-n*.071,.043,.331+.048*sin(k+n),.018,.012,walnut)
 }
 q.pane(0,.613,.138,3.244,2.296);
 const shade=.253+.12*j;
 q.trim(0,2.894-shade*.5,.011,3.151,shade,.032,j===1?cream:lining,cloth);
 q.trim(0,2.889-shade,.011,3.185,.031,.061,oak,wood);
 chart(q,j);
 for(let k=0;k<2;k++)for(let s of [-1,1])
    desk(q.sub(s*.686,-1.287-1.708*k,.047*sin(4*k+s+j)),3*j+6+2*k+s);
 display(q,j);
 // A late reading room and the jar club's craft tables. Never light a
 // whole row of panes. The lamps are physically behind the glass.
 const hours=j===1?[15.5,20.5]:j===-1?[17.167,19.917]:[7.417,16.25];
 for(let z of [-1.288,-3.427]){
    for(let s of [-1,1])q.line([s*.463,3.332,z],[s*.463,2.941,z],.009,ink,49);
    q.trim(0,2.952,z,1.447,.091,.342,pine,wood);
    q.bulb(0,2.9,z,1.389,.039,.304,hours,0xffdb92)
 }
 q.light(.078,2.763,-1.644,7.64,4.315,0xffcd82,hours,true)
}

import {metal,timber,concrete,ink,ivory,silver,brass,copper,either} from './north-engine.js';
import {crew,produce} from './line-twelve.js';

const {sin,cos}=Math;
const ochre=0xf48b30,red=0xbc4523,lapis=0x187dc4,mint=0x66e8ce,linen=0xffefcb;
const benchV=-3.548,benchY=1.006;
export const warmerX=.817,bowlX=1.018,bowlV=-3.735,bowlFloor=benchY+.012;

// Two different cloths get reused along the counter and the folding
// shelf. Cut the surface into folds, including the return over the lip.
// The irregular hem makes it possible to see which cloth is hanging
// even when the counter is foreshortened at shoulder height.
function towel(h,x,y,v,width,drop,work,small){
 const dark=work?red:lapis,bright=work?ochre:mint;
 const start=small?.022:.363;
 const edge=(u,k)=>{
    const w=u/width,f=sin(w*28.4+(small?.755:-1.83)),lift=.006*f-.017*cos(w*5.18+(work?.923:-.645));
    const z=.012+.005*f;
    return [
      [u,.002,-start],[u,.002,.0025],[u,-.006,.006],
      [u,-drop*.34,z*.758],[u,-drop+lift+.059,z*.94],[u,-drop+lift+.046,z],
      [u,-drop+lift+.034,z],[u,-drop+lift+.029,z],[u,-drop+lift,z-.0025]
    ][k]
 };
 const colors=work?[ochre,ochre,ochre,ochre,red,linen,red,ochre]:
     [lapis,lapis,lapis,lapis,mint,lapis,linen,lapis];
 const n=15;
 h.place(x,y,v,0,()=>{
   for(let i=0;i<n;i++){
      const u=(i/n-.5)*width,a=u+width/n;
      for(let k=0;k<colors.length;k++){
        const shade=work?(i===1||i===n-2):(i<2||i>=n-2);
        h.plane(edge(u,k),edge(a,k),edge(a,k+1),edge(u,k+1),
           k<4&&shade?(work?dark:bright):colors[k],concrete)
      }
   }
   if(small){
      // Stitches face the aisle. The split rim and two leaves still
      // read from opposite sides of the counter under the blue lights.
      const point=(u,H)=>[u,-.066+H,.018+.004*sin(u*28.4/width+.755)];
      for(const e of either){
         if(work){
            const p=(a,r)=>point(e*r*cos(a),r*sin(a));
            for(let i=-2;i<2;i++){
               const k=i*.583;
               h.plane(p(k,.041),p(k+.583,.041),p(k+.583,.025),p(k,.025),linen,concrete)
            }
         }else{
            const pin=(u,h)=>point(u*e,h);
            h.plane(pin(.004,-.017),pin(.011,.009),pin(.053,.027),pin(.034,-.01),mint,concrete);
            h.plane(pin(0,-.037),pin(0,-.021),pin(.036,.008),pin(.016,-.019),linen,concrete)
         }
      }
   }
 })
}

function straps(h,link){
 // A repair roll is opened on the bench, each loose half pinned to
 // the lining. This keeps the work clear of the moving winding key.
 h.box(0,.017,0,.316,.031,.281,copper,timber);
 h.box(0,.038,0,.303,.016,.262,red,concrete);
 h.box(0,.192,-.057,.303,.319,.038,ochre,concrete);
 h.box(0,.2,-.035,.261,.273,.009,0x163f46,concrete);
 h.cylinder(0,.355,-.057,.026,.322,red,concrete,9,'x');
 for(const e of either){
    h.trim([e*.132,.066,-.133],[e*.132,.286,-.067],.015,brass);
    h.disk(e*.062,.309,-.017,.01,.027,silver,metal,8);
    // Lay the link mesh along the front of the case, clasp down.
    const from=h.v.length;
    link(h);
    for(let j=from;j<h.v.length;j+=3){
       const [x,y,z]=[h.v[j],h.v[j+1],h.v[j+2]];
       h.v[j]=e*.062-z;h.v[j+1]=.302-x;h.v[j+2]=y-.03
    }
    h.band(e*.062,.292,-.01,.012,.017,.013,ivory,metal,9);
    if(e===1){
      for(let j=0;j<4;j++)h.disk(e*.062,.245-.026*j,.008,.006,.004,ink,metal,7)
    }else{
      h.box(e*.062,.136,.009,.089,.013,.014,silver);
      h.box(e*.062,.189,.009,.089,.013,.014,silver);
      for(const d of either)h.box(e*.062+d*.04,.164,.009,.01,.049,.014,silver);
      h.box(e*.062,.178,.021,.008,.032,.006,ivory)
    }
 }
 h.box(0,.056,.063,.248,.026,.094,ink);
 for(let i=0;i<4;i++){
    const x=(i-1.5)*.049;
    h.trim([x-.013,.07,.051],[x+.01,.072,.089],.006,silver);
    h.sphere(x-.013,.073,.051,.006,ivory,metal,6)
 }
}

function hotPlate(h,bowl){
 // When the vegetables get here first, Byron reheats the cold soup.
 h.cylinder(0,.004,0,.158,.008,0x714931,concrete,18);
 h.cylinder(0,.047,0,.151,.083,ink,metal,18);
 h.cylinder(0,.058,0,.152,.015,brass,metal,18);
 h.cylinder(0,.097,0,.126,.021,0x803d33,metal,18);
 h.disk(0,.052,.149,.029,.033,silver,metal,10);
 h.lamp(-.056,.056,.142,.022,.01,.013,0xff8053,1.29);
 bowl(h,0,.108,0,.146,0x388bc2);
 h.trim([0,.211,-.061],[.105,.348,-.101],.017,ivory);
 h.trim([.079,.319,-.092],[.105,.348,-.101],.027,brass)
}

function bread(h){
 // The little bakery bag and crumbs remain here after sharing the
 // first loaf. The existing birthday delivery uses the other end.
 const paper=0xc87843,inside=0x8b432a;
 h.box(0,.019,0,.298,.034,.256,paper,concrete);
 h.box(0,.046,0,.287,.023,.245,inside,concrete);
 h.box(0,.101,0,.244,.088,.183,0xffbd64,concrete);
 for(const e of either){
   h.box(e*.135,.124,0,.017,.177,.233,paper,concrete);
   h.box(0,.121,e*.11,.271,.161,.014,paper,concrete);
   h.box(0,.169,e*.111,.303,.046,.024,0xffc973,concrete);
   h.trim([e*.134,.196,-.116],[e*.134,.196,.116],.029,0xdb9953,concrete)
 }
 h.disk(0,.103,.122,.043,.012,red,concrete,14);
 for(let j=0;j<3;j++){
    const k=j-1;
    h.profile(.016*k,.105,.131,.009,.042,.006,linen,metal,0)
 }
 h.sphere(0,.254,-.018,.123,0xb75929,timber,14,.913,.655);
 h.disk(0,.253,.024,.113,.085,0xca6529,timber,14);
 h.disk(0,.253,.07,.097,.011,0xffd78b,concrete,14);
 for(const e of either)h.trim([-.069,.336,.036*e-.016],[.019,.364,.036*e+.012],.014,0xffbe6b,concrete);
 for(let j=0;j<7;j++){
   const a=2.651*j,r=.017+j*.009;
   h.disk(r*cos(a),.253+r*sin(a),.076,.007,.004,0xd88741,timber,6)
 }
 for(const [u,v,r] of [[-.124,.141,.006],[-.082,.147,.01],[-.063,.162,.005],[.045,.157,.007],[.112,.149,.009]])
   h.sphere(u,.003+r*.76,v,r,linen,concrete,5,.781)
}

function cloth(h,west,work){
 const x=west?warmerX:bowlX;
 towel(h,x,benchY,benchV,west?.343:.406,west?.172:.214,work,false);
 // The place settings and the spoon paths all stay behind this edge.
 towel(h,3.81,.798,-3.308,.236,.142,work,true)
}

export function firstDelivery({build,west},bowl,link){
 const work=build('first service · crew',h=>{
    cloth(h,west,true);
    if(west)h.place(warmerX,benchY+.003,-3.745,0,()=>straps(h,link));
    else h.place(bowlX,benchY+.003,bowlV,0,()=>bread(h))
 });
 const garden=build('first service · produce',h=>{
    cloth(h,west,false);
    if(west)h.place(warmerX,benchY+.003,-3.745,0,()=>hotPlate(h,bowl));
    else h.cylinder(bowlX,benchY+.007,bowlV,.172,.01,0x275174,concrete,20)
 });
 return q=>{
   work.visible=q.first===crew&&q.one>.132;
   garden.visible=q.first===produce&&q.one>.298
 }
}

import {METAL,WOOD,GLAZE,LAMP,WEAVE,LEAF,CLOTH,MESH,VENT,ROTOR,CANE} from './stoops-kit.js';

const metal=0x606876,black=0x171728,brass=0xb67a4d,ash=0x96919a,
  ceramic=0xe1bca0,walnut=0x764337,coal=0x232232,teal=0x345766;
const bulb=[1.21,.69,.288],blue=[.16,.452,.63],flame=[1.15,.256,.124];
const tau=Math.PI*2,both=[-1,1];

export function plant(h,x,y,z,r,c=walnut,kind=0){
  const {lathe,q,rand,detail,rod}=h;
  const H=1.59*r;
  lathe(x,y,z,[[0,0],[.01,.69*r],[H*.77,.92*r],[H*.79,r],[H,r],[H,.78*r]],c,GLAZE,9);
  lathe(x,y,z,[[H-.027,.9*r],[H-.027,0]],black,0,8);
  const colors=kind===2?[0x8a6531,0xd68131,0x7e883d,0x7d6931]:
    kind===1?[0x2e6a61,0x36755b,0x65966a,0x6d955e]:[0x4e773f,0x3f6d51,0x658958,0x7d9b4d];
  const top=y+H;
  detail(1,()=>{
    for(let j=0;j<15;j++){
      const a=j*2.394+.27*rand(),v=Math.cos(a),w=Math.sin(a);
      const len=r*(j<9?1.4+.9*rand():.45+.52*rand()),height=r*(1.28+rand()*1.1+(j>8?.61:0));
      const sx=x+v*.36*r,sz=z+w*.36*r;
      const at=(t,s,yy)=>[sx+v*t*len-w*s*r*.39,top+height*yy,sz+w*t*len+v*s*r*.39];
      const stem=at(0,0,-.05),tip=at(1,0,(j>=9?.91:.28)+rand()*.29),
        L=at(.51,-1,.597),R=at(.51,1,.597),C=at(.46,0,.672);
      const k=colors[j%4];
      q(stem,R,tip,C,k,LEAF);q(stem,C,tip,L,k,LEAF);
    }
    if(kind===1)for(let j=0;j<3;j++){
      const n=5+j*2;
      let last=[x,top,z];
      for(let i=0;i<=n;i++){
        const point=[x+r*(j-.9)+Math.sin(i+j)*.046,top-r*i*.51,z+r*1.18+.042*Math.cos(i)];
        rod(last,point,.007,0x456553,LEAF,3);
        last=point;
        const [u,v,w]=point,s=i%2?1:-1;
        q(point,[u+.071*s,v-.027,w+.014],[u+.122*s,v-.128,w-.011],[u+.02*s,v-.111,w+.022],colors[(j+i)%4],LEAF);
      }
    }
  });
}

export function hanging(h,x,y,z,r,lamp=false){
  const {rod,lathe,detail}=h;
  rod([x,y,z],[x,y-.46,z],.011,black,METAL);
  if(lamp){
    const p=y-.46-r*1.26;
    lathe(x,p,z,[[-1,.331],[-.91,.65],[-.52,.924],[0,1],[.62,.925],[.89,.64],[1,.36]].map(([a,b])=>[r*1.28*a,r*b]),[.98,.369,.168],LAMP,12);
    for(const s of both)lathe(x,p+s*r*1.24,z,[[-.032,0],[-.026,.5*r],[.034,.5*r],[.038,0]],brass);
    detail(1,()=>{
      for(let j=-3;j<=3;j++){
        const a=Math.cos(.31*j)*r;
        lathe(x,p+r*.309*j,z,[[0,a+.017],[.013,a+.017]],walnut,METAL,12);
      }
    });
    h.lamp(x,p,z,flame,.53,2.2);
  }else{
    for(let j=0;j<3;j++){
      const a=j*tau/3;
      rod([x,y-.46,z],[x+Math.sin(a)*r,y-1.42,z+Math.cos(a)*r],.009,brass);
    }
    plant(h,x,y-1.46,z,r,0x936149,1);
  }
}

export function festoon(h,x,y,d,w,n){
  const {rod,lathe,lamp}=h;
  let a;
  for(let i=0;i<=n;i++){
    const t=i/n;
    const p=[x+w*(t-.5),y-1.116*t*(1.-t),d];
    if(i===0||i===n)rod(p,[p[0],y+.142,d],.013,brass);
    if(a)rod(a,p,.011,black);
    a=p;
    if(i&&i<n){
      const [X,Y]=p;
      rod(p,[X,Y-.135,d],.017,brass);
      lathe(X,Y-.151,d,[[-.077,0],[-.048,.047],[.022,.053],[.045,0]],i%3?bulb:[.993,.39,.215],LAMP,6);
      if(i%2)lamp(X,Y-.15,d,bulb,.16,4);
    }
  }
}

export function washing(h,x,y,d,w,style=0){
  const {box,rod,skin,detail}=h;
  for(const s of both){
    const u=x+s*w*.5;
    rod([u,y,.21],[u,y,d+.06],.034,metal);
    rod([u,y-.46,.2],[u,y,d-.17],.017,brass);
  }
  const at=t=>[x+w*(t-.5),y-.87*t*(1-t),d];
  for(let i=1;i<=14;i++)rod(at((i-1)/14),at(i/14),.012,coal);
  // Bind the wind weights to distance from each peg. A narrow centre
  // notch and sleeves distinguish the shirts from the towels and slacks.
  const garments=style===0?[[.14,.69,.89,0xc8b89f,1],[.369,.72,1.15,0x485b7b,2],[.615,.9,.92,0xb65547,1],[.843,.67,1.23,0xb5b7a5,0]]:
    style===1?[[.11,.59,1.2,0x886b91,0],[.324,.92,.86,0xe1c7a2,1],[.581,.81,.87,0x2a3b56,1],[.8,.56,1.212,0x8e6f61,2]]:
      [[.14,.68,.95,0x226764,0],[.39,.81,1.16,0xb1a89a,0],[.665,.89,.84,0x779ead,1],[.881,.53,1.21,0x694546,2]];
  for(const [pct,width,height,c,form] of garments){
    const [u,v]=at(pct);
    for(const s of both)box(u+.282*s*width,v,d+.019,.051,.124,.034,brass,METAL);
    const point=(a,t)=>[u+a*width+.043*t,v-t*height-.047*(.31-a*a),d+.057*Math.sin(a*14+pct*27)*(.57+.43*t)+.079*t];
    const sheet=(params,col)=>skin(params.map(([t,l,r])=>Array.from({length:7},(_,k)=>point(l+(r-l)*k/6,t))),col,CLOTH);
    if(form===1){
      sheet([[1,-.31,.31],[.64,-.289,.292],[.36,-.3,.29],[.36,-.49,.49],[.126,-.5,.5],[.024,-.315,.315]],c);
      detail(2,()=>box(u,v-.071,d+.055,.116,.055,.019,walnut,WEAVE));
    }else if(form===2){
      for(const s of both)sheet([[1,.049*s,.333*s],[.38,.023*s,.34*s],[.268,0,.369*s],[.018,0,.344*s]],c);
    }else sheet([[1,-.493,.493],[.73,-.491,.491],[.22,-.5,.5],[.014,-.5,.5]],c);
  }
}

export function armchair(h,x,y,z,c){
  const {box,rod}=h;
  box(x,y+.402,z,.69,.097,.576,coal);
  box(x,y+.49,z,.706,.136,.607,c,WEAVE);
  box(x,y+.796,z-.232,.746,.514,.131,c,CANE);
  for(const s of both){
    box(x+.352*s,y+.675,z,.079,.048,.573,walnut,WOOD);
    for(const j of both)rod([x+s*.362,y,z+j*.278],[x+s*.323,y+.679,z+j*.215],.023,brass);
  }
}

export function table(h,x,y,d,r=.32){
  const {lathe,rod,box}=h;
  lathe(x,y+.63,d,[[0,0],[0,r],[.064,r],[.064,0]],0xac7146,WOOD,12);
  lathe(x,y,d,[[0,.238],[.036,.215],[.089,.046],[.63,.048]],metal,METAL);
  h.detail(2,()=>{
    box(x-.061,y+.724,d-.042,.203,.048,.239,0x393658,WEAVE);
    box(x-.067,y+.741,d-.042,.188,.012,.221,ceramic);
    lathe(x+.104,y+.694,d+.094,[[0,.054],[.143,.071],[.143,.054],[.117,0]],ceramic,GLAZE,9);
    rod([x+.097,y+.752,d+.093],[x+.192,y+.763,d+.093],.014,ceramic,GLAZE);
  });
}

export function bicycle(h,x,y,z){
  const {lathe,rod,pipe,detail}=h;
  const rear=x-.592,front=x+.592,hub=y+.339;
  for(const u of [rear,front]){
    lathe(u,hub,z,[[-.047,.322],[0,.351],[.047,.322],[.041,.292],[-.041,.292],[-.047,.322]],black,0,20,true);
    lathe(u,hub,z,[[.042,.294],[.044,.271]],ash,METAL,20,true);
    lathe(u,hub,z,[[-.091,.062],[.088,.066],[.088,0]],metal,METAL,7,true);
    detail(2,()=>{
      for(let j=0;j<7;j++){
        const a=Math.sin(tau*j/14)*.295,b=Math.cos(tau*j/14)*.295;
        rod([u+a,hub+b,z],[u-a,hub-b,z],.007,ash,METAL,3);
      }
    });
  }
  const A=[rear,hub,z+.065],B=[x-.15,y+.76,z],C=[x-.086,hub,z+.065],D=[x+.399,y+.77,z];
  pipe([A,B,C,D,B],.026,0xdc773a,GLAZE,6);
  pipe([A,C],.029,metal);
  pipe([[front,hub,z+.067],D,[x+.32,y+1.024,z],[x+.191,y+1.061,z+.137]],.027,metal);
  rod(B,[x-.214,y+.98,z],.027,ash);
  h.box(x-.226,y+.973,z,.285,.084,.139,walnut,WEAVE);
  h.box(x+.441,y+.751,z,.075,.146,.134,bulb,LAMP);
  lathe(C[0],hub,z+.062,[[-.02,.124],[.014,.136],[.033,.121],[.046,.036],[.064,0]],brass,METAL,10,true);
}

export function cat(h,x,y,d){
  const {lathe,q,pipe}=h;
  lathe(x,y,d,[[0,.178],[.155,.206],[.273,.167],[.414,.104],[.457,.132],[.589,.144],[.634,.082],[.646,0]],0x322934,WEAVE,10);
  for(const s of both){
    q([x+s*.138,y+.551,d+.036],[x+s*.118,y+.746,d],[x+s*.028,y+.584,d+.089],null,0x4d3b3e,WEAVE);
    lathe(x+s*.061,y+.55,d+.13,[[0,.016],[.012,0]],bulb,LAMP,5,true);
    lathe(x+s*.061,y,d+.146,[[0,.038],[.024,.042],[.038,0]],ceramic,0,5);
  }
  pipe([[x,y+.091,d],[x-.256,y+.092,d],[x-.312,y+.036,d+.12],[x-.284,y-.162,d+.282],[x-.179,y-.219,d+.29]],.038,0x51404a);
}

export function radio(h,x,y,d){
  const {box,rod,lathe,print}=h;
  box(x,y+.213,d,1.034,.427,.224,0x92654b,WOOD);
  box(x,y+.224,d+.114,.929,.349,.036,coal);
  for(const s of both){
    lathe(x+s*.302,y+.219,d+.148,[[0,.152],[.031,.146],[.032,.125]],brass,METAL,10,true);
    lathe(x+s*.302,y+.219,d+.197,[[0,.125],[0,0]],0x35292e,MESH,11,true);
    rod([x+.456*s,y+.438,d],[x+.598*s,y+.943,d-.071],.011,ash);
  }
  print(x,y+.299,d+.141,.268,.081,0,.82);
  for(let j=-1;j<=1;j++)box(x+j*.074,y+.156,d+.155,.041,.055,.041,j===0?bulb:ash,j===0?LAMP:METAL);
}

export function aerial(h,x,y,d){
  const {rod,box,pipe}=h;
  box(x,y+.074,d,.333,.147,.333,coal);
  rod([x,y,d],[x,y+2.34,d],.031,ash);
  rod([x-.456,y+1.753,d+.003],[x+.518,y+2.314,d],.025,brass);
  for(let i=0;i<5;i++){
    const u=x-.37+i*.207,v=y+1.803+i*.119,w=.39-i*.044;
    rod([u,v,d-w],[u,v,d+w],.016,metal);
  }
  pipe([[x,y+1.74,d],[x+.35,y+1.09,d],[x+.38,y+.374,d],[x+.3,y+.176,d],[x,y+.053,d]],.012,black);
  box(x,y+2.355,d,.055,.077,.051,flame,LAMP);
}

export function scope(h,x,y,z){
  const {rod,lathe}=h;
  const pivot=[x,y+1.061,z];
  for(let j=0;j<3;j++){
    const a=j*tau/3;
    rod(pivot,[x+Math.cos(a)*.42,y,z+Math.sin(a)*.42],.045,walnut);
  }
  lathe(x,y+.955,z,[[0,.118],[.173,.127],[.225,.07],[.287,.068]],brass);
  const beam=i=>[x+i*.713,y+1.268+i*.291,z+i*.594];
  rod(beam(-.61),beam(.554),.11,ceramic,GLAZE,10);
  rod(beam(-.765),beam(-.555),.044,coal,METAL,8);
  for(const j of [-.52,.046,.423])rod(beam(j),beam(j+.089),.124,brass,METAL,10);
  rod(beam(.467),beam(.621),.144,teal,METAL,10);
  rod(beam(.619),beam(.625),.137,blue,LAMP,10);
}

export function unit(h,x,y,d,lampColor=blue){
  const {box,rod,lathe,detail,q,print}=h;
  box(x,y,d-.172,1.34,.819,.392,0x727681,METAL);
  box(x-.372,y,d+.058,.436,.634,.092,coal,VENT);
  box(x+.212,y,d+.055,.726,.714,.07,black);
  box(x-.375,y+.365,d+.046,.302,.036,.016,lampColor,LAMP);
  const u=x+.206,z=d+.083;
  lathe(u,y,z,[[0,.352],[.125,.359],[.132,.328]],ash,METAL,14,true);
  for(const s of both)rod([x+.51*s,y-.424,d],[x+.51*s,y-.837,.02],.031,metal);
  detail(1,()=>{
    const p=(a,r)=>[u+r*Math.cos(a),y+r*Math.sin(a),z+.053];
    for(let j=0;j<8;j++){
      const a=j*tau/8;
      q(p(a,.039),p(a+.31,.039),p(a+.54,.302),p(a,.301),0x7f7772,ROTOR,Array(4).fill([u,y]));
    }
    lathe(u,y,z,[[0,.081],[.139,.079],[.141,0]],metal,METAL,9,true);
    for(let i=-3;i<=3;i++){
      const r=Math.sqrt(.34**2-(i*.083)**2);
      rod([u-r,y+i*.083,z+.123],[u+r,y+i*.083,z+.123],.013,metal);
    }
    print(x-.352,y-.145,d+.131,.343,.091,1,.37);
  });
}

import {BRASS,WOOD,STEEL,LINEN,GRILLE,black,indigo,navy,brass,bronze,honey,ice,
  pearl,wood,TAU,sides,point,off} from './observatory-material.js';
import {frame} from './observatory-layout.js';

export function fern(o,x,y,z,size,c=0x428369){
  const {drum,post,detail,quad}=o;
  const p=(u,h,v)=>[x+u*size,y+h*size,z+v*size];
  drum(x,y+.213*size,z,.276*size,.426*size,indigo,0,STEEL,12,.346*size);
  drum(x,y+.435*size,z,.362*size,.061*size,brass,0,BRASS,12);
  drum(x,y+.478*size,z,.319*size,.032*size,black,0,LINEN,12);
  drum(x,y+.041*size,z,.309*size,.051*size,honey,.321,STEEL,12);
  for(let i=0;i<11;i++){
    const t=i*TAU*.38197+x*1.871,U=Math.sin(t),V=Math.cos(t);
    const reach=.649-i*.033;
    const v=.313+.103*i;
    const lo=.477+.013*i;
    const a=p(0,.441,0),b=p(U*reach*.28,lo+v*.56,V*reach*.28);
    post(a,b,.013*size,0x567648,0,LINEN,.012*size,5);
    function edge(j,side){
      const e=j/5,curve=.5-.5*Math.cos(e*Math.PI);
      const h=lo+v*(.56+.53*e)+.187*Math.sin(e*3.4);
      const r=reach*(.28+.59*curve+.19*e);
      const ridge=Math.sin(Math.PI*e);
      const w=.127*ridge*side+.019*side*(1-e);
      return p(U*r+V*w,h-.066*ridge*Math.abs(side),V*r-U*w);
    }
    for(let j=0;j<5;j++)for(let s of sides){
      quad(edge(j,0),edge(j,s),edge(j+1,s),edge(j+1,0),s===1?c:i%2?0x358369:0x5c9c6d,.054,LINEN);
    }
    if(i%2===0)detail(()=>{
      for(let j=0;j<4;j++)post(edge(j,0),edge(j+1,0),.005*size,0x84aa6d,0,LINEN,.005*size,5);
    });
  }
}
export function bench(o,x,y,z,w,yaw,col=0x965342){
  const {round,box,detail}=o;
  const f=frame([x,z],[Math.cos(yaw),-Math.sin(yaw)]);
  const at=(u,h,s)=>point(f.at(u,s),y+h);
  box(...at(0,.19,0),w-.173,.377,.678,black,0,GRILLE,yaw);
  box(...at(0,.243,0),w+.019,.144,.907,wood,0,WOOD,yaw);
  box(...at(0,.134,.34),w-.261,.029,.042,honey,.834,STEEL,yaw);
  const n=Math.ceil(w/1.17);
  for(let j=0;j<n;j++){
    const u=w*((j+.5)/n-.5);
    round(...at(u,.389,.061),w/n-.009,.161,.785,.068,col,0,LINEN,yaw);
    round(...at(u,.681,-.343),w/n-.033,.769,.226,.094,col,0,LINEN,[-.107,yaw,0,'YXZ']);
  }
  for(const s of sides){
    box(...at(s*(w*.5-.053),.403,.0),.106,.521,.844,wood,0,WOOD,yaw);
    box(...at(s*(w*.5-.053),.667,.0),.119,.04,.846,brass,0,BRASS,yaw);
    if(w>2.69)detail(()=>{
      round(...at(s*(w*.5-.412),.678,-.043),.452,.446,.192,.079,s>0?0xc9824f:0x3b7881,0,
        LINEN,[-.27,yaw,-.259*s,'YXZ']);
    });
  }
}
export function cup(o,x,y,z){
  o.drum(x,y+.076,z,.063,.152,0xdcbf8e,.006,STEEL,12,.078);
  o.drum(x,y+.154,z,.066,.006,0x331618,0,STEEL,12);
  o.hoop(x+.072,y+.08,z,.038,.009,brass,0,BRASS,[0,0,0],14);
}

export function telescope(o,x,y,z,a,pitch,index){
  const {post,drum,box,detail,sign}=o;
  const f=frame([x,z],[Math.cos(a),-Math.sin(a)]);
  const at=(u,h,v)=>point(f.at(u,v),y+h);
  const rise=Math.tan(pitch),h=1.8+rise*.324;
  const focus=(u,s)=>at(u,h+s*rise,s);
  const metal=0x596577;
  // Cast pedestal with a rotatable base and two coaxial trunnions.
  drum(x,y+.064,z,.314,.123,navy,0,STEEL,24);
  drum(x,y+.143,z,.249,.061,brass,0,BRASS,24);
  drum(x,y+.186,z,.199,.059,indigo,0,GRILLE);
  drum(x,y+.723,z,.116,1.057,bronze,0,BRASS,18,.085);
  for(let v of [.237,1.143,1.235])drum(x,y+v,z,.126,.038,brass,0,BRASS,18);
  drum(x,y+1.26,z,.148,.168,black,0,STEEL);
  drum(x,y+1.308,z,.153,.022,index?ice:honey,.976);
  drum(x,y+1.359,z,.138,.112,brass,0,BRASS,18);
  drum(x,y+(1.369+h-.144)*.5,z,.092,h-1.513,inkBlue,0,STEEL,18);
  post(at(-.243,h-.187,0),at(.243,h-.187,0),.061,metal,0,STEEL);
  for(const s of sides){
    post(at(.231*s,h-.21,0),at(.238*s,h-.019,0),.043,bronze,0,BRASS);
    post(at(.148*s,h,0),at(.291*s,h,0),.088,brass,0,BRASS,.082,14);
    post(at(.289*s,h,0),at(.297*s,h,0),.063,inkBlue,0,STEEL,.063,14);
    post(at(.296*s,h,0),at(.306*s,h,0),.03,bronze,0,BRASS);
    const front=t=>focus(s*.143,t),rear=t=>focus(s*.048,t);
    post(front(-.091),front(.206),.117,indigo,0,STEEL,.141,18);
    post(front(.158),front(.249),.142,brass,0,BRASS,.143,18);
    post(front(.241),front(.303),.142,inkBlue,0,STEEL,.14,18);
    post(front(.289),front(.312),.128,0x21708c,.241,STEEL,.123,18);
    post(front(-.089),rear(-.201),.114,metal,0,STEEL,.047,16);
    post(rear(-.249),rear(-.181),.042,brass,0,BRASS,.048,16);
    post(rear(-.312),rear(-.234),.039,black,0,LINEN,.041,16);
    post(rear(-.313),rear(-.309),.028,0x234672,.104,STEEL,.028,16);
    post(rear(-.317),rear(-.312),.011,0x6998ae,.173,STEEL,.011,14);
    post(focus(s*.27,0),at(s*.312,h-.112,-.113),.02,brass);
    post(at(s*.312,h-.104,-.113),at(s*.312,h-.286,-.113),.03,black);
    post(at(s*.312,h-.267,-.113),at(s*.312,h-.302,-.113),.033,brass,0,BRASS);
    detail(()=>{
      for(let j=0;j<5;j++)post(front(.049+j*.018),front(.059+j*.018),.145,bronze,0,BRASS,.144,14);
      for(let j=0;j<13;j++){
        const theta=j*.48332;
        post(at(s*.302,h+.067*Math.sin(theta),.067*Math.cos(theta)),
          at(s*.31,h+.067*Math.sin(theta),.067*Math.cos(theta)),.004,j%3?metal:honey,0,BRASS);
      }
      post(off(rear(-.316),.007,.009,0),off(rear(-.318),.007,.009,0),.004,pearl,1.01);
    });
  }
  post(focus(0,-.136),focus(0,.141),.058,black,0,GRILLE);
  post(focus(0,-.117),focus(0,-.101),.061,brass,0,BRASS);
  box(...at(0,1.031,-.124),.385,.187,.092,bronze,0,BRASS,a);
  sign(f.at(.182,-.175),f.at(-.182,-.175),y+1.031,.166,index?'east':'west',1.083);
  detail(()=>{
    for(let j=0;j<12;j++){
      const angle=TAU*j/12;
      drum(x+.273*Math.cos(angle),y+.133,z+.273*Math.sin(angle),.012,.019,brass,0,BRASS,6);
    }
  });
}
const inkBlue=0x162135;

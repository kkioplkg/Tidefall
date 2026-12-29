// Window identities live on the building, not the camera or the weather.
// Keep the fitted room and its small-scale proxy on exactly the same clock.
export function address(F){
 const a=Math.round(F.x*27.7),b=Math.round(F.z*19.9);
 let h=Math.imul(a,15731)^Math.imul(b,789221);
 h=Math.imul(h^(h>>>13),19349663);
 return (h^(h>>>16))>>>0
}
export function homeHours(rank){
 // Five-minute switches. At blue hour 410/1024 homes have the light on,
 // and 102 keep it into the night. Other households light up near dawn
 // or after supper. A skip in the clock needs no saved window events.
 if(rank<102)return [16.75+(rank%13)/12,1+(rank%31)/12];
 if(rank<410)return [16.5+(rank%31)/12,20.5+(rank%27)/12];
 if(rank<697)return [5.25+(rank%22)/12,7.25+(rank%28)/12];
 return [20+(rank%14)/12,21.6666667+(rank%14)/12]
}
export function windowPlan(block,level,column){
 const seed=(block&1023)+level*309+((block>>>12)&31);
 const rank=(seed+column*599)&1023;
 const kind=((block>>>11)+column*5+level*3)%8;
 const style=[0,1,2,5,4,3,1,2][kind];
 // Kind and rank fit without losing one-integer differences in Float32.
 const code=1024+style*1024+rank;
 return {code,rank,kind,hours:homeHours(rank),mirror:rank%3===1?-1:1}
}
export const trades=['salon','kitchen','study','piano','atelier','table','orchids','tailor'];

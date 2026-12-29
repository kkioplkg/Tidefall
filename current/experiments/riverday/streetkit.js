// Coordinates on a frontage are (metres along the sill, height, metres out).
// The same frame positions a mesh, a lamp, an accessible seat and a visitor.
import {Draw,frame,linear,bronze,wood} from './mesh.js';
import {word} from '../highline/garden/sign.js';
import {road} from './layout.js';
import {thread} from './boulevard.js';

export const scale=Object.freeze({
 person:[1.55,1.85], single:[.90,1], singleH:[2.1,2.3], pair:[1.6,1.8], pairH:[2.3,2.4],
 handle:[1,1.05], transom:[.4,.6], sill:[.45,.6], paneH:[2,2.3], paneW:[0,2.4],
 oldBay:[2.5,4.2], newBay:[3,4.5], sign:[2.7,3], fascia:[.5,.7], letter:[.22,.35],
 blade:[2.5,3.3], projection:[0,.6], hem:[2.3,2.6], awning:[1.2,2], oldEave:[3.2,3.6],
 newEave:[5,5.6], colonnade:[2.8,4], post:[3.2,4.5], oldFloor:[3.6,4], newFloor:[4.5,5],
 oldStorey:[3,3.2], newStorey:[3.6,4], window:[.9,1.4], windowH:[1.5,1.9],
 ledge:[.85,.95], rail:[1.05,1.1], rails:[.11,.13], rise:[.15,.17], tread:[.28,.32],
 seat:[.43,.47], table:[.72,.76], counter:[1.05,1.1], bench:[1.5,1.8],
 lamp:[3.4,4.5], avenue:[6,7], spacing:[3,4], oldWalk:[2.5,4], newWalk:[5,8], service:[1.5,2]
});
export function size(id,t=.5){
 const [a,b]=scale[id];
 return a+(b-a)*Math.min(1,Math.max(0,t))
}
export const ink=0x233738,brass=0xb98b54,oak=0x885330,paper=0xe7dbbe;
export const skins=Object.freeze({
 old:{old:true,masonry:0xd7b990,sill:0x96816b,frame:0x31544d,metal:0xbb8c54,side:0x9a5437,
    soffit:0x855636,shade:0x983e37,accent:0x456454,material:wood},
 city:{old:false,masonry:0xdbc9ac,sill:0xb6ad99,frame:0x3a4547,metal:0xb28b5d,side:0xc9b799,
    soffit:0x8b5f3c,shade:0x226062,accent:0x2b4b58,material:49}
});
export const move=(F,u,v,a=0)=>frame(...F.at(u,v),F.a+a);
export const business=([from,to]=[0,24])=>from===to||to-from===24?1:Math.round(from*12)*300+Math.round(to*12);
export function within(m,[from,to]){
 if(from===to||to-from===24)return true;
 return (m-from*60+1440)%1440<((to-from+24)%24)*60
}
export function building(p,F,tag,skin='city',Y=road+.045){
 const K=typeof skin==='string'?skins[skin]:skin;
 const shell=new Draw(tag+' masonry'),detail=new Draw(tag+' joinery');
 const tiny=new Draw(tag+' personal belongings'),glass=new Draw(tag+' glazing');
 // Merge the object instances for a whole block before uploading them.
 // A separate batch of small objects disappears well before the openings.
 const add=(draw,cut,options)=>p.add(draw,{cut,layer:false,role:'street-'+tag,...options});
 function finish(reach=370){
    add(shell,reach,{layer:true,role:'porticoes'});
    add(detail,Math.min(165,reach),{role:'arcade-trim'});
    add(tiny,54,{cast:false});
    add(glass,Math.min(139,reach),{panel:true,cast:false})
 }
 return {p,F,tag,K,Y,shell,detail,tiny,glass,finish}
}
export function part(set,u=0,v=0,angle=0,y=0){
 const {p,K,shell,detail,tiny,glass}=set;
 const F=move(set.F,u,v,angle),Y=set.Y+y;
 const pt=(x,h,z)=>F.p(x,Y+h,z);
 const makeBox=g=>(x,h,z,w,t,d,c,m=0,a=0)=>F.box(g,x,Y+h,z,w,t,d,c,m,a);
 const box=makeBox(shell),trim=makeBox(detail),bit=makeBox(tiny);
 function post(x,h,z,height,r,c,m=49,n=10,r2=r,g=detail){
    g.stick(...pt(x,h,z),height,r,c,m,n,r2)
 }
 function line(a,b,r,color,m=bronze,n=6,r2=r,g=detail){
    g.pin(pt(...a),pt(...b),r,color,m,n,r2)
 }
 function pane(x,base,z,w,h,c=0x9eaeb4,mat=35){
    glass.face(F.at(x-w*.5,z),F.at(x+w*.5,z),Y+base,Y+base+h,c,mat)
 }
 function light(x,h,z,power=2.9,radius=4,color=0xffca84,hours,hood=false){
    p.streetLights.push([...pt(x,h,z),color,radius,power,1,0,(hood?-1:1)*business(hours)])
 }
 function bulb(x,h,z,w,t,d,hours,c=0xffda9d,g=detail,intensity=1){
    g.box(...pt(x,h,z),w,t,d,linear(c,intensity),60,F.a,business(hours))
 }
 function type(x,h,z,text,height,width,options={}){
    const {g=detail,hours,color=0xffe2b4,metal=false,lit=false,...style}=options;
    word(g,F,x,Y+h,z,text,height,{maxWidth:width,face:color,depth:.016,mat:metal?bronze:wood,...style});
    if(lit)pictureLight(x,h+height+.106,z,Math.min(width,.314*text.length+.25),hours)
 }
 // Enamel and metal reflect light. Only the underside of this hood emits.
 function pictureLight(x,h,z,width,hours){
    const n=Math.max(1,Math.ceil(width/1.86));
    for(let i=0;i<n;i++){
       const u=x+width*((i+.5)/n-.5),w=Math.min(.871,width/n*.61);
       trim(u,h+.031,z+.108,.052,.052,.237,brass,bronze);
       trim(u,h+.014,z+.24,w,.071,.121,ink,49);
       bulb(u,h-.028,z+.216,w*.864,.014,.044,hours,0xffdc95,detail,.511);
       light(u,h-.081,z+.364,8.873,1.527,0xffd998,hours,true)
    }
 }
 function stop(x,z,w,d,label=set.tag,a=0){
    const [i,j]=F.at(x,z),o={x:i,z:j,w,d,a:F.a+a,label};
    p.props.push(o);return o
 }
 function sit(x,z,label,turn=0,tilt=-.09,eye=1.225){
    const [i,j]=F.at(x,z);
    p.sitting.push({id:'seat.'+set.tag+'.'+i.toFixed(2)+'.'+j.toFixed(2),label,x:i,z:j,y:Y+eye,a:F.a+Math.PI+turn,b:tilt,fov:66})
 }
 function story(x,z,label,visit,r=1.89){
    const [i,j]=F.at(x,z);
    const item={id:'street.'+set.tag+'.'+i.toFixed(2)+'.'+j.toFixed(2),label,x:i,z:j,y:Y+1.67,r,visit,local:true};
    (p.stories??=[]).push(item);return item
 }
 const sub=(x,z,a=0,h=0)=>part({...set,F,Y},x,z,a,h);
 return {p,F,Y,K,shell,detail,tiny,glass,box,trim,bit,pt,post,line,pane,light,bulb,type,pictureLight,stop,sit,story,sub}
}
export function neighbour(q,x,z,a,person='reader',options={}){
 const {hours=[7,22],shelter=false,offset=2.19,range=14,focus=.217,fill=1.24,dy=.007,until=.17}=options;
 const present=options.present||((clock)=>within(clock.m,hours)&&(shelter||clock.rain<until));
 const [i,j]=q.F.at(x,z);
 const role={person,present,offset,focus,fill,range,spot:{x:i,z:j,y:q.Y+dy,yaw:q.F.a+a,speed:0,distance:4.89,watch:1}};
 (q.p.neighbours??=[]).push(role);return role
}
export function passer(q,x0,x1,z,person,offset,pace=1.12,hours=[7,22],shelter=false){
 const route=thread([q.F.at(x0,z),q.F.at(x1,z)],false);
 (q.p.neighbours??=[]).push({person,offset,pace,route,a:0,b:route.len,y:q.Y+.006,v:0,width:.065,
    range:14,present:t=>within(t.m,hours)&&(shelter||t.rain<.1)})
}

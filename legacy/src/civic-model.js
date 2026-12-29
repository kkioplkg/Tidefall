import {castAtlas} from './civic-cast.js';
import * as T from 'three';
import {FORUM as Y} from './observatory-layout.js';
import {BRASS,STEEL,GRILLE,FOIL,WOOD,MARBLE,FLUID,navy,black,carbon,ink,steel,bronze,brass,honey,pearl,ice,jade,alloy,indigo,wood,sides,TAU,point} from './observatory-material.js';
import {CX as X,CZ as Z,wash} from './civic-room.js';

function relief(o){
 const {drum,post,box,hoop}=o;
 const stone=0x284351;
 for(const [r,r2,h,H,c,g=0,m=BRASS] of [
   [1.89,1.89,.058,.116,black],[1.891,1.88,.126,.021,honey,.952],[1.832,1.532,.287,.304,stone,0,MARBLE],
   [1.532,1.532,.501,.127,navy],[1.541,1.541,.477,.023,brass,.086],[1.616,1.87,.648,.212,bronze],
   [1.94,1.94,.758,.083,black],[1.969,1.969,.824,.058,brass],[1.932,1.866,.883,.078,ink,0,GRILLE],
   [1.595,1.595,.924,.022,0x126677,.19,FLUID]]){
    drum(X,Y+h,Z,r,H,c,g,m,72,r2)
 }
 for(const [r,y,t,c,g] of [[1.903,.094,.017,brass,0],[1.552,.534,.013,ice,1.07],[1.967,.789,.008,pearl,1.64],
                            [1.824,.924,.009,brass,.24],[1.61,.93,.008,jade,.629],[1.589,.943,.01,pearl,.91]]){
    hoop(X,Y+y,Z,r,t,c,g,BRASS,undefined,88)
 }
 for(let i=0;i<96;i++){
   const a=i*TAU/96;
   const at=(r,h)=>[X+r*Math.sin(a),Y+h,Z+r*Math.cos(a)];
   if(i%2===0){
     post(at(1.875,.144),at(1.547,.458),.034,i%4?bronze:brass,.083,BRASS,.019,4);
     box(...at(1.924,.844),.043,.037,.119,carbon,0,BRASS,a);
   }
   box(...at(1.731,.926),i%4?.014:.023,.008,i%4?.038:.131,i%4?brass:pearl,i%4?.231:.724,BRASS,a)
 }

}
// An object that moves through space rather than a face painted on a disc.
// The engraved lines turn around the axis of the illuminated planet.
const bands=`
 varying vec3 n;
 varying vec3 v;
 uniform float time;
 void main(){
   vec3 p=normalize(n),N=normalize(v);
   float a=atan(p.z,p.x)+time*.045;
   float y=p.y+.043*sin(a*3.+p.y*14.)+.011*sin(13.*a+8.*p.y);
   float band=.5+.5*sin(y*23.+1.43*sin(y*6.2)+.43*sin(y*88.+cos(a*6.+p.y*16.)));
   float wick=.5+.5*sin(y*47.2+2.89*sin(y*19.+.43*sin(a*5.-p.y*13.)));
   vec3 c=mix(vec3(.015,.081,.153),vec3(.176,.617,.674),band*.83+wick*.18);
   c=mix(c,vec3(.917,.655,.352),.397*smoothstep(.63,.97,wick)*(.5+.5*sin(y*8.)));
   float edge=1.-abs(N.z);
   c*=.314+.811*max(0.,dot(N,normalize(vec3(-.86,.51,.74))));
   c+=pow(edge,2.43)*vec3(.43,.864,1.28);
   float grid=1.-smoothstep(.004,.026,abs(sin(p.y*18.85)));
   c+=vec3(.057,.13,.146)*grid;
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;
export function brassMap(work,plan,clock,scene){
 const o=work.craft('Meridian · tidal relief and counterweight',Y,94),{box,post,hoop,drum}=o;
 wash(o);relief(o);
 const updatePlate=castAtlas(scene,o.group);
 const base=Y+3.482;
 // The suspension is carried by the inner, fixed brass meridians.
 for(let j=0;j<24;j++){
    const a=j*TAU/24;
    const at=(r,h)=>[X+r*Math.sin(a),base+h,Z+r*Math.cos(a)];
    if(j%2===0){
      post(at(1.717,1.542),at(1.52,1.213),.016,brass,.043,BRASS,.031,6);
      post(at(1.52,1.213),at(.631,1.259),.024,bronze,.164,BRASS,.019,6)
    }
    box(...at(1.724,1.542),.024,.067,.051,j%2?ice:pearl,.79,BRASS,a)
 }
 for(const [h,r,t,c,p] of [[1.545,1.717,.031,brass,.124],[1.491,1.716,.01,ice,1.021],[1.215,1.52,.044,bronze,.04],[1.256,.63,.022,pearl,.81]]){
   hoop(X,base+h,Z,r,t,c,p,BRASS,undefined,72)
 }
 for(let s of sides){
   hoop(X,base,Z,1.329,.019,brass,.211,BRASS,[.12,s*.716,0],84);
   hoop(X,base,Z,1.352,.008,pearl,.513,BRASS,[.12,s*.716,0],84);
   post([X,base+s*.82,Z+s*.099],[X,base+s*1.341,Z+s*.161],.029,brass,.19,BRASS,.056,8)
 }
 drum(X,base+1.337,Z,.241,.082,bronze,0,BRASS,24,.342);
 drum(X,base-1.384,Z,.135,.1,brass,.094,BRASS,24,.204);
 o.orb(X,base-1.47,Z,.059,.121,.059,ice,1.46,FOIL);
 o.finish();
 const body=new T.Mesh(new T.SphereGeometry(.914,64,46),new T.ShaderMaterial({
   uniforms:{time:clock},vertexShader:`
   varying vec3 n; varying vec3 v;
   void main(){n=normal;v=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:bands
 }));
 body.position.set(X,base,Z);body.rotation.z=-.30;body.name='Oros · chased opal';o.group.add(body);
 const rings=work.craft('Meridian · Marea orbital carriage',0,89);
 rings.group.position.set(X,base,Z);rings.group.rotation.z=.271;
 rings.lamp(1.3,1.65,.49,pearl,1.954,3.14);rings.lamp(-.92,-.21,-.92,ice,1.768,1.962);
 rings.hoop(0,0,0,1.932,.035,brass,.204,BRASS,undefined,88);
 rings.hoop(0,-.041,0,1.908,.009,ice,1.081,BRASS,undefined,88);
 rings.hoop(0,.062,0,2.02,.009,brass,.376,BRASS,undefined,88);
 for(let j=0;j<60;j++){
    const a=j*TAU/60;
    rings.box(1.989*Math.sin(a),.02,1.989*Math.cos(a),j%5?.014:.028,j%5?.012:.031,.117,j%5?brass:pearl,j%5?.19:.87,BRASS,a)
 }
 rings.finish();
 const traveller=work.craft('Meridian · Marea and tide bead',0,87);
 traveller.lamp(.51,.719,1.451,pearl,2.61,1.8);
 traveller.lamp(-.32,-.215,2.88,ice,1.537,1.24);
 traveller.post([0,0,1.947],[0,0,2.31],.023,brass,.042,BRASS,.051,8);
 traveller.orb(0,0,2.302,.204,.202,.204,0x4bc5ca,.494,FOIL,null,22);
 traveller.hoop(0,0,2.302,.261,.014,brass,.369,BRASS,[.148,0,.231],28);
 traveller.orb(0,0,-1.937,.136,.136,.136,brass,.39,BRASS);
 traveller.group.position.set(X,base,Z);traveller.finish();
 plan.forum.item(X,Z,3.376,3.376,Math.PI/4);
 plan.forum.item(X,Z,3.466,3.466);
 return (t,phase,p)=>{
   updatePlate(t,p);
   traveller.group.rotation.set(0,phase??t*.072,.271,'ZYX');
   body.rotation.y=t*.037
 }
}

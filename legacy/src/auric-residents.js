import {carAt} from './crosstown.js';
import {planShift} from './shift.js';
import {portraitRows} from './profiles.js';
const {sin,cos}=Math;
export function citizens(scene,actors){
 const entries=scene.userData.auric?.people||[];
 for(const q of entries){
    const {name,x,y,z,yaw,chair=0,style,path,story}=q;
    const id=actors.length;
    const a=path?planShift([name,'local','','','','',[x,z],...path],id):{
      name,id,x,z,yaw,job:'local',period:27,act:'idle',speed:0,stride:0,offset:0,until:0,
      sample(t){
         if(q.artist){
            this.yaw=yaw;this.act='idle';
            this.lookPitch=q.artist.tilt;this.lookYaw=q.artist.glance;
            return this
         }
         const u=id*1.452+.667*t;
         if(q.coach)this.x=carAt(t).x+q.coach;
         this.yaw=yaw+.074*sin(.623*u);
         this.lookYaw=.27*sin(.376*u);
         this.lookPitch=.115+.11*cos(u);
         this.act=cos(.553*u)>.72?'wrist':sin(.513*u)<-.56?'talk':'idle';
         return this
      }
    };
    Object.assign(a,{style,chair,y,private:!story,auric:true,fixed:true,street:!!q.street,coach:q.coach,apron:!!q.apron,rooftop:!!q.rooftop,enclosed:!q.street&&!q.coach&&!q.apron&&!q.rooftop});
    if(q.artist)a.artist=q.artist;
    if(story)Object.assign(a,story);
    actors.push(a)
 }
 if(actors.length>portraitRows)throw Error('Resident atlas too small for North Walk')
}

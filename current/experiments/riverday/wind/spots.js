// The same metres / clock minutes feed the walk, camera tests, panorama and film.
// The player still stands on the terrain surface returned by ground.probe().
export const views=[
 {id:'cape',key:8,title:'河口草甸',name:'坡顶',place:'风里的草坡',v:{x:-2679.4,z:-3801.75,y:21.6993536737,a:-.122,b:-.017,fov:56,shift:.16}},
 {id:'strand',key:9,title:'浅滩',name:'水边',place:'水边的沙洲',v:{x:-2693,z:-3845.31,y:3.4127219899,a:-.38,b:.077,fov:61,shift:.16}},
 {id:'inland',key:0,title:'榆树坡',name:'回望金塔',place:'树下看金塔',v:{x:-2631,z:-3791,y:12.8757574046,a:-2.47376,b:.061,fov:28.21,shift:.16}}
];
export const sundial=[
 {id:'fair',label:'晴昼',m:2174},
 {id:'flood',label:'阵雨',m:956},
 {id:'bow',label:'双虹',m:995},
 {id:'gold',label:'晚霞',m:1116},
 {id:'blue',label:'蓝调',m:1169},
 {id:'rise',label:'晨光',m:372}
];
// Advance the lived-in clock. A sunny day has no fabricated storm.
// On a rainy day, stop at this street's peak and then just after it clears.
export function nextMoment(t,event){
 const base=Math.floor(t/1440)*1440;
 const times=[372,734,1116,1169,1298,1440+372].map(m=>base+m);
 if(event)times.push(Math.round(event.peak),Math.round(event.bow??event.end+8));
 else times.push(base+930);
 return Math.min(...times.filter(m=>m>t))
}

// The original six photographic times are kept as a separate replay.
export const nextLight=t=>{
 let pick=0;
 for(let j=1;j<sundial.length;j++)
   if(Math.abs(sundial[j].m-t)<Math.abs(sundial[pick].m-t))pick=j;
 return sundial[(pick+1)%sundial.length]
};
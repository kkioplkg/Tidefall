// Read the addressing from the actual commercial glass, including the
// last few blocks placed by the infill pass. A large parcel number must
// never be reinterpreted by townRoom as a new furniture type.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {homeHours} from './room-plan.js';
import {within} from './streetkit.js';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p,report,finish}=await start('front-windows','?still&seed=331');
try{
 const windows=await p.evaluate(()=>{
    const g=river.model.game;
    const out=[];
    for(const m of g.list){
       if(!m.name?.startsWith('Mullions · '))continue;
       const {style,position}=m.geometry.attributes;
       for(let i=0;i<style.count;i++){
          if(style.getX(i)!==32)continue;
          const code=style.getY(i);
          let x=0,z=0;
          for(let j=i;j<i+4;j++){
             if(style.getX(j)!==32||style.getY(j)!==code)throw Error('broken shop pane');
             x+=position.getX(j)/4;z+=position.getZ(j)/4
          }
          i+=3;
          out.push({code,x,z})
       }
    }
    return out
 });
 const styles=new Set();
 const hours=windows.map(({code})=>{
    assert(Number.isInteger(code)&&code>=1024&&code<7168,'room code '+code);
    styles.add(Math.floor(code/1024)-1);
    return homeHours(code%1024)
 });
 const lit=m=>hours.filter(h=>within(m,h)).length;
 const total=windows.length,dusk=lit(1169),late=lit(1380);
 const row=windows.filter(({x,z})=>x>-455&&x< -446&&z>-1252&&z< -1170);
 report.bays={total,dusk,late,styles:styles.size,row:row.length,rowLit:row.filter(({code})=>within(1169,homeHours(code%1024))).length};
 console.log(report.bays);
 assert(row.length>=8&&report.bays.rowLit>0&&report.bays.rowLit<row.length,'west street at blue hour');
 assert.equal(styles.size,6);
 assert(total>700);
 assert(dusk/total>=.35&&dusk/total<=.45);
 assert(late/total>=.06&&late/total<=.14);
 assert.deepEqual(report.issues,[])
}finally{await finish()}

import {bluePaper} from './auric-score.js';
import {mixReel} from './film-score.js';
import {mixMigration} from './migration-score.js';
import {mixMail} from './projector-score.js';
onmessage=({data:id})=>{
  const track=id===3?bluePaper(24000):id===2?mixMail(24000,5):(id?mixMigration:mixReel)();
  postMessage(track,[track.L.buffer,track.R.buffer,...(track.motor?[track.motor.buffer]:[])]);
  close();
};

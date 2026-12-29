// An advisory run of a single public shift. No purchases and no real money.
// The same record drives the roll call, two physical price signs, residents,
// and the carbon copy the player can keep. A revision voids the old copy.
export function nightVote(){
 const key='tidefall.assembly.r1';
 let result=0,redemption=0,edits=0,durable=true;
 try{
    const v=JSON.parse(localStorage.getItem(key)||'{}');
    if(v.vote===1||v.vote===2)result=v.vote;
    if(v.used&&v.used===result)redemption=result;
    if(Number.isSafeInteger(v.edits)&&v.edits>=0)edits=v.edits
 }catch{durable=false}
 const store=()=>{
   try{localStorage.setItem(key,JSON.stringify({vote:result,used:redemption,edits}));durable=true}
   catch{durable=false}
 };
 function vote(k){
    if(![1,2].includes(k)||result===k)return false;
    result=k;redemption=0;edits++;store();return true
 }
 function receipt(k){
    if(!result||redemption||k!==result)return false;
    redemption=k;store();return true
 }
 function state(){
   return {result,redemption,edits,durable,boat:5+Number(result===1),meal:5+Number(result===2),
     fare:result===1?1:4,bowl:result===2?5:8,
     copy:redemption?(redemption===1?'ST':'LB')+'-0453-'+String(edits).padStart(3,'0'):null}
 }
 return {vote,receipt,state,get result(){return result}}
}

import {seal} from './weigh-plan.js';
export function cityAction(level,p,site,ballot){
 const near=(x,z,r)=>Math.hypot(p.x-x,p.z-z)<r;
 const read=(title,leaf,token='')=>['city',title,leaf,token];
 if(level==='ground'&&near(seal.x,seal.z,3.67)&&p.z<seal.z-.5&&Math.cos(p.a)<-.32)return read('铜鳐外圈的四十七颗铆钉　·　读工时簿','hours','seal');
 if(level==='forum'){
   const {clerk:c}=site;
   if(c&&near(c.x,c.z,1.981))return read(ballot.result?'查看表决与改票　·　12 号席':'投下第十二票　·　夜班补贴','vote','seat');
   if(near(-180.18,-541.64,3.715))return read('查看潮汐仪　·　玛蕾亚与奥洛斯','orbits');
   if(p.z< -550.23&&p.x> -188.91&&p.x< -173.5)return read('行星长窗 · 星历　·　调节天象','orbits');
   if(near(-188.11,-546.454,1.32)&&p.x> -188.54)return read('门框上的四十七道刻痕','hours','jamb');
   if(p.z> -544.476&&near(-191.485,-544.346,2.559))return read('工时簿　·　操作旧印机','hours','press');
   if(p.x< -188.58&&p.z< -543.56)return read('翻看住户交来的账本　·　17 室','ledger');
   if(p.x< -189.21&&p.z>= -543.56)return read('借阅工时簿　·　同业会的四十七夜','hours');
   if(p.x> -170.963&&p.z< -536.14)return read('旧港录音室　·　洛温的工作','rowan');
   if(near(-180.18,-541.64,6.562))return read('查阅议案　·　夜班补贴','vote')
 }
 if(level==='deck'&&near(-166.8,-535.886,2.865))return read('查看船位和到港时间　·　STARLING','pier','plot');
 if(level==='deck'&&p.x< -184.053&&p.z> -541.351&&p.z< -535.391)return read('读造船厂的铭牌　·　STARLING','pier','model');
 if(level==='bridge'&&site.kitchen&&near(site.kitchen.x,site.kitchen.z,1.936)){
   const s=ballot.state();
   return read('热餐窗口　·　'+s.bowl+' 铢'+(s.result===2?(s.redemption?'　/　留底':'　/　凭票取餐'):''),'bowl','meal')
 }
 if(level==='ground'&&near(46.11,-9.333,1.791)&&p.z> -10.831){
   const s=ballot.state();
   return read('首班船票亭　·　'+s.fare+' 铢'+(s.result===1?(s.redemption?'　/　留底':'　/　领取船票'):''),'pier','boat')
 }
 return null
}

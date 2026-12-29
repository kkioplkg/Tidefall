// Personal routes occupy a separate local shelf. A shared file can never
// replace a built-in walk, select some other save or run commands.
import book from './walks.json';
import {northPages} from './seam-addresses.js';
import {readWalk,canVisit} from './walk-schema.js';
export const printStops=new Map(northPages.filter(canVisit).map(q=>[q.id,q]));
const key='tidefall.walks.1';
const originals=new Set(book.map(q=>q.id));
export const isLocal=id=>!originals.has(id);
export const walks=book.slice();
function load(){
   try{
      const user=JSON.parse(localStorage.getItem(key)||'[]');
      if(!Array.isArray(user))return;
      // A new city edition can acquire the same short key as an older
      // personal route. Reserve *all* existing keys before assigning a
      // stable alias. Loading the atlas never rewrites the saved copy.
      const valid=[];
      for(const o of user){
         try{valid.push(readWalk(o,printStops))}catch{}
      }
      const reserved=new Set([...originals,...valid.map(q=>q.id)]),seen=new Set(originals);
      for(const cut of valid){
         if(seen.has(cut.id)){
            let n=0,v;
            do{
               const suffix='-'+(++n);
               v=('local-'+cut.id).slice(0,40-suffix.length)+suffix
            }while(reserved.has(v));
            cut.id=v;reserved.add(v)
         }
         seen.add(cut.id);walks.push(cut)
      }
   }catch{}
}
load();
export function freshId(){
  const start='walk-'+Date.now().toString(36);
  let v=start,i=1;
  while(walks.some(q=>q.id===v))v=start+'-'+i++;
  return v
}
function write(){
  try{
      localStorage.setItem(key,JSON.stringify(walks.slice(book.length)));
      return true
  }catch{return false}
}
export function keepWalk(raw,edit){
  const q=readWalk(raw,printStops);
  const found=walks.findIndex(r=>r.id===q.id);
  if(edit&&found>=book.length)walks.splice(found,1,q);
  else{
    if(found>=0)q.id=freshId();
    walks.push(q)
  }
  return {id:q.id,durable:write()}
}
export function forgetWalk(id){
  const j=walks.findIndex(v=>v.id===id);
  if(j<book.length)throw Error('这条路线无法移除');
  walks.splice(j,1);
  return write()
}

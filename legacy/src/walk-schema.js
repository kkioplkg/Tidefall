// A shared walk carries place keys and short captions. Cameras, target
// positions, the route solver and thumbnails are always owned by the game.
export const maxWalk=12;
export const maxFile=32768;
export const canVisit=q=>q?.level==='ground'&&q.z<=-500&&!!q.travel;
function requireIt(ok,detail){if(!ok)throw Error(detail)}
function copy(v,label,n){
  requireIt(typeof v==='string'&&v.trim(),label+'不能为空');
  const t=v.trim();
  requireIt(t.length<=n,label+'最长 '+n+' 字符');
  requireIt(!/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069<>]/.test(t),label+'请用单行纯文字');
  return t
}
export function readWalk(o,catalog){
  requireIt(o&&typeof o==='object'&&!Array.isArray(o),'请选择一条路线的 JSON 文件');
  const id=copy(o.id,'路线代号',40);
  requireIt(/^[a-z][a-z0-9-]*$/.test(id),'路线代号用小写字母开头，可加数字和短横线');
  const title=copy(o.title,'路线名',14);
  const en=copy(o.en,'英文简称',18),hue=copy(o.hue,'标记颜色',7);
  requireIt(/^#[0-9a-f]{6}$/i.test(hue),'颜色应为六位十六进制色值');
  requireIt(Array.isArray(o.stops)&&o.stops.length>=2&&o.stops.length<=maxWalk,'请选 2 至 '+maxWalk+' 站');
  const seen=new Set();
  const stops=o.stops.map((s,i)=>{
    const where='第 '+(i+1)+' 站';
    const at=copy(s?.at,where+'地点',34);
    requireIt(canVisit(catalog.get(at)),where+'不在可步行地点中，请核对地点代号');
    requireIt(!seen.has(at),where+'与之前的地点重复');
    seen.add(at);
    return {at,look:copy(s.look,where+'提示',84)}
  });
  return {id,title,en,hue,stops}
}
export function decodeDraft(text,catalog){
  requireIt(typeof text==='string'&&text.length<=maxFile,'仅支持 32 KB 以内的路线文件');
  let row;
  try{row=JSON.parse(text.replace(/^\ufeff/,''))}catch{throw Error('这份文件无法读取，请使用从路线工坊导出的 JSON')}
  return readWalk(row,catalog)
}

// Non-fragmented ISO media for the two fixed lengths of the projection.
// The 48 kHz time base holds 2,000 samples in each 24 fps picture. One
// video chunk and one AAC chunk are interleaved for every second.
const octets=(...n)=>Uint8Array.from(n);
const u16=x=>octets(x>>8,x);
const u32=x=>octets(x>>>24,x>>>16,x>>>8,x);
const zero=n=>new Uint8Array(n);
const ascii=s=>Uint8Array.from(s,c=>c.charCodeAt(0));
const size=list=>list.reduce((n,b)=>n+b.byteLength,0);
function concat(...list){
 const result=new Uint8Array(size(list));
 let k=0;
 for(const b of list){result.set(b,k);k+=b.byteLength}
 return result
}
const box=(name,...content)=>concat(u32(size(content)+8),ascii(name),...content);
const full=(name,bits,...content)=>box(name,u32(bits),...content);
const entries=(name,rows,bits=0)=>full(name,bits,u32(rows.length),...rows);
const matrix=concat(u32(65536),zero(12),u32(65536),zero(12),u32(0x40000000));
const timescale=48000;
function videoEntry(track){
 const name='TIDEFALL';
 const rec=box('avcC',track.config);
 const v=box('avc1',zero(6),u16(1),zero(16),u16(track.w),u16(track.h),u32(0x480000),u32(0x480000),
  zero(4),u16(1),octets(name.length),ascii(name),zero(31-name.length),u16(24),u16(65535),rec);
 return v
}
function audioEntry(track){
 const tag=(t,...bytes)=>{if(size(bytes)>127)throw Error('AAC descriptor');return concat(octets(t,size(bytes)),...bytes)};
 const rate=u32(192000);
 const codec=tag(4,octets(64,21,0,24,0),rate,rate,tag(5,track.config));
 const esds=full('esds',0,tag(3,u16(2),octets(0),codec,tag(6,octets(2))));
 return box('mp4a',zero(6),u16(1),zero(8),u16(2),u16(16),zero(4),u16(timescale),u16(0),esds)
}
function runs(values){
 const list=[];
 for(const v of values){
   if(list.length&&list.at(-1)[1]===v)list.at(-1)[0]++;
   else list.push([1,v])
 }
 return list.map(([n,v])=>concat(u32(n),u32(v)))
}
function description(track,id,duration,chunkStart){
 const video=id===1;
 const header=full('tkhd',7,zero(8),u32(id),zero(4),u32(duration),zero(12),
  u16(video?0:256),zero(2),matrix,u16(track.w||0),zero(2),u16(track.h||0),zero(2));
 const media=full('mdhd',0,zero(8),u32(timescale),u32(duration),u16(0x55c4),zero(2));
 const handler=full('hdlr',0,zero(4),ascii(video?'vide':'soun'),zero(12),ascii(video?'Tidefall picture':'Wire Room'),octets(0));
 const detail=video?full('vmhd',1,zero(8)):full('smhd',0,zero(4));
 const refs=box('dinf',entries('dref',[full('url ',1)]));
 const table=[entries('stsd',[video?videoEntry(track):audioEntry(track)])];
 const count=track.sizes.length;
 if(video){
    if(count*2000!==duration||track.sync[0]!==1)throw Error('Incomplete picture track');
    table.push(entries('stts',[concat(u32(count),u32(2000))]));
    if(track.offsets.some(Boolean))table.push(entries('ctts',runs(track.offsets),1<<24));
    table.push(entries('stss',track.sync.map(u32)))
 }else{
    const tail=duration-1024*(count-1);
    if(tail<=0||tail>1024)throw Error('Incomplete soundtrack');
    table.push(entries('stts',[concat(u32(count-1),u32(1024)),concat(u32(1),u32(tail))]))
 }
 const map=[];
 track.chunks.forEach((c,i)=>{
    if(!i||track.chunks[i-1].count!==c.count)map.push(concat(u32(i+1),u32(c.count),u32(1)))
 });
 table.push(entries('stsc',map),full('stsz',0,u32(0),u32(count),...track.sizes.map(u32)),
     entries('stco',track.chunks.map(c=>u32(chunkStart+c.offset))));
 return box('trak',header,box('mdia',media,handler,box('minf',detail,refs,box('stbl',...table))))
}
export function movieFile(seconds,v,a){
 const ticks=seconds*timescale;
 const lead=box('ftyp',ascii('isom'),u32(512),ascii('isomiso2avc1mp41'));
 const head=full('mvhd',0,zero(8),u32(timescale),u32(ticks),u32(65536),u16(256),zero(10),matrix,zero(24),u32(3));
 let bytes=0;
 const stream=[];
 if(!v.config?.length||!a.config?.length||[a,v].some(track=>track.chunks.length!==seconds))throw Error('Incomplete codec metadata');
 for(let i=0;i<seconds;i++)for(const t of [v,a]){
    const part=t.chunks[i];part.offset=bytes;
    stream.push(part.payload);bytes+=part.payload.size
 }
 const moov=shift=>box('moov',head,description(v,1,ticks,shift),description(a,2,ticks,shift));
 const shift=lead.length+moov(0).length+8;
 if(bytes+shift>0x7fffffff||bytes!==v.sizes.concat(a.sizes).reduce((x,y)=>x+y,0))throw Error('Invalid media data size');
 return new Blob([lead,moov(shift),u32(bytes+8),ascii('mdat'),...stream],{type:'video/mp4'})
}

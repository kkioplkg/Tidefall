import fs from 'node:fs';import {build} from 'esbuild';
export async function engine(press='',inputs){
 const worker=await build({absWorkingDir:process.cwd(),entryPoints:['src/reel-worker.js'],bundle:true,minify:true,target:'es2022',format:'iife',metafile:true,write:false});
 const reel=worker.outputFiles[0].text;
 const game=await build({absWorkingDir:process.cwd(),entryPoints:['src/game.js'],bundle:true,define:{__TIDE_REEL__:JSON.stringify(reel),__GALLERY_PRESS__:JSON.stringify(press)},minify:true,target:'es2022',format:'iife',legalComments:'inline',metafile:true,write:false});
 if(inputs)for(const bundle of [worker,game])for(const file of Object.keys(bundle.metafile.inputs)){
    if(!file.startsWith('node_modules/'))inputs.add(file)
 }
 return game.outputFiles[0].text
}


export function programmes(catalogues){
 const ids=new Set();
 return catalogues.flatMap(root=>JSON.parse(fs.readFileSync(root+'/cues.json','utf8')).map(({id})=>{
   if(ids.has(id))throw Error('duplicate cue '+id);
   ids.add(id);
   if(!/^[a-z]+$/.test(id))throw Error('cue id');
   const opus=fs.readFileSync(root+'/'+id+'.opus');
   if(opus.toString('ascii',0,4)!=='OggS')throw Error('invalid score asset '+id);
   const data='<script type="application/octet-stream" id="score-'+id+'">'+opus.toString('base64')+'</script>';
   if(root!=='assets/lake-score')return data;
   const sleeve=fs.readFileSync(root+'/'+id+'.webp');
   if(sleeve.toString('ascii',8,12)!=='WEBP')throw Error('invalid sleeve '+id);
   return data+'<script type="application/octet-stream" id="print-'+id+'">'+sleeve.toString('base64')+'</script>';
 })).join('\n');
}
export function assemble(code,art,tracks){
 const html=fs.readFileSync('src/shell.html','utf8').replace('__NOTES_CSS__',()=>fs.readFileSync('src/field-notes.css','utf8')).replace('__CHART_CSS__',()=>['sea-chart','walk-studio'].map(id=>fs.readFileSync('src/'+id+'.css','utf8')).join('\n')).replace('__MANIFEST_CSS__',()=>fs.readFileSync('src/seam-notes.css','utf8')).replace('__SCORE__',()=>tracks).replace('__ART__','data:image/jpeg;base64,'+art).replace('__BUNDLE__',()=>code.replaceAll('</script','<\\/script'));
 return html;
}

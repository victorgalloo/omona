const fs=require('node:fs'),sharp=require('sharp'),{createHash}=require('node:crypto');
const {cabezaHtml,htmlAMarkdown}=require('../src/lib/htmlAMarkdown.ts');
const manifest=require('./out/manifest.json'), {routes}=manifest;
const dir='edge/out/assets/',read=k=>fs.readFileSync(dir+routes[k][0]+'.bin');
function add(k,buf,type,h={}){const id=createHash('sha256').update(buf).digest('hex');fs.writeFileSync(dir+id+'.bin',buf);routes[k]=[id,type,h]}
async function derive(){
 const imgs=new Set();let md=0;
 for(const [path,[,type]] of Object.entries(routes)){
 if(!type.startsWith('text/html')||path==='/_not-found')continue;
 const html=read(path).toString(),base='https://omona.tech'+path;
 for(const [,src,w,q] of html.matchAll(/\/_next\/image\?url=([^&" ]+)(?:&amp;|&)w=(\d+)(?:&amp;|&)q=(\d+)/g))imgs.add(JSON.stringify([decodeURIComponent(src),+w,+q]));
 const key='/md'+(path==='/'?'':path);if(routes[key])continue;
 const {titulo,descripcion,canonical}=cabezaHtml(html),url=canonical||base;
 const text=['---',`title: ${JSON.stringify(titulo)}`,...(descripcion?[`description: ${JSON.stringify(descripcion)}`]:[]),`url: ${url}`,'---','',htmlAMarkdown(html,base)].join('\n');
 add(key,Buffer.from(text.endsWith('\n')?text:text+'\n'),'text/markdown; charset=utf-8',{'x-robots-tag':'noindex',link:`<${url}>; rel="canonical"`,vary:'Accept'});md++;
 }
 for(const img of imgs){const [src,w,q]=JSON.parse(img);if(!routes[src]?.[1]?.startsWith('image/')||w>3840||q>100)throw Error(src);
 add('I'+img,await sharp(read(src)).rotate().resize({width:w,withoutEnlargement:true}).webp({quality:q}).toBuffer(),'image/webp',{vary:'Accept'});}
 const files=fs.readdirSync(dir),sizes=files.map(f=>fs.statSync(dir+f).size);if(files.length>20000||Math.max(...sizes)>25*1024**2)throw Error('Free limits');
 console.log({md,images:imgs.size,files:files.length,bytes:sizes.reduce((a,b)=>a+b),max:Math.max(...sizes)});
 fs.writeFileSync('edge/out/manifest.json',JSON.stringify(manifest));
}
derive();

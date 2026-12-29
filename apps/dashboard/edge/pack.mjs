// Run from apps/dashboard after next build. Only publish approved document types.
import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {setTimeout as sleep} from 'node:timers/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
process.env.NODE_ENV='production';
const config=require('../next.config.js');
const out='edge/out', root='.next/server/app', origin='http://127.0.0.1:32489';
const read=f=>fs.readFileSync(f,'utf8'), walk=d=>fs.readdirSync(d,{recursive:true}).filter(f=>fs.statSync(d+'/'+f).isFile());
const routes=Object.create(null), images=new Set(), pages=new Set(), types={}, privatePage=/^\/(?:admin|inbox|analytics|broadcast|calendar|handoff|leads|tasks|test|settings|onboarding|auth|login|signup|forgot-password)(?:\/|$)/;
const blobs=new Set();let max=0;
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out+'/assets',{recursive:true});fs.mkdirSync(out+'/code');
function save(key,bytes,type,headers={}){
 if(/^(?:text\/|application\/(?:javascript|json))/.test(type)&&/(?:\.hermes\/|\/Users\/victorgallo\/|PRIVATE KEY-----|(?:sk_live_|whsec_)[A-Za-z0-9]{12,})/.test(bytes.toString()))throw Error('Non-public material: '+key);
 const id=createHash('sha256').update(bytes).digest('hex');
 if(bytes.length>25*1024**2) throw Error(key);
 if(!blobs.has(id))fs.writeFileSync(`${out}/assets/${id}.bin`,bytes);
 max=Math.max(max,bytes.length);blobs.add(id);if(blobs.size>20000)throw Error('Too many assets');
 routes[key]=[id,type,headers];types[type]=(types[type]||0)+1;
}
save('/apple-icon.svg',fs.readFileSync('src/app/apple-icon.svg'),'image/svg+xml');
const tracked=execFileSync('git',['ls-files','-z','public'],{encoding:'utf8'}).split('\0').filter(Boolean);
for(const name of tracked){
 if(fs.lstatSync(name).isSymbolicLink()||!/^public\/(?:\.well-known\/|(?:blog|casos|cursos|datos|deck|equipo|images|logos|marca|plantillas|portada|showroom|victor|video)\/|[a-f0-9]{32}\.txt$|favicon\.ico$|logo-mark|og-image\.png$)/.test(name))throw Error(name);
 if(name.startsWith('public/.well-known/agent-skills/'))continue;
 const path=name.slice(6);if(!/\.(?:jpg|jpeg|webp|avif|png|svg|ico|txt|pdf|csv|mp4|webm|md|gif|woff2|vtt|srt|docx)$/i.test(path)&&path!=='/.well-known/mcp-registry-auth')throw Error(path);
 save(path,fs.readFileSync(name),name.endsWith('.avif')?'image/avif':require('next/dist/compiled/send').mime.lookup(name)||'text/plain');
}
for(const f of walk('.next/static')){
 if(!/\.(?:js|css|woff2?|ttf|otf|png|jpg|webp|svg|avif)$/.test(f)||/\/app\/(?:\(dashboard\)|\(auth\)|auth|onboarding|datos\/(?:empresa|listas|buscar)|en\/data\/buscar)\//.test(f))continue;
 save('/_next/static/'+f,fs.readFileSync('.next/static/'+f),require('next/dist/compiled/send').mime.lookup(f));
}
for(const f of walk(root)){
 if(f.endsWith('.html')){const p=f==='index.html'?'/':'/'+f.slice(0,-5);if(!privatePage.test(p))pages.add(p)}
 if(f.endsWith('.body')){
 const p='/'+f.slice(0,-5),meta=JSON.parse(read(root+p+'.meta')),h=new Headers(meta.headers);
 if(['/datos/sitemap.xml','/openapi.json','/llms.txt','/llms-full.txt'].includes(p)||p.startsWith('/.well-known/'))continue;
 if(meta.status&&meta.status!==200)throw Error(p);
 save(p,fs.readFileSync(root+'/'+f),h.get('content-type')||'application/octet-stream',Object.fromEntries([...h].filter(([k])=>/^(access-control-|link$|x-robots-tag$|content-disposition$|vary$|x-markdown-)/.test(k))));
 }
}
for(const map of ['/sitemap.xml'])for(const [,p] of read(root+map+'.body').matchAll(/<loc>https:\/\/omona\.tech([^<]*)<\/loc>/g))if(!p.startsWith('/datos/empresa/'))pages.add(p||'/');
for(const slug of JSON.parse(read('data/datos-mx/fuentes.json')).slugs)pages.add('/datos/fuentes/'+slug);
for(const [,slug] of read(root+'/datos/fuentes.html').matchAll(/href="(\/datos\/fuentes\/[a-z0-9-]+)"/g))pages.add(slug);
for(const key of pages)if(/^\/datos\/(listas|empresa)(\/|$)/.test(key))pages.delete(key);
const server=spawn(process.execPath,['../../node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p','32489'],{stdio:'inherit'});
async function get(p,rsc=false){
 let r;for(let i=0;!r;i++)try{r=await fetch(origin+p,{redirect:'manual',headers:rsc?{RSC:'1'}:{},signal:AbortSignal.timeout(60000)})}catch(e){if(i>3)throw e;await sleep(500*(i+1))} // next cierra conexiones ociosas
 if(!r.ok)throw Error(`${p} ${r.status}`);return [Buffer.from(await r.arrayBuffer()),r.headers.get('content-type')];
}
async function batch(arr,fn){const queue=[...arr];await Promise.all(Array.from({length:4},async()=>{while(queue.length)await fn(queue.shift())}))}
try{
 for(let i=0;i<100;i++){await sleep(100);if(server.exitCode!==null)throw Error('next exited');try{await get('/');break}catch{if(i===99)throw Error('startup')}}
 await batch(pages,async p=>{
 if(privatePage.test(p)||!/^\/(?!\/)[a-z0-9\/_-]*$/i.test(p))throw Error(p);
 const file=root+(p==='/'?'/index':p);
 const built=fs.existsSync(file+'.html')&&fs.existsSync(file+'.rsc')&&fs.statSync(file+'.rsc').size>0;
 const html=built?fs.readFileSync(file+'.html'):(await get(p))[0];
 const rsc=built?fs.readFileSync(file+'.rsc'):(await get(p,true))[0];
 if(!/^\w+:/.test(rsc.toString().slice(0,20))||!html.includes('</html>'))throw Error('RSC/HTML '+p);
 save(p,html,'text/html; charset=utf-8');if(p!=='/_not-found')save('R'+p,rsc,'text/x-component');
 for(const [,path] of html.toString().matchAll(/(?:og:image|twitter:image)" content="https:\/\/omona.tech(\/[^"?]+)/g))if(!routes[path])images.add(path);
 });
 await batch(images,async p=>{if(!/^\/[a-z0-9\/-]+$/.test(p))throw Error(p);const [buf,t]=await get(p);if(!t.startsWith('image/'))throw Error(p);save(p,buf,t)});
}finally{server.kill()}
const sources=require('./catalogo.json');
const json=(key,value)=>save(key,Buffer.from(JSON.stringify(value)),'application/json; charset=utf-8');
for(const [suffix,obj] of Object.entries(sources)){
 if(suffix&&!/^\/[a-z0-9-]+$/.test(suffix))throw Error('Unexpected source');
 json('/datos/v1/fuentes'+suffix,obj);
}
json('/api/query-mx',require('./denue.json'));
const map=Object.keys(sources).map(k=>`<url><loc>https://omona.tech/datos/fuentes${k}</loc></url>`).join('\n');
save('/datos/sitemap.xml',Buffer.from(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${map}</urlset>`),'application/xml');
require('./public.cjs')({save,json});
const manifest={routes,headers:(await config.headers()).filter(h=>h.source!=='/'),redirects:await config.redirects()};
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest));
console.log({pages:pages.size,assets:blobs.size,max,types,images:images.size});

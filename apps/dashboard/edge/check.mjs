import {readFileSync as read,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
const {routes}=JSON.parse(read('edge/out/manifest.json'));
const dir='edge/out/assets/',ids=new Set();
const hash=b=>createHash('sha256').update(b).digest('hex');
for(const [k,[id,type]] of Object.entries(routes)){
 assert(!/\/(?:listas|empresa|b|d|login|admin|onboarding|auth|inbox)(?:\/|$)|\.bin$/i.test(k),k);
 const b=read(dir+id+'.bin');assert.equal(hash(b),id);ids.add(id);
 if(/text|javascript|json|xml/.test(type))assert(!/\.hermes\/|\/Users\/victorgallo|PRIVATE KEY-----|(?:sk_live_|whsec_|AKIA)[A-Za-z0-9]{12,}|https?:\/\/[\w.-]*vercel\.(app|com|live)\b|\/_vercel\//i.test(b.toString()),k);
 if(k.startsWith('/datos/')&&/text|json/.test(type))assert(!/\b[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}\b|[\w.+-]+@(?!omona\.tech)[\w-]+\.\w+|\bderivada_de_sql\b/i.test(b.toString()),k);
 if(k.endsWith('/sitemap.xml'))for(const [,path] of b.toString().matchAll(/<loc>https:\/\/omona\.tech([^<]*)<\/loc>/g))assert(routes[path||'/'],path);
}
assert.equal(ids.size,readdirSync(dir).length);
assert.equal(Object.keys(routes).filter(k=>k.startsWith('/datos/fuentes/')).length,142);
await build({entryPoints:['edge/worker.mjs'],bundle:true,format:'esm',outfile:'edge/out/code/check.mjs'});
const worker=(await import('./out/code/check.mjs')).default;
const env={ASSETS:{fetch(req){return new Response(read(dir+new URL(req.url).pathname.slice(1)))}}};
const get=(path,opts)=>worker.fetch(new Request('https://example.org'+path,opts),env);
for(const [key,[id]] of Object.entries(routes)){
 if(key==='/_not-found'||key.startsWith('I'))continue;
 const r=await get(key==='/'?'/':key==='\/api/query-mx'?key+'?id=denue':key.startsWith('R')?key.slice(1):key,key.startsWith('R')?{headers:{rsc:'1'}}:{});
 assert.equal(r.status,200,key);assert.equal(hash(Buffer.from(await r.arrayBuffer())),id,key);
 assert.match(r.headers.get('x-robots-tag'),/noindex/);
}
for(const path of ['/','/datos','/api/interes','/datos/mcp','/api/query-mx?id=denue'])assert.equal((await get(path,{method:'POST',body:'{}'})).status,405);
for(const path of ['/datos/d/x','/datos/b/x','/datos/listas','/datos/empresa/x','/api/query-mx?id=x','/'+routes['/'][0]+'.bin'])assert((await get(path)).status>=400);
console.log('OK: manifest, content, deny, POST, noindex',Object.keys(routes).length,ids.size);

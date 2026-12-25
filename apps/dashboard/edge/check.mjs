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
const {FUENTES:retiradas,RUTAS:rutasRetiradas}=await import('./retiradas.mjs');
assert.equal(Object.keys(routes).filter(k=>k.startsWith('/datos/fuentes/')).length,138);
for(const f of Object.keys(retiradas))assert(!Object.keys(routes).some(k=>k.endsWith('/'+f)),f);
for(const [k,[id,type]] of Object.entries(routes))if(/text|javascript|json|xml/.test(type))assert(!new RegExp(Object.keys(retiradas).join('|')+'|/datos/v1/(?:'+rutasRetiradas.join('|')+')\\b').test(read(dir+id+'.bin').toString()),'Fuente retirada en '+k);
await build({entryPoints:['edge/worker.mjs'],bundle:true,format:'esm',outfile:'edge/out/code/check.mjs'});
const worker=(await import('./out/code/check.mjs')).default;
const env={ASSETS:{fetch(req){return new Response(read(dir+new URL(req.url).pathname.slice(1)))}}};
const get=(path,opts)=>worker.fetch(new Request('https://omona-origen-1712.victor-3aa.workers.dev'+path,opts),env);
for(const [key,[id]] of Object.entries(routes)){
 if(key==='/_not-found'||key.startsWith('I'))continue;
 const r=await get(key==='/'?'/':key==='\/api/query-mx'?key+'?id=denue':key.startsWith('R')?key.slice(1):key,key.startsWith('R')?{headers:{rsc:'1'}}:{});
 assert.equal(r.status,200,key);if(key==='/robots.txt')assert.match(await r.text(),/Disallow: \//);
 else assert.equal(hash(Buffer.from(await r.arrayBuffer())),id,key);
 assert.match(r.headers.get('x-robots-tag'),/noindex/);
}
for(const path of ['/','/datos','/api/interes','/datos/mcp','/api/query-mx?id=denue'])assert.equal((await get(path,{method:'POST',body:'{}'})).status,405);
for(const [f,rutas] of Object.entries(retiradas))for(const p of ['/datos/fuentes/'+f,'/md/datos/fuentes/'+f,'/datos/v1/fuentes/'+f,...rutas.map(r=>'/datos/v1/'+r)])assert.equal((await get(p)).status,410,p);
for(const path of ['/datos/d/x','/datos/b/x','/datos/listas','/datos/empresa/x','/api/query-mx?id=x','/'+routes['/'][0]+'.bin'])assert((await get(path)).status>=400);
console.log('OK: manifest, content, deny, POST, noindex',Object.keys(routes).length,ids.size);
const publicGet = (path,opts) => worker.fetch(new Request('https://omona.tech'+path,opts),env);
const www = path => worker.fetch(new Request('https://www.omona.tech'+path),env);
assert.equal((await worker.fetch(new Request('https://unknown.invalid/'),env)).status,421);
for(const p of ['/?a=1','/blog?x=%2B','/datos','/datos/v1/fuentes','/sitemap.xml','/datos/sitemap.xml','/api/query-mx?id=denue','/robots.txt']){
 const r=await www(p);assert.equal(r.status,308);assert.equal(r.headers.get('location'),'https://omona.tech'+p);
 const a=await publicGet(p);assert.equal(a.status,200);assert(!a.headers.has('x-robots-tag'),p);
}
assert.match(await (await publicGet('/robots.txt')).text(),/Allow: \//);
assert.equal((await publicGet('/datos/mcp')).status,405);
// Lo que ya no existe se dice con su código: un 503 queda solo para fallas.
const va=async(path,status,location,opts)=>{const r=await publicGet(path,opts);assert.equal(r.status,status,path);assert.equal(r.headers.get('location'),location??null,path);return r};
for(const p of ['/login','/signup','/admin/x','/api/x','/api/query-mx?id=x','/ingest/s','/auth/callback','/datos/d/x','/datos/v1/nunca','/datos/v1/filas/x'])await va(p,404);
for(const p of ['/datos/listas','/datos/listas/sat-69-firmes/2','/datos/v1/uso','/datos/v1/sectur-datatur/ocupacion_hotelera','/mcp/server-card'])await va(p,410);
await va('/mcp',308,'/datos/mcp');await va('/mcp',308,'/datos/mcp',{method:'POST',body:'{}'});
await va('/datos/empresa/bim011108dj5',302,'/datos?q=BIM011108DJ5');await va('/datos/empresa/BIM011108DJ5.json',302,'/datos?q=BIM011108DJ5');
await va('/datos/v1/empresa/BIM011108DJ5',308,'/datos/v1/empresa?rfc=BIM011108DJ5');
await va('/datos/buscar?q=pan+bimbo',308,'/datos?q=pan%20bimbo');await va('/en/data/buscar?q=%2F%2Fmalo.example',308,'/datos?q=%2F%2Fmalo.example');
for(const p of ['/datos?q=bimbo','/datos?q=','/datos?q=//malo.example'])await va(p,200);
for(const p of ['/datos/empresa/GOPR800101AB1','/datos/empresa/GOPR800101AB1/','/datos/empresa/x'])for(const accept of ['*/*','text/html']){const r=await va(p,410,null,{headers:{accept}});assert(!(await r.text()).includes('GOPR'),p)}
{const roto=await worker.fetch(new Request('https://omona.tech/datos'),{ASSETS:{fetch(){throw Error('red')}}});assert.equal(roto.status,503);assert.equal(roto.headers.get('retry-after'),'60')}
assert.equal((await publicGet('/datos',{method:'HEAD'})).body,null);
const links=new Set();let htmlCount=0;
for(const [k,[id,type]] of Object.entries(routes)){
 if(!type.startsWith('text/html')||k==='/_not-found')continue;
 const a=await publicGet(k);assert.equal(a.status,200);assert(!a.headers.has('x-robots-tag'),k);
 const body=await a.text();htmlCount++;
 const canon=[...body.matchAll(/rel="canonical" href="([^"]+)"/g)];assert.equal(canon.length,1,k);
 assert.equal(new URL(canon[0][1]).href,'https://omona.tech'+k,k);
 for(const [,href] of body.matchAll(/(?:href|src)="([^"]+)"/g)){
  const u=new URL(href.replaceAll('&amp;','&'),'https://omona.tech'+k);
  if(u.origin==='https://omona.tech')links.add(u.pathname+u.search);
 }
}
for(const p of links){const r=await publicGet(p);assert.equal(r.status,200,p)}
console.log('Hosts, canonical, HTML, internal links:',htmlCount,links.size);

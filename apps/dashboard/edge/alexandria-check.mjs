// Detiene el build si el canal de terceros pierde su lista o trae algo que no está en ella. Corre con edge/out/assets completo.
import fs from 'node:fs';import {createHash} from 'node:crypto';import {gunzipSync} from 'node:zlib';import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {PERMITIDAS,DE_UNA,FILAS,DIRECTORIO} from './alexandria-fuentes.mjs';
import {CANAL} from './privado/alexandria.mjs';
const dir='edge/privado/alexandria/',out='edge/out/assets/',sha=b=>createHash('sha256').update(b).digest('hex'),names=fs.readdirSync(dir).sort(),lee=n=>fs.readFileSync(dir+n);
// 1. El paquete: sellos, y ninguna fuente de más.
const m=JSON.parse(lee('alxmanifiesto.bin'));assert.equal(sha(lee('alxmanifiesto.bin')),CANAL.sello);
assert.equal(sha(names.filter(n=>n.startsWith('alx')&&!['alxmanifiesto.bin','alxfuentes.bin'].includes(n)).map(n=>n+' '+sha(lee(n))+'\n').join('')),m.huella);
assert.deepEqual(m.fuentes.map(f=>f.slug),[...DIRECTORIO]);
let docs=0;for(let i=0;i*m.seg<m.n;i++)for(const d of JSON.parse(gunzipSync(lee(`alxd${i}.bin`))).d){docs++;if(d.length!==3)continue;
 assert(d[2].length&&[...d[1].map(x=>x[1]),...d[2].map(x=>x[0])].every(k=>k>=0&&k<4),d[0]);
 for(const [k,h] of d[2])assert(k!==3||h.registro==='transparencia',d[0]);} // del padrón de donatarias, solo los informes están en datos abiertos
assert.equal(docs,m.n);
const cat=JSON.parse(lee(CANAL.catalogo+'.bin')).fuentes,publico=JSON.parse(fs.readFileSync('edge/privado/filas/'+(await import('./privado/filas.mjs')).CATALOGO+'.bin')).fuentes;
assert.equal('fc'+sha(lee(CANAL.catalogo+'.bin')).slice(0,24),CANAL.catalogo);
assert.deepEqual(Object.keys(cat).sort(),[...FILAS].sort());assert.deepEqual(Object.keys(cat['sat-donatarias'].tablas),['donatarias_transparencia']);
for(const [s,f] of Object.entries(cat)){assert(!publico[s].retirada,'Fuente retirada en el canal: '+s);for(const [t,x] of Object.entries(f.tablas))assert.deepEqual(x,publico[s].tablas[t],s+'/'+t)}
assert.equal(sha(lee('alxfuentes.bin')),CANAL.fichas);assert.deepEqual(Object.keys(JSON.parse(lee('alxfuentes.bin'))).sort(),[...PERMITIDAS].sort());
for(const s of [...FILAS,...DIRECTORIO,...Object.values(DE_UNA)])assert(PERMITIDAS.includes(s),s);
for(const n of names){assert(/^(alx[a-z0-9]{2,60}|fc[a-f0-9]{24})\.bin$/.test(n)&&!fs.existsSync(out+n),n);fs.copyFileSync(dir+n,out+n)}
assert(fs.readdirSync(out).length<=19000);
// 2. El Worker armado: cada fuente fuera de la lista contesta 404 por todas las rutas que aceptan fuente.
await build({entryPoints:['edge/worker.mjs'],bundle:true,format:'esm',outfile:'edge/out/code/canal.mjs',logLevel:'error'});
const w=(await import('./out/code/canal.mjs')).default,env={CUPO_EMPRESAS:{limit:async()=>({success:true})},ASSETS:{async fetch(r){const n=new URL(r.url).pathname.slice(1);return fs.existsSync(out+n)?new Response(fs.readFileSync(out+n)):new Response('',{status:404})}}};
const pide=async p=>{const r=await w.fetch(new Request('https://omona.tech/datos/alexandria/'+p,{headers:{'cf-connecting-ip':'127.0.0.1'}}),env);return [r.status,r.headers.get('content-type').includes('json')?await r.json():await r.text()]};
const todas=[...new Set([...Object.keys(JSON.parse(fs.readFileSync('edge/catalogo.json'))).filter(k=>k).map(k=>k.slice(1)),...Object.keys(publico),...JSON.parse(fs.readFileSync('edge/privado/directorio/dirmanifiesto.bin')).fuentes.map(f=>f.slug)])],fuera=todas.filter(s=>!PERMITIDAS.includes(s));
assert(fuera.length>90);
for(const s of fuera)for(const p of ['v1/fuentes/'+s,'v1/filas/fuentes?fuente='+s,'v1/filas?tabla=x&fuente='+s,'v1/directorio?fuente='+s])assert.equal((await pide(p))[0],404,p);
const [e,o]=await pide('openapi.json'),[l,t]=await pide('llms.txt'),[f,ff]=await pide('v1/fuentes'),[g,gg]=await pide('v1/filas/fuentes'),[h]=await pide('v1/directorio?tipo=empresa&limite=1');
assert.deepEqual([e,l,f,g,h],[200,200,200,200,200]);assert.equal(ff.total,PERMITIDAS.length);assert.equal(gg.total_fuentes,FILAS.length);
for(const x of [JSON.stringify(o),t,JSON.stringify(ff),JSON.stringify(gg)])for(const s of fuera)assert(!new RegExp('(?<![a-z0-9-])'+s+'(?![a-z0-9-])').test(x),'El canal nombra '+s);
for(const r of ['crt','actos','tarifas','contratos','matrices','seduvi','cgtma','zapopan','usdot','estimulos'])assert.equal((await pide('v1/'+r))[0],404,r);
fs.rmSync('edge/out/code/canal.mjs');
if(m.origen!==JSON.parse(fs.readFileSync('edge/privado/directorio/dirmanifiesto.bin')).v)console.warn('AVISO: el canal de terceros se armó con otro corte del directorio. Reconstrúyelo con construir_canal.py.');
console.log('Canal de terceros:',PERMITIDAS.length,'fuentes,',m.empresas,'empresas,',fuera.length,'fuentes fuera dan 404,',names.length,'archivos');

// Detiene el build si el canal de terceros pierde su lista o trae algo que no está en ella. Corre con edge/out/assets completo.
import fs from 'node:fs';import {createHash} from 'node:crypto';import {gunzipSync} from 'node:zlib';import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {PERMITIDAS,DE_UNA,FILAS,DIRECTORIO,SIN_PERSONAS} from './alexandria-fuentes.mjs';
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
const propias=new Set(),cat=JSON.parse(lee(CANAL.catalogo+'.bin')).fuentes,publico=JSON.parse(fs.readFileSync('edge/privado/filas/'+(await import('./privado/filas.mjs')).CATALOGO+'.bin')).fuentes;
assert.equal('fc'+sha(lee(CANAL.catalogo+'.bin')).slice(0,24),CANAL.catalogo);
assert.deepEqual(Object.keys(cat).sort(),[...FILAS].sort());assert.deepEqual(Object.keys(cat['sat-donatarias'].tablas),['donatarias_transparencia']);
for(const [s,f] of Object.entries(cat)){assert(!publico[s].retirada,'Fuente retirada en el canal: '+s);for(const [t,x] of Object.entries(f.tablas)){
 const p=publico[s].tablas[t];if(!SIN_PERSONAS.includes(s+'/'+t)){assert.deepEqual(x,p,s+'/'+t);continue}
 // Copia propia, sin personas físicas: nunca la tabla pública.
 assert(x.m!==p.m&&x.filas<=p.filas&&x.clase===p.clase,'El canal volvió a la tabla pública: '+s+'/'+t);const q=JSON.parse(lee(x.m+'.bin'));assert.equal(q.filas,x.filas);
 for(const n of [x.m,...q.datos.archivos,...q.archivos_indice.archivos]){assert.equal(sha(lee(n+'.bin')).slice(0,24),n.slice(-24),n);propias.add(n+'.bin')}}}
assert.equal(propias.size,names.filter(n=>/^f[dmx]/.test(n)).length)
assert.equal(sha(lee('alxfuentes.bin')),CANAL.fichas);assert.deepEqual(Object.keys(JSON.parse(lee('alxfuentes.bin'))).sort(),[...PERMITIDAS].sort());
for(const s of [...FILAS,...DIRECTORIO,...Object.values(DE_UNA)])assert(PERMITIDAS.includes(s),s);
for(const n of names){assert(/^(alx[a-z0-9]{2,60}|fc[a-f0-9]{24}|f[dmx][a-f0-9]{32})\.bin$/.test(n)&&!fs.existsSync(out+n),n);fs.copyFileSync(dir+n,out+n)}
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
// 3. Solo personas morales: los negocios del DENUE sin razón social no se piden, no se cuentan y no se nombran.
for(const q of ['tipo=negocio','tipo=%20negocio','tipo=NEGOCIO','ref=43','clase=comun','clase=protegido&q=tienda'])assert.equal((await pide('v1/directorio?'+q))[0],400,q);
const [d1,dd]=await pide('v1/directorio?limite=20'),[d2,de]=await pide('v1/directorio?q=tienda&limite=20'),[d3,df]=await pide('v1/fuentes/inegi-denue');assert.deepEqual([d1,d2,d3],[200,200,200]);
for(const x of [JSON.stringify(o),t,JSON.stringify(ff),JSON.stringify(dd),JSON.stringify(de),JSON.stringify(df)])assert(!/otros_negocios|tipo=negocio|["= ]negocio\b|dem[aá]s negocios/i.test(x),'El canal nombra los negocios sin razón social');
const sc=JSON.parse(gunzipSync(lee('alxsinclave.bin')));assert(sc.clees.length>200&&sc.v===m.v);
for(const k of [sc.clees[0],sc.clees.at(-1)]){const [s,r]=await pide('v1/establecimientos?clee='+k);assert.equal(s,200);assert.equal(r.filas.length,0,k)}
assert.equal(dd.total,m.n);assert.equal(df.tablas.find(x=>x.nombre==='establecimientos_con_razon_social').filas,m.n-m.empresas);
fs.rmSync('edge/out/code/canal.mjs');
if(m.origen!==JSON.parse(fs.readFileSync('edge/privado/directorio/dirmanifiesto.bin')).v)console.warn('AVISO: el canal de terceros se armó con otro corte del directorio. Reconstrúyelo con construir_canal.py.');
console.log('Canal de terceros:',PERMITIDAS.length,'fuentes,',m.empresas,'empresas,',fuera.length,'fuentes fuera dan 404,',names.length,'archivos');

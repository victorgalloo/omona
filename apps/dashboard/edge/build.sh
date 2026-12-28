#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export NEXT_PUBLIC_READ_ONLY=1 OMONA_EDGE_BUILD=1 NEXT_TELEMETRY_DISABLED=1 WRANGLER_SEND_METRICS=false FICHAS_NEXT=1
export VERCEL_GIT_COMMIT_SHA=$(git rev-parse HEAD)
export NODE_OPTIONS="--require=$PWD/edge/offline.cjs"
rm -rf .next/cache/fetch-cache  # aquí queda el catálogo de fuentes anterior y las fichas salen viejas
../../node_modules/.bin/next build
node edge/pack.mjs
unset NODE_OPTIONS
node -r tsx/cjs edge/derive.cjs
node edge/check.mjs
cp edge/privado/indice.bin edge/out/assets/indice.bin
if [ -f edge/privado/bloques/establecimientos.bin ]; then
  node --input-type=module <<'JS'
import fs from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
import {RUTAS as retiradas} from './edge/retiradas.mjs';
const dir='edge/privado/bloques/', read=n=>fs.readFileSync(dir+n), sha=b=>createHash('sha256').update(b).digest('hex');
for(const r of retiradas)assert(!fs.existsSync(dir+r+'.bin'),'Fuente retirada con datos en edge/privado: '+r+'. Actualiza edge/privado antes de compilar.');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes("from '../retiradas.mjs'"),'edge/privado/api.mjs es anterior al retiro: actualízalo antes de compilar.');
const raw=read('establecimientos.bin');assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`const aprobado='${sha(raw)}'`));
const expected=new Set(['establecimientos.bin','gdl.bin','nl.bin','pad.bin','pli.bin','cov.bin','estimulos.bin']);
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'estimulos','${sha(read('estimulos.bin'))}'`));
for(const id of ['gdl','nl','pad','pli','cov'])assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`${id}:['${sha(read(id+'.bin'))}'`));
const prices=read('precios.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'precios','${sha(prices)}')`));
expected.add('precios.bin');
for(const k of ['historico','transporte','almacenamiento']){
 const name='lp'+k+'.bin', buf=read(name);
 assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(sha(buf)));
 assert(JSON.parse(buf).every(x=>x.recurso===k));expected.add(name);
}
for(const [,,,hash] of JSON.parse(prices).blocks){
 assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin';assert.equal(sha(read(name)),hash);expected.add(name);
}
const expendio=read('expendio.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'expendio','${sha(expendio)}')`));
assert.equal(JSON.parse(expendio).length,3364);
expected.add('expendio.bin');
const logistica=read('logistica.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'logistica','${sha(logistica)}')`));
assert.equal(JSON.parse(logistica).length,1244);
expected.add('logistica.bin');
const buro=read('buro.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'buro','${sha(buro)}')`));
expected.add('buro.bin');
assert.equal(Object.keys(JSON.parse(buro)).length,8);
for(const [n,hash] of Object.values(JSON.parse(buro))){
 assert.match(hash,/^[a-f0-9]{64}$/);assert(n>0 && n<=588*50);
 const bytes=read(hash+'.bin'), rows=JSON.parse(bytes);
 assert.equal(JSON.stringify(rows),bytes.toString('utf8'));
 assert(rows.every(row=>row.length===4 && Number.isInteger(row[0]) && row.slice(1).every(v=>typeof v==='string'&&!/[\[\]]/.test(v)) && /^[A-Z ,]{4,80}$/.test(row[3])));
 assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin', data=read(name);assert.equal(sha(data),hash);assert.equal(JSON.parse(data).length,n);expected.add(name);
}
const extraPrices=read('adicional.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'adicional','${sha(extraPrices)}')`));
expected.add('adicional.bin');
assert.equal(JSON.parse(extraPrices).blocks.length,4);
for(const [,,,hash] of JSON.parse(extraPrices).blocks){
 assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin';assert.equal(sha(read(name)),hash);expected.add(name);
}
const complementPrices=read('complemento.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'complemento','${sha(complementPrices)}')`));
expected.add('complemento.bin');
assert.equal(JSON.parse(complementPrices).blocks.length,38);
for(const [,,,hash] of JSON.parse(complementPrices).blocks){
 assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin';assert.equal(sha(read(name)),hash);expected.add(name);
}
const plants=read('plantas.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'plantas','${sha(plants)}')`));
assert(JSON.parse(plants).blocks.length===104 && JSON.parse(plants).total===176317);
expected.add('plantas.bin');
const usdot=read('usdot.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'usdot','${sha(usdot)}')`));
expected.add('usdot.bin');
const zap=read('zap.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'zap','${sha(zap)}')`));
expected.add('zap.bin');
const cgtma=read('cgtma.bin');
const seduvi=read('seduvi.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'cgtma','${sha(cgtma)}')`));
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'seduvi','${sha(seduvi)}')`));
expected.add('cgtma.bin');
expected.add('seduvi.bin');
const srft=read('srft.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'srft','${sha(srft)}')`));
expected.add('srft.bin');
for(const [ent,n,hash] of JSON.parse(srft)){
 assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin', buf=read(name);
 assert.equal(sha(buf),hash);const rows=JSON.parse(buf);
 assert.equal(rows.length,n);assert(rows.every(row=>row.length===6&&row[1]===ent));expected.add(name);
}
const srft23=read('srft23.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'srft23','${sha(srft23)}')`));
expected.add('srft23.bin');
for(const [ent,n,hash] of JSON.parse(srft23)){
 assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin', buf=read(name);
 assert.equal(sha(buf),hash);const rows=JSON.parse(buf);
 assert.equal(rows.length,n);assert(rows.every(row=>row.length===6&&row[1]===ent&&row[3]===2023));expected.add(name);
}
const crt=read('crt.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'crt','${sha(crt)}')`));
assert.equal(JSON.parse(crt).length,4682);
expected.add('crt.bin');
const actos=read('actos.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'actos','${sha(actos)}')`));
assert.equal(JSON.parse(actos).length,1425);
expected.add('actos.bin');
const matrices=read('matrices.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`leer(env,'matrices','${sha(matrices)}')`));
assert.equal(JSON.parse(matrices).length,153);
expected.add('matrices.bin');
assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`const sello=seleccion==='sociedades'?'${sha(read('sociedades.bin'))}':seleccion==='formas'?'${sha(read('formas.bin'))}':'${sha(read('detalle.bin'))}'`));
for(const [archivo,cantidad] of [['detalle.bin',77553],['formas.bin',861],['sociedades.bin',18048]]){
 const {entidades,total}=JSON.parse(read(archivo));
 assert.equal(Object.keys(entidades).length,32);
 expected.add(archivo);let n=0;
 for(let i=1;i<=32;i++){
  const hash=entidades[String(i).padStart(2,'0')];assert(/^[a-f0-9]{64}$/.test(hash));
  const block=read(hash+'.bin');assert.equal(sha(block),hash);expected.add(hash+'.bin');n+=JSON.parse(block).length;
 }
 assert.equal(n,total);assert.equal(total,cantidad);
}
for(const [,,,hash] of JSON.parse(plants).blocks){
 assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin';assert.equal(sha(read(name)),hash);expected.add(name);
}
const manifests=[raw];
for(const id of ['d0525','d1124','d0524','d1123','d0522','d1121','d0521']){
 const name=id+'.bin',data=read(name);
 assert(fs.readFileSync('edge/privado/api.mjs','utf8').includes(`['${id}','${sha(data)}'`));
 expected.add(name);manifests.push(data);
}
for(const manifest of manifests)for(const [,hash] of JSON.parse(manifest).blocks){assert.match(hash,/^[a-f0-9]{64}$/);const name=hash+'.bin';assert.equal(sha(read(name)),hash);expected.add(name)}
for(const file of fs.readdirSync(dir))assert(expected.has(file),'Bloque ajeno al corte: '+file);
JS
fi
if [ -d edge/privado/bloques ]; then cp edge/privado/bloques/*.bin edge/out/assets/; fi
if [ -f edge/privado/filas.mjs ]; then
  node --input-type=module <<'JS'
import fs from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
import {CATALOGO} from './edge/privado/filas.mjs';
const dir='edge/privado/filas/',out='edge/out/assets/',usa=new Set([CATALOGO]);
const read=n=>{const b=fs.readFileSync(dir+n+'.bin');assert.equal(createHash('sha256').update(b).digest('hex').slice(0,24),n.slice(-24),n);assert(b.length<=25*1024**2);return b};
// Lo ya publicado no se cae por compilar con un edge/privado viejo. Una fuente retirada sigue en el catálogo, sin tablas.
for(const f of ['banxico-series','banxico-pagos-participante','banxico-remesas-municipio','banxico-tarjetas-cat-institucion'])assert(Object.hasOwn(JSON.parse(read(CATALOGO)).fuentes,f),'edge/privado/filas es anterior a '+f+': actualízalo antes de compilar.');
for(const f of Object.values(JSON.parse(read(CATALOGO)).fuentes))for(const t of Object.values(f.tablas??{})){
 const m=JSON.parse(read(t.m));assert.equal(m.filas,t.filas);usa.add(t.m);
 for(const n of [...m.datos.archivos,...m.archivos_indice.archivos]){read(n);usa.add(n)}
}
assert.deepEqual(fs.readdirSync(dir).sort(),[...usa].map(n=>n+'.bin').sort());
for(const n of usa){assert(/^[a-z0-9]{2,64}$/.test(n)&&!fs.existsSync(out+n+'.bin'));fs.copyFileSync(dir+n+'.bin',out+n+'.bin')}
assert(fs.readdirSync(out).length<=19000);console.log('Filas:',usa.size,'archivos');
JS
fi
if grep -q "'/datos/v1/directorio'" edge/worker.mjs; then
  # La ruta ya es pública: sin sus datos, este build la quitaría sin aviso. Vienen con edge/privado.
  [ -f edge/privado/directorio.mjs ] || { echo 'Falta edge/privado/directorio.mjs: actualiza edge/privado antes de compilar.' >&2; exit 1; }
  # La caja de /datos busca por nombre con vista=lista: con un directorio.mjs anterior, ninguna búsqueda por nombre contestaría.
  grep -q "enum: \['lista'\]" edge/privado/directorio.mjs || { echo 'edge/privado/directorio.mjs es anterior a la búsqueda por nombre: actualiza edge/privado antes de compilar.' >&2; exit 1; }
  node --input-type=module <<'JS'
import fs from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
import {SELLO} from './edge/privado/directorio.mjs';
const dir='edge/privado/directorio/',out='edge/out/assets/',sha=b=>createHash('sha256').update(b).digest('hex'),names=fs.readdirSync(dir).sort();
const manifiesto=fs.readFileSync(dir+'dirmanifiesto.bin');assert.equal(sha(manifiesto),SELLO);
assert.equal(sha(names.filter(n=>n!=='dirmanifiesto.bin').map(n=>n+' '+sha(fs.readFileSync(dir+n))+'\n').join('')),JSON.parse(manifiesto).huella);
for(const n of names){assert(/^dir[a-z0-9]{2,60}\.bin$/.test(n)&&!fs.existsSync(out+n));fs.copyFileSync(dir+n,out+n)}
// Con la recarga mensual del SAT, un edge/privado de otro mes regresaría a un corte viejo: quien salió de una lista volvería a aparecer.
const corte=JSON.parse(manifiesto).fuentes.find(f=>f.slug==='sat-lista-69').corte,vig=process.env.HOME+'/.hermes/omona/encargos/mas-grande-2312/directorio/recarga/vigente.json';
if(fs.existsSync(vig)){const v=JSON.parse(fs.readFileSync(vig));assert(corte>=v.corte,`edge/privado trae las listas del SAT del ${corte} y en línea están las del ${v.corte}: cópialo de ${v.edge}/privado`)}
assert(fs.readdirSync(out).length<=19000);console.log('Directorio:',names.length,'archivos');
JS
  # Los demás negocios del DENUE (tipo=negocio) envuelven al directorio: mismo control.
  if [ ! -f edge/privado/negocios.mjs ] || ! grep -q "'./negocios.mjs'" edge/privado/api.mjs; then echo 'Falta edge/privado/negocios.mjs: actualiza edge/privado antes de compilar.' >&2; exit 1; fi
  node --input-type=module <<'JS'
import fs from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
import {SELLO_NEG} from './edge/privado/negocios.mjs';
const dir='edge/privado/negocios/',out='edge/out/assets/',sha=b=>createHash('sha256').update(b).digest('hex'),names=fs.readdirSync(dir).sort();
const manifiesto=fs.readFileSync(dir+'negmanifiesto.bin'),m=JSON.parse(manifiesto);assert.equal(sha(manifiesto),SELLO_NEG);
assert.equal(sha(names.filter(n=>!['negmanifiesto.bin','negretiros.bin'].includes(n)).map(n=>n+' '+sha(fs.readFileSync(dir+n))+'\n').join('')),m.huella);
assert.equal(JSON.parse(fs.readFileSync(dir+'negretiros.bin')).v,m.v);
for(const n of names){assert(/^neg[a-z0-9]{2,60}\.bin$/.test(n)&&!fs.existsSync(out+n));fs.copyFileSync(dir+n,out+n)}
assert(fs.readdirSync(out).length<=19000);console.log('Negocios:',names.length,'archivos');
JS
fi
# Canal de terceros (/datos/alexandria): solo la lista de alexandria-fuentes.mjs. Si falta la lista, el paquete o el filtro, no hay build.
grep -q "esCanal(u.pathname)" edge/worker.mjs || { echo 'edge/worker.mjs perdió el canal de terceros.' >&2; exit 1; }
[ -f edge/privado/alexandria.mjs ] || { echo 'Falta edge/privado/alexandria: actualiza edge/privado antes de compilar.' >&2; exit 1; }
node edge/alexandria-check.mjs
edge/node_modules/.bin/wrangler deploy --dry-run --config edge/wrangler.jsonc
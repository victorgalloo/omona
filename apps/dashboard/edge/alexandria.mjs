// Canal para catálogos de terceros: las mismas consultas de Datos MX, solo con las fuentes de alexandria-fuentes.mjs.
// La lista se aplica aquí y en los paquetes (privado/alexandria no contiene lo demás). Una fuente nueva queda fuera hasta que se agregue a mano.
import {consulta,esquema} from './privado/api.mjs';
import {rest as filas} from './privado/filas.mjs';
import {rest as directorio} from './privado/directorio.mjs'; // no negocios.mjs: aquí no se sirven los negocios sin razón social
import {CANAL} from './privado/alexandria.mjs';
import {especificacion,llms} from './alexandria-openapi.mjs';
import {PERMITIDAS,DE_UNA} from './alexandria-fuentes.mjs';
export const RAIZ='/datos/alexandria',BASE=RAIZ+'/v1/',DOCS='https://omona.tech'+RAIZ+'/openapi.json';
export const esCanal=p=>p===RAIZ||p.startsWith(RAIZ+'/');
const cab={'cache-control':'private, no-store','x-robots-tag':'noindex'};
const json=(o,status=200,extra={})=>Response.json(o,{status,headers:{...cab,...extra}});
const no=(status,error,extra={})=>json({error,status,...extra,docs:DOCS},status);
const fuera=()=>no(404,'Source not available in this API. See /datos/alexandria/v1/fuentes for the sources it serves.');
let memo;
async function fichas(env){
 if(memo)return memo;
 const r=await env.ASSETS.fetch(new Request('https://assets.internal/alxfuentes.bin',{redirect:'manual'}));if(r.status!==200)throw Error();
 const b=await r.arrayBuffer(),h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
 if(h!==CANAL.fichas)throw Error();
 const o=JSON.parse(new TextDecoder().decode(b));
 // Lo que no esté en la lista no sale aunque alguien lo empaquete.
 return memo=Object.fromEntries(PERMITIDAS.map(s=>[s,o[s]]));
}
// /establecimientos comparte bloques con la API pública: quita las claves que el canal no sirve, también de la cuenta y del cursor.
let sin;
async function sinClaves(env,v,q){
 if(!sin){const r=await env.ASSETS.fetch(new Request('https://assets.internal/alxsinclave.bin',{redirect:'manual'}));if(r.status!==200)throw Error();
  const o=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();if(o.v!==CANAL.version)throw Error();sin={por:o.por,clees:new Set(o.clees)}}
 const filas=v.filas.filter(f=>!sin.clees.has(f.clee)),cursor=v.siguiente?.slice(-28);
 return {...v,filas,siguiente:cursor&&sin.clees.has(cursor)&&filas.length?v.siguiente.slice(0,-28)+filas.at(-1).clee:v.siguiente,cobertura_parcial:v.cobertura_parcial-sin.por[q.get('seleccion')??q.get('corte')??'2026-11-25']};
}
const de=(ruta,q)=>new URL('https://omona.tech/datos/v1/'+ruta+(q?.toString()?'?'+q:''));
const solo=(q,ok)=>[...q.keys()].filter(k=>!ok.includes(k));
/** GET /datos/alexandria/… Devuelve una Response siempre. El límite por IP lo aplica worker.mjs. */
export async function atender(req,entorno,u){
 if(req.method!=='GET'&&req.method!=='HEAD')return json({error:'Read only.',status:405},405,{allow:'GET, HEAD'});
 const p=u.pathname,q=u.searchParams;
 if(p===RAIZ+'/openapi.json')return json(especificacion());
 if(p===RAIZ+'/llms.txt')return new Response(llms(),{headers:{...cab,'content-type':'text/plain; charset=utf-8'}});
 if(!p.startsWith(BASE))return no(404,'Not found.');
 const ruta=p.slice(BASE.length),env={...entorno,CANAL};
 if(u.search.length>3000)return no(400,'Query too long.');
 if(new Set(q.keys()).size!==q.size)return no(400,'Each parameter can be sent only once.');
 // Vale para todas las rutas: pedir una fuente que no está en la lista contesta 404, no un filtro vacío.
 if(q.has('fuente')&&!PERMITIDAS.includes(q.get('fuente').trim()))return fuera();
 if(ruta==='fuentes'){
  if(q.size)return no(400,'This route takes no parameters.');
  const f=Object.values(await fichas(env));
  return json({total:f.length,fuentes:f.map(({slug,nombre,institucion,corte,corte_directorio,licencia,url_oficial,rutas,tablas})=>({slug,nombre,institucion,corte,...(corte_directorio&&{corte_directorio}),licencia,url_oficial,rutas,tablas}))});
 }
 if(ruta.startsWith('fuentes/')){
  const s=ruta.slice(8);if(!PERMITIDAS.includes(s))return fuera();
  return q.size?no(400,'This route takes no parameters.'):json((await fichas(env))[s]);
 }
 if(ruta==='filas'||ruta==='filas/fuentes')return json(...await filas(env,de(ruta,q)));
 if(ruta==='directorio')return json(...await directorio(env,de(ruta,q)));
 if(ruta==='empresa'){
  if(solo(q,['rfc']).length||!q.get('rfc'))return no(400,'Send rfc: a 12-character company tax ID.');
  const [r,s]=await directorio(env,de('directorio',new URLSearchParams({tipo:'empresa',rfc:q.get('rfc'),limite:'1'})));
  if(s!==200)return json(r,s);
  const {resultados:[empresa],cobertura,avisos,nota}=r;
  return empresa?json({encontrada:true,empresa,cobertura,avisos,nota}):json({encontrada:false,cobertura,nota},404);
 }
 if(ruta==='buscar'){
  const x=solo(q,['q','limite','offset']);if(x.length||!q.get('q'))return no(400,'Send q (company name). Optional: limite (1-20) and offset.');
  const a=new URLSearchParams({tipo:'empresa',q:q.get('q')});if(q.has('limite'))a.set('limite',q.get('limite'));if(q.has('offset'))a.set('desde',q.get('offset'));
  const [r,s]=await directorio(env,de('directorio',a));if(s!==200)return json(r,s);
  const {resultados,total,desde,limite,siguiente,palabras,cobertura,avisos,nota}=r;
  return json({empresas:resultados,total,offset:desde,limite,siguiente,palabras,cobertura,avisos,nota});
 }
 if(Object.hasOwn(DE_UNA,ruta)&&PERMITIDAS.includes(DE_UNA[ruta])){
  let v=await consulta(env,ruta,Object.fromEntries(q),true);if(v&&ruta==='establecimientos')v=await sinClaves(env,v,q);
  return v?json({fuente_slug:DE_UNA[ruta],...v}):no(400,'Parameters not accepted.',{parametros:Object.keys(esquema[ruta])});
 }
 return no(404,'Not found.');
}

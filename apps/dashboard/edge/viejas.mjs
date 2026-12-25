// Rutas que existieron y ya no se sirven igual. Las que tienen reemplazo redirigen; las demás dicen que ya no existen (410) o que nunca existieron (404).
// Un 503 es solo para fallas: aquí no se usa.
import {rfcValido,RFC13} from '../src/lib/datosMxIdentidad.ts';
import {FUENTES,retirada} from './retiradas.mjs';
const SITIO='https://omona.tech';
const base={'cache-control':'private, no-store','x-robots-tag':'noindex'};
const limpia=s=>s.normalize('NFC').replace(/[\p{Cc}\p{Zl}\p{Zp}\s]+/gu,' ').trim();
/** Texto para el buscador: el mismo tope de 80 que su campo. Un RFC de persona no se vuelve a escribir en ninguna liga. */
function texto(s){
 const t=[...limpia(s)].slice(0,80).join('').trim();
 return RFC13.test(t.toUpperCase().replace(/[ .-]/g,''))?'':t;
}
const lee=s=>{try{return decodeURIComponent(s)}catch{return null}};
function ir(u,status,destino,cuerpo){
 // Siempre dentro del sitio: el destino empieza con una sola diagonal. www y http van directo al dominio, en un solo salto.
 if(!/^\/(?![\/\\])/.test(destino))return new Response(null,{status:404,headers:base});
 const directo=u.host==='www.omona.tech'?SITIO:u.protocol!=='https:'?'https://'+u.host:'';
 const headers={...base,location:directo+destino};
 return cuerpo?Response.json({...cuerpo,status},{status,headers}):new Response(null,{status,headers});
}
const buscar=(u,status,q)=>ir(u,status,'/datos'+(q?'?q='+encodeURIComponent(q):''));
function yaNo(req,titulo,frase,liga='/datos',rotulo='Buscar empresas en Datos MX',extra={}){
 if(req.headers.get('accept')?.includes('text/html'))return new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo} · Datos MX</title></head><body style="font:18px/1.6 sans-serif;max-width:42rem;margin:12vh auto;padding:0 6vw;color:#f0f0fa;background:#000"><h1>${titulo}</h1><p>${frase}</p><p><a style="color:inherit" href="${liga}">${rotulo}</a></p></body></html>`,{status:410,headers:{...base,'content-type':'text/html; charset=utf-8'}});
 return Response.json({error:titulo+'. '+frase,status:410,en_su_lugar:SITIO+liga,...extra},{status:410,headers:base});
}
const noHay=(error,extra={})=>Response.json({error,status:404,rutas:SITIO+'/datos/openapi.json',...extra},{status:404,headers:base});

/** Respuesta de una ruta vieja, o undefined si la ruta no es de estas. */
export function vieja(req,u,routes,vivas){
 const raw=u.pathname,lectura=req.method==='GET'||req.method==='HEAD';
 // El MCP de los verificadores se anunció en /mcp del 10 al 17 de diciembre de 2026. Un 308 conserva el POST.
 if(/^\/mcp\/?$/.test(raw)&&(lectura||req.method==='POST'))return ir(u,308,'/datos/mcp',{error:'El conector de los verificadores (SPF, cabeceras y visibilidad en IA) que se anunció en esta dirección ya no existe. El de Datos MX está en /datos/mcp y tiene otras herramientas.',en_su_lugar:SITIO+'/datos/mcp'});
 if(!lectura||!/^\/(?:(?:mcp|datos)\/|en\/data(?:\/|$))/.test(raw))return;
 if(raw.startsWith('/mcp/'))return yaNo(req,'Este conector ya no existe','Los verificadores que se anunciaron en /mcp se retiraron. El conector de Datos MX está en /datos/mcp.','/datos','Ir a Datos MX',{mcp:SITIO+'/datos/mcp'});
 let m;
 if(m=/^\/datos\/empresa(?:\/([^/]*))?\/?$/.exec(raw)){
  const rfc=limpia(lee(m[1]??'')??'').toUpperCase().replace(/\.JSON$/,'');
  return rfcValido(rfc)?buscar(u,302,rfc):yaNo(req,'Esta ficha ya no existe','Las fichas por empresa ahora se consultan en el buscador. Solo hay empresas, con RFC de 12 caracteres.');
 }
 if(raw.startsWith('/datos/empresa/'))return yaNo(req,'Esta ficha ya no existe','Las fichas por empresa ahora se consultan en el buscador. Solo hay empresas, con RFC de 12 caracteres.');
 // La página en inglés no tiene buscador.
 if(/^\/en\/data\/?$/.test(raw)){const q=texto(u.searchParams.get('q')??'');return q?buscar(u,302,q):undefined}
 if(m=/^\/(?:datos|en\/data)\/buscar(?:\/([^/]+))?\/?$/.exec(raw))return buscar(u,308,texto(u.searchParams.get('q')??lee(m[1]??'')??''));
 if(/^\/datos\/listas(\/|$)/.test(raw))return yaNo(req,'Estos listados ya no existen','Se retiraron los listados por padrón. Puedes buscar cada empresa por nombre o RFC.');
 if(!raw.startsWith('/datos/v1/')||raw.includes('//')||/%2f|%5c/i.test(raw))return;
 const p=lee(raw)?.replace(/\/$/,'');
 if(p===undefined)return;
 const [a,b,...resto]=p.slice(10).split('/');
 if(a==='empresa'&&b&&!resto.length){
  const rfc=limpia(b).toUpperCase().replace(/\.JSON$/,'');
  return rfcValido(rfc)?ir(u,308,'/datos/v1/empresa?rfc='+encodeURIComponent(rfc)):noHay('Usa /datos/v1/empresa?rfc= con un RFC de empresa de 12 caracteres.');
 }
 if(u.host==='www.omona.tech'||u.protocol!=='https:'||vivas.includes(p)||Object.hasOwn(routes,p)||retirada(p))return;
 if((a==='uso'||a==='eco')&&!b)return yaNo(req,'Esta consulta ya no existe','Las rutas vigentes están en /datos/openapi.json.','/datos/openapi.json','Ver las rutas vigentes');
 // Antes cada fuente se leía en /datos/v1/<fuente>/<tabla>.
 if(b&&!resto.length&&(Object.hasOwn(routes,'/datos/v1/fuentes/'+a)||Object.hasOwn(FUENTES,a)))return yaNo(req,'Esta consulta ya no existe','Las fuentes que se leen fila por fila están en /datos/v1/filas/fuentes.','/datos/v1/filas/fuentes','Ver las fuentes disponibles',{rutas:SITIO+'/datos/openapi.json'});
 return noHay('Esta ruta no existe.');
}

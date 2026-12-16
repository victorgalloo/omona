import { renderToStaticMarkup as html } from 'react-dom/server.browser';
import { EmpresaPublica } from '@/components/site/EmpresaPublica';
import { BotonWhatsApp } from '@/components/site/BotonWhatsApp';
import { RFC12 } from '@/lib/datosMxIdentidad';
import { metasDe, WORKER, DATOS } from '@/lib/datosMx';
import { fichaDe } from '@/lib/datosMxEmpresa';
import { whatsappHref } from '@/lib/whatsapp';
import { css, fonts } from 'estilo';

const menu = `const b=document.querySelector('[aria-controls="menu-movil"]'),m=document.getElementById('menu-movil');
function show(v){m.hidden=!v;b.setAttribute('aria-expanded',String(v));b.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú')}
b.onclick=()=>show(m.hidden);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){show(false);b.focus()}});`;
const inicio = `<!doctype html><html lang="es-MX" data-theme="light" class="${fonts}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">`;
const estilo = `<style>${css}#menu-movil{max-height:calc(100dvh - 4rem);overflow:auto}main{overflow-wrap:anywhere}</style></head><body class="font-sans antialiased">`;
const fin = `<script>${menu}</script></body></html>`;
const error = inicio+'<title>Datos MX</title><meta name="robots" content="noindex"></head><body><main><h1>Ficha no disponible</h1><a href="/datos">Datos MX</a> · <a href="/datos/avisos">Avisos y correcciones</a></main></body></html>';
async function leer(res, limite){
  if(!res.ok || !res.body) throw Error();
  const reader=res.body.getReader(), d=new TextDecoder(); let text='';
  while(true){const {value,done}=await reader.read();if(done)return text+d.decode();
    limite-=value.byteLength;if(limite<0){await reader.cancel();throw Error()}
    text+=d.decode(value,{stream:true});}
}
function render(rfc,empresa,fuentes){
  const fs=JSON.parse(fuentes), data=JSON.parse(empresa);
  if(!fs.fuentes?.length || typeof data.encontrado!=='boolean')throw Error();
  const cortes=Object.fromEntries(Object.values(metasDe(fs)).map(m=>[m.slug,m.corte]));
  const f=fichaDe(rfc,data,cortes);if(!f)return null;
  const url=DATOS+'/empresa/'+encodeURIComponent(rfc);
  const head=html(<><title>{f.titulo} | Datos MX</title><meta name="description" content={f.descripcion}/>
    <link rel="canonical" href={url}/><meta name="robots" content={f.indexable?'index, follow':'noindex, follow'}/>
    <meta property="og:title" content={f.titulo}/><meta property="og:description" content={f.descripcion}/>
    <meta property="og:url" content={url}/><meta property="og:type" content="article"/><meta property="og:locale" content="es_MX"/></>);
  const body=html(<><EmpresaPublica ficha={f}/><BotonWhatsApp/></>).replace(whatsappHref('/datos/empresa/'),whatsappHref('/datos/empresa/'+encodeURIComponent(rfc)));
  return head+'<!--estilo-->'+body;
}
export default {async fetch(request,env,ctx){
  const headers=new Headers({'content-type':'text/html; charset=utf-8','cache-control':'private, no-store','x-robots-tag':'noindex, nofollow','x-content-type-options':'nosniff','x-omona-html':'cloudflare-worker:omona-fichas-mx:'+env.VERSION.id,
    'content-security-policy':"default-src 'none'; style-src 'unsafe-inline'; font-src data:; script-src 'unsafe-inline'; img-src data: https:; base-uri 'none'; frame-ancestors 'none'"});
  const reply=(status,text=error)=>new Response(request.method==='HEAD'?null:text,{status,headers});
  const u=new URL(request.url);
  if(!['GET','HEAD'].includes(request.method))return reply(405);
  if(u.search || u.pathname.length>60 || !u.pathname.startsWith('/datos/empresa/') || request.headers.has('rsc') || request.headers.has('next-router-prefetch'))return reply(404);
  let raw;try{raw=decodeURIComponent(u.pathname.slice('/datos/empresa/'.length))}catch{return reply(404)}
  const rfc=raw.toUpperCase();if(!/^[a-zA-ZñÑ&0-9]{12}$/.test(raw)||!RFC12.test(rfc))return reply(404);
  const id=encodeURIComponent(rfc);
  if(raw!==rfc){headers.set('location',DATOS+'/empresa/'+id);return reply(308,'')}
  let etapa='datos';
  try{
    const api=async path=>leer(await env.DATOS.fetch(WORKER+'/v1/'+path,{redirect:'manual',headers:{accept:'application/json','x-omona-origen':'web'},signal:AbortSignal.timeout(3500)}),2097152);
    const [empresa,fuentes]=await Promise.all([api('empresa?rfc='+id+'&detalle=completo'),api('fuentes')]);
    // No se puede acertar una página retirada: la clave exige ambos documentos vivos.
    etapa='digest';
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(rfc+'\n'+empresa+'\n'+fuentes))),x=>x.toString(16).padStart(2,'0')).join('');
    const key=new Request('https://omona-fichas-mx.victor-3aa.workers.dev/'+env.VERSION.id+'/'+hash+'.txt');
    etapa='cache';
    const cache=globalThis.caches?.default;
    let hit=await cache?.match(key).catch(()=>null), via='cache';
    etapa='assets';
    if(!hit){hit=await env.PUBLICAS.fetch('https://assets.local/'+hash+'.txt');via='asset'}
    if(!hit.ok && hit.status!==404)throw Error();
    etapa=hit.ok?'lectura':'render';
    const fragment=hit.ok?await leer(hit,2097152):render(rfc,empresa,fuentes);
    if(!fragment)return reply(404);
    if(!hit.ok){via='ssr';if(cache)ctx.waitUntil(cache.put(key,new Response(fragment,{headers:{'Cache-Control':'public,max-age=86400'}})).catch(()=>{}))}
    headers.set('x-ficha-via',via);
    headers.set('x-ficha-index',fragment.includes('name="robots" content="index, follow"')?'yes':'no');
    return reply(200,inicio+fragment.replace('<!--estilo-->',()=>estilo)+fin);
  }catch{headers.set('x-ficha-error',etapa);console.error(JSON.stringify({event:'ficha_unavailable'}));return reply(503)}
}};
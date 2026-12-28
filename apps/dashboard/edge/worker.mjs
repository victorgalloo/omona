import {atender} from './privado/api.mjs';
import {retirada,aviso,MOTIVO,sinRetiradas} from './retiradas.mjs';
import {vieja} from './viejas.mjs';
import {esCanal,atender as canal} from './alexandria.mjs';
import manifest from './out/manifest.json';
const {routes,headers,redirects}=manifest;
// Consulta por programa: solo en omona.tech, con límite por IP.
const VIVAS=['/datos/v1/buscar','/datos/v1/empresa','/datos/v1/establecimientos','/datos/v1/contratos','/datos/v1/precios','/datos/v1/tarifas','/datos/v1/estimulos','/datos/v1/plantas','/datos/v1/usdot','/datos/v1/zapopan','/datos/v1/cgtma','/datos/v1/seduvi','/datos/v1/srft','/datos/v1/crt','/datos/v1/expendio','/datos/v1/logistica','/datos/v1/buro','/datos/v1/matrices','/datos/v1/actos','/datos/v1/filas','/datos/v1/filas/fuentes','/datos/v1/directorio','/datos/mcp'];
const vary='Accept, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Url';
function err(status){
 const headers={'cache-control':'private, no-store','x-robots-tag':'noindex'};
 if(status===405)headers.allow='GET, HEAD';
 if(status===503)headers['retry-after']='60';
 const message=status===503?'Servicio no disponible por ahora. Intenta de nuevo en un minuto.':status===405?'Solo lectura. No se guardó ni envió nada.':'Recurso no disponible.';
 return Response.json({error:message,status},{status,headers});
}
const redirect=(url,status)=>new Response(null,{status,headers:{location:url,'cache-control':'no-store'}});
const readOnly=r=>r.method==='GET'||r.method==='HEAD';
async function asset(env,key,req){
 const [id,type,extra]=routes[key];
 const h=new Headers();
 if(req?.headers.has('range')&&/^(video\/|application\/pdf)/.test(type))h.set('range',req.headers.get('range'));
 const r=await env.ASSETS.fetch(new Request('https://assets.internal/'+id+'.bin',{headers:h,redirect:'manual'}));
 if(!r.ok)return err(r.status===416?416:503);
 const out=new Headers(r.headers);out.set('content-type',type);out.delete('location');out.delete('content-disposition');
 out.set('cache-control',key.startsWith('/_next/static/')?'public,max-age=31536000,immutable':'public,max-age=0,must-revalidate');
 if(type.startsWith('text/html')||type==='text/x-component')out.set('vary',vary);
 for(const [k,v] of Object.entries(extra))out.set(k,v);
 if(key.startsWith('/md/')||key==='/md')out.set('x-robots-tag','noindex');
 return new Response(r.body,{status:r.status,headers:out});
}
function baja(req,u,fuente){
 if(!readOnly(req))return err(405);
 const headers={'cache-control':'private, no-store','x-robots-tag':'noindex'};
 if(u.pathname.startsWith('/datos/fuentes/')&&req.headers.get('accept')?.includes('text/html'))return new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fuente retirada · Datos MX</title></head><body style="font:18px/1.6 sans-serif;max-width:42rem;margin:12vh auto;padding:0 6vw;color:#0a0a0f;background:#fff"><h1>Fuente retirada</h1><p>${MOTIVO}</p><p><a style="color:inherit" href="/datos/fuentes">Ver las fuentes disponibles</a></p></body></html>`,{status:410,headers:{...headers,'content-type':'text/html; charset=utf-8'}});
 return Response.json(aviso(fuente),{status:410,headers});
}
async function route(req,env,u){
 if(u.host==='omona.tech'&&u.protocol==='https:'&&esCanal(u.pathname)){
  const ip=req.headers.get('cf-connecting-ip');if(!ip||!env.CUPO_EMPRESAS)return err(503);
  if(!(await env.CUPO_EMPRESAS.limit({key:ip})).success)return Response.json({error:'Temporary limit.',status:429},{status:429,headers:{'retry-after':'60','cache-control':'private, no-store'}});
  return canal(req,{...env,ASSETS:sinRetiradas(env.ASSETS)},u);
 }
 if(u.host!=='www.omona.tech'&&u.protocol==='https:'){const f=retirada(u.pathname);if(f)return baja(req,u,f)}
 if(u.host==='omona.tech'&&VIVAS.includes(u.pathname)){
  if(u.pathname==='/datos/mcp'&&req.method!=='POST')return err(405);
  const ip=req.headers.get('cf-connecting-ip');if(!ip||!env.CUPO_EMPRESAS)return err(503);
  if(!(await env.CUPO_EMPRESAS.limit({key:ip})).success)return Response.json({error:'Límite temporal.'},{status:429,headers:{'retry-after':'60'}});
  return atender(req,{...env,ASSETS:sinRetiradas(env.ASSETS)},u);
 }
 const v=vieja(req,u,routes,VIVAS);if(v)return v;
 if(!readOnly(req))return err(405);
 const raw=u.pathname;
 if(u.host==='www.omona.tech'||u.protocol!=='https:'){
   u.protocol='https:';if(u.host==='www.omona.tech')u.host='omona.tech';
   return redirect(u.href,308);
 }
 if(raw==='/robots.txt'&&u.host!== 'omona.tech')return new Response('User-agent: *\nDisallow: /\n');
 let p;try{p=decodeURIComponent(raw)}catch{return err(400)}
 if(/%2f|%5c/i.test(raw)||/[\x00-\x1f\\?#%]/.test(p)||p.includes('//'))return err(400);
 if(p!=='/'&&p.endsWith('/'))return redirect(raw.slice(0,-1)+u.search,308);
 for(const rule of redirects){
  const s=rule.source;
  if(p===s||(s.endsWith('/:path*')&&(p===s.slice(0,-7)||p.startsWith(s.slice(0,-6))))) {
   if(!/^\/(?!\/)/.test(rule.destination))return err(404);
   return redirect(rule.destination+u.search,rule.statusCode);
  }
 }
 if(p==='/api/query-mx')return u.search==='?id=denue'?asset(env,p,req):err(404);
 if(VIVAS.includes(p))return Response.json({error:'Esta ruta solo responde en https://omona.tech.',status:404},{status:404});
 // La aplicación anterior ya no vive aquí: no existe, no está caída.
 if(/^\/(login|signup|forgot-password|admin|settings|calendar|broadcast|leads|tasks|test|inbox|analytics|handoff|onboarding|api|ingest|auth)(\/|$)/.test(p))return err(404);
 if(/^\/(datos\/(b|d)|b|d)(\/|$)/.test(p)||/\.bin$/i.test(p))return err(404);
 if(p==='/_next/image'){
 const src=u.searchParams.get('url'),w=Number(u.searchParams.get('w')),q=Number(u.searchParams.get('q'));
 if(!src?.startsWith('/')||!/^image\/(png|jpeg|webp|avif|gif)$/.test(routes[src]?.[1])||!Number.isInteger(w)||w<1||w>3840||!Number.isInteger(q)||q<1||q>100)return err(400);
 const resized='I'+JSON.stringify([src,w,q]);const img=await asset(env,routes[resized]&&req.headers.get('accept')?.includes('image/webp')?resized:src);img.headers.set('vary','Accept');return img;
 }
 const md=p==='/md'||p.startsWith('/md/')||(!p.includes('.')&&req.headers.get('accept')?.includes('text/markdown'));
 if(p==='/md'||p.startsWith('/md/'))p=p.slice(3)||'/';
 if(md&&p==='/api/query-mx')return err(404);
 const key=md?'/md'+(p==='/'?'':p):req.headers.get('rsc')==='1'&&routes['R'+p]?'R'+p:p;
 if(p!=='/_not-found'&&Object.hasOwn(routes,key)){
  const r=await asset(env,key,req);
  if(p==='/datos'&&u.searchParams.has('q'))r.headers.set('x-robots-tag','noindex, follow'); // una búsqueda es la misma página
  return r;
 }
 return err(404);
}
export default {async fetch(req,env){
 const u=new URL(req.url);
 const preview=u.host==='omona-origen-1712.victor-3aa.workers.dev';
 const known=preview||u.host==='omona.tech'||u.host==='www.omona.tech';
 let r;try{r=known?await route(req,env,u):err(421)}catch{r=err(503)}
 const h=new Headers(r.headers);
 for(const group of headers)if(group.source==='/(.*)'||(u.pathname==='/'&&group.source==='/'&&!r.headers.has('link'))||(group.source==='/deck/:path*'&&/^\/deck(?:\/|$)/.test(decodeSafe(u.pathname))))for(const {key,value} of group.headers)if(!h.has(key))h.set(key,value);
 h.set('strict-transport-security','max-age=63072000');h.set('x-omona-web','cloudflare:'+ (env.VERSION?.id||'local'));
 if(r.status===503&&!h.has('retry-after'))h.set('retry-after','60');
 if(preview||!known)h.set('x-robots-tag','noindex, nofollow, noarchive');
 if(u.host==='omona.tech'&&u.pathname==='/'&&r.ok&&h.get('content-type')?.startsWith('text/html'))h.set('link','</datos/openapi.json>; rel="service-desc", </llms.txt>; rel="describedby"');
 h.set('referrer-policy','no-referrer');
 if(!u.pathname.startsWith('/_next/static/')||!r.ok)h.set('cache-control','private, no-store');
 h.set('content-security-policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; form-action 'none'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'");
 // El globo pide sus calles a OpenFreeMap y, si la persona lo toca, su ubicación. Solo en esas tres páginas.
 if(/^\/datos\/en-vivo(\/(sombra|antes-y-despues))?$/.test(u.pathname)&&r.ok){
  h.set('content-security-policy',h.get('content-security-policy').replace("connect-src 'self'","connect-src 'self' https://tiles.openfreemap.org"));
  h.set('permissions-policy','camera=(), microphone=(), geolocation=(self)');
 }
 return new Response(req.method==='HEAD'?null:r.body,{status:r.status,headers:h});
}};
function decodeSafe(p){try{return decodeURIComponent(p)}catch{return ''}}
import assert from 'node:assert/strict';
import { marca } from '../src/lib/miel';
import { senuelo } from '../src/lib/senuelo';
async function run() {
  const h=new Headers({host:'omona.tech','user-agent':'curl/8','cf-ray':'qa',
    'cf-connecting-ip':'192.0.2.1','x-vercel-forwarded-for':'104.16.0.1'});
  const key=marca(h);
  assert.equal(key.length,64);
  h.set('x-forwarded-for','192.0.2.2'); assert.equal(marca(h),key);
  for (const [name,value] of [['x-vercel-forwarded-for','192.0.2.1'],['cf-worker','x'],
    ['cf-connecting-ip','104.16.0.2'],['user-agent','Googlebot'],['user-agent','Mozilla/5.0'],['host','example.invalid']]) {
    const next=new Headers(h); next.set(name,value); assert.equal(marca(next),'');
  }
  process.env.VERCEL_ENV='production'; process.env.VERCEL_OIDC_TOKEN='local';
  const req=new Request('https://omona.tech/wordpress/readme.html?prueba',{headers:h});
  let body: unknown;
  globalThis.fetch=async (_,opts)=>{ body=opts?.body; return new Response('900'); };
  const res=await senuelo(req); assert.equal(body,key); assert.equal(res.status,429);
  assert.equal(res.headers.get('retry-after'),'900'); assert.equal(res.body,null);
  globalThis.fetch=async ()=>{throw new Error('local');}; assert.equal((await senuelo(req)).status,404);
  process.env.MIEL_OFF='1'; globalThis.fetch=async ()=>new Response('900');
  assert.equal((await senuelo(req)).status,404);
  console.log('OK: proxy, spoofing, exclusiones, privacidad, 429, fallo abierto y apagado');
}
void run();

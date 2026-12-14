import { DurableObject } from 'cloudflare:workers';
import { init, limpia, hit } from './contador.mjs';
const enc = s=>new TextEncoder().encode(s);
const decode = s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const parse = s=>JSON.parse(new TextDecoder().decode(decode(s)));
const issuer = 'https://oidc.vercel.com/victorgalloomona';
let keys=[], refresh=0;
async function valid(jwt) {
  const [h,p,s,extra]=jwt.split('.');
  if (!s || extra!==undefined || jwt.length>8192) return false;
  const header=parse(h), c=parse(p), now=Date.now()/1000;
  if (header.alg!=='RS256' || ![issuer,'https://oidc.vercel.com'].includes(c.iss)
    || c.aud!=='https://vercel.com/victorgalloomona'
    || c.sub!=='owner:victorgalloomona:project:dashboard:environment:production'
    || !Number.isFinite(c.exp) || c.exp<=now || !(c.iat<=now+30) || c.nbf>now+30) return false;
  if (now>=refresh) {
    const r=await fetch(issuer+'/.well-known/jwks',{redirect:'error',cf:{cacheTtl:300,cacheEverything:true}});
    if (!r.ok) return false;
    keys=(await r.json()).keys; refresh=now+300;
  }
  const jwk=keys.find(k=>k.kid===header.kid && k.kty==='RSA');
  if (!jwk) return false;
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  return crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(s),enc(h+'.'+p));
}
const reply=(value,status=200)=>Response.json(value,{status,headers:{'cache-control':'private, no-store'}});
export class Miel extends DurableObject {
  constructor(ctx,env) {
    super(ctx,env);
    this.q=(sql,...args)=>ctx.storage.sql.exec(sql,...args).toArray();
    init(this.q);
  }
  async alarm() {
    limpia(this.q,Date.now());
    if (['marcas','avisos','control'].some(t=>this.q(`SELECT 1 FROM ${t} LIMIT 1`).length))
      await this.ctx.storage.setAlarm(Date.now()+60000);
  }
  async run(k) {
    const q=this.q, db=this.ctx.storage;
    if (k==='read') return {qa:q('SELECT momento FROM control WHERE id=1')[0]?.momento||0,
      eventos:q('SELECT * FROM avisos WHERE minuto>=? ORDER BY minuto',Math.floor(Date.now()/60000)-60)};
    if (!(await db.getAlarm())) await db.setAlarm(Date.now()+60000);
    return db.transactionSync(()=>{
      if (k==='qa') {q('INSERT OR REPLACE INTO control VALUES(1,?)',Date.now()); return 0;}
      return hit(q,k,Date.now());
    });
  }
}
export default {async fetch(req,env) {
  const path=new URL(req.url).pathname;
  const auth=req.headers.get('authorization')||'';
  const deny=()=>new Response(null,{status:404});
  if (!env.LECTOR || !env.SAL || !auth.startsWith('Bearer ')) return deny();
  const obj=name=>env.MIEL.get(env.MIEL.idFromName(name));
  try {
    if (path==='/v1' && req.method==='POST' && env.ACTIVO==='1') {
      if (!(await valid(auth.slice(7))) || ![2,64].includes(Number(req.headers.get('content-length')))) return deny();
      const body=await req.text();
      if (body==='qa') return reply(await obj('live').run('qa'));
      if (!/^[a-f0-9]{64}$/.test(body)) return deny();
      const salt=await crypto.subtle.importKey('raw',enc(env.SAL),{name:'HMAC',hash:'SHA-256'},false,['sign']);
      const k=await crypto.subtle.sign('HMAC',salt,enc(body));
      return reply(await obj('live').run(btoa(String.fromCharCode(...new Uint8Array(k)))));
    }
    const expected=enc('Bearer '+env.LECTOR), given=enc(auth);
    if (given.length!==expected.length || !crypto.subtle.timingSafeEqual(given,expected)) return deny();
    if (path==='/events' && req.method==='GET') return reply(await obj('live').run('read'));
    // Prueba aislada: sin claves de visitantes, sin acceso de escritura al contador vivo.
    if (path==='/test' && req.method==='POST') {
      const test=obj('test-'+crypto.randomUUID());
      const seq=[];
      for (const k of 'aaaaaab') seq.push(await test.run(k));
      return reply({seq,...await test.run('read')});
    }
  } catch { return reply(0,503); }
  return deny();
}};

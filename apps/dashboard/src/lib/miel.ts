import { BlockList, isIP } from 'node:net';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// https://www.cloudflare.com/ips/ — si cambia el proxy, no contar a ciegas.
const proxy = new BlockList();
for (const cidr of [
  '173.245.48.0/20','103.21.244.0/22','103.22.200.0/22','103.31.4.0/22',
  '141.101.64.0/18','108.162.192.0/18','190.93.240.0/20','188.114.96.0/20',
  '197.234.240.0/22','198.41.128.0/17','162.158.0.0/15','104.16.0.0/13',
  '104.24.0.0/14','172.64.0.0/13','131.0.72.0/22','2400:cb00::/32',
  '2606:4700::/32','2803:f800::/32','2405:b500::/32','2405:8100::/32',
  '2a06:98c0::/29','2c0f:f248::/32',
]) {
  const [base,bits] = cidr.split('/');
  proxy.addSubnet(base, Number(bits), isIP(base) === 6 ? 'ipv6' : 'ipv4');
}
function cf(ip: string) { return proxy.check(ip, isIP(ip) === 6 ? 'ipv6' : 'ipv4'); }

export function marca(h: Headers) {
  const peer = h.get('x-vercel-forwarded-for') || h.get('x-real-ip') || '';
  const ip = h.get('cf-connecting-ip') || '';
  if (h.get('host') !== 'omona.tech' || !isIP(peer) || !cf(peer) || !isIP(ip) || cf(ip)
    || ip.includes('%') || h.has('cf-worker') || !h.has('cf-ray')) return '';
  const ua = h.get('user-agent') || '';
  if (ua === 'Omona-QA') return 'qa';
  // Exclusión conservadora; no es autenticación ni se confía en XFF.
  if (/bot|crawler|spider|preview|monitor|health|uptime|google|bing|apple|facebook|meta-|slurp|yandex|lighthouse|vercel|omona|fetcher|validator|archive|search|indexer|whatsapp|cloudflare/i.test(ua)
    || h.has('purpose') || h.has('sec-purpose') || h.has('x-vercel-bot-name')) return '';
  // Sin clasificación de bots del borde, sólo automatización explícita.
  if (!/^(?:curl\/|Wget\/|python-requests\/|python-urllib\/|Go-http-client\/|libwww-perl\/|httpx\/|nuclei\b|WPScan\b|Nikto\b|masscan\b|zgrab\b)/i.test(ua)) return '';
  return createHash('sha256').update('omona:miel:v1:'+ip).digest('hex');
}

async function identidad() {
  const ctx = Reflect.get(globalThis, Symbol.for('@vercel/request-context'))?.get?.();
  const token = ctx?.headers?.['x-vercel-oidc-token'];
  if (typeof token === 'string' && token) return token;
  const path = process.env.VERCEL_OIDC_TOKEN_FILE;
  return path ? (await readFile(path, 'utf8')).trim() : process.env.VERCEL_OIDC_TOKEN;
}

let siguienteQA = 0;
export async function espera(req?: Request): Promise<number> {
  const qa = req?.headers.get('user-agent') === 'Omona-QA' && Date.now() >= siguienteQA;
  if (qa) siguienteQA = Date.now()+60000;
  let etapa = 'entorno';
  try {
    if (!req || process.env.VERCEL_ENV !== 'production' || process.env.MIEL_OFF === '1') return 0;
    const key = marca(req.headers);
    if (!key) {
      if (qa) {
        const h = req.headers;
        const peer = h.get('x-vercel-forwarded-for') || h.get('x-real-ip') || '';
        etapa = h.get('host')!=='omona.tech' ? 'host' : !isIP(peer) ? 'sin_proxy' : !cf(peer) ? 'proxy'
          : !h.has('cf-ray') ? 'borde' : h.has('cf-worker') ? 'subpeticion' : 'origen';
      }
      return 0;
    }
    etapa = 'identidad';
    const jwt = await identidad();
    if (!jwt) return 0;
    etapa = 'red';
    const r = await fetch('https://omona-miel.victor-3aa.workers.dev/v1', {
      method:'POST', redirect:'error', cache:'no-store', signal:AbortSignal.timeout(1500),
      headers:{ Authorization:`Bearer ${jwt}` }, body:key,
    });
    etapa = r.ok ? 'ok' : r.status === 404 ? 'rechazo' : 'dependencia';
    if (r.ok && key !== 'qa') {
      const seconds = Number(await r.text());
      if (Number.isInteger(seconds) && seconds > 0 && seconds <= 900) return seconds;
    }
  } catch { /* El señuelo sigue siendo inerte ante fallos. */ }
  finally { if (qa) console.info(JSON.stringify({ categoria: 'miel_qa', etapa })); }
  return 0;
}
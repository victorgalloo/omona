import { rfcValido } from '@/lib/datosMxIdentidad';
import { WORKER } from '@/lib/datosMx';
import { createHash } from 'node:crypto';
const denue = 'https://omona-denue.victor-3aa.workers.dev/v1/evolucion.json';
const empresa = WORKER + '/v1/empresa?rfc=';
const reply = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const allowed = /^(?:[\w-]+\.)*(?:gob\.mx|inegi\.org\.mx|gleif\.org)$/;
// Tope por instancia y minuto, sin conservar direcciones ni consultas.
const requests = new Map<string, number>();
let minute = 0;
function limited(request: Request) {
  const now = Math.floor(Date.now() / 60000);
  if (now !== minute) { requests.clear(); minute = now; }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const id = createHash('sha256').update(`${now}:${ip}`).digest('hex');
  const count = requests.get(id) || 0;
  if (count >= 40 || (!count && requests.size >= 4096)) return true;
  requests.set(id, count + 1);
  return false;
}
export async function GET(request: Request) {
  if (limited(request)) return reply({}, 429);
  const key = new URL(request.url).searchParams.get('id');
  if (key !== 'denue' && (!key || !rfcValido(key))) return reply({}, 400);
  try {
    const res = await fetch(key === 'denue' ? denue : empresa + encodeURIComponent(key), {
      ...(key === 'denue' ? { next: { revalidate: 86400 } } : { cache: 'no-store' as const }),
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      headers: { 'User-Agent': 'Omona-DatosMX-Hero/1' },
    });
    if (!res.ok) throw Error();
    const buf = await res.arrayBuffer(),
      d = JSON.parse(new TextDecoder().decode(buf));
    if (key === 'denue') {
      // Fail closed if an edition, partition or privacy threshold changes.
      const hash = createHash('sha256').update(new Uint8Array(buf)).digest('hex');
      if (
        hash !== '7e5da3549379b7f8520174592df949fbec6984784b644d20846f21ebe2255661' ||
        d.filas.length !== 2372
      )
        throw Error();
      const totals = Array.from({ length: 33 }, () => [0, 0]);
      for (const x of d.filas) {
        if (Math.min(x.mayo, x.noviembre) < 20) throw Error();
        for (const k of [0, +x.cve_ent]) {
          totals[k][0] += x.mayo;
          totals[k][1] += x.noviembre;
        }
      }
      return reply({ totals, url: d.url, cortes: d.cortes });
    }
    if (
      d.consulta !== 'rfc' ||
      d.rfc.length !== 1 ||
      d.rfc[0] !== key ||
      !Array.isArray(d.resultados) ||
      d.encontrado !== (d.resultados.length > 0) ||
      !/^\d{4}-\d\d-\d\d$/.test(d.corte)
    )
      throw Error();
    const links: { url: string; date: string; source: string }[] = [];
    for (const row of d.resultados) {
      try {
        const url = new URL(row.liga_oficial);
        if (
          url.protocol !== 'https:' ||
          url.username ||
          url.password ||
          url.search ||
          url.hash ||
          !allowed.test(url.hostname) ||
          !/^\d{4}-\d\d-\d\d$/.test(row.corte)
        )
          continue;
        if (!links.some((l) => l.url === url.href && l.date === row.corte))
          links.push({ url: url.href, date: row.corte, source: url.hostname.replace(/^www\./, '') });
      } catch {
        /* No exponer campos de texto libre. */
      }
    }
    return reply({ found: d.encontrado, links, cut: d.corte });
  } catch {
    return reply({}, 502);
  }
}

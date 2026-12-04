import { NextResponse } from 'next/server';
import { gunzipSync, inflateSync, brotliDecompressSync } from 'node:zlib';

export const runtime = 'nodejs';

/**
 * Producto p-010 · «Revisa tu portada» (Kit de SEO para contratistas). 0 tokens de LLM.
 * Un solo GET a la portada pública (https://<dominio>/, si falla https://www.<dominio>/, si falla http://<dominio>/).
 * Redirecciones a mano, máx. 3, solo al mismo host o a su variante con/sin www., cada salto validado contra IPs
 * privadas. Lee máx. 1.5 MB. Nunca rutas ocultas ni escaneo. Limpieza y bloqueo copiados de api/cabeceras.
 */

const DOMINIO_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;
const BLOQUEADOS = /\.(?:local|internal|localhost|arpa|onion|gov|mil|edu|gob\.[a-z]{2,3}|edu\.[a-z]{2,3})$/i;
const UA = 'Mozilla/5.0 (Omona-Homepage-Check/1.0; +https://omona.tech/en/roofing-seo-kit)';
const RE_RETO = /<title>\s*(?:Just a moment|Attention Required|Access denied|Un momento)|challenge-platform|cf-chl-|_Incapsula_Resource|captcha-delivery\.com/i;
const MAX_BYTES = 1.5 * 1024 * 1024;
const MAX_SALTOS = 3;
const TIMEOUT_MS = 8000;

const TOPE_HORA = 20;
const usos = new Map<string, number[]>();

function topeIp(ip: string): boolean {
  const ahora = Date.now();
  const lista = (usos.get(ip) ?? []).filter((t) => ahora - t < 3600_000);
  if (lista.length >= TOPE_HORA) {
    usos.set(ip, lista);
    return true;
  }
  lista.push(ahora);
  usos.set(ip, lista);
  if (usos.size > 5000) {
    for (const [k, v] of usos) if (!v.some((t) => ahora - t < 3600_000)) usos.delete(k);
  }
  return false;
}

function limpiarDominio(raw: string): string | null {
  let d = String(raw || '').trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').split('/')[0].split('?')[0].split('#')[0].split(':')[0];
  if (!d || d.length > 190 || !DOMINIO_RE.test(d) || BLOQUEADOS.test(d)) return null;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(d)) return null;
  return d;
}

function ipPrivada(ip: string): boolean {
  const p = ip.split('.').map(Number);
  if (p.length !== 4 || p.some((n) => Number.isNaN(n))) return true;
  const [a, b] = p;
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 198 && (b === 18 || b === 19))
  );
}

const cacheDns = new Map<string, boolean>();
async function resuelvePublico(host: string): Promise<boolean> {
  if (cacheDns.has(host)) return cacheDns.get(host)!;
  let ok = false;
  try {
    const u = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=A`;
    const r = await fetch(u, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(4000) });
    if (r.ok) {
      const j = (await r.json()) as { Answer?: { type?: number; data?: string }[] };
      const ips = (j.Answer ?? []).filter((a) => a.type === 1).map((a) => String(a.data || ''));
      ok = ips.length > 0 && ips.every((ip) => !ipPrivada(ip));
    }
  } catch {
    ok = false;
  }
  if (cacheDns.size > 2000) cacheDns.clear();
  cacheDns.set(host, ok);
  return ok;
}

const sinWww = (h: string) => h.replace(/^www\./, '');

type Lectura =
  | { ok: true; status: number; url: string; cuerpo: string }
  | { ok: false; motivo: 'red' | 'otro_dominio'; destino?: string };

async function leer(url: string, dominio: string): Promise<Lectura> {
  let actual = url;
  const fin = Date.now() + TIMEOUT_MS;
  for (let salto = 0; salto <= MAX_SALTOS; salto++) {
    let host: string;
    try {
      const u = new URL(actual);
      if (u.protocol !== 'https:' && u.protocol !== 'http:') return { ok: false, motivo: 'red' };
      if ((u.port && u.port !== '80' && u.port !== '443') || u.username) return { ok: false, motivo: 'red' };
      host = u.hostname.toLowerCase();
    } catch {
      return { ok: false, motivo: 'red' };
    }
    if (sinWww(host) !== sinWww(dominio)) return { ok: false, motivo: 'otro_dominio', destino: host };
    if (!(await resuelvePublico(host))) return { ok: false, motivo: 'red' };
    const resta = fin - Date.now();
    if (resta <= 0) return { ok: false, motivo: 'red' };
    let r: Response;
    try {
      r = await fetch(actual, {
        redirect: 'manual',
        headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-encoding': 'identity' },
        signal: AbortSignal.timeout(resta),
      });
    } catch {
      return { ok: false, motivo: 'red' };
    }
    const loc = r.headers.get('location');
    if (r.status >= 300 && r.status < 400 && loc) {
      await r.body?.cancel().catch(() => {});
      if (salto === MAX_SALTOS) return { ok: false, motivo: 'red' };
      try {
        actual = new URL(loc, actual).toString();
      } catch {
        return { ok: false, motivo: 'red' };
      }
      continue;
    }
    let cuerpo = '';
    try {
      const reader = r.body?.getReader();
      if (reader) {
        const partes: Buffer[] = [];
        let total = 0;
        while (total < MAX_BYTES) {
          const { value, done } = await reader.read();
          if (done || !value) break;
          partes.push(Buffer.from(value));
          total += value.length;
        }
        await reader.cancel().catch(() => {});
        let buf = Buffer.concat(partes).subarray(0, MAX_BYTES);
        const enc = (r.headers.get('content-encoding') || '').toLowerCase();
        try {
          if (enc.includes('gzip')) buf = gunzipSync(buf);
          else if (enc.includes('br')) buf = brotliDecompressSync(buf);
          else if (enc.includes('deflate')) buf = inflateSync(buf);
        } catch {
          /* cuerpo cortado o sin comprimir: se lee como viene */
        }
        cuerpo = new TextDecoder().decode(buf.subarray(0, MAX_BYTES));
      }
    } catch {
      /* sin cuerpo */
    }
    return { ok: true, status: r.status, url: actual, cuerpo };
  }
  return { ok: false, motivo: 'red' };
}

function entidades(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_m, h: string) => {
      const n = parseInt(h, 16);
      return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : '';
    })
    .replace(/&#(\d+);/g, (_m, d: string) => {
      const n = parseInt(d, 10);
      return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : '';
    })
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

const limpio = (s: string) => entidades(s.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const letras = (s: string) => Array.from(s).length;

function atributo(tag: string, nombre: string): string | null {
  const m = tag.match(new RegExp(`\\b${nombre}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3] ?? '') : null;
}

const TIPOS = new Set([
  'LocalBusiness',
  'HomeAndConstructionBusiness',
  'RoofingContractor',
  'Plumber',
  'HVACBusiness',
  'Electrician',
  'GeneralContractor',
  'HousePainter',
  'Locksmith',
  'MovingCompany',
  'ProfessionalService',
  'AutoRepair',
  'Dentist',
  'MedicalBusiness',
  'Restaurant',
  'Store',
]);

type Nodo = Record<string, unknown>;

function aplanar(x: unknown, out: Nodo[], prof = 0) {
  if (prof > 8 || x === null || typeof x !== 'object') return;
  if (Array.isArray(x)) {
    for (const y of x) aplanar(y, out, prof + 1);
    return;
  }
  const n = x as Nodo;
  out.push(n);
  if (n['@graph']) aplanar(n['@graph'], out, prof + 1);
}

const texto = (v: unknown): string => {
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) return texto(v[0]);
  return '';
};

function leerNegocio(html: string) {
  const nodos: Nodo[] = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const tipo = (atributo(m[1], 'type') || '').toLowerCase().trim();
    if (tipo !== 'application/ld+json') continue;
    try {
      aplanar(JSON.parse(m[2].trim()), nodos);
    } catch {
      /* JSON roto: se ignora */
    }
  }
  const tiposDe = (n: Nodo): string[] => {
    const t = n['@type'];
    const l = Array.isArray(t) ? t : [t];
    return l.filter((x): x is string => typeof x === 'string').map((x) => x.replace(/^https?:\/\/schema\.org\//, ''));
  };
  const elegido =
    nodos.find((n) => tiposDe(n).some((t) => TIPOS.has(t))) ?? nodos.find((n) => texto(n.name) && texto(n.telephone));
  if (!elegido) return null;
  return {
    tipo: tiposDe(elegido).join(', ') || 'Thing',
    nombre: texto(elegido.name).slice(0, 200),
    telefono: texto(elegido.telephone).slice(0, 40),
    direccion: elegido.address !== undefined && elegido.address !== null,
    area: elegido.areaServed !== undefined && elegido.areaServed !== null,
  };
}

function analizar(html: string) {
  const sinScripts = html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ');
  const tm = sinScripts.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const tTexto = tm ? limpio(tm[1]) : '';
  let desc: string | null = null;
  for (const tag of sinScripts.match(/<meta\b[^>]*>/gi) ?? []) {
    if ((atributo(tag, 'name') || '').toLowerCase() === 'description') {
      desc = limpio(atributo(tag, 'content') || '');
      break;
    }
  }
  const h1s = Array.from(sinScripts.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)).map((x) => limpio(x[1]).slice(0, 200));
  const nH1 = (sinScripts.match(/<h1\b/gi) ?? []).length;
  return {
    title: tTexto ? { texto: tTexto.slice(0, 300), letras: letras(tTexto) } : null,
    descripcion: desc ? { texto: desc.slice(0, 500), letras: letras(desc) } : null,
    h1: { n: nH1, texto: h1s.slice(0, 3) },
    negocio: leerNegocio(html),
    tel_liga: /href\s*=\s*["']?\s*tel:/i.test(html),
  };
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { dominio?: string; lang?: 'es' | 'en' };
  const en = body.lang === 'en';
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'anon';
  if (topeIp(ip)) {
    return NextResponse.json(
      { error: en ? 'Too many checks in an hour. Try again later.' : 'Demasiadas revisiones en una hora. Intenta más tarde.' },
      { status: 429 },
    );
  }
  const dominio = limpiarDominio(body.dominio || '');
  if (!dominio) {
    return NextResponse.json(
      { error: en ? 'Enter a valid business website (e.g. yourbusiness.com). Government, education and internal domains are excluded.' : 'Escribe una web de negocio válida (ej. tunegocio.com). Se excluyen dominios de gobierno, educación e internos.' },
      { status: 400 },
    );
  }
  try {
    const intentos = [`https://${dominio}/`, ...(dominio.startsWith('www.') ? [] : [`https://www.${dominio}/`]), `http://${dominio}/`];
    let lectura: Lectura | null = null;
    for (const u of intentos) {
      lectura = await leer(u, dominio);
      if (lectura.ok || lectura.motivo === 'otro_dominio') break;
    }
    if (!lectura || !lectura.ok) {
      if (lectura && lectura.motivo === 'otro_dominio') {
        return NextResponse.json(
          {
            error: en
              ? `${dominio} redirects to another domain (${lectura.destino}). We stop there: check that domain instead.`
              : `${dominio} manda a otro dominio (${lectura.destino}). Ahí paramos: revisa ese dominio.`,
          },
          { status: 422 },
        );
      }
      return NextResponse.json(
        { error: en ? `${dominio} did not answer (or does not resolve to a public IP).` : `${dominio} no respondió (o no resuelve a una IP pública).` },
        { status: 422 },
      );
    }
    if (lectura.status >= 400 || RE_RETO.test(lectura.cuerpo)) {
      return NextResponse.json(
        {
          error: en
            ? `${dominio} answered with ${lectura.status >= 400 ? `HTTP ${lectura.status}` : 'an anti-bot check'}, so we cannot read your homepage. Try again later.`
            : `${dominio} respondió con ${lectura.status >= 400 ? `HTTP ${lectura.status}` : 'un filtro contra robots'}, así que no podemos leer tu portada. Intenta más tarde.`,
        },
        { status: 422 },
      );
    }
    return NextResponse.json({ dominio, url: lectura.url, ...analizar(lectura.cuerpo) });
  } catch (e) {
    return NextResponse.json({ error: String((e as Error)?.message || e) }, { status: 500 });
  }
}

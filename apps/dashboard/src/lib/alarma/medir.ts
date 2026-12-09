import { calificar } from '@/lib/cabeceras';
import { evaluarSpf, unirTxt, type Consultar } from '@/lib/spf';
import { certificado, enTandas, ipsPublicas, leer, resolvedor, type Lectura } from './red';
import { clasificar, REGLAS, variantes } from './variantes';
import type { Complemento, Medicion } from './focos';

/**
 * Producto p-020 · lo que mide la Alarma de tu tienda, solo con consultas públicas y pasivas:
 * DNS (MX, SPF con lib/spf, DMARC, NS y dominios parecidos con lib/alarma/variantes), la portada como la abre un
 * navegador (cabeceras con lib/cabeceras, plataforma, versiones visibles), el certificado con un saludo TLS y la API
 * pública de wordpress.org. Misma especificación que medir_tiendas.py (giros/4-seguridad-tiendas).
 */

const MAX_HTML = 900_000;

function dmarcDe(txts: string[]): Pick<Medicion['correo'], 'dmarc' | 'pct' | 'rua'> {
  const r = txts.map(unirTxt).find((x) => /^v=dmarc1/i.test(x.trim()));
  if (!r) return { dmarc: null, pct: null, rua: false };
  const p = /(?:^|;)\s*p\s*=\s*([a-z]+)/i.exec(r)?.[1]?.toLowerCase();
  const pct = /(?:^|;)\s*pct\s*=\s*(\d+)/i.exec(r)?.[1];
  const dmarc = p === 'none' || p === 'quarantine' || p === 'reject' ? p : 'invalida';
  return { dmarc, pct: pct ? Number(pct) : null, rua: /(?:^|;)\s*rua\s*=/i.test(r) };
}

function proveedor(mx: string[]): string | null {
  const j = mx.join(' ').toLowerCase();
  if (!j.trim()) return null;
  for (const [k, v] of [['google', 'Google'], ['outlook', 'Microsoft'], ['zoho', 'Zoho'], ['secureserver', 'GoDaddy']]) if (j.includes(k)) return v;
  return 'otro';
}

/** Nombre con que la tienda se anuncia: og:site_name, si no el título antes del separador, si no el dominio sin terminación. */
export function marcaDe(html: string, dominio: string): string {
  const dec = (s: string) => s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  const og = /<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']{2,60})["']/i.exec(html) || /<meta[^>]+content=["']([^"']{2,60})["'][^>]+property=["']og:site_name["']/i.exec(html);
  if (og) return dec(og[1]).slice(0, 40);
  const t = /<title[^>]*>([^<]{2,200})<\/title>/i.exec(html);
  if (t) {
    const primero = dec(t[1]).split(/\s[|–—·-]\s|\s:\s/)[0].trim();
    if (primero.length >= 2 && primero.length <= 40) return primero;
  }
  return dominio.split('.')[0];
}

const ultimas = new Map<string, Promise<string | null>>();
function ultimaVersion(slug: string): Promise<string | null> {
  if (!/^[a-z0-9_-]{1,80}$/.test(slug)) return Promise.resolve(null);
  if (!ultimas.has(slug)) {
    ultimas.set(
      slug,
      fetch(`https://api.wordpress.org/plugins/info/1.0/${slug}.json`, { signal: AbortSignal.timeout(4000) })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => (j && typeof j === 'object' && typeof (j as { version?: unknown }).version === 'string' ? (j as { version: string }).version : null))
        .catch(() => null),
    );
    if (ultimas.size > 500) ultimas.clear();
  }
  return ultimas.get(slug)!;
}
let wpCore: { v: string | null; ts: number } = { v: null, ts: 0 };
async function ultimaWordpress(): Promise<string | null> {
  if (wpCore.v && Date.now() - wpCore.ts < 6 * 3600_000) return wpCore.v;
  try {
    const r = await fetch('https://api.wordpress.org/core/version-check/1.7/', { signal: AbortSignal.timeout(4000) });
    const j = (await r.json()) as { offers?: { version?: string }[] };
    wpCore = { v: j.offers?.[0]?.version ?? null, ts: Date.now() };
  } catch {
    /* sin dato */
  }
  return wpCore.v;
}

async function woo(html: string): Promise<NonNullable<Medicion['woo']>> {
  const wp = /name=["']generator["'] content=["']WordPress ([\d.]+)/i.exec(html)?.[1] ?? null;
  const wc = /name=["']generator["'] content=["']WooCommerce ([\d.]+)/i.exec(html)?.[1] ?? null;
  const vistos = new Map<string, string>();
  // Los archivos de WooCommerce traen en ?ver= la versión de sus librerías (p. ej. 2.7.0), no la de WooCommerce: su
  // versión solo se toma de la etiqueta generator; si no la enseña, no se compara.
  for (const m of html.matchAll(/wp-content\/plugins\/([a-z0-9_-]+)\/[^"'\s]*?\?ver=([\d.]+)/g)) if (m[1] !== 'woocommerce' && !vistos.has(m[1])) vistos.set(m[1], m[2]);
  const slugs = Array.from(vistos.entries()).slice(0, REGLAS.max_complementos);
  const [wpUltima, wcUltima, ults] = await Promise.all([ultimaWordpress(), ultimaVersion('woocommerce'), enTandas(slugs, 8, ([s]) => ultimaVersion(s))]);
  const complementos: Complemento[] = slugs.map(([slug, version], i) => ({ slug, version, ultima: ults[i] }));
  return { wp, wpUltima, wc, wcUltima, complementos };
}

async function parecidos(consultar: ReturnType<typeof resolvedor>, d: string, nsPropios: string[]): Promise<Medicion['parecidos']> {
  const vs = variantes(d);
  const out: Medicion['parecidos'] = { revisados: vs.length, dedoConCorreo: [], dedoSinCorreo: [], terminacionConCorreo: [], terminacionSinCorreo: [], propios: 0, estacionados: 0 };
  await enTandas(vs, 14, async (v) => {
    const ns = await consultar(v.dominio, 'NS');
    if (ns.estado !== 'ok' || !ns.datos.length) return;
    const pre = clasificar(nsPropios, ns.datos, []);
    if (pre === 'propia_probable' || pre === 'proteccion_marca') return void (out.propios += 1);
    if (pre === 'estacionada') return void (out.estacionados += 1);
    const mx = await consultar(v.dominio, 'MX');
    const clase = clasificar(nsPropios, ns.datos, mx.datos);
    const lista = v.tipo === 'dedo' ? (clase === 'ajena_con_correo' ? out.dedoConCorreo : out.dedoSinCorreo) : clase === 'ajena_con_correo' ? out.terminacionConCorreo : out.terminacionSinCorreo;
    lista.push(v.dominio);
  });
  for (const k of ['dedoConCorreo', 'dedoSinCorreo', 'terminacionConCorreo', 'terminacionSinCorreo'] as const) out[k].sort();
  return out;
}

function plataformaDe(html: string): string | null {
  for (const [nombre, re] of Object.entries(REGLAS.plataformas)) if (new RegExp(re, 'i').test(html)) return nombre;
  return null;
}

/** Mide un dominio ya limpio (limpiarDominio). Nunca lanza: lo que no se pudo leer queda en null. */
export async function medirTienda(dominio: string, hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' })): Promise<Medicion> {
  const consultar = resolvedor();
  const consultarSpf: Consultar = (n, t) => consultar(n, t);
  const [mx, dm, ns] = await Promise.all([consultar(dominio, 'MX'), consultar(`_dmarc.${dominio}`, 'TXT'), consultar(dominio, 'NS')]);
  const mxHosts = mx.datos.map((x) => x.split(/\s+/).pop() || '').map((h) => h.replace(/\.$/, '').toLowerCase()).filter((h) => h && h !== '.');
  const conMx = mx.datos.some((x) => !/^\s*0\s+\.?\s*$/.test(x));

  const portadaP = (async (): Promise<Lectura | null> => {
    const a = await leer(consultar, `https://${dominio}/`, { seguir: true, maxBytes: MAX_HTML, ms: 7000 });
    if (a) return a;
    return leer(consultar, `https://www.${dominio}/`, { seguir: true, maxBytes: MAX_HTML, ms: 5000 });
  })();
  const httpP = leer(consultar, `http://${dominio}/`, { seguir: false, maxBytes: 2048, ms: 4000 });

  const [spf, portada, http, par] = await Promise.all([
    evaluarSpf(dominio, consultarSpf, mxHosts).catch(() => null),
    portadaP,
    httpP,
    parecidos(consultar, dominio, ns.datos),
  ]);

  const html = portada && portada.status < 400 ? portada.cuerpo : '';
  const plataforma = html ? plataformaDe(html) : null;
  let certDias: number | null = null;
  let certError: Medicion['web']['certError'] = null;
  let letra: Medicion['web']['letra'] = null;
  let hsts = false;
  let csp = false;
  if (portada) {
    const host = new URL(portada.url).hostname;
    const httpsOk = portada.url.startsWith('https:');
    const httpAHttps = http ? http.status >= 300 && http.status < 400 && /^https:/i.test(http.headers.location || '') : null;
    const cal = calificar(portada.headers, httpsOk, httpAHttps);
    letra = cal.letra;
    hsts = cal.controles.hsts.estado !== 'brecha';
    csp = cal.controles.csp.estado !== 'brecha';
    const ips = await ipsPublicas(consultar, host);
    if (ips) ({ dias: certDias, error: certError } = await certificado(ips[0], host));
  } else {
    certError = 'sin_https';
  }
  const w = plataforma === 'WooCommerce' ? await woo(html) : null;

  return {
    dominio,
    fecha: hoy,
    marca: html ? marcaDe(html, dominio) : dominio.split('.')[0],
    correo: { mx: conMx, proveedor: proveedor(mxHosts), spf: spf?.veredicto ?? 'sin-spf', ...dmarcDe(dm.datos) },
    web: { abre: Boolean(portada && portada.status < 400), plataforma, letra, hsts, csp, certDias, certError },
    woo: w,
    parecidos: par,
  };
}

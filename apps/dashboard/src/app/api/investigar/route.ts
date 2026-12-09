import { NextResponse } from 'next/server';
import { RASTREADORES_IA } from '@/lib/visibilidad';
import { detectar } from '@/lib/investigar/detectar';
import { datosNegocio } from '@/lib/investigar/negocio';
import { armarPlan, type Legibilidad } from '@/lib/investigar/plan';
import { atributos, ligas, textoVisible, type Pagina } from '@/lib/investigar/senales';

export const runtime = 'nodejs';
export const maxDuration = 20;

/**
 * Investigador de dominio de la portada (mandato de Victor, 7-dic-2026: «coloca tu dominio y te investigo qué podría
 * hacer por ti»). 0 tokens de modelo: reglas fijas sobre el HTML público. Solo lectura: GET a la portada, a /robots.txt
 * y a dos páginas internas enlazadas como máximo (4 GET). Cada salto de redirección se valida contra IPs privadas;
 * topes de tiempo, de tamaño y por visitante. Las señales y el plan viven en lib/investigar/ (pruebas:
 * scripts/investigar-selftest.ts).
 */

const DOMINIO_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;
const BLOQUEADOS = /\.(?:local|internal|localhost|arpa|onion|gov|mil|edu|gob\.[a-z]{2,3}|edu\.[a-z]{2,3})$/i;
const UA = 'Mozilla/5.0 (compatible; OmonaInvestigador/1.0; +https://omona.tech/)';
const RE_RETO = /<title>\s*(?:Just a moment|Attention Required|Access denied|Un momento)|challenge-platform|cf-chl-|_Incapsula_Resource|captcha-delivery\.com/i;
// 1.5 MB: los sitios de Wix y similares traen cientos de KB de estilos antes del <title> (8-dic-2026: El Cardenal, 445 KB).
const MAX_HTML = 1_500_000;
const MAX_TXT = 65_536;
/** Dominio sin sitio: estacionado, en venta, en construcción o de ejemplo (solo se mira si la portada trae poco texto). */
const RE_SIN_SITIO = /(?:domain|dominio)\s+(?:is\s+|est[aá]\s+)?(?:for sale|en venta)|this domain (?:is|may be) for sale|buy this domain|parked (?:free|domain|by)|en construcci[oó]n|under construction|coming soon|pr[oó]ximamente|example domain|index of \//i;

// Tope por visitante (por instancia): 8 investigaciones cada 10 minutos por IP.
const VENTANA = 10 * 60 * 1000;
const vistos = new Map<string, number[]>();
function demasiados(ip: string): boolean {
  const ahora = Date.now();
  const l = (vistos.get(ip) || []).filter((t) => ahora - t < VENTANA);
  l.push(ahora);
  vistos.set(ip, l);
  if (vistos.size > 5000) vistos.clear();
  return l.length > 8;
}

function limpiarDominio(raw: string): string | null {
  let d = String(raw || '').trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').split('/')[0].split('?')[0].split('#')[0].split(':')[0].replace(/^www\./, '');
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

type Lectura = { status: number; url: string; ctype: string; xRobots: string; texto: string };

/** GET de solo lectura: redirecciones a mano (máx. 5), cada salto a un host público, con tope de bytes y de tiempo. */
async function leer(url: string, maxBytes: number, ms: number, accept: string): Promise<Lectura | null> {
  const limite = Date.now() + ms;
  let actual = url;
  for (let salto = 0; salto < 6; salto++) {
    let u: URL;
    try {
      u = new URL(actual);
    } catch {
      return null;
    }
    if ((u.protocol !== 'https:' && u.protocol !== 'http:') || (u.port && u.port !== '80' && u.port !== '443') || u.username) return null;
    if (!(await resuelvePublico(u.hostname))) return null;
    const resta = limite - Date.now();
    if (resta < 300) return null;
    let r: Response;
    try {
      r = await fetch(actual, {
        redirect: 'manual',
        headers: { 'user-agent': UA, accept, 'accept-language': 'es-MX,es;q=0.9,en;q=0.8' },
        signal: AbortSignal.timeout(resta),
      });
    } catch {
      return null;
    }
    const loc = r.headers.get('location');
    if (r.status >= 300 && r.status < 400 && loc) {
      await r.body?.cancel().catch(() => {});
      actual = new URL(loc, actual).toString();
      continue;
    }
    const partes: Uint8Array[] = [];
    let total = 0;
    try {
      const reader = r.body?.getReader();
      if (reader) {
        while (total < maxBytes) {
          const { value, done } = await reader.read();
          if (done || !value) break;
          partes.push(value);
          total += value.length;
        }
        await reader.cancel().catch(() => {});
      }
    } catch {
      /* lo leído hasta aquí basta */
    }
    const buf = Buffer.concat(partes.map((p) => Buffer.from(p))).subarray(0, maxBytes);
    return {
      status: r.status,
      url: actual,
      ctype: (r.headers.get('content-type') || '').toLowerCase(),
      xRobots: r.headers.get('x-robots-tag') || '',
      texto: new TextDecoder().decode(buf),
    };
  }
  return null;
}

const esHtml = (l: Lectura) => l.ctype.includes('html') || /^\s*(?:<!doctype html|<html)/i.test(l.texto.slice(0, 500));

// ── robots.txt (mismas reglas que /api/visibilidad: grupo propio o «*», bloqueo = Disallow: / sin Allow: /) ──
type Grupo = { agentes: string[]; reglas: { tipo: string; valor: string }[] };
function parsearRobots(txt: string): Grupo[] {
  const grupos: Grupo[] = [];
  let actual: Grupo | null = null;
  let ultimoFueAgente = false;
  for (const crudo of txt.replace(/^﻿/, '').split(/\r?\n|\r/)) {
    const m = crudo.replace(/#.*$/, '').trim().match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const clave = m[1].toLowerCase();
    const valor = m[2].trim();
    if (clave === 'user-agent') {
      if (!actual || !ultimoFueAgente) grupos.push((actual = { agentes: [], reglas: [] }));
      actual.agentes.push(valor.split('/')[0].trim().toLowerCase());
      ultimoFueAgente = true;
    } else {
      if ((clave === 'allow' || clave === 'disallow') && actual) actual.reglas.push({ tipo: clave, valor });
      ultimoFueAgente = false;
    }
  }
  return grupos;
}
function bloquea(grupos: Grupo[], bot: string): boolean {
  const b = bot.toLowerCase();
  let rs = grupos.filter((g) => g.agentes.includes(b));
  if (!rs.length) rs = grupos.filter((g) => g.agentes.includes('*'));
  const reglas = rs.flatMap((g) => g.reglas);
  return reglas.some((x) => x.tipo === 'disallow' && (x.valor === '/' || x.valor === '/*')) && !reglas.some((x) => x.tipo === 'allow' && x.valor === '/');
}

/** Hasta dos páginas internas que suelen decir más del negocio: contacto, citas, tienda, servicios, blog. */
function internas(html: string, base: URL): string[] {
  const PRIOR: [RegExp, number][] = [
    [/contact|contacto|cont[aá]ctanos/i, 5],
    [/cita|agenda|reserv|book|appointment|schedule/i, 4],
    [/tienda|shop|store|productos|products|men[uú]|order|pedid/i, 3],
    [/servicio|service/i, 2],
    [/blog|noticias|news|notas/i, 1],
  ];
  const hosts = new Set([base.hostname, base.hostname.replace(/^www\./, ''), `www.${base.hostname.replace(/^www\./, '')}`]);
  const vistos = new Map<string, number>();
  for (const l of ligas(html)) {
    let u: URL;
    try {
      u = new URL(l.href, base);
    } catch {
      continue;
    }
    if (!/^https?:$/.test(u.protocol) || !hosts.has(u.hostname) || u.pathname === '/' || /\.(?:pdf|jpe?g|png|gif|webp|svg|zip|docx?|xlsx?|mp4|mp3)$/i.test(u.pathname)) continue;
    const clave = `${u.origin}${u.pathname}`;
    const p = PRIOR.find(([re]) => re.test(`${u.pathname} ${l.texto}`))?.[1] ?? 0;
    if (p > (vistos.get(clave) ?? 0)) vistos.set(clave, p);
  }
  const orden = Array.from(vistos.entries()).filter(([, p]) => p > 0).sort((a, b) => b[1] - a[1]);
  const elegidas: string[] = [];
  const pesos = new Set<number>();
  for (const [u, p] of orden) if (elegidas.length < 2 && !pesos.has(p)) (elegidas.push(u), pesos.add(p)); // una de cada tipo
  for (const [u] of orden) if (elegidas.length < 2 && !elegidas.includes(u)) elegidas.push(u);
  return elegidas;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { dominio?: string; lang?: 'es' | 'en' };
    const lang = body.lang === 'en' ? 'en' : 'es';
    const L = (es: string, en: string) => (lang === 'en' ? en : es);
    const no = (motivo: string, error: string, status = 422) => NextResponse.json({ ok: false, motivo, error }, { status });

    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || '?';
    if (demasiados(ip)) return no('tope', L('Ya investigaste varios sitios seguidos. Espera unos minutos y vuelve a intentar.', 'You have run several sites in a row. Wait a few minutes and try again.'), 429);

    const dominio = limpiarDominio(body.dominio || '');
    if (!dominio) return no('dominio', L('Escribe un dominio válido, por ejemplo tunegocio.com.', 'Enter a valid domain, for example yourbusiness.com.'), 400);

    const [pub, pubWww] = await Promise.all([resuelvePublico(dominio), resuelvePublico(`www.${dominio}`)]);
    if (!pub && !pubWww) return no('no_resuelve', L(`${dominio} no lleva a ningún sitio público. Revisa que esté bien escrito.`, `${dominio} does not lead to any public site. Check the spelling.`));

    const portada = await leer(pub ? `https://${dominio}/` : `https://www.${dominio}/`, MAX_HTML, 7000, 'text/html,application/xhtml+xml');
    const ciego = L('así que no te armo un plan a ciegas.', "so I won't make you a plan blind.");
    if (!portada) return no('no_abre', L(`No pude abrir ${dominio} en 7 segundos, ${ciego}`, `I couldn't open ${dominio} within 7 seconds, ${ciego}`));
    if (portada.status >= 400 || RE_RETO.test(portada.texto.slice(0, 20000)))
      return no('bloquea', L(`${dominio} no deja que un programa lea su portada (respondió ${portada.status} o con una prueba anti-robots), ${ciego}`, `${dominio} doesn't let a program read its homepage (it answered ${portada.status} or with an anti-bot test), ${ciego}`));
    if (!esHtml(portada)) return no('no_html', L(`La portada de ${dominio} no es una página web que yo pueda leer, ${ciego}`, `The ${dominio} homepage isn't a web page I can read, ${ciego}`));

    const base = new URL(portada.url);
    const [robotsL, ...extras] = await Promise.all([
      leer(`${base.origin}/robots.txt`, MAX_TXT, 4000, 'text/plain,*/*;q=0.5'),
      ...internas(portada.texto, base).map((u) => leer(u, MAX_HTML, 5000, 'text/html,application/xhtml+xml')),
    ]);
    const paginas: Pagina[] = [{ url: portada.url, html: portada.texto }];
    for (const e of extras) if (e && e.status < 400 && esHtml(e) && !RE_RETO.test(e.texto.slice(0, 20000))) paginas.push({ url: e.url, html: e.texto });

    const hoy = new Date().toISOString().slice(0, 10);
    const senales = detectar(paginas, hoy);
    const algo = senales.whatsapp || senales.telefono || senales.correo || senales.formulario || senales.agenda || senales.tienda || senales.redes.length || senales.chat || senales.pagos.length;
    const texto = `${senales.titulo || ''} ${textoVisible(portada.texto).slice(0, 4000)}`;
    if (senales.palabras < 150 && RE_SIN_SITIO.test(texto))
      return no('sin_sitio', L(`${dominio} parece un dominio sin sitio todavía (en venta, en construcción o de ejemplo), ${ciego}`, `${dominio} looks like a domain with no site yet (for sale, under construction or a placeholder), ${ciego}`));
    if (senales.palabras < 60 && !algo)
      return no('sin_texto', L(`La portada de ${dominio} casi no trae texto que yo pueda leer (${senales.palabras} palabras), ${ciego}`, `The ${dominio} homepage has almost no text I can read (${senales.palabras} words), ${ciego}`));

    // Lo que ya mide /api/visibilidad, como una señal más: ¿Google y las apps de IA pueden leer la portada?
    const metaRobots = (portada.texto.split(/<\/head>/i)[0].match(/<meta\b[^>]*>/gi) ?? [])
      .map(atributos)
      .filter((m) => /^(?:robots|googlebot)$/i.test(m.name || ''))
      .map((m) => m.content || '')
      .join(', ');
    const robotsOk = !!robotsL && robotsL.status === 200 && !esHtml(robotsL);
    const grupos = robotsOk ? parsearRobots(robotsL!.texto) : [];
    const lectura: Legibilidad | null = robotsL
      ? {
          noindex: /\b(?:noindex|none)\b/i.test(metaRobots) || /(?:^|,)\s*(?:googlebot\s*:\s*)?(?:noindex|none)\b/i.test(portada.xRobots),
          googleBloqueado: robotsOk && bloquea(grupos, 'Googlebot'),
          iaBloqueados: robotsOk ? Array.from(new Set(RASTREADORES_IA.filter((r) => bloquea(grupos, r.bot)).map((r) => r.bot))) : [],
        }
      : null;

    const plan = armarPlan(senales, dominio, lectura, lang);
    return NextResponse.json({
      ok: true,
      dominio,
      fecha: hoy,
      leidas: [...paginas.map((p) => p.url), ...(robotsL ? [`${base.origin}/robots.txt`] : [])],
      negocio: plan.negocio,
      agentes: plan.agentes,
      senales,
      lectura,
      datos: datosNegocio(paginas, senales),
    });
  } catch (e) {
    return NextResponse.json({ ok: false, motivo: 'error', error: String((e as Error)?.message || e) }, { status: 500 });
  }
}

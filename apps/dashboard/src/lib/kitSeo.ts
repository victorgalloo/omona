/**
 * Kit de SEO para contratistas (p-010): las mismas funciones que ~/.hermes/omona/pmf/entrega/p-010/generar.py,
 * portadas tal cual para el generador gratis de la página (1 servicio × 1 ciudad, 0 tokens, sin servidor).
 * Reglas y plantillas: data/kit-seo-contratistas/reglas.json (las lee igual el .py). Cambia una plantilla ahí,
 * nunca aquí. `generar.py --self-test` compara la salida de este archivo con la del .py (paridad con tsx).
 */
import reglas from '../../data/kit-seo-contratistas/reglas.json';
import muestraJson from '../../data/kit-seo-contratistas/muestra.json';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const R: any = reglas;
export const REGLAS = reglas;
export const MUESTRA = muestraJson;
export type Lang = 'en' | 'es';
const LANGS: Lang[] = ['en', 'es'];
const T = R.topes;

export type Seccion = { h2: string | null; p?: string[]; ligas?: { texto: string; href: string }[] };
export type Contacto = { tipo: 'tel' | 'wa' | 'texto'; texto: string; href?: string };
export type Pagina = {
  lang: Lang;
  url: string;
  alternos: { en: string; es: string; 'x-default': string };
  title: string;
  meta: string;
  h1: string;
  secciones: Seccion[];
  h2_faq: string;
  faq: { q: string; a: string }[];
  h2_contacto: string;
  contacto: Contacto[];
  jsonld: unknown;
  otro: { lang: Lang; href: string; texto: string };
  html: string;
  md: string;
};
export type Datos = {
  negocio?: string;
  giro?: string;
  servicio?: string;
  ciudad?: string;
  telefono?: string;
  whatsapp?: string;
  licencia?: string;
  web?: string;
  idiomas?: string;
  trabajo_en?: string;
  trabajo_es?: string;
  detalle_en?: string;
  detalle_es?: string;
};
export type Resultado = { ok: true; paginas: Record<Lang, Pagina> } | { ok: false; faltan: string[] };

class Falta extends Error {
  codigos: string[];
  constructor(codigos: string[]) {
    super(codigos.join(', '));
    this.codigos = codigos;
  }
}

type Tel = { bonito: string; e164: string; wa: string };
type Svc = { clave: string; en: string; es: string; que_en: string; que_es: string };
type Ciu = { nombre: string; estado: string };
type Neg = {
  negocio: string;
  giro: string;
  tel: Tel;
  wa: Tel | null;
  licencia: string;
  web: string;
  base: string;
  idiomas: string;
};

export function largo(s: string): number {
  return Array.from(s).length;
}

const ws = (s: string) => s.replace(/\s+/g, ' ').trim();

export function slug(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function llenar(tpl: string, v: Record<string, string>): string {
  const s = tpl.replace(/\{([A-Za-z0-9_]+)\}/g, (_m, k: string) => {
    if (!(k in v)) throw new Error(`marcador sin dato: {${k}} en «${tpl}»`);
    return v[k];
  });
  return ws(s);
}

function capEn(s: string): string {
  const chicas = new Set<string>(R.chicas);
  const out: string[] = [];
  s.split(' ').forEach((w, i) => {
    if (!w) return;
    if (i > 0 && chicas.has(w.toLowerCase())) out.push(w.toLowerCase());
    else out.push(w[0].toUpperCase() + w.slice(1));
  });
  return out.join(' ');
}

function capEs(s: string): string {
  return s ? s.slice(0, 1).toUpperCase() + s.slice(1) : s;
}

function cap(s: string, lang: Lang): string {
  return lang === 'en' ? capEn(s) : capEs(s);
}

function telefono(s: string | undefined, campo: string): Tel {
  let d = (s || '').replace(/\D/g, '');
  if (d.length === 11 && d[0] === '1') d = d.slice(1);
  if (d.length !== 10 || d[0] === '0' || d[0] === '1') throw new Falta([campo]);
  return { bonito: `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`, e164: '+1' + d, wa: '1' + d };
}

function dominio(s: string | undefined): string {
  let x = (s || '').trim().toLowerCase();
  x = x.replace(/^[a-z]+:\/\//, '');
  x = x.split('/')[0].split('?')[0].split('#')[0];
  if (x.startsWith('www.')) x = x.slice(4);
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(x)) throw new Falta(['web']);
  return x;
}

function ciudad(s: string | undefined): Ciu {
  const x = ws(s || '');
  const i = x.lastIndexOf(',');
  if (i < 0) throw new Falta(['ciudad']);
  const nom = x.slice(0, i).trim();
  const est = x.slice(i + 1).trim().toUpperCase();
  if (!nom || !R.estados.includes(est)) throw new Falta(['ciudad']);
  return { nombre: nom, estado: est };
}

function servicio(giro: string, valor: string | undefined): Svc {
  const cat = R.giros[giro].servicios;
  const v = (valor || '').trim();
  if (!v) throw new Falta(['servicio']);
  const de = (k: string): Svc => ({ clave: k, en: cat[k].en, es: cat[k].es, que_en: cat[k].que_en, que_es: cat[k].que_es });
  if (Object.prototype.hasOwnProperty.call(cat, v)) return de(v);
  const sv = slug(v);
  for (const k of Object.keys(cat)) if (sv === slug(cat[k].en) || sv === slug(cat[k].es)) return de(k);
  const j = v.indexOf('/');
  if (j >= 0) {
    const en = v.slice(0, j).trim();
    const es = v.slice(j + 1).trim();
    if (en && es) return { clave: slug(en), en, es, que_en: R.que_generico.en, que_es: R.que_generico.es };
  }
  throw new Falta(['servicio_sin_par']);
}

function negocioBase(d: Datos): Neg {
  const faltan: string[] = [];
  const neg = ws(d.negocio || '');
  if (!neg) faltan.push('negocio');
  const giro = (d.giro || '').trim();
  if (!Object.prototype.hasOwnProperty.call(R.giros, giro)) faltan.push('giro');
  let tel: Tel | null = null;
  let wa: Tel | null = null;
  let web: string | null = null;
  try {
    tel = telefono(d.telefono, 'telefono');
  } catch (e) {
    faltan.push(...(e as Falta).codigos);
  }
  if ((d.whatsapp || '').trim()) {
    try {
      wa = telefono(d.whatsapp, 'whatsapp');
    } catch (e) {
      faltan.push(...(e as Falta).codigos);
    }
  }
  try {
    web = dominio(d.web);
  } catch (e) {
    faltan.push(...(e as Falta).codigos);
  }
  let idi = d.idiomas || 'es_en';
  if (!Object.prototype.hasOwnProperty.call(R.idiomas, idi)) idi = 'es_en';
  if (faltan.length) throw new Falta(faltan);
  return { negocio: neg, giro, tel: tel as Tel, wa, licencia: ws(d.licencia || ''), web: web as string, base: 'https://' + web, idiomas: idi };
}

type Dueno = { trabajo_en: string; trabajo_es: string; detalle_en: string; detalle_es: string };

function textoDueno(c: Datos, faltan: string[]): Dueno {
  const out: Record<string, string> = {};
  for (const k of ['trabajo_en', 'trabajo_es', 'detalle_en', 'detalle_es'] as const) {
    const t = ws(c[k] || '');
    if (largo(t) < T.dueno_min) faltan.push(k);
    out[k] = Array.from(t).slice(0, T.dueno_max).join('');
  }
  return out as Dueno;
}

function elegir(tpls: string[], v: Record<string, string>, lo: number, hi: number): string {
  for (const t of tpls) {
    const s = llenar(t, v);
    if (largo(s) >= lo && largo(s) <= hi) return s;
  }
  throw new Falta(['largo']);
}

function urlCiudad(n: Neg, svc: Svc, ciu: Ciu, lang: Lang): string {
  if (lang === 'en') return n.base + '/' + slug(svc.en + ' ' + ciu.nombre + ' ' + ciu.estado);
  return n.base + '/es/' + slug(svc.es + ' ' + ciu.nombre + ' ' + ciu.estado);
}

function knows(idi: string): string[] {
  return ({ es_en: ['en', 'es'], en: ['en'], es: ['es'] } as Record<string, string[]>)[idi];
}

function jsonld(n: Neg, lang: Lang, url: string, title: string, area: unknown, faq: { q: string; a: string }[]) {
  const g = R.giros[n.giro];
  const neg = {
    '@type': g.tipo,
    '@id': n.base + '/#negocio',
    name: n.negocio,
    url: n.base + '/',
    telephone: n.tel.e164,
    areaServed: area,
    knowsLanguage: knows(n.idiomas),
  };
  const pag = { '@type': 'WebPage', '@id': url, url, name: title, inLanguage: lang, about: { '@id': n.base + '/#negocio' } };
  const fq = {
    '@type': 'FAQPage',
    '@id': url + '#preguntas',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return { '@context': 'https://schema.org', '@graph': [neg, pag, fq] };
}

function contacto(n: Neg, lang: Lang): Contacto[] {
  const c = R.contacto;
  const v = { telefono: n.tel.bonito, licencia: n.licencia };
  const out: Contacto[] = [{ tipo: 'tel', texto: llenar(c.llamar[lang], v), href: 'tel:' + n.tel.e164 }];
  if (n.wa) out.push({ tipo: 'wa', texto: c.whatsapp[lang], href: 'https://wa.me/' + n.wa.wa });
  if (n.licencia) out.push({ tipo: 'texto', texto: llenar(c.licencia[lang], v) });
  const idi = R.idiomas[n.idiomas][lang];
  if (idi) out.push({ tipo: 'texto', texto: idi });
  return out;
}

function paginaCiudad(n: Neg, svc: Svc, ciu: Ciu, dueno: Dueno, i: number, lang: Lang): Pagina {
  const g = R.giros[n.giro];
  const P = R.ciudad;
  const v: Record<string, string> = {
    negocio: n.negocio,
    servicio: svc[lang],
    Servicio: cap(svc[lang], lang),
    ciudad: ciu.nombre,
    estado: ciu.estado,
    telefono: n.tel.bonito,
    oficio: g.oficio[lang],
    oficio_art: g.oficio_art[lang],
    que: lang === 'en' ? svc.que_en : svc.que_es,
    trabajo: lang === 'en' ? dueno.trabajo_en : dueno.trabajo_es,
    detalle: lang === 'en' ? dueno.detalle_en : dueno.detalle_es,
    idiomas: R.idiomas[n.idiomas][lang],
  };
  const title = elegir(P.title[lang], v, 1, T.title_max);
  const meta = elegir(P.meta[lang], v, T.meta_min, T.meta_max);
  const gf = g.faq;
  const k = R.faq_ciudad_giro;
  const pool = [...Array.from({ length: k }, (_x, x) => gf[(i + x) % gf.length]), ...R.faq_ciudad_comunes.map((c: number) => R.faq_comunes[c])];
  const faq = pool.map((f: Record<string, string>) => ({ q: llenar(f['q_' + lang], v), a: llenar(f['a_' + lang], v) }));
  const secciones: Seccion[] = [
    { h2: null, p: [llenar(P.intro[lang][i % P.intro[lang].length], v)] },
    { h2: llenar(P.h2_trabajo[lang], v), p: [v.trabajo] },
    { h2: llenar(P.h2_detalle[lang], v), p: [v.detalle] },
  ];
  const urls = { en: urlCiudad(n, svc, ciu, 'en'), es: urlCiudad(n, svc, ciu, 'es') };
  const area = { '@type': 'City', name: ciu.nombre + ', ' + ciu.estado };
  return armar(n, lang, urls, title, meta, llenar(P.h1[lang], v), secciones, llenar(P.h2_faq[lang], v), faq, llenar(P.h2_contacto[lang], v), area);
}

function armar(
  n: Neg,
  lang: Lang,
  urls: { en: string; es: string },
  title: string,
  meta: string,
  h1: string,
  secciones: Seccion[],
  h2_faq: string,
  faq: { q: string; a: string }[],
  h2_contacto: string,
  area: unknown,
): Pagina {
  const url = urls[lang];
  const otro: Lang = R.html.otro_lang[lang];
  const ld = jsonld(n, lang, url, title, area, faq);
  const pag = {
    lang,
    url,
    alternos: { en: urls.en, es: urls.es, 'x-default': urls.en },
    title,
    meta,
    h1,
    secciones,
    h2_faq,
    faq,
    h2_contacto,
    contacto: contacto(n, lang),
    jsonld: ld,
    otro: { lang: otro, href: urls[otro], texto: R.html.otro_idioma[lang] },
    html: '',
    md: '',
  };
  pag.html = aHtml(pag);
  pag.md = aMd(pag);
  return pag;
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
}

export function ldTexto(ld: unknown): string {
  return JSON.stringify(ld, null, 2).replace(/<\//g, '<\\/');
}

function aHtml(p: Pagina): string {
  const H = R.html;
  const L: string[] = [
    `<!-- ${H.nota_head} -->`,
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.meta)}">`,
    `<link rel="canonical" href="${esc(p.url)}">`,
  ];
  for (const k of ['en', 'es', 'x-default'] as const) L.push(`<link rel="alternate" hreflang="${k}" href="${esc(p.alternos[k])}">`);
  L.push('<script type="application/ld+json">', ldTexto(p.jsonld), '</script>', '', `<!-- ${H.nota_cuerpo} -->`, `<h1>${esc(p.h1)}</h1>`);
  for (const s of p.secciones) {
    if (s.h2) L.push(`<h2>${esc(s.h2)}</h2>`);
    for (const t of s.p || []) L.push(`<p>${esc(t)}</p>`);
    if (s.ligas && s.ligas.length) {
      L.push('<ul>');
      for (const x of s.ligas) L.push(`  <li><a href="${esc(x.href)}">${esc(x.texto)}</a></li>`);
      L.push('</ul>');
    }
  }
  L.push(`<h2>${esc(p.h2_faq)}</h2>`);
  for (const f of p.faq) L.push(`<h3>${esc(f.q)}</h3>`, `<p>${esc(f.a)}</p>`);
  L.push(`<h2>${esc(p.h2_contacto)}</h2>`);
  for (const c of p.contacto) {
    if (c.href) L.push(`<p><a href="${esc(c.href)}">${esc(c.texto)}</a></p>`);
    else L.push(`<p>${esc(c.texto)}</p>`);
  }
  const o = p.otro;
  L.push(`<p lang="${o.lang}"><a href="${esc(o.href)}" hreflang="${o.lang}">${esc(o.texto)}</a></p>`);
  return L.join('\n') + '\n';
}

function aMd(p: Pagina): string {
  const M = R.md;
  const L: string[] = [
    `# ${p.h1}`,
    '',
    `- ${M.title}: ${p.title} (${largo(p.title)} ${M.letras})`,
    `- ${M.meta}: ${p.meta} (${largo(p.meta)} ${M.letras})`,
    `- ${M.url}: ${p.url}`,
    `- ${M.otra[p.lang]}: ${p.otro.href}`,
    '',
  ];
  for (const s of p.secciones) {
    if (s.h2) L.push(`## ${s.h2}`, '');
    for (const t of s.p || []) L.push(t, '');
    if (s.ligas && s.ligas.length) {
      for (const x of s.ligas) L.push(`- [${x.texto}](${x.href})`);
      L.push('');
    }
  }
  L.push(`## ${p.h2_faq}`, '');
  for (const f of p.faq) L.push(`### ${f.q}`, '', f.a, '');
  L.push(`## ${p.h2_contacto}`, '');
  for (const c of p.contacto) L.push(c.href ? `[${c.texto}](${c.href})` : c.texto, '');
  return L.join('\n').replace(/\n+$/, '') + '\n';
}

/** Lo que arma el generador gratis: 1 servicio × 1 ciudad, en inglés y en español. Nunca inventa: si falta algo, dice qué. */
export function paginaSuelta(d: Datos): Resultado {
  const faltan: string[] = [];
  let n: Neg | null = null;
  try {
    n = negocioBase(d);
  } catch (e) {
    if (!(e instanceof Falta)) throw e;
    faltan.push(...e.codigos);
  }
  let svc: Svc | null = null;
  let ciu: Ciu | null = null;
  if (n) {
    try {
      svc = servicio(n.giro, d.servicio);
    } catch (e) {
      if (!(e instanceof Falta)) throw e;
      faltan.push(...e.codigos);
    }
  }
  try {
    ciu = ciudad(d.ciudad);
  } catch (e) {
    if (!(e instanceof Falta)) throw e;
    faltan.push(...e.codigos);
  }
  const dueno = textoDueno(d, faltan);
  if (faltan.length) return { ok: false, faltan };
  try {
    const paginas = {} as Record<Lang, Pagina>;
    for (const l of LANGS) paginas[l] = paginaCiudad(n as Neg, svc as Svc, ciu as Ciu, dueno, 0, l);
    return { ok: true, paginas };
  } catch (e) {
    if (e instanceof Falta) return { ok: false, faltan: e.codigos };
    throw e;
  }
}

/** Mensaje de cada código de error, en el idioma de la página. */
export function mensajeFalta(codigo: string, lang: Lang): string {
  const e = R.errores[codigo];
  return e ? e[lang] : codigo;
}

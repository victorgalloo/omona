import reglasJson from '../../../data/plan-marketing/reglas.json';
import { atributos, jsonLd, ligas, limpio, nodosLd, textoVisible, tiposLd, unicos, type Pagina, type Senales } from './senales';

/**
 * p-023 «Agente de marketing y contenido» · los datos del negocio que salen del MISMO HTML que ya leyó el investigador
 * (/api/investigar): nombre, servicios, ciudad, país y el texto para elegir giro. Funciones puras, sin red: las prueba
 * scripts/investigar-selftest.ts. Regla de oro (la del investigador): lo que no está en el HTML se queda en null o [],
 * y la página dice «No vi …». Nunca se rellena un servicio, una ciudad o un nombre genérico.
 */

export type Pais = 'MX' | 'US';

export type DatosNegocio = {
  nombre: string | null;
  servicios: string[];
  ciudad: string | null;
  pais: Pais | null;
  tipos: string[];
  texto: string;
  whatsapp: string | null;
  redes: string[];
  blog: boolean;
  ultimaFecha: string | null;
  /** Giro que eligió el dueño (lo pone `completar`). */
  giro?: string | null;
  /** Campos que escribió el dueño (lo pone `completar`): «Salió de» dice «lo que escribiste». */
  escrito?: string[];
};

type Ciudad = { nombre: string; pais: Pais; claves: string[]; excepto?: string[] };
const CIUDADES = (reglasJson as unknown as { ciudades: Ciudad[] }).ciudades;

/** Minúsculas, sin acentos, solo letras y números separados por un espacio (igual que motor.py). */
export function norma(s: string): string {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
/** ¿`clave` está como palabra (o frase) completa en el texto ya normalizado? */
export function contiene(textoNorma: string, clave: string): boolean {
  const c = norma(clave);
  return !!c && ` ${textoNorma} `.includes(` ${c} `);
}

/** Tipos de schema.org que son el negocio (no la página, no un servicio). */
const NEGOCIO_LD =
  /^(?:Organization|LocalBusiness|Corporation|OnlineBusiness|OnlineStore|Restaurant|FoodEstablishment|CafeOrCoffeeShop|Bakery|BarOrPub|Dentist|Physician|MedicalClinic|MedicalBusiness|MedicalOrganization|Optician|Pharmacy|VeterinaryCare|Physiotherapy|Plumber|Electrician|HVACBusiness|HousePainter|Locksmith|MovingCompany|GeneralContractor|RoofingContractor|AutoRepair|AutoBodyShop|AutoDealer|AutoWash|AutoPartsStore|BeautySalon|HairSalon|NailSalon|DaySpa|TattooParlor|HealthClub|ExerciseGym|LegalService|Attorney|Notary|AccountingService|FinancialService|InsuranceAgency|RealEstateAgent|ProfessionalService|Store|Florist|ChildCare|DryCleaningOrLaundry|Hotel|TravelAgency|[A-Za-z]+(?:Business|Store|Restaurant|Contractor|Agency|Clinic|Salon|Shop))$/;

/** Textos de menú que no son un servicio. */
const GENERICOS = new Set(
  [
    'inicio', 'home', 'contacto', 'contactanos', 'contact', 'contact us', 'nosotros', 'quienes somos', 'about', 'about us',
    'blog', 'noticias', 'news', 'ver mas', 'leer mas', 'mas informacion', 'mas info', 'read more', 'learn more', 'see more',
    'more', 'info', 'servicios', 'services', 'nuestros servicios', 'our services', 'productos', 'products', 'menu', 'tienda',
    'shop', 'store', 'galeria', 'gallery', 'precios', 'prices', 'pricing', 'faq', 'preguntas frecuentes', 'aviso de privacidad',
    'privacidad', 'privacy', 'privacy policy', 'terminos', 'terms', 'login', 'iniciar sesion', 'carrito', 'cart', 'agenda',
    'agendar', 'agenda tu cita', 'reservar', 'book now', 'cotizar', 'cotiza', 'get a quote', 'llamanos', 'call us',
    'whatsapp', 'facebook', 'instagram', 'tiktok', 'ubicacion', 'location', 'testimonios', 'testimonials', 'equipo', 'team',
    'trabaja con nosotros', 'careers', 'empleo', 'bienvenidos', 'bienvenido', 'welcome', 'lo que hacemos', 'what we do',
    'tratamientos', 'treatments', 'especialidades', 'todos', 'all', 'ver todos', 'view all', 'siguiente', 'anterior', 'next',
    'previous', 'click aqui', 'aqui', 'here', 'descargar', 'download', 'suscribete', 'subscribe',
  ].map(norma),
);

const RE_SECCION = /\b(?:servicios|services|lo que hacemos|what we do|productos|products|menu|tratamientos|treatments|especialidades)\b/;
const RE_LIGA_SERVICIO = /^\/(?:[a-z]{2}\/)?(?:servicios|services|productos|products|menu|tratamientos|treatments)\/([^/?#]+)\/?$/i;

const ESTADOS_US = [
  'alabama', 'alaska', 'arizona', 'arkansas', 'california', 'colorado', 'connecticut', 'delaware', 'florida', 'georgia',
  'idaho', 'illinois', 'indiana', 'iowa', 'kansas', 'kentucky', 'louisiana', 'maryland', 'massachusetts', 'michigan',
  'minnesota', 'mississippi', 'missouri', 'nebraska', 'nevada', 'new jersey', 'new york', 'north carolina', 'ohio',
  'oklahoma', 'oregon', 'pennsylvania', 'south carolina', 'tennessee', 'texas', 'utah', 'virginia', 'wisconsin',
];

function nombreValido(s: unknown): string | null {
  if (typeof s !== 'string') return null;
  const t = limpio(s);
  return t.length >= 2 && t.length <= 80 ? t : null;
}

/** Un servicio: 2–60 letras, no un texto de menú, no una liga ni un correo. */
function servicioValido(s: unknown): string | null {
  if (typeof s !== 'string') return null;
  const t = limpio(s).replace(/[\s:–—|·-]+$/, '').trim();
  const n = norma(t);
  if (t.length < 2 || t.length > 60 || !n || GENERICOS.has(n)) return null;
  if (/https?:|www\.|@|\{|\}/i.test(t)) return null;
  if (/^(?:ver|leer|read|see|learn)\s/i.test(n)) return null;
  // frases de botón o de pregunta («I Want to Enhance My Smile», «¿Necesitas ayuda?»): no son el nombre de un servicio
  if (/[?¿!¡]/.test(t) || /^(?:i|we|you|my|our|your|yo|quiero|queremos|necesitas?|tu|tus|nuestros?|nuestras?|como|how|what|why|que|por que|cual|cuales)\s/i.test(n)) return null;
  return t;
}

function agregar(lista: string[], s: unknown) {
  const t = servicioValido(s);
  if (t && lista.length < 6 && !lista.some((x) => norma(x) === norma(t))) lista.push(t);
}

const comoLista = (v: unknown): unknown[] => (Array.isArray(v) ? v : v === undefined || v === null ? [] : [v]);
const obj = (v: unknown): Record<string, unknown> | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null);

/** Hojas de un hasOfferCatalog (Offer → itemOffered.name; catálogos anidados se recorren, su nombre no cuenta). */
function hojasCatalogo(v: unknown, out: string[], prof = 0) {
  if (prof > 5) return;
  for (const x of comoLista(v)) {
    const o = obj(x);
    if (!o) {
      agregar(out, x);
      continue;
    }
    const io = obj(o.itemOffered);
    if (io && typeof io.name === 'string') agregar(out, io.name);
    else if (o.itemListElement) hojasCatalogo(o.itemListElement, out, prof + 1);
    else if (o.item && obj(o.item)) agregar(out, obj(o.item)!.name);
    else agregar(out, o.name);
  }
}

function serviciosLd(nodos: Record<string, unknown>[]): string[] {
  const out: string[] = [];
  for (const o of nodos) {
    for (const of of comoLista(o.makesOffer)) {
      const oo = obj(of);
      const io = oo ? obj(oo.itemOffered) : null;
      if (io) agregar(out, io.name);
      else if (oo) agregar(out, oo.name);
    }
    if (o.hasOfferCatalog) for (const c of comoLista(o.hasOfferCatalog)) hojasCatalogo(obj(c)?.itemListElement ?? c, out);
    const ts = tiposLd(o);
    if (ts.includes('Service') || ts.includes('Product')) agregar(out, o.name);
    for (const st of comoLista(o.serviceType)) agregar(out, st);
  }
  return out;
}

type Enc = { nivel: number; texto: string };
function encabezados(html: string): Enc[] {
  const limpioHtml = html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1\s*>/gi, ' ');
  return Array.from(limpioHtml.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi)).map((m) => ({
    nivel: Number(m[1]),
    texto: limpio(m[2].replace(/<[^>]+>/g, ' ')),
  }));
}

/** h2–h4 de 1–6 palabras DESPUÉS de un encabezado «Servicios…» y antes del siguiente del mismo nivel o superior. */
function serviciosEncabezados(paginas: Pagina[]): string[] {
  const out: string[] = [];
  for (const p of paginas) {
    const es = encabezados(p.html);
    for (let i = 0; i < es.length; i++) {
      if (!RE_SECCION.test(norma(es[i].texto)) || es[i].texto.split(/\s+/).length > 6) continue;
      for (let j = i + 1; j < es.length && es[j].nivel > es[i].nivel; j++) {
        const e = es[j];
        const palabras = e.texto.split(/\s+/).filter(Boolean).length;
        if (e.nivel >= 2 && e.nivel <= 4 && palabras >= 1 && palabras <= 6) agregar(out, e.texto);
      }
      if (out.length) return out;
    }
  }
  return out;
}

function serviciosLigas(paginas: Pagina[]): string[] {
  const out: string[] = [];
  for (const p of paginas) {
    for (const l of ligas(p.html)) {
      let ruta = '';
      try {
        ruta = new URL(l.href, p.url).pathname;
      } catch {
        continue;
      }
      if (RE_LIGA_SERVICIO.test(ruta) && l.texto.split(/\s+/).length <= 6) agregar(out, l.texto);
    }
  }
  return out;
}

function paisDe(v: unknown): Pais | null {
  const o = obj(v);
  const s = typeof v === 'string' ? v : o && typeof o.name === 'string' ? o.name : '';
  const n = norma(s);
  if (['mx', 'mex', 'mexico'].includes(n)) return 'MX';
  if (['us', 'usa', 'united states', 'united states of america', 'estados unidos', 'eeuu', 'ee uu'].includes(n)) return 'US';
  return null;
}

/** Ciudad de la lista que aparece primero en el texto (palabra completa; «León» no cuenta dentro de «Nuevo León»). */
function ciudadEnTexto(textoNorma: string): Ciudad | null {
  let mejor: Ciudad | null = null;
  let pos = Infinity;
  for (const c of CIUDADES) {
    let t = ` ${textoNorma} `;
    for (const e of c.excepto || []) t = t.split(` ${norma(e)} `).join(' ');
    for (const k of c.claves) {
      const i = t.indexOf(` ${norma(k)} `);
      if (i >= 0 && i < pos) {
        pos = i;
        mejor = c;
      }
    }
  }
  return mejor;
}

/** Nombre del negocio: JSON-LD → og:site_name → título cortado en « | », « - », « – » (la parte que no sea «Inicio»). */
function nombreDe(paginas: Pagina[], nodos: Record<string, unknown>[], titulo: string | null): string | null {
  for (const o of nodos) if (tiposLd(o).some((t) => NEGOCIO_LD.test(t))) {
    const n = nombreValido(o.name);
    if (n) return n;
  }
  for (const p of paginas.slice(0, 1)) {
    const og = (p.html.match(/<meta\b[^>]*>/gi) ?? []).map(atributos).find((a) => /^og:site_name$/i.test(a.property || ''));
    const n = nombreValido(og?.content);
    if (n) return n;
  }
  if (!titulo) return null;
  const partes = titulo.split(/\s+[|·–—-]\s+/).map((x) => x.trim()).filter(Boolean);
  for (const x of partes) {
    const n = norma(x);
    if (!n || GENERICOS.has(n) || /^(?:bienvenid|welcome|pagina principal|home page)/.test(n)) continue;
    return nombreValido(x);
  }
  return null;
}

export function datosNegocio(paginas: Pagina[], s: Senales): DatosNegocio {
  const ld = paginas.flatMap((p) => jsonLd(p.html));
  const nodos = nodosLd(ld);
  const portada = paginas[0];

  let servicios = serviciosLd(nodos);
  if (!servicios.length) servicios = serviciosEncabezados(paginas);
  if (!servicios.length) servicios = serviciosLigas(paginas);

  const visible = paginas.map((p) => textoVisible(p.html)).join(' ');
  const visibleNorma = norma(visible);
  let ciudad: string | null = null;
  let pais: Pais | null = null;
  for (const o of nodos) {
    for (const a of comoLista(o.address)) {
      const ao = obj(a);
      if (!ao) continue;
      if (!ciudad && typeof ao.addressLocality === 'string' && limpio(ao.addressLocality).length >= 2) ciudad = limpio(ao.addressLocality).slice(0, 60);
      if (!pais) pais = paisDe(ao.addressCountry);
    }
  }
  const enLista = ciudad ? null : ciudadEnTexto(visibleNorma);
  if (enLista) ciudad = enLista.nombre;
  if (!pais && ciudad) pais = (enLista ?? CIUDADES.find((c) => c.claves.some((k) => norma(k) === norma(ciudad!)) || norma(c.nombre) === norma(ciudad!)))?.pais ?? null;
  const tel = (s.telefono || '').replace(/\s+/g, '');
  if (!pais && (paginas.some((p) => /\.mx$/i.test(safeHost(p.url))) || /^\+52/.test(s.whatsapp || '') || /^\+52/.test(tel))) pais = 'MX';
  if (!pais && (/^\+1/.test(s.whatsapp || '') || /^\+1/.test(tel) || ESTADOS_US.some((e) => contiene(visibleNorma, e)))) pais = 'US';

  const h12 = paginas.flatMap((p) => encabezados(p.html).filter((e) => e.nivel <= 2).map((e) => e.texto));
  const texto = `${s.titulo || ''} ${h12.join(' ')} ${textoVisible(portada?.html || '').slice(0, 1500)}`.replace(/\s+/g, ' ').trim().slice(0, 3000);

  return {
    nombre: nombreDe(paginas, nodos, s.titulo),
    servicios,
    ciudad,
    pais,
    tipos: unicos(nodos.flatMap(tiposLd)),
    texto,
    whatsapp: s.whatsapp,
    redes: s.redes,
    blog: s.blog,
    ultimaFecha: s.ultimaFecha,
  };
}

function safeHost(u: string): string {
  try {
    return new URL(u).hostname;
  } catch {
    return '';
  }
}

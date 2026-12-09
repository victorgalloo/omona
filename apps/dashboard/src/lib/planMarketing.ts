import reglasJson from '../../data/plan-marketing/reglas.json';
import { contiene, norma, type DatosNegocio, type Pais } from './investigar/negocio';

/**
 * p-023 «Agente de marketing y contenido» · el plan de marketing de 4 semanas y las primeras piezas, armados con los
 * datos que se leyeron del sitio (lib/investigar/negocio.ts) y las reglas de data/plan-marketing/reglas.json. Corre en
 * el navegador, 0 tokens. La entrega (~/.hermes/omona/pmf/entrega/p-023/motor.py) tiene las MISMAS funciones, una por
 * una (elegir_giro, fechas_entre, armar_plan, primeras_piezas, completar): `agente.py --self-test` las compara con
 * scripts/plan-marketing-selftest.ts. Cambia una plantilla en reglas.json, nunca aquí ni en el .py.
 * Sin Date.now(): la fecha entra como argumento AAAA-MM-DD. Cada pieza sale «Lista para tu visto bueno»: nada se publica.
 */

export type Lang = 'es' | 'en';
export type { DatosNegocio, Pais };

type Bi = { es: string; en: string };
type Tema = { id: string; requiere: string[]; tema_es: string; tema_en: string; titular_es: string; titular_en: string; es: string; en: string };
export type Giro = { id: string; es: string; en: string; claves_es: string[]; claves_en: string[]; tipos_ld: string[]; redes_sugeridas: string[]; temas: Tema[] };
type Regla =
  | { tipo: 'fija'; mes: number; dia: number }
  | { tipo: 'n_dia_semana'; mes: number; n: number; dia_semana: number; mas_dias?: number }
  | { tipo: 'quincena' }
  | { tipo: 'mes'; meses: number[] };
type Fecha = {
  id: string; es: string; en: string; pais: 'MX' | 'US' | 'ambos'; regla: Regla; aviso_dias: number;
  idea_es: string; idea_en: string; cuando_es?: string; cuando_en?: string;
  titular_es?: string; titular_en?: string; pub_es?: string; pub_en?: string;
};
type Correo = { id: string; requiere: string[]; asunto_es: string; asunto_en: string; cuerpo_es: string[]; cuerpo_en: string[] };
type Nota = { id: string; requiere: string[]; titular_es: string; titular_en: string; puntos_es: string[]; puntos_en: string[] };
type Slot = { dia: number; todas?: boolean };
type Campo = 'nombre' | 'giro' | 'servicios' | 'ciudad' | 'redes' | 'whatsapp';
type Reglas = {
  sello: Bi;
  dias: Record<Lang, string[]>;
  meses: Record<Lang, string[]>;
  redes_publicables: string[];
  nombres_red: Record<string, Bi>;
  cadencia: { base: Slot[]; por_giro: Record<string, Slot[]>; google: { dia: number; cada_semanas: number } };
  faltan: Record<Lang, Record<Campo, string>>;
  salio_de: Record<Lang, Record<string, string>>;
  excluidos: { tipos_ld: string[]; claves: string[]; mensaje: Bi };
  giros: Giro[];
  correos: Correo[];
  notas: Nota[];
  fechas: Fecha[];
  ciudades: { nombre: string; pais: Pais; claves: string[] }[];
};

export const R = reglasJson as unknown as Reglas;
export const GIROS = R.giros;
export const SELLO = R.sello;
export const EXCLUIDO = R.excluidos.mensaje;
export const REDES = R.redes_publicables;

/** `idea`: id de la plantilla del giro, o «fecha:<id>» si es la publicación de una fecha comercial. */
export type Publicacion = { fecha: string; dia: string; red: string; tema: string; idea: string; titular: string; texto: string; salioDe: string[] };
export type Semana = { lunes: string; publicaciones: Publicacion[]; extra?: 'correo' | 'nota' };
export type FechaPlan = { id: string; fecha: string | null; nombre: string; cuando: string; idea: string; avisar: string | null };
export type Falta = { campo: Campo; texto: string };
export type Plan = { giro: string; lunes: string; semanas: Semana[]; fechas: FechaPlan[]; faltan: Falta[]; salioDe: string[] };
export type Pieza = {
  tipo: 'publicacion' | 'correo' | 'nota';
  red?: string;
  titular?: string;
  asunto?: string;
  texto: string;
  salioDe: string[];
  sello: string;
};
export type Piezas = { piezas: Pieza[]; nota: Pieza | null; faltan: Falta[] };
export type FechaComercial = { id: string; fecha: string | null; mes: number };

// ── fechas (UTC, sin zona horaria) ──────────────────────────────────────────
const DIA_MS = 86400000;
const pad = (n: number) => String(n).padStart(2, '0');
const ms = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};
const isoDe = (t: number) => new Date(t).toISOString().slice(0, 10);
export const masDias = (iso: string, n: number) => isoDe(ms(iso) + n * DIA_MS);
/** 0 = lunes … 6 = domingo (igual que date.weekday() en Python). */
export const diaSemana = (iso: string) => (new Date(ms(iso)).getUTCDay() + 6) % 7;
const partes = (iso: string) => iso.split('-').map(Number) as [number, number, number];
const ultimoDia = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
/** El n-ésimo `dow` (0 = lunes) del mes. */
function nDia(y: number, mes: number, n: number, dow: number): string {
  const w = diaSemana(`${y}-${pad(mes)}-01`);
  return isoDe(Date.UTC(y, mes - 1, 1 + ((dow - w + 7) % 7) + (n - 1) * 7));
}
/** El mismo día si ya es lunes; si no, el lunes siguiente. */
export function siguienteLunes(desde: string): string {
  const w = diaSemana(desde);
  return w === 0 ? desde : masDias(desde, 7 - w);
}
export function fechaCorta(iso: string, lang: Lang): string {
  const [, m, d] = partes(iso);
  return lang === 'es' ? `${d} de ${R.meses.es[m - 1]}` : `${R.meses.en[m - 1]} ${d}`;
}

function cae(r: Regla, iso: string): boolean {
  const [y, m, d] = partes(iso);
  if (r.tipo === 'fija') return m === r.mes && d === r.dia;
  if (r.tipo === 'quincena') return d === 15 || d === ultimoDia(y, m);
  if (r.tipo === 'n_dia_semana') return masDias(nDia(y, r.mes, r.n, r.dia_semana), r.mas_dias || 0) === iso;
  return false;
}

/** Fechas comerciales del rango [desde, desde + dias − 1] para el país. Las de tipo «mes» van sin día, una vez. */
export function fechasEntre(desde: string, dias: number, pais: Pais): FechaComercial[] {
  const out: FechaComercial[] = [];
  const vistos = new Set<string>();
  for (let i = 0; i < dias; i++) {
    const d = masDias(desde, i);
    const m = partes(d)[1];
    for (const f of R.fechas) {
      if (f.pais !== 'ambos' && f.pais !== pais) continue;
      if (f.regla.tipo === 'mes') {
        if (f.regla.meses.includes(m) && !vistos.has(f.id)) {
          vistos.add(f.id);
          out.push({ id: f.id, fecha: null, mes: m });
        }
      } else if (cae(f.regla, d)) out.push({ id: f.id, fecha: d, mes: m });
    }
  }
  return out;
}

// ── giro ────────────────────────────────────────────────────────────────────
export function elegirGiro(datos: DatosNegocio): { giro: string; excluido: boolean } {
  const t = norma(`${datos.nombre || ''} ${datos.texto || ''}`);
  const n = norma(datos.nombre || '');
  const ex = R.excluidos;
  const tipos = datos.tipos || [];
  if (tipos.some((x) => ex.tipos_ld.includes(x)) || ex.claves.some((c) => contiene(n, c)) || ex.claves.filter((c) => contiene(t, c)).length >= 2)
    return { giro: 'otro', excluido: true };
  if (datos.giro && R.giros.some((g) => g.id === datos.giro)) return { giro: datos.giro, excluido: false };
  for (const g of R.giros) if (g.tipos_ld.some((x) => tipos.includes(x))) return { giro: g.id, excluido: false };
  let mejor = 'otro';
  let max = 0;
  for (const g of R.giros) {
    const claves = Array.from(new Set([...g.claves_es, ...g.claves_en].map(norma)));
    const k = claves.filter((c) => contiene(t, c)).length;
    if (k > max) {
      max = k;
      mejor = g.id;
    }
  }
  return { giro: mejor, excluido: false };
}
export const giroDe = (id: string): Giro => R.giros.find((g) => g.id === id) || R.giros.find((g) => g.id === 'otro')!;

// ── llenar plantillas ───────────────────────────────────────────────────────
const waOk = (w: string | null) => !!w && /^\+\d{8,15}$/.test(w);
export const ligaWa = (w: string) => `https://wa.me/${w.replace(/\D/g, '')}`;
const mayus = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);
function minus(s: string): string {
  if (s.length > 1 && s[1] === s[1].toLowerCase() && s[1] !== s[1].toUpperCase()) return s[0].toLowerCase() + s.slice(1);
  return s;
}
type Ctx = { servicio: string | null; fecha: string | null };

function poner(t: string, d: DatosNegocio, c: Ctx): string {
  const sv = c.servicio || '';
  return t
    .split('{negocio}').join(d.nombre || '')
    .split('{servicio_min}').join(minus(sv))
    .split('{servicio}').join(mayus(sv))
    .split('{ciudad}').join(d.ciudad || '')
    .split('{whatsapp}').join(waOk(d.whatsapp) ? ligaWa(d.whatsapp!) : '')
    .split('{fecha}').join(c.fecha || '');
}

function cumple(req: string[], d: DatosNegocio, c: Ctx): boolean {
  return req.every((r) =>
    r === 'servicio' ? d.servicios.length > 0 : r === 'ciudad' ? !!d.ciudad : r === 'whatsapp' ? waOk(d.whatsapp) : r === 'fecha' ? !!c.fecha : r === 'negocio' ? !!d.nombre : false,
  );
}

function origen(campo: string, valor: string | null, d: DatosNegocio, lang: Lang): string {
  const S = R.salio_de[lang];
  const escrito = (d.escrito || []).includes(campo === 'servicio' ? 'servicios' : campo);
  const label = escrito ? S.escrito : S[campo];
  return valor ? `${label}: ${valor}` : label;
}

/** «Salió de» de una plantilla: el nombre siempre; servicio, ciudad, WhatsApp y fecha solo si la plantilla los pide. */
function salioDe(req: string[], d: DatosNegocio, c: Ctx, lang: Lang): string[] {
  const out = [origen('nombre', d.nombre, d, lang)];
  if (req.includes('servicio') && c.servicio) out.push(origen('servicio', c.servicio, d, lang));
  if (req.includes('ciudad')) out.push(origen('ciudad', d.ciudad, d, lang));
  if (req.includes('whatsapp')) out.push(origen('whatsapp', null, d, lang));
  if (req.includes('fecha') && c.fecha) out.push(`${R.salio_de[lang].fecha}: ${c.fecha}`);
  return out;
}

function etiquetaFecha(f: FechaComercial, lang: Lang): FechaPlan {
  const r = R.fechas.find((x) => x.id === f.id)!;
  return {
    id: f.id,
    fecha: f.fecha,
    nombre: r[lang],
    cuando: f.fecha ? fechaCorta(f.fecha, lang) : (lang === 'es' ? r.cuando_es : r.cuando_en) || '',
    idea: lang === 'es' ? r.idea_es : r.idea_en,
    avisar: f.fecha ? masDias(f.fecha, -r.aviso_dias) : null,
  };
}

const conPublicacion = (id: string) => !!R.fechas.find((x) => x.id === id)?.pub_es;
const redesDe = (d: DatosNegocio) => (d.redes || []).filter((r) => R.redes_publicables.includes(r));

// ── el plan de 4 semanas ────────────────────────────────────────────────────
export function armarPlan(datos: DatosNegocio, giroId: string, desde: string, lang: Lang): Plan {
  const giro = giroDe(giroId);
  const lunes = siguienteLunes(desde);
  const pais: Pais = datos.pais || (lang === 'en' ? 'US' : 'MX');
  const usables = redesDe(datos);
  const sinRedes = usables.length === 0;
  const redes = sinRedes ? giro.redes_sugeridas : usables;
  const crudas = fechasEntre(lunes, 28, pais);
  const vacio: Ctx = { servicio: null, fecha: null };
  const elegibles = giro.temas.filter((t) => cumple(t.requiere, datos, vacio));
  const slots = R.cadencia.por_giro[giro.id] || R.cadencia.base;
  const google = R.cadencia.google;
  let g = 0;
  let sv = 0;
  let rr = 0;
  const semanas: Semana[] = [];
  for (let w = 0; w < 4; w++) {
    const wl = masDias(lunes, 7 * w);
    const dias = slots.map((s) => ({ dia: s.dia, todas: !!s.todas, google: false }));
    if (google && w % google.cada_semanas === 0) dias.push({ dia: google.dia, todas: false, google: true });
    dias.sort((a, b) => a.dia - b.dia);
    const pubs: Publicacion[] = [];
    if (datos.nombre && elegibles.length) {
      for (const s of dias) {
        const fecha = masDias(wl, s.dia);
        const red = s.google ? R.nombres_red.Google[lang] : s.todas ? redes.join(' + ') : redes[rr++ % redes.length];
        const t = elegibles[g % elegibles.length];
        g++;
        const servicio = t.requiere.includes('servicio') ? datos.servicios[sv++ % datos.servicios.length] : null;
        const c: Ctx = { servicio, fecha: null };
        pubs.push({
          fecha,
          dia: R.dias[lang][diaSemana(fecha)],
          red,
          tema: lang === 'es' ? t.tema_es : t.tema_en,
          idea: t.id,
          titular: poner(lang === 'es' ? t.titular_es : t.titular_en, datos, c),
          texto: poner(t[lang], datos, c),
          salioDe: salioDe(t.requiere, datos, c, lang),
        });
      }
      // Si una fecha comercial (con publicación propia) cae en la semana, la publicación de ese día, o la anterior más
      // cercana, es la suya. La quincena y las de «mes» solo se avisan en la lista de fechas.
      const fin = masDias(wl, 6);
      const f = crudas.find((x) => x.fecha && x.fecha >= wl && x.fecha <= fin && conPublicacion(x.id));
      if (f && pubs.length) {
        let idx = -1;
        pubs.forEach((p, i) => {
          if (p.fecha <= f.fecha!) idx = i;
        });
        if (idx < 0) idx = 0;
        const r = R.fechas.find((x) => x.id === f.id)!;
        const e = etiquetaFecha(f, lang);
        const c: Ctx = { servicio: null, fecha: `${e.nombre} (${e.cuando})` };
        pubs[idx] = {
          ...pubs[idx],
          tema: e.nombre,
          idea: `fecha:${f.id}`,
          titular: poner((lang === 'es' ? r.titular_es : r.titular_en) || '', datos, c),
          texto: poner((lang === 'es' ? r.pub_es : r.pub_en) || '', datos, c),
          salioDe: salioDe(['fecha'], datos, c, lang),
        };
      }
    }
    const dd = partes(wl)[2];
    const sem: Semana = { lunes: wl, publicaciones: pubs };
    if (dd <= 7) sem.extra = 'correo';
    else if (dd >= 15 && dd <= 21) sem.extra = 'nota';
    semanas.push(sem);
  }

  const F = R.faltan[lang];
  const faltan: Falta[] = [];
  const falta = (campo: Campo) => faltan.push({ campo, texto: F[campo] });
  if (!datos.nombre) falta('nombre');
  if (giro.id === 'otro') falta('giro');
  if (!datos.servicios.length) falta('servicios');
  if (!datos.ciudad) falta('ciudad');
  if (sinRedes) falta('redes');
  if (!waOk(datos.whatsapp)) falta('whatsapp');

  const salio: string[] = [];
  if (datos.nombre) salio.push(origen('nombre', datos.nombre, datos, lang));
  if (datos.servicios.length) salio.push(origen('servicios', datos.servicios.join(', '), datos, lang));
  if (datos.ciudad) salio.push(origen('ciudad', datos.ciudad, datos, lang));
  if (waOk(datos.whatsapp)) salio.push(origen('whatsapp', null, datos, lang));
  if (!sinRedes) salio.push(origen('redes', usables.join(', '), datos, lang));

  return { giro: giro.id, lunes, semanas, fechas: crudas.map((f) => etiquetaFecha(f, lang)), faltan, salioDe: salio };
}

// ── las primeras piezas: 2 publicaciones + 1 correo, más la idea de nota ─────
export function primerasPiezas(datos: DatosNegocio, giroId: string, desde: string, lang: Lang): Piezas {
  const plan = armarPlan(datos, giroId, desde, lang);
  const sello = R.sello[lang];
  // Las 2 publicaciones: primero las que salen de tus datos (no las de fechas), en el orden del plan.
  const todas = plan.semanas.flatMap((s) => s.publicaciones);
  const elegidas = [...todas.filter((p) => !p.idea.startsWith('fecha:')), ...todas.filter((p) => p.idea.startsWith('fecha:'))].slice(0, 2);
  const piezas: Pieza[] = elegidas.map((p) => ({ tipo: 'publicacion', red: p.red, titular: p.titular, texto: p.texto, salioDe: p.salioDe, sello }));
  let nota: Pieza | null = null;
  if (datos.nombre) {
    const fc = plan.fechas.find((f) => f.fecha && conPublicacion(f.id));
    const c: Ctx = { servicio: datos.servicios[0] ?? null, fecha: fc ? `${fc.nombre} (${fc.cuando})` : null };
    const co = R.correos.find((x) => cumple(x.requiere, datos, c));
    if (co)
      piezas.push({
        tipo: 'correo',
        asunto: poner(lang === 'es' ? co.asunto_es : co.asunto_en, datos, c),
        texto: (lang === 'es' ? co.cuerpo_es : co.cuerpo_en).map((l) => poner(l, datos, c)).join('\n'),
        salioDe: salioDe(co.requiere, datos, c, lang),
        sello,
      });
    const no = R.notas.find((x) => cumple(x.requiere, datos, c));
    if (no)
      nota = {
        tipo: 'nota',
        titular: poner(lang === 'es' ? no.titular_es : no.titular_en, datos, c),
        texto: (lang === 'es' ? no.puntos_es : no.puntos_en).map((l) => `• ${poner(l, datos, c)}`).join('\n'),
        salioDe: salioDe(no.requiere, datos, c, lang),
        sello,
      };
  }
  return { piezas, nota, faltan: plan.faltan };
}

// ── lo que escribió el dueño gana sobre lo leído ────────────────────────────
export type Extra = { nombre?: string; servicios?: string[] | string; ciudad?: string; giro?: string; redes?: string[] };

export function completar(datos: DatosNegocio, extra: Extra): DatosNegocio {
  const out: DatosNegocio = { ...datos, servicios: [...datos.servicios], redes: [...(datos.redes || [])], escrito: [...(datos.escrito || [])] };
  const marca = (c: string) => {
    if (!out.escrito!.includes(c)) out.escrito!.push(c);
  };
  const nombre = typeof extra.nombre === 'string' ? extra.nombre.trim() : '';
  if (nombre) {
    out.nombre = nombre.slice(0, 80);
    marca('nombre');
  }
  if (extra.giro && R.giros.some((g) => g.id === extra.giro)) {
    out.giro = extra.giro;
    marca('giro');
  }
  if (extra.servicios !== undefined && extra.servicios !== null) {
    const crudos = Array.isArray(extra.servicios) ? extra.servicios : String(extra.servicios).split('\n');
    const lista: string[] = [];
    for (const x of crudos) {
      const t = String(x).trim();
      if (t.length >= 2 && t.length <= 60 && !lista.some((y) => norma(y) === norma(t))) lista.push(t);
    }
    if (lista.length) {
      out.servicios = lista.slice(0, 3);
      marca('servicios');
    }
  }
  const ciudad = typeof extra.ciudad === 'string' ? extra.ciudad.trim() : '';
  if (ciudad) {
    out.ciudad = ciudad.slice(0, 60);
    marca('ciudad');
    const k = norma(ciudad);
    const hit = R.ciudades.find((c) => norma(c.nombre) === k || c.claves.some((x) => norma(x) === k));
    if (hit) out.pais = hit.pais;
  }
  if (Array.isArray(extra.redes)) {
    const lista: string[] = [];
    for (const x of extra.redes) {
      const r = R.redes_publicables.find((p) => norma(p) === norma(String(x)));
      if (r && !lista.includes(r)) lista.push(r);
    }
    if (lista.length) {
      out.redes = lista;
      marca('redes');
    }
  }
  return out;
}

/**
 * Datos MX · modelo de la búsqueda de empresas (sin dependencias de servidor: lo usan la página y el buscador).
 *
 * El Worker `omona-datos-mx` devuelve RENGLONES de muchas fuentes; aquí se juntan en EMPRESAS (por RFC de 12 o, si
 * la fuente no trae RFC, por razón social normalizada) y se calculan los filtros con sus conteos. Todo sale de lo que
 * el Worker ya sirve: ningún conteo se escribe a mano.
 *
 * Exactitud legal: la «situación» es la palabra de la fuente tal cual (p. ej. «Definitivo», «Desvirtuado»,
 * «Vigente»), precedida solo del nombre de la lista oficial donde aparece. Nunca un adjetivo propio.
 */

export type FuenteMeta = { slug: string; nombre: string; institucion: string; corte: string; liga: string; licencia: string; filas: number };
export type Renglon = { fuente: string; tabla: string; corte: string | null; liga_oficial: string | null; fila: Record<string, unknown> };
export type Registro = { fuente: string; tabla: string; corte: string; liga: string; campos: [string, string][] };
export type Empresa = {
  id: string; nombre: string; rfc: string | null; situaciones: string[]; estado: string | null; anios: number[];
  fuentes: string[]; temas: string[]; registros: number; corte: string; detalle: Registro[];
};
export type Filtros = { fuente: string[]; tema: string[]; situacion: string[]; estado: string[]; anio: string[] };
export type Orden = { col: 'nombre' | 'rfc' | 'situacion' | 'estado' | 'fuentes' | 'registros' | 'corte'; dir: 'asc' | 'desc' };
export const GRUPOS: { k: keyof Filtros; titulo: string }[] = [
  { k: 'tema', titulo: 'Tema' },
  { k: 'fuente', titulo: 'Institución o fuente' },
  { k: 'situacion', titulo: 'Situación (palabras de la fuente)' },
  { k: 'estado', titulo: 'Estado de la República' },
  { k: 'anio', titulo: 'Año del registro' },
];
export const VACIO: Filtros = { fuente: [], tema: [], situacion: [], estado: [], anio: [] };
export const RFC12 = /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/;
export const RFC13 = /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/;

// ── Temas: un nombre llano por familia de fuentes (el orden de las reglas importa: lo específico primero) ──
const TEMAS: [RegExp, string][] = [
  [/^ifecom-/, 'Concursos mercantiles'],
  [/^(profeco-|condusef-)/, 'Consumidores'],
  [/^(cnbv-sanciones|cnsf-sanciones|sabg-proveedores-sancionados|cna-resoluciones)$/, 'Sanciones y resoluciones'],
  [/^sat-/, 'SAT'],
  [/^(compras-empresa|comprasmx-|gto-padron-proveedores|leon-padron-proveedores)/, 'Compras de gobierno'],
  [/^(concesiones-|cne-|cofepris-|semarnat-|senasica-|asea-|sspc-|stps-agencias|sgm-|guanajuato-licencias|se-snice|anam-)/, 'Permisos y concesiones'],
  [/^(cnbv-|cnsf-|banxico-|financiero-|finanzas-)/, 'Sector financiero'],
  [/^(inegi-denue|se-|negocios-ficha|industrias-ficha|salud-clues|cenace-)/, 'Directorios de empresas'],
];
export const tema = (slug: string) => TEMAS.find(([r]) => r.test(slug))?.[1] ?? 'Gobierno y finanzas públicas';

const CORTOS: Record<string, string> = {
  'sat-empresa': 'SAT ficha', 'sat-lista-69': 'SAT art. 69', 'sat-lista-69b': 'SAT 69-B', 'sat-lista-69b-bis': 'SAT 69-B bis',
  'inegi-denue': 'DENUE', 'comprasmx-contratos': 'ComprasMX', 'compras-empresa': 'Compras gob.', 'profeco-quejas': 'Profeco quejas',
  'concesiones-permisos': 'Concesiones', 'asf-auditorias': 'ASF', 'ifecom-concursos-mercantiles': 'IFECOM',
};
/** Nombre corto de una fuente para las fichas de la tabla: el que se fija arriba, o las siglas de la institución. */
export function corto(slug: string, meta?: FuenteMeta) {
  if (CORTOS[slug]) return CORTOS[slug];
  const sig = meta?.institucion.match(/\(([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑ.\- ]{1,14})\)/)?.[1];
  const resto = slug.split('-').slice(1).join(' ');
  return `${sig || slug.split('-')[0].toUpperCase()} ${resto}`.slice(0, 26).trim();
}

// ── Situación con las palabras de la fuente ──
// Nombre de cada lista con las palabras del SAT (tabla `listas` de sat-lista-69, art. 69 del CFF y sus fracciones).
const LISTA69: Record<string, string> = {
  firmes: 'SAT art. 69 · Créditos fiscales firmes', exigibles: 'SAT art. 69 · Créditos exigibles', no_localizados: 'SAT art. 69 · No localizados',
  sentencias: 'SAT art. 69 · Sentencia condenatoria por delito fiscal', cancelados: 'SAT art. 69 · Créditos cancelados',
  condonados_146b: 'SAT art. 146-B · Condonados en concurso mercantil', condonados_art21: 'SAT art. 21 · Reducción de recargos',
  condonados_decreto_2015: 'SAT · Condonados por decreto 2015', condonados_2007_2015: 'SAT · Condonados 2007–2015',
  cancelados_146a_2007_2015: 'SAT art. 146-A · Cancelados 2007–2015', reduccion_multas_art74: 'SAT art. 74 · Reducción de multas',
  retorno_inversiones: 'SAT · Retorno de inversiones', csd_sin_efectos: 'SAT art. 69 · Certificado de sello digital sin efectos',
  entes_publicos_omisos: 'SAT art. 69 · Entes públicos omisos',
};
const DE_RESUMEN: [RegExp, string][] = [
  [/crédito fiscal firme/i, 'SAT art. 69 · Créditos fiscales firmes'], [/no localizado/i, 'SAT art. 69 · No localizados'],
  [/cancelado/i, 'SAT art. 69 · Créditos cancelados'], [/condona/i, 'SAT · Condonados'], [/exigible/i, 'SAT art. 69 · Créditos exigibles'],
  [/reducci[oó]n.*multa/i, 'SAT art. 74 · Reducción de multas'], [/sello digital|csd/i, 'SAT art. 69 · Certificado de sello digital sin efectos'],
  [/donataria autorizada/i, 'SAT · Donataria autorizada'], [/certificaci[oó]n iva/i, 'SAT · Certificación IVA e IEPS'],
];
const PRIORIDAD = (s: string) => (/69-B/.test(s) ? (/(Desvirtuado|Sentencia favorable)/i.test(s) ? 0 : 1) : /art\. 69/.test(s) ? 2 : 3);
const txt = (v: unknown) => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

function situacionesDe(r: Renglon): string[] {
  const f = r.fila, out: string[] = [];
  const efos = txt(f.efos_situacion) || (r.fuente.startsWith('sat-lista-69b') ? txt(f.situacion) || txt(f.situacion_contribuyente) : '');
  if (efos) out.push(`SAT art. 69-B · ${cap(efos)}`);
  if (r.fuente === 'sat-lista-69' && txt(f.lista)) out.push(LISTA69[txt(f.lista)] || `SAT art. 69 · ${txt(f.lista).replace(/_/g, ' ')}`);
  if (r.fuente === 'sat-empresa' && txt(f.resumen)) for (const p of txt(f.resumen).split(';')) {
    const m = DE_RESUMEN.find(([re]) => re.test(p));
    if (m && !(efos && /69-B/.test(m[1]))) out.push(m[1]);
  }
  const est = txt(f.estatus) || txt(f.estado_procedimiento) || txt(f.etapa);
  if (est && est.length <= 40 && !/^\d+$/.test(est)) out.push(`${corto(r.fuente)} · ${est}`);
  return out;
}

// ── Estado de la República (clave INEGI o nombre) ──
export const ESTADOS = ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Coahuila', 'Colima', 'Chiapas', 'Chihuahua',
  'Ciudad de México', 'Durango', 'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Estado de México', 'Michoacán', 'Morelos', 'Nayarit',
  'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala',
  'Veracruz', 'Yucatán', 'Zacatecas'];
export const plano = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9Ñ& ]+/g, ' ').replace(/\s+/g, ' ').trim();
const ESTADO_PLANO = ESTADOS.map((e) => [plano(e), e] as const);
function estadoDe(f: Record<string, unknown>): string | null {
  const cve = txt(f.cve_ent) || txt(f.cve_mun).slice(0, txt(f.cve_mun).length === 5 ? 2 : 0);
  if (/^\d{1,2}$/.test(cve) && +cve >= 1 && +cve <= 32) return ESTADOS[+cve - 1];
  const t = plano(txt(f.entidad_federativa) || txt(f.entidad) || txt(f.estado));
  if (!t) return null;
  if (/^(DISTRITO FEDERAL|CDMX|CIUDAD DE MEXICO)/.test(t)) return 'Ciudad de México';
  if (/^(MEXICO|ESTADO DE MEXICO)$/.test(t)) return 'Estado de México';
  return ESTADO_PLANO.find(([p]) => t === p || t.startsWith(p + ' '))?.[1] ?? null;
}
function anioDe(f: Record<string, unknown>): number | null {
  for (const k of ['anio', 'anio_cuenta_publica', 'ejercicio']) { const n = parseInt(txt(f[k])); if (n > 1950 && n < 2100) return n; }
  for (const k of ['fecha_primera_publicacion', 'fecha_acto', 'fecha_publicacion', 'fecha', 'fecha_inicio']) { const m = txt(f[k]).match(/(19|20)\d\d/); if (m) return +m[0]; }
  return null;
}

// ── Nombre y llave de empresa ──
const SUFIJOS = /\b(S ?A ?B|S ?A ?P ?I|S ?A|S ?DE ?R ?L|S ?C|A ?C|S ?A ?S|DE ?C ?V|DE|C ?V|MI|S ?C ?L|S ?R ?L|I ?A ?P|S ?C ?P)\b/g;
export const nucleo = (s: string) => plano(s).replace(SUFIJOS, ' ').replace(/\s+/g, ' ').trim();
const NOMBRE = ['razon_social', 'empresa', 'ente_fiscalizado', 'denominacion', 'nombre_razon_social', 'proveedor', 'nombre', 'nombre_comercial'];
const OCULTOS = /(^id$|^id_|_id$|_norm$|^clee$|^corte$|^llave$|^cve_|^rfc$|^razon_social$|^empresa$|^nombre$|^fuente_url$|^lat|^lon|^es_sociedad$|^pag$|^alerta$|_empate$|telefono|correo|email|^contacto|representante)/i;

const ACENTOS: Record<string, string> = { situacion: 'situación', razon: 'razón', descripcion: 'descripción', numero: 'número', anio: 'año',
  institucion: 'institución', publicacion: 'publicación', tamano: 'tamaño', resolucion: 'resolución', sancion: 'sanción', vigencia: 'vigencia',
  actividad: 'actividad', codigo: 'código', ultima: 'última', categoria: 'categoría', organo: 'órgano', tramite: 'trámite', credito: 'crédito' };
/** Nombre de columna legible: «efos_situacion» → «Efos situación». */
const rotulo = (k: string) => { const s = k.split('_').map((w) => ACENTOS[w] || w).join(' '); return s.charAt(0).toUpperCase() + s.slice(1); };

export function agrupar(renglones: Renglon[], metas: Record<string, FuenteMeta>, forzarRfc?: string): Empresa[] {
  const porId = new Map<string, Empresa>(), alias = new Map<string, string>();
  const conRfc = (r: Renglon) => { const v = txt(r.fila.rfc).toUpperCase().replace(/[\s-]/g, ''); return RFC12.test(v) ? v : null; };
  // primero los renglones con RFC: así un renglón sin RFC de la misma razón social cae en la misma empresa
  const orden = [...renglones].sort((a, b) => Number(!!conRfc(b)) - Number(!!conRfc(a)));
  for (const r of orden) {
    const nombre = NOMBRE.map((k) => txt(r.fila[k])).find(Boolean) || '';
    const rfc = forzarRfc || conRfc(r), nuc = nucleo(nombre);
    if (!rfc && nuc.length < 3) continue;
    const id = rfc || alias.get(nuc) || `n:${nuc}`;
    if (nuc.length >= 3 && !alias.has(nuc)) alias.set(nuc, id);
    let e = porId.get(id);
    if (!e) porId.set(id, (e = { id, nombre: nombre || rfc || '', rfc, situaciones: [], estado: null, anios: [], fuentes: [], temas: [], registros: 0, corte: '', detalle: [] }));
    if (!e.nombre && nombre) e.nombre = nombre;
    const corte = (r.corte || txt(r.fila.corte) || metas[r.fuente]?.corte || '').slice(0, 10);
    e.registros++;
    if (corte > e.corte) e.corte = corte;
    if (!e.fuentes.includes(r.fuente)) e.fuentes.push(r.fuente);
    const tm = tema(r.fuente); if (!e.temas.includes(tm)) e.temas.push(tm);
    for (const s of situacionesDe(r)) if (!e.situaciones.includes(s)) e.situaciones.push(s);
    e.estado ||= estadoDe(r.fila);
    const a = anioDe(r.fila); if (a && !e.anios.includes(a)) e.anios.push(a);
    if (e.detalle.length < 10) e.detalle.push({
      fuente: r.fuente, tabla: r.tabla, corte, liga: r.liga_oficial || metas[r.fuente]?.liga || '',
      campos: Object.entries(r.fila).filter(([k, v]) => !OCULTOS.test(k) && txt(v) && txt(v).length <= 400).slice(0, 8).map(([k, v]) => [rotulo(k), txt(v)]),
    });
  }
  const lista = [...porId.values()];
  for (const e of lista) {
    // «SAT · Condonados» (del resumen) sobra si ya está la lista exacta («SAT · Condonados 2007–2015»)
    e.situaciones = e.situaciones.filter((s) => !e.situaciones.some((t) => t !== s && t.startsWith(s)));
    e.situaciones.sort((a, b) => PRIORIDAD(a) - PRIORIDAD(b));
  }
  return lista;
}

// ── Filtros: O dentro del grupo, Y entre grupos ──
const valores = (e: Empresa, k: keyof Filtros): string[] =>
  k === 'fuente' ? e.fuentes : k === 'tema' ? e.temas : k === 'situacion' ? e.situaciones : k === 'estado' ? (e.estado ? [e.estado] : []) : e.anios.map(String);
const pasa = (e: Empresa, f: Filtros, salvo?: keyof Filtros) =>
  GRUPOS.every(({ k }) => k === salvo || !f[k].length || valores(e, k).some((v) => f[k].includes(v)));
export const filtrar = (l: Empresa[], f: Filtros) => l.filter((e) => pasa(e, f));
/** Conteo de cada opción contando los demás grupos ya filtrados (como en un buscador de empresas). */
export function facetas(l: Empresa[], f: Filtros): Record<keyof Filtros, [string, number][]> {
  const out = {} as Record<keyof Filtros, [string, number][]>;
  for (const { k } of GRUPOS) {
    const c = new Map<string, number>();
    for (const e of l) if (pasa(e, f, k)) for (const v of valores(e, k)) c.set(v, (c.get(v) || 0) + 1);
    for (const v of f[k]) if (!c.has(v)) c.set(v, 0);
    out[k] = [...c.entries()].sort((a, b) => (k === 'anio' ? +b[0] - +a[0] : b[1] - a[1] || a[0].localeCompare(b[0], 'es')));
  }
  return out;
}
export function ordenar(l: Empresa[], o: Orden | null): Empresa[] {
  if (!o) return l;
  const v = (e: Empresa): string | number => ({ nombre: e.nombre, rfc: e.rfc || '~', situacion: e.situaciones[0] || '~', estado: e.estado || '~',
    fuentes: e.fuentes.length, registros: e.registros, corte: e.corte })[o.col];
  const s = o.dir === 'asc' ? 1 : -1;
  return [...l].sort((a, b) => { const x = v(a), y = v(b); return (typeof x === 'number' ? x - (y as number) : String(x).localeCompare(String(y), 'es')) * s; });
}

// ── Estado en la liga (texto, filtros, orden, página) ──
export type Estado = { q: string; f: Filtros; orden: Orden | null; pagina: number; por: 25 | 50 | 100 };
export function leerEstado(sp: Record<string, string | string[] | undefined>): Estado {
  const uno = (k: string) => { const v = sp[k]; return (Array.isArray(v) ? v[0] : v) || ''; };
  const varios = (k: string) => { const v = sp[k]; return (Array.isArray(v) ? v : v ? [v] : []).flatMap((x) => x.split('|')).filter(Boolean).slice(0, 20); };
  const [col, dir] = uno('orden').split('.');
  const cols = ['nombre', 'rfc', 'situacion', 'estado', 'fuentes', 'registros', 'corte'];
  const por = [25, 50, 100].includes(+uno('por')) ? (+uno('por') as 25 | 50 | 100) : 25;
  return {
    q: uno('q').slice(0, 80), f: { fuente: varios('fuente'), tema: varios('tema'), situacion: varios('situacion'), estado: varios('estado'), anio: varios('anio') },
    orden: cols.includes(col) ? { col: col as Orden['col'], dir: dir === 'asc' ? 'asc' : 'desc' } : null,
    pagina: Math.max(1, parseInt(uno('pagina')) || 1), por,
  };
}
export function ligaDe(e: Estado, base = '/datos'): string {
  const p = new URLSearchParams();
  if (e.q) p.set('q', e.q);
  for (const { k } of GRUPOS) if (e.f[k].length) p.set(k, e.f[k].join('|'));
  if (e.orden) p.set('orden', `${e.orden.col}.${e.orden.dir}`);
  if (e.pagina > 1) p.set('pagina', String(e.pagina));
  if (e.por !== 25) p.set('por', String(e.por));
  const s = p.toString();
  return s ? `${base}?${s}` : base;
}
export type Resultado = { q: string; tipo: 'texto' | 'rfc' | 'vacio' | 'persona' | 'error'; empresas: Empresa[]; leidos: number; total_aprox: number; parcial?: boolean; aviso?: string };

// ── Juntar lo que contesta el Worker (lo usan el servidor y el navegador con las mismas reglas) ──
/** Cuántas tandas de 50 renglones se leen por búsqueda (= peticiones a /v1/buscar). 4 × 50 = 200 renglones. */
export const TANDAS = 4;
export const POR_TANDA = 50;
type TandaApi = { total_aprox?: number; avisos?: string[]; resultados?: Renglon[] } | null;
type EmpresaApi = { encontrado?: boolean; rfc?: string[]; razon_social?: string; resultados?: { fuente: string; corte?: string; liga_oficial?: string; tablas?: Record<string, Record<string, unknown>[]> }[] } | null;
export const esRfc12 = (q: string) => RFC12.test(q.trim().toUpperCase());
export const esRfc13 = (q: string) => RFC13.test(q.trim().toUpperCase());
export const limpiarQ = (q: string) => q.trim().replace(/\s+/g, ' ').slice(0, 80);
/** Rutas que se piden al Worker para una búsqueda (relativas a la raíz del Worker o a /datos). */
export function rutasDe(q: string): { empresa: string; tandas: string[] } {
  const l = limpiarQ(q), rfc = esRfc12(l);
  return {
    empresa: `/v1/empresa?${rfc ? 'rfc' : 'nombre'}=${encodeURIComponent(rfc ? l.toUpperCase() : l)}`,
    tandas: rfc ? [] : Array.from({ length: TANDAS }, (_, i) => `/v1/buscar?q=${encodeURIComponent(l)}&limite=${POR_TANDA}${i ? `&desde=${i * POR_TANDA}` : ''}`),
  };
}
export function juntar(q: string, emp: EmpresaApi, tandas: TandaApi[], metas: Record<string, FuenteMeta>): Resultado {
  const l = limpiarQ(q);
  if (esRfc13(l)) return { q: l, tipo: 'persona', empresas: [], leidos: 0, total_aprox: 0 };
  if (!emp && tandas.every((t) => !t)) return { q: l, tipo: 'error', empresas: [], leidos: 0, total_aprox: 0 };
  const rs: Renglon[] = [];
  // la coincidencia principal (/v1/empresa) trae TODAS sus fuentes: va primero y con su razón social y RFC
  if (emp?.encontrado) {
    const rfc = emp.rfc?.length === 1 && RFC12.test(emp.rfc[0]) ? emp.rfc[0] : undefined;
    for (const r of emp.resultados || []) for (const [tabla, filas] of Object.entries(r.tablas || {})) for (const f of filas.slice(0, 5))
      rs.push({ fuente: r.fuente, tabla, corte: r.corte || null, liga_oficial: r.liga_oficial || null,
        fila: { ...f, razon_social: emp.razon_social || f.razon_social, ...(rfc ? { rfc } : {}) } });
  }
  let total = 0, leidos = 0, parcial = false;
  for (const t of tandas) if (t?.resultados) {
    total = Math.max(total, t.total_aprox || 0); leidos += t.resultados.length; rs.push(...t.resultados);
    parcial ||= (t.avisos || []).some((a) => /solo se revisan/.test(a)); // el índice de una palabra muy común está recortado
  }
  const empresas = agrupar(rs, metas);
  return { q: l, tipo: esRfc12(l) ? 'rfc' : 'texto', empresas, leidos, total_aprox: total, ...(parcial ? { parcial } : {}), ...(empresas.length ? {} : { aviso: 'vacio' }) };
}

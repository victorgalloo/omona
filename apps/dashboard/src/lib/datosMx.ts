/**
 * Datos MX en omona.tech/datos (12-dic-2026). Las páginas leen el Worker `omona-datos-mx` (cuenta de Cloudflare de
 * Omona, plan gratis) DEL LADO DEL SERVIDOR y guardan cada respuesta en la caché de datos de Next una semana
 * (`REVALIDA`): una visita de Google no se vuelve una petición al Worker (tope gratis: 100,000 al día). La interfaz
 * para programas (`/datos/v1/…`, `/datos/mcp`, `/datos/openapi.json`, `/datos/llms.txt`, `/datos/avisos`) es una
 * reescritura de next.config.js hacia el mismo Worker. Decisión y números: ~/.hermes/omona/datos-mx/agentes/abrir/DECISION.md
 */
import { ligaPublica, validaConsulta } from './datosMxIdentidad';
import { juntar, rutasDe, type FuenteMeta, type Resultado } from './datosMxModelo';

export const WORKER = 'https://omona-datos-mx.victor-3aa.workers.dev';
export const DATOS = 'https://omona.tech/datos';
export const REVALIDA = 604800; // una semana; los cortes de las fuentes son mensuales o más lentos
export const CORREO_CORRECCIONES = 'victor@omona.tech';

export type Licencia = { nombre?: string; liga?: string; frase?: string };
export type Fuente = {
  slug: string;
  nombre: string;
  institucion: string;
  corte: string;
  filas?: number;
  nivel?: string;
  licencia?: string | Licencia;
  liga_oficial?: string;
  tablas?: string[];
  equivalente_eeuu?: string;
};
/** La ficha y el catálogo describen la misma fuente, no la búsqueda del visitante. */
export function descripcionFuente(f: Fuente): string {
  const corte = /^\d{4}-\d{2}-\d{2}/.test(f.corte) ? ` Corte: ${f.corte.slice(0, 10)}.` : '';
  return `${f.nombre}. Fuente: ${f.institucion}.${corte} Consulta la ficha y la procedencia de estos datos en Datos MX.`.slice(0, 4900);
}

export type ListaFuentes = { total: number; fuentes: Fuente[]; corte?: string };
export type Columna = { nombre: string; descripcion?: string };
export type FuenteDetalle = Fuente & {
  avisos?: string[];
  frecuencia?: string;
  url_oficial?: string;
  url_descarga?: string;
  tablas: { nombre: string; descripcion?: string; filas?: number; columnas?: Columna[] }[] | string[];
  preguntas_ejemplo?: { pregunta: string }[];
};
export type Fila = Record<string, unknown>;
export type ResultadoEmpresa = {
  fuente: string;
  nombre?: string;
  institucion?: string;
  corte?: string;
  liga_oficial?: string;
  licencia?: Licencia;
  tablas?: Record<string, Fila[]>;
  registros?: number;
  registros_totales?: number;
  empate?: string;
};
export type Empresa = {
  encontrado?: boolean;
  rfc?: string[];
  razon_social?: string;
  avisos?: string[];
  resultados?: ResultadoEmpresa[];
  error?: string;
};
export type Busqueda = {
  total_aprox?: number;
  avisos?: string[];
  resultados?: { fuente: string; tabla: string; corte?: string; liga_oficial?: string; fila: Fila }[];
  error?: string;
};

/** Una lectura al Worker con caché de una semana. `null` si no contesta (la página se pinta igual, sin ese dato). */
export async function leer<T>(ruta: string, segundos = REVALIDA): Promise<T | null> {
  try {
    // Cambiar la clave al publicar un catálogo para no reutilizar el corte anterior en la caché semanal de Next.
    const catalogo = ruta === '/v1/fuentes' || ruta.startsWith('/v1/fuentes/');
    const clave = catalogo && !ruta.includes('?') ? `${ruta}?corte=2026-12-16` : ruta;
    const r = await fetch(`${WORKER}${clave}`, {
      headers: { 'x-omona-origen': 'web', accept: 'application/json' },
      next: { revalidate: segundos },
      signal: AbortSignal.timeout(9000),
    });
    if (!r.ok && r.status !== 404 && r.status !== 400) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

export const RFC_MORAL = /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/;
export const esRfcMoral = (q: string) => RFC_MORAL.test(q.trim().toUpperCase());
export const esRfcFisica = (q: string) => /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/.test(q.trim().toUpperCase());

export function totales(l: ListaFuentes | null) {
  if (!l?.fuentes?.length) return null;
  const registros = l.fuentes.reduce((s, f) => s + (f.filas || 0), 0);
  const corte = l.fuentes.map((f) => (f.corte || '').slice(0, 10)).filter((c) => /^\d{4}-\d{2}-\d{2}$/.test(c)).sort().pop() || '';
  return { fuentes: l.fuentes.length, registros, corte };
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function fechaCorte(iso: string | undefined, lang: 'es' | 'en' = 'es') {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return iso || '';
  const mes = (lang === 'es' ? MESES : MONTHS)[Number(m[2]) - 1];
  return lang === 'es' ? `${Number(m[3])} ${mes} ${m[1]}` : `${mes} ${Number(m[3])}, ${m[1]}`;
}
export const numero = (n: number, lang: 'es' | 'en' = 'es') => n.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US');

export const nombreLicencia = (l: Fuente['licencia']) => (typeof l === 'string' ? l : l?.nombre || '');
export const ligaLicencia = (l: Fuente['licencia']) => (typeof l === 'string' ? undefined : l?.liga);

/** Columnas internas que no se enseñan: normalizaciones, llaves técnicas, coordenadas, el resumen armado por Omona
 * (`alerta` es una etiqueta propia, no de la fuente) y los campos JSON o de archivo (la liga oficial ya va arriba). */
const OCULTAS = /(_norm|_nor)$|^(id|corte|clee|lat|lon|cve_.*|es_sociedad|razon_social|rfc|pag|alerta|n_fuentes|cortes_fuente|art69_detalle|fuente_url|proveedor_id|nombre_comercial)$/;
const ETIQUETAS: Record<string, string> = {
  anio: 'año', tamano: 'tamaño', scian: 'SCIAN (actividad)', cp: 'código postal', codigo_postal: 'código postal',
  condonados_monto: 'monto condonado', cancelados_n: 'créditos cancelados', reduccion_multas_n: 'reducciones de multas',
  donataria_autorizada: 'donataria autorizada', pac: 'PAC', art69_listas: 'listas del art. 69 CFF',
  fecha_alta: 'alta en el directorio', certificacion_iva_ieps: 'certificación IVA e IEPS', certificacion_iva_ieps_al: 'certificación al',
  quejas_ult_12m: 'quejas en los últimos 12 meses', numero_exterior: 'número exterior', pais_origen: 'país de origen',
  fecha_ingreso_ie: 'ingreso de inversión extranjera', scian_sector: 'sector SCIAN', tipo_programa: 'tipo de programa',
};
const SI_NO = new Set(['donataria_autorizada', 'pac']);
/** Estrato de personal ocupado del DENUE, con las palabras de su diccionario (/v1/fuentes/inegi-denue). */
const ESTRATO_DENUE = ['', '0 a 5 personas', '6 a 10 personas', '11 a 30 personas', '31 a 50 personas', '51 a 100 personas', '101 a 250 personas', '251 y más personas'];
export function camposVisibles(f: Fila, max = 8, fuente = ''): [string, string][] {
  const out: [string, string][] = [];
  for (const [k, v] of Object.entries(f)) {
    if (v === null || v === undefined || v === '' || OCULTAS.test(k) || typeof v === 'object') continue;
    let s = String(v);
    if (/^[[{]/.test(s.trim())) continue;
    if (SI_NO.has(k) && (s === '0' || s === '1')) s = s === '1' ? 'sí' : 'no';
    else if (k === 'tamano' && fuente === 'inegi-denue' && ESTRATO_DENUE[Number(s)]) s = ESTRATO_DENUE[Number(s)];
    else if (/^[a-z0-9]+(_[a-z0-9]+)+$/.test(s)) s = s.replace(/_/g, ' ');
    else if (/monto/.test(k) && /^-?\d+(\.\d+)?$/.test(s)) s = `$${Number(s).toLocaleString('es-MX', { maximumFractionDigits: 2 })}`;
    const etiqueta = ETIQUETAS[k] || k.replace(/_n$/, '').replace(/_/g, ' ');
    out.push([etiqueta, s.length > 220 ? `${s.slice(0, 217)}…` : s]);
    if (out.length >= max) break;
  }
  return out;
}

export const enlaceBusqueda = (q: string, lang: 'es' | 'en' = 'es') => `${lang === 'es' ? '/datos' : '/en/data'}?q=${encodeURIComponent(q)}`;

// ── Búsqueda de empresas del lado del servidor (la primera página de la tabla va en el HTML) ──
export function metasDe(l: ListaFuentes | null): Record<string, FuenteMeta> {
  const out: Record<string, FuenteMeta> = {};
  for (const f of l?.fuentes || []) out[f.slug] = { slug: f.slug, nombre: f.nombre, institucion: f.institucion, corte: (f.corte || '').slice(0, 10),
    liga: ligaPublica(f.liga_oficial), licencia: nombreLicencia(f.licencia), filas: f.filas || 0 };
  return out;
}
/** RFC: la misma lectura de la ficha. Texto: solo el índice, sin expandir nombres. */
export async function buscarEmpresas(q: string, metas: Record<string, FuenteMeta>): Promise<Resultado> {
  if (validaConsulta(q)) return juntar(q, null, [], metas);
  const r = rutasDe(q);
  if (r.empresa) return juntar(q, await leer<Parameters<typeof juntar>[1]>(r.empresa), [], metas);
  const tandas: Parameters<typeof juntar>[2] = [];
  for (const ruta of r.tandas) {
    const lote = await leer<Parameters<typeof juntar>[2][number]>(ruta);
    tandas.push(lote);
    if (!lote?.resultados?.length || (lote.total_aprox && lote.total_aprox <= tandas.length * 50)) break;
  }
  return juntar(q, null, tandas, metas);
}

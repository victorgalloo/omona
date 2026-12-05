import reglasJson from '../../data/agente-mantenimiento/reglas.json';
import muestraJson from '../../data/agente-mantenimiento/muestra.json';

/**
 * Producto p-011 «Agente de contratos de mantenimiento» · motor de la herramienta gratis (0 tokens, corre en el
 * navegador). Plantillas viven en data/agente-mantenimiento/reglas.json y las lee IGUAL la entrega
 * (~/.hermes/omona/pmf/entrega/p-011/agente.py): `contrato`, `precioSugerido`, `cuenta`, `formatoMonto`, `leerMonto`
 * y `leerHoras` son la misma regla en los dos lados (el self-test de agente.py compara contra este archivo vía tsx).
 * data/agente-mantenimiento/muestra.json es salida real de `agente.py muestra` (negocio ficticio); no se edita a mano.
 */

export type Lang = 'es' | 'en';
type Txt = Record<Lang, string>;
export type Giro = {
  id: string;
  es: string;
  en: string;
  titulo: Txt;
  equipo_def: Txt;
  horas_def: string;
  temporadas_def: [string, string];
  visita: Record<string, Txt>;
  incluye: Record<Lang, string[]>;
  no_incluye: Txt;
};
export type Temporada = { id: string; mes: number; es: string; en: string };

const R = reglasJson as unknown as {
  cancelar_dias_def: number;
  margen_def: number;
  descuento_def: number;
  costo_hora_def: string;
  meses: Record<Lang, string[]>;
  dias_semana: Record<Lang, string[]>;
  temporadas: Temporada[];
  giros: Giro[];
  beneficios: Record<Lang, string[]>;
  descuento_frase: Txt;
  renovacion: { auto: Txt; manual: Txt };
  contrato: Record<Lang, string[]>;
  cuenta: Txt;
  vacio: string;
};

export const GIROS = R.giros;
export const TEMPORADAS = R.temporadas;
export const DEF = {
  cancelarDias: R.cancelar_dias_def,
  margen: R.margen_def,
  descuento: R.descuento_def,
  costoHora: R.costo_hora_def,
};
export const giro = (id: string) => R.giros.find((g) => g.id === id) || R.giros[0];
export const temporada = (id: string) => R.temporadas.find((t) => t.id === id) || R.temporadas[0];

/** «85» / «$1,250.50» → centavos. null si no es un monto válido mayor que 0. Igual que motor.py. */
export function leerMonto(s: string): number | null {
  const t = (s || '').replace(/[\s$,]/g, '').replace(/USD$/i, '');
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(t);
  if (!m) return null;
  const c = Number(m[1]) * 100 + Number(((m[2] || '') + '00').slice(0, 2));
  return c > 0 ? c : null;
}

/** «1.5» → 15 (décimas de hora). null si no es un número entre 0.1 y 24 con un decimal como máximo. */
export function leerHoras(s: string): number | null {
  const m = /^(\d{1,2})(?:[.,](\d))?$/.exec((s || '').trim());
  if (!m) return null;
  const d = Number(m[1]) * 10 + Number(m[2] || 0);
  return d > 0 && d <= 240 ? d : null;
}
export const horasTxt = (d: number) => `${Math.floor(d / 10)}${d % 10 ? `.${d % 10}` : ''}`;

/** 35700 → «$357.00». */
export function formatoMonto(centavos: number): string {
  const e = Math.floor(centavos / 100);
  const c = String(centavos % 100).padStart(2, '0');
  return `$${String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${c}`;
}

/** Costo por hora × horas por visita × 2 visitas, y con margen %. Enteros en centavos, igual que motor.py. */
export function precioSugerido(costoC: number, horasD: number, margen: number): { base: number; sugerido: number } {
  const base = Math.floor((costoC * horasD * 2 + 5) / 10);
  return { base, sugerido: Math.floor((base * (100 + margen) + 50) / 100) };
}

/** La cuenta a la vista: «$85.00 por hora × 1.5 horas × 2 visitas = $255.00 de costo; más 40 % de margen = …». */
export function cuenta(idioma: Lang, costoC: number, horasD: number, margen: number): string {
  const { base, sugerido } = precioSugerido(costoC, horasD, margen);
  return R.cuenta[idioma]
    .split('{costo}').join(formatoMonto(costoC))
    .split('{horas}').join(horasTxt(horasD))
    .split('{base}').join(formatoMonto(base))
    .split('{margen}').join(String(margen))
    .split('{sugerido}').join(formatoMonto(sugerido));
}

export type Datos = {
  negocio: string;
  giro: string;
  equipo: Partial<Txt>;
  t1: string;
  t2: string;
  /** centavos al año */
  precio: number;
  descuento: number;
  renovacion: 'auto' | 'manual';
  cancelar_dias: number;
};

/** El contrato de mantenimiento en texto, en el idioma pedido. Misma regla que motor.contrato. */
export function contrato(idioma: Lang, d: Datos): string {
  const g = giro(d.giro);
  const eq = (d.equipo?.[idioma] || '').trim() || g.equipo_def[idioma];
  const ben = [...R.beneficios[idioma]];
  const desc = Math.trunc(Number(d.descuento) || 0);
  if (desc > 0) ben.push(R.descuento_frase[idioma].split('{descuento}').join(String(desc)));
  const rep: [string, string][] = [
    ['{titulo}', g.titulo[idioma]],
    ['{negocio}', (d.negocio || '').trim() || R.vacio],
    ['{equipo}', eq],
    ['{visita1}', g.visita[d.t1][idioma]],
    ['{temporada1}', temporada(d.t1)[idioma]],
    ['{visita2}', g.visita[d.t2][idioma]],
    ['{temporada2}', temporada(d.t2)[idioma]],
    ['{incluye}', g.incluye[idioma].map((x) => `- ${x}`).join('\n')],
    ['{beneficios}', ben.map((x) => `- ${x}`).join('\n')],
    ['{no_incluye}', g.no_incluye[idioma]],
    ['{precio}', formatoMonto(d.precio)],
    ['{renovacion}', R.renovacion[d.renovacion || 'auto'][idioma]],
    ['{cancelar_dias}', String(Math.trunc(Number(d.cancelar_dias) || R.cancelar_dias_def))],
  ];
  let t = R.contrato[idioma].join('\n');
  for (const [k, v] of rep) t = t.split(k).join(v);
  return t;
}

/* ───────── la muestra: el correo de un lunes, salida real de agente.py ───────── */
export type ItemLunes = {
  tipo: string;
  id: string;
  cliente: string;
  idioma: Lang;
  equipo: string;
  etiqueta_es: string;
  etiqueta_en: string;
  texto: string;
  liga: string;
  visita?: string;
  propuesta?: string;
  propuesta_es?: string;
  propuesta_en?: string;
  ics?: string;
  renueva?: string;
  dias?: number;
};
export type Lunes = {
  negocio: string;
  ciudad: string;
  dueno: string;
  giro: string;
  idioma: Lang;
  fecha: string;
  encabezado: Txt;
  secciones: Record<Lang, { visitas: string; sin_respuesta: string; renovaciones: string; hechos: string }>;
  visitas: ItemLunes[];
  sin_respuesta: ItemLunes[];
  renovaciones: ItemLunes[];
  hechos: { id: string; cliente: string; estado: string; texto: string; texto_es: string; texto_en: string }[];
  pie: Txt;
};
export const MUESTRA = muestraJson as unknown as { fecha: string; lunes: Lunes };

/** La muestra se publica sin los números ficticios: la liga abre WhatsApp con el texto y eliges el chat. */
export const sinNumero = (liga: string) => liga.replace(/^https:\/\/wa\.me\/\d+/, 'https://wa.me/');

/** «2027-03-01» → «1 de marzo de 2027» · «March 1, 2027». */
export function fechaLarga(iso: string, idioma: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  const mes = R.meses[idioma][m - 1];
  return idioma === 'es' ? `${d} de ${mes} de ${y}` : `${mes} ${d}, ${y}`;
}

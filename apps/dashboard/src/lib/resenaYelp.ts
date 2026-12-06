import reglasJson from '../../data/resena-yelp/reglas.json';
import muestraJson from '../../data/resena-yelp/muestra.json';

/**
 * Producto p-014 · motor de la revisión de una reseña de Yelp (0 tokens, en el navegador).
 * Las reglas viven en data/resena-yelp/reglas.json y las lee igual la entrega
 * (~/.hermes/omona/pmf/entrega/p-014/generar.py): este archivo solo las evalúa, con la misma semántica que sus
 * cumple(), visible(), diagnosticar(), situaciones(), llenar() y calcular(). No edites los .json a mano.
 */

export type Lang = 'es' | 'en';
export type Opcion = [string, string, string];
type Condicion = Record<string, string[] | { ninguno: string[] }>;
export type Pregunta = { id: string; es: string; en: string; opciones: Opcion[]; mostrar_si?: Condicion[] };
export type Reportable = 'si' | 'con_evidencia' | 'no';
export type Regla = {
  id: string;
  si?: Condicion[];
  fuente: string;
  seccion_es: string;
  seccion_en: string;
  categoria_es: string;
  categoria_en: string;
  causa_es: string;
  causa_en: string;
  regla_es: string;
  regla_en: string;
  reportable: Reportable;
  evidencia_es: string[];
  evidencia_en: string[];
  reporte_en: string;
  reporte_es: string;
  que_hacer_es: string;
  que_hacer_en: string;
  respuesta: string;
  /** Lo que reportan dueños (no es regla de Yelp), con su fuente. */
  duenos?: { fuente: string; es: string; en: string };
};
export type Situacion = { id: string; si?: Condicion[]; fuente: string; causa_es: string; causa_en: string; regla_es: string; regla_en: string };
export type Aviso = { fuente: string; es: string; en: string };
export type Caso = {
  negocio: string;
  ciudad: string;
  giro: { es: string; en: string };
  resena: { autor: string; fecha: string; estrellas: number; texto: string };
  respuestas: Record<string, string>;
  categoria: string;
  categoria_es: string;
  categoria_en: string;
  reportable: Reportable;
  fuente: string;
  regla_es: string;
  regla_en: string;
  evidencia_es: string[];
  evidencia_en: string[];
  reporte_en: string;
  reporte_es: string;
  respuesta_es: string;
  respuesta_en: string;
};

const R = reglasJson as unknown as {
  fuentes: Record<string, string>;
  dato: { fuente: string; total_es: string; total_en: string; no_recomendadas_pct: number; quitadas_pct: number; anio: number };
  preguntas: Pregunta[];
  reglas: Regla[];
  sin_regla: Regla;
  situaciones: Situacion[];
  respuestas: Record<string, { es: string; en: string } | null>;
  no_hacer: Aviso[];
  si_dice_no: Aviso[];
  lista_pagina: Aviso[];
  calculadora: { fuente: string; minimo: number; nota_es: string; nota_en: string };
  giros: Record<string, { es: string; en: string }>;
  precios_mercado: { quien: string; fuente: string; usd: number; es: string; en: string }[];
};

export const FUENTES = R.fuentes;
export const DATO = R.dato;
export const PREGUNTAS = R.preguntas;
export const RESPUESTAS = R.respuestas;
export const NO_HACER = R.no_hacer;
export const SI_DICE_NO = R.si_dice_no;
export const LISTA_PAGINA = R.lista_pagina;
export const CALCULADORA = R.calculadora;
export const GIROS = R.giros;
export const PRECIOS_MERCADO = R.precios_mercado;
export const MUESTRA = muestraJson as unknown as { casos: Caso[] };

export type Respuestas = Record<string, string>;

function cumple(c: Condicion, r: Respuestas): boolean {
  return Object.entries(c).every(([campo, v]) => {
    const dado = (r[campo] || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (Array.isArray(v)) return dado.some((x) => v.includes(x));
    return !dado.some((x) => v.ninguno.includes(x));
  });
}

/** La pregunta se muestra si no tiene `mostrar_si` o si alguna de sus condiciones se cumple. */
export function visible(p: Pregunta, r: Respuestas): boolean {
  return !p.mostrar_si || p.mostrar_si.length === 0 || p.mostrar_si.some((c) => cumple(c, r));
}

/** Reglas que pegan, en el orden de reglas.json (la primera es la categoría). Nunca vacío: si nada pega, «honesta». */
export function diagnosticar(r: Respuestas): Regla[] {
  const hits = R.reglas.filter((g) => (g.si || []).some((c) => cumple(c, r)));
  return hits.length ? hits : [R.sin_regla];
}

/** Avisos que van ANTES de la categoría (dejar de pedir reseñas, varias de golpe). */
export function situaciones(r: Respuestas): Situacion[] {
  return R.situaciones.filter((g) => (g.si || []).some((c) => cumple(c, r)));
}

export function textoOpcion(p: Pregunta, v: string, lang: Lang): string {
  const o = p.opciones.find((x) => x[0] === v);
  return o ? (lang === 'es' ? o[1] : o[2]) : v;
}

const HUECO: Record<string, [string, string]> = {
  autor: ['[NOMBRE DE QUIEN LA ESCRIBIÓ]', '[REVIEWER NAME]'],
  fecha: ['[FECHA DE LA RESEÑA]', '[REVIEW DATE]'],
  detalle: ['[QUÉ NO CUADRA, EN UNA FRASE]', '[WHAT DOES NOT ADD UP, IN ONE SENTENCE]'],
  negocio: ['[TU NEGOCIO]', '[YOUR BUSINESS]'],
};

/** Plantilla → texto; lo que no se sabe queda como hueco en mayúsculas para que la persona lo llene. */
export function llenar(plantilla: string, val: Partial<Record<string, string>>, lang: Lang): string {
  const k = lang === 'en' ? 1 : 0;
  const t = plantilla.replace(/\{(\w+)\}/g, (m, campo: string) => val[campo] || HUECO[campo]?.[k] || m);
  return t.replace(/(?<!\.)\.\.(?!\.)/g, '.'); // «Mike R..» → «Mike R.»
}

const r1 = (x: number) => Math.round(x * 10) / 10;
const r2 = (x: number) => Math.round(x * 100) / 100;

/** Misma cuenta que calcular() de generar.py: clics → pedidos → clientes → costo por cliente. */
export function calcular(presupuesto: number, cpc: number, pctPiden: number, pctCierras: number) {
  const clics = cpc ? presupuesto / cpc : 0;
  const pedidos = (clics * pctPiden) / 100;
  const clientes = (pedidos * pctCierras) / 100;
  return {
    clics: r1(clics),
    pedidos: r1(pedidos),
    clientes: r1(clientes),
    costoCliente: clientes ? r2(presupuesto / clientes) : null,
  };
}

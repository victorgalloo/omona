import reglasJson from '../../data/cambio-direccion/reglas.json';
import muestraJson from '../../data/cambio-direccion/muestra.json';

/**
 * Producto p-012 · motor de la revisión «cambiar la dirección o el nombre de tu negocio en Google» (0 tokens, en el navegador).
 * Las reglas viven en data/cambio-direccion/reglas.json y las lee igual la entrega
 * (~/.hermes/omona/pmf/entrega/p-012/generar.py): este archivo solo las evalúa, con la misma semántica que su cumple().
 * Molde: lib/verificacionGoogle.ts (p-008).
 */

export type Lang = 'es' | 'en';
export type Opcion = [string, string, string];
export type Pregunta = { id: string; es: string; en: string; opciones: Opcion[] };
export type Riesgo = 'bajo' | 'medio' | 'alto';
type Condicion = Record<string, string[] | { ninguno: string[] }>;
export type Regla = {
  id: string;
  si?: Condicion[];
  riesgo?: Riesgo;
  fuente: string;
  seccion_es: string;
  seccion_en: string;
  causa_es: string;
  causa_en: string;
  regla_es: string;
  regla_en: string;
  corregir_es: string;
  corregir_en: string;
  pasos_es?: string[];
  pasos_en?: string[];
  /** true = lo reporta un dueño en el foro de Google, no es regla de Google. */
  opinion?: boolean;
  /** Hilo del foro de Google con un caso real (clave de fuentes). */
  foro?: string;
  foro_es?: string;
  foro_en?: string;
};
export type Aviso = { fuente: string; es: string; en: string };
export type Texto = { es: string; en: string };
export type Antes = { titulo: string; texto: string };
export type Muestra = {
  campos: Record<string, string>;
  caso: string;
  riesgo: Riesgo;
  otros: string[];
  situaciones: string[];
  causa_es: string;
  causa_en: string;
  pasos_es: string[];
  pasos_en: string[];
  antes_es: Antes[];
  antes_en: Antes[];
  formulario_es: string[];
  formulario_en: string[];
};

const R = reglasJson as unknown as {
  fuentes: Record<string, string>;
  preguntas: Pregunta[];
  reglas: Regla[];
  sin_regla: Regla;
  situaciones: Regla[];
  no_hacer: Aviso[];
  cuando: Pregunta;
  giros: Record<string, Texto>;
  donde_cambiar: Texto[];
  evidencia: Texto[];
};

export const FUENTES = R.fuentes;
export const PREGUNTAS = R.preguntas;
export const NO_HACER = R.no_hacer;
export const CUANDO = R.cuando;
export const GIROS = R.giros;
export const DONDE_CAMBIAR = R.donde_cambiar;
export const EVIDENCIA = R.evidencia;
export const MUESTRA = muestraJson as unknown as { taller: Muestra; salon: Muestra };

/** Riesgo en inglés, para «Risk: low|medium|high». */
export const RIESGO_EN: Record<Riesgo, string> = { bajo: 'low', medio: 'medium', alto: 'high' };

export type Respuestas = Record<string, string>;

function cumple(c: Condicion, r: Respuestas): boolean {
  return Object.entries(c).every(([campo, v]) => {
    const dado = (r[campo] || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (Array.isArray(v)) return dado.some((x) => v.includes(x));
    return !dado.some((x) => v.ninguno.includes(x));
  });
}

/** Reglas que pegan, en el orden de reglas.json (la primera es tu caso). Nunca vacío. */
export function diagnosticar(r: Respuestas): Regla[] {
  const hits = R.reglas.filter((g) => (g.si || []).some((c) => cumple(c, r)));
  return hits.length ? hits : [R.sin_regla];
}

/** Avisos del momento del caso (video para verificar, letrero pendiente, cambio ya hecho): van antes del caso. */
export function situaciones(r: Respuestas): Regla[] {
  return R.situaciones.filter((g) => (g.si || []).some((c) => cumple(c, r)));
}

export function textoOpcion(p: Pregunta, v: string, lang: Lang): string {
  const o = p.opciones.find((x) => x[0] === v);
  return o ? (lang === 'es' ? o[1] : o[2]) : v;
}

import reglasJson from '../../data/perfil-suspendido/reglas.json';

/**
 * Producto p-003 · motor del diagnóstico de Perfil de Google suspendido (0 tokens, corre en el navegador).
 * Las reglas viven en data/perfil-suspendido/reglas.json y las lee igual la entrega
 * (~/.hermes/omona/pmf/entrega/p-003/generar.py): este archivo solo las evalúa.
 */

export type Lang = 'es' | 'en';
export type Opcion = [string, string, string];
export type Pregunta = { id: string; es: string; en: string; opciones: Opcion[] };
type Condicion = Record<string, string[] | { ninguno: string[] }>;
export type Regla = {
  id: string;
  si?: Condicion[];
  fuente: string;
  seccion_es: string;
  seccion_en: string;
  causa_es: string;
  causa_en: string;
  regla_es: string;
  regla_en: string;
  corregir_es: string;
  corregir_en: string;
  evidencia: string[];
  /** true = sale del foro oficial de Google (Product Expert voluntario), no de una regla publicada. */
  opinion?: boolean;
  /** Hilo del foro de Google con un caso real (clave de fuentes). */
  foro?: string;
};
type Aviso = { fuente: string; es: string; en: string };

const R = reglasJson as unknown as {
  fuentes: Record<string, string>;
  preguntas: Pregunta[];
  documentos: Pregunta;
  reglas: Regla[];
  sin_regla: Regla;
  no_hacer: Aviso[];
  ya_rechazada: Aviso;
  situaciones: Regla[];
};

export const FUENTES = R.fuentes;
export const PREGUNTAS = R.preguntas;
export const DOCUMENTOS = R.documentos;
export const NO_HACER = R.no_hacer;
export const YA_RECHAZADA = R.ya_rechazada;
export const SITUACIONES = R.situaciones;

export type Respuestas = Record<string, string>;

function cumple(c: Condicion, r: Respuestas): boolean {
  return Object.entries(c).every(([campo, v]) => {
    const dado = (r[campo] || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (Array.isArray(v)) return dado.some((x) => v.includes(x));
    return !dado.some((x) => v.ninguno.includes(x));
  });
}

/** Reglas que pegan, en el orden de reglas.json (la primera es la causa probable). Nunca vacío. */
export function diagnosticar(r: Respuestas): Regla[] {
  const hits = R.reglas.filter((g) => (g.si || []).some((c) => cumple(c, r)));
  return hits.length ? hits : [R.sin_regla];
}

/** Avisos sobre el momento del caso (apelación gastada, mudanza, casa sin recibos): van antes de la causa probable. */
export function situaciones(r: Respuestas): Regla[] {
  return R.situaciones.filter((g) => (g.si || []).some((c) => cumple(c, r)));
}

export function textoOpcion(p: Pregunta, v: string, lang: Lang): string {
  const o = p.opciones.find((x) => x[0] === v);
  return o ? (lang === 'es' ? o[1] : o[2]) : v;
}

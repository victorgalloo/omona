import reglasJson from '../../data/verificacion-google/reglas.json';
import muestraJson from '../../data/verificacion-google/muestra.json';
import suspendidoJson from '../../data/perfil-suspendido/reglas.json';

/**
 * Producto p-008 · motor del diagnóstico de verificación por video del Perfil de Negocio de Google (0 tokens, en el navegador).
 * Las reglas viven en data/verificacion-google/reglas.json y las lee igual la entrega
 * (~/.hermes/omona/pmf/entrega/p-008/generar.py): este archivo solo las evalúa, con la misma semántica que su cumple().
 * Los requisitos del video salen de data/perfil-suspendido/reglas.json → video (p-003), para no escribirlos dos veces.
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
  /** true = sale del foro oficial de Google (Product Expert voluntario), no de una regla publicada. */
  opinion?: boolean;
  /** Hilo del foro de Google con un caso real (clave de fuentes). */
  foro?: string;
};
export type Aviso = { fuente: string; es: string; en: string };
export type Oficio = { es: string; en: string };
export type FilaGuion = { t: string; que: string; como: string };

const R = reglasJson as unknown as {
  fuentes: Record<string, string>;
  preguntas: Pregunta[];
  documentos: Pregunta;
  reglas: Regla[];
  sin_regla: Regla;
  situaciones: Regla[];
  no_hacer: Aviso[];
  oficios: Record<string, Oficio>;
  lista_camara: { es: string; en: string }[];
};

const V = (suspendidoJson as unknown as { video: { requisitos_es: string[]; requisitos_en: string[] } }).video;

export const FUENTES = R.fuentes;
export const PREGUNTAS = R.preguntas;
export const DOCUMENTOS = R.documentos;
export const NO_HACER = R.no_hacer;
export const OFICIOS = R.oficios;
export const LISTA_CAMARA = R.lista_camara;
export const REQUISITOS = { es: V.requisitos_es, en: V.requisitos_en };
export const MUESTRA = muestraJson as unknown as {
  caso: Record<string, string>;
  rechazos_texto: { es: string; en: string };
  causa: string;
  situaciones: string[];
  guion_es: FilaGuion[];
  guion_en: FilaGuion[];
  lista_es: string[];
  lista_en: string[];
};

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

/** Avisos sobre el momento del caso (varios rechazos, carta del EIN, aviso sin motivo): van antes de la causa probable. */
export function situaciones(r: Respuestas): Regla[] {
  return R.situaciones.filter((g) => (g.si || []).some((c) => cumple(c, r)));
}

export function textoOpcion(p: Pregunta, v: string, lang: Lang): string {
  const o = p.opciones.find((x) => x[0] === v);
  return o ? (lang === 'es' ? o[1] : o[2]) : v;
}

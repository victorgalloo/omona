import reglasJson from '../../data/agente-ficha/reglas.json';
import muestraJson from '../../data/agente-ficha/muestra.json';

/**
 * Producto p-006 · motor del diagnóstico de la ficha de Google (0 tokens, corre en el navegador).
 * Las reglas viven en data/agente-ficha/reglas.json y las lee igual la entrega
 * (~/.hermes/omona/pmf/entrega/p-006/agente.py, `alta`): este archivo solo las evalúa, con el mismo cálculo.
 * data/agente-ficha/muestra.json es salida real de agente.py (negocio ficticio); no se edita a mano.
 */

export type Lang = 'es' | 'en';
export type Opcion = [string, string, string, number];
export type Pregunta = {
  id: string;
  es: string;
  en: string;
  opciones: Opcion[];
  fuente: string;
  seccion_es: string;
  seccion_en: string;
  accion_es: string;
  accion_en: string;
  accion_sin_es?: string;
  accion_sin_en?: string;
  fuente_sin?: string;
};
export type Banda = { min: number; id: string; es: string; en: string; lectura_es: string; lectura_en: string };
export type Accion = { id: string; pierde: number; fuente: string; seccion: string; texto: string };
export type Respuestas = Record<string, string>;

const R = reglasJson as unknown as { fuentes: Record<string, string>; preguntas: Pregunta[]; bandas: Banda[] };

export const FUENTES_FICHA = R.fuentes;
export const PREGUNTAS_FICHA = R.preguntas;

export function diagnosticarFicha(resp: Respuestas, lang: Lang): { total: number; banda: Banda; acciones: Accion[] } {
  let total = 0;
  const acciones: Accion[] = [];
  for (const p of R.preguntas) {
    const v = resp[p.id] || p.opciones[p.opciones.length - 1][0];
    const o = p.opciones.find((x) => x[0] === v) || p.opciones[p.opciones.length - 1];
    total += o[3];
    if (o[3] < 10) {
      const sin = v === 'sin_resenas' && !!p.accion_sin_es;
      acciones.push({
        id: p.id,
        pierde: 10 - o[3],
        fuente: R.fuentes[sin && p.fuente_sin ? p.fuente_sin : p.fuente],
        seccion: lang === 'es' ? p.seccion_es : p.seccion_en,
        texto: (sin ? (lang === 'es' ? p.accion_sin_es : p.accion_sin_en) : lang === 'es' ? p.accion_es : p.accion_en) || '',
      });
    }
  }
  acciones.sort((a, b) => b.pierde - a.pierde);
  const banda = R.bandas.find((b) => total >= b.min) || R.bandas[R.bandas.length - 1];
  return { total, banda, acciones };
}

export type Pieza = {
  id: string;
  tipo: 'publicacion' | 'resena';
  estado: string;
  es?: string;
  en?: string;
  estrellas?: number;
  idioma?: Lang;
  resena?: string;
  respuesta?: string;
  whatsapp_dueno?: string;
};
export const MUESTRA = muestraJson as unknown as Pieza[];

import { PLANES } from '@/lib/portada';

/**
 * Los tres planes de empleados digitales en inglés, para /llms.txt y /llms-full.txt. Sale de `PLANES` (portada.ts):
 * si cambia un precio, una cifra o el número de empleados allá (el «7» es `TRAMOS.length`), cambia aquí solo.
 * Traduce cambiando las palabras, no los números.
 */
/** `PLANES_TITULAR` / `PLANES_INCLUYE` / `PLANES_INTRO` en inglés. */
export const PLANES_EN_TITULO = 'Digital employee plans (turnkey)';
export const PLANES_EN_INTRO =
  'Implementation and monthly GroqCloud usage included. We install them, connect them to the business and leave them working; the owner configures nothing.';

export const PLANES_EN = PLANES.map((p) => ({
  nombre: p.nombre,
  precio: p.precio.replace(' al mes', ' a month'),
  empleados: p.empleados
    .replace(/^(\d+) empleados? digital(?:es)?/, (_, n: string) => `${n} digital employee${n === '1' ? '' : 's'}`)
    .replace(': tu venta de principio a fin', ': the whole sale, start to finish'),
  uso: p.uso
    .replace(/^Unas /, 'About ')
    .replace(' conversaciones al mes', ' conversations a month')
    .replace(' millones de tokens', ' million tokens'),
}));

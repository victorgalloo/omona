import { IMPLEMENTAR, PLANES } from '@/lib/portada';
import { whatsappHref } from '@/lib/whatsapp';

/**
 * Los tres planes de empleados digitales en inglés, para /llms.txt, /llms-full.txt y /en/ai-implementation-services.
 * Sale de `PLANES` (portada.ts): si cambia un precio, una cifra o el número de empleados allá (el «7» es
 * `TRAMOS.length`), cambia aquí solo. Traduce cambiando las palabras, no los números.
 */
/** `PLANES_TITULAR` / `PLANES_INCLUYE` / `PLANES_INTRO` en inglés. */
export const PLANES_EN_TITULO = 'Digital employee plans (turnkey)';
export const PLANES_EN_INTRO =
  'Implementation and monthly GroqCloud usage included. We install them, connect them to the business and leave them working; the owner configures nothing.';

/** Lo mismo que `PLANES_INTRO` / `PLANES_INCLUYE` / `PLANES_LLAMADO`, en la voz de la página (le habla al dueño). */
export const PLANES_EN_INTRO_PAGINA =
  'We install them and connect them. You don’t set up a thing. After that, we check on them every day and work to make sure they get results.';
export const PLANES_EN_INCLUYE =
  'Every plan includes setup and the AI they use each month, from GroqCloud. We know sales, so we set them up around the way your business sells.';
export const PLANES_EN_LLAMADO = { label: 'Ask for yours on WhatsApp', href: whatsappHref(`${IMPLEMENTAR.en.href}#planes`) };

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

/**
 * Producto p-017 · candado de un solo «uso» por carga de página para la revisión de una reseña de Google
 * (DiagnosticoResenaGoogle): el primer resultado lo manda, una sola vez. Nunca con ?prueba=1 en la URL.
 * Sin datos personales. Molde: lib/usoYelp.ts (p-014).
 */

let enviado = false;

export function contarUso(ruta: string): void {
  if (enviado || typeof window === 'undefined') return;
  enviado = true;
  if (new URLSearchParams(window.location.search).has('prueba')) return;
  fetch('/api/interes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tipo: 'uso', producto: 'p-017', ruta }),
  }).catch(() => {});
}

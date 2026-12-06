/**
 * Producto p-014 · candado de un solo «uso» por carga de página, compartido entre la revisión de la reseña
 * (DiagnosticoResenaYelp) y la calculadora de Yelp Ads (CalculadoraYelpAds): lo que dé resultado primero lo manda,
 * una sola vez. Nunca con ?prueba=1 en la URL. Sin datos personales.
 */

let enviado = false;

export function contarUso(ruta: string): void {
  if (enviado || typeof window === 'undefined') return;
  enviado = true;
  if (new URLSearchParams(window.location.search).has('prueba')) return;
  fetch('/api/interes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tipo: 'uso', producto: 'p-014', ruta }),
  }).catch(() => {});
}

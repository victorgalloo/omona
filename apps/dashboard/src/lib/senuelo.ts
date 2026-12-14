import { espera } from './miel';

// Una muestra por minuto y por instancia caliente, sin identificar visitantes.
let siguiente = 0;

export async function senuelo(req: Request): Promise<Response> {
  const segundos = await espera(req);
  const ahora = Date.now();
  if (ahora >= siguiente) {
    siguiente = ahora + 60_000;
    console.info(JSON.stringify({ categoria: 'sondeo_cms', hora: new Date(ahora).toISOString() }));
  }
  return new Response(null, {
    status: segundos ? 429 : 404,
    headers: {
      ...(segundos ? { 'Retry-After': String(segundos) } : {}),
      'Cache-Control': 'private, no-store, max-age=0',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
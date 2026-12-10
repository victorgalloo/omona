/**
 * Respuesta Markdown para agentes (10-dic-2026). La usan las rutas de `app/md/`, a las que
 * `next.config.js` reescribe las páginas cuando la petición trae `Accept: text/markdown`
 * (sin eso, la misma URL sigue dando HTML).
 */
export function respuestaMd(md: string, canonical: string | null, status = 200): Response {
  const h = new Headers({
    'Content-Type': 'text/markdown; charset=utf-8',
    Vary: 'Accept',
    // La versión Markdown no es una página aparte: que los buscadores indexen solo el HTML.
    'X-Robots-Tag': 'noindex',
    'Cache-Control': status === 200 ? 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' : 'no-store',
  });
  if (canonical) h.set('Link', `<${canonical}>; rel="canonical"`);
  return new Response(md.endsWith('\n') ? md : `${md}\n`, { status, headers: h });
}

export function noEncontradaMd(ruta: string): Response {
  return respuestaMd(`# Not found\n\nNo page at ${ruta}. Index of the site: https://omona.tech/llms.txt\n`, null, 404);
}

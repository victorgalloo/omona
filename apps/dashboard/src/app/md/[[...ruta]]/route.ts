import { BASE } from '@/lib/entidad';
import { cabezaHtml, htmlAMarkdown } from '@/lib/htmlAMarkdown';
import { noEncontradaMd, respuestaMd } from '@/lib/respuestaMd';

/**
 * Versión Markdown de cualquier página pública (10-dic-2026). `next.config.js` reescribe aquí
 * las páginas pedidas con `Accept: text/markdown`; sin esa cabecera siguen dando HTML.
 *
 * El Markdown sale de la MISMA página: se pide su HTML (con `Accept: text/html`, así no
 * vuelve a caer aquí) y se convierte el contenido de <main>. Las páginas siguen siendo
 * estáticas; solo esta ruta corre al pedirla, y el CDN la guarda una hora.
 * Las notas del blog tienen ruta propia (`md/blog/[slug]`), que lee `data/notas`.
 */
export const dynamic = 'force-dynamic';

// Las mismas rutas privadas que robots.txt, más la presentación sin enlazar.
const PRIVADAS = /^\/(inbox|leads|handoff|analytics|calendar|broadcast|settings|test|tasks|admin|onboarding|login|signup|forgot-password|auth|deck|md|api)(\/|$)/;

export async function GET(req: Request, { params }: { params: { ruta?: string[] } }) {
  const ruta = `/${(params.ruta ?? []).map(encodeURIComponent).join('/')}`;
  if (PRIVADAS.test(ruta) || ruta.includes('.')) return noEncontradaMd(ruta);
  const origen = process.env.VERCEL_ENV === 'production' ? BASE : new URL(req.url).origin;
  let r: Response;
  try {
    r = await fetch(`${origen}${ruta}`, {
      headers: { accept: 'text/html', 'user-agent': 'Omona-Markdown/1.0 (+https://omona.tech/llms.txt)' },
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return respuestaMd(`# Unavailable\n\nCould not read ${BASE}${ruta}. Try again later.\n`, null, 503);
  }
  if (r.status >= 300 && r.status < 400) {
    const destino = r.headers.get('location');
    return new Response(null, { status: r.status, headers: { Location: destino ?? '/', Vary: 'Accept' } });
  }
  const tipo = r.headers.get('content-type') || '';
  if (r.status !== 200 || !tipo.includes('text/html')) return noEncontradaMd(ruta);
  const html = await r.text();
  const url = `${BASE}${ruta === '/' ? '' : ruta}`;
  const { titulo, descripcion, canonical } = cabezaHtml(html);
  const cuerpo = htmlAMarkdown(html, `${BASE}${ruta}`);
  const md = [
    '---',
    `title: ${JSON.stringify(titulo)}`,
    ...(descripcion ? [`description: ${JSON.stringify(descripcion)}`] : []),
    `url: ${canonical || url}`,
    '---',
    '',
    cuerpo,
  ].join('\n');
  return respuestaMd(md, canonical || url);
}

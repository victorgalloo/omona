import { BASE } from '@/lib/entidad';
import { getNota, getNotas } from '@/lib/notas';
import { noEncontradaMd, respuestaMd } from '@/lib/respuestaMd';

/**
 * Versión Markdown de una nota del blog (`/blog/<slug>` con `Accept: text/markdown`).
 * Sale de la misma fuente que la página: `data/notas/<slug>.md`.
 */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getNotas().map((n) => ({ slug: n.slug }));
}

export function GET(_req: Request, { params }: { params: { slug: string } }) {
  const n = getNota(params.slug);
  if (!n) return noEncontradaMd(`/blog/${params.slug}`);
  const url = `${BASE}/blog/${n.slug}`;
  const cuerpo = n.body.replace(/\]\(\//g, `](${BASE}/`).replace(/(src|href)="\//g, `$1="${BASE}/`);
  const md = [
    '---',
    `title: ${JSON.stringify(n.title)}`,
    `description: ${JSON.stringify(n.description)}`,
    `url: ${url}`,
    `lang: ${n.lang}`,
    `date: ${n.date}`,
    ...(n.updated && n.updated !== n.date ? [`updated: ${n.updated}`] : []),
    'author: Victor Gallo',
    '---',
    '',
    `# ${n.h1}`,
    '',
    cuerpo,
  ].join('\n');
  return respuestaMd(md, url);
}

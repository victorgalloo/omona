import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from '@/components/site/Home';
import { AuthorBox } from '@/components/site/Blog';
import { BASE, ORG_ID, PERSON } from '@/lib/entidad';
import { fechaCorta } from '@/lib/notas';
import { OG_SIZE } from '@/lib/og';
import { notasDe, rutaPagina, totalPaginas } from '@/lib/paginas';
import { ALT_IMAGEN, versionImagen } from '@/lib/portada';
import { Paginador } from './Paginador';
import { VolverArriba } from './VolverArriba';
import s from './Lista.module.css';

const TITLE = 'Notas: Ciberseguridad e IA en EE. UU.';
const DESC =
  'Guías de ciberseguridad para negocios latinos en EE. UU., prevención de fraude ACH/BEC, regla FTC, procesos comerciales e IA en AWS Bedrock.';

/** El blog va en blanco y el negro queda para el pie (Victor, 28-dic-2026). */
export const BLANCO: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

export function metadatosLista(pagina: number): Metadata {
  const url = BASE + rutaPagina(pagina);
  const title = pagina === 1 ? TITLE : `${TITLE} · Página ${pagina}`;
  const description = pagina === 1 ? DESC : `Página ${pagina} de ${totalPaginas()}. ${DESC}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { 'es-US': url, 'es-MX': url, 'x-default': url },
      types: { 'application/rss+xml': `${BASE}/blog/rss.xml` },
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: 'Omona',
      locale: 'es_US',
      alternateLocale: ['es_MX'],
      // `/blog` trae la suya de `opengraph-image.tsx`; las demás páginas usan esa misma.
      ...(pagina > 1 && { images: [{ url: `${BASE}/blog/opengraph-image/${versionImagen()}`, alt: ALT_IMAGEN, type: 'image/png', ...OG_SIZE }] }),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/**
 * La lista del blog, de cinco en cinco (Fer, 28-dic-2026): `/blog` y `/blog/pagina/N`.
 *
 * 22-nov-2026: el blog son solo las notas de ingeniería (data/notas). Las guías GEO de ventas por WhatsApp se retiraron con el producto:
 * sus URLs responden 301 a /blog (next.config.js).
 */
export function ListaBlog({ pagina }: { pagina: number }) {
  const [notas, total] = [notasDe(pagina), totalPaginas()];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${BASE}/blog#blog`,
    name: 'Notas de ingeniería · Omona',
    url: `${BASE}/blog`,
    inLanguage: 'es-MX',
    author: { '@id': PERSON['@id'] },
    publisher: { '@id': ORG_ID },
    blogPost: notas.map((n) => ({
      '@type': 'BlogPosting',
      '@id': `${BASE}/blog/${n.slug}#post`,
      headline: n.title,
      url: `${BASE}/blog/${n.slug}`,
      datePublished: n.date,
    })),
  };
  return (
    <div data-tema="blanco" className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <LandingNav hasta="lema" claro />
      <main>
        <header className="pb-10 pt-16 sm:pt-24">
          <Wrap>
            <Eyebrow>Blog · notas de ingeniería{pagina > 1 && ` · página ${pagina}`}</Eyebrow>
            <h1 className="text-heading-lg max-w-[22ch] text-balance text-obsidian">Lo que aprendí arreglando agentes en producción.</h1>
            <p className="mt-6 max-w-[60ch] text-sub leading-[1.38] text-charcoal">
              Cada nota sale de un PR o un reporte real: qué falló, cómo se midió y qué se mandó upstream.
            </p>
            <p className="mono-label mt-5 flex flex-wrap gap-x-4 text-stone">
              <a href="/blog/rss.xml" className="liga">RSS</a>
              <Link href="/open-source" className="liga">Open source →</Link>
            </p>
          </Wrap>
        </header>
        <section id="ingenieria" className="pt-6 sm:pt-10">
          <Wrap>
            <div className={s.columna}>
              <ol className={s.notas}>
                {notas.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/blog/${n.slug}`} data-placa="" className={s.placa}>
                      <canvas aria-hidden="true" className={s.copia} />
                      <p className={s.fecha}>{fechaCorta(n.date)}</p>
                      <h2 className={s.titulo}>{n.title}</h2>
                      <div className={s.abajo}>
                        <p>{n.description}</p>
                        <p className={s.corto}>{n.prs.length ? n.prs.map((p) => `#${p.number}`).join('\u00a0· ') : n.tags.slice(0, 2).join('\u00a0· ')}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
              <Paginador actual={pagina} total={total} />
              <AuthorBox className={`${s.placa} ${s.autor}`} placa />
            </div>
          </Wrap>
        </section>
      </main>
      <HomeFooter luz />
      <VolverArriba tras="#ingenieria li:nth-child(3) > [data-placa]" />
    </div>
  );
}

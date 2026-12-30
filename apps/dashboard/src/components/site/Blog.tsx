/**
 * Notas de ingeniería: vista de artículo, recuadro de autor e índice.
 * Componentes de servidor (DESIGN_SYSTEM.md). El cuerpo sale de data/notas.
 */
import Link from 'next/link';
import { markdownToHtml } from '@/lib/geo/markdown';
import { fechaCorta, getNotas, type Nota } from '@/lib/notas';
import { AUTOR, BASE, ORG, ORG_ID, PERSON } from '@/lib/entidad';
import { getVideo } from '@/lib/videos';
import { VideoNota } from '@/components/site/VideoNota';
import ossData from '../../../data/oss/oss.json';
import { Logo } from '@/components/shared/Logo';
import s from './Lista.module.css';

type OssPr = { key: string; state: string; url: string; title: string };
const prsOss = (ossData as { prs: OssPr[] }).prs;
const ESTADO: Record<string, string> = { merged: 'merged', open: 'abierto', draft: 'borrador', closed: 'cerrado' };

/** Estado vivo de un PR según data/oss/oss.json (lo refresca scripts/oss-refresh.mjs). */
export function estadoPr(key: string): string | null {
  const p = prsOss.find((x) => x.key === key);
  return p ? p.state : null;
}

export function StateBadge({ state }: { state: string }) {
  const merged = state === 'merged';
  return (
    <span className={`pildora ${merged ? 'pildora-verde font-semibold' : ''}`}>
      {merged ? '✓ ' : ''}
      {ESTADO[state] ?? state}
    </span>
  );
}

export function AuthorBox({ lang = 'es', className = 'ring-card mt-16 flex gap-4 p-5', placa, guias }: { lang?: 'es' | 'en'; className?: string; placa?: boolean; guias?: boolean }) {
  return (
    <aside data-placa={placa ? '' : undefined} className={className} aria-label={lang === 'es' ? 'Autor' : 'Author'}>
      {placa && <canvas aria-hidden="true" className={s.copia} />}
      <span aria-hidden className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linea">
        <Logo size={18} className="text-white" />
      </span>
      <div>
        <p className="mono-label text-graphite">{lang === 'es' ? 'Escrito por' : 'Written by'}</p>
        <p className="mt-1 text-body font-semibold text-obsidian">
          <a href={AUTOR.url} rel="author" className="liga">
            {AUTOR.nombre}
          </a>
        </p>
        <p className="mt-1 max-w-[60ch] text-base text-stone">{lang === 'es' ? (guias ? AUTOR.bioGuias : AUTOR.bio) : guias ? AUTOR.bioGuiasEn : AUTOR.bioEn}</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-base">
          <a href={AUTOR.github} className="liga">GitHub</a>
          <a href={AUTOR.linkedin} className="liga">LinkedIn</a>
          <Link href={lang === 'es' ? '/open-source' : '/en/open-source'} className="liga">{!guias ? 'Open source' : lang === 'es' ? 'Código gratis para programadores' : 'Free code for developers'}</Link>
        </p>
      </div>
    </aside>
  );
}

export function notaJsonLd(n: Nota): string {
  const url = `${BASE}/blog/${n.slug}`;
  const video = getVideo(n.slug);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#post`,
        headline: n.title,
        description: n.description,
        url,
        mainEntityOfPage: url,
        inLanguage: n.lang === 'en' ? 'en-US' : 'es-MX',
        datePublished: n.date,
        dateModified: n.updated,
        wordCount: n.palabras,
        keywords: n.tags.join(', '),
        image: `${url}/opengraph-image`,
        author: { '@id': PERSON['@id'] },
        publisher: { '@id': ORG_ID },
        isPartOf: { '@type': 'Blog', '@id': `${BASE}/blog#blog`, name: 'Guías de Omona', url: `${BASE}/blog` },
        citation: n.prs.map((p) => p.url),
        ...(video ? { video: { '@id': `${url}#video` } } : {}),
      },
      ...(video
        ? [
            {
              '@type': 'VideoObject',
              '@id': `${url}#video`,
              name: video.title,
              description: n.description,
              thumbnailUrl: `${BASE}/blog/${n.slug}/video.jpg`,
              uploadDate: video.uploadDate,
              duration: `PT${video.seconds}S`,
              embedUrl: `https://www.youtube.com/embed/${video.youtube}`,
              url: `https://www.youtube.com/watch?v=${video.youtube}`,
              inLanguage: n.lang === 'en' ? 'en-US' : 'es-US',
              transcript: video.transcript,
              publisher: { '@id': ORG_ID },
              isPartOf: { '@id': `${url}#post` },
            },
          ]
        : []),
      ...(n.dataset
        ? [
            {
              '@type': 'Dataset',
              '@id': `${url}#dataset`,
              name: n.h1,
              description: n.description,
              url,
              inLanguage: n.lang === 'en' ? 'en-US' : 'es-US',
              keywords: n.tags,
              creator: { '@id': ORG_ID },
              publisher: { '@id': ORG_ID },
              datePublished: n.date,
              dateModified: n.updated,
              isAccessibleForFree: true,
              ...(n.cobertura ? { spatialCoverage: { '@type': 'Place', name: n.cobertura } } : {}),
              temporalCoverage: n.date.slice(0, 7),
              distribution: [
                {
                  '@type': 'DataDownload',
                  encodingFormat: 'text/csv',
                  contentUrl: `${BASE}${n.dataset}`,
                },
              ],
              subjectOf: { '@id': `${url}#post` },
            },
          ]
        : []),
      ...(n.faq.length >= 2
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              inLanguage: n.lang === 'en' ? 'en-US' : 'es-MX',
              isPartOf: { '@id': `${url}#post` },
              mainEntity: n.faq.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
      PERSON,
      ORG,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: n.lang === 'en' ? 'Home' : 'Inicio', item: BASE },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
          { '@type': 'ListItem', position: 3, name: n.title, item: url },
        ],
      },
    ],
  });
}

export function NotaView({ n }: { n: Nota }) {
  const html = markdownToHtml(n.body).replace(/<img src="([^"]+)"[^>]*>/g, (img, src) =>
    n.imageMovil && src === n.image ? `<picture><source media="(max-width: 640px)" srcset="${n.imageMovil}" />${img}</picture>` : img,
  );
  const min = Math.max(1, Math.round(n.palabras / 200));
  const en = n.lang === 'en';
  const video = getVideo(n.slug);
  return (
    <article className="mx-auto w-full max-w-[1280px] px-6 pb-8 pt-12 lg:px-12">
      <nav aria-label={en ? 'Breadcrumb' : 'Ruta'} className="mb-10 text-base text-stone">
        <a href="/" className="hover:text-azul">{en ? 'Home' : 'Inicio'}</a>
        <span aria-hidden className="mx-2 text-grafito">/</span>
        <Link href="/blog" className="hover:text-azul">Blog</Link>
        <span aria-hidden className="mx-2 text-grafito">/</span>
        <Link href="/blog#ingenieria" className="hover:text-azul">{en ? 'Notes' : 'Notas'}</Link>
        {n.alternate && (
          <>
            <span aria-hidden className="mx-2 text-grafito">·</span>
            <Link href={`/blog/${n.alternate}`} hrefLang={en ? 'es-US' : 'en-US'} className="liga">
              {en ? 'Leer en español →' : 'Read in English →'}
            </Link>
          </>
        )}
      </nav>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <p className="eyebrow eyebrow-muted mb-3">{en ? `Note · ${n.date}` : `Nota · ${fechaCorta(n.date)}`}</p>
          <h1 className="max-w-[24ch] text-heading-lg text-obsidian">{n.h1}</h1>
          <p className="mt-6 text-base text-stone">
            {AUTOR.nombre} · {min} min · {n.tags.slice(0, 3).join(' · ')}
          </p>
          {video && (
            <VideoNota
              youtube={video.youtube}
              title={video.title}
              seconds={video.seconds}
              poster={`/blog/${n.slug}/video.jpg`}
              transcript={video.transcript}
              en={en}
            />
          )}
          <div className="geo-prose nota-prose mt-10" dangerouslySetInnerHTML={{ __html: html }} />
          <AuthorBox lang={n.lang} guias />
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-3">
            {n.prs.length > 0 && (
              <div>
                <p className="titulo-seccion !text-body">{en ? 'GitHub references' : 'Referencias en GitHub'}</p>
                <ul className="divide-y divide-hair">
                  {n.prs.map((p) => {
                    const st = estadoPr(p.key);
                    return (
                      <li key={p.key} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                        <a href={p.url} className="liga break-all text-base">
                          {p.repo.split('/')[1]}#{p.number}
                        </a>
                        {st && <StateBadge state={st} />}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <div className="border-t border-hair pt-3">
              <p className="mono-label text-graphite">RSS</p>
              <a href="/blog/rss.xml" className="liga mt-1 block truncate text-base">omona.tech/blog/rss.xml</a>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

export function NotasIndex() {
  const notas = getNotas();
  if (!notas.length) return null;
  return (
    <section id="ingenieria" className="mb-20">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow eyebrow-muted mb-3">Notas de ingeniería</p>
          <h2 className="text-heading text-obsidian">Lo que aprendí arreglando agentes en producción</h2>
        </div>
        <Link href="/open-source" className="liga hidden shrink-0 text-base sm:block">
          Open source →
        </Link>
      </div>
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {notas.map((n) => (
          <Link key={n.slug} href={`/blog/${n.slug}`} className="ring-card group flex flex-col p-5">
            <p className="mono-label text-graphite">{fechaCorta(n.date)}</p>
            <h3 className="mt-4 text-sub font-semibold text-obsidian group-hover:text-azul">{n.title}</h3>
            <p className="mt-3 line-clamp-3 text-base text-charcoal">{n.description}</p>
            <p className="mt-auto pt-6 text-base text-stone">
              {n.prs.length ? n.prs.map((p) => `#${p.number}`).join(' · ') : n.tags.slice(0, 2).join(' · ')}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

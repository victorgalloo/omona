import type { Metadata } from 'next';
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
 * 22-nov-2026: el blog son solo las notas de data/notas (desde el 30-dic-2026 la entrada las presenta como guías para dueños: 50 de 59 lo son). Las guías GEO de ventas por WhatsApp se retiraron con el producto:
 * sus URLs responden 301 a /blog (next.config.js).
 */
export function ListaBlog({ pagina }: { pagina: number }) {
  const [notas, total] = [notasDe(pagina), totalPaginas()];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${BASE}/blog#blog`,
    name: 'Guías de Omona',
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
    <div className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <LandingNav hasta="lema" />
      <main>
        <header className="pb-10 pt-16 sm:pt-24">
          <Wrap>
            <Eyebrow>Blog · guías de Omona{pagina > 1 && ` · página ${pagina}`}</Eyebrow>
            <h1 className="text-heading-lg max-w-[22ch] text-balance text-obsidian">Aprende a cuidar tu negocio y a salir en Google.</h1>
            <p className="mt-6 max-w-[60ch] text-sub leading-[1.38] text-charcoal">
              Guías para dueños de negocio en México y Estados Unidos. Empieza por la que te sirva hoy:{' '}
              <Link href="/blog/whatsapp-bloqueado-por-spam" className="liga">qué hacer si te bloquean WhatsApp</Link>,{' '}
              <Link href="/blog/como-responder-resenas-de-google" className="liga">cómo contestar reseñas de Google</Link>,{' '}
              <Link href="/blog/recordatorio-de-pago-mensajes-de-cobranza" className="liga">cómo recordar un pago</Link> o{' '}
              <Link href="/blog/facturas-falsas-como-saber-si-una-es-falsa" className="liga">cómo reconocer una factura falsa</Link>. Leerlas es
              gratis y no dejas correo. Unas pocas son para programadores; si te toca una, pasa a la siguiente.
            </p>
            <p className="mt-4 max-w-[60ch] text-sub leading-[1.38] text-charcoal">
              Omona también intenta entrar a tu página o a tu app, con tu permiso, y te dice cómo cerrar lo que encuentre.{' '}
              <Link href="/pentesting" className="liga">Así es el simulacro de hackeo</Link>.
            </p>
            <p className="mono-label mt-5 flex flex-wrap gap-x-4 text-stone">
              <span>Para programadores:</span>
              <Link href="/open-source" className="liga">código gratis →</Link>
              <a href="/blog/rss.xml" className="liga">RSS</a>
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
              <AuthorBox className={`${s.placa} ${s.autor}`} placa guias />
            </div>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
      <VolverArriba tras="#ingenieria li:nth-child(3) > [data-placa]" />
    </div>
  );
}

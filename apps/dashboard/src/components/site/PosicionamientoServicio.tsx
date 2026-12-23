import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { DiagnosticoVisibilidad } from '@/components/site/DiagnosticoVisibilidad';
import { Wrap } from '@/components/site/Home';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { EN_PATH, ES_PATH, SERVICIO_POS_ID, T, catalogo, type Lang } from '@/components/site/posicionamientoTextos';

/**
 * Página de servicio del carril «Posicionamiento en Google e IA» (encargo del vigía, 10-dic-2026):
 * /posicionamiento-en-ia ↔ /en/ai-seo-agency, con hreflang recíproco. Molde: ImplementarIA.tsx. Textos y catálogo en
 * `posicionamientoTextos.ts` (nombre, promesa y precio leídos de cada producto). Estática: 0 llamadas a modelos al
 * servirla; el verificador corre solo si el visitante lo usa. Sistema «Contraste»: blanco, tinta, líneas de 1 px.
 */

const h2Cls = 'max-w-[24em] text-balance text-titular text-obsidian';
const respuestaCls = 'mt-4 max-w-[44em] text-pretty text-[18px] font-normal leading-[1.5] text-obsidian sm:text-[20px]';
const seccionCls = 'pb-[var(--section-gap)]';

export function posicionamientoMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: {
      canonical: url,
      languages: {
        'es-US': `${BASE}${ES_PATH}`,
        'es-MX': `${BASE}${ES_PATH}`,
        'en-US': `${BASE}${EN_PATH}`,
        en: `${BASE}${EN_PATH}`,
        'x-default': `${BASE}${ES_PATH}`,
      },
    },
    openGraph: {
      title: t.title,
      description: t.desc,
      url,
      type: 'website',
      siteName: 'Omona',
      locale: lang === 'es' ? 'es_MX' : 'en_US',
      alternateLocale: lang === 'es' ? ['es_US', 'en_US'] : ['es_MX', 'es_US'],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

/** El servicio en JSON-LD: un solo `@id` para las dos páginas; el catálogo sale de `catalogo()` (las constantes). */
function servicioPos(lang: Lang) {
  const grupos = catalogo(lang);
  return {
    '@type': 'Service',
    '@id': SERVICIO_POS_ID,
    name: 'Posicionamiento en IA y Google',
    alternateName: 'AI SEO and GEO for Hispanic-owned businesses',
    serviceType: lang === 'en' ? 'AI SEO (generative engine optimization)' : 'Posicionamiento en IA (GEO) y en Google (SEO)',
    description: T[lang].precio,
    url: `${BASE}${T[lang].path}`,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'Country', name: 'Mexico', identifier: 'MX' },
      { '@type': 'Country', name: 'United States', identifier: 'US' },
    ],
    availableLanguage: ['es', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: T[lang].precioH,
      itemListElement: grupos.map((g) => ({
        '@type': 'OfferCatalog',
        name: g.titulo,
        itemListElement: g.piezas.map((p) => ({
          '@type': 'Offer',
          name: p.nombre,
          description: p.promesa,
          url: `${BASE}${p.href}`,
          priceCurrency: 'USD',
          ...(p.mensual
            ? { priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: p.monto, priceCurrency: 'USD', unitText: 'MONTH' } }
            : { price: p.monto }),
        })),
      })),
    },
  };
}

export function PosicionamientoPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLanguage = en ? 'en-US' : 'es-MX';
  const grupos = catalogo(lang);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
      PERSON,
      servicioPos(lang),
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        description: t.desc,
        inLanguage,
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        about: { '@id': SERVICIO_POS_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-respuesta]'] },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.inicio, item: BASE },
          { '@type': 'ListItem', position: 2, name: t.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage,
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <div lang={inLanguage} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main className="[--section-gap:72px] lg:[--section-gap:112px]">
        {/* Orden del pitch: h1 (la búsqueda, como problema) → tensión → UNA cifra con muestra y fecha → por qué ahora →
            el verificador, antes de cualquier precio. */}
        <header className="pb-[var(--section-gap)] pt-12 sm:pt-20">
          <Wrap>
            <p className="mono-label text-obsidian">{t.eyebrow}</p>
            <h1 className="mt-4 max-w-[22ch] text-balance text-heading-lg text-obsidian">{t.h1}</h1>
            <p className="mt-5 max-w-[46em] text-pretty text-sub font-medium text-obsidian">{t.tension}</p>
            <p className="mt-6 max-w-[46em] border-l border-obsidian pl-4 text-pretty text-body text-obsidian">
              <span className="font-semibold">{t.dato}</span> <span className="text-charcoal">{t.datoFuente}</span>
            </p>
            <p className="mt-6 max-w-[46em] text-pretty text-body text-obsidian">{t.zoom}</p>
            <p className="mt-10 max-w-[46em] text-pretty text-body font-medium text-obsidian">{t.verIntro}</p>
            <div className="mt-4">
              <DiagnosticoVisibilidad lang={lang} campo id="verificador" boton={t.boton} />
            </div>
          </Wrap>
        </header>

        <section aria-labelledby="porque-h" className={seccionCls}>
          <Wrap>
            <h2 id="porque-h" className={h2Cls}>
              {t.porqueH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.porque}
            </p>
            <p className="mt-6 max-w-[46em] border-l border-obsidian pl-4 text-pretty text-body text-obsidian">
              {t.porqueEscala}{' '}
              <Link href={t.porqueEscalaFuente.href} className="liga">
                {t.porqueEscalaFuente.label}
              </Link>
            </p>
          </Wrap>
        </section>

        <section aria-labelledby="quees-h" className={seccionCls}>
          <Wrap>
            <h2 id="quees-h" className={h2Cls}>
              {t.queEsH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.queEs}
            </p>
          </Wrap>
        </section>

        <section aria-labelledby="como-h" className={seccionCls}>
          <Wrap>
            <h2 id="como-h" className={h2Cls}>
              {t.comoH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.como}
            </p>
            <ol className="mt-8 divide-y divide-linea border-y border-linea">
              {t.pasos.map((p, i) => (
                <li key={p} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-6 py-4">
                  <span className="mono-label tabular-nums text-obsidian">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-pretty text-body text-obsidian">{p}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[46em] text-pretty text-body text-obsidian">
              {t.muestra}{' '}
              <a href={t.muestraLiga.href} className="liga">
                {t.muestraLiga.label}
              </a>
            </p>
          </Wrap>
        </section>

        {/* El catálogo: lo lanzado del carril, leído de cada producto. Una fila por pieza: nombre (liga), qué recibes,
            dónde aplica y precio. */}
        <section aria-labelledby="precio-h" id="precios" className={seccionCls}>
          <Wrap>
            <h2 id="precio-h" className={h2Cls}>
              {t.precioH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.precio}
            </p>
            {grupos.map((g) => (
              <div key={g.id} className="mt-10">
                <h3 className="text-body font-semibold text-obsidian">{g.titulo}</h3>
                <ul className="mt-3 divide-y divide-linea border-y border-linea">
                  {g.piezas.map((p) => (
                    <li key={p.id} className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,10rem)]">
                      <Link href={p.href} className="liga text-body font-semibold">
                        {p.nombre}
                        <span className="sr-only">.</span>
                      </Link>
                      <span className="text-pretty text-body text-obsidian">
                        {p.promesa} <span className="text-charcoal">{t.colDonde}: {p.donde}.</span>
                      </span>
                      <span className="font-mono text-[16px] font-medium tabular-nums text-obsidian md:text-right">{p.precio}</span>
                    </li>
                  ))}
                </ul>
                {g.nota ? <p className="mt-3 max-w-[46em] text-pretty text-body text-charcoal">{g.nota}</p> : null}
              </div>
            ))}
          </Wrap>
        </section>

        <section aria-labelledby="para-h" className={seccionCls}>
          <Wrap>
            <h2 id="para-h" className={h2Cls}>
              {t.paraH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.para}
            </p>
          </Wrap>
        </section>

        <section aria-labelledby="no-h" className={seccionCls}>
          <Wrap>
            <h2 id="no-h" className={h2Cls}>
              {t.noH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.no}
            </p>
            <ul className="mt-6 grid gap-2">
              {t.noLista.map((x) => (
                <li key={x} className="max-w-[46em] border-l border-obsidian pl-4 text-pretty text-body text-obsidian">
                  {x}
                </li>
              ))}
            </ul>
          </Wrap>
        </section>

        <section aria-labelledby="quien-h" className={seccionCls}>
          <Wrap>
            <h2 id="quien-h" className={h2Cls}>
              {t.quienH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.quien}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {t.quienLigas.map((l) => (
                <li key={l.href} className="text-body">
                  <Link href={l.href} className="liga">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>

        <section aria-labelledby="faq-h" className={seccionCls}>
          <Wrap>
            <h2 id="faq-h" className={h2Cls}>
              {t.faqH}
            </h2>
            <div className="mt-8 divide-y divide-linea border-y border-linea">
              {t.faq.map(([q, a]) => (
                <div key={q} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
                  <h3 className="text-body font-semibold text-obsidian">{q}</h3>
                  <p className="max-w-[60ch] text-pretty text-body text-obsidian">{a}</p>
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Un solo paso: el verificador gratis de arriba. */}
        <section aria-label={t.boton} className="pb-4">
          <Wrap>
            <div className="flex flex-col gap-5 border-t border-linea pt-8 md:flex-row md:items-center md:justify-between">
              <p className="max-w-[30em] text-pretty text-sub font-medium text-obsidian">{t.cierre}</p>
              <a href="#verificador" className="btn-fill w-fit" data-cta="verificador">
                {t.boton}
              </a>
            </div>
            <p className="mt-10 text-body">
              <Link href={t.otro.href} hrefLang={en ? 'es-MX' : 'en-US'} className="liga">
                {t.otro.label}
              </Link>
            </p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

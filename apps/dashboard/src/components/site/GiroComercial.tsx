/**
 * Página de servicio por giro del Área 01 (/comercial-ia/<giro> ↔ /en/commercial-ai/<giro>).
 * Textos y cifras en lib/giros.ts. Franjas con divisores de 1 px (sin .ring-card),
 * FAQ visible = FAQPage del JSON-LD, Service con AggregateOffer = los planes de
 * empleados digitales (`PLANES`, mensual en USD), areaServed US.
 */
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from './Home';
import { BASE, ORG, ORG_ID, PERSON } from '@/lib/entidad';
import type { GiroLang, GiroTexto } from '@/lib/giros';
import { IMPLEMENTAR, PLANES } from '@/lib/portada';

const liga =
  'liga underline underline-offset-4';

export function metadataGiro(par: Record<GiroLang, GiroTexto>, lang: GiroLang): Metadata {
  const t = par[lang];
  const es = `${BASE}${par.es.path}`;
  const en = `${BASE}${par.en.path}`;
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: {
      canonical: url,
      languages: { 'es-US': es, 'es-MX': es, 'en-US': en, en, 'x-default': es },
    },
    openGraph: {
      title: t.title,
      description: t.description,
      url,
      siteName: 'Omona',
      locale: lang === 'en' ? 'en_US' : 'es_US',
      alternateLocale: lang === 'en' ? ['es_US', 'es_MX'] : ['en_US', 'es_MX'],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.description },
  };
}

/** Precios mensuales de los planes (`PLANES` en portada.ts), en número: «USD 1,000 al mes» → 1000. */
const PRECIOS_PLANES = PLANES.map((p) => Number(p.precio.replace(/[^0-9]/g, '')));

export function GiroComercial({ par, lang }: { par: Record<GiroLang, GiroTexto>; lang: GiroLang }) {
  const t = par[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLanguage = en ? 'en-US' : 'es-US';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORG,
      PERSON,
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        description: t.description,
        inLanguage,
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': `${url}#service` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Omona', item: BASE },
            {
              '@type': 'ListItem',
              position: 2,
              name: en ? 'Bilingual commercial AI' : 'Procesos comerciales + IA',
              item: `${BASE}${en ? '/en/commercial-ai' : '/comercial-ia'}`,
            },
            { '@type': 'ListItem', position: 3, name: t.servicio, item: url },
          ],
        },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: t.servicio,
        serviceType: t.servicio,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'United States' },
        availableLanguage: ['es', 'en'],
        audience: { '@type': 'BusinessAudience', audienceType: t.audiencia },
        url,
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'USD',
          lowPrice: Math.min(...PRECIOS_PLANES),
          highPrice: Math.max(...PRECIOS_PLANES),
          offerCount: PRECIOS_PLANES.length,
          url: en ? `${BASE}${IMPLEMENTAR.en.href}#planes` : `${BASE}/#planes`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage,
        mainEntity: t.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div lang={inLanguage} className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingNav lang={lang} />
      <main>
        {/* 1. Héroe + dato propio del giro */}
        <header className="pb-12 pt-14 sm:pb-16 sm:pt-24">
          <Wrap>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              {t.tension ? (
                // Pitch, paso 1: la página abre con el problema del cliente, no con un rótulo.
                <p className="mb-3 max-w-[48ch] text-balance text-[19px] font-semibold leading-[1.25] text-obsidian sm:text-[21px]">
                  {t.tension}
                </p>
              ) : (
                <Eyebrow>{t.eyebrow}</Eyebrow>
              )}
              <Link href={t.other.href} hrefLang={en ? 'es-US' : 'en-US'} className="mono-label text-stone hover:text-obsidian">
                {t.other.label} →
              </Link>
            </div>
            <h1 className="max-w-[24ch] text-heading-lg text-balance text-obsidian">{t.h1}</h1>
            {t.dato ? (
              // Pitch, paso 3: una sola cifra propia, con su muestra y fecha, junto al titular.
              <p className="mt-5 max-w-[60ch] text-pretty text-body leading-[1.5] text-stone">
                {t.dato.texto}{' '}
                <a href={t.dato.fuente.href} className={liga}>
                  {t.dato.fuente.label}
                </a>
              </p>
            ) : null}
            <p className="mt-6 max-w-[64ch] text-sub leading-[1.38] text-charcoal">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={t.ctaTool.href} className="btn-fill">
                {t.ctaTool.label}
              </Link>
              <a href={t.ctaMail.href} className="btn-ghost">
                {t.ctaMail.label}
              </a>
            </div>

            <div id="datos" className="mt-14 scroll-mt-24 border-t border-hair pt-6">
              <p className="mono-label text-graphite">{t.dataEyebrow}</p>
              <p className="mt-1.5 max-w-[72ch] text-base leading-[1.5] text-stone">{t.dataSub}</p>
              <dl className="mt-5 grid border-b border-hair tabular-nums sm:grid-cols-2 lg:grid-cols-3">
                {t.metrics.map(([val, label]) => (
                  <div key={val + label} className="border-t border-hair py-5 sm:pr-6">
                    <dt className="text-titular-chico font-semibold leading-none text-obsidian">{val}</dt>
                    <dd className="mt-2 text-base leading-[1.45] text-charcoal">{label}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 max-w-[80ch] text-base leading-[1.5] text-stone">{t.dataNota}</p>
            </div>
          </Wrap>
        </header>

        {/* 2. Por qué se pierde el trabajo */}
        <section className="py-10 sm:py-14" aria-labelledby="giro-porque">
          <Wrap>
            <h2 id="giro-porque" className="text-heading text-obsidian">
              {t.porqueH}
            </h2>
            <div className="mt-5 max-w-[68ch] space-y-4 text-body leading-[1.6] text-charcoal">
              {t.porque.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-4 text-base text-stone">
              <a href={t.porqueFuente.href} rel="noopener noreferrer" className={liga}>
                {t.porqueFuente.label}
              </a>
            </p>
          </Wrap>
        </section>

        {/* 3. Primera pregunta por oficio */}
        <section className="py-10 sm:py-14" aria-labelledby="giro-oficios">
          <Wrap>
            <h2 id="giro-oficios" className="text-heading text-obsidian">
              {t.oficiosH}
            </h2>
            <p className="mt-2.5 max-w-[64ch] text-base leading-[1.5] text-stone">{t.oficiosSub}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-y border-hair text-left text-base leading-[1.5]">
                <thead>
                  <tr className="border-b border-hair">
                    {t.oficiosCols.map((c) => (
                      <th key={c} scope="col" className="mono-label py-3 pr-6 text-graphite">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {t.oficios.map(([oficio, pregunta, traspaso]) => (
                    <tr key={oficio}>
                      <th scope="row" className="py-3.5 pr-6 align-top font-medium text-obsidian">
                        {oficio}
                      </th>
                      <td className="py-3.5 pr-6 align-top text-charcoal">{en ? `“${pregunta}”` : `«${pregunta}»`}</td>
                      <td className="py-3.5 align-top text-charcoal">{traspaso}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Wrap>
        </section>

        {/* 4. Guion fijo de llamada perdida */}
        <section className="py-10 sm:py-14" aria-labelledby="giro-guion">
          <Wrap>
            <h2 id="giro-guion" className="text-heading text-obsidian">
              {t.guionH}
            </h2>
            <p className="mt-2.5 max-w-[64ch] text-base leading-[1.5] text-stone">{t.guionSub}</p>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.guion.map((g, i) => (
                <li key={g.rotulo} className="grid gap-2 py-4 md:grid-cols-[4ch_14rem_minmax(0,1fr)] md:gap-6">
                  <span className="mono-label pt-0.5 text-grafito">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mono-label pt-0.5 text-graphite">{g.rotulo}</span>
                  <p className="whitespace-pre-line text-body leading-[1.5] text-obsidian">{g.texto}</p>
                </li>
              ))}
            </ol>
          </Wrap>
        </section>

        {/* 5. Qué construimos + candados */}
        <section className="py-10 sm:py-14" aria-labelledby="giro-etapas">
          <Wrap>
            <h2 id="giro-etapas" className="text-heading text-obsidian">
              {t.etapasH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.etapas.map((s) => (
                <li key={s.k} className="grid gap-3 py-5 md:grid-cols-[5ch_minmax(0,20rem)_minmax(0,1fr)] md:gap-8">
                  <span className="mono-label pt-1 text-grafito">{s.k}</span>
                  <h3 className="text-body font-semibold text-obsidian">{s.h}</h3>
                  <p className="text-base leading-[1.55] text-charcoal">{s.p}</p>
                </li>
              ))}
            </ol>
            <h3 className="mt-10 text-sub font-semibold text-obsidian">{t.candadosH}</h3>
            <ul className="mt-4 space-y-3">
              {t.candados.map((c) => (
                <li key={c} className="flex gap-3 text-base leading-[1.5] text-charcoal">
                  <span aria-hidden className="mono-label pt-0.5 text-stone">—</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>

        {/* 6. Puente con el Área 02 */}
        <section className="py-10 sm:py-14" aria-labelledby="giro-puente">
          <Wrap>
            <div className="border-y border-hair py-8">
              <Eyebrow>{t.puenteEyebrow ?? (en ? 'Area 02 · Connected practice' : 'Área 02 · Práctica conectada')}</Eyebrow>
              <h2 id="giro-puente" className="max-w-[40ch] text-sub font-semibold text-obsidian">
                {t.puenteH}
              </h2>
              <p className="mt-3 max-w-[68ch] text-base leading-[1.55] text-charcoal">{t.puenteP}</p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base">
                {t.puenteLigas.map((l) => (
                  <Link key={l.href} href={l.href} className={liga}>
                    {l.label}
                  </Link>
                ))}
              </p>
            </div>
          </Wrap>
        </section>

        {/* 7. Preguntas frecuentes (= FAQPage) */}
        <section className="py-10 sm:py-14" aria-labelledby="giro-faq">
          <Wrap>
            <h2 id="giro-faq" className="text-heading text-obsidian">
              {t.faqH}
            </h2>
            <dl className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faq.map((f) => (
                <div key={f.q} className="grid gap-2 py-5 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-8">
                  <dt className="text-body font-semibold leading-[1.4] text-obsidian">{f.q}</dt>
                  <dd className="text-base leading-[1.6] text-charcoal">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Wrap>
        </section>

        {/* 8. Guías y contacto */}
        <section className="pb-16 pt-6 sm:pb-24" aria-labelledby="giro-guias">
          <Wrap>
            <h2 id="giro-guias" className="mono-label text-graphite">
              {t.guiasH}
            </h2>
            <ul className="mt-3 divide-y divide-hair border-y border-hair">
              {/* La página de servicio del h1 de la portada (encargo del 2-dic-2026), con el texto de la búsqueda. */}
              <li className="py-3 text-base">
                <Link href={IMPLEMENTAR[lang].href} className={liga}>
                  {IMPLEMENTAR[lang].label} →
                </Link>
              </li>
              {t.guias.map((g) => (
                <li key={g.href} className="py-3 text-base">
                  <Link href={g.href} className={liga}>
                    {g.label} →
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={t.ctaTool.href} className="btn-fill">
                {t.ctaTool.label}
              </Link>
              <a href={t.ctaMail.href} className="btn-ghost">
                {t.ctaMail.label}
              </a>
            </div>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

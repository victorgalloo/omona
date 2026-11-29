/**
 * Página de servicio por giro del Área 01 (/comercial-ia/<giro> ↔ /en/commercial-ai/<giro>).
 * Textos y cifras en lib/giros.ts. Franjas con divisores de 1 px (sin .ring-card),
 * FAQ visible = FAQPage del JSON-LD, Service sin Offer ni precio, areaServed US.
 */
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from './Home';
import { BASE, ORG, ORG_ID, PERSON } from '@/lib/entidad';
import type { GiroLang, GiroTexto } from '@/lib/giros';

const liga =
  'font-medium text-obsidian underline decoration-hair underline-offset-4 transition-colors hover:decoration-obsidian';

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
              <Eyebrow>{t.eyebrow}</Eyebrow>
              <Link href={t.other.href} hrefLang={en ? 'es-US' : 'en-US'} className="mono-label text-stone hover:text-obsidian">
                {t.other.label} →
              </Link>
            </div>
            <h1 className="max-w-[24ch] text-heading-lg text-balance text-obsidian">{t.h1}</h1>
            <p className="mt-6 max-w-[64ch] text-[19px] leading-[1.5] text-charcoal">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={t.ctaTool.href} className="btn-fill">
                {t.ctaTool.label}
              </Link>
              <a href={t.ctaMail.href} className="btn-ghost">
                {t.ctaMail.label}
              </a>
            </div>

            <div className="mt-14 border-t border-hair pt-6">
              <p className="mono-label text-graphite">{t.dataEyebrow}</p>
              <p className="mt-1.5 max-w-[72ch] text-[14px] leading-[1.5] text-stone">{t.dataSub}</p>
              <dl className="mt-5 grid border-b border-hair tabular-nums sm:grid-cols-2 lg:grid-cols-3">
                {t.metrics.map(([val, label]) => (
                  <div key={val + label} className="border-t border-hair py-5 sm:pr-6">
                    <dt className="text-[28px] font-medium leading-none tracking-[-0.04em] text-obsidian">{val}</dt>
                    <dd className="mt-2 text-[13.5px] leading-[1.45] text-charcoal">{label}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 max-w-[80ch] text-[12.5px] leading-[1.5] text-stone">{t.dataNota}</p>
            </div>
          </Wrap>
        </header>

        {/* 2. Por qué se pierde el trabajo */}
        <section className="py-10 sm:py-14" aria-labelledby="giro-porque">
          <Wrap>
            <h2 id="giro-porque" className="text-heading text-obsidian">
              {t.porqueH}
            </h2>
            <div className="mt-5 max-w-[68ch] space-y-4 text-[16px] leading-[1.6] text-charcoal">
              {t.porque.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-stone">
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
            <p className="mt-2.5 max-w-[64ch] text-[15px] leading-[1.5] text-stone">{t.oficiosSub}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-y border-hair text-left text-[14.5px] leading-[1.5]">
                <thead>
                  <tr className="border-b border-hair">
                    {t.oficiosCols.map((c) => (
                      <th key={c} scope="col" className="mono-label py-3 pr-6 font-normal text-graphite">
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
            <p className="mt-2.5 max-w-[64ch] text-[15px] leading-[1.5] text-stone">{t.guionSub}</p>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.guion.map((g, i) => (
                <li key={g.rotulo} className="grid gap-2 py-4 md:grid-cols-[4ch_14rem_minmax(0,1fr)] md:gap-6">
                  <span className="mono-label pt-0.5 text-[#297a3a]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mono-label pt-0.5 text-graphite">{g.rotulo}</span>
                  <p className="whitespace-pre-line font-mono text-[13.5px] leading-[1.6] text-obsidian">{g.texto}</p>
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
                  <span className="mono-label pt-1 text-[#297a3a]">{s.k}</span>
                  <h3 className="text-[17px] font-medium leading-[1.35] tracking-[-0.02em] text-obsidian">{s.h}</h3>
                  <p className="text-[15px] leading-[1.55] text-charcoal">{s.p}</p>
                </li>
              ))}
            </ol>
            <h3 className="mt-10 text-[19px] font-medium tracking-[-0.02em] text-obsidian">{t.candadosH}</h3>
            <ul className="mt-4 space-y-3">
              {t.candados.map((c) => (
                <li key={c} className="flex gap-3 text-[15px] leading-[1.5] text-charcoal">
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
              <Eyebrow>{en ? 'Area 02 · Connected practice' : 'Área 02 · Práctica conectada'}</Eyebrow>
              <h2 id="giro-puente" className="max-w-[40ch] text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-obsidian">
                {t.puenteH}
              </h2>
              <p className="mt-3 max-w-[68ch] text-[15.5px] leading-[1.55] text-charcoal">{t.puenteP}</p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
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
                  <dt className="text-[16px] font-medium leading-[1.4] text-obsidian">{f.q}</dt>
                  <dd className="text-[15px] leading-[1.6] text-charcoal">{f.a}</dd>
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
              {t.guias.map((g) => (
                <li key={g.href} className="py-3 text-[15px]">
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

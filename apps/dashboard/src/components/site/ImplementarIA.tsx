import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { DiagnosticoEmbudo } from '@/components/site/DiagnosticoEmbudo';
import { Planes, Wrap } from '@/components/site/Home';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { SERVICIO_ID, servicioIA } from '@/lib/servicioIA';
import { EN_PATH, ES_PATH, T, type Lang } from '@/components/site/implementarTextos';

/**
 * Página de servicio que posiciona el h1 de la portada («Implementamos inteligencia artificial en tu negocio, en
 * cualquier proceso.»): /implementar-inteligencia-artificial-en-tu-negocio ↔ /en/ai-implementation-services, con
 * hreflang recíproco (encargo del 2-dic-2026). Textos en `implementarTextos.ts`; planes con el mismo componente de la
 * portada (`Planes`). Estática: 0 llamadas a modelos al servirla (el verificador corre solo si el visitante lo usa).
 * Sistema «Contraste»: blanco, tinta, titulares 600, líneas de 1 px en tinta, sin componentes nuevos de adorno.
 */

/** Lleva a la revisión de arriba, que se hace a mano mientras el verificador de embudo esté en pausa: no promete «gratis» ni un resultado. */
const BOTON_LANG: Record<Lang, string> = { es: 'Revisa tu página en tu celular', en: 'Check your website on your phone' };

const h2Cls = 'max-w-[24em] text-balance text-titular text-obsidian';
const respuestaCls = 'mt-4 max-w-[44em] text-pretty text-[18px] font-normal leading-[1.5] text-obsidian sm:text-[20px]';
const seccionCls = 'pb-[var(--section-gap)]';

export function implementarMetadata(lang: Lang): Metadata {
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
      locale: lang === 'es' ? 'es_US' : 'en_US',
      alternateLocale: lang === 'es' ? ['es_MX', 'en_US'] : ['es_US', 'es_MX'],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

export function ImplementarIAPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLanguage = en ? 'en-US' : 'es-US';
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
      PERSON,
      servicioIA(),
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        description: t.desc,
        inLanguage,
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        about: { '@id': SERVICIO_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-respuesta]'] },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.inicio, item: BASE },
          { '@type': 'ListItem', position: 2, name: t.title.replace(/ \| Omona$/, ''), item: url },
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
            <h1 className="max-w-[22ch] text-balance text-heading-lg text-obsidian">{t.h1}</h1>
            <p className="mt-5 max-w-[46em] text-pretty text-sub font-medium text-obsidian">{t.tension}</p>
            <p className="mt-6 max-w-[46em] border-l border-obsidian pl-4 text-pretty text-body text-obsidian">
              <span className="font-semibold">{t.dato}</span>{' '}
              <Link href={t.datoFuente.href} className="liga">
                {t.datoFuente.label}
              </Link>
            </p>
            <p className="mt-6 max-w-[46em] text-pretty text-body text-obsidian">{t.zoom}</p>
            <p className="mt-10 max-w-[46em] text-pretty text-body font-medium text-obsidian">{t.verIntro}</p>
            <div className="mt-4">
              <DiagnosticoEmbudo lang={lang} campo id="verificador" boton={BOTON_LANG[lang]} />
            </div>
          </Wrap>
        </header>

        <section aria-labelledby="procesos-h" className={seccionCls}>
          <Wrap>
            <h2 id="procesos-h" className={h2Cls}>
              {t.procesosH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              {t.procesos}
            </p>
            <ol className="mt-8 divide-y divide-linea border-y border-linea">
              {t.tramos.map((x, i) => (
                <li key={x.href} className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[3rem_minmax(0,15rem)_minmax(0,1fr)]">
                  <span className="mono-label tabular-nums text-obsidian">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-body font-semibold text-obsidian">{x.tu}</h3>
                  <p className="text-pretty text-body text-obsidian">
                    {x.linea}{' '}
                    <Link href={x.href} className="liga">
                      {x.pagina}
                    </Link>
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[46em] text-pretty text-body text-obsidian">
              {t.otroProceso.antes}
              <a href={t.otroProceso.href} target="_blank" rel="noopener" className="liga">
                {t.otroProceso.liga}
              </a>
              {t.otroProceso.despues}
            </p>
          </Wrap>
        </section>

        <section aria-labelledby="industrias-h" className={seccionCls}>
          <Wrap>
            <h2 id="industrias-h" className={h2Cls}>
              {t.industriasH}
            </h2>
            <p data-respuesta className={respuestaCls}>
              <span className="font-semibold">{t.industriasLead}</span> {t.industrias}
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-y border-linea py-5">
              {t.giros.map((g) => (
                <li key={g.label} className="text-body text-obsidian">
                  {g.href ? (
                    <Link href={g.href} className="liga">
                      {g.label}
                    </Link>
                  ) : (
                    g.label
                  )}
                </li>
              ))}
            </ul>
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
          </Wrap>
        </section>

        {/* Los planes: el mismo componente de la portada, con la pregunta de la búsqueda como h2 y su respuesta. */}
        <Planes lang={lang} titulo={t.precioH} intro={t.precio} ligaServicio={false} />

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

        {/* Un solo llamado: el mismo botón del verificador de arriba. */}
        <section aria-label={BOTON_LANG[lang]} className="pb-4">
          <Wrap>
            <div className="flex flex-col gap-5 border-t border-linea pt-8 md:flex-row md:items-center md:justify-between">
              <p className="max-w-[30em] text-pretty text-sub font-medium text-obsidian">{t.cierre}</p>
              <a href="#verificador" className="btn-fill w-fit">
                {BOTON_LANG[lang]}
              </a>
            </div>
            <p className="mt-10 text-body">
              <Link href={t.otro.href} hrefLang={en ? 'es-US' : 'en-US'} className="liga">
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

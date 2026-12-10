import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoVisibilidad } from '@/components/site/DiagnosticoVisibilidad';
import { GRUPO, VerMas, sumCls } from '@/components/site/VerMas';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { CONTROLES_VISIBILIDAD, BASE_VISIBILIDAD } from '@/lib/visibilidad';
import { POSICIONAMIENTO } from '@/lib/servicioPosicionamiento';

/**
 * Producto «Posicionamiento SEO + GEO» · herramienta gratuita e indexable de 0 tokens.
 * Pareja ES/EN con hreflang recíproco: /verificador-visibilidad-ia ↔ /en/ai-visibility-checker.
 * Candado: sin nombre de producto, precio, plan, clientes, resultados, cifras ni plazos inventados.
 */

type Lang = 'es' | 'en';

const ES_PATH = '/verificador-visibilidad-ia';
const EN_PATH = '/en/ai-visibility-checker';

const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';

const T = {
  es: {
    path: ES_PATH,
    title: 'Verificador de visibilidad en Google y ChatGPT | Omona',
    desc: 'Revisa gratis si Google, ChatGPT, Claude, Perplexity y Gemini pueden leer tu sitio: robots.txt, llms.txt, sitemap, título y datos estructurados.',
    eyebrow: 'Herramienta gratuita · Posicionamiento SEO + GEO · Lectura pasiva · 0 tokens',
    h1: '¿Te encuentran Google y los asistentes de IA?',
    sub: 'Diez controles sobre lo que Google y los rastreadores de ChatGPT, Claude, Perplexity y Gemini ven de tu sitio, con el arreglo de cada uno.',
    listaH: 'Qué revisa',
    pesoLbl: 'pts',
    faqH: 'Preguntas',
    faqs: [
      {
        q: '¿Puedo ver algo antes de pagar?',
        a: <>Sí: este verificador es gratis, sin registro, y el entregable se descarga.</>,
      },
      {
        q: '¿Cómo me encuentra ChatGPT, Claude o Gemini?',
        a: (
          <>
            Leen páginas públicas con sus rastreadores. Si robots.txt los bloquea o el texto solo aparece con JavaScript, no te pueden citar. SEO es
            Google; GEO son los asistentes de IA. Para ver si ya te nombran:{' '}
            <Link href="/blog/como-saber-si-chatgpt-recomienda-tu-negocio" className={ligaCls}>
              cómo saber si ChatGPT recomienda tu negocio
            </Link>
            .
          </>
        ),
      },
      {
        q: '¿Publicar más artículos me trae ventas?',
        a: (
          <>
            Por sí solo no. Primero, que el sitio se pueda leer e indexar; luego, contenido con dato propio; y que el prospecto reciba respuesta (
            <Link href="/verificador-embudo-bilingue" className={ligaCls}>
              revisa tu respuesta rápida
            </Link>
            ).
          </>
        ),
      },
      {
        q: '¿llms.txt garantiza algo?',
        a: <>No. Es una convención propuesta y no todos los asistentes la leen; por eso pesa poco (7 de 100).</>,
      },
    ],
    linksLabel: 'Otros verificadores:',
    links: [
      { href: '/verificador-embudo-bilingue', label: 'Respuesta rápida y sitio bilingüe' },
      { href: '/verificador-dmarc-spf', label: 'SPF/DMARC' },
      { href: '/kit-seo-contratistas', label: 'Kit de SEO para contratistas' },
      { href: EN_PATH, label: 'English version (US)' },
    ],
    mas: 'Ver respuesta',
    menos: 'Ocultar',
  },
  en: {
    path: EN_PATH,
    title: 'Free AI Visibility Audit and GEO Audit | Omona',
    desc: 'Free AI visibility checker and GEO audit: see if Google, ChatGPT, Claude, Perplexity and Gemini can read your website, and what to fix first.',
    eyebrow: 'Free AI visibility checker · Passive read · No sign-up',
    h1: 'Free AI visibility audit: can Google and AI read your site?',
    sub: 'Ten checks on what Google and AI crawlers see of your site, each with its fix.',
    listaH: 'AI visibility checker: the 10 checks',
    pesoLbl: 'pts',
    faqH: 'Questions',
    faqs: [
      {
        q: 'Can I see something before paying?',
        a: <>Yes: this checker is free, with no sign-up, and the deliverable downloads.</>,
      },
      {
        q: 'How do ChatGPT, Claude or Gemini find me?',
        a: (
          <>
            They read public pages with their crawlers. If robots.txt blocks them or your copy only appears with JavaScript, they cannot cite you. SEO is
            Google; GEO is AI assistants.
          </>
        ),
      },
      {
        q: 'Will publishing more articles bring sales?',
        a: (
          <>
            Not on its own. First, make the site readable and indexable; then publish content with your own data; and make sure prospects get an answer (
            <Link href="/en/speed-to-lead-checker" className={ligaCls}>
              check your speed to lead
            </Link>
            ).
          </>
        ),
      },
      {
        q: 'Does llms.txt guarantee anything?',
        a: <>No. It is a proposed convention and not every assistant reads it; that is why it weighs little (7 of 100).</>,
      },
      {
        q: 'How do I measure my AI visibility?',
        a: (
          <>
            In two steps. First, check that AI assistants can read your site: that is this free audit. Then ask ChatGPT, Gemini and Perplexity the
            questions your customers ask and note whether your business is named or linked. This tool only covers the first step.
          </>
        ),
      },
      {
        q: 'How can I check my AI visibility score?',
        a: (
          <>
            Type your website address above, for example yourbusiness.com. You get a score from 0 to 100 built from 10 checks on how readable your site is for Google and AI crawlers. It is
            not a score of how often AI assistants mention you.
          </>
        ),
      },
      {
        q: 'Is GEO replacing SEO?',
        a: (
          <>
            No. They share the same base: public pages that crawlers can read. SEO is showing up on Google; GEO is getting cited in AI answers. A site
            that blocks crawlers or hides its text behind JavaScript loses on both.
          </>
        ),
      },
    ],
    explicaH: 'AI visibility audit and GEO audit, in short',
    explica: [
      {
        id: 'que-es-auditoria',
        q: 'What is an AI visibility audit?',
        uno: 'An AI visibility audit checks whether Google and AI assistants like ChatGPT, Claude, Perplexity and Gemini can read your website.',
        resto:
          'This one reads four public files of your site: homepage, robots.txt, llms.txt and sitemap. It runs 10 checks worth 100 points and tells you what passes, what fails and how to fix each one.',
      },
      {
        id: 'que-es-geo',
        q: 'What is a GEO audit?',
        uno: 'A GEO audit checks how ready your site is for generative engine optimization (GEO): getting cited in AI answers, the way SEO is showing up on Google.',
        resto:
          'Both start with the same basics, the ones checked here: crawlers allowed, a clear title, structured data and text that loads without JavaScript. That is what lets ChatGPT and Gemini read you.',
      },
      {
        id: 'que-revisa',
        q: 'What this audit checks, and what it does not',
        uno: 'It checks whether Google and AI crawlers can read your site. It does not measure whether ChatGPT mentions or recommends your business.',
        resto:
          'It reads robots.txt, llms.txt, your sitemap, title, description, main heading, structured data and the text your server sends. It does not ask AI assistants about you or track mentions, and the score is about readability, not rankings.',
      },
    ],
    linksLabel: 'Other checkers:',
    links: [
      { href: '/en/speed-to-lead-checker', label: 'Speed-to-lead & bilingual site' },
      { href: '/en/dmarc-spf-checker', label: 'SPF/DMARC' },
      { href: '/en/roofing-seo-kit', label: 'Roofing SEO kit' },
      { href: ES_PATH, label: 'Versión en español (EE. UU.)' },
    ],
    mas: 'Show answer',
    masExplica: 'Show more',
    menos: 'Hide',
  },
};

export function verificadorVisibilidadMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  const b = BASE_VISIBILIDAD;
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

export function VerificadorVisibilidadPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const b = BASE_VISIBILIDAD;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
      PERSON,
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        description: t.desc,
        inLanguage: en ? 'en-US' : 'es-US',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#app` },
      },
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: en ? 'Free AI Visibility Audit and GEO Audit' : 'Verificador de visibilidad en Google y asistentes de IA',
        url,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        inLanguage: en ? 'en-US' : 'es-US',
        areaServed: ['US'],
        audience: { '@type': 'BusinessAudience', name: en ? 'Hispanic-owned and bilingual small businesses in the United States' : 'Negocios latinos e hispanos en Estados Unidos' },
        publisher: { '@id': ORG_ID },
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-14 pb-8 sm:pt-20 sm:pb-10">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="eyebrow eyebrow-muted">{t.eyebrow}</p>
            <h1 className="mt-3 max-w-[26ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">
              {t.h1}
            </h1>
            <p className="mt-4 max-w-[68ch] text-pretty text-sub leading-[1.38] text-charcoal">
              {t.sub}
              {en && b ? ` Of ${b.n} Hispanic-owned business sites we measured, ${b.pasa.llms_txt}% have an llms.txt.` : null}
            </p>
          </div>
        </section>

        <section className="py-4 sm:py-6">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <DiagnosticoVisibilidad lang={lang} informe={en} />
          </div>
        </section>

        {'explica' in t ? (
          <section className="pt-12 sm:pt-16" aria-labelledby="explica-visibilidad">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <p id="explica-visibilidad" className="mono-label text-graphite">
                {t.explicaH}
              </p>
              <div className="mt-4 divide-y divide-hair border-y border-hair">
                {t.explica.map((x) => (
                  <details key={x.id} id={x.id} className={`${GRUPO[0]} scroll-mt-20`}>
                    <summary className={`${sumCls} block py-4`}>
                      <h2 className="text-sub font-semibold leading-[1.3] text-obsidian">{x.q}</h2>
                      <span className="mt-1.5 block max-w-[68ch] text-pretty text-base leading-[1.58] text-charcoal">
                        {x.uno}
                        <VerMas nivel={0} mas={t.masExplica} menos={t.menos} />
                      </span>
                    </summary>
                    <p className="max-w-[68ch] pb-5 text-pretty text-base leading-[1.58] text-charcoal">{x.resto}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-12 sm:py-16" aria-labelledby="lista-visibilidad">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="lista-visibilidad" className="text-titular-chico font-semibold text-obsidian">
              {t.listaH}
            </h2>
            {b ? (
              <p className="mt-3 max-w-[72ch] text-pretty text-base leading-[1.58] text-charcoal">
                {en
                  ? `We measured ${b.n} websites of Hispanic-owned businesses in the United States with these same 10 checks (${b.fecha}). ${b.pasa.ia_robots}% let AI crawlers in. The gap is in the basics: ${b.pasa.description}% have a description of the right length, ${b.pasa.h1}% have a single H1 and ${b.pasa.llms_txt}% have an llms.txt.`
                  : `Medimos ${b.n} sitios de negocios hispanos en Estados Unidos con estos mismos 10 controles (${b.fecha}). El ${b.pasa.ia_robots} % deja pasar a los rastreadores de IA. Lo que falla es lo básico: ${b.pasa.description} % tiene una descripción del largo correcto, ${b.pasa.h1} % tiene un solo H1 y ${b.pasa.llms_txt} % tiene llms.txt.`}
              </p>
            ) : null}
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {CONTROLES_VISIBILIDAD.map((c, i) => (
                <li key={c.id} className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_18ch_minmax(0,1fr)_6ch]">
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base font-medium text-obsidian">{c.nombre[lang]}</span>
                  <span className="col-start-2 col-end-4 text-base leading-[1.5] text-charcoal sm:col-start-3 sm:col-end-4">
                    {c.pasa[lang]}
                    {b ? (
                      <span className="tabular-nums text-stone">
                        {' · '}
                        {en ? `${b.pasa[c.id]}% of ${b.n} pass` : `lo cumple ${b.pasa[c.id]} % de ${b.n}`}
                      </span>
                    ) : null}
                  </span>
                  <span className="mono-label col-start-3 row-start-1 text-right tabular-nums text-stone sm:col-start-4">
                    {c.peso} {t.pesoLbl}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="faq-visibilidad">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq-visibilidad" className="text-titular-chico font-semibold text-obsidian">
              {t.faqH}
            </h2>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faqs.map((f) => (
                <details key={f.q} className={GRUPO[0]}>
                  <summary className={`${sumCls} block py-4 text-base font-medium leading-[1.4] text-obsidian`}>
                    {f.q}
                    <VerMas nivel={0} mas={t.mas} menos={t.menos} />
                  </summary>
                  <p className="max-w-[68ch] pb-5 text-pretty text-base leading-[1.58] text-charcoal">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-stone">
              <span className="mono-label text-graphite">{t.linksLabel}</span>
              {t.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="liga"
                >
                  {l.label} →
                </Link>
              ))}
            </div>
            <p className="mt-6 max-w-[72ch] text-base">{en ? 'Want someone to prepare your posts every week?' : '¿Quieres que alguien te prepare tus publicaciones cada semana?'} <Link href={en ? '/en/small-business-marketing-plan' : '/plan-de-marketing'} className="liga">{en ? 'Marketing Plan and Content Agent' : 'Agente de marketing y contenido'}</Link></p>
            {/* Página de servicio del carril (vigía del 10-dic-2026): liga con el texto de la búsqueda. */}
            <p className="mt-3 max-w-[72ch] text-base">{en ? 'Want us to do it for you? ' : '¿Quieres que lo hagamos por ti? '}<Link href={POSICIONAMIENTO[en ? 'en' : 'es'].href} className="liga">{POSICIONAMIENTO[en ? 'en' : 'es'].label}</Link>{en ? ': what we do, step by step, and what it costs.' : ': qué hacemos, paso a paso, y cuánto cuesta.'}</p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

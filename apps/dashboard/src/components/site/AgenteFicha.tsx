import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoAgenteFicha } from '@/components/site/DiagnosticoAgenteFicha';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, type Pieza } from '@/lib/agenteFicha';
import { EN_PATH, ES_PATH, T, ligaCls, type Lang } from '@/components/site/agenteFichaTextos';
import { conLigaPlanes } from '@/components/site/incluidoPlanes';
import { IMPLEMENTAR, INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-006 «Agente de ficha de Google» (gerencia de producto, carril a1: agentes que operan el proceso comercial).
 * Pedido directo de Victor (30-nov-2026). Nombre y promesa: ~/.hermes/omona/pmf/productos.json. Sin precio propio
 * desde el 2-dic-2026: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Pareja ES/EN con hreflang recíproco: /agente-ficha-google ↔ /en/google-my-business-management.
 * Diagnóstico en el navegador (0 tokens) con data/agente-ficha/reglas.json; llamado = solicitud a /api/interes (p-006,
 * casilla de autorización obligatoria). Muestra = data/agente-ficha/muestra.json, salida real de
 * ~/.hermes/omona/pmf/entrega/p-006/agente.py. Sin Offer en JSON-LD mientras no haya cobro.
 */

const h2Cls = 'text-titular-chico font-semibold text-obsidian';

export function agenteFichaMetadata(lang: Lang): Metadata {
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

const estrellas = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);

function Resena({ p, lang }: { p: Pieza; lang: Lang }) {
  const t = T[lang];
  const espera = p.estado !== 'listo';
  return (
    <figure className="min-w-0 border-y border-hair" data-pieza={p.id}>
      <figcaption className="mono-label flex flex-wrap justify-between gap-2 border-b border-hair py-2 text-graphite">
        <span>{t.resCap(p.estrellas || 0, p.idioma || 'es')}</span>
        <span className={espera ? 'text-obsidian' : 'text-stone'}>{espera ? `◷ ${t.espera}` : `✓ ${t.lista}`}</span>
      </figcaption>
      <blockquote className="pt-3 text-body leading-[1.5] text-charcoal">
        <span aria-label={`${p.estrellas} / 5`} className="mr-2 text-obsidian">
          {estrellas(p.estrellas || 0)}
        </span>
        «{p.resena}»
      </blockquote>
      <p className="mono-label mt-3 text-graphite">{t.respuesta}</p>
      <p className="mt-1 pb-3 text-body leading-[1.5] text-obsidian" lang={p.idioma === 'en' ? 'en' : 'es'}>
        {p.respuesta}
      </p>
      {p.whatsapp_dueno && (
        <div className="mb-3 border-l-2 border-obsidian pl-3">
          <p className="mono-label text-graphite">{t.whatsapp}</p>
          <pre className="mt-1 whitespace-pre-wrap font-sans [overflow-wrap:anywhere] text-body leading-[1.5] text-obsidian" lang="es">
            {p.whatsapp_dueno}
          </pre>
        </div>
      )}
    </figure>
  );
}

export function AgenteFichaPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const pubs = MUESTRA.filter((p) => p.tipo === 'publicacion');
  const resenas = MUESTRA.filter((p) => p.tipo === 'resena');
  const heroResena = resenas.find((p) => p.idioma === lang && (p.estrellas || 0) >= 4) || resenas[0];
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
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: en ? 'en-US' : 'es-US',
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          {/* Orden del pitch en el HTML: tensión → h1 → zoom out → muestra → precio. En móvil el precio sube antes
              de la muestra (order) para quedar arriba del pliegue de 390×844, como pide el encargo. */}
          <div className="mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-6 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:px-12">
            <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-body font-semibold text-obsidian sm:text-sub">{t.tension}</p>
              <h1 className="mt-3 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
              <p className="mt-4 max-w-[62ch] text-pretty text-sub leading-[1.38] text-obsidian">{t.zoom}</p>
              <p className="mt-2 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            </div>
            <figure className="min-w-0 self-start border-y border-hair max-lg:order-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-1">
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraHeroCap}</figcaption>
              <blockquote className="pt-3 text-body leading-[1.5] text-charcoal">
                <span className="mr-2 text-obsidian">{estrellas(heroResena.estrellas || 5)}</span>«{heroResena.resena}»
              </blockquote>
              <p className="mt-2 pb-3 text-body leading-[1.5] text-obsidian">{heroResena.respuesta}</p>
            </figure>
            <div className="max-lg:order-2 lg:col-start-1 lg:row-start-2">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
                <p className="tabular-nums">
                  <span className="mono-label block text-graphite">{t.nombre}</span>
                  <a href={INCLUIDO_PLANES.href} className={`${ligaCls} mt-1 block text-body`}>
                    {INCLUIDO_PLANES[lang]}
                  </a>
                  <Link href={IMPLEMENTAR[lang].href} className={`${ligaCls} mt-1 block text-body`}>
                    {IMPLEMENTAR[lang].label}
                  </Link>
                </p>
                <a href="#pedir" className="btn-fill">
                  {t.pedir}
                </a>
                <a href="#diagnostico" className="liga text-base">
                  {t.diagLiga}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="diagnostico" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="diagnostico-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="diagnostico-h" className={h2Cls}>
              {t.diagH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.diagSub}</p>
            <DiagnosticoAgenteFicha lang={lang} ruta={t.path}>
              <div className="pt-14">
                <h2 className={h2Cls}>{t.semanaH}</h2>
                <ol className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.semana.map(([n, d], i) => (
                    <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_26ch_minmax(0,1fr)]">
                      <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-base font-medium text-obsidian">{n}</span>
                      <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-14">
                <h2 id="muestra" className={h2Cls}>
                  {t.muestraH}
                </h2>
                <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>
                <div className="mt-6 grid gap-8">
                  {pubs.map((p, i) => (
                    <figure key={p.id} className="min-w-0 border-y border-hair" data-pieza={p.id}>
                      <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.pubCap(i + 1)}</figcaption>
                      <div className="grid gap-x-8 lg:grid-cols-2">
                        <pre lang="es" className="whitespace-pre-wrap py-3 font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                          {p.es}
                        </pre>
                        <pre lang="en" className="whitespace-pre-wrap [overflow-wrap:anywhere] border-t border-hair py-3 font-sans text-body leading-[1.5] text-obsidian lg:border-t-0">
                          {p.en}
                        </pre>
                      </div>
                    </figure>
                  ))}
                  <div className="grid gap-8 lg:grid-cols-2">
                    {resenas.map((p) => (
                      <Resena key={p.id} p={p} lang={lang} />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-base">
                  <Link href={t.guiaResenas.href} className={ligaCls}>
                    {t.guiaResenas.label}
                  </Link>
                </p>
              </div>

              <div className="grid gap-10 pt-14 lg:grid-cols-2">
                <div>
                  <h2 className={h2Cls}>{t.candadosH}</h2>
                  <ul className="mt-6 divide-y divide-hair border-y border-hair">
                    {t.candados.map((x) => (
                      <li key={x} className="py-3.5 text-body font-semibold text-obsidian">
                        {x}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-base leading-[1.5] text-charcoal">{t.candadosCodigo}</p>
                </div>
                <div>
                  <h2 className={h2Cls}>{t.datosH}</h2>
                  <ul className="mt-6 divide-y divide-hair border-y border-hair">
                    {t.datos.map((x, i) => (
                      <li key={i} className="py-3.5 text-base leading-[1.55] text-charcoal">
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-10 pt-14 lg:grid-cols-2">
                <div>
                  <h2 className={h2Cls}>{t.comoH}</h2>
                  <ol className="mt-6 divide-y divide-hair border-y border-hair">
                    {t.como(lang).map(([n, h, d]) => (
                      <li key={String(n)} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                        <span className="mono-label tabular-nums text-graphite">{n}</span>
                        <span>
                          <span className="block text-base font-medium text-obsidian">{h}</span>
                          <span className="block text-base leading-[1.5] text-charcoal">{d}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h2 className={h2Cls}>{t.noH}</h2>
                  <ul className="mt-6 divide-y divide-hair border-y border-hair">
                    {t.no.map((x, i) => (
                      <li key={i} className="py-3.5 text-base leading-[1.5] text-charcoal">
                        <span aria-hidden className="mr-2 text-graphite">
                          –
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-14">
                <h2 className={h2Cls}>{t.politicaH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.politica(lang).map((x, i) => (
                    <li key={i} className="py-3.5 text-base leading-[1.55] text-charcoal">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </DiagnosticoAgenteFicha>
          </div>
        </section>

        <section className="pb-12" aria-labelledby="faq">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq" className={h2Cls}>
              {t.faqH}
            </h2>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faq.map(([q, a]) => (
                <div key={q} className="py-4">
                  <h3 className="text-body font-semibold text-obsidian">{q}</h3>
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">{conLigaPlanes(a, ligaCls)}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-base text-stone">
              <Link href={t.otro.href} className="liga">
                {t.otro.label} →
              </Link>
            </p>
            <p className="mt-3 max-w-[72ch] text-base">{en ? 'Want someone to prepare your posts every week?' : '¿Quieres que alguien te prepare tus publicaciones cada semana?'} <Link href={en ? '/en/small-business-marketing-plan' : '/plan-de-marketing'} className="liga">{en ? 'Marketing Plan and Content Agent' : 'Agente de marketing y contenido'}</Link></p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

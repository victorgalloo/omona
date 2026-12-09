import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { BorradorAnuncios } from '@/components/site/BorradorAnuncios';
import { FormularioAgenteAnuncios, PreparadorAnuncios } from '@/components/site/PreparadorAnuncios';
import { EN_PATH, ES_PATH, T, type Lang } from '@/components/site/agenteAnunciosTextos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import type { Borrador } from '@/lib/agenteAnuncios';
import { dinero } from '@/lib/informeAnuncios';
import { INCLUIDO_PLANES } from '@/lib/portada';
import muestra from '../../../data/agente-anuncios/muestra.json';

/**
 * Producto p-022 «Agente de anuncios» / «AI Ads Agent» (gerencia de producto). Sin precio propio: incluido en los
 * planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes); sin Offer en el JSON-LD.
 * Pareja ES/EN con hreflang recíproco: /agente-de-anuncios ↔ /en/ai-marketing-agent. Textos en agenteAnunciosTextos.ts.
 * Herramienta en el navegador (PreparadorAnuncios, 0 tokens) sobre el lector de p-021. La muestra es
 * data/agente-anuncios/muestra.json, salida de ~/.hermes/omona/pmf/entrega/p-022/agente.py muestra: no se escribe a mano.
 * ORDEN DE SECCIONES (pitch): héroe → herramienta → cada semana → por qué un agente → muestra → cómo se entrega →
 * contexto → funcionando → pedir. Moldes: InformeAnuncios.tsx (p-021) y AgenteCobranza.tsx (p-009).
 */

export { ES_PATH, EN_PATH };

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const h3Cls = 'text-sub font-semibold text-obsidian';
const contCls = 'mx-auto w-full max-w-[1080px] px-6 lg:px-12';
const preCls = 'whitespace-pre-wrap font-sans [overflow-wrap:anywhere] text-base leading-[1.5] text-obsidian';

type Turno = { pregunta: string; respuesta: string };

export function agenteAnunciosMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: {
      canonical: url,
      languages: {
        'es-MX': `${BASE}${ES_PATH}`,
        'es-US': `${BASE}${ES_PATH}`,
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

/** Un turno del chat: lo que pregunta el dueño y lo que contesta el agente. */
function Chat({ turnos, lang }: { turnos: Turno[]; lang: Lang }) {
  const t = T[lang];
  return (
    <ol className="grid gap-4">
      {turnos.map((x) => (
        <li key={x.pregunta} className="grid gap-2">
          <div className="border-y border-hair bg-white px-4 py-3" data-chat="dueno">
            <p className="mono-label text-graphite">{t.duenoH}</p>
            <p className="mt-1 text-body leading-[1.5] text-obsidian">{x.pregunta}</p>
          </div>
          <div className="border-y border-hair px-4 py-3" data-chat="agente">
            <p className="mono-label text-graphite">{t.agenteH}</p>
            <pre className={`${preCls} mt-1 text-body`}>{x.respuesta}</pre>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function AgenteAnunciosPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const informe = muestra.informe;
  const borradorMuestra = informe.borrador as unknown as Borrador;
  const chat = muestra.chat[lang] as Turno[];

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
        inLanguage: en ? 'en-US' : 'es-MX',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#service` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: t.nombre,
        description: t.desc,
        serviceType: en ? 'AI marketing agent for ads' : 'Agente de anuncios',
        provider: { '@id': ORG_ID },
        areaServed: [
          { '@type': 'Country', name: 'US' },
          { '@type': 'Country', name: 'MX' },
        ],
        availableLanguage: ['es', 'en'],
        url,
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-MX'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        {/* Héroe: rótulo → h1 (tensión) → para quién → qué te llega → cifra → vista → precio → un botón. */}
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12" data-seccion="heroe">
          <div className={contCls}>
            <p className="mono-label text-graphite">{t.rotulo}</p>
            <h1 className="mt-2 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian">{t.llega}</p>
            <p className="mt-3 max-w-[64ch] text-pretty text-base leading-[1.5] text-charcoal" data-dato="anuncios-us-2026-12-08">
              {t.dato}{' '}
              <Link href={t.datoLiga.href} className={ligaCls}>
                {t.datoLiga.label}
              </Link>
            </p>
            <figure className="mt-5 max-w-[64ch] border-y border-hair py-3" data-vista="hero">
              <figcaption className="mono-label text-graphite">{t.vistaH}</figcaption>
              <p className="mt-1.5 text-base leading-[1.5] text-obsidian">
                <span className="font-semibold">{t.duenoH}:</span> {chat[0].pregunta}
              </p>
              <p className="mt-1.5 text-pretty text-base leading-[1.5] text-obsidian">
                <span className="font-semibold">{t.agenteH}:</span> {chat[0].respuesta}
              </p>
            </figure>
            <div className="mt-4 max-w-[72ch] border-y border-hair py-3">
              <p className="tabular-nums">
                <a href={INCLUIDO_PLANES.href} className={`${ligaCls} block text-body`}>
                  {INCLUIDO_PLANES[lang]}
                </a>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href="#pedir" className="btn-fill">
                  {t.boton}
                </a>
                <a href="#herramienta" className="liga text-base">
                  {t.probarLiga}
                </a>
              </div>
              <p className="mt-3 text-base text-charcoal">{t.sinPorcentaje}</p>
            </div>
          </div>
        </section>

        {/* 1 · Herramienta gratis */}
        <section id="herramienta" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="herramienta-h" data-seccion="herramienta">
          <div className={contCls}>
            <h2 id="herramienta-h" className={h2Cls}>
              {t.herrTitulo}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.herrIntro}</p>
            <PreparadorAnuncios lang={lang} />
            <p className="mt-4 max-w-[72ch] text-base leading-[1.5] text-obsidian">{t.herrNota}</p>
            <h3 className={`${h3Cls} mt-8`}>{t.comoBajarH}</h3>
            <ul className="mt-3 divide-y divide-hair border-y border-hair">
              {t.comoBajar.map((x) => (
                <li key={x.plataforma} className="py-3 text-base leading-[1.5]">
                  <span className="font-semibold text-obsidian">{x.plataforma}:</span> <span className="text-charcoal">{x.paso}</span>{' '}
                  <a href={x.liga} className={ligaCls} rel="noopener" target="_blank">
                    {x.ligaTexto}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[72ch] text-base">
              {t.soloInforme.antes}{' '}
              <Link href={t.soloInforme.href} className="liga">
                {t.soloInforme.label}
              </Link>
            </p>
            <p className="mt-3 max-w-[72ch] text-base">{en ? 'Want someone to prepare your posts every week?' : '¿Quieres que alguien te prepare tus publicaciones cada semana?'} <Link href={en ? '/en/small-business-marketing-plan' : '/plan-de-marketing'} className="liga">{en ? 'Marketing Plan and Content Agent' : 'Agente de marketing y contenido'}</Link></p>
          </div>
        </section>

        {/* 2 · Qué hace cada semana */}
        <section className="py-10 sm:py-12" aria-labelledby="semana-h" data-seccion="semana">
          <div className={contCls}>
            <h2 id="semana-h" className={h2Cls}>
              {t.semanaH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.semana.map((x, i) => (
                <li key={x} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base leading-[1.5] text-obsidian">{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3 · Por qué un agente (zoom out) y por qué ahora */}
        <section className="py-10 sm:py-12" aria-labelledby="porque-h" data-seccion="por-que">
          <div className={contCls}>
            <h2 id="porque-h" className={h2Cls}>
              {t.porQueH}
            </h2>
            {t.frases.map((f) => (
              <p key={f} className="mt-3 text-sub font-semibold text-obsidian" data-frase="">
                {f}
              </p>
            ))}
            <p className="mt-4 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">{t.porQue}</p>
            <h3 className={`${h3Cls} mt-8`}>{t.ahoraH}</h3>
            <p className="mt-2 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">{t.ahora}</p>
            <p className="mt-4 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">
              {t.seguridad}{' '}
              <Link href={t.seguridadLiga.href} className={ligaCls}>
                {t.seguridadLiga.label}
              </Link>
            </p>
          </div>
        </section>

        {/* 4 · Muestra: salida del mismo código, sobre un negocio inventado */}
        <section id="muestra" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="muestra-h" data-seccion="muestra">
          <div className={contCls} data-muestra="">
            <p className="mono-label text-graphite">{t.muestraRotulo}</p>
            <h2 id="muestra-h" className={`${h2Cls} mt-2`}>
              {t.muestraH(muestra.negocio, muestra.ciudad)}
            </h2>
            <p className="mt-2 text-base text-charcoal">{muestra.periodo[lang]}</p>

            <div className="mt-6 max-w-[72ch]">
              <Chat turnos={chat} lang={lang} />
            </div>

            <h3 className={`${h3Cls} mt-10`}>{t.informeH}</h3>
            {informe.por_moneda.map((x) => (
              <p key={x.moneda} className="mt-3 text-body leading-[1.5] tabular-nums text-obsidian">
                {t.gastoMuestra(dinero(x.gasto, x.moneda), dinero(x.gasto_sin_resultado, x.moneda))}
              </p>
            ))}
            {informe.alertas.length > 0 && (
              <>
                <p className="mono-label mt-6 text-graphite">{t.avisosH}</p>
                <ul className="mt-2 divide-y divide-hair border-y border-hair">
                  {informe.alertas.map((a) => (
                    <li key={a.es} className="py-2.5 text-base leading-[1.5] text-obsidian">
                      {a[lang]}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mono-label mt-6 text-graphite">{t.cambiosH}</p>
            <div className="mt-2">
              <BorradorAnuncios borrador={borradorMuestra} lang={lang} />
            </div>
            {informe.revision && (
              <>
                <p className="mono-label mt-6 text-graphite">{t.revisionH}</p>
                <ul className="mt-2 divide-y divide-hair border-y border-hair">
                  <li className="py-2.5 text-base leading-[1.5] text-obsidian">{informe.revision.ubicacion[lang]}</li>
                  <li className="py-2.5 text-base leading-[1.5] text-obsidian">{informe.revision.accesos[lang]}</li>
                </ul>
              </>
            )}
            <p className="mt-4 max-w-[72ch] text-base leading-[1.5] text-stone">{t.muestraNota}</p>
          </div>
        </section>

        {/* 5 · Cómo se entrega */}
        <section className="py-10 sm:py-12" aria-labelledby="entrega-h" data-seccion="entrega">
          <div className={contCls}>
            <h2 id="entrega-h" className={h2Cls}>
              {t.entregaH}
            </h2>
            <p className="mt-3 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">{t.entrega}</p>
            <ul className="mt-4 grid gap-1">
              {t.entregaLigas.map((x) => (
                <li key={x.href} className="text-base leading-[1.5]">
                  <a href={x.href} className={ligaCls} rel="noopener" target="_blank">
                    {x.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6 · Contexto: lo que hoy se paga por esto */}
        <section className="py-10 sm:py-12" aria-labelledby="contexto-h" data-seccion="contexto">
          <div className={contCls}>
            <h2 id="contexto-h" className={h2Cls}>
              {t.contextoH}
            </h2>
            <ul className="mt-6 divide-y divide-hair border-y border-hair">
              {t.contexto.map((x) => (
                <li key={x.href} className="py-3.5 text-base leading-[1.5] text-charcoal">
                  {x.texto}{' '}
                  <a href={x.href} className={ligaCls} rel="noopener" target="_blank">
                    {x.fuente}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-[72ch] text-pretty text-body font-semibold leading-[1.5] text-obsidian">{t.contextoCierre}</p>
          </div>
        </section>

        {/* 7 · Te lo dejamos funcionando + candados */}
        <section className="py-10 sm:py-12" aria-labelledby="funciona-h" data-seccion="funcionando">
          <div className={contCls}>
            <h2 id="funciona-h" className={h2Cls}>
              {t.funcionaH}
            </h2>
            {t.funciona.map((x) => (
              <p key={x} className="mt-3 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">
                {x}
              </p>
            ))}
            <ul className="mt-6 divide-y divide-hair border-y border-hair" data-candados="">
              {t.candados.map((x) => (
                <li key={x} className="py-2.5 text-base leading-[1.5] text-obsidian">
                  <span aria-hidden className="mr-2">
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8 · Pedir */}
        <section id="pedir" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="pedir-h" data-seccion="pedir">
          <div className={contCls}>
            <h2 id="pedir-h" className={h2Cls}>
              {t.pedirH}
            </h2>
            <p className="mt-3 tabular-nums">
              <a href={INCLUIDO_PLANES.href} className={`${ligaCls} text-body`}>
                {INCLUIDO_PLANES[lang]}
              </a>
            </p>
            <h3 className={`${h3Cls} mt-8`}>{t.comoH}</h3>
            <ol className="mt-3 divide-y divide-hair border-y border-hair">
              {t.como.map(([h, d], i) => (
                <li key={h} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                  <span className="mono-label tabular-nums text-graphite">{i + 1}</span>
                  <span>
                    <span className="block text-base font-medium text-obsidian">{h}</span>
                    <span className="block text-base leading-[1.5] text-charcoal">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <FormularioAgenteAnuncios lang={lang} />
            </div>
            <p className="mt-8 text-base text-stone">
              <Link href={t.otra} className="liga">
                {t.otraLabel} →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

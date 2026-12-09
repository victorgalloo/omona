import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { FormularioPlanMarketing, GeneradorPlanMarketing } from '@/components/site/GeneradorPlanMarketing';
import { ImagenPieza, PlanSemanas, TarjetaPieza } from '@/components/site/PiezasMarketing';
import { EN_PATH, ES_PATH, T, type Lang } from '@/components/site/planMarketingTextos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID } from '@/lib/entidad';
import type { Pieza, Piezas, Plan } from '@/lib/planMarketing';
import { INCLUIDO_PLANES } from '@/lib/portada';
import muestra from '../../../data/plan-marketing/muestra.json';

/**
 * Producto p-023 «Agente de marketing y contenido» / «Marketing Plan and Content Agent» (gerencia de producto). Sin
 * precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes); sin Offer en el
 * JSON-LD. Pareja ES/EN con hreflang recíproco: /plan-de-marketing ↔ /en/small-business-marketing-plan. Textos en
 * planMarketingTextos.ts. Herramienta en el navegador (GeneradorPlanMarketing, 0 tokens) sobre el lector del
 * investigador (/api/investigar → `datos`). La muestra es data/plan-marketing/muestra.json, salida de
 * ~/.hermes/omona/pmf/entrega/p-023/agente.py muestra: no se escribe a mano.
 * ORDEN DE SECCIONES (pitch): héroe → herramienta → cada semana → por qué ahora → muestra → visto bueno → contexto →
 * funcionando → pedir. Molde: AgenteAnuncios.tsx (p-022).
 */

export { ES_PATH, EN_PATH };

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const h3Cls = 'text-sub font-semibold text-obsidian';
const contCls = 'mx-auto w-full max-w-[1080px] px-6 lg:px-12';

type Lado = { asunto: string; plan: Plan; piezas: Piezas };

export function planMarketingMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: t.title,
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

export function PlanMarketingPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const lado = muestra[lang] as unknown as Lado;
  const neg = muestra.negocio;
  const semana1 = lado.plan.semanas[0];
  const pubsLunes: Pieza[] = semana1.publicaciones.map((p) => ({
    tipo: 'publicacion',
    red: p.red,
    titular: p.titular,
    texto: p.texto,
    salioDe: p.salioDe,
    sello: lado.piezas.piezas[0]?.sello || '',
  }));
  const correoMes = lado.piezas.piezas.find((p) => p.tipo === 'correo');
  const vista = lado.piezas.piezas.find((p) => p.tipo === 'publicacion');

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      // Sin PERSON: su `worksFor` nombra una palabra que el encargo prohíbe en estas dos páginas.
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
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
        serviceType: en ? 'Small business marketing plan and social media content' : 'Plan de marketing y contenido para redes sociales',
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
        {/* 1 · Héroe: rótulo → h1 (tensión) → cifra → para quién → qué te llega → vista → precio → un botón. */}
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12" data-seccion="heroe">
          <div className={contCls}>
            <p className="mono-label text-graphite">{t.rotulo}</p>
            <h1 className="mt-2 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
            <p className="mt-3 max-w-[64ch] text-pretty text-base leading-[1.5] text-charcoal" data-dato="godaddy-2025-01">
              {t.dato}{' '}
              <a href={t.datoLiga.href} className={ligaCls} rel="noopener" target="_blank">
                {t.datoLiga.label}
              </a>
            </p>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            <p className="mt-2 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian">{t.llega}</p>
            {vista && (
              <figure className="mt-4 flex max-w-[64ch] items-center gap-3 border-y border-hair py-3" data-vista="hero">
                <div className="w-[84px] shrink-0">
                  <ImagenPieza titular={vista.titular || ''} negocio={neg.nombre} ciudad={neg.ciudad} />
                </div>
                <figcaption className="min-w-0">
                  <span className="mono-label block text-graphite">
                    {t.vistaH} · {vista.red}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-base leading-[1.4] text-obsidian">{vista.texto}</span>
                </figcaption>
              </figure>
            )}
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
              <p className="mt-3 text-base text-charcoal">{t.lema}</p>
            </div>
          </div>
        </section>

        {/* 2 · Herramienta gratis: pon tu sitio */}
        <section id="herramienta" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="herramienta-h" data-seccion="herramienta">
          <div className={contCls}>
            <h2 id="herramienta-h" className={h2Cls}>
              {t.herrTitulo}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.herrIntro}</p>
            <GeneradorPlanMarketing lang={lang} />
          </div>
        </section>

        {/* 3 · Qué te prepara cada semana */}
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
            <h3 className={`${h3Cls} mt-8`}>{t.otrosH}</h3>
            <ul className="mt-3 grid gap-1.5">
              {t.otros.map((o) => (
                <li key={o.antes} className="text-base leading-[1.5] text-charcoal">
                  {o.antes}{' '}
                  {o.ligas.map((l, i) => (
                    <span key={l.href}>
                      {i > 0 && ' · '}
                      <Link href={l.href} className="liga">
                        {l.label}
                      </Link>
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 · Por qué ahora (zoom out) */}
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
          </div>
        </section>

        {/* 5 · Muestra: salida del mismo código, sobre un negocio inventado */}
        <section id="muestra" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="muestra-h" data-seccion="muestra">
          <div className={contCls} data-muestra="">
            <p className="mono-label text-graphite">{t.muestraRotulo}</p>
            <h2 id="muestra-h" className={`${h2Cls} mt-2`}>
              {t.muestraH(neg.nombre, neg.ciudad)}
            </h2>

            <h3 className={`${h3Cls} mt-8`}>{t.lunesH}</h3>
            <p className="mt-2 text-base leading-[1.5] text-obsidian">
              <span className="font-semibold">{t.asuntoH}:</span> {lado.asunto}
            </p>
            <p className="mono-label mt-4 text-graphite">{t.pubsH}</p>
            <div className="mt-2 grid gap-4 md:grid-cols-2">
              {pubsLunes.map((p, i) => (
                <TarjetaPieza key={`${semana1.publicaciones[i].fecha}-${i}`} pieza={p} negocio={neg.nombre} ciudad={neg.ciudad} lang={lang} />
              ))}
            </div>

            {correoMes && (
              <>
                <h3 className={`${h3Cls} mt-10`}>{t.mesH}</h3>
                <div className="mt-3 max-w-[72ch]">
                  <TarjetaPieza pieza={correoMes} negocio={neg.nombre} ciudad={neg.ciudad} lang={lang} />
                </div>
              </>
            )}
            {lado.piezas.nota && (
              <>
                <h3 className={`${h3Cls} mt-10`}>{t.notaH}</h3>
                <div className="mt-3 max-w-[72ch]">
                  <TarjetaPieza pieza={lado.piezas.nota} negocio={neg.nombre} ciudad={neg.ciudad} lang={lang} />
                </div>
              </>
            )}

            <h3 className={`${h3Cls} mt-10`}>{t.gen.planH}</h3>
            <div className="mt-3">
              <PlanSemanas plan={lado.plan} lang={lang} />
            </div>
            <p className="mt-4 max-w-[72ch] text-base leading-[1.5] text-stone">{t.muestraNota}</p>
          </div>
        </section>

        {/* 6 · El visto bueno, dicho con verdad */}
        <section className="py-10 sm:py-12" aria-labelledby="visto-h" data-seccion="visto-bueno">
          <div className={contCls}>
            <h2 id="visto-h" className={h2Cls}>
              {t.vistoH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.visto.map((x, i) => (
                <li key={x} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                  <span className="mono-label tabular-nums text-graphite">{i + 1}</span>
                  <span className="text-base leading-[1.5] text-obsidian">{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7 · Contexto: lo que hoy se paga por esto */}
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

        {/* 8 · Te lo dejamos funcionando + candados */}
        <section className="py-10 sm:py-12" aria-labelledby="funciona-h" data-seccion="funcionando">
          <div className={contCls}>
            <h2 id="funciona-h" className={h2Cls}>
              {t.funcionaH}
            </h2>
            <p className="mt-3 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">{t.funciona.join(' ')}</p>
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

        {/* 9 · Pedir */}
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
              <FormularioPlanMarketing lang={lang} />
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

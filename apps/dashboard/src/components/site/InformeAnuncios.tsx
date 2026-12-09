import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { FormularioAnuncios, LectorAnuncios } from '@/components/site/LectorAnuncios';
import { ResultadoAnuncios } from '@/components/site/ResultadoAnuncios';
import { ES_PATH, EN_PATH, FUENTES, PRECIO, T, type Lang } from '@/components/site/informeAnunciosTextos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { dinero, juntar, leer, nombreNivel, nombrePlataforma } from '@/lib/informeAnuncios';
import muestra from '../../../data/informe-anuncios/muestra.json';

/**
 * Producto p-021 «Informe de tus anuncios» / «Ad Spend Report» (gerencia de producto, carril SEO/GEO).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /informe-de-anuncios ↔ /en/google-ads-audit. Textos en informeAnunciosTextos.ts.
 * Herramienta en el navegador (LectorAnuncios, 0 tokens) y muestra pintada aquí en el servidor con el MISMO código
 * (leer/juntar sobre muestra.archivos → ResultadoAnuncios). El fragmento pagado sale de muestra.informe, la salida de
 * ~/.hermes/omona/pmf/entrega/p-021/generar.py: no se escribe a mano.
 * ORDEN DE SECCIONES (lo lee el medidor del pitch): héroe → herramienta → por qué ahora → muestra → contexto →
 * qué incluye → precio y solicitud → planes → preguntas. Molde: ResenaYelp.tsx (p-014).
 */

export { ES_PATH, EN_PATH, PRECIO };

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const h3Cls = 'text-sub font-semibold text-obsidian';
const preCls = 'whitespace-pre-wrap [overflow-wrap:anywhere] text-base leading-[1.5] text-obsidian';
const thCls = 'py-3 pr-6 font-semibold text-base';
const tdCls = 'py-3 pr-6 align-top';
const contCls = 'mx-auto w-full max-w-[1080px] px-6 lg:px-12';

type NivelLib = Parameters<typeof nombreNivel>[0];

export function informeAnunciosMetadata(lang: Lang): Metadata {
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

export function InformeAnunciosPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;

  // La muestra gratis: el mismo código que corre la herramienta, sobre los mismos archivos.
  const lecturas = muestra.archivos.map((a) => ({ archivo: a.archivo, lectura: leer(a.texto) }));
  const junto = juntar(lecturas.map((x) => x.lectura));
  const informe = muestra.informe;
  const deCada100 = junto.por_moneda[0]?.sin_resultado_de_cada_100 ?? 0;
  const negativas = [...informe.negativas.en, ...informe.negativas.es].join('\n');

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
        mainEntity: { '@id': `${url}#service` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: t.rotulo,
        description: t.desc,
        provider: { '@id': ORG_ID },
        availableLanguage: ['es', 'en'],
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Mexico' },
        ],
        url,
        offers: {
          '@type': 'Offer',
          price: '79',
          priceCurrency: 'USD',
          url: `${url}#pedir`,
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: en ? 'en-US' : 'es-US',
        mainEntity: t.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        {/* a. Héroe: rótulo → h1 (tensión) → respuesta con su fuente → tensión → UNA cifra propia → dos botones. Sin precio. */}
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          <div className={contCls}>
            <p className="mono-label text-graphite">{t.rotulo}</p>
            <h1 className="mt-2 max-w-[28ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
            <p className="mt-4 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian">
              {t.respuesta}{' '}
              <a href={FUENTES.meta_precio} className={ligaCls} rel="noopener" target="_blank">
                {t.respuestaFuente}
              </a>
            </p>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian" data-dato="anuncios-us-2026-12-08">
              {t.dato}
            </p>
            <p className="mt-1 max-w-[64ch] text-base leading-[1.5] text-stone">{t.datoNota}</p>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian">{t.tension}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#herramienta" className="btn-fill">
                {t.botonHerramienta}
              </a>
              <a href="#pedir" className="btn-ghost">
                {t.boton}
              </a>
            </div>
          </div>
        </section>

        {/* b. Herramienta */}
        <section id="herramienta" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="herramienta-h">
          <div className={contCls}>
            <h2 id="herramienta-h" className={h2Cls}>
              {t.herrTitulo}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.herrIntro}</p>
            <LectorAnuncios lang={lang} />
            <details className="mt-8 border-y border-hair">
              <summary className="cursor-pointer py-3 text-base font-semibold text-obsidian">{t.comoExportar}</summary>
              <ul className="divide-y divide-hair border-t border-hair">
                {t.exportar.map((x) => (
                  <li key={x.plataforma} className="py-3 text-base leading-[1.5]">
                    <p className="font-semibold text-obsidian">{x.plataforma}</p>
                    <p className="mt-1 text-charcoal">
                      {x.paso}{' '}
                      <a href={x.liga} className={ligaCls} rel="noopener" target="_blank">
                        {x.ligaTexto}
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </details>
            <p className="mt-4 max-w-[72ch] text-base leading-[1.5] text-charcoal">{t.xlsx}</p>
            <ul className="mt-3 grid gap-1">
              {t.candadosHerr.map((x) => (
                <li key={x} className="text-base leading-[1.5] text-obsidian">
                  <span aria-hidden className="mr-2">
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* c. Por qué ahora */}
        <section className="py-10 sm:py-12" aria-labelledby="ahora">
          <div className={contCls}>
            <h2 id="ahora" className={h2Cls}>
              {t.ahoraTitulo}
            </h2>
            {t.ahora.map((p) => (
              <p key={p} className="mt-3 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* d. Muestra: lo gratis (mismo bloque que la herramienta) y un fragmento del informe pagado */}
        <section id="muestra" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="muestra-h">
          <div className={contCls}>
            <h2 id="muestra-h" className={h2Cls}>
              {t.muestraTitulo}
            </h2>
            <p className="mt-2 text-base text-charcoal">
              <span className="mono-label mr-2 text-graphite">{t.muestraRotulo}</span>
              {t.muestraNegocio(muestra.negocio, muestra.ciudad, muestra.periodo[lang])}
            </p>

            <div className="mt-8" data-muestra="gratis">
              <p className="mono-label border-b border-hair pb-2 text-graphite">{t.muestraGratis}</p>
              <div className="mt-4">
                <ResultadoAnuncios lecturas={lecturas} junto={junto} lang={lang} />
              </div>
            </div>

            <div className="mt-12" data-muestra="pagado">
              <p className="mono-label border-b border-hair pb-2 text-graphite">{t.muestraPagado}</p>

              <h3 className={`${h3Cls} mt-6`}>{t.porPlataforma}</h3>
              <div className="mt-3 overflow-x-auto border-y border-hair">
                <table className="w-full min-w-[560px] border-collapse text-left text-base tabular-nums">
                  <thead>
                    <tr className="border-b border-hair text-graphite">
                      {t.colsPlataforma.map((c) => (
                        <th key={c} className={thCls}>
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hair text-obsidian">
                    {informe.por_plataforma.map((p) => (
                      <tr key={`${p.plataforma}-${p.nivel}`}>
                        <td className={tdCls}>
                          {nombrePlataforma(p.plataforma, lang)} · {nombreNivel(p.nivel as NivelLib, p.plataforma, lang)}
                        </td>
                        <td className={tdCls}>{dinero(p.gasto, p.moneda)}</td>
                        <td className={tdCls}>{dinero(p.gasto_sin_resultado, p.moneda)}</td>
                        <td className={tdCls}>{p.sin_resultado_de_cada_100}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className={`${h3Cls} mt-8`}>{t.cambiosTitulo}</h3>
              <div className="mt-3 overflow-x-auto border-y border-hair">
                <table className="w-full min-w-[560px] border-collapse text-left text-base">
                  <thead>
                    <tr className="border-b border-hair text-graphite">
                      {t.colsCambios.map((c) => (
                        <th key={c} className={thCls}>
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hair text-obsidian">
                    {informe.cambios.slice(0, 5).map((c) => (
                      <tr key={c.orden}>
                        <td className={`${tdCls} tabular-nums`}>{c.orden}</td>
                        <td className={`${tdCls} leading-[1.5]`}>{c[lang]}</td>
                        <td className={`${tdCls} whitespace-nowrap tabular-nums`}>{dinero(c.gasto, c.moneda)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className={`${h3Cls} mt-8`}>{t.negativasTitulo}</h3>
              <pre className={`${preCls} mt-3 border-y border-hair py-3 font-mono`}>{negativas}</pre>
              <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-charcoal">{t.negativasNota}</p>
            </div>
          </div>
        </section>

        {/* e. Contexto: la cifra sale de la muestra, no se escribe */}
        <section className="py-10 sm:py-12">
          <div className={contCls}>
            <p className="max-w-[72ch] text-pretty text-body leading-[1.5] text-obsidian" data-contexto="muestra">
              {t.contexto(deCada100)}
            </p>
            <p className="mt-3 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal" data-contexto="precios">
              {t.contextoPrecio}{' '}
              <a href={FUENTES.revision_escrita} className={ligaCls} rel="noopener" target="_blank">
                {t.contextoPrecioFuente}
              </a>
            </p>
          </div>
        </section>

        {/* f. Qué incluye */}
        <section className="py-10 sm:py-12" aria-labelledby="incluye">
          <div className={contCls}>
            <h2 id="incluye" className={h2Cls}>
              {t.incluyeTitulo}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.incluye.map((n, i) => (
                <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base leading-[1.5] text-obsidian">{n}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* g. Precio y solicitud */}
        <section id="pedir" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="pedir-h">
          <div className={contCls}>
            <h2 id="pedir-h" className={h2Cls}>
              {t.precioTitulo}
            </h2>
            <p className="mt-3 text-titular-chico font-semibold leading-none tabular-nums text-obsidian sm:text-titular">{PRECIO[lang]}</p>
            <p className="mt-2 text-base text-charcoal">{t.precioLinea}</p>
            <ul className="mt-4 divide-y divide-hair border-y border-hair">
              {t.candados.map((x) => (
                <li key={x} className="py-2.5 text-base leading-[1.5] text-obsidian">
                  <span aria-hidden className="mr-2">
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <h3 className={`${h3Cls} mt-10`}>{t.formTitulo}</h3>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.formIntro}</p>
            <FormularioAnuncios lang={lang} />
            <p className="mt-6 max-w-[72ch] text-base">{en ? 'Want someone to review it every week?' : '¿Quieres que alguien lo revise cada semana?'} <Link href={en ? '/en/ai-marketing-agent' : '/agente-de-anuncios'} className="liga">{en ? 'AI Ads Agent' : 'Agente de anuncios'}</Link></p>
            <p className="mt-3 max-w-[72ch] text-base">{en ? 'Want someone to prepare your posts every week?' : '¿Quieres que alguien te prepare tus publicaciones cada semana?'} <Link href={en ? '/en/small-business-marketing-plan' : '/plan-de-marketing'} className="liga">{en ? 'Marketing Plan and Content Agent' : 'Agente de marketing y contenido'}</Link></p>
          </div>
        </section>

        {/* h. Planes */}
        <section className="py-10 sm:py-12" aria-labelledby="planes-h">
          <div className={contCls}>
            <h2 id="planes-h" className={h2Cls}>
              {t.planesTitulo}
            </h2>
            <p className="mt-2 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.planes}</p>
            <p className="mt-3">
              <Link href="/#planes" className="liga text-base">
                {t.planesLiga} →
              </Link>
            </p>
          </div>
        </section>

        {/* i. Preguntas (la misma lista va en el FAQPage del JSON-LD) */}
        <section className="py-10 sm:py-12" aria-labelledby="faq">
          <div className={contCls}>
            <h2 id="faq" className={h2Cls}>
              {t.faqTitulo}
            </h2>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faq.map(({ q, a }) => (
                <div key={q} className="py-4">
                  <h3 className="text-body font-semibold text-obsidian">{q}</h3>
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">{a}</p>
                </div>
              ))}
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

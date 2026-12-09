import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { AlarmaTienda } from '@/components/site/AlarmaTienda';
import { ResultadoAlarma } from '@/components/site/ResultadoAlarma';
import { EN_PATH, ES_PATH, FUENTES, PRECIO, T, type Lang } from '@/components/site/vigilanciaTiendaTextos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import type { Alarma } from '@/lib/alarma/focos';
import muestraJson from '../../../data/alarma-tienda/muestra.json';

/**
 * Producto p-020 «Vigilancia de tu tienda» (pedido directo de Victor, 8-dic-2026: «Sigamos en sacar un producto de Ciber
 * seguridad para e-commerce»). Gerencia de producto, carril a2. Nombre, promesa y precio: ~/.hermes/omona/pmf/productos.json.
 * Pareja ES (es-MX) ↔ EN con hreflang: /seguridad-tienda-en-linea ↔ /en/ecommerce-security.
 * Orden del pitch: tensión (h1) → cifra propia con su muestra → por qué ahora (Hot Sale 2027) → la Alarma (herramienta,
 * POST /api/alarma, 0 tokens) → muestra real (salida de armarAlarma, data/alarma-tienda/muestra.json) → escala → precio →
 * solicitud (FormularioInteres, casilla autorizacion, cupo 5). Entrega: ~/.hermes/omona/pmf/entrega/p-020/.
 */

export { ES_PATH, EN_PATH, PRECIO };

const MUESTRA = muestraJson as unknown as { es: Alarma; en: Alarma };
const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

export function vigilanciaTiendaMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: {
      canonical: url,
      languages: { 'es-MX': `${BASE}${ES_PATH}`, es: `${BASE}${ES_PATH}`, en: `${BASE}${EN_PATH}`, 'x-default': `${BASE}${ES_PATH}` },
    },
    openGraph: { title: t.title, description: t.desc, url, type: 'website', siteName: 'Omona', locale: lang === 'es' ? 'es_MX' : 'en_US', alternateLocale: lang === 'es' ? ['en_US'] : ['es_MX'] },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

export function VigilanciaTiendaPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLang = en ? 'en' : 'es-MX';
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
      PERSON,
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: t.title, description: t.desc, inLanguage: inLang, isPartOf: { '@id': `${BASE}/#website` }, publisher: { '@id': ORG_ID } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: inLang, mainEntity: t.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };

  return (
    <div lang={inLang} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-8 pb-2 sm:pt-16 sm:pb-4">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="text-body font-semibold text-obsidian sm:text-sub">{t.rotulo}</p>
            <h1 className="mt-2 max-w-[28ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
            <p className="mt-4 max-w-[68ch] text-pretty text-body leading-[1.5] text-obsidian" data-dato="tiendas-2026-12-08">
              {t.dato}
            </p>
            <p className="mt-3 max-w-[68ch] text-pretty text-body leading-[1.5] text-charcoal">
              {t.ahora}{' '}
              <a href={FUENTES.hot_sale} className={ligaCls} rel="noopener" target="_blank">
                {t.ahoraFuente}
              </a>
            </p>
          </div>
        </section>

        <AlarmaTienda lang={lang}>
          <section className="py-10 sm:py-12" aria-labelledby="muestra">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>
              <figure className="mt-6 max-w-[820px] border-y border-hair" data-muestra="alarma">
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraCap}</figcaption>
                <div className="pt-4">
                  <ResultadoAlarma a={MUESTRA[lang]} lang={lang} />
                </div>
              </figure>
            </div>
          </section>

          <section className="py-10 sm:py-12" aria-labelledby="escala">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <h2 id="escala" className={h2Cls}>
                {t.escalaH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.escalaSub}</p>
              <table className="mt-6 w-full max-w-[820px] border-y border-hair text-left">
                <tbody className="divide-y divide-hair">
                  {t.escala.map(([n, x]) => (
                    <tr key={x}>
                      <th scope="row" className="w-[9rem] py-3 pr-4 align-top text-body font-semibold tabular-nums text-obsidian">
                        {n}
                      </th>
                      <td className="py-3 text-base leading-[1.5] text-charcoal">{x}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 max-w-[72ch] text-base leading-[1.5] text-charcoal">
                {t.escalaMx}{' '}
                <a href={FUENTES.dmarc_mexico} className={ligaCls} rel="noopener" target="_blank">
                  {t.faqLiga}
                </a>
              </p>
            </div>
          </section>

          <section className="py-10 sm:py-12" aria-labelledby="vigilancia" id="vigilancia-de-tu-tienda">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <p className="text-body font-semibold text-obsidian">{t.vigNombre}</p>
              <h2 id="vigilancia" className={`${h2Cls} mt-1`}>
                {t.vigH}
              </h2>
              <p className="mt-3 max-w-[72ch] text-pretty text-body leading-[1.5] text-obsidian">{t.vigResultado}</p>
              <p className="mt-2 max-w-[72ch] text-pretty text-base leading-[1.5] text-charcoal">{t.vigPara}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-hair py-4">
                <p className="tabular-nums">
                  <span className="text-titular-chico font-semibold leading-none text-obsidian">{`MXN ${PRECIO}`}</span>
                  <span className="mono-label ml-2 text-grafito">{t.precioLbl}</span>
                </p>
                <a href="#pedir" className="btn-fill">
                  {t.pedir}
                </a>
                <span className="text-base text-charcoal">{t.cupo}</span>
              </div>
              <h3 className="mt-8 text-body font-semibold text-obsidian">{t.incluyeH}</h3>
              <ol className="mt-3 max-w-[820px] divide-y divide-hair border-y border-hair">
                {t.incluye.map((n, i) => (
                  <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base leading-[1.5] text-obsidian">{n}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 max-w-[72ch] text-pretty text-base leading-[1.5] text-charcoal">{t.agentes}</p>
              <p className="mt-3 max-w-[72ch] text-pretty text-base leading-[1.5] text-charcoal" data-contexto="precios">
                {t.contexto} {en ? 'Sources:' : 'Fuentes:'}{' '}
                <a href={FUENTES.kalnet} className={ligaCls} rel="noopener" target="_blank">
                  Kalnet
                </a>
                ,{' '}
                <a href={FUENTES.autorys} className={ligaCls} rel="noopener" target="_blank">
                  Autorys
                </a>
                ,{' '}
                <a href={FUENTES.inspector} className={ligaCls} rel="noopener" target="_blank">
                  InspectorHacker
                </a>
                .
              </p>
              <div className="mt-8 grid gap-10 lg:grid-cols-2">
                <div>
                  <h3 className="text-body font-semibold text-obsidian">{t.comoH}</h3>
                  <ol className="mt-3 divide-y divide-hair border-y border-hair">
                    {t.como.map(([n, h, d]) => (
                      <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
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
                  <h3 className="text-body font-semibold text-obsidian">{t.noH}</h3>
                  <ul className="mt-3 divide-y divide-hair border-y border-hair">
                    {t.no.map((x) => (
                      <li key={x} className="py-3.5 text-base leading-[1.5] text-charcoal">
                        <span aria-hidden className="mr-2 text-graphite">
                          –
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </AlarmaTienda>

        <section className="py-10 sm:py-12" aria-labelledby="faq">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq" className={h2Cls}>
              {t.faqH}
            </h2>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faq.map(({ q, a, fuente }) => (
                <div key={q} className="py-4">
                  <h3 className="text-body font-semibold text-obsidian">{q}</h3>
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">
                    {a}
                    {fuente && (
                      <>
                        {' '}
                        <a href={FUENTES[fuente]} className={ligaCls} rel="noopener" target="_blank">
                          {t.faqLiga}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-base">
              {t.otros.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="liga">
                    {o.label} →
                  </Link>
                </li>
              ))}
              <li>
                <Link href={t.otro.href} className="liga" hrefLang={en ? 'es-MX' : 'en'}>
                  {t.otro.label}
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

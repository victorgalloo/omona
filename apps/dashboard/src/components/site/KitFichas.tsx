import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, PLATAFORMAS, REGLAS, type Plataforma } from '@/lib/kitFichas';
import { EN_PATH, ES_PATH, PRECIO, T, type Lang } from '@/components/site/kitFichasTextos';

/**
 * Producto p-005 «Kit de fichas en Bing Places, Apple Maps y Yelp» (gerencia de producto). Nombre, promesa y precio:
 * ~/.hermes/omona/pmf/productos.json. Pareja ES/EN con hreflang recíproco: /kit-fichas-bing-apple-yelp ↔
 * /en/bing-places-listing-kit. Solo página de servidor (sin herramienta en el navegador); llamado = solicitud a
 * /api/interes (p-005). Muestra y reglas = data/kit-fichas/{muestra,reglas}.json, salida real de
 * ~/.hermes/omona/pmf/entrega/p-005/generar.py: nada de la muestra se escribe a mano aquí. Sin Offer en JSON-LD
 * mientras no haya cobro.
 */

const PRODUCTO = 'p-005';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const h3Cls = 'text-body font-semibold text-obsidian';
const preCls = 'whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]';

const giros = Object.entries(REGLAS.giros);

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre del negocio', tipo: 'texto', placeholder: 'Plomería Hernández', requerido: true },
    {
      name: 'direccion',
      label: 'Dirección (calle y número, ciudad, estado y código postal)',
      tipo: 'texto',
      placeholder: '1234 W Commerce St Ste 5, San Antonio, TX 78207',
      requerido: true,
    },
    { name: 'telefono', label: 'Teléfono del negocio', tipo: 'texto', placeholder: '(210) 555-0147', requerido: true },
    { name: 'horario', label: 'Horario', tipo: 'texto', placeholder: 'lun a vie 8:00 a 18:00; sáb 9:00 a 13:00', requerido: true },
    { name: 'giro', label: 'Giro', tipo: 'opcion', opciones: giros.map(([v, g]) => ({ v, l: g.es })) },
    {
      name: 'idiomas',
      label: 'Idiomas',
      tipo: 'opcion',
      opciones: [
        { v: 'es_en', l: 'Español e inglés' },
        { v: 'es', l: 'Español' },
        { v: 'en', l: 'Inglés' },
      ],
    },
    { name: 'web', label: 'Sitio web (si tienes)', tipo: 'texto', placeholder: 'plomeriahernandez.com' },
    { name: 'servicios', label: 'Lo que más haces (opcional)', tipo: 'texto', placeholder: 'destape de drenajes y calentadores de agua' },
  ],
  en: [
    { name: 'negocio', label: 'Business name', tipo: 'texto', placeholder: 'Plomería Hernández', requerido: true },
    {
      name: 'direccion',
      label: 'Address (street and number, city, state and ZIP code)',
      tipo: 'texto',
      placeholder: '1234 W Commerce St Ste 5, San Antonio, TX 78207',
      requerido: true,
    },
    { name: 'telefono', label: 'Business phone', tipo: 'texto', placeholder: '(210) 555-0147', requerido: true },
    { name: 'horario', label: 'Hours', tipo: 'texto', placeholder: 'Mon–Fri 8 am–6 pm; Sat 9 am–1 pm', requerido: true },
    { name: 'giro', label: 'Type of business', tipo: 'opcion', opciones: giros.map(([v, g]) => ({ v, l: g.en })) },
    {
      name: 'idiomas',
      label: 'Languages',
      tipo: 'opcion',
      opciones: [
        { v: 'es_en', l: 'English and Spanish' },
        { v: 'es', l: 'Spanish' },
        { v: 'en', l: 'English' },
      ],
    },
    { name: 'web', label: 'Website (if you have one)', tipo: 'texto', placeholder: 'plomeriahernandez.com' },
    { name: 'servicios', label: 'What you do most (optional)', tipo: 'texto', placeholder: 'drain cleaning and water heaters' },
  ],
};

/**
 * Categoría por plataforma. En español sale tal cual de MUESTRA.categorias; en inglés se arma con los mismos datos
 * del giro (palabra a buscar y nombre exacto en Yelp), no con el texto fijo del ejemplo.
 */
function categoria(p: Plataforma, lang: Lang): string {
  if (lang === 'es') return MUESTRA.categorias[p];
  const { buscar, yelp, en } = MUESTRA.giro;
  const nombre = yelp ?? en;
  if (p === 'yelp') return yelp ? `“${yelp}” (exact name in Yelp’s public list)` : `pick the closest one to “${en}” in Yelp’s list`;
  if (p === 'chatgpt') return `OpenAI doesn’t publish its category list: if asked, use “${nombre}”`;
  return `type “${buscar ?? en}” in the category search and pick the closest one to what you do`;
}

export function kitFichasMetadata(lang: Lang): Metadata {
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

export function KitFichasPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const orden: Lang[] = en ? ['en', 'es'] : ['es', 'en'];
  const acerca = MUESTRA.descripciones.apple[lang];
  const H = MUESTRA.horario;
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
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: en ? 'en-US' : 'es-MX',
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  const filas: [string, ReactNode][] = [
    [t.fila.nombre, MUESTRA.negocio],
    [t.fila.direccion, MUESTRA.direccion.completa],
    [
      t.fila.telefono,
      <>
        {MUESTRA.telefono} <span className="text-graphite">({t.fila.telIntl})</span> · {MUESTRA.telefono_bonito}
      </>,
    ],
    [t.fila.sitio, MUESTRA.sitio],
    [t.fila.giro, MUESTRA.giro[lang]],
    [t.fila.idiomas, MUESTRA.idiomas[lang]],
    [
      t.fila.horario,
      <>
        {orden.map((i) => (
          <span key={i} lang={i} className="block">
            {i === 'es' ? H.maestra_es : H.maestra_en}
          </span>
        ))}
      </>,
    ],
  ];

  const horarioDe = (p: Plataforma) => {
    if (p === 'bing')
      return (
        <pre lang="en" className={`mt-1.5 ${preCls}`}>
          {`${H.bing.join('\n')}\n${t.cerrado}${H.bing_cerrado.join(', ')}`}
        </pre>
      );
    if (p === 'yelp')
      return (
        <table lang="en" className="mt-1.5 text-body tabular-nums text-obsidian">
          <thead>
            <tr>
              <th scope="col" className="mono-label pr-6 text-left text-graphite">
                {t.dia}
              </th>
              <th scope="col" className="mono-label pr-6 text-left text-graphite">
                {t.abre}
              </th>
              <th scope="col" className="mono-label text-left text-graphite">
                {t.cierra}
              </th>
            </tr>
          </thead>
          <tbody>
            {H.yelp.map(([dia, turnos]) =>
              turnos.length === 0 ? (
                <tr key={dia}>
                  <td className="pr-6">{dia}</td>
                  <td colSpan={2}>{t.closed}</td>
                </tr>
              ) : (
                turnos.map(([abre, cierra], k) => (
                  <tr key={`${dia}-${k}`}>
                    <td className="pr-6">{k === 0 ? dia : ''}</td>
                    <td className="pr-6">{abre}</td>
                    <td>{cierra}</td>
                  </tr>
                ))
              ),
            )}
          </tbody>
        </table>
      );
    return (
      <pre lang="en" className={`mt-1.5 ${preCls}`}>
        {p === 'apple' ? H.apple : H.chatgpt}
      </pre>
    );
  };

  return (
    <div lang={en ? 'en-US' : 'es-MX'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          {/* Orden del pitch en el HTML: nombre → h1 → tensión con la cifra → por qué ahora → muestra → precio. En móvil
              el precio sube antes de la muestra (order) para quedar arriba del pliegue de 390×844. */}
          <div className="mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-6 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:px-12">
            <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
              <p className="mono-label text-graphite">{t.nombre}</p>
              <h1 className="mt-3 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
              <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.tension}</p>
            </div>
            <p className="max-w-[62ch] text-pretty text-sub leading-[1.38] text-obsidian max-lg:order-3 lg:col-start-1 lg:row-start-2">{t.zoom}</p>
            <figure className="min-w-0 self-start border-y border-hair max-lg:order-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-1">
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraHeroCap}</figcaption>
              <div className="py-3">
                <p className="mono-label text-graphite">{t.telLbl}</p>
                <p className="mt-1 text-body leading-[1.5] text-obsidian tabular-nums">{MUESTRA.telefono}</p>
              </div>
              <div className="border-t border-hair py-3">
                <p className="mono-label text-graphite">{t.dirLbl}</p>
                <p className="mt-1 text-body leading-[1.5] text-obsidian">{MUESTRA.direccion.completa}</p>
              </div>
              <div className="border-t border-hair py-3">
                <p className="mono-label text-graphite">{t.horBingLbl}</p>
                <pre lang="en" className={`mt-1.5 ${preCls}`}>
                  {`${H.bing.slice(0, 2).join('\n')}\n…`}
                </pre>
              </div>
              <div className="border-t border-hair py-3">
                <p className="mono-label text-graphite">{t.acercaLbl(acerca.caracteres, acerca.limite ?? 0)}</p>
                <pre lang={lang} className={`mt-1.5 ${preCls}`}>
                  {acerca.texto}
                </pre>
              </div>
              <p className="border-t border-hair py-2">
                <a href="#muestra" className="liga text-base">
                  {t.muestraHeroMas}
                </a>
              </p>
            </figure>
            <div className="max-lg:order-2 lg:col-start-1 lg:row-start-3">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
                <p className="tabular-nums">
                  <span className="mono-label block text-graphite">{t.nombre}</span>
                  <span className="text-titular-chico font-semibold leading-none text-obsidian">USD {PRECIO}</span>
                  <span className="mono-label ml-2 text-grafito">{t.precio}</span>
                </p>
                <p className="w-full text-base leading-[1.5] text-charcoal">{t.llega}</p>
                <a href="#pedir" className="btn-fill">
                  {t.pedir}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="para-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="para-h" className={h2Cls}>
              {t.paraH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.para}</p>

            <div className="pt-14">
              <h2 className={h2Cls}>{t.traeH}</h2>
              <ol className="mt-6 divide-y divide-hair border-y border-hair">
                {t.trae.map((x, i) => (
                  <li key={x} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base leading-[1.5] text-obsidian">{x}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-14">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>

              <figure className="mt-6 min-w-0 border-y border-hair" data-muestra="ficha-maestra">
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.maestraH}</figcaption>
                <dl className="divide-y divide-hair">
                  {filas.map(([k, v]) => (
                    <div key={k} className="grid gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                      <dt className="mono-label text-graphite">{k}</dt>
                      <dd className="text-base leading-[1.5] text-obsidian [overflow-wrap:anywhere]">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-hair py-2 text-base leading-[1.5] text-charcoal">
                  {t.antes}
                  <span lang="es">
                    {MUESTRA.entrada.direccion} · {MUESTRA.entrada.telefono} · {MUESTRA.entrada.horario}
                  </span>
                </p>
              </figure>

              <h3 className={`mt-10 ${h3Cls}`}>{t.horarioH}</h3>
              <ul className="mt-3 divide-y divide-hair border-y border-hair" data-muestra="horario">
                {PLATAFORMAS.map((p) => {
                  const r = REGLAS.plataformas[p];
                  return (
                    <li key={p} className="grid gap-x-8 gap-y-3 py-3.5 lg:grid-cols-2">
                      <div className="min-w-0">
                        <p className="mono-label text-graphite">{r.nombre}</p>
                        {horarioDe(p)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-base leading-[1.5] text-charcoal">{r.horario[lang]}</p>
                        <p className="mt-1.5">
                          <a href={r.fuente} className="liga text-base" rel="noopener">
                            {t.regla}
                          </a>
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <h3 className={`mt-10 ${h3Cls}`}>{t.descH}</h3>
              <ol className="mt-3 divide-y divide-hair border-y border-hair" data-muestra="descripciones">
                {PLATAFORMAS.map((p) => {
                  const r = REGLAS.plataformas[p];
                  const extra = r.reglas_texto ?? r.nota;
                  return (
                    <li key={p} className="py-3.5" data-plataforma={p}>
                      <p className="mono-label text-graphite">
                        {r.nombre} · {r.campo_descripcion[lang]}
                      </p>
                      <div className="mt-2 grid gap-x-8 gap-y-4 lg:grid-cols-2">
                        {orden.map((i) => {
                          const d = MUESTRA.descripciones[p][i];
                          return (
                            <div key={i} className="min-w-0">
                              <p className="mono-label text-graphite">{i === 'es' ? t.lblEs : t.lblEn}</p>
                              <pre lang={i} className={`mt-1 ${preCls}`}>
                                {d.texto}
                              </pre>
                              <p className="mono-label mt-1.5 tabular-nums text-graphite">{t.conteo(d.caracteres, d.limite)}</p>
                            </div>
                          );
                        })}
                      </div>
                      {extra && <p className="mt-3 text-base leading-[1.5] text-charcoal">{extra[lang]}</p>}
                      <p className="mt-1.5">
                        <a href={r.fuente} className="liga text-base" rel="noopener">
                          {t.fuente}
                        </a>
                      </p>
                    </li>
                  );
                })}
              </ol>

              <h3 className={`mt-10 ${h3Cls}`}>{t.catH}</h3>
              <ul className="mt-3 divide-y divide-hair border-y border-hair" data-muestra="categorias">
                {PLATAFORMAS.map((p) => (
                  <li key={p} className="grid gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)]">
                    <span className="mono-label text-graphite">{REGLAS.plataformas[p].nombre}</span>
                    <span className="text-base leading-[1.5] text-obsidian">{categoria(p, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-10 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.escala}</p>

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
              <div>
                <h2 className={h2Cls}>{t.comoH}</h2>
                <ol className="mt-6 divide-y divide-hair border-y border-hair">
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

            <section id="pedir" className="scroll-mt-20 pt-14" aria-labelledby="pedir-h">
              <h2 id="pedir-h" className={h2Cls}>
                {t.pedirH}
              </h2>
              <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.pedirSub}</p>
              <FormularioInteres lang={lang} producto={PRODUCTO} ruta={t.path} campos={CAMPOS[lang]} boton={t.pedir} pago={{ usd: PRECIO }} />
            </section>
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
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">{a}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-base text-stone">
              <Link href={t.otro.href} className="liga">
                {t.otro.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.siguiente.href} className="liga">
                {t.siguiente.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              {en ? 'Moving or changing your name?' : '¿Te vas a mudar o cambias de nombre?'}{' '}
              <Link href={en ? '/en/change-business-address-on-google' : '/cambiar-direccion-negocio-google'} className="liga">
                {en ? 'Google Business Address Change Kit' : 'Kit para cambiar la dirección en Google'}
              </Link>{' '}
              (USD 49).
            </p>
            <p className="mt-3 text-base text-stone">{t.yelp}</p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

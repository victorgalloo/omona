import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { RevisionBookkeeping } from '@/components/site/RevisionBookkeeping';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, dinero, fechaCorta } from '@/lib/bookkeeping';
import { EN_PATH, ES_PATH, GIRO_EN, PRECIO, T, type Lang } from '@/components/site/bookkeepingTextos';

/**
 * Producto p-016 «Contabilidad mensual en español para tu negocio» / «Monthly Bookkeeping in Spanish» (gerencia de
 * producto). USD 250 al mes, sin pago en la página: el llamado es una solicitud a /api/interes (p-016).
 * Pareja ES/EN con hreflang recíproco: /bookkeeping-en-espanol ↔ /en/monthly-bookkeeping-services.
 * Revisión gratis en el navegador (0 tokens) con data/bookkeeping/reglas.json. Muestra = data/bookkeeping/muestra.json,
 * salida real de ~/.hermes/omona/pmf/entrega/p-016/reporte.py muestra. Sin Offer en JSON-LD (como el molde p-011).
 * Molde: AgenteMantenimiento.tsx.
 */

const PRODUCTO = 'p-016';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const h3Cls = 'text-body font-semibold text-obsidian';
const thCls = 'py-2 pr-4 text-left font-normal mono-label text-graphite';
const tdCls = 'py-2 pr-4 align-top text-base leading-[1.45] text-charcoal [overflow-wrap:anywhere]';
const numCls = 'py-2 text-right align-top text-base tabular-nums whitespace-nowrap text-obsidian';

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre del negocio', tipo: 'texto', placeholder: 'Jardines del Bayou LLC', requerido: true },
    {
      name: 'giro',
      label: 'Giro',
      tipo: 'opcion',
      opciones: [
        { v: 'construccion', l: 'Construcción' },
        { v: 'limpieza', l: 'Limpieza' },
        { v: 'jardineria', l: 'Jardinería' },
        { v: 'restaurante', l: 'Restaurante' },
        { v: 'transporte', l: 'Transporte' },
        { v: 'servicios', l: 'Servicios' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    { name: 'estado', label: 'Estado de EE. UU.', tipo: 'texto', placeholder: 'Texas' },
    {
      name: 'tipo',
      label: '¿Cómo está registrado tu negocio?',
      tipo: 'opcion',
      opciones: [
        { v: 'llc', l: 'LLC (compañía registrada)' },
        { v: 'por_mi_cuenta', l: 'Por mi cuenta' },
        { v: 's_corp', l: 'S-corp' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'movimientos',
      label: 'Movimientos al mes en banco y tarjeta',
      tipo: 'opcion',
      opciones: [
        { v: 'menos_50', l: 'Menos de 50' },
        { v: '50_150', l: 'De 50 a 150' },
        { v: 'mas_150', l: 'Más de 150' },
      ],
    },
    {
      name: 'libros',
      label: '¿Cómo llevas tus libros hoy?',
      tipo: 'opcion',
      opciones: [
        { v: 'no_llevo', l: 'No los llevo' },
        { v: 'hoja', l: 'Hoja de cálculo' },
        { v: 'quickbooks', l: 'QuickBooks' },
        { v: 'preparador', l: 'Mi preparador, una vez al año' },
      ],
    },
    {
      name: 'atraso',
      label: '¿Qué tan al día estás?',
      tipo: 'opcion',
      opciones: [
        { v: 'al_dia', l: 'Al día' },
        { v: '1_3', l: 'De 1 a 3 meses atrasado' },
        { v: '4_12', l: 'De 4 a 12 meses atrasado' },
        { v: 'mas_ano', l: 'Más de un año' },
      ],
    },
    {
      name: 'idioma',
      label: '¿En qué idioma quieres tu reporte?',
      tipo: 'opcion',
      opciones: [
        { v: 'es', l: 'Español' },
        { v: 'es_en', l: 'Español e inglés' },
        { v: 'en', l: 'Inglés' },
      ],
    },
    { name: 'whatsapp', label: 'Tu WhatsApp', tipo: 'texto', placeholder: '713 555 0100' },
  ],
  en: [
    { name: 'negocio', label: 'Business name', tipo: 'texto', placeholder: 'Bayou Gardens LLC', requerido: true },
    {
      name: 'giro',
      label: 'Type of business',
      tipo: 'opcion',
      opciones: [
        { v: 'construccion', l: 'Construction' },
        { v: 'limpieza', l: 'Cleaning' },
        { v: 'jardineria', l: 'Landscaping' },
        { v: 'restaurante', l: 'Restaurant' },
        { v: 'transporte', l: 'Trucking and transportation' },
        { v: 'servicios', l: 'Services' },
        { v: 'otro', l: 'Other' },
      ],
    },
    { name: 'estado', label: 'US state', tipo: 'texto', placeholder: 'Texas' },
    {
      name: 'tipo',
      label: 'How is your business set up?',
      tipo: 'opcion',
      opciones: [
        { v: 'llc', l: 'LLC (registered company)' },
        { v: 'por_mi_cuenta', l: 'On my own (sole proprietor)' },
        { v: 's_corp', l: 'S-corp' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'movimientos',
      label: 'Bank and card transactions a month',
      tipo: 'opcion',
      opciones: [
        { v: 'menos_50', l: 'Fewer than 50' },
        { v: '50_150', l: '50 to 150' },
        { v: 'mas_150', l: 'More than 150' },
      ],
    },
    {
      name: 'libros',
      label: 'How do you keep your books today?',
      tipo: 'opcion',
      opciones: [
        { v: 'no_llevo', l: 'I don’t keep them' },
        { v: 'hoja', l: 'Spreadsheet' },
        { v: 'quickbooks', l: 'QuickBooks' },
        { v: 'preparador', l: 'My tax preparer, once a year' },
      ],
    },
    {
      name: 'atraso',
      label: 'How up to date are you?',
      tipo: 'opcion',
      opciones: [
        { v: 'al_dia', l: 'Up to date' },
        { v: '1_3', l: '1 to 3 months behind' },
        { v: '4_12', l: '4 to 12 months behind' },
        { v: 'mas_ano', l: 'More than a year' },
      ],
    },
    {
      name: 'idioma',
      label: 'Which language do you want your report in?',
      tipo: 'opcion',
      opciones: [
        { v: 'es', l: 'Spanish' },
        { v: 'es_en', l: 'Spanish and English' },
        { v: 'en', l: 'English' },
      ],
    },
    { name: 'whatsapp', label: 'Your WhatsApp', tipo: 'texto', placeholder: '+1 713 555 0100' },
  ],
};

export function bookkeepingMetadata(lang: Lang): Metadata {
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
      locale: lang === 'es' ? 'es_US' : 'en_US',
      alternateLocale: lang === 'es' ? ['es_MX', 'en_US'] : ['es_US', 'es_MX'],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

export function BookkeepingPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const M = MUESTRA;
  const r = M.resultados;
  const mes = en ? M.mes_en : M.mes_es;
  const bancos = M.conciliacion.filter((c) => c.tipo === 'banco').length;
  const tarjetas = M.conciliacion.filter((c) => c.tipo === 'tarjeta').length;
  const giro = en ? GIRO_EN[M.giro] || M.giro : M.giro;
  const explicacion = en ? M.explicacion_en : M.explicacion_es;
  const filasConc = [
    [t.saldoInicial, 'saldo_inicial'],
    [t.entradas, 'entradas'],
    [t.salidas, 'salidas'],
    [t.saldoCalculado, 'saldo_calculado'],
    [t.saldoEstado, 'saldo_estado'],
  ] as const;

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
        name: t.nombre,
        description: t.desc,
        serviceType: en ? 'Monthly bookkeeping services in Spanish' : 'Bookkeeping en español',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'US' },
        availableLanguage: ['es', 'en'],
        url,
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
          {/* Orden del pitch: nombre → h1 (tensión) → UNA cifra con fuente → para quién y qué llega → un renglón de la
              muestra → precio y un botón. Todo arriba del pliegue de 390×844. */}
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="mono-label text-graphite">{t.nombre}</p>
            <h1 className="mt-3 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
            <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal" data-dato="census-2023">
              {t.cifra}
            </p>
            <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            <figure className="mt-4 max-w-[62ch] border-y border-hair py-2.5" data-vista="hero">
              <p className="text-pretty text-base leading-[1.5] text-obsidian tabular-nums">
                {t.vista(mes, dinero(r.total_ingresos), dinero(r.total_gastos), dinero(r.ganancia))}
              </p>
            </figure>
            <div className="mt-5 flex max-w-[72ch] flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
              <p className="tabular-nums">
                <span className="text-titular-chico font-semibold leading-none text-obsidian">USD {PRECIO}</span>
                <span className="mono-label ml-2 text-grafito">{t.precioLbl}</span>
              </p>
              <a href="#pedir" className="btn-fill">
                {t.pedir}
              </a>
              <p className="text-base text-charcoal">{t.cupo}</p>
            </div>
          </div>
        </section>

        <section id="revision" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="revision-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="revision-h" className={h2Cls}>
              {t.revH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.revSub}</p>
            <RevisionBookkeeping lang={lang} ruta={t.path} />

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
              <div>
                <h2 className={h2Cls}>{t.recibesH}</h2>
                <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.recibesIntro}</p>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.recibes.map((x) => (
                    <li key={x} className="py-3.5 text-base leading-[1.55] text-charcoal">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className={h2Cls}>{t.quienH}</h2>
                <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.quien}</p>
                <h2 className={`${h2Cls} pt-10`}>{t.cercaH}</h2>
                <p className="mt-3 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.cerca}</p>
              </div>
            </div>

            <div className="pt-14">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">
                {t.muestraRotulo(M.negocio, giro, M.ciudad, mes, M.movimientos, bancos, tarjetas)}
              </p>
              <figure className="mt-6 min-w-0 max-w-[72ch] border-y border-hair" data-muestra={M.mes}>
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">
                  {M.negocio} · {M.ciudad} · {mes}
                </figcaption>

                <div className="pt-4" data-seccion="explicacion">
                  <h3 className={h3Cls}>{t.explicH}</h3>
                  <div className="mt-2 space-y-2">
                    {explicacion.map((x) => (
                      <p key={x} className="text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                        {x}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="pt-6" data-seccion="resultados">
                  <h3 className={h3Cls}>{t.resultadosH}</h3>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full border-y border-hair">
                      <thead className="border-b border-hair">
                        <tr>
                          <th scope="col" className={thCls}>
                            {t.concepto}
                          </th>
                          <th scope="col" className={`${thCls} pr-0 text-right`}>
                            {t.monto}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hair">
                        <tr>
                          <th scope="rowgroup" colSpan={2} className={`${h3Cls} py-2 text-left`}>
                            {t.ingresos}
                          </th>
                        </tr>
                        {r.ingresos.map((x) => (
                          <tr key={x.categoria}>
                            <td className={tdCls}>{x[lang]}</td>
                            <td className={numCls}>{dinero(x.monto)}</td>
                          </tr>
                        ))}
                        <tr>
                          <td className={`${tdCls} font-semibold text-obsidian`}>{t.totalIngresos}</td>
                          <td className={`${numCls} font-semibold`}>{dinero(r.total_ingresos)}</td>
                        </tr>
                        <tr>
                          <th scope="rowgroup" colSpan={2} className={`${h3Cls} py-2 text-left`}>
                            {t.gastos}
                          </th>
                        </tr>
                        {r.gastos.map((x) => (
                          <tr key={x.categoria}>
                            <td className={tdCls}>{x[lang]}</td>
                            <td className={numCls}>{dinero('-' + x.monto)}</td>
                          </tr>
                        ))}
                        <tr>
                          <td className={`${tdCls} font-semibold text-obsidian`}>{t.totalGastos}</td>
                          <td className={`${numCls} font-semibold`}>{dinero('-' + r.total_gastos)}</td>
                        </tr>
                        <tr>
                          <td className={`${tdCls} font-semibold text-obsidian`}>{t.ganancia}</td>
                          <td className={`${numCls} font-semibold`}>{dinero(r.ganancia)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pt-6" data-seccion="conciliacion">
                  <h3 className={h3Cls}>{t.conciliacionH}</h3>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full border-y border-hair">
                      <thead className="border-b border-hair">
                        <tr>
                          <td className={thCls} />
                          {M.conciliacion.map((c) => (
                            <th key={c.cuenta} scope="col" className={`${thCls} text-right [overflow-wrap:anywhere] last:pr-0`}>
                              {c[lang]}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hair">
                        {filasConc.map(([lbl, k]) => (
                          <tr key={k}>
                            <th scope="row" className={`${tdCls} text-left font-normal`}>
                              {lbl}
                            </th>
                            {M.conciliacion.map((c) => (
                              <td key={c.cuenta} className={`${numCls} pl-2`}>
                                {dinero(c[k])}
                              </td>
                            ))}
                          </tr>
                        ))}
                        <tr>
                          <th scope="row" className={`${tdCls} text-left font-semibold text-obsidian`}>
                            {t.cuadraLbl}
                          </th>
                          {M.conciliacion.map((c) => (
                            <td key={c.cuenta} className={`${numCls} pl-2 font-semibold`} data-cuadra={c.cuadra ? 'si' : 'no'}>
                              {c.cuadra ? t.cuadra : t.noCuadra}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pt-6" data-seccion="balance">
                  <h3 className={h3Cls}>{t.balanceH}</h3>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full border-y border-hair">
                      <tbody className="divide-y divide-hair">
                        <tr>
                          <th scope="row" className={`${tdCls} text-left font-normal`}>
                            {t.banco}
                          </th>
                          <td className={numCls}>{dinero(M.balance.banco)}</td>
                        </tr>
                        <tr>
                          <th scope="row" className={`${tdCls} text-left font-normal`}>
                            {t.deuda}
                          </th>
                          <td className={numCls}>{dinero(M.balance.deuda_tarjeta)}</td>
                        </tr>
                        <tr>
                          <th scope="row" className={`${tdCls} text-left font-semibold text-obsidian`}>
                            {t.neto}
                          </th>
                          <td className={`${numCls} font-semibold`}>{dinero(M.balance.neto)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pt-6" data-seccion="dudas">
                  <h3 className={h3Cls}>
                    {t.dudasH} ({M.dudas.length})
                  </h3>
                  <ol className="mt-2 divide-y divide-hair border-y border-hair">
                    {M.dudas.map((d) => (
                      <li key={d.fecha + d.descripcion} className="py-3.5">
                        <p className="mono-label text-graphite [overflow-wrap:anywhere]">
                          {fechaCorta(d.fecha, lang)} · {d.descripcion} · <span className="tabular-nums">{dinero(d.monto)}</span>
                        </p>
                        <p className="mt-1.5 text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                          {en ? d.pregunta_en : d.pregunta_es}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="py-3 text-body leading-[1.5] text-charcoal">{t.pie}</p>
              </figure>
            </div>

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
              <div>
                <h2 className={h2Cls}>{t.ahoraH}</h2>
                <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.ahora}</p>
                <p className="mt-3">
                  <a href="#como" className="liga text-base">
                    {t.ahoraLiga} ↓
                  </a>
                </p>
              </div>
              <div>
                <h2 className={h2Cls}>{t.contextoH}</h2>
                <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.contextoSub}</p>
                <ul className="mt-6 divide-y divide-hair border-y border-hair" data-contexto="precios">
                  {t.contexto.map((x, i) => (
                    <li key={i} className="py-3.5 text-base leading-[1.55] text-charcoal">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-14">
              <h2 className={h2Cls}>{t.noH}</h2>
              <ul className="mt-6 max-w-[72ch] divide-y divide-hair border-y border-hair" data-candados>
                {t.no.map((x) => (
                  <li key={x} className="py-3.5 text-body font-semibold text-obsidian">
                    {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
              <div>
                <h2 id="como" className={`${h2Cls} scroll-mt-20`}>
                  {t.comoH}
                </h2>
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
                <h2 className={h2Cls}>{t.limitesH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.limites.map((x) => (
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

            <section id="pedir" className="scroll-mt-20 pt-14" aria-labelledby="pedir-h">
              <h2 id="pedir-h" className={h2Cls}>
                {t.pedirH}
              </h2>
              <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.pedirSub}</p>
              <FormularioInteres lang={lang} producto={PRODUCTO} ruta={t.path} campos={CAMPOS[lang]} boton={t.pedir} />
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
                  <h3 className={h3Cls}>{q}</h3>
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
              <Link href={t.cobranza.href} className="liga">
                {t.cobranza.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.contratistas.href} className="liga">
                {t.contratistas.label} →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

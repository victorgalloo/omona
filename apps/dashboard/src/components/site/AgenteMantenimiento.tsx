import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorContrato } from '@/components/site/GeneradorContrato';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, fechaLarga, sinNumero, type ItemLunes, type Lunes } from '@/lib/mantenimiento';
import { EN_PATH, ES_PATH, T, ligaCls, type Lang } from '@/components/site/agenteMantenimientoTextos';
import { conLigaPlanes } from '@/components/site/incluidoPlanes';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-011 «Agente de contratos de mantenimiento» / «HVAC Maintenance Agreement Agent» (gerencia de producto).
 * Sin precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Pareja ES/EN con hreflang recíproco: /agente-contratos-mantenimiento ↔ /en/hvac-maintenance-agreement.
 * Herramienta gratis en el navegador (0 tokens) con data/agente-mantenimiento/reglas.json; llamado = solicitud a
 * /api/interes (p-011). Muestra = data/agente-mantenimiento/muestra.json, salida real de
 * ~/.hermes/omona/pmf/entrega/p-011/agente.py muestra. Sin Offer en JSON-LD mientras no haya cobro.
 */

const PRODUCTO = 'p-011';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

/** muestra.json trae los «hechos» con su texto en los dos idiomas. */
type LunesReal = Omit<Lunes, 'hechos'> & {
  hechos: { id: string; cliente: string; estado: string; texto_es: string; texto_en: string }[];
};
const LUNES = MUESTRA.lunes as unknown as LunesReal;
const SECCIONES = ['visitas', 'sin_respuesta', 'renovaciones'] as const;

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre del negocio', tipo: 'texto', placeholder: 'Frío Norte Heating & Air', requerido: true },
    {
      name: 'giro',
      label: 'Giro',
      tipo: 'opcion',
      opciones: [
        { v: 'hvac', l: 'Aire acondicionado y calefacción' },
        { v: 'albercas', l: 'Albercas' },
        { v: 'jardineria', l: 'Jardinería' },
        { v: 'plagas', l: 'Control de plagas' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'clientes_plan',
      label: '¿Cuántos clientes con plan tienes?',
      tipo: 'opcion',
      opciones: [
        { v: '1-50', l: 'De 1 a 50' },
        { v: '51-200', l: 'De 51 a 200' },
        { v: '200+', l: 'Más de 200' },
      ],
    },
    {
      name: 'donde',
      label: '¿Dónde llevas a tus clientes con plan?',
      tipo: 'opcion',
      opciones: [
        { v: 'excel', l: 'Excel o libreta' },
        { v: 'jobber', l: 'Jobber' },
        { v: 'quickbooks', l: 'QuickBooks' },
        { v: 'housecall', l: 'Housecall Pro' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'idiomas',
      label: 'Idiomas de tus clientes',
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
    { name: 'negocio', label: 'Business name', tipo: 'texto', placeholder: 'Rivera Comfort Heating & Air', requerido: true },
    {
      name: 'giro',
      label: 'Industry',
      tipo: 'opcion',
      opciones: [
        { v: 'hvac', l: 'HVAC (heating and air conditioning)' },
        { v: 'albercas', l: 'Pool service' },
        { v: 'jardineria', l: 'Lawn care and landscaping' },
        { v: 'plagas', l: 'Pest control' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'clientes_plan',
      label: 'How many plan customers do you have?',
      tipo: 'opcion',
      opciones: [
        { v: '1-50', l: '1 to 50' },
        { v: '51-200', l: '51 to 200' },
        { v: '200+', l: 'More than 200' },
      ],
    },
    {
      name: 'donde',
      label: 'Where do you keep your plan customers?',
      tipo: 'opcion',
      opciones: [
        { v: 'excel', l: 'Excel or notebook' },
        { v: 'jobber', l: 'Jobber' },
        { v: 'quickbooks', l: 'QuickBooks' },
        { v: 'housecall', l: 'Housecall Pro' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'idiomas',
      label: 'Your customers’ languages',
      tipo: 'opcion',
      opciones: [
        { v: 'es_en', l: 'English and Spanish' },
        { v: 'en', l: 'English' },
        { v: 'es', l: 'Spanish' },
      ],
    },
    { name: 'whatsapp', label: 'Your WhatsApp', tipo: 'texto', placeholder: '+1 713 555 0100' },
  ],
};

export function agenteMantenimientoMetadata(lang: Lang): Metadata {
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

function Item({ it, lang }: { it: ItemLunes; lang: Lang }) {
  const t = T[lang];
  const cuando = (lang === 'es' ? it.propuesta_es : it.propuesta_en) || (it.renueva ? fechaLarga(it.renueva, lang) : '');
  return (
    <li className="py-3.5" data-item={it.id}>
      <p className="mono-label text-graphite">
        {[it.cliente, lang === 'es' ? it.etiqueta_es : it.etiqueta_en, cuando].filter(Boolean).join(' · ')}
      </p>
      <pre lang={it.idioma} className="mt-1.5 whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
        {it.texto}
      </pre>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <a href={sinNumero(it.liga)} target="_blank" rel="noopener" className="liga text-base">
          {t.abrir}
        </a>
        {it.ics && (
          <a
            href={'data:text/calendar;charset=utf-8,' + encodeURIComponent(it.ics)}
            download={`${it.id}.ics`}
            className="liga text-base"
          >
            {t.ics}
          </a>
        )}
      </p>
    </li>
  );
}

export function AgenteMantenimientoPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  /** Algo que ver antes del precio: un mensaje real de la muestra, en el idioma de la página. */
  const vista = MUESTRA.lunes.visitas.find((x) => x.idioma === lang) || MUESTRA.lunes.visitas[0];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const sec = LUNES.secciones[lang];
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
        serviceType: en ? 'HVAC maintenance agreement agent' : 'Agente de contratos de mantenimiento',
        provider: { '@id': ORG_ID },
        areaServed: [
          { '@type': 'Country', name: 'US' },
          { '@type': 'Country', name: 'MX' },
        ],
        availableLanguage: ['es', 'en'],
        url,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: en ? 'en-US' : 'es-MX',
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-MX'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          {/* Orden del pitch: nombre → h1 (tensión) → para quién y qué llega → cifra con fuente → precio y un botón.
              Todo arriba del pliegue de 390×844. */}
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="mono-label text-graphite">{t.nombre}</p>
            <h1 className="mt-3 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
            <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.cifra}</p>
            {vista ? (
              <figure className="mt-5 max-w-[62ch] border-y border-hair py-3" data-vista="hero">
                <figcaption className="mono-label text-graphite">{t.vistaH}</figcaption>
                <p lang={vista.idioma} className="mt-1.5 text-pretty text-body leading-[1.5] text-obsidian">
                  {vista.texto}
                </p>
              </figure>
            ) : null}
            <div className="mt-6 flex max-w-[72ch] flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
              <p className="tabular-nums">
                <a href={INCLUIDO_PLANES.href} className={`${ligaCls} block text-body`}>
                  {INCLUIDO_PLANES[lang]}
                </a>
              </p>
              <a href="#pedir" className="btn-fill">
                {t.pedir}
              </a>
              <p className="basis-full text-base leading-[1.5] text-charcoal">{t.llave}</p>
            </div>
          </div>
        </section>

        <section id="herramienta" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="herramienta-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="herramienta-h" className={h2Cls}>
              {t.herrH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.herrSub}</p>
            <GeneradorContrato lang={lang} ruta={t.path} />
            <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.escala}</p>

            <div className="pt-14">
              <h2 className={h2Cls}>{t.diaH}</h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.diaIntro}</p>
              <ol className="mt-6 divide-y divide-hair border-y border-hair">
                {t.dia.map(([n, d], i) => (
                  <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_26ch_minmax(0,1fr)]">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base font-medium text-obsidian">{n}</span>
                    <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-14">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>
              <figure className="mt-6 min-w-0 max-w-[72ch] border-y border-hair" data-muestra={LUNES.fecha}>
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">
                  {LUNES.negocio} · {LUNES.ciudad} · {fechaLarga(LUNES.fecha, lang)}
                </figcaption>
                <p className="pt-3 text-body leading-[1.5] text-obsidian">{LUNES.encabezado[lang]}</p>
                {SECCIONES.filter((k) => LUNES[k].length > 0).map((k) => (
                  <div key={k} className="pt-4" data-seccion={k}>
                    <h3 className="text-body font-semibold text-obsidian">{sec[k]}</h3>
                    <ol className="mt-2 divide-y divide-hair border-y border-hair">
                      {LUNES[k].map((it) => (
                        <Item key={it.id} it={it} lang={lang} />
                      ))}
                    </ol>
                  </div>
                ))}
                {LUNES.hechos.length > 0 && (
                  <div className="pt-4" data-seccion="hechos">
                    <h3 className="text-body font-semibold text-obsidian">{sec.hechos}</h3>
                    <ul className="mt-2 divide-y divide-hair border-y border-hair">
                      {LUNES.hechos.map((h) => (
                        <li key={h.id} className="py-3.5 text-body leading-[1.5] text-charcoal">
                          {h.cliente}: {lang === 'es' ? h.texto_es : h.texto_en}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <p className="py-3 text-body leading-[1.5] text-charcoal">{LUNES.pie[lang]}</p>
              </figure>
            </div>

            <div className="grid gap-10 pt-14 lg:grid-cols-2">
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
              <div>
                <h2 className={h2Cls}>{t.candadosH}</h2>
                <ul className="mt-6 divide-y divide-hair border-y border-hair">
                  {t.candados.map((x) => (
                    <li key={x} className="py-3.5 text-body font-semibold text-obsidian">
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
                <p className="mt-3 text-base font-semibold text-obsidian">{t.cupo}</p>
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
              <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{conLigaPlanes(t.pedirSub, ligaCls)}</p>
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
            <p className="mt-3 text-base text-stone">
              <Link href={t.seguimiento.href} className="liga">
                {t.seguimiento.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.citas.href} className="liga">
                {t.citas.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.limpieza.href} className="liga">
                {t.limpieza.label} →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

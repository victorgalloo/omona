import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorOrganizer } from '@/components/site/GeneradorOrganizer';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, SECCIONES, fechaLarga, sinNumero, type ItemManana } from '@/lib/taxes';
import { EN_PATH, ES_PATH, T, ligaCls, type Lang } from '@/components/site/agenteTaxesTextos';
import { conLigaPlanes } from '@/components/site/incluidoPlanes';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-013 «Agente de documentos para hacer taxes» / «Tax Organizer and Missing Documents Agent» (gerencia de producto).
 * Sin precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Pareja ES/EN con hreflang recíproco: /agente-documentos-taxes ↔ /en/tax-organizer-agent.
 * Herramienta gratis en el navegador (0 tokens) con data/agente-documentos-taxes/reglas.json; llamado = solicitud a
 * /api/interes (p-013). Muestra = data/agente-documentos-taxes/muestra.json, salida real del agente (oficina
 * ficticia). Sin Offer en JSON-LD mientras no haya cobro.
 */

const PRODUCTO = 'p-013';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const M = MUESTRA.manana;

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'oficina', label: 'Nombre de tu oficina', tipo: 'texto', placeholder: 'Taxes Garza', requerido: true },
    {
      name: 'credencial',
      label: 'Tu credencial',
      tipo: 'opcion',
      opciones: [
        { v: 'ea', l: 'EA (agente inscrito ante el IRS)' },
        { v: 'cpa', l: 'CPA (contador público certificado)' },
        { v: 'ptin', l: 'Preparador con PTIN (tu número de preparador del IRS)' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'declaraciones',
      label: '¿Cuántas declaraciones haces por temporada?',
      tipo: 'opcion',
      opciones: [
        { v: '<150', l: 'Menos de 150' },
        { v: '150-500', l: 'De 150 a 500' },
        { v: '500+', l: 'Más de 500' },
      ],
    },
    {
      name: 'programa',
      label: '¿Con qué programa de impuestos trabajas?',
      tipo: 'opcion',
      opciones: [
        { v: 'drake', l: 'Drake' },
        { v: 'proseries', l: 'ProSeries' },
        { v: 'taxslayer', l: 'TaxSlayer' },
        { v: 'ultratax', l: 'UltraTax' },
        { v: 'proconnect', l: 'ProConnect' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'como_llegan',
      label: '¿Cómo te llegan los papeles?',
      tipo: 'opcion',
      opciones: [
        { v: 'whatsapp', l: 'WhatsApp' },
        { v: 'correo', l: 'Correo' },
        { v: 'persona', l: 'En persona' },
        { v: 'portal', l: 'Portal' },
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
    { name: 'whatsapp', label: 'WhatsApp de la oficina', tipo: 'texto', placeholder: '713 555 0100' },
  ],
  en: [
    { name: 'oficina', label: 'Your office name', tipo: 'texto', placeholder: 'Garza Tax Services', requerido: true },
    {
      name: 'credencial',
      label: 'Your credential',
      tipo: 'opcion',
      opciones: [
        { v: 'ea', l: 'EA (Enrolled Agent with the IRS)' },
        { v: 'cpa', l: 'CPA (Certified Public Accountant)' },
        { v: 'ptin', l: 'Preparer with a PTIN (your IRS preparer number)' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'declaraciones',
      label: 'How many returns do you file per season?',
      tipo: 'opcion',
      opciones: [
        { v: '<150', l: 'Fewer than 150' },
        { v: '150-500', l: '150 to 500' },
        { v: '500+', l: 'More than 500' },
      ],
    },
    {
      name: 'programa',
      label: 'Which tax software do you use?',
      tipo: 'opcion',
      opciones: [
        { v: 'drake', l: 'Drake' },
        { v: 'proseries', l: 'ProSeries' },
        { v: 'taxslayer', l: 'TaxSlayer' },
        { v: 'ultratax', l: 'UltraTax' },
        { v: 'proconnect', l: 'ProConnect' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'como_llegan',
      label: 'How do papers reach you?',
      tipo: 'opcion',
      opciones: [
        { v: 'whatsapp', l: 'WhatsApp' },
        { v: 'correo', l: 'Email' },
        { v: 'persona', l: 'In person' },
        { v: 'portal', l: 'Portal' },
      ],
    },
    {
      name: 'idiomas',
      label: 'Your clients’ languages',
      tipo: 'opcion',
      opciones: [
        { v: 'es_en', l: 'English and Spanish' },
        { v: 'en', l: 'English' },
        { v: 'es', l: 'Spanish' },
      ],
    },
    { name: 'whatsapp', label: 'Office WhatsApp', tipo: 'texto', placeholder: '+1 713 555 0100' },
  ],
};

export function agenteTaxesMetadata(lang: Lang): Metadata {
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

function Item({ it, lang }: { it: ItemManana; lang: Lang }) {
  const t = T[lang];
  const faltan = lang === 'es' ? it.faltan_es : it.faltan_en;
  return (
    <li className="py-3.5" data-item={it.id}>
      <p className="mono-label text-graphite">
        {[it.cliente, lang === 'es' ? it.papel_es : it.papel_en, t.idioma[it.idioma]].join(' · ')}
      </p>
      {faltan.length > 1 && (
        <p className="mt-1.5 text-base leading-[1.5] text-charcoal">
          {t.tambien}: {faltan.slice(1).join(', ')}
        </p>
      )}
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
        {it.irs && (
          <a href={it.irs} target="_blank" rel="noopener" className="liga text-base">
            {t.irs}
          </a>
        )}
      </p>
    </li>
  );
}

export function AgenteTaxesPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  /** Algo que ver junto al botón: el mensaje real de Carlos Ruiz (le falta el 1099-R de su pensión). */
  const vista = M.falta[0];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const sec = M.secciones[lang];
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
        serviceType: en ? 'Tax organizer and missing documents agent' : 'Agente de documentos para hacer taxes',
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'Country', name: 'US' }],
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
          {/* Orden del pitch: nombre → h1 (tensión) → para quién y qué llega → cifra con fuente → precio y un botón →
              un mensaje real. El botón queda arriba del pliegue de 390×844. */}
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
            <GeneradorOrganizer lang={lang} ruta={t.path} />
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
              <figure className="mt-6 min-w-0 max-w-[72ch] border-y border-hair" data-muestra={M.fecha}>
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">
                  {M.oficina} · {M.ciudad} · {fechaLarga(M.fecha, lang)}
                </figcaption>
                <p className="pt-3 text-body leading-[1.5] text-obsidian">{M.encabezado[lang]}</p>
                {SECCIONES.filter((k) => M[k].length > 0).map((k) => (
                  <div key={k} className="pt-4" data-seccion={k}>
                    <h3 className="text-body font-semibold text-obsidian">{sec[k]}</h3>
                    <ol className="mt-2 divide-y divide-hair border-y border-hair">
                      {M[k].map((it) => (
                        <Item key={it.id} it={it} lang={lang} />
                      ))}
                    </ol>
                  </div>
                ))}
                <div className="pt-4" data-seccion="hechos">
                  <h3 className="text-body font-semibold text-obsidian">{sec.hechos}</h3>
                  <p className="mt-2 border-y border-hair py-3.5 text-body leading-[1.5] text-charcoal">{M.hechos[lang]}</p>
                </div>
                <p className="py-3 text-body leading-[1.5] text-charcoal">{M.pie[lang]}</p>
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
                <p className="mt-6 max-w-[72ch] text-base leading-[1.55] text-charcoal">{t.guarda}</p>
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
              <Link href={t.cobranza.href} className="liga">
                {t.cobranza.label} →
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
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

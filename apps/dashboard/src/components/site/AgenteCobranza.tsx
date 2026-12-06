import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorCobranza } from '@/components/site/GeneradorCobranza';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, sinNumero, type ItemLista, type Lista } from '@/lib/cobranza';
import { EN_PATH, ES_PATH, T, ligaCls, type Lang } from '@/components/site/agenteCobranzaTextos';
import { conLigaPlanes } from '@/components/site/incluidoPlanes';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-009 «Agente de recordatorio de pago por WhatsApp» / «Invoice Reminder Agent» (gerencia de producto,
 * carril a1). Sin precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Pareja ES/EN con hreflang recíproco: /agente-recordatorio-de-pago ↔ /en/invoice-reminder-agent.
 * Herramienta gratis en el navegador (0 tokens) con data/agente-cobranza/reglas.json; llamado = solicitud a
 * /api/interes (p-009). Muestra = data/agente-cobranza/muestra.json, salida real de
 * ~/.hermes/omona/pmf/entrega/p-009/agente.py muestra. Sin Offer en JSON-LD mientras no haya cobro.
 */

const PRODUCTO = 'p-009';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

/** muestra.json trae encabezado y pie en los dos idiomas y la carta en el item del día 30. */
type ItemReal = ItemLista & { carta?: string | null };
type ListaReal = Omit<Lista, 'encabezado' | 'pie' | 'items'> & {
  encabezado: Record<Lang, string>;
  pie: Record<Lang, string>;
  items: ItemReal[];
};
const NEGOCIOS = MUESTRA.negocios as unknown as ListaReal[];
/** Un mensaje real de la muestra arriba del pliegue (algo que ver antes del precio): ES la refaccionaria, EN el cliente en inglés. */
const VISTA: Record<Lang, string> = {
  es: (NEGOCIOS[0].items.find((x) => x.paso === 'mas7') || NEGOCIOS[0].items[0]).texto.split('\n')[0],
  en: (NEGOCIOS[1].items.find((x) => x.idioma === 'en') || NEGOCIOS[1].items[0]).texto.split('\n')[0],
};

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre del negocio', tipo: 'texto', placeholder: 'Refaccionaria Los Treviño', requerido: true },
    {
      name: 'giro',
      label: 'Giro',
      tipo: 'opcion',
      opciones: [
        { v: 'taller', l: 'Taller' },
        { v: 'refaccionaria', l: 'Refaccionaria o distribuidora' },
        { v: 'oficio', l: 'Oficio (plomería, climas, electricidad…)' },
        { v: 'consultorio', l: 'Consultorio' },
        { v: 'contable', l: 'Despacho contable' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'facturas',
      label: '¿Cuántas facturas abiertas tienes?',
      tipo: 'opcion',
      opciones: [
        { v: '1-20', l: 'De 1 a 20' },
        { v: '21-100', l: 'De 21 a 100' },
        { v: '100+', l: 'Más de 100' },
      ],
    },
    {
      name: 'facturador',
      label: '¿Dónde llevas tus facturas?',
      tipo: 'opcion',
      opciones: [
        { v: 'excel', l: 'Excel o libreta' },
        { v: 'sat', l: 'Sistema de facturas electrónicas' },
        { v: 'quickbooks', l: 'QuickBooks o Jobber' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'pais',
      label: 'País',
      tipo: 'opcion',
      opciones: [
        { v: 'mx', l: 'México' },
        { v: 'us', l: 'Estados Unidos' },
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
    { name: 'whatsapp', label: 'Tu WhatsApp', tipo: 'texto', placeholder: '81 1234 5678' },
  ],
  en: [
    { name: 'negocio', label: 'Business name', tipo: 'texto', placeholder: 'Rivera Comfort Heating & Air', requerido: true },
    {
      name: 'giro',
      label: 'Industry',
      tipo: 'opcion',
      opciones: [
        { v: 'taller', l: 'Auto shop' },
        { v: 'refaccionaria', l: 'Parts store or distributor' },
        { v: 'oficio', l: 'Trade (plumbing, heating and air, electrical…)' },
        { v: 'consultorio', l: 'Clinic or practice' },
        { v: 'contable', l: 'Accounting office' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'facturas',
      label: 'How many open invoices do you have?',
      tipo: 'opcion',
      opciones: [
        { v: '1-20', l: '1 to 20' },
        { v: '21-100', l: '21 to 100' },
        { v: '100+', l: 'More than 100' },
      ],
    },
    {
      name: 'facturador',
      label: 'Where do you keep your invoices?',
      tipo: 'opcion',
      opciones: [
        { v: 'excel', l: 'Excel or notebook' },
        { v: 'quickbooks', l: 'QuickBooks or Jobber' },
        { v: 'sat', l: 'Mexican e-invoicing software' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'pais',
      label: 'Country',
      tipo: 'opcion',
      opciones: [
        { v: 'us', l: 'United States' },
        { v: 'mx', l: 'Mexico' },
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

export function agenteCobranzaMetadata(lang: Lang): Metadata {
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

function Item({ it, i, lang }: { it: ItemReal; i: number; lang: Lang }) {
  const t = T[lang];
  return (
    <li className="py-3.5" data-item={it.folio}>
      <p className="mono-label text-graphite">
        {i}. {it.cliente} · {it.folio} · {it.monto} {it.moneda} · {lang === 'es' ? it.etiqueta_es : it.etiqueta_en}
      </p>
      <pre lang={it.idioma} className="mt-1.5 whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
        {it.texto}
      </pre>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
        <a href={sinNumero(it.liga)} target="_blank" rel="noopener" className="liga text-base">
          {t.abrir}
        </a>
        {it.correo && (
          <a href={it.correo} className="liga text-base">
            {t.correo}
          </a>
        )}
      </p>
      {it.carta && (
        <details className="mt-2">
          <summary className="liga text-base">{t.verCarta}</summary>
          <pre lang={it.idioma} className="mt-2 whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
            {it.carta}
          </pre>
        </details>
      )}
    </li>
  );
}

export function AgenteCobranzaPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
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
        serviceType: en ? 'Invoice reminder agent' : 'Agente de recordatorio de pago',
        provider: { '@id': ORG_ID },
        areaServed: [
          { '@type': 'Country', name: 'MX' },
          { '@type': 'Country', name: 'US' },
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
            <figure className="mt-5 max-w-[62ch] border-y border-hair py-3" data-vista="hero">
              <figcaption className="mono-label text-graphite">{t.vistaH}</figcaption>
              <p lang={lang} className="mt-1.5 text-pretty text-body leading-[1.5] text-obsidian">{VISTA[lang]}</p>
            </figure>
            <div className="mt-6 flex max-w-[72ch] flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
              <p className="tabular-nums">
                <a href={INCLUIDO_PLANES.href} className={`${ligaCls} block text-body`}>
                  {INCLUIDO_PLANES[lang]}
                </a>
              </p>
              <a href="#pedir" className="btn-fill">
                {t.pedir}
              </a>
            </div>
          </div>
        </section>

        <section id="herramienta" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="herramienta-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="herramienta-h" className={h2Cls}>
              {t.herrH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.herrSub}</p>
            <GeneradorCobranza lang={lang} ruta={t.path} />
            <p className="mt-6 max-w-[72ch] text-base">
              <Link href={t.guia.href} className="liga">
                {t.guia.label}
              </Link>
            </p>
            <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.escala}</p>

            <div className="pt-14">
              <h2 className={h2Cls}>{t.diaH}</h2>
              <ol className="mt-6 divide-y divide-hair border-y border-hair">
                {t.dia.map(([n, d], i) => (
                  <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_26ch_minmax(0,1fr)]">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base font-medium text-obsidian">{n}</span>
                    <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-base leading-[1.5] text-charcoal">{t.diaNota}</p>
            </div>

            <div className="pt-14">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>
              {NEGOCIOS.map((neg) => (
                <figure key={neg.negocio} className="mt-6 min-w-0 max-w-[72ch] border-y border-hair" data-muestra={neg.moneda}>
                  <figcaption className="mono-label border-b border-hair py-2 text-graphite">
                    {neg.negocio} · {neg.ciudad} · {neg.moneda} · {neg.fecha}
                  </figcaption>
                  <p className="pt-3 text-body leading-[1.5] text-obsidian">{neg.encabezado[lang]}</p>
                  <ol className="mt-2 divide-y divide-hair border-y border-hair">
                    {neg.items.map((it, i) => (
                      <Item key={it.folio} it={it} i={i + 1} lang={lang} />
                    ))}
                  </ol>
                  {neg.detenidos.length > 0 && (
                    <p className="pt-3 text-body leading-[1.5] text-charcoal">
                      {t.detenidos} {neg.detenidos.map((x) => `${x.cliente} (${x.folio}): ${t.estado[x.estado] || x.texto}`).join(' · ')}.
                    </p>
                  )}
                  <p className="py-3 text-body leading-[1.5] text-charcoal">{neg.pie[lang]}</p>
                </figure>
              ))}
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
                {t.candadosExtra && <p className="mt-3 text-base leading-[1.5] text-charcoal">{t.candadosExtra}</p>}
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
              <Link href={t.taxes.href} className="liga">
                {t.taxes.label} →
              </Link>
            </p>
            <p className="mt-3 text-base text-stone">
              <Link href={t.bookkeeping.href} className="liga">
                {t.bookkeeping.label} →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

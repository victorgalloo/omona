import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorLinkWhatsApp } from '@/components/site/GeneradorLinkWhatsApp';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA } from '@/lib/kitWhatsapp';
import { EN_PATH, ES_PATH, PRECIO, T, type Lang } from '@/components/site/kitWhatsAppTextos';

/**
 * Producto p-004 «Kit de WhatsApp Business bilingüe» (gerencia de producto). Nombre, promesa y precio:
 * ~/.hermes/omona/pmf/productos.json. Pareja ES/EN con hreflang recíproco: /kit-whatsapp-business ↔
 * /en/whatsapp-business-kit. Herramienta gratis en el navegador (0 tokens): link wa.me y su QR; llamado = solicitud
 * a /api/interes (p-004). Muestra = data/kit-whatsapp/muestra.json, salida real de
 * ~/.hermes/omona/pmf/entrega/p-004/generar.py muestra. Sin Offer en JSON-LD mientras no haya cobro.
 */

const PRODUCTO = 'p-004';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const preCls = 'whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]';

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre del negocio', tipo: 'texto', placeholder: 'Limpiezas Morales', requerido: true },
    {
      name: 'oficio',
      label: 'Oficio',
      tipo: 'opcion',
      opciones: [
        { v: 'limpieza', l: 'Limpieza' },
        { v: 'plomeria', l: 'Plomería' },
        { v: 'jardineria', l: 'Jardinería' },
        { v: 'hvac', l: 'Aire acondicionado y calefacción' },
        { v: 'electricidad', l: 'Electricidad' },
        { v: 'salon', l: 'Salón de belleza' },
        { v: 'taller', l: 'Taller mecánico' },
        { v: 'otro', l: 'Otro' },
      ],
    },
    {
      name: 'servicios',
      label: 'Tus servicios con su precio “desde”',
      tipo: 'texto',
      placeholder: 'Limpieza regular desde $90, limpieza profunda desde $160',
      requerido: true,
    },
    { name: 'zona', label: 'Ciudad o zona donde trabajas', tipo: 'texto', placeholder: 'Houston, TX', requerido: true },
    { name: 'horario', label: 'Horario', tipo: 'texto', placeholder: 'lun a sáb de 8:00 a 18:00' },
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
    { name: 'telefono', label: 'WhatsApp del negocio', tipo: 'texto', placeholder: '713 555 0147' },
  ],
  en: [
    { name: 'negocio', label: 'Business name', tipo: 'texto', placeholder: 'Limpiezas Morales', requerido: true },
    {
      name: 'oficio',
      label: 'Trade',
      tipo: 'opcion',
      opciones: [
        { v: 'limpieza', l: 'Cleaning' },
        { v: 'plomeria', l: 'Plumbing' },
        { v: 'jardineria', l: 'Landscaping' },
        { v: 'hvac', l: 'HVAC' },
        { v: 'electricidad', l: 'Electrical' },
        { v: 'salon', l: 'Salon' },
        { v: 'taller', l: 'Auto repair' },
        { v: 'otro', l: 'Other' },
      ],
    },
    {
      name: 'servicios',
      label: 'Your services with their “from” price',
      tipo: 'texto',
      placeholder: 'Regular cleaning from $90, deep cleaning from $160',
      requerido: true,
    },
    { name: 'zona', label: 'City or area you serve', tipo: 'texto', placeholder: 'Houston, TX', requerido: true },
    { name: 'horario', label: 'Hours', tipo: 'texto', placeholder: 'Mon–Sat 8 am–6 pm' },
    {
      name: 'idiomas',
      label: 'Languages',
      tipo: 'opcion',
      opciones: [
        { v: 'es_en', l: 'English and Spanish' },
        { v: 'en', l: 'English' },
        { v: 'es', l: 'Spanish' },
      ],
    },
    { name: 'telefono', label: 'Business WhatsApp number', tipo: 'texto', placeholder: '713 555 0147' },
  ],
};

export function kitWhatsAppMetadata(lang: Lang): Metadata {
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

export function KitWhatsAppPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const hero = MUESTRA.respuestas[0];
  const orden: Lang[] = en ? ['en', 'es'] : ['es', 'en'];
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
                <p className="mono-label text-graphite">{t.clienteEscribe}</p>
                <p className="mt-1 text-body leading-[1.5] text-charcoal" lang={lang}>
                  {t.clienteMsg}
                </p>
              </div>
              <div className="border-t border-hair py-3">
                <p className="mono-label text-graphite">{t.contestas(hero.atajo)}</p>
                <pre lang={lang} className={`mt-1.5 ${preCls}`}>
                  {hero[lang]}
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
                <a href="#generador" className="liga text-base">
                  {t.herrLiga}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="generador" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="generador-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="generador-h" className={h2Cls}>
              {t.herrH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.herrSub}</p>
            <GeneradorLinkWhatsApp lang={lang} ruta={t.path} />
            <p className="mt-6 max-w-[72ch] text-base">
              <Link href={t.guia.href} className="liga">
                {t.guia.label}
              </Link>
            </p>
            <p className="mt-3 max-w-[72ch] text-base text-charcoal">
              {t.plantillasH}{' '}
              {t.plantillas.map((p, i) => (
                <span key={p.href}>
                  {i > 0 ? ' · ' : ''}
                  <Link href={p.href} className="liga">
                    {p.label}
                  </Link>
                </span>
              ))}
            </p>
            <p className="mt-6 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.escala}</p>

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
              <figure className="mt-6 min-w-0 border-y border-hair" data-muestra="kit">
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">
                  {MUESTRA.negocio} · {MUESTRA.zona} · {MUESTRA.numero_bonito}
                </figcaption>
                <p className="mono-label pt-3 text-graphite">{t.respuestasLbl}</p>
                <ol className="mt-2 divide-y divide-hair border-y border-hair">
                  {MUESTRA.respuestas.map((r) => (
                    <li key={r.atajo} className="py-3.5" data-atajo={r.atajo}>
                      <p className="mono-label text-graphite">{r.atajo}</p>
                      <div className="mt-2 grid gap-x-8 gap-y-4 lg:grid-cols-2">
                        {orden.map((i) => (
                          <div key={i} className="min-w-0">
                            <p className="mono-label text-graphite">{i === 'es' ? t.lblEs : t.lblEn}</p>
                            <pre lang={i} className={`mt-1 ${preCls}`}>
                              {r[i]}
                            </pre>
                          </div>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="border-b border-hair py-3.5">
                  <p className="mono-label text-graphite">{t.ausenciaLbl}</p>
                  <div className="mt-2 grid gap-x-8 gap-y-4 lg:grid-cols-2">
                    {orden.map((i) => (
                      <div key={i} className="min-w-0">
                        <p className="mono-label text-graphite">{i === 'es' ? t.lblEs : t.lblEn}</p>
                        <pre lang={i} className={`mt-1 ${preCls}`}>
                          {MUESTRA.ausencia[i]}
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="py-3.5">
                  <p className="mono-label text-graphite">{t.botonLbl}</p>
                  <pre className="mt-2 whitespace-pre-wrap font-mono text-base leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                    <code>{MUESTRA.boton_html}</code>
                  </pre>
                </div>
              </figure>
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
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

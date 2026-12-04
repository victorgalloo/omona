import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { GeneradorKitSeo } from '@/components/site/GeneradorKitSeo';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { MUESTRA, REGLAS } from '@/lib/kitSeo';
import { EN_PATH, ES_PATH, PRECIO, PRODUCTO, T, type Lang } from '@/components/site/kitSeoTextos';

/**
 * Producto p-010 «Kit de SEO para contratistas: páginas por servicio y ciudad» (gerencia de producto). Nombre, promesa
 * y precio: ~/.hermes/omona/pmf/productos.json. Pareja ES/EN con hreflang recíproco: /kit-seo-contratistas ↔
 * /en/roofing-seo-kit. Generador gratis en el navegador (GeneradorKitSeo, 0 tokens) + revisión pasiva de la portada
 * (/api/portada-seo). Llamado = solicitud a /api/interes (p-010). Muestra y reglas = data/kit-seo-contratistas/*.json,
 * salida real de ~/.hermes/omona/pmf/entrega/p-010/generar.py: nada de la muestra se escribe a mano aquí. Sin Offer en
 * JSON-LD mientras no haya cobro.
 */

const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const h3Cls = 'text-body font-semibold text-obsidian';
const preCls = 'whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]';

type GiroR = { es: string; en: string };
const giros = Object.entries(REGLAS.giros as unknown as Record<string, GiroR>);

type PaginaMuestra = (typeof MUESTRA.paginas)['es'];

const CAMPOS: Record<Lang, Campo[]> = {
  es: [
    { name: 'negocio', label: 'Nombre del negocio', tipo: 'texto', placeholder: 'Techos García', requerido: true },
    { name: 'giro', label: 'Giro', tipo: 'opcion', opciones: giros.map(([v, g]) => ({ v, l: g.es })), requerido: true },
    {
      name: 'servicios',
      label: 'Servicios (hasta 10, separados por coma)',
      tipo: 'texto',
      placeholder: 'roof repair, roof replacement, gutters',
      requerido: true,
    },
    {
      name: 'ciudades',
      label: 'Ciudades donde trabajas (hasta 15, separadas por ;)',
      tipo: 'texto',
      placeholder: 'San Antonio, TX; New Braunfels, TX',
      requerido: true,
    },
    { name: 'telefono', label: 'Teléfono del negocio', tipo: 'texto', placeholder: '(210) 555-0182', requerido: true },
    { name: 'whatsapp', label: 'WhatsApp (opcional)', tipo: 'texto' },
    { name: 'licencia', label: 'Número de licencia (opcional)', tipo: 'texto' },
    { name: 'web', label: 'Tu web', tipo: 'texto', placeholder: 'tunegocio.com', requerido: true },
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
  ],
  en: [
    { name: 'negocio', label: 'Business name', tipo: 'texto', placeholder: 'Techos García', requerido: true },
    { name: 'giro', label: 'Trade', tipo: 'opcion', opciones: giros.map(([v, g]) => ({ v, l: g.en })), requerido: true },
    {
      name: 'servicios',
      label: 'Services (up to 10, comma-separated)',
      tipo: 'texto',
      placeholder: 'roof repair, roof replacement, gutters',
      requerido: true,
    },
    {
      name: 'ciudades',
      label: 'Cities you work in (up to 15, separated by ;)',
      tipo: 'texto',
      placeholder: 'San Antonio, TX; New Braunfels, TX',
      requerido: true,
    },
    { name: 'telefono', label: 'Business phone', tipo: 'texto', placeholder: '(210) 555-0182', requerido: true },
    { name: 'whatsapp', label: 'WhatsApp (optional)', tipo: 'texto' },
    { name: 'licencia', label: 'License number (optional)', tipo: 'texto' },
    { name: 'web', label: 'Your website', tipo: 'texto', placeholder: 'yourbusiness.com', requerido: true },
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
  ],
};

const sinHttps = (url: string) => url.replace(/^https?:\/\//, '');

export function kitSeoMetadata(lang: Lang): Metadata {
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

/** «Así te ve Google»: url sin https, titular, descripción y sus contadores. Todo de MUESTRA. */
function VistaGoogle({ p, pl, lang }: { p: PaginaMuestra; pl: Lang; lang: Lang }) {
  const t = T[lang];
  return (
    <div lang={pl}>
      <p className="text-base text-charcoal [overflow-wrap:anywhere]">{sinHttps(p.url)}</p>
      <p className="mt-1 text-sub font-semibold leading-[1.38] text-obsidian">{p.title}</p>
      <p className="mt-1 text-base leading-[1.5] text-charcoal">{p.meta}</p>
      <p lang={lang} className="mono-label mt-2 tabular-nums text-graphite">
        {t.letrasTitle(p.letras_title)} · {t.letrasMeta(p.letras_meta)}
      </p>
    </div>
  );
}

export function KitSeoPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const orden: Lang[] = en ? ['en', 'es'] : ['es', 'en'];
  const heroP = MUESTRA.paginas[lang];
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
          {/* Orden del pitch en el HTML: nombre → h1 → tensión con la cifra → emoción → por qué ahora → muestra → precio.
              En móvil el precio sube antes de la muestra (order) para quedar arriba del pliegue de 390×844. */}
          <div className="mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-6 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:px-12">
            <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
              <p className="mono-label text-graphite">{t.nombre}</p>
              <h1 className="mt-3 text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
              <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.tension}</p>
              <p className="mt-3 max-w-[62ch] text-pretty text-body leading-[1.5] text-charcoal">{t.emocion}</p>
            </div>
            <p className="max-w-[62ch] text-pretty text-sub leading-[1.38] text-obsidian max-lg:order-3 lg:col-start-1 lg:row-start-2">{t.zoom}</p>
            <figure className="min-w-0 self-start border-y border-hair max-lg:order-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-1">
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraHeroCap}</figcaption>
              <div className="py-3">
                <p className="mono-label text-graphite">{t.asiTeVe}</p>
                <div className="mt-1.5">
                  <VistaGoogle p={heroP} pl={lang} lang={lang} />
                </div>
              </div>
              <div className="border-t border-hair py-3">
                <p className="mono-label text-graphite">{t.tuPagina}</p>
                <p className="mt-1 text-body font-semibold leading-[1.5] text-obsidian">{heroP.h1}</p>
                {heroP.faq.slice(0, 2).map((f) => (
                  <div key={f.q} className="mt-2">
                    <p className="text-base font-semibold leading-[1.5] text-obsidian">{f.q}</p>
                    <p className="text-base leading-[1.5] text-charcoal">{f.a}</p>
                  </div>
                ))}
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

        <section id="generador" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="generador-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="generador-h" className={h2Cls}>
              {t.generadorH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.generadorSub}</p>
            <GeneradorKitSeo lang={lang} ruta={t.path} />
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="trae-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="trae-h" className={h2Cls}>
              {t.traeH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.trae.map((x, i) => (
                <li key={x} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base leading-[1.5] text-obsidian">{x}</span>
                </li>
              ))}
            </ol>

            <div className="pt-14">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.muestraSub}</p>

              <div className="mt-6 grid gap-x-8 gap-y-10 lg:grid-cols-2">
                {orden.map((l) => {
                  const p = MUESTRA.paginas[l];
                  return (
                    <figure key={l} className="min-w-0 border-y border-hair" data-muestra={`pagina-${l}`}>
                      <figcaption className="mono-label border-b border-hair py-2 text-graphite">{l === 'es' ? t.lblEs : t.lblEn}</figcaption>
                      <div className="py-3">
                        <p className="mono-label text-graphite">{t.asiTeVe}</p>
                        <div className="mt-1.5">
                          <VistaGoogle p={p} pl={l} lang={lang} />
                        </div>
                      </div>
                      <div lang={l} className="border-t border-hair py-3">
                        <p className="text-sub font-semibold leading-[1.38] text-obsidian">{p.h1}</p>
                        {p.secciones.map((s, i) => (
                          <div key={i} className="mt-3">
                            {s.h2 && <p className={h3Cls}>{s.h2}</p>}
                            {(s.p ?? []).map((x) => (
                              <p key={x} className="mt-1 text-base leading-[1.5] text-charcoal">
                                {x}
                              </p>
                            ))}
                          </div>
                        ))}
                        <p className={`mt-4 ${h3Cls}`}>{p.h2_faq}</p>
                        {p.faq.map((f) => (
                          <div key={f.q} className="mt-2">
                            <p className="text-base font-semibold leading-[1.5] text-obsidian">{f.q}</p>
                            <p className="text-base leading-[1.5] text-charcoal">{f.a}</p>
                          </div>
                        ))}
                        <p className={`mt-4 ${h3Cls}`}>{p.h2_contacto}</p>
                        {p.contacto.map((c) => (
                          <p key={c.texto} className="mt-1 text-base leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                            {c.texto}
                            {'href' in c && c.href ? <span className="text-graphite"> · {c.href}</span> : null}
                          </p>
                        ))}
                      </div>
                      <details className="border-t border-hair py-2">
                        <summary className="liga cursor-pointer text-base">{t.verCodigo}</summary>
                        <pre lang={l} className={`mt-2 ${preCls}`}>
                          {p.html}
                        </pre>
                      </details>
                      <p className="border-t border-hair py-2 text-base leading-[1.5] text-charcoal">
                        {t.antes}
                        <span lang={l}>{l === 'es' ? MUESTRA.entrada.trabajo_es : MUESTRA.entrada.trabajo_en}</span>
                      </p>
                    </figure>
                  );
                })}
              </div>
            </div>

            <div className="pt-14">
              <h2 className={h2Cls}>{t.porqueH}</h2>
              <p className="mt-2 max-w-[72ch] text-body leading-[1.5] text-charcoal">{t.porque}</p>
              <p className="mt-1.5">
                <a href={REGLAS.fuentes.spam} className="liga text-base" rel="noopener">
                  {t.reglaGoogle}
                </a>
              </p>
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
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">{a}</p>
                </div>
              ))}
            </div>
            <ul className="mt-8 grid gap-2">
              {t.relacionadas.map((r) => (
                <li key={r.href} className="text-base text-stone">
                  <Link href={r.href} className="liga">
                    {r.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

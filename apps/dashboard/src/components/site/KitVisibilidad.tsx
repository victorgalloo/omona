import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { BASE_VISIBILIDAD } from '@/lib/visibilidad';
import { POSICIONAMIENTO } from '@/lib/servicioPosicionamiento';

/**
 * Producto p-001 «Kit de visibilidad en IA bilingüe» (gerencia de producto, carril posicionamiento).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /kit-visibilidad-ia ↔ /en/ai-visibility-fix-kit.
 * Llamado = solicitud a /api/interes (producto p-001). Entrega sin tokens: ~/.hermes/omona/pmf/entrega/p-001/generar.py.
 */

type Lang = 'es' | 'en';
export const ES_PATH = '/kit-visibilidad-ia';
export const EN_PATH = '/en/ai-visibility-fix-kit';
const PRODUCTO = 'p-001';
export const PRECIO = 149;

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const b = BASE_VISIBILIDAD;

const MUESTRA_LLMS = `# Clínica Dental Sonrisa Norte

> Clínica dental bilingüe (español e inglés) en Houston, Texas.
> Bilingual (Spanish and English) dental clinic in Houston, Texas.

## Qué hacemos / What we do
- Limpieza y revisión / Cleaning and checkup
- Ortodoncia / Orthodontics
- Urgencias dentales / Dental emergencies

## Dónde y cuándo / Where and when
- 100 Main St (ejemplo), Houston, TX 77002
- Lunes a viernes 9:00-18:00 / Monday to Friday 9am-6pm
- +1-713-555-0142 · citas en español / appointments in Spanish

## Páginas / Pages
- [Servicios](https://ejemplo-sonrisanorte.com/servicios)
- [Services](https://ejemplo-sonrisanorte.com/en/services)
- [Preguntas frecuentes / FAQ](https://ejemplo-sonrisanorte.com/faq)`;

const MUESTRA_JSONLD = `{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Clínica Dental Sonrisa Norte",
  "url": "https://ejemplo-sonrisanorte.com",
  "telephone": "+1-713-555-0142",
  "knowsLanguage": ["es", "en"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "100 Main St",
    "addressLocality": "Houston",
    "addressRegion": "TX",
    "postalCode": "77002",
    "addressCountry": "US"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "09:00",
    "closes": "18:00"
  }],
  "areaServed": "Houston, TX"
}`;

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit de visibilidad en IA bilingüe',
    title: 'Aparecer en ChatGPT: kit bilingüe, USD 149 | Omona',
    desc: 'Archivos listos para subir, en español e inglés, para que Google y los asistentes de IA lean bien quién eres, qué haces y dónde. USD 149 una vez.',
    eyebrow: 'Posicionamiento en Google e IA · Kit por correo',
    para: 'Para negocios hispanos en EE. UU. con sitio web (clínicas, despachos de abogados, preparadores de impuestos, agencias de seguros, contratistas) que quieren corregir lo que salió mal en el verificador sin contratar una agencia.',
    resultado:
      'Recibes los archivos y textos corregidos de tu sitio, en español e inglés, listos para subir, para que Google y los asistentes de IA lean bien quién eres, qué haces y dónde.',
    precioLbl: 'una vez',
    pedir: 'Pedir mi kit',
    gratis: 'Antes, revisa tu sitio gratis →',
    incluyeH: 'Qué incluye',
    incluye: [
      ['llms.txt bilingüe', 'El resumen de tu negocio que leen los asistentes de IA, en español e inglés.'],
      ['JSON-LD de tu negocio', 'LocalBusiness (o el subtipo de tu giro: Dentist, Attorney, AccountingService, InsuranceAgency, HomeAndConstructionBusiness…) con idiomas, dirección, horario y teléfono.'],
      ['Títulos, descripciones y H1', 'Propuestos para tus 5 páginas principales, en español y en inglés, con el largo que Google muestra.'],
      ['8 preguntas frecuentes ES/EN', 'Con su marcado FAQ listo para pegar.'],
      ['Instrucciones de instalación', 'Paso a paso para WordPress, Wix y Squarespace.'],
      ['Nueva medición a los 30 días', 'Volvemos a pasar tu sitio por el verificador y te mandamos el resultado.'],
    ],
    porqueH: 'Por qué',
    porque: (
      <>
        El 45 % de los consumidores ya usa herramientas de IA para que le recomienden un negocio local (
        <a href="https://www.brightlocal.com/research/lcrs-ai-trust/" className={ligaCls} rel="noopener">
          BrightLocal
        </a>
        ).{' '}
        {b ? (
          <>
        Medimos {b.n} sitios de negocios hispanos en EE. UU. con el{' '}
        <Link href="/verificador-visibilidad-ia" className={ligaCls}>
          verificador gratuito
        </Link>{' '}
        ({b.fecha}): {b.pasa.llms_txt} % tiene llms.txt, {b.pasa.description} % una descripción del largo correcto y {b.pasa.h1} % un solo H1.{' '}
          </>
        ) : null}
        El verificador te dice qué falla; el kit trae lo que falta, escrito para tu negocio. Antes, reclama tu negocio en ChatGPT y en las
        fichas que sí lee:{' '}
        <Link href="/blog/como-aparecer-en-chatgpt-negocio" className={ligaCls}>
          cómo aparecer en ChatGPT
        </Link>
        .
      </>
    ),
    muestraH: 'Muestra de un kit',
    muestraSub: 'Negocio ficticio. Así llegan dos de los archivos; los tuyos llevan tus datos reales.',
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Pides tu kit', 'Llenas el formulario de abajo con tu dominio, giro y ciudad.'],
      ['2', 'Te escribimos con el pago', 'Recibes un correo de victor@omona.tech con la forma de pago.'],
      ['3', 'Recibes tu kit', 'Por correo, en 2 días hábiles después del pago: una carpeta .zip con todos los archivos.'],
    ],
    noH: 'Qué no hace',
    no: [
      'No promete que una IA te recomiende: Google y cada asistente deciden a quién mostrar.',
      'No entra a tu sitio ni a tu hosting: lo subes tú (o quien te hace la página) con las instrucciones.',
      'No incluye anuncios, reseñas ni redes sociales.',
    ],
    pedirH: 'Pide tu kit · USD 149 una vez',
    pedirSub: 'Sin pago en esta página: te escribimos con la forma de pago.',
    campos: [
      { name: 'dominio', label: 'Dominio de tu sitio', tipo: 'texto', placeholder: 'tunegocio.com', requerido: true, mono: true },
      { name: 'giro', label: 'Giro', tipo: 'texto', placeholder: 'Clínica dental, despacho de abogados…', requerido: true },
      { name: 'ciudad', label: 'Ciudad y estado', tipo: 'texto', placeholder: 'Houston, TX', requerido: true },
      {
        name: 'idiomas',
        label: 'Idiomas del kit',
        tipo: 'opcion',
        opciones: [
          { v: 'es+en', l: 'Español e inglés' },
          { v: 'es', l: 'Solo español' },
          { v: 'en', l: 'Solo inglés' },
        ],
      },
    ] as Campo[],
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Bilingual AI Visibility Fix Kit',
    title: 'Bilingual AI Search Optimization Kit · USD 149 | Omona',
    desc: 'Ready-to-upload files in Spanish and English so Google and AI assistants read who you are, what you do and where. USD 149, one time.',
    eyebrow: 'Visibility on Google and AI · Kit by email',
    para: 'For Hispanic-owned US businesses with a website (clinics, law firms, tax preparers, insurance agencies, contractors) that want to fix what the checker flagged without hiring an agency.',
    resultado:
      'You get the corrected files and copy for your website, in Spanish and English, ready to upload, so Google and AI assistants read who you are, what you do and where.',
    precioLbl: 'one time',
    pedir: 'Get my kit',
    gratis: 'First, run the free AI visibility audit →',
    incluyeH: 'What is included',
    incluye: [
      ['Bilingual llms.txt', 'The summary of your business that AI assistants read, in Spanish and English.'],
      ['JSON-LD for your business', 'LocalBusiness (or your subtype: Dentist, Attorney, AccountingService, InsuranceAgency, HomeAndConstructionBusiness…) with languages, address, hours and phone.'],
      ['Titles, descriptions and H1', 'Proposed for your 5 main pages, in Spanish and English, at the length Google displays.'],
      ['8 FAQs in ES/EN', 'With FAQ markup ready to paste.'],
      ['Install instructions', 'Step by step for WordPress, Wix and Squarespace.'],
      ['New check after 30 days', 'We run your site through the checker again and send you the result.'],
    ],
    porqueH: 'Why',
    porque: (
      <>
        45% of consumers already use AI tools to get local business recommendations (
        <a href="https://www.brightlocal.com/research/lcrs-ai-trust/" className={ligaCls} rel="noopener">
          BrightLocal
        </a>
        ).{' '}
        {b ? (
          <>
        We measured {b.n} websites of Hispanic-owned US businesses with the{' '}
        <Link href="/en/ai-visibility-checker" className={ligaCls}>
          free AI visibility audit
        </Link>{' '}
        ({b.fecha}): {b.pasa.llms_txt}% have an llms.txt, {b.pasa.description}% a description of the right length and {b.pasa.h1}% a single H1.{' '}
          </>
        ) : null}
        The checker tells you what fails; the kit brings what is missing, written for your business. First, claim your business in ChatGPT and
        in the listings it reads:{' '}
        <Link href="/blog/how-to-get-your-business-on-chatgpt" className={ligaCls}>
          how to get your business on ChatGPT
        </Link>
        .
      </>
    ),
    muestraH: 'Sample kit',
    muestraSub: 'Fictitious business. This is how two of the files arrive; yours carry your real data.',
    comoH: 'How it is delivered',
    como: [
      ['1', 'Request your kit', 'Fill in the form below with your domain, industry and city.'],
      ['2', 'We email you to pay', 'You get an email from victor@omona.tech with the payment method.'],
      ['3', 'You get your kit', 'By email, 2 business days after payment: a .zip folder with every file.'],
    ],
    noH: 'What it does not do',
    no: [
      'It does not promise that an AI will recommend you: Google and each assistant decide whom to show.',
      'It does not log in to your website or hosting: you (or your web person) upload it with the instructions.',
      'It does not cover ads, reviews or social media.',
    ],
    pedirH: 'Get your kit · USD 149 one time',
    pedirSub: 'No payment on this page: we email you the payment method.',
    campos: [
      { name: 'dominio', label: 'Your website domain', tipo: 'texto', placeholder: 'yourbusiness.com', requerido: true, mono: true },
      { name: 'giro', label: 'Industry', tipo: 'texto', placeholder: 'Dental clinic, law firm…', requerido: true },
      { name: 'ciudad', label: 'City and state', tipo: 'texto', placeholder: 'Houston, TX', requerido: true },
      {
        name: 'idiomas',
        label: 'Kit languages',
        tipo: 'opcion',
        opciones: [
          { v: 'es+en', l: 'Spanish and English' },
          { v: 'en', l: 'English only' },
          { v: 'es', l: 'Spanish only' },
        ],
      },
    ] as Campo[],
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

export function kitVisibilidadMetadata(lang: Lang): Metadata {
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

export function KitVisibilidadPage({ lang }: { lang: Lang }) {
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
        inLanguage: en ? 'en-US' : 'es-US',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-10 pb-8 sm:pt-20 sm:pb-12">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="eyebrow eyebrow-muted">{t.eyebrow}</p>
            <h1 className="mt-3 max-w-[22ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">
              {t.nombre}
            </h1>
            <p className="mt-4 max-w-[64ch] text-pretty text-sub leading-[1.38] text-obsidian">{t.resultado}</p>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
              <p className="tabular-nums">
                <span className="text-titular-chico font-semibold leading-none text-obsidian">USD {PRECIO}</span>
                <span className="mono-label ml-2 text-grafito">{t.precioLbl}</span>
              </p>
              <a href="#pedir" className="btn-fill">
                {t.pedir}
              </a>
              <Link href={en ? '/en/ai-visibility-checker' : '/verificador-visibilidad-ia'} className="liga text-base">
                {t.gratis}
              </Link>
            </div>
            {/* Siguiente paso (ida y vuelta con p-005, kit de fichas en Bing Places, Apple Maps y Yelp). */}
            <p className="mt-3 max-w-[64ch] text-pretty text-base leading-[1.5] text-charcoal">
              <Link href={en ? '/en/bing-places-listing-kit' : '/kit-fichas-bing-apple-yelp'} className="liga text-base">
                {en
                  ? 'Next step: your Bing Places, Apple Maps and Yelp listings, so ChatGPT can find you too (USD 79).'
                  : 'Siguiente paso: tus fichas en Bing Places, Apple Maps y Yelp, para que ChatGPT también te encuentre (USD 79).'}
              </Link>
            </p>
            {/* Página de servicio del carril (vigía del 10-dic-2026): liga con el texto de la búsqueda. */}
            <p className="mt-2 max-w-[64ch] text-pretty text-base leading-[1.5] text-charcoal">
              {en ? 'The whole service, step by step, with prices: ' : 'Todo el servicio, paso a paso y con precios: '}
              <Link href={POSICIONAMIENTO[en ? 'en' : 'es'].href} className="liga text-base">
                {POSICIONAMIENTO[en ? 'en' : 'es'].label}
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="incluye">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="incluye" className={h2Cls}>
              {t.incluyeH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.incluye.map(([n, d], i) => (
                <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_24ch_minmax(0,1fr)]">
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base font-medium text-obsidian">{n}</span>
                  <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">
              <span className="font-medium text-obsidian">{t.porqueH}. </span>
              {t.porque}
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="muestra">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="muestra" className={h2Cls}>
              {t.muestraH}
            </h2>
            <p className="mt-2 text-base text-charcoal">{t.muestraSub}</p>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {[
                ['llms.txt', MUESTRA_LLMS],
                ['negocio.jsonld', MUESTRA_JSONLD],
              ].map(([n, c]) => (
                <figure key={n} className="min-w-0 border-y border-hair">
                  <figcaption className="mono-label border-b border-hair py-2 text-graphite">{n}</figcaption>
                  <pre className="overflow-x-auto py-3 font-mono text-base leading-[1.55] text-obsidian">{c}</pre>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="como">
          <div className="mx-auto grid w-full max-w-[1080px] gap-10 px-6 lg:grid-cols-2 lg:px-12">
            <div>
              <h2 id="como" className={h2Cls}>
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
              <h2 className={h2Cls}>{t.noH}</h2>
              <ul className="mt-6 divide-y divide-hair border-y border-hair">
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
        </section>

        <section id="pedir" className="scroll-mt-20 py-10 sm:py-14" aria-labelledby="pedir-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="pedir-h" className={h2Cls}>
              {t.pedirH}
            </h2>
            <p className="mt-2 mb-6 text-base text-charcoal">{t.pedirSub}</p>
            <FormularioInteres lang={lang} producto={PRODUCTO} ruta={t.path} campos={t.campos} boton={t.pedir} pago={{ usd: PRECIO }} />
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

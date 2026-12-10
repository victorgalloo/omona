import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoVerificacion } from '@/components/site/DiagnosticoVerificacion';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { FUENTES, MUESTRA, REQUISITOS } from '@/lib/verificacionGoogle';

/**
 * Producto p-008 «Kit de verificación por video de Google Mi Negocio» (gerencia de producto, carril SEO/GEO).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /verificacion-google-mi-negocio ↔ /en/google-my-business-verification.
 * Diagnóstico en el navegador (0 tokens) con las reglas de data/verificacion-google/reglas.json, cada una con su página
 * oficial de Google. Llamado = solicitud a /api/interes (producto p-008) con las respuestas del diagnóstico.
 * Entrega sin tokens: ~/.hermes/omona/pmf/entrega/p-008/generar.py (mismas reglas). La muestra (héroe y #muestra) es su
 * salida real, leída de data/verificacion-google/muestra.json: no se escribe a mano.
 * Molde: PerfilSuspendido.tsx (p-003).
 */

type Lang = 'es' | 'en';
export const ES_PATH = '/verificacion-google-mi-negocio';
export const EN_PATH = '/en/google-my-business-verification';
export const PRECIO = 39;
// Precios publicados de quien lo hace por ti (encargo p-008, 3-dic-2026).
const VERIFICACION_MAPS = 'https://verificacionmaps.com/guides/verificacion-google-business-profile';
const RENEWLOCAL = 'https://renewlocal.com/services/verification';

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

type Faq = { q: string; a: string; fuente?: string };

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit de verificación por video de Google Mi Negocio',
    title: 'Verificación de Google Mi Negocio por video: kit',
    desc: '¿Google te rechazó el video de verificación? Diagnóstico gratis con las reglas de Google y guion de una sola toma en español e inglés. USD 39 una vez.',
    h1: '¿Google rechaza tu video? Verificación de Google Mi Negocio, sin adivinar',
    dato: (
      <>
        En 2025 Google quitó de Maps más de 13 millones de Perfiles de Negocio falsos, más de 35,000 negocios al día (
        <a href={FUENTES.google_2025} className={ligaCls} rel="noopener">
          Google
        </a>
        ). Por eso revisa con lupa cada video: el tuyo tiene que probar que tu negocio es real.
      </>
    ),
    ahora: (
      <>
        Casi siempre el rechazo dice un motivo: los alrededores, el nombre, tu zona o la prueba de que tú manejas el negocio. Y si cambias nombre, dirección o categoría, Google te puede pedir verificar otra vez (
        <a href={`${FUENTES.categoria}?hl=es`} className={ligaCls} rel="noopener">
          Google
        </a>
        ).
      </>
    ),
    muestraHeroCap: 'Muestra real · Garza Roofing, San Antonio · trabaja desde su casa · 3 rechazos (negocio ficticio)',
    guionLbl: 'Guion de una sola toma',
    listaLbl: 'Lista antes de grabar',
    verMuestra: 'Ver la muestra completa ↓',
    precioLbl: 'una vez',
    para: 'Para negocios a domicilio en EE. UU.: techos, aire acondicionado, plomería, limpieza, jardinería, transporte y mudanzas. Te llega por correo en 2 días hábiles.',
    diag: 'Revisar mi caso gratis',
    pedirLiga: 'Pedir mi kit →',
    diagH: '¿Por qué te rechazan? Revísalo gratis',
    diagSub: '9 preguntas. Lo comparamos con las reglas publicadas de Google y te decimos la causa probable, con la liga a la regla.',
    muestraH: 'La muestra completa',
    muestraSub: 'Esto recibiría Garza Roofing, un negocio ficticio. Sale tal cual del programa que arma cada kit.',
    guionCols: ['Tiempo', 'Qué', 'Cómo'],
    requisitosH: 'Lo que pide Google',
    requisitosLiga: 'Página oficial de Google: verificación por video ↗',
    contexto: (
      <>
        Quien lo hace por ti cobra de USD 299 (
        <a href={VERIFICACION_MAPS} className={ligaCls} rel="noopener">
          Verificación Maps
        </a>
        , en español) a USD 750 (
        <a href={RENEWLOCAL} className={ligaCls} rel="noopener">
          RenewLocal
        </a>
        ). Y aun así grabas tú: Google pide grabar en vivo y subirlo desde tu celular. El kit cuesta USD 39 una vez y nadie entra a tu
        cuenta.
      </>
    ),
    incluyeH: 'Qué trae el kit',
    incluyeSub:
      'Para tu Perfil de Negocio de Google (antes Google My Business o Google Mi Negocio, la ficha de Google), cuando te pide verificar con video.',
    incluye: [
      'Tu diagnóstico: la causa probable y qué corregir en tu perfil antes de grabar',
      'Guion de tu video de una sola toma para tu oficio, en español e inglés: calle, camioneta o equipo con el nombre, herramienta en uso, documento con tu nombre y tu bodega o cochera',
      'Lista de lo que debe coincidir en cámara',
      'Qué NO hacer: reintentar sin cambiar nada, crear otro perfil, pagarle a quien llame “de Google”',
      'Texto en español e inglés para pedir revisión a soporte, con la línea de tiempo de tus intentos',
      'Qué hacer si ya no te sale la opción de verificar',
      'Todo en un .zip por correo',
    ],
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Haces el diagnóstico y pides el kit', 'Tus respuestas viajan con la solicitud; no tienes que volver a contar el caso.'],
      ['2', 'Te escribimos con la forma de pago', 'Recibes un correo de victor@omona.tech con la forma de pago.'],
      ['3', 'Recibes el .zip por correo en 2 días hábiles', 'Con tu guion en español e inglés, tu lista, qué no hacer y el texto para soporte.'],
    ],
    noH: 'Qué NO hace',
    no: [
      'Google decide la verificación: no la asegura nadie, tampoco este kit.',
      'No hay pago contra resultado ni reembolso.',
      'No entra a tu cuenta ni graba por ti.',
      'No sirve para escuelas ni colegios.',
    ],
    faqH: 'Preguntas frecuentes',
    faqLiga: 'Página de Google ↗',
    faq: [
      {
        q: '¿Por qué me rechazan si mostré todo?',
        a: 'Casi siempre el rechazo marca un motivo: los alrededores, el nombre, el lugar o que no pruebas que tú manejas el negocio. Si dice algo general, abre tu perfil y toca «Revisar problemas»: ahí sale lo que falló.',
        fuente: 'verificar',
      },
      {
        q: '¿Puedo grabar el video con otra app y subirlo?',
        a: 'No. Google pide grabarlo en vivo, en una sola toma, desde tu Perfil de Negocio en el celular.',
        fuente: 'video',
      },
      {
        q: '¿Enseño la carta del EIN (tu número de negocio ante el IRS, la oficina de impuestos)?',
        a: 'Mejor no. Google pide no mostrar números de cuenta, fiscales ni de identificación. Usa tu licencia, una factura o un recibo con el nombre del negocio, o tapa el número.',
        fuente: 'video',
      },
      {
        q: '¿Ustedes verifican mi negocio?',
        a: 'No. Tú grabas el video y lo subes desde tu cuenta. Te damos el guion para tu oficio, la lista de lo que debe salir en cámara y el texto para soporte.',
      },
      {
        q: '¿Cuánto cuesta y cómo pago?',
        a: 'USD 39 una vez. Pides el kit en esta página y te escribimos con la forma de pago. Después del pago te llega el .zip por correo en 2 días hábiles.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">¿Te suspendieron el perfil?</span> Revisa el{' '}
        <Link href="/perfil-google-suspendido" className={ligaCls}>
          expediente de apelación del Perfil de Google suspendido
        </Link>
        . <span className="font-medium text-obsidian">¿Ya verificaste?</span> El{' '}
        <Link href="/agente-ficha-google" className={ligaCls}>
          Agente de ficha de Google
        </Link>{' '}
        publica cada semana y contesta cada reseña en su idioma. ¿Te vas a mudar o cambias de nombre?{' '}
        <Link href="/cambiar-direccion-negocio-google" className={ligaCls}>
          Kit para cambiar la dirección en Google
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Google My Business Verification Kit',
    title: 'Google My Business Verification Rejected? Video Kit',
    desc: "Google keeps rejecting your verification video? Free check against Google's rules, plus a one-take video script in English and Spanish. USD 39 one time.",
    h1: 'Google My Business verification rejected? Video Verification Kit',
    dato: (
      <>
        In 2025 Google removed more than 13 million fake Business Profiles from Maps, over 35,000 businesses a day (
        <a href={FUENTES.google_2025} className={ligaCls} rel="noopener">
          Google
        </a>
        ). So it checks every video closely: yours has to prove your business is real.
      </>
    ),
    ahora: (
      <>
        The rejection almost always names one reason: the surroundings, the name, your service area, or proof that you manage the
        business. And if you change your name, address or category, Google may ask you
        to verify again (
        <a href={`${FUENTES.categoria}?hl=en`} className={ligaCls} rel="noopener">
          Google
        </a>
        ).
      </>
    ),
    muestraHeroCap: 'Real sample · Garza Roofing, San Antonio · works from home · 3 rejections (fictional business)',
    guionLbl: 'One-take script',
    listaLbl: 'Before you record',
    verMuestra: 'See the full sample ↓',
    precioLbl: 'one time',
    para: 'For US service-area businesses: roofing, HVAC, plumbing, cleaning, landscaping, transportation and moving. Delivered by email in 2 business days.',
    diag: 'Check my case free',
    pedirLiga: 'Get my kit →',
    diagH: 'Why was it rejected? Check it free',
    diagSub: '9 questions. We compare your answers with Google’s published rules and tell you the likely cause, with a link to the rule.',
    muestraH: 'The full sample',
    muestraSub: 'This is what Garza Roofing, a fictional business, would get. It comes as is from the program that builds every kit.',
    guionCols: ['Time', 'What', 'How'],
    requisitosH: 'What Google requires',
    requisitosLiga: 'Official Google page: video verification ↗',
    contexto: (
      <>
        Having it done for you costs from USD 299 (
        <a href={VERIFICACION_MAPS} className={ligaCls} rel="noopener">
          Verificación Maps
        </a>
        , in Spanish) to USD 750 (
        <a href={RENEWLOCAL} className={ligaCls} rel="noopener">
          RenewLocal
        </a>
        ). And you still record it yourself: Google asks for a live recording uploaded from your phone. The kit costs USD 39 one time
        and nobody logs in to your account.
      </>
    ),
    incluyeH: 'What the kit includes',
    incluyeSub: 'For your Google Business Profile (formerly Google My Business), when Google asks you to verify with a video.',
    incluye: [
      'Your diagnosis: the likely cause and what to fix on your profile before you record',
      'A one-take video script for your trade, in English and Spanish: street, truck or equipment with the name, a tool in use, a document with your name, and your shop or garage',
      'A checklist of what has to match on camera',
      'What NOT to do: retry without changing anything, create another profile, pay someone who calls “from Google”',
      'A support request text in English and Spanish, with the timeline of your attempts',
      'What to do if the option to verify no longer shows up',
      'Everything in one .zip by email',
    ],
    comoH: 'How it is delivered',
    como: [
      ['1', 'Run the diagnosis and request the kit', 'Your answers travel with the request; you don’t have to tell the story again.'],
      ['2', 'We email you to pay', 'You get an email from victor@omona.tech with the payment method.'],
      ['3', 'You get the .zip by email in 2 business days', 'With your script in English and Spanish, your checklist, what not to do and the support text.'],
    ],
    noH: 'What it does NOT do',
    no: [
      'Google decides verification: nobody can assure it, and neither can this kit.',
      'There is no pay-on-result and no refund.',
      'It does not log in to your account or record for you.',
      'It is not for schools.',
    ],
    faqH: 'Frequently asked questions',
    faqLiga: 'Google’s page ↗',
    faq: [
      {
        q: 'Why was I rejected if I showed everything?',
        a: 'The rejection almost always names one reason: the surroundings, the name, the location or no proof that you manage the business. If it says something general, open your profile and tap “Review issues”: that shows what failed.',
        fuente: 'verificar',
      },
      {
        q: 'Can I record the video with another app and upload it?',
        a: 'No. Google asks you to record it live, in one take, from your Business Profile on your phone.',
        fuente: 'video',
      },
      {
        q: 'Should I show the EIN letter (your business tax number from the IRS)?',
        a: 'Better not. Google asks you not to show account, tax or ID numbers. Use your license, an invoice or a utility bill with the business name, or cover the number.',
        fuente: 'video',
      },
      {
        q: 'Do you verify my business?',
        a: 'No. You record the video and upload it from your account. We give you the script for your trade, the checklist of what has to show on camera and the support text.',
      },
      {
        q: 'How much is it and how do I pay?',
        a: 'USD 39 one time. Request the kit on this page and we email you the payment method. After payment you get the .zip by email in 2 business days.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">Was your profile suspended?</span> See the{' '}
        <Link href="/en/suspended-google-business-profile" className={ligaCls}>
          Suspended Google Business Profile Appeal Kit
        </Link>
        . <span className="font-medium text-obsidian">Already verified?</span> The{' '}
        <Link href="/en/google-my-business-management" className={ligaCls}>
          Google My Business Management Agent
        </Link>{' '}
        posts every week and replies to every review in its language. Moving or changing your name?{' '}
        <Link href="/en/change-business-address-on-google" className={ligaCls}>
          Google Business Address Change Kit
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

export function verificacionGoogleMetadata(lang: Lang): Metadata {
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

function Casilla({ children }: { children: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.5rem_minmax(0,1fr)] py-1 text-body leading-[1.5] text-obsidian">
      <span aria-hidden className="tabular-nums">
        ☐
      </span>
      <span>{children}</span>
    </li>
  );
}

export function VerificacionGooglePage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const guion = en ? MUESTRA.guion_en : MUESTRA.guion_es;
  const lista = en ? MUESTRA.lista_en : MUESTRA.lista_es;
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
        <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
          {/* Orden del pitch en el HTML: nombre → h1 (tensión) → dato → por qué ahora → muestra real → precio.
              En móvil (order) el precio sube después del dato y el «por qué ahora» y la muestra bajan, para que precio y
              botón queden arriba del pliegue de 390×844. Molde: héroe de PerfilSuspendido.tsx. */}
          <div className="mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-3 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:px-12">
            <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-body font-semibold text-obsidian sm:text-sub">{t.nombre}</p>
              <h1 className="mt-2 max-w-[24ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">{t.h1}</h1>
              <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian" data-dato="google-2025">
                {t.dato}
              </p>
            </div>
            <p className="max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal max-lg:order-3 lg:col-start-1 lg:row-start-2">
              {t.ahora}
            </p>
            <figure
              className="min-w-0 self-start border-y border-hair max-lg:order-4 max-lg:mt-3 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-1"
              data-muestra="heroe"
            >
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraHeroCap}</figcaption>
              <p className="mono-label pt-3 text-graphite">{t.guionLbl}</p>
              <ol className="pt-1">
                {guion.map((f) => (
                  <li key={f.t} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-2 py-1 text-body leading-[1.5] text-obsidian">
                    <span className="mono-label tabular-nums text-graphite">{f.t}</span>
                    <span>
                      <span className="font-semibold">{f.que}.</span> <span className="text-charcoal">{f.como}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mono-label mt-4 border-t border-hair pt-2 text-graphite">{t.listaLbl}</p>
              <ul className="pb-2">
                {lista.slice(0, 2).map((l) => (
                  <Casilla key={l}>{l}</Casilla>
                ))}
              </ul>
              <p className="pb-3">
                <a href="#muestra" className="liga text-base">
                  {t.verMuestra}
                </a>
              </p>
            </figure>
            <div className="max-lg:order-2 lg:col-start-1 lg:row-start-3 lg:mt-3">
              <div className="border-y border-hair py-3 sm:py-4">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <p className="tabular-nums">
                    <span className="text-titular-chico font-semibold leading-none text-obsidian">USD {PRECIO}</span>
                    <span className="mono-label ml-2 text-grafito">{t.precioLbl}</span>
                  </p>
                  <a href="#diagnostico" className="btn-fill">
                    {t.diag}
                  </a>
                  <a href="#pedir" className="liga text-base">
                    {t.pedirLiga}
                  </a>
                </div>
                <p className="mt-2 max-w-[64ch] text-pretty text-base leading-[1.5] text-charcoal">{t.para}</p>
              </div>
            </div>
          </div>
        </section>

        <DiagnosticoVerificacion lang={lang} ruta={t.path} titulo={t.diagH} sub={t.diagSub} precio={PRECIO}>
          <section className="py-10 sm:py-12" aria-labelledby="muestra">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 text-base text-charcoal">{t.muestraSub}</p>
              <figure className="mt-6 min-w-0 border-y border-hair">
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.guionLbl} · Garza Roofing</figcaption>
                <div className="hidden grid-cols-[6rem_22ch_minmax(0,1fr)] gap-x-4 border-b border-hair py-2 sm:grid">
                  {t.guionCols.map((c) => (
                    <span key={c} className="mono-label text-graphite">
                      {c}
                    </span>
                  ))}
                </div>
                <ol className="divide-y divide-hair">
                  {guion.map((f) => (
                    <li key={f.t} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[6rem_22ch_minmax(0,1fr)]">
                      <span className="mono-label tabular-nums text-graphite">{f.t}</span>
                      <span className="text-base font-medium text-obsidian">{f.que}</span>
                      <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{f.como}</span>
                    </li>
                  ))}
                </ol>
              </figure>
              <div className="mt-8 grid gap-10 lg:grid-cols-2">
                <div>
                  <p className="mono-label text-graphite">{t.listaLbl}</p>
                  <ul className="mt-2 border-y border-hair py-2">
                    {lista.map((l) => (
                      <Casilla key={l}>{l}</Casilla>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mono-label text-graphite">{t.requisitosH}</p>
                  <ul className="mt-2 divide-y divide-hair border-y border-hair">
                    {REQUISITOS[lang].map((r) => (
                      <li key={r} className="py-2.5 text-base leading-[1.5] text-charcoal">
                        <span aria-hidden className="mr-2 text-graphite">
                          –
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2">
                    <a href={`${FUENTES.video}?hl=${lang}`} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
                      {t.requisitosLiga}
                    </a>
                  </p>
                </div>
              </div>
              <p className="mt-8 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal" data-contexto="precios">
                {t.contexto}
              </p>
            </div>
          </section>

          <section className="py-10 sm:py-12" aria-labelledby="incluye">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <h2 id="incluye" className={h2Cls}>
                {t.incluyeH}
              </h2>
              <p className="mt-2 max-w-[72ch] text-base text-charcoal">{t.incluyeSub}</p>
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
          </section>
        </DiagnosticoVerificacion>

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
                        <a href={`${FUENTES[fuente]}?hl=${lang}`} className={ligaCls} rel="noopener" target="_blank">
                          {t.faqLiga}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-[72ch] border-y border-hair py-4 text-pretty text-body leading-[1.5] text-charcoal" data-siguiente="p-003 p-006">
              {t.pie}
            </p>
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

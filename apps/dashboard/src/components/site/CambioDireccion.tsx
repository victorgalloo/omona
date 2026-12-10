import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoCambioDireccion } from '@/components/site/DiagnosticoCambioDireccion';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { EVIDENCIA, FUENTES, MUESTRA, RIESGO_EN, type Muestra } from '@/lib/cambioDireccion';

/**
 * Producto p-012 «Kit para cambiar la dirección de tu negocio en Google sin perder reseñas» (gerencia de producto, carril SEO/GEO).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /cambiar-direccion-negocio-google ↔ /en/change-business-address-on-google.
 * Revisión en el navegador (0 tokens) con las reglas de data/cambio-direccion/reglas.json, cada una con su página oficial de
 * Google. Llamado = solicitud a /api/interes (producto p-012) con las respuestas de la revisión.
 * Entrega sin tokens: ~/.hermes/omona/pmf/entrega/p-012/generar.py (mismas reglas). La muestra (héroe y #muestra) es su
 * salida real, leída de data/cambio-direccion/muestra.json: no se escribe a mano.
 * Molde: VerificacionGoogle.tsx (p-008).
 */

type Lang = 'es' | 'en';
export const ES_PATH = '/cambiar-direccion-negocio-google';
export const EN_PATH = '/en/change-business-address-on-google';
export const PRECIO = 49;
// Precios publicados de quien lo arregla después del daño (encargo p-012, 5-dic-2026).
const DESIGNRIGHT = 'https://designright4u.com/products/google-business-profile-duplicate-profile-removal';
const CLICKSPIRE = 'https://clickspire.com/blog/google-business-profile-reinstatement-cost-and-timeline';

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

type Faq = { q: string; a: string; fuentes?: string[] };

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit para cambiar la dirección de tu negocio en Google sin perder reseñas',
    title: 'Cómo cambiar la dirección de tu negocio en Google',
    desc: '¿Te mudas o cambias de nombre? Revisión gratis con las reglas de Google: qué pasa con tus reseñas y en qué orden cambiar todo. Kit: USD 49 una vez.',
    h1: '¿Te vas a mudar? Cómo cambiar la dirección de tu negocio en Google sin perder tus reseñas',
    dato: (
      <>
        En 2025 Google quitó de Maps más de 13 millones de Perfiles de Negocio falsos, más de 35,000 negocios al día (
        <a href={FUENTES.google_2025} className={ligaCls} rel="noopener">
          Google
        </a>
        ). Por eso revisa con lupa cada cambio de dirección o de nombre.
      </>
    ),
    ahora: (
      <>
        La regla de Google es clara: si te mudas con el mismo nombre, tus reseñas se mueven solas. Si cambias el nombre más allá de algo
        menor, «se considera un negocio nuevo» (
        <a href={`${FUENTES.resenas}?hl=es`} className={ligaCls} rel="noopener">
          Google
        </a>
        ). Y no se abre otra ficha por mudarte: ahí es donde se pierden.
      </>
    ),
    muestraHeroCap: 'Muestra real · Hernández Auto Repair, Houston · se muda en la misma ciudad (negocio ficticio)',
    casoLbl: 'Tu caso',
    riesgoLbl: 'Riesgo',
    pasosLbl: 'Pasos, en este orden',
    antesLbl: 'Antes de todo',
    verMuestra: 'Ver la muestra completa ↓',
    precioLbl: 'una vez',
    para: 'Para dueños de negocios en EE. UU. que se mudan, cambian de nombre o cierran un local. Te llega por correo en 2 días hábiles.',
    diag: 'Revisar mi caso gratis',
    pedirLiga: 'Pedir mi kit →',
    diagH: '¿Qué pasa con tus reseñas? Revísalo gratis',
    diagSub:
      '8 preguntas. Lo comparamos con las reglas publicadas de Google y te decimos tu caso, el riesgo y el orden de pasos, con la liga a cada regla.',
    muestraH: 'La muestra completa',
    muestraSub: 'Esto recibirían dos negocios ficticios. Sale tal cual del programa que arma cada kit.',
    tallerCap: 'Hernández Auto Repair, Houston · se muda en la misma ciudad (negocio ficticio)',
    salonCap: 'Variante · Salón Bella Luna cambia su nombre a Luna Studio (negocio ficticio)',
    formularioLbl: 'Texto para el formulario de Google para mover reseñas',
    formularioLiga: 'Formulario oficial de Google para mover reseñas ↗',
    evidenciaH: 'Ten esto listo por si Google te pide verificar',
    contexto: (
      <>
        Quien lo arregla después del daño cobra USD 350 por quitar una ficha duplicada (
        <a href={DESIGNRIGHT} className={ligaCls} rel="noopener">
          DesignRight4U
        </a>
        ) y USD 500 por recuperar una ficha suspendida (
        <a href={CLICKSPIRE} className={ligaCls} rel="noopener">
          Clickspire
        </a>
        ). El kit cuesta USD 49 una vez y es para antes de tocar tu ficha.
      </>
    ),
    incluyeH: 'Qué trae el kit',
    incluyeSub:
      'Es para tu Perfil de Negocio de Google (antes Google My Business o Google Mi Negocio, tu ficha de Google). Sirve si te mudas, cambias de nombre o cierras un local.',
    incluye: [
      'Tu caso según la regla de Google, con el riesgo y la liga a la regla',
      'Plan de cambio en orden para tu caso, en español e inglés: primero letrero, página web y papeles; luego la ficha. Y qué juntar por si Google te pide verificar',
      'Texto en español e inglés para el formulario oficial de Google para mover reseñas',
      'Texto para soporte si te sale una ficha duplicada o te faltan reseñas, y cómo marcar como duplicada la ficha que no controlas',
      'Lista de dónde más cambiar la dirección: tu web, Apple Maps, Bing Places, Yelp, Facebook y directorios',
      'Bitácora de capturas de antes y después',
      'Todo en un .zip por correo',
    ],
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Haces la revisión y pides el kit', 'Tus respuestas viajan con la solicitud; no tienes que volver a contar el caso.'],
      ['2', 'Te escribimos desde victor@omona.tech con la forma de pago', 'Recibes un correo con la forma de pago.'],
      ['3', 'Recibes tu plan por correo en 2 días hábiles', 'Con tu plan en español e inglés, tus textos, la lista de dónde más cambiar y tu bitácora.'],
    ],
    noH: 'Qué NO hace',
    no: [
      'Google decide qué pasa con tus reseñas y si verifica la dirección nueva: nadie lo asegura, tampoco este kit.',
      'No entra a tu cuenta ni cambia nada por ti.',
      'No crea fichas.',
      'No es una agencia.',
      'No hay reembolso ni pago contra resultado.',
      'No sirve para escuelas ni colegios.',
    ],
    faqH: 'Preguntas frecuentes',
    faqLiga: 'Página de Google ↗',
    faq: [
      {
        q: '¿Pierdo mis reseñas si me mudo?',
        a: 'Si conservas el mismo nombre, Google dice que mueve tus reseñas solo. Cambia la dirección en tu misma ficha y toma capturas antes.',
        fuentes: ['resenas'],
      },
      {
        q: '¿Abro una ficha nueva en la dirección nueva?',
        a: 'No. Google pide no crear un perfil nuevo por mudarte. Se edita la misma ficha.',
        fuentes: ['resenas'],
      },
      {
        q: '¿Y si cambio el nombre?',
        a: 'Si no es un cambio menor, Google dice que «se considera un negocio nuevo». Si Google cierra la ficha vieja, no se reabre: se verifica la nueva y se pide mover las reseñas con su formulario.',
        fuentes: ['resenas', 'reabrir'],
      },
      {
        q: '¿Ustedes hacen el cambio por mí?',
        a: 'No. Tú haces el cambio desde tu cuenta. Te damos el plan, los textos y la lista de dónde más cambiar la dirección.',
      },
      {
        q: '¿Cuánto cuesta y cómo pago?',
        a: 'USD 49 una vez. Pides el kit en esta página y te escribimos con la forma de pago. Después del pago te llega el .zip por correo en 2 días hábiles.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">¿Google te pide verificar con video?</span> El{' '}
        <Link href="/verificacion-google-mi-negocio" className={ligaCls}>
          Kit de verificación por video
        </Link>{' '}
        (USD 39). <span className="font-medium text-obsidian">¿Te suspendieron la ficha?</span> Revisa el{' '}
        <Link href="/perfil-google-suspendido" className={ligaCls}>
          expediente de apelación del Perfil de Google suspendido
        </Link>
        . <span className="font-medium text-obsidian">¿Ya cambiaste todo?</span> El{' '}
        <Link href="/agente-ficha-google" className={ligaCls}>
          Agente de ficha de Google
        </Link>{' '}
        publica cada semana y contesta cada reseña en su idioma. Y el{' '}
        <Link href="/kit-fichas-bing-apple-yelp" className={ligaCls}>
          Kit de fichas en Bing Places, Apple Maps y Yelp
        </Link>{' '}
        te deja la dirección nueva en los demás mapas. ¿Una reseña falsa en Google?{' '}
        <Link href="/quitar-resena-falsa-google" className={ligaCls}>
          Kit para quitar una reseña falsa de Google
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Google Business Address Change Kit',
    title: 'How to Change Business Address on Google (Kit)',
    desc: "Moving or renaming your business? Free check against Google's rules: what happens to your reviews and the order of steps. Change kit: USD 49 one time.",
    h1: 'Moving? How to change your business address on Google without losing your reviews',
    dato: (
      <>
        In 2025 Google removed more than 13 million fake Business Profiles from Maps, over 35,000 businesses a day (
        <a href={FUENTES.google_2025} className={ligaCls} rel="noopener">
          Google
        </a>
        ). That&rsquo;s why it looks hard at every address or name change.
      </>
    ),
    ahora: (
      <>
        Google&rsquo;s rule is clear: move with the same name and your reviews move with you. Change the name beyond a minor tweak and
        «it&rsquo;s considered a new business» (
        <a href={`${FUENTES.resenas}?hl=en`} className={ligaCls} rel="noopener">
          Google
        </a>
        ). And you don&rsquo;t open a new listing because you moved: that&rsquo;s where reviews get lost.
      </>
    ),
    muestraHeroCap: 'Real sample · Hernández Auto Repair, Houston · moving within the same city (fictional business)',
    casoLbl: 'Your case',
    riesgoLbl: 'Risk',
    pasosLbl: 'Steps, in this order',
    antesLbl: 'First',
    verMuestra: 'See the full sample ↓',
    precioLbl: 'one time',
    para: 'For US business owners who are moving, renaming or closing a location. Delivered by email in 2 business days.',
    diag: 'Check my case free',
    pedirLiga: 'Get my kit →',
    diagH: 'What happens to your reviews? Check it free',
    diagSub:
      '8 questions. We compare your answers with Google’s published rules and tell you your case, the risk and the order of steps, with a link to each rule.',
    muestraH: 'The full sample',
    muestraSub: 'This is what two fictional businesses would get. It comes as is from the program that builds every kit.',
    tallerCap: 'Hernández Auto Repair, Houston · moving within the same city (fictional business)',
    salonCap: 'Variant · Salón Bella Luna renames to Luna Studio (fictional business)',
    formularioLbl: 'Text for Google’s move-reviews form',
    formularioLiga: 'Google’s official move-reviews form ↗',
    evidenciaH: 'Have this ready in case Google asks you to verify',
    contexto: (
      <>
        Fixing it after the damage costs USD 350 to remove a duplicate listing (
        <a href={DESIGNRIGHT} className={ligaCls} rel="noopener">
          DesignRight4U
        </a>
        ) and USD 500 to recover a suspended listing (
        <a href={CLICKSPIRE} className={ligaCls} rel="noopener">
          Clickspire
        </a>
        ). The kit costs USD 49 one time and it&rsquo;s for before you touch your listing.
      </>
    ),
    incluyeH: 'What the kit includes',
    incluyeSub: 'For your Google Business Profile (formerly Google My Business), when you move, rename or close a location.',
    incluye: [
      'Your case under Google’s rule, with the risk and a link to the rule',
      'A step-by-step change plan for your case, in English and Spanish: sign, website and paperwork first; then the listing. Plus what to gather in case Google asks you to verify',
      'A text in English and Spanish for Google’s official move-reviews form',
      'A support text if a duplicate listing shows up or reviews are missing, and how to mark the listing you don’t control as a duplicate',
      'A list of where else to change the address: your website, Apple Maps, Bing Places, Yelp, Facebook and directories',
      'A before-and-after screenshot log',
      'Everything in one .zip by email',
    ],
    comoH: 'How it is delivered',
    como: [
      ['1', 'Run the check and request the kit', 'Your answers travel with the request; you don’t have to tell the story again.'],
      ['2', 'We email you from victor@omona.tech with the payment method', 'You get an email with the payment method.'],
      ['3', 'You get your plan by email in 2 business days', 'With your plan in English and Spanish, your texts, the list of where else to change and your log.'],
    ],
    noH: 'What it does NOT do',
    no: [
      'Google decides what happens to your reviews and whether it verifies the new address: nobody can assure it, and neither can this kit.',
      'It does not log in to your account or change anything for you.',
      'It does not create listings.',
      'It is not an agency.',
      'There is no refund and no pay-on-result.',
      'It is not for schools.',
    ],
    faqH: 'Frequently asked questions',
    faqLiga: 'Google’s page ↗',
    faq: [
      {
        q: 'Do I lose my reviews if I move?',
        a: 'If you keep the same name, Google says it moves your reviews automatically. Change the address on your same listing and take screenshots first.',
        fuentes: ['resenas'],
      },
      {
        q: 'Do I open a new listing at the new address?',
        a: 'No. Google asks you not to create a new profile because you moved. You edit the same listing.',
        fuentes: ['resenas'],
      },
      {
        q: 'What if I change the name?',
        a: 'If it is not a minor change, Google says «it’s considered a new business». If Google closes the old listing, you don’t reopen it: you verify the new one and ask to move the reviews with its form.',
        fuentes: ['resenas', 'reabrir'],
      },
      {
        q: 'Do you make the change for me?',
        a: 'No. You make the change from your account. We give you the plan, the texts and the list of where else to change the address.',
      },
      {
        q: 'How much is it and how do I pay?',
        a: 'USD 49 one time. Request the kit on this page and we email you the payment method. After payment you get the .zip by email in 2 business days.',
      },
    ] as Faq[],
    pie: (
      <>
        <span className="font-medium text-obsidian">Google asking you to verify by video?</span> The{' '}
        <Link href="/en/google-my-business-verification" className={ligaCls}>
          Video Verification Kit
        </Link>{' '}
        (USD 39). <span className="font-medium text-obsidian">Was your listing suspended?</span> See the{' '}
        <Link href="/en/suspended-google-business-profile" className={ligaCls}>
          Suspended Google Business Profile Appeal Kit
        </Link>
        . <span className="font-medium text-obsidian">Done with the change?</span> The{' '}
        <Link href="/en/google-my-business-management" className={ligaCls}>
          Google My Business Management Agent
        </Link>{' '}
        posts every week and replies to every review in its language. And the{' '}
        <Link href="/en/bing-places-listing-kit" className={ligaCls}>
          Bing Places, Apple Maps &amp; Yelp Listing Kit
        </Link>{' '}
        puts your new address on the other maps. Fake review on Google?{' '}
        <Link href="/en/how-to-remove-google-reviews" className={ligaCls}>
          Fake Google Review Removal Kit
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

export function cambioDireccionMetadata(lang: Lang): Metadata {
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

function riesgo(m: Muestra, lang: Lang): string {
  return lang === 'es' ? m.riesgo : RIESGO_EN[m.riesgo];
}

/** Pasos numerados de la muestra, con el formato de la lista «Qué trae el kit». */
function Pasos({ pasos }: { pasos: string[] }) {
  return (
    <ol className="mt-2 divide-y divide-hair border-y border-hair">
      {pasos.map((p, i) => (
        <li key={p} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3">
          <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-base leading-[1.5] text-obsidian">{p}</span>
        </li>
      ))}
    </ol>
  );
}

/** Caso + riesgo de una muestra. */
function CasoMuestra({ m, lang }: { m: Muestra; lang: Lang }) {
  const t = T[lang];
  return (
    <div className="py-3" data-caso={m.caso} data-riesgo={m.riesgo}>
      <p className="mono-label text-graphite">{t.casoLbl}</p>
      <p className="mt-1 text-body font-semibold leading-[1.5] text-obsidian">{lang === 'es' ? m.causa_es : m.causa_en}</p>
      <p className="mono-label mt-1 text-graphite">
        {t.riesgoLbl}: {riesgo(m, lang)}
      </p>
    </div>
  );
}

export function CambioDireccionPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const taller = MUESTRA.taller;
  const salon = MUESTRA.salon;
  const pasosTaller = en ? taller.pasos_en : taller.pasos_es;
  const antesTaller = en ? taller.antes_en : taller.antes_es;
  const pasosSalon = en ? salon.pasos_en : salon.pasos_es;
  const formularioSalon = en ? salon.formulario_en : salon.formulario_es;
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
              botón queden arriba del pliegue de 390×844. Molde: héroe de VerificacionGoogle.tsx. */}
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
              <p className="mono-label pt-3 text-graphite">{t.casoLbl}</p>
              <p className="pt-1 text-body font-semibold leading-[1.5] text-obsidian">{en ? taller.causa_en : taller.causa_es}</p>
              <p className="mono-label pt-1 text-graphite" data-riesgo={taller.riesgo}>
                {t.riesgoLbl}: {riesgo(taller, lang)}
              </p>
              <p className="mono-label mt-4 border-t border-hair pt-2 text-graphite">{t.pasosLbl}</p>
              <ol className="pt-1 pb-2">
                {pasosTaller.slice(0, 4).map((p, i) => (
                  <li key={p} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 py-1 text-body leading-[1.5] text-obsidian">
                    <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ol>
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

        <DiagnosticoCambioDireccion lang={lang} ruta={t.path} titulo={t.diagH} sub={t.diagSub} precio={PRECIO}>
          <section className="py-10 sm:py-12" aria-labelledby="muestra">
            <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
              <h2 id="muestra" className={`${h2Cls} scroll-mt-20`}>
                {t.muestraH}
              </h2>
              <p className="mt-2 text-base text-charcoal">{t.muestraSub}</p>
              <div className="mt-6 grid gap-10 lg:grid-cols-2">
                <figure className="min-w-0 border-y border-hair" data-muestra="taller">
                  <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.tallerCap}</figcaption>
                  <CasoMuestra m={taller} lang={lang} />
                  {antesTaller.length > 0 && (
                    <div className="border-t border-hair py-3">
                      <p className="mono-label text-graphite">{t.antesLbl}</p>
                      <ul className="mt-1">
                        {antesTaller.map((a) => (
                          <li key={a.titulo} className="py-1 text-base leading-[1.5] text-charcoal">
                            <span className="font-semibold text-obsidian">{a.titulo}.</span> {a.texto}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="border-t border-hair pt-3 pb-3">
                    <p className="mono-label text-graphite">{t.pasosLbl}</p>
                    <Pasos pasos={pasosTaller} />
                  </div>
                </figure>
                <figure className="min-w-0 border-y border-hair" data-muestra="salon">
                  <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.salonCap}</figcaption>
                  <CasoMuestra m={salon} lang={lang} />
                  <div className="border-t border-hair pt-3 pb-3">
                    <p className="mono-label text-graphite">{t.pasosLbl}</p>
                    <Pasos pasos={pasosSalon} />
                  </div>
                  <div className="border-t border-hair pt-3 pb-3">
                    <p className="mono-label text-graphite">{t.formularioLbl}</p>
                    <pre className="mt-2 whitespace-pre-wrap text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                      {formularioSalon.join('\n')}
                    </pre>
                    <p className="mt-2">
                      <a href={`${FUENTES.formulario}?hl=${lang}`} className={`${ligaCls} text-base`} rel="noopener" target="_blank">
                        {t.formularioLiga}
                      </a>
                    </p>
                  </div>
                </figure>
              </div>
              <div className="mt-8">
                <p className="mono-label text-graphite">{t.evidenciaH}</p>
                <ul className="mt-2 border-y border-hair py-2">
                  {EVIDENCIA.map((e) => (
                    <Casilla key={e.es}>{en ? e.en : e.es}</Casilla>
                  ))}
                </ul>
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
        </DiagnosticoCambioDireccion>

        <section className="py-10 sm:py-12" aria-labelledby="faq">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq" className={h2Cls}>
              {t.faqH}
            </h2>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faq.map(({ q, a, fuentes }) => (
                <div key={q} className="py-4">
                  <h3 className="text-body font-semibold text-obsidian">{q}</h3>
                  <p className="mt-1.5 max-w-[72ch] text-body leading-[1.5] text-charcoal">
                    {a}
                    {fuentes?.map((f) => (
                      <span key={f}>
                        {' '}
                        <a href={`${FUENTES[f]}?hl=${lang}`} className={ligaCls} rel="noopener" target="_blank">
                          {t.faqLiga}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
            <p
              className="mt-10 max-w-[72ch] border-y border-hair py-4 text-pretty text-body leading-[1.5] text-charcoal"
              data-siguiente="p-008 p-003 p-006 p-005"
            >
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

import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoPerfilSuspendido } from '@/components/site/DiagnosticoPerfilSuspendido';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { FUENTES } from '@/lib/perfilSuspendido';

/**
 * Producto p-003 «Expediente de apelación del Perfil de Google suspendido» (gerencia de producto, carril SEO/GEO).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /perfil-google-suspendido ↔ /en/suspended-google-business-profile.
 * Diagnóstico en el navegador (0 tokens) con las reglas de data/perfil-suspendido/reglas.json, cada una con su página
 * oficial de Google. Llamado = solicitud a /api/interes (producto p-003) con las respuestas del diagnóstico.
 * Entrega sin tokens: ~/.hermes/omona/pmf/entrega/p-003/generar.py (mismas reglas). La carta de muestra es su salida.
 */

type Lang = 'es' | 'en';
export const ES_PATH = '/perfil-google-suspendido';
export const EN_PATH = '/en/suspended-google-business-profile';
export const PRECIO = 49;
// Precios publicados de quien ya lo hace (revisados por Investigación, 28 y 30-nov-2026: pmf/investigacion/p-003.md §3).
const GREEN_THUMB = 'https://www.greenthumblocal.com/gmb-reinstatement';
const WHITESPARK = 'https://whitespark.ca/gbp-reinstatement-service';
const GBP_FIXERS = 'https://gbpfixers.com/es/';
const OC_SOLUTIONS = 'https://ocsolutions.tech/es/services/google-rescue-watch';
// Dueño que abrió la apelación sin subir archivos y la perdió (foro oficial de Google, en español).
const HILO_ARCHIVOS = 'https://support.google.com/business/thread/377417864';
// Dato del paso 3 del pitch: Google, 16-abr-2026, «removed over 13 million fake Business Profiles» en 2025.
// 13,000,000 / 365 = 35,616 al día en promedio (por eso «más de 35,000»).
const GOOGLE_2025 = 'https://blog.google/products-and-platforms/products/maps/new-ways-were-protecting-businesses-on-maps/';

// Muestra del héroe (paso 5 del pitch, antes del precio): SALIDA REAL de ~/.hermes/omona/pmf/entrega/p-003/generar.py
// sobre ~/.hermes/omona/pmf/entrega/p-003/muestra_heroe.json (plomero ficticio que trabaja desde su casa, dirección
// oculta, palabras de más en el nombre, sin recibos a nombre del negocio). Renglones de carta-apelacion-{es,en}.md y de
// la lista alterna de evidencias.md; las etiquetas EN de los documentos son las de data/perfil-suspendido/reglas.json.
// Si cambias generar.py o reglas.json, vuelve a correrlo y copia los renglones; no los escribas a mano.
const HEROE_CARTA = {
  es: [
    'Soy el propietario de Plomería Rivera, un negocio de plomería con base en Houston, TX. Nuestro Perfil de Negocio fue suspendido y les pido que lo revisen para reinstalarlo.',
    '- Dejé el nombre del perfil exactamente como aparece en nuestro letrero, licencia y facturas, sin palabras agregadas.',
    'Adjunto esta evidencia; cada documento muestra el mismo nombre y dirección del perfil:',
  ],
  en: [
    'I am the owner of Plomería Rivera, a plumbing business based in Houston, TX. Our Business Profile was suspended and I am asking you to review it for reinstatement.',
    '- I set the profile name exactly as it appears on our signage, license and invoices, with no added words.',
    'Attached evidence, each showing the same business name and address as the profile:',
  ],
};
const HEROE_EVIDENCIAS = {
  es: [
    ['✓', 'Licencia del negocio u oficio', 'la tienes'],
    ['×', 'Bond (fianza) de contratista', 'consíguelo'],
  ],
  en: [
    ['✓', 'Business or trade license', 'you have it'],
    ['×', 'Contractor bond', 'get it'],
  ],
};

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

// Salida real de generar.py para un negocio ficticio (dirección visible + nombre con palabras).
const CARTA_EN = `Hello Google Business Profile team,

I am the owner of Plomería Rivera, a plumbing business based in Houston, TX. Our Business Profile was suspended and I am asking you to review it for reinstatement.

Before submitting this appeal I reviewed the Guidelines for representing your business on Google (support.google.com/business/answer/3038177) and made these corrections:
- I hid the address: the profile now shows only our service area, because we travel to our customers' homes and job sites.
- I set the profile name exactly as it appears on our signage, license and invoices, with no added words.

Attached evidence, each showing the same business name and address as the profile:
- Business or trade license
- Electricity, phone, water or internet bill

Supporting photos:
- Photo of the branded vehicle

Plomería Rivera is a real business that serves customers at their homes and job sites. Thank you for your review.`;

const CARTA_ES = `Hola, equipo de Perfil de Negocio de Google:

Soy el propietario de Plomería Rivera, un negocio de plomería con base en Houston, TX. Nuestro Perfil de Negocio fue suspendido y les pido que lo revisen para reinstalarlo.

Antes de enviar esta apelación revisé las pautas para representar tu negocio en Google (support.google.com/business/answer/3038177) e hice estas correcciones:
- Oculté la dirección: el perfil ahora muestra solo nuestra zona de servicio, porque vamos al domicilio de nuestros clientes.
- Dejé el nombre del perfil exactamente como aparece en nuestro letrero, licencia y facturas, sin palabras agregadas.

Adjunto esta evidencia; cada documento muestra el mismo nombre y dirección del perfil:
- Licencia del negocio u oficio
- Recibo de luz, teléfono, agua o internet

Fotos de apoyo:
- Foto del vehículo rotulado

Plomería Rivera es un negocio real que atiende a sus clientes en sus casas y obras. Gracias por su revisión.`;

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Expediente de apelación del Perfil de Google suspendido',
    title: 'Google My Business suspendido: cómo apelar | Omona',
    desc: 'Diagnóstico gratis con las reglas de Google: causa probable, qué corregir y qué no hacer. Expediente de apelación en español e inglés, USD 49 una vez.',
    pregunta: '¿Google suspendió tu Perfil de Negocio?',
    dato: (
      <>
        En 2025 Google quitó de Maps más de 13 millones de Perfiles de Negocio falsos, más de 35,000 negocios al día (
        <a href={GOOGLE_2025} className={ligaCls} rel="noopener">
          Google
        </a>
        ). Si el tuyo es real, tu apelación tiene que probarlo con documentos.
      </>
    ),
    muestraHeroCap: 'Muestra real · expediente de un plomero ficticio que trabaja desde su casa',
    evidHeroCap: 'Lista de evidencias · tienes 3 de 5',
    resultado:
      'Sabes la causa probable de la suspensión según las reglas publicadas de Google, qué corregir antes de apelar y recibes tu expediente de apelación en español e inglés listo para enviar.',
    para: 'Para dueños hispanos de negocios a domicilio en EE. UU.: plomería, HVAC, roofing, grúas, cerrajería, limpieza.',
    archivos: (
      <>
        <span className="font-medium text-obsidian">Ten todos tus archivos listos antes de abrir la herramienta de apelaciones.</span> Si entras y
        sales sin subirlos, Google puede dar tu única apelación por enviada (
        <a href={HILO_ARCHIVOS} className={ligaCls} rel="noopener">
          caso en el foro de Google
        </a>
        ).
      </>
    ),
    precioLbl: 'una vez',
    diag: 'Hacer el diagnóstico gratis',
    pedirLiga: 'Pedir mi expediente →',
    diagH: 'Diagnóstico gratis: ¿por qué te suspendieron?',
    diagSub:
      'Contesta lo que sepas. Cada respuesta se compara con una regla publicada por Google y el resultado te dice cuál, con la liga a su página. No sale de tu navegador.',
    incluyeH: 'Qué incluye el expediente',
    incluye: [
      ['Carta de apelación ES/EN', 'Escrita con tu causa y lo que corregiste, lista para pegar en la herramienta de apelaciones de Google.'],
      ['Lista de evidencias para tu causa', 'Qué documento subir (licencia, registro estatal, recibos, seguro) y qué fotos ayudan (vehículo rotulado, letrero), todo con el mismo nombre y dirección del perfil.'],
      ['Revisión de nombre, categoría y zona', 'Cada dato de tu perfil contra la regla de Google que le aplica, y cómo dejarlo.'],
      ['Lo que NO debes hacer mientras esperas', 'Perfil nuevo, segunda apelación, documentos que no coinciden: lo que suele empeorar el caso.'],
      ['Guion para la verificación por video', 'Si Google te pide verificar con video, qué grabar segundo a segundo según atiendas a domicilio o en local, con los requisitos de su página.'],
      ['Si tu apelación ya fue negada', 'Qué sigue: la revisión adicional con evidencia nueva y, si tu cuenta está restringida, primero la cuenta.'],
      ['Tu diagnóstico por escrito', 'La causa probable y las demás que revisar, cada una con la página oficial de Google.'],
    ],
    porqueH: 'Por qué',
    porque: (
      <>
        Quien hace esto en inglés cobra USD 349 por un caso estándar y USD 699 si la primera apelación ya fue rechazada (
        <a href={GREEN_THUMB} className={ligaCls} rel="noopener">
          Green Thumb Local
        </a>
        ), o USD 599 (
        <a href={WHITESPARK} className={ligaCls} rel="noopener">
          Whitespark
        </a>
        ). En español también lo venden hecho por ti, desde USD 319 (
        <a href={GBP_FIXERS} className={ligaCls} rel="noopener">
          GBP Fixers
        </a>
        ) hasta USD 897 (
        <a href={OC_SOLUTIONS} className={ligaCls} rel="noopener">
          OC Solutions
        </a>
        ). La apelación se manda una sola vez (
        <a href={`${FUENTES.apelar}?hl=es`} className={ligaCls} rel="noopener">
          Google
        </a>
        ): conviene que la primera vaya bien.
      </>
    ),
    muestraH: 'Muestra: la carta que recibes',
    muestraSub: 'Negocio ficticio con dirección visible y palabras en el nombre. La recibes en inglés y en español, con tus datos.',
    muestraCap: 'carta-apelacion-es.md (ejemplo)',
    carta: CARTA_ES,
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Ten tus archivos listos antes de abrir la herramienta', 'Si entras a la herramienta de apelaciones y sales sin subirlos, Google puede dar tu única apelación por enviada. Escanéalos en una carpeta antes de empezar.'],
      ['2', 'Haces el diagnóstico y lo pides', 'Tus respuestas viajan con la solicitud; no tienes que volver a contar el caso.'],
      ['3', 'Te escribimos con el pago', 'Recibes un correo de victor@omona.tech con la forma de pago.'],
      ['4', 'Recibes tu expediente', 'Por correo, en 2 días hábiles después del pago: una carpeta .zip con la carta ES/EN, las listas y el guion de video.'],
    ],
    noH: 'Qué no hace',
    no: [
      'Google decide la reinstalación. No hay garantía ni pago contra resultado: pagas el expediente, no el resultado.',
      <>
        La revisión de Google puede tardar semanas, y aun si vuelve el perfil no siempre vuelven todas las reseñas (
        <a href={GREEN_THUMB} className={ligaCls} rel="noopener">
          Green Thumb Local
        </a>
        ).
      </>,
      'No entra a tu cuenta de Google ni apela por ti: tú corriges el perfil y mandas la apelación desde la herramienta de Google.',
      'No es asesoría legal. Si la suspensión viene de una restricción de tu cuenta, primero se apela la cuenta.',
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      [
        '¿Google My Business suspendido y Perfil de Google suspendido son lo mismo?',
        'Sí. Google le cambió el nombre: hoy es Perfil de Negocio (antes Google My Business o Google Mi Negocio), y en el foro en español también le dicen Perfil de Empresa o ficha de Google. Es el mismo perfil y se apela igual, desde la herramienta de apelaciones de Google.',
      ],
      [
        '¿Por qué suspendieron mi Perfil de Negocio?',
        'La herramienta de apelaciones de Google muestra la razón y liga a la política, pero casi nunca dice qué dato exacto choca. Las causas que revisa el diagnóstico de esta página salen de las pautas de Google: dirección visible cuando vas a domicilio, palabras de más en el nombre, oficina virtual o buzón, zona de servicio de más de unas 2 horas, teléfono que no es tuyo o un perfil duplicado.',
      ],
      [
        '¿Google cobra por reinstalar el perfil?',
        'No. Apelar es gratis y el diagnóstico de esta página también. Lo que se paga aquí es el expediente: la carta en español e inglés, la lista de evidencias para tu causa y el guion de video. Si alguien te llama «de Google» para cobrarte la reinstalación, no es Google.',
      ],
    ],
    siguiente: (
      <>
        <span className="font-medium text-obsidian">Siguiente paso, cuando vuelva tu perfil:</span> que no se quede abandonado. El{' '}
        <Link href="/agente-ficha-google" className={ligaCls}>
          Agente de ficha de Google
        </Link>
        , un programa que trabaja solo, publica cada semana y contesta cada reseña en su idioma; lo delicado te lo pregunta antes
        por WhatsApp. ¿Google te pide verificar con video y te lo rechaza?{' '}
        <Link href="/verificacion-google-mi-negocio" className={ligaCls}>
          Kit de verificación por video
        </Link>{' '}
        (USD 39). ¿Te vas a mudar o cambias de nombre?{' '}
        <Link href="/cambiar-direccion-negocio-google" className={ligaCls}>
          Kit para cambiar la dirección en Google
        </Link>{' '}
        (USD 49). ¿Una reseña falsa en Yelp?{' '}
        <Link href="/quitar-resena-yelp" className={ligaCls}>
          Kit para quitar una reseña de Yelp
        </Link>{' '}
        (USD 49). ¿Una reseña falsa en Google?{' '}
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
    nombre: 'Suspended Google Business Profile? Reinstatement Appeal Kit',
    title: 'Google Business Profile Suspended? Appeal Kit | Omona',
    desc: 'Free diagnosis against Google’s rules: probable cause, what to fix and what not to do. Bilingual appeal kit, USD 49 one time.',
    pregunta: 'Suspended Google Business Profile Appeal Kit · English and Spanish',
    dato: (
      <>
        In 2025 Google removed more than 13 million fake Business Profiles from Maps, over 35,000 businesses a day (
        <a href={GOOGLE_2025} className={ligaCls} rel="noopener">
          Google
        </a>
        ). If yours is real, your appeal has to prove it with documents.
      </>
    ),
    muestraHeroCap: 'Real sample · appeal kit for a fictitious plumber who works from home',
    evidHeroCap: 'Evidence list · you have 3 of 5',
    resultado:
      'You learn the probable cause of the suspension under Google’s published rules and what to fix before appealing, and you get your appeal kit in English and Spanish, ready to send.',
    para: 'For Hispanic-owned US service-area businesses: plumbing, HVAC, roofing, towing, locksmiths, cleaning.',
    archivos: (
      <>
        <span className="font-medium text-obsidian">Have every file ready before you open Google’s appeal tool.</span> If you open it and leave
        without uploading, Google can count it as your one appeal (
        <a href={HILO_ARCHIVOS} className={ligaCls} rel="noopener">
          case on Google’s forum
        </a>
        ).
      </>
    ),
    precioLbl: 'one time',
    diag: 'Run the free diagnosis',
    pedirLiga: 'Request my appeal kit →',
    diagH: 'Free diagnosis: why was it suspended?',
    diagSub:
      'Answer what you know. Each answer is checked against a rule Google publishes, and the result tells you which one, with a link to its page. Nothing leaves your browser.',
    incluyeH: 'What the appeal kit includes',
    incluye: [
      ['Appeal letter EN/ES', 'Written with your cause and what you fixed, ready to paste in Google’s appeals tool.'],
      ['Evidence list for your cause', 'Which document to upload (license, state registration, bills, insurance) and which photos help (branded vehicle, signage), all with the same name and address as the profile.'],
      ['Name, category and service area review', 'Each detail on your profile against the Google rule that applies, and how to set it.'],
      ['What NOT to do while you wait', 'A new profile, a second appeal, documents that don’t match: what tends to make the case worse.'],
      ['Video verification script', 'If Google asks you to verify with a video, what to record second by second for a service-area or storefront business, with the requirements on its page.'],
      ['If your appeal was already denied', 'What comes next: the additional review with new evidence and, if your account is restricted, the account first.'],
      ['Your diagnosis in writing', 'The probable cause and the others to check, each with its official Google page.'],
    ],
    porqueH: 'Why',
    porque: (
      <>
        Agencies charge USD 349 for a standard case and USD 699 if the first appeal was already denied (
        <a href={GREEN_THUMB} className={ligaCls} rel="noopener">
          Green Thumb Local
        </a>
        ), or USD 599 (
        <a href={WHITESPARK} className={ligaCls} rel="noopener">
          Whitespark
        </a>
        ). It is also sold done-for-you in Spanish, from USD 319 (
        <a href={GBP_FIXERS} className={ligaCls} rel="noopener">
          GBP Fixers
        </a>
        ) to USD 897 (
        <a href={OC_SOLUTIONS} className={ligaCls} rel="noopener">
          OC Solutions
        </a>
        ). An appeal can only be submitted once (
        <a href={`${FUENTES.apelar}?hl=en`} className={ligaCls} rel="noopener">
          Google
        </a>
        ), so the first one should be right.
      </>
    ),
    muestraH: 'Sample: the letter you get',
    muestraSub: 'Fictitious business with a visible address and extra words in the name. You get it in English and Spanish, with your details.',
    muestraCap: 'carta-apelacion-en.md (sample)',
    carta: CARTA_EN,
    comoH: 'How it is delivered',
    como: [
      ['1', 'Have every file ready before you open the tool', 'If you open Google’s appeal tool and leave without uploading, Google can count it as your one appeal. Scan them into one folder before you start.'],
      ['2', 'Run the diagnosis and request it', 'Your answers travel with the request; you don’t have to tell the story again.'],
      ['3', 'We email you to pay', 'You get an email from victor@omona.tech with the payment method.'],
      ['4', 'You get your appeal kit', 'By email, 2 business days after payment: a .zip folder with the EN/ES letter, the lists and the video script.'],
    ],
    noH: 'What it does not do',
    no: [
      'Google decides on reinstatement. There is no guarantee and no pay-on-result: you pay for the kit, not the outcome.',
      <>
        Google’s review can take weeks, and even when the profile comes back not every review always returns (
        <a href={GREEN_THUMB} className={ligaCls} rel="noopener">
          Green Thumb Local
        </a>
        ).
      </>,
      'It does not log in to your Google account or appeal for you: you fix the profile and send the appeal from Google’s tool.',
      'It is not legal advice. If the suspension comes from an account restriction, the account is appealed first.',
    ],
    faqH: 'Frequently asked questions',
    faq: [
      [
        'Google My Business suspended?',
        'Same profile, same appeal. Google My Business (GMB) is the old name of Google Business Profile (GBP). A suspended GMB listing is appealed from Google’s appeals tool like any Business Profile, and this diagnosis and kit apply the same way.',
      ],
      [
        'Why was my Google Business Profile suspended?',
        'Google’s appeals tool shows the reason and links to the policy, but rarely says which exact detail clashes. The causes this diagnosis checks come from Google’s guidelines: a visible address when you travel to customers, extra words in the name, a virtual office or mailbox, a service area beyond about 2 hours, a phone number that isn’t yours, or a duplicate profile.',
      ],
      [
        'Does Google charge to reinstate a suspended profile?',
        'No. Appealing is free, and so is the diagnosis on this page. What you pay for here is the kit: the letter in English and Spanish, the evidence list for your cause and the video script. If someone calls you “from Google” to charge for reinstatement, it is not Google.',
      ],
    ],
    siguiente: (
      <>
        <span className="font-medium text-obsidian">Next step, once your profile is back:</span> keep it from going stale. The{' '}
        <Link href="/en/google-my-business-management" className={ligaCls}>
          Google My Business Management Agent
        </Link>{' '}
        posts every week and replies to every review in its language, and asks you on WhatsApp before anything sensitive. Google keeps
        rejecting your verification video?{' '}
        <Link href="/en/google-my-business-verification" className={ligaCls}>
          Video Verification Kit
        </Link>{' '}
        (USD 39). Moving or changing your name?{' '}
        <Link href="/en/change-business-address-on-google" className={ligaCls}>
          Google Business Address Change Kit
        </Link>{' '}
        (USD 49). Fake review on Yelp?{' '}
        <Link href="/en/how-to-remove-yelp-review" className={ligaCls}>
          Yelp Review Removal Kit
        </Link>{' '}
        (USD 49). Fake review on Google?{' '}
        <Link href="/en/how-to-remove-google-reviews" className={ligaCls}>
          Fake Google Review Removal Kit
        </Link>{' '}
        (USD 49).
      </>
    ),
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

export function perfilSuspendidoMetadata(lang: Lang): Metadata {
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

export function PerfilSuspendidoPage({ lang }: { lang: Lang }) {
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
          {/* Orden del pitch en el HTML: tensión → h1 → dato → resultado → para quién + aviso → muestra real → precio.
              En móvil (order) el resultado baja después del precio para que para quién, el aviso de archivos, el precio y
              el botón queden arriba del pliegue de 390×844. Molde: héroe de AgenteFicha.tsx. */}
          <div className="mx-auto grid w-full max-w-[1080px] gap-x-12 gap-y-3 px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:px-12">
            <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
              <p className="text-body font-semibold text-obsidian sm:text-sub">{t.pregunta}</p>
              <h1 className="mt-2 max-w-[24ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">
                {t.nombre}
              </h1>
              <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-obsidian" data-dato="google-2025">
                {t.dato}
              </p>
            </div>
            <p className="max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal max-lg:order-4 lg:col-start-1 lg:row-start-2">
              {t.resultado}
            </p>
            <div className="max-lg:order-2 lg:col-start-1 lg:row-start-3">
              <p className="max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
              <p className="mt-3 max-w-[64ch] border-l-2 border-obsidian pl-3 text-pretty text-body leading-[1.5] text-charcoal" data-aviso="archivos">
                {t.archivos}
              </p>
            </div>
            <figure className="min-w-0 self-start border-y border-hair max-lg:order-5 max-lg:mt-3 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-1" data-muestra="heroe">
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraHeroCap}</figcaption>
              <blockquote className="space-y-2 pt-3 text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                {HEROE_CARTA[lang].map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </blockquote>
              <p className="mono-label mt-4 border-t border-hair pt-2 text-graphite">{t.evidHeroCap}</p>
              <ul className="pb-3">
                {HEROE_EVIDENCIAS[lang].map(([m, d, e]) => (
                  <li key={d} className="grid grid-cols-[1.5rem_minmax(0,1fr)] py-1 text-body leading-[1.5] text-obsidian">
                    <span aria-hidden className="tabular-nums">
                      {m}
                    </span>
                    <span>
                      {d} <span className="text-charcoal">· {e}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </figure>
            <div className="max-lg:order-3 lg:col-start-1 lg:row-start-4 lg:mt-3">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-hair py-3 sm:py-4">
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
            </div>
          </div>
        </section>

        <section id="diagnostico" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="diagnostico-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="diagnostico-h" className={h2Cls}>
              {t.diagH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-base text-charcoal">{t.diagSub}</p>
            <DiagnosticoPerfilSuspendido lang={lang} ruta={t.path} precio={PRECIO} />
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="incluye">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="incluye" className={h2Cls}>
              {t.incluyeH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.incluye.map(([n, d], i) => (
                <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_28ch_minmax(0,1fr)]">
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
            <figure className="mt-6 min-w-0 border-y border-hair">
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraCap}</figcaption>
              <pre className="whitespace-pre-wrap py-3 font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]">{t.carta}</pre>
            </figure>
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
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq" className={`${h2Cls} mt-12`}>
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
            <p className="mt-10 max-w-[72ch] border-y border-hair py-4 text-pretty text-body leading-[1.5] text-charcoal" data-siguiente="p-006">
              {t.siguiente}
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

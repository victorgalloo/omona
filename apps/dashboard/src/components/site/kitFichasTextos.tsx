import type { ReactNode } from 'react';

/**
 * Producto p-005 «Kit de fichas en Bing Places, Apple Maps y Yelp» · textos ES/EN de la página, en el orden del pitch
 * (tensión → cifra → por qué ahora → muestra → precio y un botón → para quién → qué trae → muestra completa → escala →
 * cómo se entrega → qué no hace → pedir → preguntas). Nombre, promesa y precio los fija el gerente en
 * ~/.hermes/omona/pmf/productos.json: no se cambian aquí. Cada cifra liga a su fuente: BrightLocal (200,085 búsquedas
 * locales en ChatGPT), OpenAI (fichas de negocio en ChatGPT, 10-nov-2026) y Moz Local (precio por ubicación).
 * Los datos de la muestra NO van aquí: salen de data/kit-fichas/muestra.json y reglas.json.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/kit-fichas-bing-apple-yelp';
export const EN_PATH = '/en/bing-places-listing-kit';
export const BRIGHTLOCAL = 'https://www.brightlocal.com/research/local-ai-visibility-study/';
export const OPENAI = 'https://openai.com/index/introducing-businesses-chatgpt/';
export const MOZ = 'https://moz.com/products/local/pricing';
export const PRECIO = 79;

const L = (href: string, t: ReactNode) => (
  <a href={href} className="liga" rel="noopener">
    {t}
  </a>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit de fichas en Bing Places, Apple Maps y Yelp',
    title: 'Bing Places, Apple Maps y Yelp: kit en español',
    desc: 'ChatGPT casi no lee tu Perfil de Google: se apoya en Yelp y Bing. Kit en español: tus fichas de Bing Places, Apple Maps y Yelp listas para pegar. USD 79.',
    h1: '¿Solo tienes tu ficha de Google? ChatGPT te busca en Bing Places y Yelp',
    tension: (
      <>
        ChatGPT casi no usa el Perfil de Google para recomendar negocios locales: se apoya en Yelp y Bing. Lo midió{' '}
        {L(BRIGHTLOCAL, 'BrightLocal')} en 200,085 búsquedas locales, y Yelp salió como fuente para el 84.65 % de los negocios.
      </>
    ),
    zoom: (
      <>
        Desde el 10 de noviembre de 2026 también puedes reclamar tu negocio dentro de ChatGPT ({L(OPENAI, 'OpenAI')}). Darte de
        alta en cada sitio es tardado y casi todo está en inglés. Con el kit copias y pegas tus datos, igual en todos lados.
      </>
    ),
    muestraHeroCap: 'Muestra real · Plomería Hernández, San Antonio (negocio ficticio)',
    telLbl: 'Teléfono',
    dirLbl: 'Dirección',
    horBingLbl: 'Horario para Bing Places',
    acercaLbl: (n: number, lim: number) => `“Acerca de” para Apple · ${n} de ${lim} caracteres`,
    muestraHeroMas: 'Ver la muestra completa ↓',
    precio: 'una vez',
    llega:
      'Para negocios locales latinos en EE. UU.: oficios a domicilio, restaurantes, clínicas, talleres y salones. Te llega por correo en 2 días hábiles.',
    pedir: 'Pedir mi kit',
    paraH: 'Para quién',
    para: 'Para el dueño que ya cuidó su ficha de Google y no tiene, o tiene mal, sus fichas en Bing Places, Apple Maps, Yelp y ChatGPT.',
    traeH: 'Qué trae el kit',
    trae: [
      'Tu ficha maestra: nombre, dirección como la escribe el correo de EE. UU. (USPS), teléfono en formato internacional y horario',
      'Tu horario escrito como lo pide cada plataforma',
      'Descripciones en español e inglés para cada sitio, dentro de su límite de letras',
      'La categoría que te conviene en Bing, Apple, Yelp y ChatGPT',
      'Guía paso a paso en español para darte de alta y verificarte en cada una. Trae los errores más comunes: el error 422 de Bing y el horario que Apple no actualiza',
      'Una lista para comparar tus fichas: tú pegas las ligas y marcas qué coincide',
      'Todo en un .zip por correo',
    ],
    muestraH: 'La muestra completa',
    muestraSub: 'Esto recibiría Plomería Hernández, un negocio ficticio. Sale tal cual del programa que arma cada kit.',
    maestraH: 'Tu ficha maestra',
    fila: {
      nombre: 'Nombre',
      direccion: 'Dirección',
      telefono: 'Teléfono',
      telIntl: 'formato internacional',
      sitio: 'Sitio',
      giro: 'Giro',
      idiomas: 'Idiomas',
      horario: 'Horario',
    },
    antes: 'Lo que escribió el dueño: ',
    horarioH: 'El horario en cada plataforma',
    cerrado: 'Cerrado: ',
    dia: 'Día',
    abre: 'Abre',
    cierra: 'Cierra',
    closed: 'Closed',
    regla: 'Regla oficial',
    descH: 'Descripciones con su conteo',
    lblEs: 'Español',
    lblEn: 'Inglés',
    conteo: (n: number, lim: number | null) =>
      lim === null ? `${n} caracteres · sin límite publicado` : `${n} de ${lim.toLocaleString('en-US')} caracteres`,
    fuente: 'Fuente oficial',
    catH: 'Categoría',
    escala: (
      <>
        Las herramientas que sostienen estas fichas cobran cada mes: {L(MOZ, 'Moz Local')} va de USD 16 a 40 al mes por
        ubicación. El kit cuesta USD 79 una vez y tus fichas quedan a tu nombre.
      </>
    ),
    comoH: 'Cómo se entrega',
    como: [
      ['01', 'Pides el kit', 'Llenas el formulario de abajo con tus datos, como los tienes hoy.'],
      ['02', 'Te escribimos', 'Te mandamos por correo la forma de pago.'],
      ['03', 'Lo recibes', 'En 2 días hábiles te llega el .zip por correo, listo para copiar y pegar.'],
    ] as [string, string, string][],
    noH: 'Qué NO hace',
    no: [
      'No entra a tus cuentas ni da de alta por ti: tú pegas los datos.',
      'No revisa sitios de terceros: tú pegas las ligas de tus fichas.',
      'No asegura que un buscador o una IA te muestre: cada plataforma decide.',
      'No sirve para escuelas ni colegios.',
    ],
    pedirH: 'Pide tu kit',
    pedirSub: 'Escribe tus datos como los tienes hoy. Nosotros los dejamos iguales para cada plataforma.',
    faqH: 'Preguntas',
    faq: [
      [
        '¿Por qué Bing Places si nadie usa Bing?',
        'Porque ChatGPT y Copilot se apoyan en Bing para buscar. BrightLocal revisó 200,085 búsquedas locales en ChatGPT: casi no usó el Perfil de Google, y Yelp salió como fuente para el 84.65 % de los negocios.',
      ],
      [
        '¿Ustedes dan de alta mis fichas?',
        'No. Te damos todo listo para pegar y una guía paso a paso en español. Tú das de alta cada ficha, y así queda a tu nombre.',
      ],
      [
        '¿Qué es el error 422 de Bing?',
        'Es el aviso de Bing cuando no acepta un dato: un símbolo, un formato o una ficha repetida. La guía del kit te dice qué revisar.',
      ],
      ['¿Cuánto cuesta y cómo pago?', `USD ${PRECIO}, una sola vez. No es mensualidad. Pides el kit aquí y te escribimos con la forma de pago.`],
      [
        '¿Me asegura salir en ChatGPT?',
        'No. Cada plataforma decide a quién muestra. El kit deja tus datos completos e iguales en todos lados.',
      ],
    ] as [string, string][],
    otro: { href: '/kit-visibilidad-ia', label: '¿Tienes página web? Mira el kit de visibilidad en IA bilingüe' },
    siguiente: { href: '/kit-seo-contratistas', label: '¿Contratista? Arma también tus páginas por servicio y ciudad (USD 149).' },
    yelp: (
      <>
        ¿Una reseña falsa en Yelp?{' '}
        <a href="/quitar-resena-yelp" className="liga">
          Kit para quitar una reseña de Yelp
        </a>{' '}
        (USD 49).
      </>
    ),
  },
  en: {
    path: EN_PATH,
    nombre: 'Bing Places, Apple Maps & Yelp Listing Kit',
    title: 'Bing Places & Apple Business Connect Setup Kit',
    desc: 'ChatGPT barely reads your Google profile; it leans on Yelp and Bing. Bilingual kit: Bing Places, Apple Business Connect and Yelp listings to paste. USD 79.',
    h1: 'Only on Google? ChatGPT looks for you on Bing Places and Yelp',
    tension: (
      <>
        ChatGPT barely uses your Google Business Profile to recommend local businesses: it leans on Yelp and Bing.{' '}
        {L(BRIGHTLOCAL, 'BrightLocal')} measured it across 200,085 local searches, and Yelp showed up as a source for 84.65% of
        businesses.
      </>
    ),
    zoom: (
      <>
        Since November 10, 2026 you can also claim your business inside ChatGPT ({L(OPENAI, 'OpenAI')}). Signing up on each
        site takes time and every form asks for things a little differently. With the kit you copy and paste your details, the
        same everywhere.
      </>
    ),
    muestraHeroCap: 'Real sample · Plomería Hernández, San Antonio (fictional business)',
    telLbl: 'Phone',
    dirLbl: 'Address',
    horBingLbl: 'Hours for Bing Places',
    acercaLbl: (n: number, lim: number) => `Apple “About” · ${n} of ${lim} characters`,
    muestraHeroMas: 'See the full sample ↓',
    precio: 'one time',
    llega:
      'For Latino-owned local businesses in the U.S.: home services, restaurants, clinics, auto shops and salons. Delivered by email in 2 business days.',
    pedir: 'Get my kit',
    paraH: 'Who it’s for',
    para: 'For the owner who already took care of their Google listing and has no listings, or wrong ones, on Bing Places, Apple Maps, Yelp and ChatGPT.',
    traeH: 'What the kit includes',
    trae: [
      'Your master listing: name, address the way the U.S. Postal Service (USPS) writes it, phone in international format and hours',
      'Your hours written the way each site asks for them',
      'Descriptions in English and Spanish for each site, within its character limit',
      'The right category for you on Bing, Apple, Yelp and ChatGPT',
      'Step-by-step guide (in Spanish) to sign up and get verified on each one. It covers the most common errors: Bing’s 422 error and hours Apple doesn’t update',
      'A checklist to compare your listings: you paste the links and tick what matches',
      'Everything in one .zip by email',
    ],
    muestraH: 'The full sample',
    muestraSub: 'This is what Plomería Hernández, a fictional business, would get. It comes as is from the program that builds every kit.',
    maestraH: 'Your master listing',
    fila: {
      nombre: 'Name',
      direccion: 'Address',
      telefono: 'Phone',
      telIntl: 'international format',
      sitio: 'Website',
      giro: 'Type of business',
      idiomas: 'Languages',
      horario: 'Hours',
    },
    antes: 'What the owner typed: ',
    horarioH: 'Your hours on each site',
    cerrado: 'Closed: ',
    dia: 'Day',
    abre: 'Opens',
    cierra: 'Closes',
    closed: 'Closed',
    regla: 'Official rule',
    descH: 'Descriptions with their character count',
    lblEs: 'Spanish',
    lblEn: 'English',
    conteo: (n: number, lim: number | null) =>
      lim === null ? `${n} characters · no published limit` : `${n} of ${lim.toLocaleString('en-US')} characters`,
    fuente: 'Official source',
    catH: 'Category',
    escala: (
      <>
        The tools that keep these listings up charge every month: {L(MOZ, 'Moz Local')} runs USD 16 to 40 a month per
        location. The kit costs USD 79 one time and your listings stay in your name.
      </>
    ),
    comoH: 'How you get it',
    como: [
      ['01', 'You ask for the kit', 'Fill out the form below with your details, the way you have them today.'],
      ['02', 'We email you', 'We send you the payment details by email.'],
      ['03', 'You get it', 'Within 2 business days the .zip arrives by email, ready to copy and paste.'],
    ] as [string, string, string][],
    noH: 'What it doesn’t do',
    no: [
      'It does not log into your accounts or sign you up: you paste the details.',
      'It does not check third-party sites: you paste the links to your listings.',
      'It does not promise that a search engine or an AI will show you: each site decides.',
      'It is not for schools.',
    ],
    pedirH: 'Get your kit',
    pedirSub: 'Type your details the way you have them today. We make them match on every site.',
    faqH: 'Questions',
    faq: [
      [
        'Why Bing Places if nobody uses Bing?',
        'Because ChatGPT and Copilot lean on Bing to search. BrightLocal checked 200,085 local searches in ChatGPT: it barely used Google Business Profile, and Yelp showed up as a source for 84.65% of businesses.',
      ],
      [
        'Do you sign up my listings for me?',
        'No. We give you everything ready to paste and a step-by-step guide. You sign up each listing, so it stays in your name.',
      ],
      [
        'What is Bing’s 422 error?',
        'It is Bing’s warning when it won’t accept a detail: a symbol, a format or a duplicate listing. The kit’s guide tells you what to check.',
      ],
      ['How much is it and how do I pay?', `USD ${PRECIO}, one time. Not a subscription. Ask for the kit here and we email you how to pay.`],
      [
        'Does it make sure I show up on ChatGPT?',
        'No. Each site decides who it shows. The kit leaves your details complete and the same everywhere.',
      ],
    ] as [string, string][],
    otro: { href: '/en/ai-visibility-fix-kit', label: 'Have a website? See the Bilingual AI Visibility Fix Kit' },
    siguiente: { href: '/en/roofing-seo-kit', label: 'Contractor? Also get your service and city pages (USD 149).' },
    yelp: (
      <>
        Fake review on Yelp?{' '}
        <a href="/en/how-to-remove-yelp-review" className="liga">
          Yelp Review Removal Kit
        </a>{' '}
        (USD 49).
      </>
    ),
  },
};

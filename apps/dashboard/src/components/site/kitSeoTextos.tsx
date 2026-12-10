import type { ReactNode } from 'react';

/**
 * Producto p-010 «Kit de SEO para contratistas: páginas por servicio y ciudad» · textos ES/EN de la página, en el orden
 * del pitch (rótulo → h1 → tensión con la cifra → emoción → por qué ahora → muestra → precio y un botón → generador →
 * qué trae → muestra completa → por qué cada ciudad pide algo tuyo → escala → cómo se entrega → qué no hace → pedir →
 * preguntas). Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Cifras: medición propia de noviembre de 2026 (8 de 76), LocaliQ vía Rankure (USD 101.49 por cliente de techos),
 * Rankure (agencia USD 599 a 2,196 al mes) y Bripe Media (web nueva USD 1,600). Los datos de la muestra NO van aquí:
 * salen de data/kit-seo-contratistas/muestra.json y reglas.json.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/kit-seo-contratistas';
export const EN_PATH = '/en/roofing-seo-kit';
export const PRECIO = 149;
export const PRODUCTO = 'p-010';
export const RANKURE = 'https://rankure.io/roofing-seo-pricing';
export const BRIPE = 'https://design.bripemedia.com/seo-for-contractors';

const L = (href: string, t: ReactNode) => (
  <a href={href} className="liga" rel="noopener">
    {t}
  </a>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit de SEO para contratistas: páginas por servicio y ciudad',
    title: 'SEO para contratistas: páginas por ciudad',
    desc: '¿No sales en Google en las ciudades donde trabajas? Kit en inglés y español: una página por servicio y por ciudad, lista para pegar. USD 149 una vez.',
    h1: '¿Pagas anuncios porque no sales en Google? SEO para contratistas: tus páginas por servicio y ciudad',
    tension:
      'Cuando alguien busca tu servicio en una ciudad donde trabajas, Google enseña a quien tiene una página para eso. Revisamos 76 webs de contratistas hispanos en EE. UU. en noviembre de 2026: solo el 10.5 % (8 de 76) le dice a Google su nombre, su teléfono y su dirección en el formato que Google lee.',
    emocion: (
      <>
        Sin esa página, ese cliente te cuesta un anuncio. En búsqueda pagada, cada cliente de techos costó 101 dólares, el más
        caro de los oficios (LocaliQ, datos de 2020 a 2021, citado por {L(RANKURE, 'Rankure')}).
      </>
    ),
    zoom: 'Google y ChatGPT recomiendan al negocio que dice claro qué hace y dónde. Pides el kit, te escribimos con la forma de pago y recibes tus páginas listas para pegar en WordPress, Wix o Squarespace.',
    muestraHeroCap: 'Muestra real · Techos García, San Antonio (negocio ficticio)',
    asiTeVe: 'Así te ve Google',
    letrasTitle: (n: number) => `Título: ${n} de 58 letras`,
    letrasMeta: (n: number) => `Descripción: ${n} de 155`,
    tuPagina: 'Tu página',
    muestraHeroMas: 'Ver la página completa y el código ↓',
    precio: 'una vez',
    llega:
      'Para contratistas latinos en EE. UU.: techos, aire, plomería y jardinería. Llega por correo 2 días hábiles después de tus textos.',
    pedir: 'Pedir mi kit',
    generadorH: 'Arma gratis tu primera página',
    generadorSub: 'Un servicio y una ciudad, en inglés y en español. Se arma aquí mismo; no guardamos lo que escribes.',
    traeH: 'Qué trae el kit',
    trae: [
      'Una página por cada servicio (hasta 10) y una por cada ciudad donde trabajas (hasta 15), en inglés y en español.',
      'En cada página, el título y la descripción que enseña Google, ya medidos: título de 58 letras o menos y descripción de 80 a 155.',
      'Preguntas frecuentes de tu oficio, con tu teléfono: 6 en cada página de servicio y 3 en cada página de ciudad.',
      'Tus datos (nombre, teléfono y ciudades donde trabajas) escritos como los lee Google, listos para pegar.',
      'Las ligas que le dicen a Google que tu página en inglés y la de español son la misma.',
      'Botón para llamarte y para tu WhatsApp.',
      'Todo en HTML y en texto, para WordPress, Wix o Squarespace.',
      'Guía en español para publicarlas, ligarlas entre sí y pedirle a Google que las lea.',
      'La lista de qué escribir tú en cada ciudad: un trabajo real, un detalle del lugar y una foto.',
      'Todo en un .zip por correo.',
    ],
    muestraH: 'La página completa de la muestra',
    muestraSub: 'Esto saldría para Techos García, un techador ficticio de San Antonio. Sale tal cual del programa que arma cada kit.',
    lblEs: 'Español',
    lblEn: 'Inglés',
    verCodigo: 'Ver el código para pegar (HTML)',
    antes: 'Lo que escribió el dueño: ',
    porqueH: 'Por qué cada ciudad pide algo tuyo',
    porque: 'Google castiga las páginas casi iguales hechas solo para salir en cada ciudad. Por eso el kit solo arma ciudades donde sí trabajas, y cada una lleva un trabajo real y un detalle del lugar que escribes tú. Si dos ciudades se parecen de más, te pedimos escribir más antes de entregarte.',
    reglaGoogle: 'Regla de Google',
    escala: (
      <>
        Una agencia de SEO para techos cobra de USD 599 a 2,196 al mes ({L(RANKURE, 'Rankure')}) y una web nueva con páginas
        por ciudad en dos idiomas, USD 1,600 una vez ({L(BRIPE, 'Bripe Media')}). El kit cuesta USD 149 una vez y las páginas
        son tuyas.
      </>
    ),
    comoH: 'Cómo se entrega',
    como: [
      ['01', 'Lo pides', 'Pides el kit con tus servicios y tus ciudades.'],
      ['02', 'Te escribimos', 'Te escribimos de victor@omona.tech con la forma de pago y una hoja corta: por cada ciudad, un trabajo real y un detalle del lugar.'],
      ['03', 'Te llega', 'Dos días hábiles después de que nos mandas la hoja, recibes el .zip por correo.'],
    ] as [string, string, string][],
    noH: 'Qué NO hace',
    no: [
      'No promete posiciones ni llamadas: Google decide quién sale.',
      'No publica en tu web ni entra a tus cuentas: tú pegas las páginas.',
      'No inventa reseñas, licencias ni trabajos.',
      'No es agencia ni mensualidad.',
      'No es para escuelas ni colegios.',
    ],
    pedirH: 'Pide tu kit',
    pedirSub: 'Escribe tus servicios y las ciudades donde de verdad trabajas.',
    faqH: 'Preguntas',
    faq: [
      [
        '¿Esto es SEO o solo plantillas?',
        'Son páginas para tu web con lo que Google lee para entender qué haces y dónde. Lo que las hace tuyas es tu trabajo real en cada ciudad.',
      ],
      ['¿Me asegura salir primero en Google?', 'No. Google decide quién sale. El kit te deja bien escritas las páginas que hoy te faltan.'],
      [
        '¿Sirve si mi web está en Wix o Squarespace?',
        'Sí. Pegas el texto en una página nueva y llenas el título y la descripción en sus ajustes. La guía trae los pasos.',
      ],
      [
        '¿Por qué tengo que escribir algo de cada ciudad?',
        'Porque Google castiga las páginas casi iguales por ciudad. Un trabajo real y un detalle del lugar hacen cada página distinta y útil.',
      ],
      ['¿Cuánto cuesta y cómo pago?', `USD ${PRECIO} una vez, sin mensualidad. Te escribimos con la forma de pago.`],
    ] as [string, string][],
    relacionadas: [
      { href: '/blog/seo-para-contratistas-paginas-por-ciudad', label: 'Guía: la lista de SEO para techeros y contratistas, página por página' },
      { href: '/blog/como-aparecer-en-chatgpt-contratistas', label: 'Cómo aparecer en ChatGPT si eres contratista' },
      { href: '/kit-fichas-bing-apple-yelp', label: 'Kit de fichas en Bing, Apple y Yelp' },
      { href: '/verificador-visibilidad-ia', label: '¿Te encuentra ChatGPT? Revisión gratis' },
      { href: '/comercial-ia/contratistas', label: 'Contestadora bilingüe para contratistas' },
    ],
  },
  en: {
    path: EN_PATH,
    nombre: 'Roofing SEO Kit: Service and City Pages for Contractors',
    title: 'Roofing SEO Kit: Service and City Pages',
    desc: 'Not showing up on Google in the towns you work? One page per service and per city, in English and Spanish, ready to paste. USD 149 one time, no retainer.',
    h1: 'Roofing SEO without the monthly retainer: your service and city pages, ready to paste',
    tension:
      'When someone searches for your service in a town you cover, Google shows whoever has a page for it. Without one, you do not show up on Google there. We checked 76 websites of Hispanic-owned contractors in the U.S. in November 2026: only 10.5% (8 of 76) tell Google their name, phone and address in the format Google reads.',
    emocion: (
      <>
        Without that page, that customer costs you an ad. Each roofing lead cost 101 dollars in paid search, the highest of
        the home-service trades (LocaliQ, 2020–2021 data, cited by {L(RANKURE, 'Rankure')}).
      </>
    ),
    zoom: 'Google and ChatGPT recommend the business that says clearly what it does and where. Ask for the kit, we email you the payment details, and you get your pages ready to paste into WordPress, Wix or Squarespace.',
    muestraHeroCap: 'Real sample · Techos García, San Antonio (fictional business)',
    asiTeVe: 'How Google shows you',
    letrasTitle: (n: number) => `Title: ${n} of 58 characters`,
    letrasMeta: (n: number) => `Description: ${n} of 155`,
    tuPagina: 'Your page',
    muestraHeroMas: 'See the full page and the code ↓',
    precio: 'one time',
    llega:
      'For Latino-owned contractors in the U.S.: roofing, HVAC, plumbing and landscaping. Delivered by email 2 business days after you send us your notes.',
    pedir: 'Get my kit',
    generadorH: 'Build your first page for free',
    generadorSub: 'One service and one city, in English and Spanish. It is built right here; we do not save what you type.',
    traeH: 'What the kit includes',
    trae: [
      'One page for each service (up to 10) and one for each city you work in (up to 15), in English and Spanish.',
      'On every page, the title and description Google shows, already measured: a title of 58 characters or fewer and a description of 80 to 155.',
      'Frequently asked questions for your trade, with your phone: 6 on each service page and 3 on each city page.',
      'Your details (name, phone and the cities you work in) written the way Google reads them, ready to paste.',
      'The links that tell Google your English page and your Spanish page are the same page.',
      'A button to call you and one for your WhatsApp.',
      'Everything in HTML and plain text, for WordPress, Wix or Squarespace.',
      'A guide in Spanish to publish them, link them to each other and ask Google to read them.',
      'The list of what you write for each city: a real job, a local detail and a photo.',
      'Everything in one .zip by email.',
    ],
    muestraH: 'The full sample page',
    muestraSub: 'This is what Techos García, a fictional roofer in San Antonio, would get. It comes as is from the program that builds every kit.',
    lblEs: 'Spanish',
    lblEn: 'English',
    verCodigo: 'See the code to paste (HTML)',
    antes: 'What the owner typed: ',
    porqueH: 'Why every city page needs something from you',
    porque: 'Google penalizes nearly identical pages made only to show up in each city. That is why the kit only builds cities where you really work, and each one carries a real job and a local detail you write. If two cities look too alike, we ask you to write more before we deliver.',
    reglaGoogle: 'Google’s rule',
    escala: (
      <>
        A roofing SEO agency charges USD 599 to 2,196 a month ({L(RANKURE, 'Rankure')}), and a new website with city pages in
        two languages, USD 1,600 one time ({L(BRIPE, 'Bripe Media')}). The kit costs USD 149 one time and the pages are yours.
      </>
    ),
    comoH: 'How you get it',
    como: [
      ['01', 'You ask for it', 'Ask for the kit with your services and your cities.'],
      ['02', 'We email you', 'We write from victor@omona.tech with the payment details and a short sheet: for each city, a real job and a local detail.'],
      ['03', 'You get it', 'Two business days after you send us the sheet, the .zip arrives by email.'],
    ] as [string, string, string][],
    noH: 'What it doesn’t do',
    no: [
      'It does not promise rankings or calls: Google decides who shows up.',
      'It does not publish on your website or log into your accounts: you paste the pages.',
      'It does not make up reviews, licenses or jobs.',
      'It is not an agency or a monthly fee.',
      'It is not for schools.',
    ],
    pedirH: 'Get your kit',
    pedirSub: 'Write your services and the cities where you really work.',
    faqH: 'Questions',
    faq: [
      [
        'Is this SEO or just templates?',
        'They are pages for your website with what Google reads to understand what you do and where. What makes them yours is your real work in each city.',
      ],
      ['Does it make sure I show up first on Google?', 'No. Google decides who shows up. The kit gives you the pages you are missing today, written well.'],
      [
        'Does it work if my website is on Wix or Squarespace?',
        'Yes. You paste the text into a new page and fill in the title and description in its settings. The guide has the steps.',
      ],
      [
        'Why do I have to write something about each city?',
        'Because Google penalizes nearly identical city pages. A real job and a local detail make each page different and useful.',
      ],
      ['How much is it and how do I pay?', `USD ${PRECIO} one time, no monthly fee. We email you how to pay.`],
    ] as [string, string][],
    relacionadas: [
      { href: '/blog/roofing-seo-service-and-city-pages', label: 'Roofing SEO checklist: service and city pages, page by page' },
      { href: '/blog/how-contractors-show-up-on-chatgpt', label: 'How to get your contractor business on ChatGPT' },
      { href: '/en/bing-places-listing-kit', label: 'Bing Places, Apple Maps & Yelp Listing Kit' },
      { href: '/en/ai-visibility-checker', label: 'Does ChatGPT find you? Free check' },
      { href: '/en/commercial-ai/contractors', label: 'Bilingual answering service for contractors' },
    ],
  },
};

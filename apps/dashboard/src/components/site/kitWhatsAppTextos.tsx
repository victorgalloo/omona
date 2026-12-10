import type { ReactNode } from 'react';

/**
 * Producto p-004 «Kit de WhatsApp Business bilingüe» · textos ES/EN de la página, en el orden del pitch
 * (tensión → cifra → por qué ahora → muestra antes del precio → escala → precio y un botón). Nombre, promesa y
 * precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí. Cada cifra liga a su fuente:
 * Pew (uso de WhatsApp entre adultos hispanos de EE. UU., 2026), Meta (marketing por WhatsApp a números de EE. UU.)
 * y la medición propia de 593 páginas de negocios hispanos (noviembre de 2026).
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/kit-whatsapp-business';
export const EN_PATH = '/en/whatsapp-business-kit';
export const PEW = 'https://www.pewresearch.org/internet/fact-sheet/social-media/';
export const META_MKT = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/get-started';
export const PRECIO = 49;

const L = (href: string, t: ReactNode) => (
  <a href={href} className="liga" rel="noopener">
    {t}
  </a>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit de WhatsApp Business bilingüe',
    title: 'Link de WhatsApp y QR gratis | Kit de WhatsApp Business',
    desc: 'Crea gratis tu link de WhatsApp con el mensaje ya escrito y su código QR. Y si quieres todo listo, el kit bilingüe para tu oficio: USD 49.',
    h1: '¿Tus clientes no saben cómo escribirte? Haz tu link de WhatsApp gratis',
    tension: (
      <>
        En EE. UU., 56 de cada 100 adultos hispanos usan WhatsApp ({L(PEW, 'Pew, 2026')}). Pero de 593 páginas de negocios hispanos que revisamos en noviembre de 2026, solo el 2.2 % tiene WhatsApp.
      </>
    ),
    zoom: 'Desde abril de 2025, Meta ya no entrega publicidad por WhatsApp a números de EE. UU. Ahora el chat lo empieza tu cliente: con tu link, tu código QR (el cuadrito que se escanea con la cámara) o un botón en tu página.',
    muestraHeroCap: 'Muestra real · Limpiezas Morales, Houston (negocio ficticio)',
    clienteEscribe: 'Tu cliente escribe:',
    clienteMsg: 'Hola, vi su información y quiero un precio.',
    contestas: (atajo: string) => `Tú contestas con ${atajo}:`,
    muestraHeroMas: 'Ver el kit de muestra completo ↓',
    precio: 'una vez',
    llega: 'Para oficios y servicios latinos en EE. UU.: limpieza, jardinería, plomería, climas, salones y talleres. Te llega por correo en 2 días hábiles.',
    pedir: 'Pedir mi kit',
    herrLiga: 'o haz tu link gratis ↓',
    herrH: 'Generador de link de WhatsApp y código QR, gratis',
    herrSub: 'Escribe tu número y el mensaje que quieres recibir. Te damos el link y su QR. No se guarda nada: todo pasa en tu navegador.',
    guia: { href: '/blog/como-crear-link-de-whatsapp-con-mensaje', label: 'Guía: cómo crear un link de WhatsApp con mensaje y su QR, con 5 ejemplos listos' },
    plantillasH: 'Mensajes listos para pegar en tu WhatsApp:',
    plantillas: [
      { href: '/blog/mensajes-de-seguimiento-a-clientes', label: 'Mensajes de seguimiento a clientes' },
      { href: '/blog/recordatorio-y-mensaje-de-confirmacion-de-cita', label: 'Mensaje de confirmación de cita' },
      { href: '/blog/recordatorio-de-pago-mensajes-de-cobranza', label: 'Mensaje de recordatorio de pago' },
    ],
    escala:
      'De esas 593 páginas, 35 de cada 100 solo ofrecen el teléfono, y apenas 4 tienen un link con el mensaje ya escrito. Si tu cliente te escribe con un toque, te gana el que contesta primero: tú.',
    traeH: 'Qué trae el kit',
    trae: [
      'Textos de tu perfil en español e inglés: descripción, horario y zona',
      'Tu catálogo de servicios listo para capturar, con los precios “desde” que tú nos das',
      'Saludo y mensaje de ausencia en los dos idiomas',
      '15 respuestas rápidas con atajos: /precio, /visita, /fotos, /zona, /pago y más',
      'Etiquetas para ordenar a tus clientes',
      'Un link con mensaje ya escrito para cada servicio',
      'QR para tu camioneta, tus volantes y tu tarjeta',
      'El código del botón de WhatsApp para tu página',
      'Pasos en español para la app gratis WhatsApp Business (Android y iPhone)',
    ],
    muestraH: 'Muestra real del kit',
    muestraSub: 'Salida de nuestro generador para un negocio ficticio: Limpiezas Morales, limpieza de casas en Houston.',
    respuestasLbl: 'Respuestas rápidas',
    lblEs: 'Español',
    lblEn: 'Inglés',
    ausenciaLbl: 'Mensaje de ausencia',
    botonLbl: 'Botón para tu página (pegar antes de </body>)',
    comoH: 'Cómo te llega',
    como: [
      ['01', 'Lo pides', 'Llenas el formulario de abajo con tu oficio, tus servicios y tu horario.'],
      ['02', 'Te escribimos', 'Te mandamos por correo la forma de pago.'],
      ['03', 'Lo recibes', 'En 2 días hábiles te llega el kit en un .zip, listo para pegar en tu teléfono.'],
    ] as [string, string, string][],
    noH: 'Qué no hace',
    no: [
      'No se conecta al sistema de pago de WhatsApp para empresas ni manda mensajes por ti.',
      <>No sirve para mandar publicidad: desde abril de 2025 Meta no la entrega a números de EE. UU. ({L(META_MKT, 'fuente de Meta')})</>,
      'Sirve para las conversaciones que empieza tu cliente.',
      'No te promete ventas: te deja listo para contestar rápido y en el idioma de tu cliente.',
      'No inventa precios: usa los que tú nos das.',
    ] as ReactNode[],
    pedirH: 'Pide tu kit',
    pedirSub: `USD ${PRECIO} una vez. Con estos datos armamos tu kit; te escribimos con el pago.`,
    faqH: 'Preguntas',
    faq: [
      [
        '¿Cómo hago un link de WhatsApp?',
        'Escribe tu número con código de país en el generador de arriba. Te da un link wa.me y su QR. Quien lo abre cae en un chat contigo con el mensaje ya escrito.',
      ],
      [
        '¿Necesito WhatsApp Business o sirve el normal?',
        'El link y el QR sirven con los dos. El kit es para la app gratis WhatsApp Business, que trae catálogo, respuestas rápidas y mensaje de ausencia.',
      ],
      ['¿Cuánto cuesta el kit?', `USD ${PRECIO}, una sola vez. No es mensualidad.`],
      ['¿Pueden mandar mensajes por mí?', 'No. El kit no se conecta al sistema de pago de WhatsApp. Tú contestas desde tu teléfono, con los textos listos.'],
    ] as [string, string][],
    otro: { href: '/verificador-embudo-bilingue', label: 'Revisa gratis si tus clientes te pueden escribir al momento' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Bilingual WhatsApp Business Kit',
    title: 'Free WhatsApp QR Code Generator & Link | Business Kit',
    desc: 'Create your WhatsApp link with a pre-written message and its QR code, free. Want it all set up? Get the bilingual kit for your trade: USD 49.',
    h1: 'Customers can’t text you? Free WhatsApp QR code generator and link',
    tension: (
      <>
        In the US, 56% of Hispanic adults use WhatsApp ({L(PEW, 'Pew, 2026')}). Yet of 593 Hispanic business websites we checked in November 2026, only 2.2% offer WhatsApp.
      </>
    ),
    zoom: 'Since April 2025, Meta no longer delivers WhatsApp marketing messages to US numbers. Now the customer starts the chat: with your link, your QR code (the little square people scan with their phone camera) or a button on your site.',
    muestraHeroCap: 'Real sample · Limpiezas Morales, Houston (made-up business)',
    clienteEscribe: 'Your customer writes:',
    clienteMsg: 'Hi, I saw your info and would like a price.',
    contestas: (atajo: string) => `You reply with ${atajo}:`,
    muestraHeroMas: 'See the full sample kit ↓',
    precio: 'one time',
    llega: 'For Latino trades and local services in the US: cleaning, landscaping, plumbing, HVAC, salons and auto shops. Arrives by email in 2 business days.',
    pedir: 'Get my kit',
    herrLiga: 'or make your free link ↓',
    herrH: 'Free WhatsApp link and QR code generator',
    herrSub: 'Type your number and the message you want to receive. You get the link and its QR code. Nothing is saved: it all happens in your browser.',
    guia: { href: '/blog/how-to-create-whatsapp-qr-code-for-business', label: 'Guide: how to create a WhatsApp QR code for your business, with 5 ready links' },
    plantillasH: 'Ready-to-paste WhatsApp messages:',
    plantillas: [
      { href: '/blog/quote-follow-up-text-examples', label: 'Quote follow-up text examples' },
      { href: '/blog/appointment-reminder-text-templates', label: 'Appointment reminder text templates' },
      { href: '/blog/past-due-invoice-email-collection-letter-template', label: 'Past due invoice messages and collection letter' },
    ],
    escala:
      'Of those 593 sites, 35 in 100 only offer a phone number, and just 4 have a link with the message already written. When customers can text you in one tap, you get the first word.',
    traeH: 'What the kit includes',
    trae: [
      'Profile texts in English and Spanish: description, hours and service area',
      'Your service catalog ready to enter, with the “from” prices you give us',
      'Greeting and away message in both languages',
      '15 quick replies with shortcuts: /precio, /visita, /fotos, /zona, /pago and more',
      'Labels to sort your customers',
      'A link with a pre-written message for each service',
      'QR codes for your truck, flyers and business card',
      'The WhatsApp button code for your website',
      'Step-by-step guide for the free WhatsApp Business app (Android and iPhone)',
    ],
    muestraH: 'Real sample kit',
    muestraSub: 'Output of our generator for a made-up business: Limpiezas Morales, house cleaning in Houston.',
    respuestasLbl: 'Quick replies',
    lblEs: 'Spanish',
    lblEn: 'English',
    ausenciaLbl: 'Away message',
    botonLbl: 'Button for your site (paste before </body>)',
    comoH: 'How you get it',
    como: [
      ['01', 'You ask', 'Fill out the form below with your trade, your services and your hours.'],
      ['02', 'We email you', 'We send you the payment details by email.'],
      ['03', 'You get it', 'Within 2 business days you get the kit as a .zip, ready to paste into your phone.'],
    ] as [string, string, string][],
    noH: 'What it does not do',
    no: [
      'It does not connect to WhatsApp’s paid business system or send messages for you.',
      <>It is not for sending ads: since April 2025 Meta does not deliver them to US numbers ({L(META_MKT, 'Meta source')})</>,
      'It is for the conversations your customer starts.',
      'It does not promise sales: it gets you ready to reply fast and in your customer’s language.',
      'It does not make up prices: it uses the ones you give us.',
    ] as ReactNode[],
    pedirH: 'Get your kit',
    pedirSub: `USD ${PRECIO} one time. We build your kit with these details and email you how to pay.`,
    faqH: 'Questions',
    faq: [
      [
        'How do I create a WhatsApp link?',
        'Type your number with its country code in the generator above. It gives you a wa.me link and its QR code. Whoever opens it lands in a chat with you, with the message already written.',
      ],
      [
        'Do I need WhatsApp Business?',
        'The link and the QR code work with both. The kit is for the free WhatsApp Business app, which has a catalog, quick replies and an away message.',
      ],
      ['How much is the kit?', `USD ${PRECIO}, one time. Not a subscription.`],
      ['Can you send messages for me?', 'No. The kit does not connect to WhatsApp’s paid business system. You reply from your phone, with the texts ready.'],
    ] as [string, string][],
    otro: { href: '/en/speed-to-lead-checker', label: 'Check for free if customers can reach you right away' },
  },
};

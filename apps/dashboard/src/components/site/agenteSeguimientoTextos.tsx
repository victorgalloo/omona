import type { ReactNode } from 'react';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-007 «Agente de seguimiento por WhatsApp» · textos ES/EN de la página, en el orden del pitch
 * (tensión → cifra → zoom out → muestra antes del precio → escala → precio y un botón). Nombre, promesa y precio los
 * fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí. Cada cifra liga a su fuente
 * (oportunidad o-029): muestra de un proveedor de CRM (552 conversaciones, México, 2026), Belkins (correo, 2025),
 * Meta (ventana de 24 h) y quickwa (plantillas de marketing a números de EE. UU.).
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/agente-seguimiento-whatsapp';
export const EN_PATH = '/en/quote-follow-up-agent';
export const ALO = 'https://alogestorhub.com/blog/como-dar-seguimiento-whatsapp-sin-molestar';
export const BELKINS = 'https://belkins.io/blog/sales-follow-up-statistics';
export const META_24H = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing#customer-service-window-csw';
export const QUICKWA = 'https://quickwa.com/blog/whatsapp-statistics-usa-2026';
// Sin precio propio desde el 2-dic-2026: va incluido en los planes de empleados digitales (`INCLUIDO_PLANES`).
export const CUPO = 10;

export const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const L = (href: string, t: ReactNode) => (
  <a href={href} className={ligaCls} rel="noopener">
    {t}
  </a>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Agente de seguimiento por WhatsApp',
    title: 'Mensajes de seguimiento a clientes por WhatsApp | Omona',
    desc: 'Cada mañana un agente te manda por WhatsApp los mensajes de seguimiento del día ya escritos y los envías con un toque. Gratis: escribe los tuyos.',
    tension: (
      <>
        Mandas el precio, te dejan en visto y nadie vuelve a escribir. De 552 conversaciones de WhatsApp en 12 negocios de México, 36 % terminó con un mensaje del negocio sin respuesta y solo 3 % recibió un segundo intento ({L(ALO, 'muestra de un proveedor de software de ventas, 2026')}).
      </>
    ),
    h1: 'Mensajes de seguimiento a clientes por WhatsApp, escritos por un agente para que no te dejen en visto',
    zoom:
      'Un programa lleva esa lista por ti. Cada mañana te dice a quién le toca y te da el mensaje ya escrito, en español o en inglés. Tú das un toque y sale desde tu número. Le decimos empleado digital o agente: trabaja solo y tiene una sola meta, tu seguimiento. Otros recuerdan citas, hacen que te encuentren en Google o cobran lo que te deben.',
    para: 'Para negocios que cotizan y venden por WhatsApp desde su propio número, en México y EE. UU.: oficios, talleres, clínicas, salones, seguros, inmobiliarias.',
    llega: 'Te lo entregamos funcionando: eso es llave en mano. Tú no instalas ni configuras nada. Lo vigilamos todos los días y cuidamos que dé resultado. Sabemos de ventas: cada mensaje se arma según lo que pasó con ese cliente.',
    muestraHeroCap: 'Muestra real · lo que te llega cada mañana',
    muestraHeroMas: (n: number) => `y ${n} más en la lista de hoy ↓`,
    pedir: 'Pedir mi agente',
    guia: { href: '/blog/mensajes-de-seguimiento-a-clientes', label: 'Mensajes de seguimiento a clientes: 15 ejemplos según lo que pasó, con el día de cada uno' },
    herrLiga: 'Escribe tus mensajes gratis ↓',
    herrH: 'Gratis: escribe tus mensajes de seguimiento a clientes',
    herrSub:
      'Elige qué pasó, pon su nombre y qué te pidió: salen los 3 toques y el cierre con su día, en español y en inglés, cada uno con liga para abrir WhatsApp con el texto. No usa IA y nada sale de tu navegador.',
    escala:
      'Para darle tamaño: en esa muestra, de cada 10 conversaciones que empezó un cliente, casi 4 terminaron con el negocio hablando solo, y de cada 100, solo 3 recibieron un segundo mensaje.',
    diaH: 'Qué hace el agente cada día',
    dia: [
      ['Registras en 10 segundos', 'Le mandas al agente por WhatsApp una línea: «Laura, 81 1234 5678, minisplit, precio».'],
      ['Tu lista cada mañana', 'A las 8:00 te llega a quién le toca hoy y su mensaje, redactado según lo que pasó y en el idioma del cliente.'],
      ['Un toque y sale', 'Cada mensaje trae su liga: la tocas, WhatsApp se abre con el texto y lo mandas desde tu número.'],
      ['Tres toques y un cierre', 'A 1, 3 y 7 días, y un cierre amable a los 14. Cada uno trae algo nuevo; nunca «¿ya viste mi mensaje?».'],
      ['Tú dices cuándo parar', 'Le contestas «contestó Laura», «compró Laura» o «no escribir Laura» y sale de la lista.'],
      ['Resumen semanal', 'Una página: cuántos retomaste, cuántos contestaron y cuántos cerraste.'],
    ] as [string, string][],
    muestraH: 'Muestra: la lista de una mañana',
    muestraSub:
      'Negocio ficticio: Climas Rivera, minisplits en Monterrey, NL. Es la salida del agente tal cual, sin retoques, del 1 de diciembre de 2026: cuatro prospectos (uno en inglés) y uno que ya compró y salió de la lista. En tu lista, cada liga ya trae el número de tu cliente.',
    enviar: (x: string) => `Enviar a ${x} ↗`,
    idioma: (i: string) => (i === 'en' ? 'en inglés' : 'en español'),
    candadosH: 'Candados del agente',
    candados: [
      'No manda nada solo desde tu número: tú das el toque.',
      'Nada de trucos que pongan en riesgo tu cuenta.',
      'Máximo 3 toques y un cierre por cliente.',
      'Se detiene al primer «no» o «ya no me escribas».',
      'Nunca de noche ni en domingo.',
    ],
    candadosCodigo:
      'Además, revisado en código antes de entrar a tu lista: ningún mensaje lleva «¿ya viste mi mensaje?», «última oportunidad» ni promesas, ninguno pasa de 700 caracteres, dos toques seguidos al mismo cliente nunca salen iguales y solo entra quien te escribió primero o ya te compró.',
    datosH: 'Por qué ahora',
    datos: [
      <>
        En esa muestra de 552 conversaciones (junio a septiembre de 2026), ninguno de los 12 negocios tenía el segundo mensaje como rutina: solo 8 conversaciones lo recibieron ({L(ALO, 'el proveedor publica su método')}).
      </>,
      <>
        En correo, donde sí está medido a escala, 58.6 % de las respuestas llega después del primer mensaje ({L(BELKINS, 'Belkins, más de 7.5 millones de correos de venta, 2025')}). Es correo, no WhatsApp: en WhatsApp no hay un estudio de ese tamaño.
      </>,
    ],
    apiH: 'Por qué tú das el toque',
    api: [
      <>
        Por la vía oficial de WhatsApp, 24 horas después del último mensaje de tu cliente, un programa solo puede mandarle plantillas: textos fijos que aprueba Meta ({L(META_24H, 'lo explica Meta')}).
      </>,
      <>
        Y desde el 1 de abril de 2025 Meta no entrega plantillas de marketing a números de EE. UU. ({L(QUICKWA, 'quickwa, 2026')}). Desde tu propio WhatsApp, el seguimiento sale como cualquier mensaje tuyo.
      </>,
    ],
    comoH: 'Cómo empieza',
    como: [
      ['1', 'Pides', 'Con el formulario de abajo.'],
      ['2', 'Te escribimos', 'De victor@omona.tech, con la forma de pago y el número del agente.'],
      ['3', 'Registras tus prospectos abiertos', 'Le mandas al agente, una línea por cliente, a quien te dejó en visto.'],
      ['4', 'Al día siguiente, tu primera lista', 'A las 8:00, en tu WhatsApp.'],
    ] as [string, string, string][],
    cupo: `Cupo: ${CUPO} negocios en diciembre.`,
    noH: 'Qué no hace',
    no: [
      'No ofrece que el cliente conteste ni que compre: eso lo decide él.',
      'No manda mensajes masivos ni a gente que no te escribió primero.',
      'No contesta por ti: la conversación sigue siendo tuya.',
      'No pide tu contraseña ni se conecta a tu WhatsApp.',
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      [
        '¿Cómo dar seguimiento a un cliente por WhatsApp sin molestar?',
        'Pocos mensajes, espaciados y cada uno con algo nuevo: qué incluye el precio, una opción más sencilla, una pregunta que se contesta con un número. Aquí son 3 toques a 1, 3 y 7 días y un cierre amable a los 14, de día y nunca en domingo. Y al primer «no», se para.',
      ],
      [
        '¿Qué hago si un cliente me deja en visto?',
        'Escribirle una vez más con algo útil, no con «¿ya viste mi mensaje?». La herramienta gratis de esta página te da los cuatro mensajes según lo que pasó: pidió precio, mandaste cotización, dijo «lo pienso», cita sin confirmar o cliente que no vuelve.',
      ],
      [
        '¿Necesito WhatsApp Business o algo especial?',
        'No. Sirve con WhatsApp normal o WhatsApp Business, y no se conecta a tu cuenta.',
      ],
      [
        '¿Cuánto cuesta?',
        `${INCLUIDO_PLANES.es}. La herramienta para escribir tus mensajes es gratis.`,
      ],
    ] as [string, string][],
    pedirH: 'Pedir mi agente',
    pedirSub: `${INCLUIDO_PLANES.es}. Te escribimos de victor@omona.tech con la forma de pago. Luego solo mandas una línea por cliente y das el toque. Cupo: ${CUPO} negocios en diciembre.`,
    otro: { href: EN_PATH, label: 'English version' },
    cobranza: { href: '/agente-recordatorio-de-pago', label: 'Agente de recordatorio de pago por WhatsApp' },
    mantenimiento: { href: '/agente-contratos-mantenimiento', label: 'Agente de contratos de mantenimiento' },
    limpieza: { href: '/agente-contratos-de-limpieza', label: 'Agente de contratos de limpieza y jardinería' },
    taxes: { href: '/agente-documentos-taxes', label: 'Agente de documentos para hacer taxes' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Quote Follow-Up Agent',
    title: 'Quote Follow Up Agent for WhatsApp & Text | Omona',
    desc: 'Every morning an agent sends you the day’s quote follow up messages on WhatsApp, already written; you send each with one tap. Free message writer.',
    tension: (
      <>
        You send the quote, they leave you on read, and nobody follows up. Of 552 WhatsApp conversations at 12 businesses in Mexico, 36% ended with an unanswered message from the business and only 3% got a second try ({L(ALO, 'a sales software vendor’s sample, 2026, in Spanish')}).
      </>
    ),
    h1: 'Quote follow up by text and WhatsApp, written by an agent in English and Spanish',
    zoom:
      'A program keeps that list for you. Every morning it tells you who is due and hands you the message, already written, in English or Spanish. You tap once and it goes out from your own number. We call it a digital employee, or agent: it works on its own and has one job, your follow-up. Others send appointment reminders, get you found on Google or collect what you’re owed.',
    para: 'For businesses that quote and sell over WhatsApp or text from their own number, in the US and Mexico: home services, auto shops, clinics, salons, insurance, real estate.',
    llega: 'We hand it to you up and running: that’s turnkey. You don’t install or set up a thing. We check on it every day and work to make it pay off. We know sales, so each message fits what happened with that customer.',
    muestraHeroCap: 'Real sample · what you get every morning',
    muestraHeroMas: (n: number) => `and ${n} more on today’s list ↓`,
    pedir: 'Get my agent',
    guia: { href: '/blog/quote-follow-up-text-examples', label: 'Quote follow up guide: all 20 texts and the day to send each one' },
    herrLiga: 'Write your messages free ↓',
    herrH: 'Free: write your quote follow up messages',
    herrSub:
      'Pick what happened, add their name and what they asked about: you get the 3 touches and the close, each with its day, in English and Spanish, and a link that opens WhatsApp with the text. No AI, and nothing leaves your browser.',
    escala:
      'For scale: in that sample, out of every 10 conversations a customer started, almost 4 ended with the business talking to itself, and out of every 100, only 3 got a second message.',
    diaH: 'What the agent does every day',
    dia: [
      ['You log a lead in 10 seconds', 'Send the agent one line on WhatsApp: «Laura, 210 555 0100, mini-split, price».'],
      ['Your list every morning', 'At 8:00 a.m. you get who is due today and their message, written for what happened and in the customer’s language.'],
      ['One tap and it goes out', 'Each message has its link: tap it, WhatsApp opens with the text, and you send it from your number.'],
      ['Three touches and a close', 'At 1, 3 and 7 days, plus a friendly close at 14. Each one brings something new; never «did you see my message?».'],
      ['You say when to stop', 'Reply «replied Laura», «bought Laura» or «stop Laura» and they come off the list.'],
      ['Weekly summary', 'One page: how many you picked back up, how many replied and how many you closed.'],
    ] as [string, string][],
    muestraH: 'Sample: one morning’s list',
    muestraSub:
      'Fictitious business: Climas Rivera, mini-splits in Monterrey, Mexico. This is the agent’s output as is, unedited, for December 1, 2026: four leads (one in English) and one who already bought and came off the list. The owner’s list is in Spanish because she is; yours comes in your language, and each link carries your customer’s number.',
    enviar: (x: string) => `Send to ${x} ↗`,
    idioma: (i: string) => (i === 'en' ? 'in English' : 'in Spanish'),
    candadosH: 'The agent’s guardrails',
    candados: [
      'It never sends anything from your number on its own: you tap.',
      'No tricks that put your account at risk.',
      'At most 3 touches and one close per customer.',
      'It stops at the first «no» or «stop texting me».',
      'Never at night and never on Sunday.',
    ],
    candadosCodigo:
      'On top of that, checked in code before anything reaches your list: no message says «did you see my message?», «last chance» or makes promises, none runs over 700 characters, two touches in a row to the same customer are never the same, and only people who wrote to you first or already bought from you get in.',
    datosH: 'Why now',
    datos: [
      <>
        In that sample of 552 conversations (June to September 2026), none of the 12 businesses had the second message as a routine: only 8 conversations got one ({L(ALO, 'the vendor publishes its method')}).
      </>,
      <>
        In email, where it is measured at scale, 58.6% of replies come after the first message ({L(BELKINS, 'Belkins, more than 7.5 million sales emails, 2025')}). That is email, not WhatsApp: there is no study that size for WhatsApp.
      </>,
    ],
    apiH: 'Why you tap send yourself',
    api: [
      <>
        Through WhatsApp’s official route, 24 hours after the customer’s last message, a program can only send templates: canned texts Meta approves ({L(META_24H, 'Meta explains it')}).
      </>,
      <>
        And since April 1, 2025 Meta has not delivered marketing templates to US numbers ({L(QUICKWA, 'quickwa, 2026')}). From your own WhatsApp, a follow-up goes out like any other message of yours.
      </>,
    ],
    comoH: 'How it starts',
    como: [
      ['1', 'You request it', 'With the form below.'],
      ['2', 'We email you', 'From victor@omona.tech, with the payment method and the agent’s number.'],
      ['3', 'You log your open leads', 'Send the agent one line per customer who left you on read.'],
      ['4', 'Next morning, your first list', 'At 8:00 a.m., on your WhatsApp.'],
    ] as [string, string, string][],
    cupo: `Spots: ${CUPO} businesses in December.`,
    noH: 'What it does not do',
    no: [
      'It does not promise that the customer replies or buys: that is their call.',
      'It does not send bulk messages or write to people who did not contact you first.',
      'It does not reply for you: the conversation is still yours.',
      'It does not ask for your password or connect to your WhatsApp.',
    ],
    faqH: 'Frequently asked questions',
    faq: [
      [
        'How do I follow up on a quote without being pushy?',
        'Few messages, spaced out, each with something new: what the quote includes, a simpler option, a question they can answer with one number. Here it is 3 touches at 1, 3 and 7 days and a friendly close at 14, during the day and never on Sunday. At the first «no», it stops.',
      ],
      [
        'What should a quote follow up text say?',
        'Something useful, not «just checking in». The free tool on this page writes the four messages for what happened: asked for a price, you sent a quote, «let me think about it», appointment not confirmed, or a past customer who has not come back.',
      ],
      [
        'Do I need WhatsApp Business or anything special?',
        'No. It works with regular WhatsApp or WhatsApp Business, and it never connects to your account. For text messages, copy and paste.',
      ],
      ['How much does it cost?', `${INCLUIDO_PLANES.en}. The message writer is free.`],
    ] as [string, string][],
    pedirH: 'Get my agent',
    pedirSub: `${INCLUIDO_PLANES.en}. We email you from victor@omona.tech with how to pay. After that, all you do is text one line per customer and tap send. Spots: ${CUPO} businesses in December.`,
    otro: { href: ES_PATH, label: 'Versión en español' },
    cobranza: { href: '/en/invoice-reminder-agent', label: 'Invoice Reminder Agent' },
    mantenimiento: { href: '/en/hvac-maintenance-agreement', label: 'HVAC Maintenance Agreement Agent' },
    limpieza: { href: '/en/how-to-get-cleaning-contracts', label: 'Cleaning Contracts Agent' },
    taxes: { href: '/en/tax-organizer-agent', label: 'Tax Organizer and Missing Documents Agent' },
  },
};

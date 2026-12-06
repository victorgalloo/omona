import type { ReactNode } from 'react';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-009 «Agente de recordatorio de pago por WhatsApp» / «Invoice Reminder Agent» · textos ES/EN de la página,
 * en el orden del pitch (tensión → cifra con fuente → por qué ahora y qué pasa después → herramienta y muestra antes del
 * precio → escala → precio y un botón). Sin precio propio: incluido en los planes de empleados digitales
 * (`INCLUIDO_PLANES`, liga a /#planes). Cifras: ASEM, Radiografía del Emprendimiento 2026 (México) y QuickBooks, 2026
 * Small Business Late Payments Report (EE. UU., julio de 2026). Encargo: .encargo/p-009.md.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/agente-recordatorio-de-pago';
export const EN_PATH = '/en/invoice-reminder-agent';
export const ASEM = 'https://asem.mx/wp-content/uploads/2026/11/REM2026_infografia_completa_v9.pdf';
export const QUICKBOOKS = 'https://quickbooks.intuit.com/r/small-business-data/small-business-late-payments-report-2026/';
export const SMALL_CLAIMS_CA = 'https://selfhelp.courts.ca.gov/small-claims';
export const SMALL_CLAIMS_NYC = 'https://nycourts.gov/new-york-city-small-claims-court';
export const CUPO = 10;

export const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const L = (href: string, t: ReactNode) => (
  <a href={href} className={ligaCls} rel="noopener">
    {t}
  </a>
);

const CIFRA_ES = (
  <>
    27.5 % de las empresas en México tiene facturas atrasadas, con 57 días de atraso en promedio ({L(ASEM, 'Asociación de Emprendedores de México, Radiografía del Emprendimiento 2026')}).
  </>
);
const CIFRA_EN = (
  <>
    59% of small businesses have invoices overdue by 30+ days, and are owed 17.7 thousand dollars on average ({L(QUICKBOOKS, 'QuickBooks, 2026 Small Business Late Payments Report')}).
  </>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Agente de recordatorio de pago por WhatsApp',
    title: 'Mensaje de recordatorio de pago por WhatsApp | Omona',
    desc: 'Recordatorio de pago por WhatsApp: cada mañana un agente te dice a quién cobrarle hoy, con el mensaje ya escrito. Gratis: tus 5 mensajes y la carta.',
    h1: '¿Te deben y te da pena cobrar? Recordatorio de pago por WhatsApp, escrito por un agente',
    para: 'Si das crédito, cada mañana te llega a quién cobrarle hoy, con el mensaje escrito para tu WhatsApp. Tú no instalas nada: lo dejamos funcionando y lo vigilamos.',
    cifra: CIFRA_ES,
    pedir: 'Pedir mi agente',
    vistaH: 'Así te llega cada mensaje · muestra real del agente',
    herrH: 'Gratis: escribe tus recordatorios de pago',
    herrSub:
      'Pon la factura y salen los 5 mensajes con su día, de 3 días antes a 30 días después, y la carta de cobranza. No usa IA y nada sale de tu navegador.',
    escala:
      'Para darle tamaño: con 10 facturas abiertas son 50 mensajes, cada uno en su día. El agente lleva esa cuenta por ti, todas las mañanas.',
    diaH: 'Qué hace el agente cada día',
    dia: [
      ['Subes tus facturas', 'Con el formulario o en Excel. Una vez, luego solo las nuevas.'],
      ['Tu lista cada mañana', 'Te llega por correo a quién cobrarle hoy, con el mensaje listo y su liga de WhatsApp. Para clientes en inglés, también el correo armado.'],
      ['Un toque y se reprograma', 'Marcas «pagó» o «prometió el viernes» y el agente mueve la lista. Si el pago prometido no llega, al día siguiente te deja el mensaje para preguntar.'],
    ] as [string, string][],
    diaNota: 'Este agente es un programa que trabaja solo en una sola tarea: armar tu lista de cobros; el envío lo das tú. Eso es un empleado digital. Otros recuerdan citas o ayudan a que te encuentren en Google.',
    muestraH: 'Muestra real: la lista del 2 de diciembre de dos negocios ficticios, salida del agente',
    muestraSub:
      'Una tienda de refacciones en Monterrey que cobra en pesos y un contratista de climas en Houston que cobra en dólares. Es la salida tal cual. En tu lista, cada liga trae el número de tu cliente.',
    abrir: 'Abrir en WhatsApp ↗',
    correo: 'Email ↗',
    verCarta: 'Ver la carta de cobranza',
    detenidos: 'Ya no les escribo:',
    estado: { pagada: 'pagó', pide_hablar: 'pidió hablar contigo: llámale tú' } as Record<string, string>,
    datosH: 'Por qué ahora',
    datos: [
      CIFRA_ES,
      <>
        En EE. UU., 59 % de los negocios pequeños tiene facturas con más de 30 días de atraso. En promedio les deben 17.7 mil dólares ({L(QUICKBOOKS, 'QuickBooks, reporte de pagos atrasados 2026')}).
      </>,
      'Cobrar da pena y se deja para mañana. Mientras más días pasan, más cuesta tocar el tema.',
    ] as ReactNode[],
    candadosH: 'Candados del agente',
    candados: [
      'No manda nada solo desde tu número: tú das el toque.',
      'No conecta tu WhatsApp a ningún sistema: usas tu WhatsApp de siempre.',
      'Nunca amenaza ni le escribe a terceros: familiares, referencias o jefes.',
      'Nunca de noche ni en domingo.',
      'Se detiene cuando marcas «pagó» o cuando el cliente pide hablar contigo.',
      'No es despacho de cobranza ni asesoría legal.',
    ],
    candadosExtra: null as ReactNode,
    comoH: 'Cómo empieza',
    como: [
      ['1', 'Tú lo pides', 'Con el formulario de abajo.'],
      ['2', 'Nosotros te escribimos', 'De victor@omona.tech, para elegir tu plan.'],
      ['3', 'Tú subes tus facturas', 'Una vez, con el formulario o en Excel.'],
      ['4', 'Nosotros lo dejamos funcionando', 'Al día siguiente, tu primera lista. Tú mandas cada mensaje; nosotros lo vigilamos.'],
    ] as [string, string, string][],
    cupo: `Cupo: ${CUPO} negocios nuevos al mes.`,
    noH: 'Qué no hace',
    no: [
      'No cobra por ti ni recibe dinero: el pago llega directo a ti.',
      'No promete que tu cliente pague: eso lo decide él.',
      'No sirve para préstamos ni deudas de terceros: solo facturas de tu propio negocio.',
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      ['¿Manda mensajes solo?', 'No. Te manda la lista con cada mensaje escrito. Tú tocas la liga y lo mandas desde tu WhatsApp.'],
      [
        '¿Necesito cambiar de facturador?',
        'No. Sirve con Excel, libreta, tu sistema de facturas o QuickBooks. Las subes en Excel o en el formulario.',
      ],
      [
        '¿Qué pasa si me promete una fecha?',
        'Marcas «prometió» con la fecha. El agente no le escribe antes. Si al día siguiente no llegó el pago, te deja un mensaje amable para preguntarle.',
      ],
      ['¿Cuánto cuesta?', `${INCLUIDO_PLANES.es}. La herramienta para escribir tus recordatorios es gratis.`],
      ['¿Sirve en inglés?', 'Sí. Cada cliente recibe el mensaje en su idioma, español o inglés. Para clientes en inglés también te arma el correo.'],
      [
        '¿Es un despacho de cobranza?',
        'No. No cobra por ti, no recibe dinero y no da asesoría legal. Te ayuda a recordarle a tu cliente, con buen trato y a tiempo.',
      ],
    ] as [string, string][],
    pedirH: 'Pedir mi agente',
    pedirSub: `${INCLUIDO_PLANES.es}. Lo dejamos funcionando. Lo vigilamos todos los días. Cuidamos que dé resultado. Eso es llave en mano: tú no instalas ni aprendes nada. Nuestro fuerte son las ventas, no la tecnología. Llénalo y te escribimos de victor@omona.tech para elegir tu plan.`,
    guia: { href: '/blog/recordatorio-de-pago-mensajes-de-cobranza', label: '¿Te prometió una fecha y no pagó? Guía con los 6 mensajes de cobranza y el día de cada uno' },
    seguimiento: { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento por WhatsApp' },
    taxes: { href: '/agente-documentos-taxes', label: 'Agente de documentos para hacer taxes' },
    bookkeeping: { href: '/bookkeeping-en-espanol', label: 'Contabilidad mensual en español para tu negocio' },
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Invoice Reminder Agent',
    title: 'Invoice reminder + collection letter template | Omona',
    desc: 'Invoice reminder agent: every morning, who to remind today and the message already written for WhatsApp. Free collection letter template and 5 reminders.',
    h1: 'Customers paying late? Invoice reminder agent + free collection letter template',
    para: 'If you bill after the job, every morning you get who to remind today, with each WhatsApp message written. You install nothing: we set it up and check it daily.',
    cifra: CIFRA_EN,
    pedir: 'Get my agent',
    vistaH: 'What each message looks like · real agent output',
    herrH: 'Free: write your invoice reminders',
    herrSub:
      'Enter the invoice and get the 5 messages with their dates, from 3 days before to 30 days after, plus the collection letter. No AI, and nothing leaves your browser.',
    escala:
      'For scale: 10 open invoices means 50 messages, each on its own day. The agent keeps that count for you, every morning.',
    diaH: 'What the agent does every day',
    dia: [
      ['You load your open invoices', 'With the form or an Excel file. Once, and then only new ones.'],
      ['Your list every morning', 'By email: who to remind today, with the message ready and its WhatsApp link. For English-speaking customers, the email is ready too.'],
      ['One tap and it reschedules', 'Mark «paid» or «promised Friday» and the agent moves the list. If the promised payment does not arrive, the next day you get the message to ask.'],
    ] as [string, string][],
    diaNota: 'This agent is a program that works by itself on one single job: making your list of who to remind; you send the messages. That’s a digital employee. Others send appointment reminders or help you get found on Google.',
    muestraH: 'Real sample: the December 2 list for two fictitious businesses, as the agent wrote it',
    muestraSub:
      'An auto parts store in Monterrey that bills in pesos. A heating and air conditioning contractor in Houston that bills in dollars. This is the output as is. On your list, each link carries your customer’s number.',
    abrir: 'Open in WhatsApp ↗',
    correo: 'Email ↗',
    verCarta: 'See the collection letter',
    detenidos: 'No longer writing to:',
    estado: { pagada: 'paid', pide_hablar: 'asked to talk to you: call them yourself' } as Record<string, string>,
    datosH: 'Why now',
    datos: [
      CIFRA_EN,
      <>
        In Mexico, 27.5% of companies have overdue invoices, 57 days late on average ({L(ASEM, 'Asociación de Emprendedores de México, 2026 report in Spanish')}).
      </>,
      'Asking for money feels awkward, so it waits until tomorrow. The longer it waits, the harder it gets to bring up.',
    ] as ReactNode[],
    candadosH: 'Rules the agent never breaks',
    candados: [
      'It never sends anything from your number on its own: you tap.',
      'It does not connect your WhatsApp to any other system: you use your WhatsApp as always.',
      'It never threatens and never writes to third parties: family, references or bosses.',
      'Never at night and never on Sunday.',
      'It stops when you mark «paid» or when the customer asks to talk to you.',
      'It is not a collection agency and it is not legal advice.',
    ],
    candadosExtra: (
      <>
        If a customer still doesn’t pay, your state court’s small claims page explains the steps — for example {L(SMALL_CLAIMS_CA, 'California')} or{' '}
        {L(SMALL_CLAIMS_NYC, 'New York City')}.
      </>
    ) as ReactNode,
    comoH: 'How it starts',
    como: [
      ['1', 'You request it', 'Fill out the form below.'],
      ['2', 'We email you', 'From victor@omona.tech, to choose your plan.'],
      ['3', 'You upload your invoices', 'Once, with the form or an Excel file.'],
      ['4', 'We get it running', 'Your first list arrives the next morning. You send each message; we keep an eye on it.'],
    ] as [string, string, string][],
    cupo: `Spots: ${CUPO} new businesses a month.`,
    noH: 'What it does not do',
    no: [
      'It does not collect for you or receive money: the payment goes straight to you.',
      'It does not promise your customer will pay: that is their call.',
      'It is not for loans or third-party debts: only your own business’s invoices.',
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['Does it send messages on its own?', 'No. It sends you the list with each message written. You tap the link and send it from your WhatsApp.'],
      [
        'Do I need to change my invoicing software?',
        'No. It works with Excel, a notebook, QuickBooks or Jobber. Upload an Excel file or fill in the form.',
      ],
      [
        'What if a customer promises a date?',
        'Mark «promised» with the date. The agent does not write before then. If the payment has not arrived the next day, you get a polite message to ask.',
      ],
      ['How much does it cost?', `${INCLUIDO_PLANES.en}. The reminder and letter writer is free.`],
      ['Does it work in English?', 'Yes. Each customer gets the message in their language, English or Spanish. For English-speaking customers it also writes the email.'],
      [
        'Is it a collection agency?',
        'No. It does not collect for you, does not receive money and does not give legal advice. It helps you remind your customer, politely and on time.',
      ],
    ] as [string, string][],
    pedirH: 'Get my agent',
    pedirSub: `${INCLUIDO_PLANES.en}. We set it up for you. We check on it every day. We work to make it pay off. That’s turnkey: you don’t install or learn anything. Our strong suit is sales, not tech. Fill out the form and we’ll email you from victor@omona.tech to choose your plan.`,
    guia: { href: '/blog/past-due-invoice-email-collection-letter-template', label: 'Past due invoice email guide: all 5 templates by day, the collection letter and the Spanish versions' },
    seguimiento: { href: '/en/quote-follow-up-agent', label: 'Quote Follow-Up Agent for WhatsApp' },
    taxes: { href: '/en/tax-organizer-agent', label: 'Tax Organizer and Missing Documents Agent' },
    bookkeeping: { href: '/en/monthly-bookkeeping-services', label: 'Monthly Bookkeeping in Spanish' },
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

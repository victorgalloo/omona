import type { ReactNode } from 'react';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-011 «Agente de contratos de mantenimiento» / «HVAC Maintenance Agreement Agent» · textos ES/EN de la
 * página, en el orden del pitch (tensión → cifra con fuente → herramienta y muestra antes del precio → escala → precio
 * y un botón). Sin precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Cifra: Contracting Business, «HVAC Maintenance Agreements by the Numbers». Contexto: Housecall Pro (precios) y
 * Profitability Partners. Mandatos de Victor del 4-dic-2026: «empleado digital» (nunca un conteo de agentes) y «llave en mano»
 * una sola vez, junto al precio. Encargo: .encargo/p-011.md.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/agente-contratos-mantenimiento';
export const EN_PATH = '/en/hvac-maintenance-agreement';
export const CONTRACTING = 'https://www.contractingbusiness.com/residential-hvac/article/20868670/hvac-maintenance-agreements-by-the-numbers';
export const HOUSECALL = 'https://www.housecallpro.com/pricing/';
export const PROFITABILITY = 'https://profitabilitypartners.io/hvac-maintenance-agreements-profitability/';
export const TDLR = 'https://www.tdlr.texas.gov/acr/';
export const CUPO = 10;

export const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const L = (href: string, t: ReactNode) => (
  <a href={href} className={ligaCls} rel="noopener">
    {t}
  </a>
);

const CIFRA_ES = (
  <>
    {L(CONTRACTING, 'Contracting Business')} pone de meta renovar al menos el 86 % de los planes cada año: son 702 dólares por cliente con plan.
  </>
);
const CIFRA_EN = (
  <>
    {L(CONTRACTING, 'Contracting Business')} sets the goal at an 86% renewal rate every year: 702 dollars per agreement customer.
  </>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Agente de contratos de mantenimiento',
    title: 'Contrato de mantenimiento y agente de avisos | Omona',
    desc: 'Contrato de mantenimiento gratis en español e inglés. Y un empleado digital que cada lunes te dice a quién le toca su visita y qué planes vencen.',
    h1: '¿Se te olvida avisarles a tus clientes con plan? Contrato de mantenimiento y un agente que te avisa cada visita',
    para: 'Para contratistas de aire acondicionado, albercas, jardinería y control de plagas. Cada lunes te llega por correo a quién le toca su visita y qué planes vencen, con el mensaje ya escrito en el idioma de cada cliente.',
    cifra: CIFRA_ES,
    vistaH: 'Así le llega a tu cliente (muestra real)',
    llave:
      'Un empleado digital es un programa que trabaja solo en una sola tarea. Llave en mano: tú no instalas ni configuras nada. Nosotros lo armamos, subimos tu lista, lo vigilamos todos los días y cuidamos que dé resultado.',
    pedir: 'Pedir mi agente',
    herrH: 'Haz tu contrato de mantenimiento gratis',
    herrSub:
      'Llena tus datos y sale tu contrato en español y en inglés, listo para copiar, descargar o imprimir. No usa IA y nada sale de tu navegador.',
    escala:
      'Para darle tamaño: con 100 clientes con plan son 200 visitas al año y 300 avisos de renovación. El empleado digital lleva esa cuenta por ti, cada lunes.',
    diaH: 'Qué hace el empleado digital cada lunes',
    diaIntro: 'Tu empleado digital cuida tus planes de mantenimiento. Así trabaja cada semana.',
    dia: [
      [
        'Subes tu lista de clientes con plan',
        'Con el formulario, o con el archivo CSV o Excel que sacas de Jobber, QuickBooks o tu hoja de cálculo. Va el cliente, su WhatsApp, su idioma, el equipo, la fecha de firma y los meses de visita.',
      ],
      [
        'Cada lunes te llega un correo',
        'Primero: quién tiene visita de temporada. Va con un día propuesto, la liga de WhatsApp con el mensaje en su idioma y su archivo de calendario (.ics). Luego, quién no contestó el aviso de la semana pasada. Al final, qué planes vencen en 60, 30 y 7 días, con su mensaje listo.',
      ],
      [
        'Un toque y se acomoda',
        'Marcas «agendó», «renovó» o «no renueva». El agente acomoda lo que sigue.',
      ],
    ] as [string, string][],
    muestraH: 'Muestra real: el correo del lunes 15 de febrero de 2027 de un contratista ficticio de aire acondicionado en Houston, salida del agente',
    muestraSub:
      'Es la salida tal cual. El negocio y los clientes son inventados. En tu correo, cada liga ya trae el número de tu cliente.',
    abrir: 'Abrir en WhatsApp ↗',
    ics: 'Agregar a mi calendario (.ics)',
    datosH: 'Por qué ahora',
    datos: [
      CIFRA_ES,
      <>
        Housecall Pro trae «Recurring Service Plans» solo en su plan más caro (Max), de USD 299 al mes ({L(HOUSECALL, 'precios de Housecall Pro')}).
      </>,
      <>
        Solo agendar, recordar y renovar cada contrato cuesta entre USD 10 y 15 al año en oficina, cobranza y papeleo (
        {L(PROFITABILITY, 'Profitability Partners')}).
      </>,
      'Un cliente que no recibe aviso se olvida de su visita. Al año, se le olvida también renovar.',
    ] as ReactNode[],
    candadosH: 'Candados del agente',
    candados: [
      'No manda nada solo desde tu número: tú das el toque.',
      'No se conecta a WhatsApp por su cuenta ni manda SMS: cada mensaje lo mandas tú.',
      'Nunca de noche ni en domingo.',
      'No cobra ni toca pagos.',
      'Se detiene cuando marcas «no renueva».',
    ],
    comoH: 'Cómo empieza',
    como: [
      ['1', 'Pides', 'Con el formulario de abajo.'],
      ['2', 'Te escribimos', 'De victor@omona.tech, para elegir tu plan.'],
      ['3', 'Subes tu lista', 'Con el formulario o el archivo CSV o Excel de tus clientes con plan.'],
      ['4', 'El lunes siguiente, tu primer correo', 'Con las visitas y las renovaciones de esa semana.'],
    ] as [string, string, string][],
    cupo: `Cupo: ${CUPO} negocios nuevos al mes.`,
    noH: 'Qué no hace',
    no: [
      'No promete renovaciones: eso lo decide tu cliente.',
      'No es un programa para mandar técnicos ni armar sus rutas.',
      'No vende garantías de equipo (home warranty).',
      'No es para escuelas.',
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      ['¿Manda mensajes solo?', 'No. Te manda el correo con cada mensaje escrito. Tú tocas la liga y lo mandas desde tu WhatsApp.'],
      [
        '¿Tengo que cambiar de programa?',
        'No. Sirve con Jobber, QuickBooks, Excel o libreta. Subes el archivo CSV o Excel de tus clientes con plan, o llenas el formulario.',
      ],
      [
        '¿Qué pasa si el cliente no contesta?',
        'El lunes siguiente sale en la lista de quién no contestó, con un segundo mensaje amable. Tú decides si lo mandas.',
      ],
      ['¿Cuánto cuesta?', `${INCLUIDO_PLANES.es}. La herramienta para hacer tu contrato es gratis.`],
      ['¿Sirve en inglés?', 'Sí. Cada cliente recibe el mensaje en su idioma, español o inglés. El contrato también sale en los dos.'],
      [
        '¿El contrato sirve en mi estado?',
        'Es una plantilla informativa, no asesoría legal. Cada estado tiene sus reglas para contratos de servicio. Revísalas antes de usarla.',
      ],
    ] as [string, string][],
    pedirH: 'Pedir mi agente',
    pedirSub: `${INCLUIDO_PLANES.es}. Tú no instalas ni configuras nada. Sin pago en esta página: te escribimos de victor@omona.tech para elegir tu plan y subir tu lista. Cupo: ${CUPO} negocios nuevos al mes.`,
    seguimiento: { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento por WhatsApp' },
    citas: { href: '/mensaje-confirmacion-cita', label: 'Mensajes para confirmar citas' },
    limpieza: { href: '/agente-contratos-de-limpieza', label: 'Agente de contratos de limpieza y jardinería' },
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'HVAC Maintenance Agreement Agent',
    title: 'HVAC Maintenance Agreement + Renewal Agent | Omona',
    desc: 'Free HVAC maintenance agreement template, English and Spanish. Plus a digital employee that tells you every Monday whose visit is due and what renews.',
    h1: 'Losing maintenance customers at renewal? HVAC maintenance agreement agent + free template',
    para: 'For HVAC, pool, lawn care and pest control contractors. Every Monday you get an email with whose visit is due and which plans expire, with the message already written in each customer’s language.',
    cifra: CIFRA_EN,
    vistaH: 'What your customer gets (real sample)',
    llave:
      'A digital employee is a program that works on its own on one single task. Turnkey: you don’t install or set up anything. We set it up, load your list, watch it every day and make sure it does its job.',
    pedir: 'Get my agent',
    herrH: 'Free HVAC maintenance agreement template',
    herrSub:
      'Fill in your details and get your agreement in English and Spanish, ready to copy, download or print. No AI, and nothing leaves your browser.',
    escala:
      'For scale: 100 plan customers means 200 visits a year and 300 renewal notices. The digital employee keeps that count for you, every Monday.',
    diaH: 'What the digital employee does every Monday',
    diaIntro: 'Your digital employee looks after your maintenance plans. Here is how it works each week.',
    dia: [
      [
        'You load your plan customers',
        'With the form, or the CSV or Excel file you get from Jobber, QuickBooks or your spreadsheet. Customer, WhatsApp, language, equipment, signing date and visit months.',
      ],
      [
        'Every Monday you get an email',
        'First: whose seasonal visit is due. Each one comes with a proposed day, the WhatsApp link with the message in their language and a calendar file (.ics). Then, who didn’t reply to last week’s message. Last, which plans expire in 60, 30 and 7 days, with the message ready.',
      ],
      ['One tap and it adjusts', 'Mark «booked», «renewed» or «not renewing». The agent takes care of what comes next.'],
    ] as [string, string][],
    muestraH: 'Real sample: the Monday, February 15, 2027 email of a fictional HVAC contractor in Houston, output of the agent',
    muestraSub:
      'This is the output as is. The business and the customers are made up. In your email, each link carries your customer’s number.',
    abrir: 'Open in WhatsApp ↗',
    ics: 'Add to my calendar (.ics)',
    datosH: 'Why now',
    datos: [
      CIFRA_EN,
      <>
        Housecall Pro includes «Recurring Service Plans» only in its top plan (Max), at USD 299 a month ({L(HOUSECALL, 'Housecall Pro pricing')}).
      </>,
      <>
        Just scheduling, reminding and renewing each agreement costs USD 10 to 15 a year in office time, billing and paperwork (
        {L(PROFITABILITY, 'Profitability Partners')}).
      </>,
      'A customer who gets no reminder forgets the visit. A year later, they forget to renew too.',
    ] as ReactNode[],
    candadosH: 'The agent’s guardrails',
    candados: [
      'It never sends anything from your number on its own: you tap.',
      'It doesn’t connect to WhatsApp on its own and doesn’t send texts: you send each message.',
      'Never at night and never on Sunday.',
      'It does not charge customers or touch payments.',
      'It stops when you mark «not renewing».',
    ],
    comoH: 'How it starts',
    como: [
      ['1', 'You request it', 'With the form below.'],
      ['2', 'We email you', 'From victor@omona.tech, to choose your plan.'],
      ['3', 'You load your list', 'With the form or the CSV or Excel file of your plan customers.'],
      ['4', 'The next Monday, your first email', 'With that week’s visits and renewals.'],
    ] as [string, string, string][],
    cupo: `Spots: ${CUPO} new businesses a month.`,
    noH: 'What it does not do',
    no: [
      'It does not promise renewals: that is your customer’s call.',
      'It is not software to send out techs or plan their routes.',
      'It does not sell equipment warranties (home warranty).',
      'It is not for schools.',
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['Does it send messages on its own?', 'No. It sends you the email with each message written. You tap the link and send it from your WhatsApp.'],
      [
        'Do I have to switch software?',
        'No. It works with Jobber, QuickBooks, Excel or a notebook. Upload the CSV or Excel file of your plan customers, or fill in the form.',
      ],
      [
        'What if the customer doesn’t reply?',
        'The next Monday they show up on the no-reply list, with a second friendly message. You decide whether to send it.',
      ],
      ['How much does it cost?', `${INCLUIDO_PLANES.en}. The agreement template tool is free.`],
      ['Does it work in English?', 'Yes. Each customer gets the message in their language, English or Spanish. The agreement also comes in both.'],
      [
        'Is the agreement valid in my state?',
        'It is an informational template, not legal advice. Each state has its own rules for service contracts. Check them before you use it.',
      ],
    ] as [string, string][],
    pedirH: 'Get my agent',
    pedirSub: `${INCLUIDO_PLANES.en}. You don’t install or set up anything. No payment on this page: we email you from victor@omona.tech to choose your plan and load your list. Spots: ${CUPO} new businesses a month.`,
    seguimiento: { href: '/en/quote-follow-up-agent', label: 'Quote Follow-Up Agent for WhatsApp' },
    citas: { href: '/en/appointment-reminder-template', label: 'Appointment reminder templates' },
    limpieza: { href: '/en/how-to-get-cleaning-contracts', label: 'Cleaning Contracts Agent' },
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

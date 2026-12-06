import type { ReactNode } from 'react';
import { INCLUIDO_PLANES } from '@/lib/portada';
import { PRORROGA_IRS } from '@/lib/taxes';

/**
 * Producto p-013 «Agente de documentos para hacer taxes» / «Tax Organizer and Missing Documents Agent» · textos ES/EN de la página, en el
 * orden del pitch (tensión → cifra con fuente → herramienta y muestra antes del precio → escala → precio y un botón).
 * Sin precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Cifra: IRS, Failure to File Penalty. Contexto: preparadores en Reddit (rotulado como foro), precios públicos de
 * TaxDome, Financial Cents, Canopy, XyloDocs e Intaxion. Mandatos de Victor: «empleado digital» (nunca un conteo de
 * agentes) y «llave en mano» una sola vez, junto al precio. Encargo: .encargo/p-013.md.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/agente-documentos-taxes';
export const EN_PATH = '/en/tax-organizer-agent';
export const IRS_MULTA = 'https://www.irs.gov/payments/failure-to-file-penalty';
export const REDDIT_TIEMPO = 'https://www.reddit.com/r/TaxQuestions/comments/1twjbs9/';
export const REDDIT_PRORROGA = 'https://www.reddit.com/r/taxpros/comments/1i18h1e/';
export const TAXDOME = 'https://taxdome.com/pricing';
export const FINANCIAL_CENTS = 'https://financial-cents.com/pricing/';
export const CANOPY = 'https://www.getcanopy.com/pricing/';
export const XYLODOCS = 'https://xylodocs.com/pricing';
export const INTAXION = 'https://www.intaxion.com/tools/document-checklist';
export const REGLA_7216 = 'https://www.law.cornell.edu/cfr/text/26/301.7216-2';
export const CUPO = 10;

export const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const L = (href: string, t: ReactNode) => (
  <a href={href} className={ligaCls} rel="noopener">
    {t}
  </a>
);

/** En el héroe la cifra va primero para que el «%» quede dentro de las primeras 80 palabras. */
const CIFRA_HERO_ES = (
  <>
    {L(IRS_MULTA, 'El IRS')} le cobra 5 % de lo que debe por cada mes de retraso, hasta 25 %, si tu cliente presenta tarde y
    debe impuestos.
  </>
);
const CIFRA_ES = (
  <>
    Si tu cliente presenta tarde y debe impuestos, el IRS le cobra 5 % por cada mes de retraso, hasta 25 % (
    {L(IRS_MULTA, 'IRS')}).
  </>
);
const CIFRA_HERO_EN = (
  <>
    If your client files late and owes tax, {L(IRS_MULTA, 'the IRS')} charges 5% of the tax due for each month the return is
    late, up to 25%.
  </>
);
const CIFRA_EN = (
  <>
    If your client files late and owes tax, the IRS charges 5% for each month the return is late, up to 25% (
    {L(IRS_MULTA, 'IRS')}).
  </>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Agente de documentos para hacer taxes',
    title: 'Documentos para hacer taxes: organizer y agente | Omona',
    desc: 'Organizer gratis con los documentos para hacer taxes de cada cliente, en español e inglés. Y un agente que cada mañana te dice qué papel falta.',
    h1: '¿Tus clientes no te mandan los documentos para hacer taxes? Organizer gratis y un agente que te dice qué falta',
    para: 'Para preparadores que atienden en español y en inglés. Cada mañana te llega por correo qué papel le falta a cada cliente, con el mensaje ya escrito en su idioma.',
    cifra: CIFRA_HERO_ES,
    vistaH: 'Así se ve un mensaje de tu correo de la mañana',
    llave:
      'Un empleado digital es un programa que trabaja solo en una sola tarea. Llave en mano: tú no instalas ni configuras nada. Nosotros lo armamos, subimos tu lista, lo vigilamos todos los días y cuidamos que haga su trabajo.',
    pedir: 'Pedir mi agente',
    herrH: 'Organizer gratis: los documentos para hacer taxes de cada cliente',
    herrSub:
      'Un organizer es la lista de papeles y preguntas que le das a cada cliente. El W-2 es el papel que te da tu patrón con lo que ganaste. El 1099 es el papel de quien te pagó como contratista. Marca el tipo de cliente y sale su organizer en español y en inglés. Se arma con reglas fijas y nada sale de tu navegador.',
    escala:
      'Para darle tamaño: con 300 clientes y 3 papeles cada uno, son 900 papeles que revisar en la temporada. El empleado digital lleva esa cuenta por ti, cada mañana.',
    diaH: 'Qué hace el empleado digital cada mañana',
    diaIntro: 'Tu empleado digital lleva la cuenta de los papeles de cada cliente. Así trabaja en la temporada.',
    dia: [
      [
        'Subes tu lista de clientes',
        'Con el formulario o con el archivo CSV o Excel. Va el nombre, su WhatsApp, su idioma, su tipo de cliente y qué papeles ya llegaron. Nada de número de seguro social, ITIN, montos ni documentos.',
      ],
      [
        'De enero a abril, cada mañana te llega un correo',
        <>
          Trae cinco listas. Uno: quién no te ha mandado nada. Dos: qué papel le falta a cada quien. Cada mensaje pide un
          solo papel y dice quién se lo da, como «el 1099-R de tu pensión». Tres: a quién ya le avisaste y no contestó, para
          que le llames. Cuatro: quién ya tiene su declaración lista y le falta firmar el 8879. El 8879 es el formulario que
          firma tu cliente para que mandes su declaración. Cinco: antes de tu último día para recibir papeles, el aviso de
          prórroga listo. {L(PRORROGA_IRS, 'La prórroga da más tiempo para presentar, no para pagar')}.
        </>,
      ],
      [
        'Un toque y se acomoda',
        'Con un toque marcas «llegó» y al día siguiente ya no sale. Cada mensaje sale desde tu WhatsApp cuando tú le das el toque: de ti, no de un robot.',
      ],
    ] as [string, ReactNode][],
    muestraH:
      'Muestra real: el correo del lunes 22 de febrero de 2027 de una oficina ficticia en Houston con 6 clientes, salida del agente',
    muestraSub:
      'Es la salida tal cual. La oficina y los clientes son inventados. En tu correo, cada liga ya trae el número de tu cliente.',
    abrir: 'Abrir en WhatsApp ↗',
    ics: 'Agregar a mi calendario (.ics)',
    irs: 'Qué es la prórroga (IRS) ↗',
    tambien: 'también le falta',
    idioma: { es: 'en español', en: 'en inglés' } as Record<Lang, string>,
    datosH: 'Las cifras y de quién son',
    datos: [
      CIFRA_ES,
      <>
        Lo que dicen preparadores en foros. Uno cuenta que perseguir lo que falta le puede llevar «de media hora a 2 horas
        al día» cuando hay mucho trabajo. Y que los papeles le llegan «por correo, mensajes de texto, WhatsApp» (
        {L(REDDIT_TIEMPO, 'Reddit, r/TaxQuestions')}).
      </>,
      <>
        Otro preparador dice en un foro: «pido prórroga para más o menos 1 de cada 3 clientes» (
        {L(REDDIT_PRORROGA, 'Reddit, r/taxpros')}).
      </>,
      'Por qué ahora: la temporada de impuestos abre en enero de 2027. El IRS todavía no publica el día.',
      <>
        Lo que ya se paga por esto: TaxDome cobra USD 1,500 al año desde 150 clientes ({L(TAXDOME, 'precios de TaxDome')}).
        Financial Cents trae el seguimiento automático de pendientes solo en su plan Scale, de USD 69 por usuario al mes (
        {L(FINANCIAL_CENTS, 'precios de Financial Cents')}). Canopy cobra de USD 74 a 149 por usuario al mes (
        {L(CANOPY, 'precios de Canopy')}).
      </>,
      <>
        También hay seguimiento en español. XyloDocs lo vende por WhatsApp en dos idiomas, a USD 49 al mes más USD 0.03 por
        mensaje. Con XyloDocs, el WhatsApp de la oficina pasa a su sistema ({L(XYLODOCS, 'precios de XyloDocs')}). Intaxion
        da gratis una lista en dos idiomas ({L(INTAXION, 'lista de Intaxion')}).
      </>,
      'Lo nuestro: la lista diaria de quién debe qué, sacada de tu lista. Cada mensaje sale desde tu WhatsApp con un toque. No cambias de número ni pagas por mensaje, y tu cliente no tiene que entrar a ningún portal.',
    ] as ReactNode[],
    candadosH: 'Dónde se guarda y candados',
    guarda: (
      <>
        Tu lista se guarda en un servidor de Amazon Web Services en México y la opera un equipo en México. Solo lleva nombre,
        WhatsApp, idioma y qué papel falta: nunca número de seguro social, ITIN, montos ni documentos. La lista se opera fuera de
        Estados Unidos. Por eso, antes de subirla, cada cliente te firma el consentimiento que pide la{' '}
        {L(REGLA_7216, 'regla 7216 del IRS')}. Pregúntale también a tu aseguradora.
      </>
    ),
    candados: [
      'Nunca pide número de seguro social, ITIN ni documentos por WhatsApp o correo. El mensaje manda a tu cliente al canal seguro que tú ya usas.',
      'No recibe ni guarda documentos.',
      'No manda nada solo desde tu número: tú das el toque.',
      'No se conecta a WhatsApp por su cuenta ni manda SMS: cada mensaje lo mandas tú.',
      'Nunca de noche ni en domingo.',
      'No prepara ni presenta declaraciones.',
      'La lista se arma con reglas fijas, siempre igual: nada se adivina.',
    ],
    comoH: 'Cómo empieza',
    como: [
      ['1', 'Pides', 'Con el formulario de abajo.'],
      ['2', 'Te escribimos', 'De victor@omona.tech, para elegir tu plan.'],
      ['3', 'Subes tu lista', 'Con el formulario o el archivo CSV o Excel de tus clientes.'],
      ['4', 'La mañana siguiente, tu primer correo', 'Con quién te debe qué papel ese día.'],
    ] as [string, string, string][],
    cupo: `Cupo: ${CUPO} oficinas nuevas al mes.`,
    noH: 'Qué no hace',
    no: [
      'No promete menos prórrogas ni que todos tus clientes contesten.',
      'No es un programa de impuestos ni un portal de documentos.',
      'No es para escuelas.',
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      ['¿Manda mensajes solo?', 'No. Te manda el correo con cada mensaje escrito. Tú tocas la liga y lo mandas desde tu WhatsApp.'],
      [
        '¿Le pide el número de seguro social a mis clientes?',
        'No. Nunca pide número de seguro social, ITIN ni documentos por WhatsApp o correo. El mensaje le dice a tu cliente que use el canal seguro que tú ya usas.',
      ],
      [
        '¿Tengo que cambiar de programa de impuestos o de portal?',
        'No. Sigues con Drake, ProSeries, TaxSlayer o el que uses, y con tu portal. El agente solo lleva la cuenta de qué papel falta.',
      ],
      [
        '¿Qué pasa si el cliente no contesta?',
        'Sale en la lista de quién ya recibió aviso y no contestó, para que le llames. Antes de tu último día para recibir papeles, te deja listo el aviso de prórroga.',
      ],
      ['¿Cuánto cuesta?', `${INCLUIDO_PLANES.es}. El organizer es gratis.`],
      [
        '¿Dónde se guarda mi lista?',
        'En un servidor de Amazon Web Services en México. Solo lleva nombre, WhatsApp, idioma y qué papel falta. Antes de subirla necesitas el consentimiento firmado de cada cliente que pide la regla 7216 del IRS.',
      ],
    ] as [string, string][],
    pedirH: 'Pedir mi agente',
    pedirSub: `${INCLUIDO_PLANES.es}. Tú no instalas ni configuras nada. Sin pago en esta página: te escribimos de victor@omona.tech para elegir tu plan y subir tu lista. Cupo: ${CUPO} oficinas nuevas al mes.`,
    cobranza: { href: '/agente-recordatorio-de-pago', label: 'Agente de cobranza' },
    seguimiento: { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento por WhatsApp' },
    citas: { href: '/mensaje-confirmacion-cita', label: 'Mensajes para confirmar citas' },
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Tax Organizer and Missing Documents Agent',
    title: 'Free Tax Organizer + Missing Documents Agent | Omona',
    desc: 'Free tax organizer in English and Spanish with the documents each client needs. Plus an agent that emails you every morning who is missing what.',
    h1: 'Clients not sending their tax documents? Free tax organizer + an agent that tells you who is missing what',
    para: 'For tax preparers who serve clients in Spanish and English. Every morning you get an email with which paper each client is missing, with the message already written in their language.',
    cifra: CIFRA_HERO_EN,
    vistaH: 'This is what one message in your morning email looks like',
    llave:
      'A digital employee is a program that works on its own on one single task. Turnkey: you don’t install or set up anything. We set it up, load your list, watch it every day and make sure it does its job.',
    pedir: 'Get my agent',
    herrH: 'Free tax organizer: the documents each client needs',
    herrSub:
      'A tax organizer is the list of papers and questions you give each client. A W-2 is the paper an employer gives with what you earned. A 1099 is the paper from whoever paid you as a contractor. Check the client type and get the organizer in English and Spanish. It runs on fixed rules, and nothing leaves your browser.',
    escala:
      'For scale: 300 clients with 3 papers each means 900 papers to check during the season. The digital employee keeps that count for you, every morning.',
    diaH: 'What the digital employee does every morning',
    diaIntro: 'Your digital employee keeps track of each client’s papers. Here is how it works during tax season.',
    dia: [
      [
        'You load your client list',
        'With the form or with the CSV or Excel file. Name, WhatsApp, language, client type and which papers already arrived. No Social Security numbers, ITINs, amounts or documents.',
      ],
      [
        'From January to April, an email every morning',
        <>
          It has five lists. One: who hasn’t sent you anything. Two: which paper each client is missing. Each message asks
          for one paper and says who gives it to them, like «your 1099-R from your pension». Three: who already got a
          message and didn’t reply, so you can call them. Four: whose return is ready and still needs to sign Form 8879.
          Form 8879 is the form your client signs so you can file their return. Five: before your last day to receive
          papers, the extension notice, ready. {L(PRORROGA_IRS, 'An extension gives more time to file, not to pay')}.
        </>,
      ],
      [
        'One tap and it adjusts',
        'One tap marks it «arrived» and it won’t show up the next day. Each message goes out from your WhatsApp when you tap: from you, not from a robot.',
      ],
    ] as [string, ReactNode][],
    muestraH:
      'Real sample: the Monday, February 22, 2027 email of a fictional tax office in Houston with 6 clients, output of the agent',
    muestraSub:
      'This is the output as is. The office and the clients are made up. In your email, each link carries your client’s number.',
    abrir: 'Open in WhatsApp ↗',
    ics: 'Add to my calendar (.ics)',
    irs: 'What an extension is (IRS) ↗',
    tambien: 'also missing',
    idioma: { es: 'in Spanish', en: 'in English' } as Record<Lang, string>,
    datosH: 'The numbers and whose they are',
    datos: [
      CIFRA_EN,
      <>
        What tax preparers say in forums. One says chasing missing papers «can take 1/2 to 2 hrs a day when things are
        really busy». And that papers come in by «email, text messages, WhatsApp» (
        {L(REDDIT_TIEMPO, 'Reddit, r/TaxQuestions')}).
      </>,
      <>
        Another preparer says in a forum: «I extend about 1/3 of my clients» ({L(REDDIT_PRORROGA, 'Reddit, r/taxpros')}).
      </>,
      'Why now: tax season opens in January 2027. The IRS has not published the exact day yet.',
      <>
        What preparers already pay for this: TaxDome charges USD 1,500 a year starting at 150 clients (
        {L(TAXDOME, 'TaxDome pricing')}). Financial Cents includes automatic follow-up on missing items only in its Scale
        plan, at USD 69 per user a month ({L(FINANCIAL_CENTS, 'Financial Cents pricing')}). Canopy charges USD 74 to 149 per
        user a month ({L(CANOPY, 'Canopy pricing')}).
      </>,
      <>
        Bilingual follow-up already exists. XyloDocs sells it over WhatsApp in two languages, at USD 49 a month plus USD
        0.03 per message. With XyloDocs, the office WhatsApp moves to their system ({L(XYLODOCS, 'XyloDocs pricing')}).
        Intaxion gives a free bilingual checklist ({L(INTAXION, 'Intaxion checklist')}).
      </>,
      'What we do: the daily list of who owes what, built from your list. Each message goes out from your WhatsApp with one tap. No new number, no fee per message, and your client never has to log in to a portal.',
    ] as ReactNode[],
    candadosH: 'Where it is stored, and guardrails',
    guarda: (
      <>
        Your list is stored on an Amazon Web Services server in Mexico and run by a team in Mexico. It only holds name,
        WhatsApp, language and which paper is missing: never Social Security numbers, ITINs, amounts or documents. The list is run
        outside the United States. So, before you upload it, each client signs the consent required by the{' '}
        {L(REGLA_7216, 'IRS 7216 rule')}. Check with your insurer too.
      </>
    ),
    candados: [
      'It never asks for Social Security numbers, ITINs or documents by WhatsApp or email. The message sends your client to the secure channel you already use.',
      'It does not receive or store documents.',
      'It never sends anything from your number on its own: you tap.',
      'It doesn’t connect to WhatsApp on its own and doesn’t send texts: you send each message.',
      'Never at night and never on Sunday.',
      'It does not prepare or file returns.',
      'The list is built with fixed rules, the same way every time: nothing is guessed.',
    ],
    comoH: 'How it starts',
    como: [
      ['1', 'You request it', 'With the form below.'],
      ['2', 'We email you', 'From victor@omona.tech, to choose your plan.'],
      ['3', 'You load your list', 'With the form or the CSV or Excel file of your clients.'],
      ['4', 'The next morning, your first email', 'With who owes you which paper that day.'],
    ] as [string, string, string][],
    cupo: `Spots: ${CUPO} new offices a month.`,
    noH: 'What it does not do',
    no: [
      'It does not promise fewer extensions or that every client replies.',
      'It is not tax software and not a document portal.',
      'It is not for schools.',
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['Does it send messages on its own?', 'No. It sends you the email with each message written. You tap the link and send it from your WhatsApp.'],
      [
        'Does it ask my clients for their Social Security number?',
        'No. It never asks for Social Security numbers, ITINs or documents by WhatsApp or email. The message tells your client to use the secure channel you already use.',
      ],
      [
        'Do I have to switch tax software or portal?',
        'No. Keep Drake, ProSeries, TaxSlayer or whatever you use, and your portal. The agent only keeps track of which paper is missing.',
      ],
      [
        'What if the client doesn’t reply?',
        'They show up on the list of who got a message and didn’t reply, so you can call them. Before your last day to receive papers, the extension notice is ready.',
      ],
      ['How much does it cost?', `${INCLUIDO_PLANES.en}. The tax organizer is free.`],
      [
        'Where is my list stored?',
        'On an Amazon Web Services server in Mexico. It only holds name, WhatsApp, language and which paper is missing. Before you upload it you need each client’s signed consent under the IRS 7216 rule.',
      ],
    ] as [string, string][],
    pedirH: 'Get my agent',
    pedirSub: `${INCLUIDO_PLANES.en}. You don’t install or set up anything. No payment on this page: we email you from victor@omona.tech to choose your plan and load your list. Spots: ${CUPO} new offices a month.`,
    cobranza: { href: '/en/invoice-reminder-agent', label: 'Invoice Reminder Agent' },
    seguimiento: { href: '/en/quote-follow-up-agent', label: 'Quote Follow-Up Agent for WhatsApp' },
    citas: { href: '/en/appointment-reminder-template', label: 'Appointment reminder templates' },
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

import type { ReactNode } from 'react';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-015 «Agente de contratos de limpieza y jardinería» / «Cleaning Contracts Agent» · textos ES/EN de la
 * página, en el orden del pitch (tensión → cifra con fuente → por qué ahora y qué pasa después → herramienta y muestra
 * antes del precio → escala → precio y un botón). Sin precio propio: incluido en los planes de empleados digitales
 * (`INCLUIDO_PLANES`, liga a /#planes). Cifra: SaaSOutro (prueba del plan gratis de BidNet). Contexto: CleanWork,
 * Janitorial Appointment y CT Acquisitions (Census CBP). Mandatos de Victor: «empleado digital» (nunca un conteo de
 * agentes), «llave en mano» una sola vez junto al precio, sin decir que nadie más lo hace y sin comparar precios.
 * Encargo: .encargo/p-015.md.
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/agente-contratos-de-limpieza';
export const EN_PATH = '/en/how-to-get-cleaning-contracts';
export const SAASOUTRO = 'https://www.saasoutro.com/blog/bidnet-review';
export const CLEANWORK = 'https://getcleanwork.com/find-cleaning-contracts';
export const JANITORIAL_APPT = 'https://www.janitorialappointment.com/pricing';
export const CT_ACQ = 'https://ctacquisitions.com/find-off-market-businesses-for-sale/janitorial';
export const CUPO = 10;

export const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const L = (href: string, t: ReactNode) => (
  <a href={href} className={ligaCls} rel="noopener">
    {t}
  </a>
);

const CIFRA_ES = (
  <>
    Solo se ve el 9.5 % de las licitaciones de limpieza abiertas (18 de 190) en el plan gratis de BidNet, según{' '}
    {L(SAASOUTRO, 'la prueba de SaaSOutro')}. Ver el resto cuesta 599 dólares al año por estado.
  </>
);
const CIFRA_EN = (
  <>
    On BidNet’s free plan you only see 9.5% of open janitorial bids (18 of 190), according to{' '}
    {L(SAASOUTRO, 'SaaSOutro’s test')}. Seeing the rest costs 599 dollars a year per state.
  </>
);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Agente de contratos de limpieza y jardinería',
    title: 'Contratos de limpieza: licitaciones que te convienen',
    desc: 'Cada lunes, las licitaciones de limpieza y jardinería que sí te convienen y las que dejamos fuera, con su porqué. Calculadora gratis: ¿le entro o no?',
    h1: '¿Cómo conseguir contratos de limpieza sin perseguir todas las licitaciones? Las que sí te convienen, cada lunes',
    para: 'Para dueños de empresas de limpieza comercial y de jardinería en EE. UU. Cada lunes te llega un correo en español y en inglés. Trae las licitaciones de tu estado que te convienen, las que dejamos fuera y por qué, y la carta para la que más urge.',
    vistaH: 'Así te llega una licitación (aviso real de SAM.gov)',
    cifra: CIFRA_ES,
    ahora:
      'Las agencias publican avisos todos los días y muchos cierran en dos o tres semanas: si no lo ves a tiempo, no entras. El lunes después de pedirlo te llega el primero.',
    llave:
      'Un empleado digital es un programa que trabaja solo en una sola tarea. Llave en mano: tú no instalas ni configuras nada. Nosotros lo armamos, lo vigilamos todos los días y cuidamos que haga su trabajo.',
    pedir: 'Pedir mi agente',
    herrH: '¿Le entro o no? Revisa una licitación gratis',
    herrSub:
      'Pones los datos del aviso. Te dice si te conviene, cuántas horas son y tu precio mínimo para no perder. Y te arma la propuesta en español y en inglés.',
    palabras:
      'Una licitación es cuando el gobierno pide precios para contratar un servicio. No usa IA y nada sale de tu navegador.',
    escala: (negocio: string, tuyos: number, fuera: number) =>
      `Para darle tamaño: en la muestra de abajo, a ${negocio} le tocaron ${tuyos} avisos de su estado. Hubo ${fuera} más en otros estados y esos no se los mandamos. El empleado digital hace esa revisión por ti, cada lunes.`,
    diaH: 'Qué hace el empleado digital cada lunes',
    diaIntro: 'Tu empleado digital busca licitaciones por ti. Así trabaja cada semana.',
    dia: [
      ['Nos das tu zona y tu giro', 'Tu estado, tu condado o código postal, y si haces limpieza comercial, jardinería o las dos.'],
      [
        'Cada lunes lee los avisos públicos',
        'Lee el archivo público de SAM.gov, el sitio donde el gobierno federal publica lo que compra. No necesita cuenta. Te deja tres listas.',
      ],
      [
        'Te llega un correo con tres listas',
        'Primero, las que cierran en 7 días o piden visita. Luego, las que te caben, con horas y tu precio mínimo cuando el aviso trae los pies cuadrados. Al final, las que dejamos fuera y por qué, en una línea.',
      ],
      [
        'Tú decides a cuál le entras',
        'La que más urge ya trae su carta de interés lista. Si un lunes no hay nada, el correo lo dice: no te mandamos relleno.',
      ],
    ] as [string, string][],
    fueraH: 'Por qué dejamos fuera una licitación',
    fuera: [
      'Es solo para veteranos o para otro tipo de negocio certificado.',
      'Pide fianza.',
      'Es de una escuela.',
      'Solo piden información, todavía no compran.',
      'Es de quitar nieve.',
    ],
    muestraH: 'Muestra real: el correo de un lunes, salida del agente',
    muestraCorreo: (lunes: string) => `Correo del ${lunes}, salida del agente`,
    muestraSub:
      'Es la salida tal cual. Las dos empresas son inventadas; los avisos son reales. Va primero una de limpieza en Nebraska y luego una de jardinería en Massachusetts.',
    verAviso: 'Ver el aviso oficial ↗',
    cartaH: 'Carta de interés lista',
    datosH: 'Lo que ya se paga por ver licitaciones',
    datos: [
      CIFRA_ES,
      <>
        CleanWork cobra USD 195 al mes en su plan «Big Business Monthly» para ver todas las oportunidades de limpieza (
        {L(CLEANWORK, 'precios de CleanWork')}).
      </>,
      <>Hay quien vende citas con la persona que decide la compra, a USD 135 cada una ({L(JANITORIAL_APPT, 'Janitorial Appointment')}).</>,
      <>
        El 24 % de los cerca de 75,000 negocios de limpieza de EE. UU. son de dueños hispanos (Census CBP, citado por{' '}
        {L(CT_ACQ, 'CT Acquisitions')}).
      </>,
    ] as ReactNode[],
    diferencia:
      'Ya hay alertas y listas de licitaciones, en inglés y en español. Esto es otra cosa: un empleado digital dentro de tu plan, junto a los demás. No hay plataforma que aprender, y descarta por ti: te dice cuáles dejamos fuera y por qué.',
    candadosH: 'Candados del agente',
    candados: [
      'No presenta ofertas por ti ni habla con la agencia.',
      'No crea cuentas a tu nombre. El registro en SAM.gov o en el portal de tu ciudad es tuyo y es gratis.',
      'Solo lee fuentes públicas gratuitas: el archivo diario de SAM.gov, sin cuenta ni llave. También páginas de compras de tu ciudad o condado que no piden cuenta y lo permiten.',
      'Nunca copia páginas de búsqueda que lo prohíben.',
      'No copia datos personales de los funcionarios: te da la liga oficial.',
      'No promete que ganes contratos.',
      'Dejamos fuera escuelas, distritos escolares, colegios y universidades, aunque en lo local son de los que más compran limpieza.',
    ],
    comoH: 'Cómo empieza',
    como: [
      ['1', 'Pides', 'Con el formulario de abajo.'],
      ['2', 'Te escribimos', 'De victor@omona.tech, para elegir tu plan.'],
      ['3', 'Nos das tu zona', 'Tu estado, tu condado y tu giro.'],
      ['4', 'El lunes siguiente, tu primer correo', 'Con las licitaciones de esa semana.'],
    ] as [string, string, string][],
    cupo: `Cupo: ${CUPO} empresas nuevas al mes.`,
    noH: 'Qué no hace',
    no: [
      'No es una lista de prospectos ni manda correos en frío.',
      'No es despacho legal ni asesor de fianzas.',
      'No es para escuelas.',
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      ['¿Presentan la oferta por mí?', 'No. Te decimos cuáles te convienen y te damos la carta y la propuesta. Tú decides y tú la mandas.'],
      [
        '¿Y si no hay licitaciones en mi estado?',
        'El correo de ese lunes te lo dice. No te mandamos relleno. Cuántas salen cambia mucho de una semana a otra.',
      ],
      [
        '¿Por qué dejan fuera escuelas?',
        'Por regla nuestra: no trabajamos con escuelas, distritos escolares, colegios ni universidades. En lo local compran mucha limpieza; eso es lo que dejas de ver.',
      ],
      ['¿Cuánto cuesta?', `${INCLUIDO_PLANES.es}. La herramienta «¿Le entro o no?» es gratis.`],
      ['¿Sirve para jardinería?', 'Sí. Busca avisos de mantenimiento de jardines y te avisa cuando un aviso es de quitar nieve.'],
      [
        '¿Tengo que registrarme en SAM.gov?',
        'Para ofertar en una licitación federal, sí. El registro es gratis y es tuyo: no lo hacemos por ti. Para ver el correo de cada lunes no necesitas registrarte.',
      ],
    ] as [string, string][],
    pedirH: 'Pedir mi agente',
    pedirSub: `${INCLUIDO_PLANES.es}. Tú no instalas ni configuras nada. Sin pago en esta página: te escribimos de victor@omona.tech para elegir tu plan. Cupo: ${CUPO} empresas nuevas al mes.`,
    mantenimiento: { href: '/agente-contratos-mantenimiento', label: 'Agente de contratos de mantenimiento' },
    seguimiento: { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento por WhatsApp' },
    contratistas: { href: '/comercial-ia/contratistas', label: 'Recepcionista bilingüe para contratistas' },
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Cleaning Contracts Agent',
    title: 'How to Get Cleaning Contracts: Bids Worth Your Time',
    desc: 'Every Monday, the government cleaning and landscaping bids worth your time, plus the ones we left out and why. Free bid calculator: should I bid?',
    h1: 'How to get cleaning contracts without chasing every bid: the ones worth your time, every Monday',
    para: 'For owners of commercial cleaning and landscaping businesses in the US. Every Monday you get an email in English and Spanish. It shows the government bids in your state worth your time, the ones we left out and why, and the letter ready for the most urgent one.',
    vistaH: 'This is how a bid reaches you (real SAM.gov notice)',
    cifra: CIFRA_EN,
    ahora:
      'Agencies post notices every day, and many close in two or three weeks: if you don’t see it in time, you’re out. Your first email arrives the Monday after you ask.',
    llave:
      'A digital employee is a program that works on its own on one single task. Turnkey: you don’t install or set up anything. We set it up, watch it every day and make sure it does its job.',
    pedir: 'Get my agent',
    herrH: 'Should I bid? Free cleaning bid calculator',
    herrSub:
      'Enter the details from the notice. It tells you if it’s worth it, how many hours it takes, your lowest price to not lose money, and writes the proposal in English and Spanish.',
    palabras: 'A bid is when the government asks for prices to hire a service. No AI, and nothing leaves your browser.',
    escala: (negocio: string, tuyos: number, fuera: number) =>
      `For scale: in the sample below, ${negocio} got ${tuyos} notices from its state. There were ${fuera} more in other states, and we didn’t send those. The digital employee does that review for you, every Monday.`,
    diaH: 'What the digital employee does every Monday',
    diaIntro: 'Your digital employee looks for bids for you. Here is how it works each week.',
    dia: [
      ['You give us your area and trade', 'Your state, your county or ZIP code, and whether you do commercial cleaning, landscaping or both.'],
      [
        'Every Monday it reads the public notices',
        'It reads the public file from SAM.gov, the site where the federal government posts what it buys. No account needed. It leaves you three lists.',
      ],
      [
        'You get an email with three lists',
        'First, the ones closing within 7 days or with a site visit. Then, the ones that fit your size, with hours and your lowest price when the notice gives square feet. Last, the ones we left out and why, in one line.',
      ],
      [
        'You decide which one to bid on',
        'The most urgent one comes with its letter of interest ready. If there’s nothing one Monday, the email says so: we don’t send filler.',
      ],
    ] as [string, string][],
    fueraH: 'Why we leave a bid out',
    fuera: [
      'It’s set aside for veterans or another certified business type.',
      'It asks for a bond.',
      'It’s for a school.',
      'They only want information; they aren’t buying yet.',
      'It’s snow removal.',
    ],
    muestraH: 'Real sample: one Monday’s email, output of the agent',
    muestraCorreo: (lunes: string) => `Email of ${lunes}, output of the agent`,
    muestraSub:
      'This is the output as is. Both businesses are made up; the notices are real. First a cleaning business in Nebraska, then a landscaping business in Massachusetts.',
    verAviso: 'See the official notice ↗',
    cartaH: 'Letter of interest, ready',
    datosH: 'What people already pay to see bids',
    datos: [
      CIFRA_EN,
      <>
        CleanWork charges USD 195 a month on its «Big Business Monthly» plan to see all cleaning opportunities (
        {L(CLEANWORK, 'CleanWork pricing')}).
      </>,
      <>Some sell appointments with the person who decides the purchase, at USD 135 each ({L(JANITORIAL_APPT, 'Janitorial Appointment')}).</>,
      <>
        24% of the roughly 75,000 janitorial businesses in the US are Hispanic-owned (Census CBP, cited by {L(CT_ACQ, 'CT Acquisitions')}).
      </>,
    ] as ReactNode[],
    diferencia:
      'There are already bid alerts and lists, in English and Spanish. This is something else: a digital employee inside your plan, next to the others. There’s no platform to learn, and it rules bids out for you: it tells you which ones we left out and why.',
    candadosH: 'The agent’s guardrails',
    candados: [
      'It does not submit bids for you or talk to the agency.',
      'It does not create accounts in your name. Registering on SAM.gov or your city’s portal is yours, and it’s free.',
      'It only reads free public sources: the SAM.gov daily file, with no account or key. Also city or county purchasing pages that need no account and allow it.',
      'It never copies search pages that forbid it.',
      'It does not copy officials’ personal data: it gives you the official link.',
      'It does not promise you’ll get contracts.',
      'We leave out schools, school districts, colleges and universities, even though locally they’re among the biggest buyers of cleaning.',
    ],
    comoH: 'How it starts',
    como: [
      ['1', 'You request it', 'With the form below.'],
      ['2', 'We email you', 'From victor@omona.tech, to choose your plan.'],
      ['3', 'You give us your area', 'Your state, your county and your trade.'],
      ['4', 'The next Monday, your first email', 'With that week’s bids.'],
    ] as [string, string, string][],
    cupo: `Spots: ${CUPO} new businesses a month.`,
    noH: 'What it does not do',
    no: [
      'It is not a prospect list and it does not send cold emails.',
      'It is not a law firm or a bonding advisor.',
      'It is not for schools.',
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['Do you submit the bid for me?', 'No. We tell you which ones are worth it and give you the letter and the proposal. You decide and you send it.'],
      [
        'What if there are no bids in my state?',
        'That Monday’s email tells you so. We don’t send filler. How many come out changes a lot from week to week.',
      ],
      [
        'Why do you leave out schools?',
        'It’s our rule: we don’t work with schools, school districts, colleges or universities. Locally they buy a lot of cleaning; that’s what you miss.',
      ],
      ['How much does it cost?', `${INCLUIDO_PLANES.en}. The «Should I bid?» calculator is free.`],
      ['Does it work for landscaping?', 'Yes. It looks for grounds maintenance notices and flags it when a notice is snow removal.'],
      [
        'Do I have to register on SAM.gov?',
        'To bid on a federal job, yes. Registration is free and it’s yours: we don’t do it for you. You don’t need it to get the Monday email.',
      ],
    ] as [string, string][],
    pedirH: 'Get my agent',
    pedirSub: `${INCLUIDO_PLANES.en}. You don’t install or set up anything. No payment on this page: we email you from victor@omona.tech to choose your plan. Spots: ${CUPO} new businesses a month.`,
    mantenimiento: { href: '/en/hvac-maintenance-agreement', label: 'HVAC Maintenance Agreement Agent' },
    seguimiento: { href: '/en/quote-follow-up-agent', label: 'Quote Follow-Up Agent for WhatsApp' },
    contratistas: { href: '/en/commercial-ai/contractors', label: 'Bilingual answering service for contractors' },
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

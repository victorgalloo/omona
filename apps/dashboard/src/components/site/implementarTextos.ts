import { GIROS, IMPLEMENTAR, PLANES, PLANES_INCLUYE, PLANES_INTRO, TRAMOS } from '@/lib/portada';
import { PLANES_EN, PLANES_EN_INCLUYE, PLANES_EN_INTRO_PAGINA } from '@/lib/planesEn';
import { BASE_EMBUDO, SIN_TEXTO_PCT } from '@/lib/servicioIA';
import { whatsappHref } from '@/lib/whatsapp';
import ossData from '../../../data/oss/oss.json';

/**
 * Textos de la página de servicio /implementar-inteligencia-artificial-en-tu-negocio ↔ /en/ai-implementation-services
 * (encargo del 2-dic-2026: «posicionarme profundamente en este header»). Orden del pitch: tensión (h1 con la búsqueda)
 * → UNA cifra propia (`BASE_EMBUDO`) → por qué ahora → el verificador → procesos, industrias, cómo, planes, quién →
 * preguntas → un solo llamado (`BOTON` sobre el verificador; para pedir un plan, la liga de WhatsApp).
 *
 * Candados: nada inventado (sin clientes, casos, plazos, garantías ni integraciones); cada respuesta sale de algo que
 * el sitio ya afirma (`PLANES_INTRO`, `HERO_DESC`, la línea de cada tramo, `SECCIONES.idea`). Planes y números de
 * `PLANES` / `PLANES_EN`. Cada h2 es una pregunta con su respuesta directa de 40–60 palabras (`respuesta`), para que
 * un asistente la pueda citar. Frases de 28 palabras o menos, sin jerga técnica.
 * Quitada por no tener de dónde contestarla: «¿Qué pasa si paso de las conversaciones de mi plan?».
 */
export type Lang = 'es' | 'en';
export const ES_PATH = IMPLEMENTAR.es.href;
export const EN_PATH = IMPLEMENTAR.en.href;

const oss = (ossData as { stats: { prs: number; repos: number } }).stats;
const corto = (empleados: string) => empleados.split(':')[0];

type Tramo = { tu: string; linea: string; href: string; pagina: string };
type Giro = { label: string; href?: string };

/**
 * Los tramos en inglés, por `id` de `TRAMOS` (el orden y la cuenta salen de allá). Cada uno liga a su pareja en
 * inglés; la línea es la misma de la pestaña de la portada, traducida.
 */
const TRAMOS_EN: Record<string, Tramo> = {
  posicionamiento: { tu: 'Getting found', linea: 'First, customers need to find you: on Google and in AI assistants.', href: '/en/ai-visibility-checker', pagina: 'Check for free whether they find you' },
  agentes: { tu: 'Your first reply', linea: 'Your digital employee answers in under a minute, in English or Spanish, and hands the customer over to you once they are ready.', href: '/en/commercial-ai', pagina: 'See how it works' },
  buzon: { tu: 'Your missed call', linea: 'Your voicemail greets callers in both languages and texts whoever you could not answer.', href: '/en/voicemail-greeting-generator', pagina: 'Make your greeting for free' },
  seguimiento: { tu: 'Your follow-up', linea: 'Every morning it tells you who is due for a message and drafts it for you, so customers don’t leave you on read.', href: '/en/quote-follow-up-agent', pagina: 'See the follow-up agent' },
  citas: { tu: 'Your appointments', linea: 'The confirmation and the reminder are ready to send, so your customers do show up.', href: '/en/appointment-reminder-template', pagina: 'Make your reminder for free' },
  ficha: { tu: 'Your Google listing', linea: 'An agent posts weekly on your Google listing and replies to every review in the customer’s language.', href: '/en/google-my-business-management', pagina: 'See the listing agent' },
  defensa: { tu: 'Your payments, protected', linea: 'It stops fake emails that pose as you or your supplier to divert a payment.', href: '/en/security', pagina: 'See what we cover' },
};

/** Los giros de `GIROS_PORTADA` en inglés; los dos con página ligan a su pareja en inglés. */
const GIRO_EN: Record<string, string> = {
  'Construcción y contratistas': 'Construction and contractors',
  'Plomería, aire acondicionado y limpieza': 'Plumbing, HVAC and cleaning',
  'Clínicas y dentistas': 'Clinics and dentists',
  'Salones, barberías y spas': 'Salons, barbershops and spas',
  'Talleres mecánicos': 'Auto repair shops',
  'Restaurantes y comida': 'Restaurants and food',
  'Tiendas y comercios': 'Retail stores',
  Inmobiliarias: 'Real estate offices',
  'Contadores e impuestos': 'Accountants and tax preparers',
  'Abogados y consultoría': 'Law firms and consulting',
  'Seguros y finanzas': 'Insurance and finance',
  'Mudanzas y transporte': 'Moving and trucking',
  'Agencias de marketing': 'Marketing agencies',
  'Manufactura y mayoreo': 'Manufacturing and wholesale',
};
const GIRO_HREF_EN: Record<string, string> = {
  '/comercial-ia/contratistas': '/en/commercial-ai/contractors',
  '/comercial-ia/seguros-e-impuestos': '/en/commercial-ai/insurance-agencies',
};

const girosEs: Giro[] = GIROS.map((g) => ({ label: g.label, href: 'href' in g ? g.href : undefined }));
const girosEn: Giro[] = GIROS.map((g) => ({
  label: GIRO_EN[g.label] ?? g.label,
  href: 'href' in g ? GIRO_HREF_EN[g.href] : undefined,
}));

const tramosEs: Tramo[] = TRAMOS.map(({ tu, linea, href, pagina }) => ({ tu, linea, href, pagina }));
const tramosEn: Tramo[] = TRAMOS.map((t) => TRAMOS_EN[t.id]).filter((t): t is Tramo => Boolean(t));

/**
 * Un plan por frase (tope de 28 palabras): «Uno, USD 250 al mes: 1 empleado digital y unas 1,000 conversaciones al mes
 * (25 millones de tokens).» y, la corta, «Uno: USD 250 al mes, 1 empleado digital.».
 */
const planesEs = PLANES.map((p) => `${p.nombre}, ${p.precio}: ${corto(p.empleados)} y ${p.uso.replace(/^Unas/, 'unas')}.`).join(' ');
const planesEn = PLANES_EN.map((p) => `${p.nombre}, ${p.precio}: ${corto(p.empleados)} and ${p.uso.replace(/^About/, 'about')}.`).join(' ');
const planesCortoEs = PLANES.map((p) => `${p.nombre}: ${p.precio}, ${corto(p.empleados)}.`).join(' ');
const planesCortoEn = PLANES_EN.map((p) => `${p.nombre}: ${p.precio}, ${corto(p.empleados)}.`).join(' ');

export const T = {
  es: {
    path: ES_PATH,
    // 57 caracteres.
    title: 'Implementar inteligencia artificial en tu negocio | Omona',
    desc: `Implementa inteligencia artificial en cualquier proceso de tu negocio con empleados digitales en español e inglés, llave en mano, desde ${PLANES[0].precio}.`,
    h1: '¿Quieres implementar inteligencia artificial en tu negocio y no sabes por dónde empezar?',
    tension: 'Mientras lo decides, tu cliente escribe, nadie le contesta y le compra a otro.',
    dato: `De ${BASE_EMBUDO.n} negocios hispanos en EE. UU., casi 9 de cada 10 (${SIN_TEXTO_PCT} %) no le dan al cliente una forma de escribirles al momento: ni chat, ni mensaje de texto, ni WhatsApp.`,
    datoFuente: { href: '/verificador-embudo-bilingue', label: `Medición propia de ${BASE_EMBUDO.n} portadas, 26-nov-2026` },
    zoom: 'Un empleado digital es un programa que trabaja solo en una tarea de tu negocio, como contestarles a tus clientes. Te lo entregamos funcionando: eso es llave en mano. Tú no instalas, no configuras ni aprendes nada.',
    verIntro: 'Empieza por lo que ya puedes ver: revisa si un cliente puede escribirte al momento desde tu página.',
    procesosH: '¿En qué procesos de tu negocio se implementa?',
    procesos: `En cualquier proceso de tu venta, de principio a fin. Hoy operan ${TRAMOS.length}: que te encuentren, la primera respuesta, la llamada perdida, el seguimiento, las citas, tu ficha de Google y tus pagos. Cada uno es un empleado digital que puedes ver trabajando en su página.`,
    tramos: tramosEs,
    otroProceso: {
      antes: 'Y el proceso que tú nos digas: ',
      liga: 'escríbenos cuál es por WhatsApp',
      despues: ' y te decimos si un empleado digital lo puede hacer.',
      href: whatsappHref(ES_PATH),
    },
    industriasH: '¿En qué industrias se puede implementar?',
    industriasLead: 'En cualquier industria.',
    industrias:
      'Es para negocios latinos en Estados Unidos que atienden en español e inglés: de contratistas y clínicas a restaurantes, inmobiliarias y despachos de impuestos. Si tus clientes te escriben, te llaman o hacen cita, hay un proceso donde un empleado digital ya puede trabajar.',
    giros: girosEs,
    comoH: '¿Cómo implementamos la inteligencia artificial en tu negocio?',
    como: 'Nosotros nos encargamos de todo, también después de instalar: vigilamos todos los días a tu empleado digital y cuidamos que dé resultado. Nuestro fuerte son las ventas, no la tecnología: lo armamos según cómo le vendes tú a tus clientes.',
    // Llave en mano (mandato del 4-dic-2026, 16:10): `zoom` dice qué es y que llega funcionando; `como` y los pasos, que
    // nosotros lo vigilamos y lo ajustamos después. Ni plazos ni reuniones.
    pasos: [
      'Pides tu plan por WhatsApp.',
      'Lo instalamos y lo conectamos a tu negocio.',
      'Contesta en español e inglés y te pasa al cliente cuando está listo.',
      'Nosotros lo ajustamos; tú no tocas nada.',
    ],
    precioH: '¿Cuánto cuesta implementar inteligencia artificial en un negocio?',
    precio: `Desde ${PLANES[0].precio}. Hay tres planes. ${planesCortoEs} Cada plan trae sus conversaciones al mes, y la inteligencia que las contesta ya va incluida.`,
    quienH: '¿Quién implementa la inteligencia artificial en tu negocio?',
    quien: `Victor Gallo y su equipo. Hoy Victor tiene trabajando más de 30 empleados digitales, cada uno con una sola meta, como recordar citas, que te encuentren en Google o buscar clientes nuevos. Lo que te decimos sale de mediciones propias, como la de ${BASE_EMBUDO.n} negocios hispanos.`,
    quienLigas: [
      { href: '/about', label: 'Quién es Victor Gallo' },
      { href: '/verificador-embudo-bilingue', label: `La medición de ${BASE_EMBUDO.n} negocios` },
      { href: '/open-source', label: `${oss.prs} aportes de código a ${oss.repos} proyectos públicos` },
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      [
        '¿Qué es un empleado digital?',
        'Un programa que trabaja solo en una tarea de tu negocio: contesta, da seguimiento, confirma citas o cuida tus pagos. Pone las horas por ti, en español e inglés, y nosotros lo vigilamos.',
      ],
      ['¿Necesito saber de tecnología?', `No. ${PLANES_INTRO}`],
      ['¿Qué incluye el precio?', `${PLANES_INCLUYE} Cada plan trae sus empleados digitales y sus conversaciones al mes. ${planesEs}`],
      ['¿Funciona en español e inglés?', 'Sí. Tu empleado digital contesta en español o en inglés, en el idioma en que le escribe tu cliente.'],
      ['¿Con qué inteligencia trabajan?', 'Con la inteligencia de GroqCloud. Su uso mensual ya va incluido en el precio de cada plan.'],
      [
        '¿En qué se diferencia de usar ChatGPT yo mismo?',
        'ChatGPT te contesta a ti cuando le preguntas. Un empleado digital trabaja dentro de tu negocio: les contesta a tus clientes, les da seguimiento y te pasa al cliente listo. Nosotros lo instalamos y lo conectamos; tú no configuras nada.',
      ],
    ] as [string, string][],
    cierre: '¿Por dónde empezar? Por ver cómo te encuentra y te escribe un cliente hoy.',
    inicio: 'Inicio',
    otro: { href: EN_PATH, label: 'In English: AI implementation services for small business' },
  },
  en: {
    path: EN_PATH,
    // 53 caracteres.
    title: 'AI Implementation Services for Small Business | Omona',
    // 139 caracteres.
    desc: `AI implementation for Latino-owned small businesses in the US: bilingual digital employees that answer and follow up. From ${PLANES_EN[0].precio}.`,
    h1: 'Looking for AI implementation services for your small business, but not sure where to start?',
    tension: 'While you decide, a customer texts you, nobody answers, and they buy from someone else.',
    dato: `Of ${BASE_EMBUDO.n} Hispanic-owned businesses in the US, almost 9 out of 10 (${SIN_TEXTO_PCT}%) give a customer no way to text them right away: no chat, no text line, no WhatsApp.`,
    datoFuente: { href: '/en/speed-to-lead-checker', label: `Our own count of ${BASE_EMBUDO.n} homepages, Nov 26, 2026` },
    zoom: 'A digital employee is a program that handles one job in your business by itself, like answering your customers. It comes to you already working. That’s turnkey: you don’t install, set up or learn a thing.',
    verIntro: 'Start with something you can see: check whether a customer can text you right away from your website.',
    procesosH: 'Which business processes can AI run?',
    procesos: `Any process in your sale, start to finish. These AI automation services already run ${TRAMOS.length} of them: getting found, the first reply, the missed call, follow-up, appointments, your Google listing and your payments. Each one is a digital employee you can see working on its own page.`,
    tramos: tramosEn,
    otroProceso: {
      antes: 'Or any other process: ',
      liga: 'tell us which one on WhatsApp',
      despues: ' and we’ll tell you whether a digital employee can do it.',
      href: whatsappHref(EN_PATH),
    },
    industriasH: 'Which industries can use AI agents for small business?',
    industriasLead: 'Any industry.',
    industrias:
      'Omona is for Latino-owned businesses in the US that serve customers in English and Spanish: from contractors and clinics to restaurants, real estate and tax offices. If your customers text, call or book, there is already a process an AI agent can run for a small business like yours.',
    giros: girosEn,
    comoH: 'How do we implement AI in your business?',
    como: 'We take care of everything, even after it’s live: we check on your digital employee every day and work to make sure it gets results. Selling is our strong suit, not tech, so we build it around the way you sell.',
    pasos: [
      'You pick your plan on WhatsApp.',
      'We install it and connect it to your business.',
      'It answers in English and Spanish and hands customers over to you once they’re ready.',
      'We keep adjusting it. You don’t touch a thing.',
    ],
    precioH: 'How much do AI implementation services cost for a small business?',
    precio: `From ${PLANES_EN[0].precio}. There are three plans. ${planesCortoEn} Each plan comes with its conversations a month, and the AI that answers them is already included.`,
    quienH: 'Who implements AI in your small business?',
    quien: `Victor Gallo, co-founder of Omona, and his team. Right now he has more than 30 digital employees at work, each with one goal, like appointment reminders, getting found on Google or finding new customers. If you were looking for an AI consultant for small business, we don’t just advise: we do the work. Our claims come from our own counts, such as ${BASE_EMBUDO.n} Hispanic-owned businesses.`,
    quienLigas: [
      { href: '/about', label: 'Who Victor Gallo is' },
      { href: '/en/speed-to-lead-checker', label: `The count of ${BASE_EMBUDO.n} businesses` },
      { href: '/en/open-source', label: `${oss.prs} code contributions to ${oss.repos} public projects` },
    ],
    faqH: 'Frequently asked questions',
    faq: [
      [
        'What is a digital employee?',
        'A program that handles one job in your business by itself: it answers, follows up, confirms appointments or protects your payments. It puts in the hours, in both languages, and we keep an eye on it.',
      ],
      ['Do I need to know about technology?', `No. ${PLANES_EN_INTRO_PAGINA}`],
      ['What does the price include?', `${PLANES_EN_INCLUYE} Each plan comes with its digital employees and its conversations a month. ${planesEn}`],
      ['Does it work in English and Spanish?', 'Yes, it’s bilingual. Your digital employee answers in English or Spanish, in the language your customer writes in.'],
      ['Which AI do you work with?', 'With GroqCloud’s AI. Its monthly use is already included in the price of every plan.'],
      [
        'How is this different from using ChatGPT myself?',
        'ChatGPT answers you when you ask it. A digital employee works inside your business: it answers your customers, follows up and hands the customer over to you once they are ready. We install it and connect it; you configure nothing.',
      ],
    ] as [string, string][],
    cierre: 'Where to start? By seeing how a customer finds you and texts you today.',
    inicio: 'Home',
    otro: { href: ES_PATH, label: 'En español: implementar inteligencia artificial en tu negocio' },
  },
} satisfies Record<Lang, unknown>;

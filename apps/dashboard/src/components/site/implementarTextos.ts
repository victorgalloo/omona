import { GIROS, IMPLEMENTAR, PLANES, TRAMOS } from '@/lib/portada';
import { PLANES_EN } from '@/lib/planesEn';
import { BASE_EMBUDO, SIN_TEXTO_PCT } from '@/lib/servicioIA';
import { whatsappHref } from '@/lib/whatsapp';
import ossData from '../../../data/oss/oss.json';

/**
 * Textos de la página de servicio /implementar-inteligencia-artificial-en-tu-negocio ↔ /en/ai-implementation-services
 * (encargo del 2-dic-2026: «posicionarme profundamente en este header»). Orden del pitch: tensión (h1 con la búsqueda)
 * → UNA cifra propia (`BASE_EMBUDO`) → por qué ahora → el verificador → procesos, industrias, cómo, planes, quién →
 * preguntas → un solo llamado (`BOTON` sobre el verificador; para pedir un plan, la liga de WhatsApp).
 *
 * Mandatos de Victor del 4, 6 y 7-dic-2026: «Te lo dejamos funcionando y tú no configuras nada.» en vez de la etiqueta;
 * lo vigilamos después; «Un chatbot te contesta y ya. Un agente tiene manos.» literal en `procesos`. El verificador está en
 * pausa: `verIntro` sirve con la herramienta apagada o prendida.
 *
 * Candados: nada inventado (sin clientes, casos, plazos, garantías ni integraciones); cada respuesta sale de algo que
 * el sitio ya afirma. Planes y números de
 * `PLANES` / `PLANES_EN`. Cada h2 es una pregunta con su respuesta directa de 40–60 palabras (`respuesta`), para que
 * un asistente la pueda citar. Frases de 28 palabras o menos, sin jerga técnica.
 * Quitada por no tener de dónde contestarla: «¿Qué pasa si paso de las conversaciones de mi plan?».
 */
export type Lang = 'es' | 'en';
export const ES_PATH = IMPLEMENTAR.es.href;
export const EN_PATH = IMPLEMENTAR.en.href;

const oss = (ossData as { stats: { prs: number; repos: number } }).stats;

type Tramo = { tu: string; linea: string; href: string; pagina: string };
type Giro = { label: string; href?: string };

/**
 * Los tramos en español, por `id` de `TRAMOS` (orden y liga salen de allá), contados como el recorrido de UN cliente y
 * diciendo quién manda cada mensaje (gerencia de copy, 25-dic-2026: 3 de 3 lectores no sabían si les tocaba enviar).
 */
const TRAMOS_ES: Record<string, Omit<Tramo, 'href'>> = {
  posicionamiento: { tu: 'Te busca', linea: 'Trabajamos para que aparezcas en Google y cuando le preguntan a ChatGPT.', pagina: 'Ver qué puntos se revisan' },
  agentes: { tu: 'Te escribe', linea: 'El programa le contesta en menos de un minuto, en español o inglés. Tú entras a cerrar la venta.', pagina: 'Ver cómo contesta' },
  buzon: { tu: 'Te llama', linea: 'Si no alcanzas a contestar, tu buzón lo saluda en los dos idiomas y el programa le manda un mensaje de texto.', pagina: 'Haz tu saludo gratis' },
  seguimiento: { tu: 'Lo piensa', linea: 'Cada mañana sabes a quién te toca escribirle y ya tienes el mensaje escrito. Tú le das enviar.', pagina: 'Ver cómo da seguimiento' },
  citas: { tu: 'Hace cita', linea: 'Te deja escritos la confirmación y el recordatorio. Tú les das enviar.', pagina: 'Haz tu recordatorio gratis' },
  ficha: { tu: 'Te deja reseña', linea: 'Con tu permiso, le contesta en su idioma y publica cada semana en tu ficha de Google.', pagina: 'Ver cómo cuida tu ficha' },
  defensa: { tu: 'Te paga', linea: 'Te avisa y frena el correo falso que se hace pasar por ti para desviar un pago. Como tiene manos, también lo cuidamos: tú decides a qué le das permiso.', pagina: 'Ver cómo lo cuidamos' },
};

/**
 * Los tramos en inglés, por `id` de `TRAMOS` (el orden y la cuenta salen de allá). Cada uno liga a su pareja en
 * inglés y dice lo mismo que `TRAMOS_ES`.
 */
const TRAMOS_EN: Record<string, Tramo> = {
  posicionamiento: { tu: 'They look you up', linea: 'We work on getting you to show up on Google and in ChatGPT.', href: '/en/ai-visibility-checker', pagina: 'See what gets checked' },
  agentes: { tu: 'They message you', linea: 'The program answers in under a minute, in English or Spanish. You step in to close the sale.', href: '/en/commercial-ai', pagina: 'See how it answers' },
  buzon: { tu: 'They call', linea: 'Can’t pick up? Your voicemail greets them in both languages and the program texts them.', href: '/en/voicemail-greeting-generator', pagina: 'Make your greeting for free' },
  seguimiento: { tu: 'They haven’t decided', linea: 'Every morning you know who to get back to, with the message already written. You hit send.', href: '/en/quote-follow-up-agent', pagina: 'See how follow-up works' },
  citas: { tu: 'They book', linea: 'It writes the confirmation and the reminder. You hit send.', href: '/en/appointment-reminder-template', pagina: 'Make your reminder for free' },
  ficha: { tu: 'They leave a review', linea: 'With your okay, it answers your reviews in the customer’s language and posts on Google every week.', href: '/en/google-my-business-management', pagina: 'See how it handles your listing' },
  defensa: { tu: 'They pay you', linea: 'It flags and stops fake emails from scammers posing as you to steal a payment. Since it has hands, we keep it in check: you decide what you give it access to.', href: '/en/security', pagina: 'See how we protect it' },
};

/** Los giros de `GIROS_PORTADA` en inglés; los dos con página ligan a su pareja en inglés. */
const GIRO_EN: Record<string, string> = {
  'Construcción y contratistas': 'Construction and contractors',
  'Plomería, aire acondicionado y limpieza': 'Plumbing, heating, cooling and cleaning',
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

const tramosEs: Tramo[] = TRAMOS.map((t) => ({ ...(TRAMOS_ES[t.id] ?? t), href: t.href }));
const tramosEn: Tramo[] = TRAMOS.map((t) => TRAMOS_EN[t.id]).filter((t): t is Tramo => Boolean(t));

export const T = {
  es: {
    path: ES_PATH,
    // 57 caracteres.
    title: 'Implementar inteligencia artificial en tu negocio | Omona',
    desc: `Implementa inteligencia artificial en cualquier proceso de tu negocio con empleados digitales en español e inglés, llave en mano, desde ${PLANES[0].precio}.`,
    h1: '¿Quieres implementar inteligencia artificial en tu negocio y no sabes por dónde empezar?',
    tension: 'Empieza por tu cliente: te escribe y en menos de un minuto ya le contestaron, aunque tú tengas las manos ocupadas.',
    dato: `Revisamos la página principal de ${BASE_EMBUDO.n} negocios de dos grupos de negocios hispanos. En casi 9 de cada 10 (${SIN_TEXTO_PCT} %) no vimos dónde escribirles al momento: ni chat, ni mensaje de texto, ni WhatsApp.`,
    datoFuente: { href: '/verificador-embudo-bilingue', label: 'Medición propia, 26-nov-2026' },
    zoom: `Un empleado digital es un programa, no una persona, que hace un solo trabajo de tu negocio. Lo pone y lo cuida Omona, desde ${PLANES[0].precio}. Te lo dejamos funcionando y tú no configuras nada.`,
    verIntro: 'Revísalo tú mismo ahora: abre tu página en tu celular y busca por dónde te pueden escribir. ¿Hay chat, mensaje de texto o WhatsApp?',
    procesosH: '¿En qué procesos de tu negocio se implementa?',
    procesos: `Un chatbot te contesta y ya. Un agente tiene manos. Tus empleados digitales son agentes, o sea programas que hacen el trabajo: contestan, escriben recordatorios y cuidan tus pagos. Hay ${TRAMOS.length} y acompañan a tu cliente desde que te busca hasta que te paga.`,
    tramos: tramosEs,
    otroProceso: {
      antes: '¿Necesitas otro trabajo? ',
      liga: 'Escríbenos cuál es por WhatsApp',
      despues: ' y te decimos si se puede.',
      href: whatsappHref(ES_PATH),
    },
    industriasH: '¿En qué industrias se puede implementar?',
    industriasLead: 'En cualquier industria.',
    industrias: 'Es para negocios latinos en Estados Unidos que atienden en español e inglés. Si te escriben, te llaman o te hacen cita, hay trabajo que te podemos quitar de encima.',
    giros: girosEs,
    comoH: '¿Cómo implementamos la inteligencia artificial en tu negocio?',
    como: 'No es «te lo entrego y me voy». A tu empleado digital lo vigilamos todos los días y cuidamos que dé resultado. Nuestro fuerte son las ventas: lo armamos según cómo vendes tú.',
    pasos: [
      'Tú nos escribes por WhatsApp y escoges tu plan.',
      'Tú nos cuentas cómo vendes y nos das los permisos que hagan falta, como tu WhatsApp o tu ficha de Google.',
      'Nosotros lo instalamos y lo conectamos.',
      'Nosotros lo vigilamos y lo ajustamos. En seguimiento y citas, tú le das enviar.',
    ],
    precioH: '¿Cuánto cuesta implementar inteligencia artificial en un negocio?',
    precio: `Desde ${PLANES[0].precio} cubres uno de los ${TRAMOS.length} trabajos. Escríbenos y te ayudamos a escoger con cuál empezar. Los otros planes cubren más trabajos y más conversaciones con tus clientes.`,
    quienH: '¿Quién implementa la inteligencia artificial en tu negocio?',
    quien: 'Victor Gallo, cofundador de Omona, y su equipo. Hoy Victor tiene trabajando más de 30 empleados digitales, cada uno con una sola meta.',
    quienLigas: [
      { href: '/about', label: 'Quién es Victor Gallo' },
      { href: '/verificador-embudo-bilingue', label: `Cómo salieron los ${BASE_EMBUDO.n} negocios` },
      { href: '/open-source', label: `Revisa nuestro trabajo: ${oss.prs} mejoras que propusimos a ${oss.repos} programas gratuitos` },
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      ['¿Con qué inteligencia trabajan?', 'Con la de un servicio llamado GroqCloud. Con ella tu empleado digital entiende y contesta. Ya va en el precio.'],
      ['¿En qué se diferencia de usar ChatGPT yo mismo?', 'ChatGPT te contesta a ti cuando le preguntas. Un empleado digital puede contestarles a tus clientes, aunque tú no estés pendiente.'],
    ] as [string, string][],
    cierre: '¿Por dónde empezar? Toca el botón de WhatsApp de esta página y dile a Victor qué trabajo se te queda sin hacer. Con eso te decimos con cuál empezar.',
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
    tension: 'Start with your customer: they message you and get an answer in under a minute, even when your hands are full.',
    dato: `We checked the homepages of ${BASE_EMBUDO.n} businesses that belong to two Hispanic business groups. Almost 9 out of 10 (${SIN_TEXTO_PCT}%) showed no way to message them right away: no chat, no text line, no WhatsApp.`,
    datoFuente: { href: '/en/speed-to-lead-checker', label: 'Our own count, Nov 26, 2026' },
    zoom: `A digital employee is a program, not a person, that does one job in your business. Omona provides it and looks after it, from ${PLANES_EN[0].precio}. We set it up and leave it running. You don’t configure anything.`,
    verIntro: 'Check it yourself now: open your website on your phone and look for a way to message you. Is there chat, text or WhatsApp?',
    procesosH: 'Which business processes can AI run?',
    procesos: `A chatbot answers, and that’s it. An agent has hands. Your digital employees are agents, meaning programs that get things done: they answer customers, write reminders and watch for payment scams. Our AI automation services cover ${TRAMOS.length} jobs, from the day a customer looks you up to the day they pay.`,
    tramos: tramosEn,
    otroProceso: {
      antes: 'Something else? ',
      liga: 'Tell us on WhatsApp',
      despues: ' and we’ll say if it can be done.',
      href: whatsappHref(EN_PATH),
    },
    industriasH: 'Which industries can use AI agents for small business?',
    industriasLead: 'Any industry.',
    industrias: 'Omona is for Latino-owned businesses in the US that serve customers in English and Spanish. If people message, call or book with you, an AI agent can take work off your hands, even in a small business.',
    giros: girosEn,
    comoH: 'How do we implement AI in your business?',
    como: 'We don’t hand it over and disappear. We check on your digital employee every day and work to make sure it gets results. We know sales, so we build it around how you sell.',
    pasos: [
      'You message us on WhatsApp and pick your plan.',
      'You tell us how you sell and give us the access it needs, like your WhatsApp or your Google listing.',
      'We install it and connect it.',
      'We watch it and adjust it. On follow-ups and appointments, you hit send.',
    ],
    precioH: 'How much do AI implementation services cost for a small business?',
    precio: `From ${PLANES_EN[0].precio}, you get one of the ${TRAMOS.length} jobs covered. Message us and we’ll help you pick. The bigger plans cover more jobs and more conversations with your customers.`,
    quienH: 'Who implements AI in your small business?',
    quien: 'Victor Gallo, co-founder of Omona, and his team. Today Victor runs more than 30 digital employees, each with one goal. Looking for an AI consultant for small business? We do the work, too.',
    quienLigas: [
      { href: '/about', label: 'About Victor Gallo' },
      { href: '/en/speed-to-lead-checker', label: `What we found at ${BASE_EMBUDO.n} businesses` },
      { href: '/en/open-source', label: `See our work: ${oss.prs} improvements we proposed to ${oss.repos} free software projects` },
    ],
    faqH: 'Frequently asked questions',
    faq: [
      ['Which AI do you work with?', 'It comes from a service called GroqCloud, and it’s already in the price.'],
      ['How is this different from using ChatGPT myself?', 'ChatGPT answers you when you ask it something. A digital employee can answer your customers, even when you’re busy.'],
    ] as [string, string][],
    cierre: 'Where to start? Tap the WhatsApp button on this page and tell Victor what keeps falling through the cracks. We’ll tell you which job to start with. Don’t use WhatsApp? Email victor@omona.tech.',
    inicio: 'Home',
    otro: { href: ES_PATH, label: 'En español: implementar inteligencia artificial en tu negocio' },
  },
} satisfies Record<Lang, unknown>;

import { BASE } from '@/lib/entidad';
import { INCLUIDO_PLANES } from '@/lib/portada';
import { BASE_VISIBILIDAD } from '@/lib/visibilidad';
import { POSICIONAMIENTO } from '@/lib/servicioPosicionamiento';
import * as Kit from '@/components/site/KitVisibilidad';
import * as Suspendido from '@/components/site/PerfilSuspendido';
import * as Verificacion from '@/components/site/VerificacionGoogle';
import * as Direccion from '@/components/site/CambioDireccion';
import * as Fichas from '@/components/site/kitFichasTextos';
import * as Seo from '@/components/site/kitSeoTextos';
import * as Yelp from '@/components/site/resenaYelpTextos';
import * as Informe from '@/components/site/informeAnunciosTextos';
import * as Anuncios from '@/components/site/agenteAnunciosTextos';
import * as Ficha from '@/components/site/agenteFichaTextos';

/**
 * Textos de la página de servicio del carril «Posicionamiento en Google e IA» (encargo del vigía, 10-dic-2026):
 * /posicionamiento-en-ia ↔ /en/ai-seo-agency. Orden del pitch: h1 con la búsqueda, como problema → tensión → UNA
 * cifra propia → por qué ahora → el verificador gratis (algo que ver, antes de cualquier precio) → preguntas con su
 * respuesta en la primera frase → qué no prometemos → preguntas frecuentes → un solo paso (el verificador).
 *
 * El catálogo vende SOLO lo lanzado del carril (`~/.hermes/omona/pmf/lanzados.md`). Nombre, promesa y precio se leen
 * de la página de cada producto (`T[lang].nombre`, `T[lang].desc` sin la frase del precio, `PRECIO`); los agentes,
 * de `INCLUIDO_PLANES`. Nada se copia a mano: si un producto cambia su precio, esta página cambia sola.
 * Dónde aplica cada uno sale de su campo «para» en productos.json (México: agente de ficha y los dos de anuncios).
 *
 * Cifra propia: ~/.hermes/omona/posicionamiento/vigia-1210/servicio/medicion/dato_citados-2026-12-10.json (relee la
 * pregunta a ChatGPT del 27-nov-2026 y las visitas estimadas de Google de cada sitio citado; 0 tokens). «modo ia
 * google» 6,600/mes: aparecer-en-ia/kw_mx_es.json (8-dic-2026). Línea de escala: `BASE_VISIBILIDAD` (595 sitios).
 */
export type Lang = 'es' | 'en';
export const ES_PATH = POSICIONAMIENTO.es.href;
export const EN_PATH = POSICIONAMIENTO.en.href;
export const SERVICIO_POS_ID = `${BASE}${ES_PATH}#servicio`;

/** Cifras de `dato_citados-2026-12-10.json` (no se redondean distinto aquí y allá). */
export const CITADOS = {
  mx: { consultas: 4, fuentes: 6, chicos: 5, visitas: 19 },
  us: { consultas: 6, fuentes: 8, chicos: 6, visitas: 9 },
  fecha: { es: '27-nov-2026', en: 'Nov 27, 2026' },
} as const;
export const MODO_IA_MX = 6600;

type Donde = 'mx-us' | 'us';
export type Pieza = {
  id: string;
  href: string;
  nombre: string;
  promesa: string;
  precio: string;
  /** Número para el JSON-LD; `mensual` = incluido en los planes (desde). */
  monto: number;
  mensual: boolean;
  donde: string;
};

/** La meta descripción de cada producto sin las frases que dicen el precio (el precio va en su columna). */
function sinPrecio(desc: string): string {
  const frases = desc.match(/[^.?!]+[.?!]+/g) ?? [desc];
  const quedan = frases.filter((f) => !/USD|\$\d|Incluido en los planes|Included in the/i.test(f));
  return (quedan.length ? quedan : frases).join('').trim();
}

const DONDE: Record<Lang, Record<Donde, string>> = {
  es: { 'mx-us': 'México y EE. UU.', us: 'EE. UU.' },
  en: { 'mx-us': 'US and Mexico', us: 'US' },
};
const UNA_VEZ: Record<Lang, string> = { es: 'una vez', en: 'one time' };
const DESDE_PLANES = 250; // INCLUIDO_PLANES dice «desde USD 250 al mes»; se comprueba abajo.

type Fuente = { id: string; paths: { es: string; en: string }; t: Record<Lang, { desc: string; nombre?: string; rotulo?: string }>; precio: number | Record<Lang, string> | 'planes'; donde: Donde };

function pieza(f: Fuente, lang: Lang): Pieza {
  const t = f.t[lang];
  const nombre = (t.nombre ?? t.rotulo ?? '').trim();
  let precio: string;
  let monto: number;
  let mensual = false;
  if (f.precio === 'planes') {
    precio = INCLUIDO_PLANES[lang];
    monto = Number((INCLUIDO_PLANES.es.match(/USD ([\d,]+)/)?.[1] ?? String(DESDE_PLANES)).replace(/,/g, ''));
    mensual = true;
  } else if (typeof f.precio === 'number') {
    precio = `USD ${f.precio} ${UNA_VEZ[lang]}`;
    monto = f.precio;
  } else {
    precio = f.precio[lang];
    monto = Number(f.precio[lang].match(/USD ([\d,]+)/)?.[1].replace(/,/g, '') ?? 0);
  }
  return { id: f.id, href: f.paths[lang], nombre, promesa: sinPrecio(t.desc), precio, monto, mensual, donde: DONDE[lang][f.donde] };
}

const P = (m: { ES_PATH: string; EN_PATH: string }) => ({ es: m.ES_PATH, en: m.EN_PATH });

/** Los grupos del catálogo, en el orden del método: que la IA lea tu sitio → tus fichas → si ya pagas anuncios. */
const GRUPOS: { id: string; titulo: Record<Lang, string>; nota?: Record<Lang, string>; fuentes: Fuente[] }[] = [
  {
    id: 'sitio',
    titulo: { es: 'Que Google y la IA lean bien tu sitio', en: 'Make your website readable for Google and AI' },
    fuentes: [
      { id: 'p-001', paths: P(Kit), t: Kit.T, precio: Kit.PRECIO, donde: 'us' },
      { id: 'p-010', paths: P(Seo), t: Seo.T, precio: Seo.PRECIO, donde: 'us' },
    ],
  },
  {
    id: 'fichas',
    titulo: { es: 'Tus fichas: Google, Bing, Apple Maps y Yelp', en: 'Your listings: Google, Bing, Apple Maps and Yelp' },
    nota: {
      es: 'Si Google te suspendió la ficha, el expediente de apelación es la carta y los papeles para pedirle a Google que te la regrese.',
      en: 'If Google suspended your listing, the appeal kit is the letter and the papers to ask Google to bring it back.',
    },
    fuentes: [
      { id: 'p-006', paths: P(Ficha), t: Ficha.T, precio: 'planes', donde: 'mx-us' },
      { id: 'p-005', paths: P(Fichas), t: Fichas.T, precio: Fichas.PRECIO, donde: 'us' },
      { id: 'p-008', paths: P(Verificacion), t: Verificacion.T, precio: Verificacion.PRECIO, donde: 'us' },
      { id: 'p-003', paths: P(Suspendido), t: Suspendido.T, precio: Suspendido.PRECIO, donde: 'us' },
      { id: 'p-012', paths: P(Direccion), t: Direccion.T, precio: Direccion.PRECIO, donde: 'us' },
      { id: 'p-014', paths: P(Yelp), t: Yelp.T, precio: Yelp.PRECIO, donde: 'us' },
    ],
  },
  {
    id: 'anuncios',
    titulo: { es: 'Si ya pagas anuncios en Google', en: 'If you already pay for Google ads' },
    fuentes: [
      { id: 'p-021', paths: P(Informe), t: Informe.T, precio: Informe.PRECIO, donde: 'mx-us' },
      { id: 'p-022', paths: P(Anuncios), t: Anuncios.T, precio: 'planes', donde: 'mx-us' },
    ],
  },
];

export function catalogo(lang: Lang) {
  return GRUPOS.map((g) => ({ id: g.id, titulo: g.titulo[lang], nota: g.nota?.[lang], piezas: g.fuentes.map((f) => pieza(f, lang)) }));
}
const todas = (lang: Lang) => catalogo(lang).flatMap((g) => g.piezas);
const unaVez = todas('es').filter((p) => !p.mensual).map((p) => p.monto);
export const KIT_MIN = Math.min(...unaVez);
export const KIT_MAX = Math.max(...unaVez);
const kitDe = (id: string, lang: Lang) => todas(lang).find((p) => p.id === id)!;

const VIS = BASE_VISIBILIDAD!;
const DESC_PCT = VIS.pasa.description;

export const T = {
  es: {
    path: ES_PATH,
    // 54 caracteres: servicio + lugar, sin « | Omona» para no pasar de 58.
    title: 'Posicionamiento en IA y Google para negocios en México',
    desc: `Que ChatGPT, Gemini y Google lean bien tu negocio: revisión gratis de tu sitio, kits desde USD ${KIT_MIN} y un agente que cuida tu ficha de Google.`,
    eyebrow: 'Posicionamiento en Google e IA · México y negocios latinos en EE. UU.',
    h1: 'Posicionamiento en IA: ¿por qué ChatGPT no recomienda tu negocio?',
    tension: 'Tu cliente ya no solo busca en Google. Le pregunta a ChatGPT a quién llamar, y ChatGPT le contesta con el nombre de otro.',
    dato: `Le preguntamos a ChatGPT qué agencia recomienda en México para salir en ChatGPT y en Google. Hizo ${CITADOS.mx.consultas} búsquedas en la web antes de contestar. ${CITADOS.mx.chicos} de cada ${CITADOS.mx.fuentes} páginas que citó eran sitios chicos de marketing en México, que juntos reciben unas ${CITADOS.mx.visitas} visitas al mes desde Google.`,
    datoFuente: `Medición propia: una pregunta a ChatGPT con búsqueda web, ${CITADOS.fecha.es}. Visitas de Google estimadas con datos de DataForSEO.`,
    zoom: `No hace falta ser grande en Google. ChatGPT busca en el momento y recomienda lo que puede leer claro: qué haces, para quién y dónde. Y Google ya contesta con IA: en México, «modo ia google» se busca ${MODO_IA_MX.toLocaleString('en-US')} veces al mes.`,
    verIntro: 'Empieza por ver lo que ellos ven: revisa tu sitio gratis con los mismos 10 puntos que leen Google y los asistentes de IA.',
    boton: 'Revisa tu sitio gratis',
    porqueH: '¿Por qué ChatGPT no recomienda tu negocio?',
    porque:
      'Casi siempre, porque no encuentra una página que diga claro qué haces, para quién y dónde. Antes de recomendar, ChatGPT busca en la web y se apoya en fichas como las de Bing y Yelp. Si tu sitio no se deja leer o tus fichas no existen, recomienda a quien sí lo dice.',
    porqueEscala: `Pasa mucho: de ${VIS.n} sitios de negocios hispanos en EE. UU., solo el ${DESC_PCT} % tiene bien la descripción corta que Google y la IA leen de cada página.`,
    porqueEscalaFuente: { href: '/verificador-visibilidad-ia', label: `Medición propia de ${VIS.n} sitios, ${VIS.fecha.split('-').reverse().join('-')}` },
    queEsH: '¿Qué es el posicionamiento en IA y en qué se parece al SEO?',
    queEs:
      'SEO es aparecer en Google cuando te buscan. El posicionamiento en IA, que también llaman GEO, es que ChatGPT, Gemini y los otros asistentes de IA te puedan leer y te recomienden cuando alguien pregunta. Se trabajan juntos, porque los dos leen lo mismo: tu sitio y tus fichas.',
    comoH: '¿Cómo se hace el posicionamiento en IA, paso a paso?',
    como:
      'Primero revisas tu sitio gratis y ves qué falla. Luego te preparamos lo que falta, en español e inglés, para que tú lo subas o lo pegues. Puede ser lo de tu sitio, tus fichas fuera de Google o tus páginas por servicio y ciudad. Tu ficha de Google la puede cuidar un agente, un programa que trabaja solo, cada semana.',
    pasos: [
      'Revisas tu sitio gratis: 10 puntos que leen Google y los asistentes de IA, sin registrarte.',
      'El resultado te dice qué falla y qué pieza lo arregla.',
      'Pides la pieza y te escribimos con la forma de pago.',
      'Te llega por correo, casi siempre en 2 días hábiles, en español e inglés, lista para subir o pegar.',
      'Si eliges el agente de tu ficha de Google, publica cada semana y contesta cada reseña. Lo delicado pasa primero por ti en WhatsApp.',
      `Con el ${kitDe('p-001', 'es').nombre.charAt(0).toLowerCase()}${kitDe('p-001', 'es').nombre.slice(1)}, a los 30 días volvemos a revisar tu sitio y te mandamos el resultado.`,
    ],
    muestra: 'Lo hicimos primero en este sitio: tiene su archivo para la IA, sus preguntas frecuentes marcadas para Google y cada página en español e inglés.',
    muestraLiga: { href: '/llms.txt', label: 'Ver el archivo que lee la IA' },
    precioH: '¿Cuánto cuesta el posicionamiento en IA?',
    precio: `Pagas por pieza, con el precio a la vista. Los kits cuestan de USD ${KIT_MIN} a USD ${KIT_MAX}, una sola vez. El agente de tu ficha de Google y el de anuncios van incluidos en los planes de empleados digitales, desde USD ${DESDE_PLANES} al mes. La revisión de tu sitio es gratis.`,
    colDonde: 'Dónde',
    paraH: '¿Para qué negocios es?',
    para:
      'Para negocios en México y negocios latinos en EE. UU. que quieren salir en Google y en los asistentes de IA. En México sirven la revisión gratis, el agente de tu ficha de Google y los dos de anuncios. Los demás kits están hechos para negocios en EE. UU.: cada uno dice dónde aplica.',
    noH: '¿Qué no prometemos?',
    no: 'No prometemos que ChatGPT, Gemini o Google te recomienden: nadie puede garantizarlo, porque cada uno decide qué muestra. Lo que sí hacemos es que tu sitio y tus fichas digan claro quién eres, qué haces y dónde, y revisarlo con la misma prueba.',
    noLista: [
      'Ni primer lugar, ni plazos, ni ventas aseguradas.',
      'Tus fichas quedan a tu nombre: tú las das de alta con nuestra guía.',
      'Lo delicado pasa primero por ti en WhatsApp.',
      'La revisión gratis no mide si ChatGPT te nombra: revisa si te puede leer.',
    ],
    quienH: '¿Quién hace el trabajo?',
    quien: `Victor Gallo y su equipo de empleados digitales: programas que trabajan solos, cada uno con una sola meta. Lo que te decimos sale de mediciones propias, como la revisión de ${VIS.n} sitios de negocios hispanos que usa la prueba gratis.`,
    quienLigas: [
      { href: '/about', label: 'Quién es Victor Gallo' },
      { href: '/blog/como-aparecer-en-chatgpt-negocio', label: 'Cómo aparecer en ChatGPT: la guía' },
      { href: '/kit-visibilidad-ia', label: 'Aparecer en ChatGPT: el kit' },
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      [
        '¿Pueden garantizar que ChatGPT recomiende mi negocio?',
        'No. Nadie puede garantizarlo: ChatGPT, Gemini y Google deciden qué muestran. Lo que sí se puede es que tu sitio y tus fichas digan claro quién eres, qué haces y dónde, que es lo que leen antes de recomendar.',
      ],
      [
        '¿Cuánto tarda?',
        'Casi todos los kits te llegan por correo en 2 días hábiles. Cuándo te empiezan a mostrar Google o ChatGPT no lo decide nadie de fuera, por eso no damos plazos.',
      ],
      [
        '¿Tengo que pagar cada mes?',
        `No por los kits: se pagan una vez. El agente de tu ficha de Google y el de anuncios van incluidos en los planes de empleados digitales, desde USD ${DESDE_PLANES} al mes.`,
      ],
      [
        '¿Sirve para negocios en México?',
        'Sí, en parte. La revisión gratis sirve para cualquier sitio. El agente de tu ficha de Google y los dos de anuncios atienden negocios en México. Los demás kits están hechos para negocios en EE. UU.',
      ],
      [
        '¿Tengo que cambiar mi página web?',
        `No. Los kits te dan textos y archivos para pegar o subir en tu sitio de hoy. El ${kitDe('p-001', 'es').nombre.charAt(0).toLowerCase()}${kitDe('p-001', 'es').nombre.slice(1)} trae instrucciones para WordPress, Wix y Squarespace.`,
      ],
      [
        '¿En qué se diferencia de una agencia?',
        'Cada pieza tiene precio público y se paga una vez, salvo los agentes, que van en los planes. Empiezas con una revisión gratis que puedes ver tú mismo, no con una llamada de ventas.',
      ],
    ] as [string, string][],
    cierre: '¿Por dónde empezar? Por ver lo que Google y ChatGPT leen hoy de tu sitio.',
    inicio: 'Inicio',
    otro: { href: EN_PATH, label: 'In English: AI SEO agency for Hispanic-owned businesses' },
  },
  en: {
    path: EN_PATH,
    // 54 characters.
    title: 'AI SEO and GEO Agency for Hispanic-Owned US Businesses',
    desc: `AI SEO for Hispanic-owned businesses in the US: a free site check, kits from USD ${KIT_MIN} with public prices, and an agent that runs your Google listing.`,
    eyebrow: 'AI SEO and GEO · Hispanic-owned businesses in the US · English and Spanish',
    h1: 'Need an AI SEO agency because ChatGPT and Google don’t recommend your business?',
    tension: 'Your customers don’t only search Google anymore. They ask ChatGPT who to call, and it answers with someone else’s name.',
    dato: `We asked ChatGPT, in Spanish, who can get a Hispanic-owned business in the US found on Google and ChatGPT. It ran ${CITADOS.us.consultas} web searches before answering. ${CITADOS.us.chicos} out of ${CITADOS.us.fuentes} pages it cited were small agency sites that get about ${CITADOS.us.visitas} visits a month from Google, combined.`,
    datoFuente: `Our own test: one ChatGPT question with web search, ${CITADOS.fecha.en}. Google visits estimated with DataForSEO data.`,
    zoom: 'You don’t need to be big on Google. ChatGPT searches the web on the spot and recommends what it can read clearly: what you do, for whom and where. If your site and listings don’t say it, there is nothing to cite.',
    verIntro: 'Start by seeing what they see: check your site free with the same 10 points Google and AI assistants read.',
    boton: 'Check your site free',
    porqueH: 'Why doesn’t ChatGPT recommend your business?',
    porque:
      'Usually because it can’t find a page that says clearly what you do, for whom and where. Before it recommends anyone, ChatGPT searches the web and leans on listings like Bing and Yelp. If your site is hard to read or your listings don’t exist, it recommends whoever does say it.',
    porqueEscala: `It’s common: of ${VIS.n} Hispanic-owned business websites in the US, only ${DESC_PCT}% have the short page description Google and AI read set up right.`,
    porqueEscalaFuente: { href: '/en/ai-visibility-checker', label: `Our own count of ${VIS.n} websites, Nov 27, 2026` },
    queEsH: 'What does an AI SEO agency do, and how is GEO different from SEO?',
    queEs:
      'An AI SEO agency works so your business shows up on Google and AI assistants can read it. SEO is showing up on Google when people search. GEO is making sure ChatGPT, Gemini and other AI assistants can read you and recommend you when someone asks. Both read the same things: your site and your listings.',
    comoH: 'How does AI SEO work, step by step?',
    como:
      'First you check your site free and see what fails. Then we prepare what’s missing, in English and Spanish, for you to upload or paste. It can be your site files, your listings outside Google or your service and city pages. An agent, a program that works on its own, can run your Google listing every week.',
    pasos: [
      'You check your site free: 10 points Google and AI assistants read, no sign-up.',
      'The result tells you what fails and which piece fixes it.',
      'You order the piece and we write to you with the payment details.',
      'It arrives by email, usually in 2 business days, in English and Spanish, ready to upload or paste.',
      'If you choose the Google listing agent, it posts every week and replies to every review. Anything sensitive goes to you first on WhatsApp.',
      `With the ${kitDe('p-001', 'en').nombre}, we check your site again after 30 days and send you the result.`,
    ],
    muestra: 'We did it on this site first: it has its file for AI, its frequently asked questions marked up for Google and every page in English and Spanish.',
    muestraLiga: { href: '/llms.txt', label: 'See the file AI reads' },
    precioH: 'How much does AI SEO cost?',
    precio: `You pay per piece, with prices in plain sight. Kits cost USD ${KIT_MIN} to USD ${KIT_MAX}, one time. The Google listing agent and the ads agent are included in the digital employee plans, from USD ${DESDE_PLANES} a month. The site check is free.`,
    colDonde: 'Where',
    paraH: 'Who is it for?',
    para:
      'For Hispanic-owned businesses in the US that want to show up on Google and in AI assistants, in English and Spanish. Businesses in Mexico can use the free check, the Google listing agent and the two ads pieces. Each kit says where it applies.',
    noH: 'What don’t we promise?',
    no: 'We don’t promise that ChatGPT, Gemini or Google will recommend you: nobody can guarantee it, because each one decides what to show. What we do is make your site and listings say clearly who you are, what you do and where, and check it with the same test.',
    noLista: [
      'No first place, no deadlines, no guaranteed sales.',
      'Your listings stay in your name: you create them with our guide.',
      'Anything sensitive goes to you first on WhatsApp.',
      'The free check does not measure whether ChatGPT mentions you: it checks whether it can read you.',
    ],
    quienH: 'Who does the work?',
    quien: `Victor Gallo and his team of digital employees: programs that work on their own, each with one goal. What we tell you comes from our own counts, like the check of ${VIS.n} Hispanic-owned business websites in the US behind the free test.`,
    quienLigas: [
      { href: '/about', label: 'Who Victor Gallo is' },
      { href: '/blog/how-to-get-your-business-on-chatgpt', label: 'How to get your business on ChatGPT' },
      { href: '/en/ai-visibility-fix-kit', label: 'AI search optimization kit' },
    ],
    faqH: 'Frequently asked questions',
    faq: [
      [
        'Can you guarantee ChatGPT will recommend my business?',
        'No. Nobody can guarantee it: ChatGPT, Gemini and Google decide what they show. What we can do is make your site and listings say clearly who you are, what you do and where, which is what they read before recommending anyone.',
      ],
      [
        'How long does it take?',
        'Most kits arrive by email in 2 business days. When Google or ChatGPT start showing you is not up to anyone outside them, so we don’t give deadlines.',
      ],
      [
        'Do I have to pay every month?',
        `Not for the kits: you pay once. The Google listing agent and the ads agent are included in the digital employee plans, from USD ${DESDE_PLANES} a month.`,
      ],
      [
        'Is this an AI SEO agency with a retainer?',
        'No retainer for the kits. Every piece has a public price and is paid once, except the agents, which come in the plans. You start with a free check you can see yourself, not a sales call.',
      ],
      [
        'Do I need a new website?',
        `No. The kits give you copy and files to paste or upload on your current site. The ${kitDe('p-001', 'en').nombre} includes instructions for WordPress, Wix and Squarespace.`,
      ],
      [
        'Does it work in English and Spanish?',
        'Yes. The website and listing kits come in English and Spanish, and the listing agent replies to each review in the language it was written in.',
      ],
    ] as [string, string][],
    cierre: 'Where to start? By seeing what Google and ChatGPT read on your site today.',
    inicio: 'Home',
    otro: { href: ES_PATH, label: 'En español: posicionamiento en IA y Google para tu negocio' },
  },
} satisfies Record<Lang, unknown>;

/** Las dos entradas (una por idioma) de /llms.txt y /llms-full.txt, armadas con el catálogo (mismas constantes). */
export function lineasLlmsPosicionamiento(): string[] {
  const lista = (lang: Lang) =>
    catalogo(lang)
      .flatMap((g) => g.piezas)
      .map((p) => `${p.nombre} (${p.precio}; ${p.donde}): ${BASE}${p.href}`)
      .join('; ');
  return [
    `- [${T.en.title}](${BASE}${EN_PATH}): service page for AI SEO and GEO (getting a business read by Google and AI assistants such as ChatGPT and Gemini) for Hispanic-owned businesses in the US, plus the pieces that also serve businesses in Mexico. Starts with the free AI visibility checker; then fixed-price kits (USD ${KIT_MIN} to ${KIT_MAX}, one time) and agents included in the digital employee plans. It does not promise that any AI assistant will recommend a business. Own data (${CITADOS.fecha.en}): asked in Spanish who can get a Hispanic-owned US business found on Google and ChatGPT, ChatGPT ran ${CITADOS.us.consultas} web searches and cited ${CITADOS.us.fuentes} pages; ${CITADOS.us.chicos} were small agency sites with about ${CITADOS.us.visitas} estimated Google visits a month combined. Catalog: ${lista('en')}. Spanish (es-MX): ${BASE}${ES_PATH}`,
    `- [${T.es.title}](${BASE}${ES_PATH}) (es-MX, es-US): página de servicio del posicionamiento en IA (GEO) y en Google (SEO) para negocios en México y negocios latinos en EE. UU. Empieza con la revisión gratis de visibilidad en IA; luego kits con precio público (de USD ${KIT_MIN} a ${KIT_MAX}, una vez) y agentes incluidos en los planes. No promete que un asistente de IA recomiende a nadie. Dato propio (${CITADOS.fecha.es}): a la pregunta de qué agencia recomienda en México para salir en ChatGPT y Google, ChatGPT hizo ${CITADOS.mx.consultas} búsquedas y citó ${CITADOS.mx.fuentes} páginas; ${CITADOS.mx.chicos} eran sitios chicos de marketing en México con unas ${CITADOS.mx.visitas} visitas estimadas de Google al mes entre todos. Catálogo: ${lista('es')}. English: ${BASE}${EN_PATH}`,
  ];
}

/**
 * Texto del héroe de la portada: UNA sola fuente para la página (`Home.tsx`) y
 * para la imagen que sale al compartir el dominio (`app/opengraph-image.tsx`,
 * `app/twitter-image.tsx`).
 *
 * Victor, 27-nov-2026: «Actualiza la imagen cuando se comparte el dominio y
 * cada que haya cambios que se actualicen». Por eso la imagen no lleva texto
 * propio: se dibuja con estas constantes. Si cambias el título o un producto
 * aquí, cambian la portada y la imagen en el mismo despliegue.
 */
import { whatsappHref } from './whatsapp';
import { agenda, OFERTA } from './oferta';
import { PENTEST } from './pentest';

export const HERO_EYEBROW = 'Negocios latinos en EE. UU. · ES + EN';

/**
 * El h1, por frases (el navegador las acomoda con `text-balance`). Victor, 2-dic-2026 10:50: «saca un nuevo diseño
 * que diga eso: "Implementamos inteligencia artificial en tu negocio, en cualquier proceso"» (su sí para el sitio,
 * 10:56). Es su frase: ni una letra distinta. El título de la portada, el texto alternativo y la imagen al compartir
 * salen de aquí (`HERO_TITULO`).
 * (Antes, 2-dic-2026 09:25: «Implementa inteligencia artificial en tu negocio» + la lista de giros; y el 1-dic-2026,
 * «Te encuentran.», la pieza del faro, que bajó entera a la sección «encuentran».)
 */
export const HERO_FRASES = ['Implementamos inteligencia artificial', 'en tu negocio,', 'en cualquier proceso.'] as const;

/** El h1 en una sola cadena: título de la portada y texto alternativo de la imagen compartida. */
export const HERO_TITULO: string = HERO_FRASES.join(' ');

/**
 * El renglón bajo el h1. Victor, 2-dic-2026 10:34: «lo de las industrias, nada más concentrarlo en cualquier
 * industria, literal». Sustituye a la lista de 14 giros con sus fichas («lo de las cartas no me encantó»).
 */
export const HERO_GIROS_INTRO = 'En cualquier industria.';

/**
 * La oferta en un renglón. La imagen al compartir y su texto alternativo la dibujan tal cual (ahí va en UNA fila:
 * en WhatsApp solo se lee el título).
 */
export const HERO_PLANES = 'Empleados digitales desde USD 250 al mes; te los instalamos.';

/**
 * El renglón de la oferta en el héroe, bajo el campo, con liga a la sección de planes (`#planes`): qué hacen los
 * empleados digitales antes del precio. Ganó el torneo de la pieza `frase` del 2-dic-2026 (gerencia de copy, 7.17
 * contra 5.67 del texto anterior, 3 lectores por versión: «¿qué procesos?» y «¿qué me dan por 250?» eran las dudas).
 * 3-dic-2026: ganó otro torneo (8.17 contra 7.0): dice las tareas con verbos de todos los días y que para WhatsApp y
 * citas no hace falta página web (7 de 9 lectores solo tenían Facebook o WhatsApp y se sentían fuera).
 * Mismos hechos que `HERO_DESC`, `PLANES_INTRO` y la `linea` de defensa.
 */
export const HERO_OFERTA =
  'Contestan tu WhatsApp, confirman citas y frenan correos falsos que te piden pagar a otra cuenta. Para tu WhatsApp y tus citas no necesitas página web. Desde USD 250 al mes; nosotros los instalamos.';

/**
 * Renglón sobre el campo del héroe y titular del cierre: la frase de Victor (7-dic-2026, 9:20 pm: «Para Omona es
 * coloca tu dominio y te investigo que podría hacer por ti eso es wow»). Es frase suya: NO va a torneo ni se
 * reescribe (mandato del 7-dic en ~/.hermes/omona/copy/CARTA.md). El campo corre el investigador (`/api/investigar`).
 * Comprobar en vivo: curl -s https://omona.tech/ | grep -c "te investigo qué podría hacer por ti"
 */
export const HERO_CAMPO_INTRO = 'Coloca tu dominio y te investigo qué podría hacer por ti.';


/**
 * Los giros, en el orden y con los textos de Victor (encargo del 2-dic-2026). Desde la pasada 2 del mismo día ya no van
 * en el héroe: solo los usa «Para quién» (los que llevan `href`). `href` solo donde hay una
 * página viva del giro en `app/`. Nunca escuelas ni educación (frontera con otro negocio de Victor), ni giros que no
 * estén aquí. Sin frase de venta: solo nombres. El último elemento no es un giro: es la liga al WhatsApp del sitio.
 */
export const GIROS_PORTADA = [
  { label: 'Construcción y contratistas', href: '/comercial-ia/contratistas' },
  { label: 'Plomería, aire acondicionado y limpieza' },
  { label: 'Clínicas y dentistas' },
  { label: 'Salones, barberías y spas' },
  { label: 'Talleres mecánicos' },
  { label: 'Restaurantes y comida' },
  { label: 'Tiendas y comercios' },
  { label: 'Inmobiliarias' },
  { label: 'Contadores e impuestos' },
  { label: 'Abogados y consultoría' },
  { label: 'Seguros y finanzas', href: '/comercial-ia/seguros-e-impuestos' },
  { label: 'Mudanzas y transporte' },
  { label: 'Agencias de marketing' },
  { label: 'Manufactura y mayoreo' },
  { label: '¿No ves el tuyo? Escríbenos', href: whatsappHref('/'), escribenos: true },
] as const;

export type GiroPortada = (typeof GIROS_PORTADA)[number];

/** Solo los giros (sin la liga «¿No ves el tuyo?»). */
export const GIROS: readonly GiroPortada[] = GIROS_PORTADA.filter((g) => !('escribenos' in g));

/**
 * Orden del pitch en la portada (skill pitch-omona, Victor 30-nov-2026: «es el
 * santo grial… así nos debemos de vender»): tensión del cliente → dato propio →
 * h1 (el resultado) → zoom out (HERO_DESC) → verlo (desde el 1-dic-2026, el verificador de visibilidad).
 * El eyebrow ya no se pinta en la página: solo queda en la imagen al compartir.
 */
export const HERO_TENSION = 'Si no sales cuando te buscan, tu cliente le compra a otro.';

/**
 * Cifra propia de visibilidad: `BASE_VISIBILIDAD` de `lib/visibilidad.ts` (595 sitios, 27-nov-2026), control
 * `description` = 44: el % de sitios con meta description de 70 a 160 caracteres, ya publicado en
 * /verificador-visibilidad-ia («44 % tiene una descripción del largo correcto»). El héroe lo dice al revés
 * (Victor, 1-dic-2026: «solo 44 de cada 100 lo tienen bien» se leía como si no hubiera problema): 100 − 44 = 56 de
 * cada 100, misma base de 595. No pasar el control = no tener descripción o tenerla de otro largo; «no tienen bien
 * puesta» cubre las dos, así que es cierto para los 56. Si re-mides, cambia este número junto con `BASE_VISIBILIDAD`.
 */
export const HERO_DATO = {
  texto: '56 de cada 100 negocios hispanos en EE. UU. no tienen bien la frase que sale de ellos en Google.',
  fuente: { href: '/verificador-visibilidad-ia', label: 'De 595 páginas que revisamos, nov. 2026' },
};

/**
 * Zoom out, el h2 sobre las pestañas. Victor, 1-dic-2026: «Y lo de los agentes, o sea que llegan tan profundo como tú
 * quieras, que son empleados digitales». La primera oración va en tinta y el resto en gris (`Pestanas` lo parte); las
 * pestañas de abajo son esos niveles de profundidad, en el mismo orden. Lo demás dice qué es un empleado digital y da tres
 * metas en el orden del mandato del 4-dic-2026 («más de 30 agentes en operación diaria» no se entendía; torneo de Julia
 * del 6-dic, publicado por mandato sin margen). «Te escribe el mensaje»: el de seguimiento arma el texto y el dueño da el toque.
 */
export const HERO_DESC =
  'Empleados digitales que llegan tan profundo como tú quieras. Un chatbot te contesta y ya. Un agente tiene manos. No nada más contesta: él solo puede recordar citas o cuadrar facturas. Tus empleados digitales son agentes.';

/**
 * Victor, 7-dic-2026, 10:36: «Un chatbot te contesta y ya. Un agente literalmente tiene manos… y ciberseguridad».
 * «Un chatbot te contesta y ya.» y «Un agente tiene manos.» son literales suyos (no van a torneo); lo demás de
 * `HERO_DESC` ganó el torneo de Julia del 7-dic (publicado por mandato, sin margen: 9.0 contra 8.67). Los ejemplos son
 * lo que un agente PUEDE hacer, no lo que trae cada plan. Esta es la línea de ciberseguridad que va pegada, con su liga.
 * «Pueden tocar» y no «tocan»: varios agentes de los planes no cobran ni tocan pagos.
 */
export const HERO_SEGURIDAD = {
  texto: 'Pueden tocar tu dinero y tu correo:',
  liga: { href: '/seguridad', label: 'así los cuidamos.' },
} as const;

/** `promesa` es el rótulo corto; `nombre` es el producto; `linea` es el titular de su pestaña. */
export const PRODUCTOS = [
  {
    id: 'posicionamiento',
    promesa: 'Te encuentran',
    nombre: 'Posicionamiento SEO + GEO',
    linea: 'Te posicionamos en Google, ChatGPT, Claude y Gemini para obtener más ventas. Punto.',
  },
  {
    id: 'agentes',
    promesa: 'Les contestas primero',
    nombre: 'Agentes bilingües',
    // Empleado digital (1-dic-2026), solo con hechos que ya están en el sitio: menos de 1 minuto y traspaso con resumen.
    linea: 'Tu empleado digital contesta en menos de un minuto, en español o inglés, y te pasa al cliente listo.',
  },
  {
    id: 'defensa',
    promesa: 'Tus pagos seguros',
    nombre: 'Ciberseguridad defensiva',
    linea: 'Frena el correo falso que se hace pasar por ti o tu proveedor para desviar un pago.',
  },
] as const;

/**
 * Portada v8 = estructura de ClickFunnels (Victor, 1-dic-2026: «básate en ClickFunnels de Russell Brunson… no del
 * diseño, sino de la estructura»). Especificación: ~/.hermes/omona/pitch/estructura-clickfunnels.md (Hito 9 de
 * Darío). Un solo llamado con el mismo texto en toda la página; cada sección, 60 palabras visibles o menos con todo
 * cerrado. Las palabras de estas secciones son de Julia (gerencia de copy): cámbialas aquí, no en Home.tsx.
 */

/**
 * El único llamado de la portada: menú, héroe, pestañas, método, la idea y cierre llevan este mismo texto. Dice lo que
 * pasa al pulsarlo: desde el 7-dic-2026 el campo investiga el sitio (antes «Revisa tu página gratis», que corría el
 * verificador de visibilidad). El menú lo repite en `BOTON_PORTADA` de LandingNav.tsx.
 */
export const BOTON = 'Investiga mi sitio gratis';

/**
 * Barra de aviso: lo último que se lanzó (producto o herramienta gratis). Se pinta solo los 14 días que siguen a
 * `fecha`; el constructor de producto la cambia al lanzar algo nuevo.
 */
export const AVISO = {
  // 12-dic-2026 (giro a ciberseguridad): la barra de la portada liga a algo de seguridad YA publicado (la autorización
  // en línea de la revisión profunda), sin promesa ni cifra nueva. El aviso anterior (1-dic) era el agente de
  // seguimiento: «Nuevo: el agente que le escribe a quien te dejó en visto.» → /agente-seguimiento-whatsapp.
  fecha: '2026-12-12',
  texto: 'Nuevo: la autorización de la revisión profunda ya se firma en línea.',
  liga: { href: '/seguridad/autorizacion', label: 'Léela' },
};

/**
 * Liga chica al pie del héroe, bajo el faro: baja a las pestañas (el h2 `#hero-description` es el ancla de esa
 * sección). Es la única mención de los agentes en el héroe: una pieza, una idea.
 */
export const HERO_LIGA = { href: '#hero-description', label: 'Conoce a tus empleados digitales' };

/**
 * El lema de Omona (Victor, 4-dic-2026, 21:30: «simple y sencillo»). Literal: tres frases, en ese orden, ni una
 * palabra distinta; no va a torneo. Vive en el pie de todo el sitio, en «la idea» de la portada y en /llms*.txt.
 * El inglés es traducción de trabajo, no dictada por Victor.
 */
export const LEMA = {
  es: 'Omona te hace ganar más dinero. Omona te ahorra tiempo. Omona potencia tu conocimiento.',
  en: 'Omona makes you more money. Omona saves you time. Omona boosts your knowledge.',
} as const;

export const SECCIONES = {
  // Es la primera oración de `HERO_DESC`, que ya se pinta como h2 de las pestañas: no se pinta aparte (saldría dos veces).
  pestanas: 'Empleados digitales que llegan tan profundo como tú quieras.',
  prueba: 'Lo que sí puedes comprobar',
  paraQuien: 'Para negocios latinos en Estados Unidos que atienden en español e inglés.',
  metodo: 'Así trabaja tu venta, de principio a fin.',
  idea: {
    h: 'Tu negocio entero es una venta que nunca se detiene.',
    texto:
      `Te encuentran, te escriben, les contestas, les das seguimiento y regresan. ${LEMA.es}`,
  },
  todo: 'Todo lo que ya funciona',
  /** La frase de Victor, igual que `HERO_CAMPO_INTRO` (no va a torneo). Antes: «¿Listo? Escribe tu sitio y velo en 2 segundos.» */
  cierre: 'Coloca tu dominio y te investigo qué podría hacer por ti.',
} as const;

export type ProductoId = (typeof PRODUCTOS)[number]['id'];

export function producto(id: ProductoId) {
  return PRODUCTOS.find((p) => p.id === id)!;
}

/**
 * La `linea` de posicionamiento, la frase de Victor del anuncio (1-dic-2026), tal cual. Sale de `PRODUCTOS` para no
 * escribirla dos veces. Desde el 2-dic-2026 ya no va en el héroe: va bajo «Te encuentran.» en la sección del faro.
 */
export const HERO_SUB: string = producto('posicionamiento').linea;

/** El h2 de la sección del faro (hasta el 1-dic-2026 era el h1): la `promesa` de posicionamiento con punto. */
export const ENCUENTRAN_TITULAR = `${producto('posicionamiento').promesa}.`;

/** Rótulo de la franja: «Te encuentran · Posicionamiento SEO + GEO». */
export function rotuloProducto(id: ProductoId) {
  const p = producto(id);
  return `${p.promesa} · ${p.nombre}`;
}

/**
 * Tramos del proceso comercial con página o herramienta viva (eje, 30-nov-2026). Desde el Hito 9 (1-dic-2026,
 * estructura de ClickFunnels) cada tramo es una pestaña «Tu …» de la portada: tramo nuevo = una línea aquí y su
 * muestra en `MuestraTramo` (Home.tsx). `id` es el ancla (#posicionamiento, #agentes y #defensa siguen vivas). El orden
 * es el de la profundidad y cada título lleva su nivel («01» … «07»): te encuentran → contestan → la llamada perdida →
 * seguimiento → citas → ficha → pagos. Cada tramo es un empleado digital: el plan «Completo» los trae todos
 * (`TRAMOS.length`). Vive aquí desde el 2-dic-2026 (antes en Home.tsx) para que los planes y /llms*.txt cuenten los mismos.
 */
export const TRAMOS: { id: string; tu: string; linea: string; href: string; pagina: string }[] = [
  { id: 'posicionamiento', tu: 'Tu posicionamiento', linea: 'Primero, que te encuentren: en Google y en los asistentes de IA.', href: '/verificador-visibilidad-ia', pagina: 'Revisa gratis si te encuentran' },
  { id: 'agentes', tu: 'Tu primera respuesta', linea: producto('agentes').linea, href: '/comercial-ia', pagina: 'Ver cómo funciona' },
  { id: 'buzon', tu: 'Tu llamada perdida', linea: 'Tu buzón saluda en los dos idiomas y le manda un texto a quien no alcanzaste a contestar.', href: '/generador-saludo-buzon-de-voz', pagina: 'Haz tu saludo gratis' },
  { id: 'seguimiento', tu: 'Tu seguimiento', linea: 'Cada mañana te dice a quién le toca escribir y te deja el mensaje listo, para que no te dejen en visto.', href: '/agente-seguimiento-whatsapp', pagina: 'Ver el agente de seguimiento' },
  { id: 'citas', tu: 'Tus citas', linea: 'La confirmación y el recordatorio quedan listos para mandar, para que tus clientes sí lleguen.', href: '/mensaje-confirmacion-cita', pagina: 'Haz tu recordatorio gratis' },
  { id: 'ficha', tu: 'Tu ficha de Google', linea: 'Un agente publica cada semana en tu ficha de Google y contesta cada reseña en el idioma del cliente.', href: '/agente-ficha-google', pagina: 'Ver el agente de tu ficha' },
  { id: 'defensa', tu: 'Tus pagos seguros', linea: producto('defensa').linea, href: '/seguridad', pagina: 'Ver qué cubrimos' },
];

/**
 * Sección «Planes» (Victor, 2-dic-2026 10:34: «el producto hay que productizar: agentes o empleados digitales desde
 * doscientos cincuenta dólares al mes, quinientos, mil… ya incluye la implementación y el uso mensual de tantos tokens
 * utilizando la inteligencia de Groq Cloud y que es proyecto plug and play, llave en mano»). Un producto, tres planes.
 * Tokens: precio de lista de GroqCloud leído el 2-dic-2026 (`openai/gpt-oss-120b`, USD 0.33 / 0.71 por millón; con 80 %
 * de entrada ≈ USD 0.41 por millón). Conversaciones: 25,000 tokens cada una, estimado (por eso «unas»). Empleados (1, 3
 * y todos los `TRAMOS`): decisión de la sesión principal. «tokens» y «GroqCloud» son palabras de Victor; el número de
 * tokens va entre paréntesis, después de las conversaciones. Sin plazo forzoso, sin costo de instalación, sin «garantizado».
 */
export const PLANES_TITULAR = 'Empleados digitales, llave en mano.';
export const PLANES_INTRO =
  'Nosotros los instalamos y conectamos. Tú no configuras nada. Después los vigilamos todos los días y cuidamos que den resultado.';
export const PLANES = [
  { nombre: 'Uno', precio: 'USD 250 al mes', empleados: '1 empleado digital',
    uso: 'Unas 1,000 conversaciones al mes (25 millones de tokens)' },
  { nombre: 'Equipo', precio: 'USD 500 al mes', empleados: '3 empleados digitales',
    uso: 'Unas 2,500 conversaciones al mes (60 millones de tokens)' },
  { nombre: 'Completo', precio: 'USD 1,000 al mes', empleados: `${TRAMOS.length} empleados digitales: tu venta de principio a fin`,
    uso: 'Unas 6,000 conversaciones al mes (150 millones de tokens)' },
] as const;
/**
 * Los tres productos del héroe (Victor, 12-dic-2026, 12:00: «Coloca los 3 mejores productos en el header de Omona muy
 * profesional»). Sin datos de visitantes que alcancen para elegir (fuente_interesados.py: 1 uso, 0 contactos, 0 pagos),
 * van los tres de siempre, en el orden de la historia de Laura: la encuentran, le contestan, el pago llega a la cuenta
 * correcta. NINGÚN texto es nuevo: cada campo se arma con constantes ya publicadas (las frases de Victor no se copian,
 * se referencian). `precio` solo donde el sitio ya lo dice (planes y los dos kits de pago único).
 * La pinta `HeroProductos` (components/site/); Home.tsx le suma la muestra de cada uno.
 */
export const HERO_PRODUCTOS = [
  {
    id: 'posicionamiento',
    nombre: producto('posicionamiento').promesa,
    // Su frase es el dato propio (`HERO_DATO`, con su fuente): el cartel dice el problema y el titular la promesa. La
    // frase de Victor (`producto('posicionamiento').linea`) va justo abajo, en la banda «Te encuentran.»: aquí no se repite.
    linea: HERO_DATO.texto,
    // El kit de visibilidad en IA (p-001): su precio publicado en /kit-visibilidad-ia y en «Todo lo que ya funciona».
    precio: 'USD 149 una vez',
    precioCorto: 'USD 149 una vez',
    liga: { href: '/kit-visibilidad-ia', label: 'Kit de visibilidad en IA bilingüe' },
  },
  {
    id: 'agentes',
    // «Empleados digitales», el nombre con que se presentan (`SECCIONES.pestanas`).
    nombre: SECCIONES.pestanas.split(' que ')[0],
    // «Un chatbot te contesta y ya. Un agente tiene manos.»: las dos frases literales de Victor dentro de `HERO_DESC`.
    linea: HERO_DESC.split(/(?<=\.)\s+/).slice(1, 3).join(' '),
    // «USD 250 · 500 · 1,000 al mes»: los tres precios de `PLANES`, la moneda una sola vez.
    precio: `${PLANES.map((p, i) => p.precio.replace(' al mes', '').replace(i ? 'USD ' : '', '')).join(' · ')} al mes`,
    // En el renglón, «Desde USD 250 al mes» (como en `HERO_OFERTA`).
    precioCorto: `Desde ${PLANES[0].precio}`,
    liga: { href: '#planes', label: 'Ver planes' },
  },
  {
    id: 'defensa',
    nombre: producto('defensa').promesa,
    linea: producto('defensa').linea,
    // El kit anti-desvío (p-002): su precio publicado en /kit-anti-desvio-pagos y en «Todo lo que ya funciona».
    precio: 'USD 199 una vez',
    precioCorto: 'USD 199 una vez',
    liga: { href: '/kit-anti-desvio-pagos', label: 'Kit anti-desvío de pagos' },
  },
] as const;
/**
 * `PLANES_INTRO` y `PLANES_INCLUYE`: mandato de Victor del 4-dic-2026, 16:10 («llave en mano… nosotros nos encargamos
 * de todo. Monitoreo y resultados»). Ganó el torneo `planes` de la gerencia de copy (8.67 contra 7.33, 3 lectores por
 * versión): con el texto anterior 0 de 3 sabían que después de instalar los seguimos cuidando; con este, 3 de 3.
 * «Resultado» va como compromiso de trabajo, nunca como cifra ni garantía.
 */
export const PLANES_INCLUYE =
  'Todos incluyen la instalación y la inteligencia artificial que usan cada mes (la de GroqCloud). Sabemos de ventas: los armamos según cómo vende tu negocio.';
/** La única excepción al llamado único (`BOTON`): un plan necesita por dónde pedirse y no hay cobro en línea. Va como liga. */
export const PLANES_LLAMADO = { label: 'Pide el tuyo por WhatsApp', href: whatsappHref('/#planes') };

/**
 * Lo que va donde antes iba el precio propio de los dos agentes de mensualidad (seguimiento, USD 49 al mes; ficha,
 * USD 99 al mes). Victor, 2-dic-2026 ~10:45, a si se quedan sueltos: «Los absorben». Liga a `/#planes`. Los de pago
 * único (USD 149, 49, 49, 199) no cambian.
 */
export const INCLUIDO_PLANES = {
  es: 'Incluido en los planes de empleados digitales, desde USD 250 al mes',
  en: 'Included in the digital employee plans, from USD 250 a month',
  href: '/#planes',
} as const;

/**
 * La página de servicio que posiciona el h1 de la portada (encargo del 2-dic-2026: «posicionarme profundamente en
 * este header»). Pareja ES/EN con hreflang recíproco. El texto de la liga lleva la búsqueda: se usa igual desde la
 * portada (`Planes`), el pie, /comercial-ia, las páginas de giro y las de los dos agentes.
 */
export const IMPLEMENTAR = {
  es: { href: '/implementar-inteligencia-artificial-en-tu-negocio', label: 'Cómo implementamos inteligencia artificial en tu negocio' },
  en: { href: '/en/ai-implementation-services', label: 'AI implementation services for small business' },
} as const;

/**
 * Franja del caso SuperLeads, justo debajo del héroe y antes de «Te encuentran.» (encargo del 3-dic-2026). Texto
 * FINAL de `.encargo/caso.es.md`, versión 2 («Franja para la portada»): no se reescribe. Solo el nombre de SuperLeads, sin logo.
 */
export const CASO_FRANJA = {
  ceja: 'Caso real',
  texto: '45 agentes de inteligencia artificial trabajan en ventas en SuperLeads. Los dirige una persona.',
  liga: { label: 'Ver el caso en video (1 min)', href: '/casos/superleads' },
} as const;

/**
 * ══ Portada de ciberseguridad (12-dic-2026, sistema «Trama») ══════════════════════════════════════════════════════
 * Victor: «Necesito el giro a ciberseguridad Pepe y yo de protagonistas junto con las credenciales». Textos LITERALES
 * de `.encargo/textos.md` (no se reescriben aquí: si cambian, cambian allá primero). Candados: «revisión defensiva»,
 * «lo que cualquiera ve desde fuera»; nada de promesas absolutas ni de trabajo ofensivo; sin precios ni plazos nuevos
 * (el único precio, «USD 199 una vez», es el publicado del kit anti-desvío).
 * Las constantes viejas de arriba se quedan: otras páginas y `redes/portadas/generar.py` las leen.
 */

/** Solo la portada: distinguir la primera llamada de la revisión interna sin cambiar las páginas de seguridad. */
export const LLAMADA_PORTADA = {
  inicio: 'En la primera videollamada gratis te mostramos qué riesgos se ven desde fuera.',
  cotizacion: 'Después cotizamos la revisión interna según el alcance. Si no hay nada que corregir, te lo decimos y no cotizamos.',
  alcance: 'Solo con tu autorización firmada revisamos 4 frentes: código, nube, correo y agentes de IA. Un agente es un programa que hace tareas por ti. No frenamos a tu equipo ni tocamos producción.',
  alternativa: 'Sin videollamada:',
} as const;

/** a) Héroe: rótulo, h1, frase sobre el campo, botón y pie chico bajo el campo. */
export const HERO_SEG = {
  rotulo: 'Seguridad',
  titular: 'Ciberseguridad para tu negocio.',
  frase:
    'Escribe la dirección de tu página web (por ejemplo, tunegocio.com) y revisamos gratis 9 candados que cualquiera ve desde fuera.',
  boton: 'Revisa mi negocio gratis',
  pie: 'Revisión defensiva: solo leemos lo público, no tocamos tus sistemas.',
} as const;

/** El mismo héroe en inglés (/en/security; `.encargo/seguridad-textos.md`). */
export const HERO_SEG_EN = {
  frase:
    'Enter your website address (for example, yourbusiness.com) and we check, free, 9 locks anyone can see from the outside.',
  boton: 'Check my business free',
} as const;

/**
 * ══ Oferta para startups (Victor, 12-dic-2026 20:33–20:42) ══════════════════════════════════════════════════════
 * «Construye nuestra oferta en base a este video ejemplo» → «Nop ármalo para startups. Y precios No, será por
 * cotización el cta es agendar videollamada» → «No digas días». Versión 3 aprobada, de dónde sale cada pieza:
 * `~/.hermes/omona/copy/oferta-escalera-1212.md`. Reglas: para quien funda o dirige la tecnología de una startup; sin
 * precios (se cotiza después de la videollamada); sin días ni plazos; el número es «4 frentes»; UN llamado, agendar
 * la videollamada (encabezado, menú y cierre de la portada y de /seguridad). El verificador gratis se queda como opción
 * secundaria, bajo los pasos (`#verificador` en la portada, `#diagnostico` en /seguridad).
 * Titular: tanda de 5 con mecanismos distintos y 3 lectores a ciegas (repo de diseño, `pruebas/lectores-titular-12*.json`):
 * «Ciberseguridad para startups.» ganó leído con su bajada (13 contra 12 y 11): se entiende en 5 s qué es y para quién
 * y no repite nada; «…, sin frenar a tu equipo.» repetía la bajada y «¿Por dónde pueden entrar a tu startup?» tarda en
 * decir qué se vende.
 */
export { CALENDLY, agenda, OFERTA } from './oferta';

/** La prueba al lado de los pasos (una, con fuente y liga) y la credencial. Cita en el informe del 10-dic, §1 punto 8. */
export const PRUEBA_OFERTA = {
  es: {
    rotulo: 'El riesgo',
    frase: 'Una llave de IA robada dejó más de 100,000 dólares en cargos fraudulentos en un solo día.',
    fuente: 'Mandiant y Google Threat Intelligence · 2\u2011nov\u20112026',
    credencial: 'Omona cuenta con el apoyo de AWS for Startups y de NVIDIA Inception.',
  },
  en: {
    rotulo: 'The risk',
    frase: 'One stolen AI key ran up over $100,000 in fraudulent charges in a single day.',
    fuente: 'Mandiant and Google Threat Intelligence · Nov 2, 2026',
    credencial: 'Omona is supported by AWS for Startups and NVIDIA Inception.',
  },
  href: 'https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models',
} as const;

/**
 * d) Los pasos de la oferta para startups (portada con rótulo y h2; /seguridad · /en/security sin encabezado). Sin
 * precios ni plazos: la cotización llega después del #1. El #2 es la autorización en línea que ya existe (su texto no
 * cambia aquí). `liga`, una liga de texto. En la portada el llamado va bajo los cuatro (`Pasos`), no dentro del #1:
 * a 1440 el botón no cabía en un renglón en el cartel; en /seguridad no se repite (el del héroe está justo arriba).
 */
export type Paso = { rotulo: string; titular: string; frase: string; boton?: { label: string; href: string }; liga?: { label: string; href: string } };
export const PASOS: { es: { rotulo: string; titular: string; nota: string; pasos: Paso[] }; en: { nota: string; pasos: Paso[] } } = {
  es: {
    rotulo: 'Cómo empezamos',
    titular: 'Qué hacemos, en cuatro pasos.',
    nota: 'La cotización llega después de la videollamada, con lo que quieras revisar.',
    pasos: [
      {
        rotulo: '#1 · Gratis',
        titular: 'Videollamada gratis',
        frase: 'Te enseñamos lo que cualquiera ve de tu startup desde fuera.',
      },
      {
        rotulo: '#2 · Tu firma',
        titular: 'Firmas la autorización',
        frase: 'Firmas en línea qué sistemas revisamos. Sin tu firma no empieza.',
        liga: { label: 'Ver cómo se firma', href: '/seguridad/autorizacion' },
      },
      {
        rotulo: '#3 · A fondo',
        titular: 'Revisamos los 4 frentes',
        frase: 'Tu código, tu nube, tu correo y tus agentes de IA, sin tocar producción.',
      },
      {
        rotulo: '#4 · Reporte',
        titular: 'Recibes el reporte',
        frase: 'Cada hallazgo, qué tan grave es y cómo arreglarlo.',
      },
    ],
  },
  en: {
    nota: 'The quote comes after the video call, based on what you want reviewed.',
    pasos: [
      {
        rotulo: '#1 · Free',
        titular: 'Free video call',
        frase: 'We show you what anyone can see of your startup from the outside.',
      },
      {
        rotulo: '#2 · You sign',
        titular: 'You sign the authorization',
        frase: 'You sign online which systems we review. Without your signature, nothing starts.',
        liga: { label: 'See how to sign', href: '/en/security/authorization' },
      },
      {
        rotulo: '#3 · In depth',
        titular: 'We review the 4 fronts',
        frase: 'Your code, your cloud, your email and your AI agents, without touching production.',
      },
      {
        rotulo: '#4 · Report',
        titular: 'You get the report',
        frase: 'Each finding, how serious it is and how to fix it.',
      },
    ],
  },
};

/** e) Por qué ciberseguridad: cuatro cifras con su fuente y la nota de «ransomware». */
const SOPHOS_2026 =
  'https://www.sophos.com/en-us/press/press-releases/2026/07/79-percent-ransomware-attacks-originate-from-compromised-identities';
const VERIZON_DBIR_2026 = 'https://www.verizon.com/business/resources/T5c4/reports/2026-dbir-data-breach-investigations-report.pdf';
export const CIFRAS = {
  rotulo: 'Por qué',
  titular: 'Por qué ciberseguridad, y por qué ahora.',
  cifras: [
    { cifra: '79%', frase: 'El 79% del ransomware empieza con una cuenta robada o engañada.', fuente: { label: 'Sophos · 2026', href: SOPHOS_2026 } },
    { cifra: 'Cerca del 96%', frase: 'Cerca del 96% de las víctimas de ransomware tienen menos de 1,000 empleados.', fuente: { label: 'Verizon · DBIR 2026', href: VERIZON_DBIR_2026 } },
    { cifra: '45%', frase: 'El 45% de los empleados usa IA con frecuencia en dispositivos de la empresa.', fuente: { label: 'Verizon · DBIR 2026', href: VERIZON_DBIR_2026 } },
    { cifra: '23%', frase: 'Solo el 23% de los proveedores corrigió todas las fallas de verificación en varios pasos en sus cuentas en la nube.', fuente: { label: 'Verizon · DBIR 2026', href: VERIZON_DBIR_2026 } },
  ],
  nota: 'Ransomware: el programa que secuestra tus archivos y pide dinero por regresarlos.',
} as const;

/**
 * Corrida 6 (Victor, 12-dic-2026 16:50: «lo de los empleados digitales que llegan tan profundo como quieras y lo del
 * iceberg estaba cool»). El bloque grande a sangre justo después de protagonistas y credenciales: el titular es la
 * primera oración LITERAL de `HERO_DESC` (`SECCIONES.pestanas`), el iceberg debajo y, en el mar, «Lo que ya operamos».
 * `puente`: la frase que une el iceberg con la revisión de seguridad (método de la CARTA, tres opciones):
 *   1. «Con tu seguridad pasa igual: arriba, lo que cualquiera ve desde fuera; abajo, lo que revisamos con tu firma y un
 *      acceso que solo deja ver.»  ← elegida: dice qué hay arriba y abajo, nombra la firma y el acceso de solo lectura
 *      con palabras de todos los días, y no promete nada.
 *   2. «Así revisamos también tu negocio: primero lo que se ve desde fuera, y lo de abajo solo con tu firma.» (no dice
 *      que el acceso solo deja ver)
 *   3. «Tu seguridad también es un iceberg: lo de fuera lo revisamos gratis; lo de dentro, con tu firma.» (explica la
 *      metáfora en vez de usarla; «lo de dentro» queda vago)
 * Hechos: la revisión gratis es la de 9 candados «que cualquiera ve desde fuera»; la profunda pide firma y su capa por
 * dentro usa el acceso de solo lectura que da el cliente (`~/.hermes/omona/seguridad/autorizacion-firma-1212/`).
 * NO SE PINTA (corrida 6): bajo un titular de empleados digitales y un iceberg rotulado con ellos, las dos revisiones
 * con ojos la leyeron como «texto heredado de otra sección». La regla era «si no sale natural, no la fuerces».
 */
export const PROFUNDO = {
  rotulo: 'A fondo',
  titular: SECCIONES.pestanas,
  puente: 'Con tu seguridad pasa igual: arriba, lo que cualquiera ve desde fuera; abajo, lo que revisamos con tu firma y un acceso que solo deja ver.',
  boton: { label: 'Todo lo que ya funciona', href: '#todo' },
} as const;

/** f) Lo que ya operamos (debajo: planes, todo lo que ya funciona, el investigador y el plegado). */
export const OPERAMOS = {
  rotulo: 'Operamos',
  titular: 'Lo que ya operamos.',
  frase: 'Empleados digitales y kits que ya trabajan todos los días. Son la prueba de que sabemos operar lo que vendemos.',
  /** El título del plegado con las secciones de antes, en su orden. */
  plegado: 'Cómo trabajan, paso a paso',
} as const;

/** g) Cierre: el lema literal (`LEMA.es`) como titular y un solo botón: agendar la videollamada (corrida 12). */
export const CIERRE_SEG = {
  rotulo: 'Omona',
  titular: LEMA.es,
  boton: { label: 'Agenda tu videollamada', href: agenda('cierre') },
} as const;

/** Una frase por servicio. Abren su sección en `/servicios` y acompañan su nombre en la lista grande de la portada: se cambian aquí, para las dos. */
export const FRASES_SERVICIOS = {
  ventas: 'Logra que cada «me interesa» tenga fecha para el siguiente paso.',
  datos: ['Ten tus datos juntos', 'y pregúntales con tus palabras.'],
  marketing: 'Haz que te reconozcan a la primera.',
} as const;

/** El título de /servicios (antes, el segundo renglón de la portada). */
export const TITULAR_EQUIPO = 'Dedícate a tu producto. Nosotros vemos tus ventas, tus datos y tu marca.';
export const PRODUCTO = 'El producto somos nosotros.';
/** Va junto a `PRODUCTO` (frase de Victor) para que se entienda qué se contrata y qué es gratis. */
export const EXPLICA_EQUIPO =
  'Contratas nuestro trabajo: Victor arma tu proceso de ventas, Pepe junta tus datos e Iván le da personalidad a tu marca. La primera llamada es gratis.';
/**
 * El título de /soc-2-iso-27001. Fue el de la portada hasta el 27-dic-2026; `EXPLICA_SEG` lo dice para quien no conoce las siglas. Omona
 * prepara: no certifica ni tiene estos informes o certificados (reglas en `Seguridad.tsx`).
 */
export const TITULAR_SEG = 'Te preparamos para SOC 2, ISO 27001 e ISO 42001.';
export const EXPLICA_SEG =
  'Prepárate para venderle a empresas grandes, aunque la tuya sea chica. Antes de contratarte, pueden pedirte una de estas revisiones de cómo cuidas la información. En una llamada gratis vemos cuál te toca.';
/** El único llamado de la página, igual que en la portada. `lugar` dice en la agenda de cuál de los dos botones llegó. */
export const BOTON_NORMAS = PENTEST.boton;
export const agendaNormas = (lugar: 'entrada' | 'pasos') => agenda(`normas-${lugar}`);
export const NORMAS_TITLE = 'SOC 2 e ISO 27001: qué son y cuál te toca | Omona';
export const NORMAS_DESC =
  'Son las pruebas que una empresa grande puede pedirte antes de contratarte: cómo cuidas la información, tus sistemas y tus agentes de IA.';
export const SERVICIOS_TITLE = 'Ventas, datos y marketing | Omona';
export const SERVICIOS_DESC = `${TITULAR_EQUIPO} ${PRODUCTO}`;
/** La portada habla de pentesting (`lib/pentest.ts`): sus metadatos y su imagen al compartir dicen lo mismo que su entrada. */
export const PORTADA_TITLE = `${PENTEST.titular.join(' ').replace(/\.$/, '')} | Omona`;
export const PORTADA_DESC: string = PENTEST.explica;

/** Texto alternativo de la imagen compartida, armado con lo mismo que se dibuja. */
export const ALT_IMAGEN = `Omona: ${HERO_SEG.rotulo}. ${HERO_SEG.titular} ${HERO_SEG.pie}`;

/**
 * Versión de la imagen compartida: va en su URL (`/opengraph-image/<versión>`).
 * WhatsApp, LinkedIn y X guardan la imagen por URL; si la URL no cambia, siguen
 * enseñando la vieja. Cambia con el texto de arriba y con cada despliegue
 * (el commit), así que también se renueva cuando solo cambia el dibujo. `DIBUJO_IMAGEN` nombra el sistema visual
 * de `lib/og.tsx`: si cambia el dibujo, cambia la URL aunque no haya commit nuevo en la variable.
 */
const DIBUJO_IMAGEN = 'base-negra-2026-12-23';
export function versionImagen(): string {
  const base = JSON.stringify([
    DIBUJO_IMAGEN, HERO_SEG, OFERTA, PASOS, CIFRAS, OPERAMOS, PROFUNDO, CIERRE_SEG, PORTADA_TITLE, PORTADA_DESC,
    HERO_EYEBROW, HERO_FRASES, HERO_GIROS_INTRO, HERO_PLANES, HERO_SUB, PRODUCTOS, process.env.VERCEL_GIT_COMMIT_SHA ?? '',
  ]);
  let h = 0x811c9dc5; // FNV-1a de 32 bits: sin dependencias, igual en Node y en edge
  for (let i = 0; i < base.length; i++) {
    h ^= base.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}
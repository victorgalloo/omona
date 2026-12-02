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
export const HERO_EYEBROW = 'Negocios latinos en EE. UU. · ES + EN';

/**
 * El h1, una frase por renglón. Victor, 1-dic-2026 19:19: «Lo de que conteste tu agente no debe de ser el header,
 * eso ya está súper choteado jaja, más lo de te posicionamos en Google»; y del anuncio «QUE TE VEAN · Te
 * encuentran.»: «Uf súper cool». Queda una sola frase; la respuesta del agente baja a su pestaña.
 * (Antes, 1-dic 15:45: «Te encuentran. Les contestas primero.», 8.0 contra 7.17 en su torneo.)
 */
export const HERO_FRASES = ['Te encuentran.'] as const;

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
  texto: 'De 595 negocios hispanos en EE. UU., 56 de cada 100 no tienen bien puesta la descripción que muestra Google.',
  fuente: { href: '/verificador-visibilidad-ia', label: 'Cómo lo medimos, nov. 2026' },
};

/**
 * Zoom out, el h2 sobre las pestañas. Victor, 1-dic-2026: «Y lo de los agentes, o sea que llegan tan profundo como tú
 * quieras, que son empleados digitales». La primera oración va en tinta y el resto en gris (`Pestanas` lo parte); las
 * pestañas de abajo son esos niveles de profundidad, en el mismo orden. Cierra con la cifra de Victor.
 */
export const HERO_DESC =
  'Empleados digitales que llegan tan profundo como tú quieras. Empiezan por que te encuentren y siguen hasta donde tú digas: contestar, dar seguimiento, confirmar citas y cuidar tus pagos. Más de 30 agentes en operación diaria, en español e inglés.';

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

/** El único llamado de la portada: menú, héroe, pestañas, método, la idea y cierre llevan este mismo texto. */
export const BOTON = 'Revisa tu página gratis';

/**
 * Barra de aviso: lo último que se lanzó (producto o herramienta gratis). Se pinta solo los 14 días que siguen a
 * `fecha`; el constructor de producto la cambia al lanzar algo nuevo.
 */
export const AVISO = {
  fecha: '2026-12-01',
  texto: 'Nuevo: el agente que le escribe a quien te dejó en visto.',
  liga: { href: '/agente-seguimiento-whatsapp', label: 'Míralo' },
};

/**
 * Liga chica al pie del héroe, bajo el faro: baja a las pestañas (el h2 `#hero-description` es el ancla de esa
 * sección). Es la única mención de los agentes en el héroe: una pieza, una idea.
 */
export const HERO_LIGA = { href: '#hero-description', label: 'Conoce a tus empleados digitales' };

export const SECCIONES = {
  // Es la primera oración de `HERO_DESC`, que ya se pinta como h2 de las pestañas: no se pinta aparte (saldría dos veces).
  pestanas: 'Empleados digitales que llegan tan profundo como tú quieras.',
  prueba: 'Lo que sí puedes comprobar',
  paraQuien: 'Para negocios latinos en Estados Unidos que atienden en español e inglés.',
  metodo: 'Así trabaja tu venta, de principio a fin.',
  idea: {
    h: 'Tu negocio entero es una venta que nunca se detiene.',
    texto:
      'Te encuentran, te escriben, les contestas, les das seguimiento y regresan. Trato a los agentes como empleados: una persona supervisa y el agente pone las horas.',
  },
  todo: 'Todo lo que ya funciona',
  cierre: '¿Listo? Escribe tu sitio y velo en 2 segundos.',
} as const;

export type ProductoId = (typeof PRODUCTOS)[number]['id'];

export function producto(id: ProductoId) {
  return PRODUCTOS.find((p) => p.id === id)!;
}

/**
 * Bajo el h1: la `linea` de posicionamiento, la frase de Victor del anuncio (1-dic-2026), tal cual. Sale de
 * `PRODUCTOS` para no escribirla dos veces.
 */
export const HERO_SUB: string = producto('posicionamiento').linea;

/** Rótulo de la franja: «Te encuentran · Posicionamiento SEO + GEO». */
export function rotuloProducto(id: ProductoId) {
  const p = producto(id);
  return `${p.promesa} · ${p.nombre}`;
}

/** Texto alternativo de la imagen compartida, armado con lo mismo que se dibuja. */
export const ALT_IMAGEN = `Omona: ${HERO_FRASES.join(' ')} ${HERO_SUB} ${PRODUCTOS.map((p) => p.nombre).join(', ')}.`;

/**
 * Versión de la imagen compartida: va en su URL (`/opengraph-image/<versión>`).
 * WhatsApp, LinkedIn y X guardan la imagen por URL; si la URL no cambia, siguen
 * enseñando la vieja. Cambia con el texto de arriba y con cada despliegue
 * (el commit), así que también se renueva cuando solo cambia el dibujo.
 */
export function versionImagen(): string {
  const base = JSON.stringify([HERO_EYEBROW, HERO_FRASES, HERO_SUB, PRODUCTOS, process.env.VERCEL_GIT_COMMIT_SHA ?? '']);
  let h = 0x811c9dc5; // FNV-1a de 32 bits: sin dependencias, igual en Node y en edge
  for (let i = 0; i < base.length; i++) {
    h ^= base.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

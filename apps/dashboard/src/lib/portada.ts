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
 * Una frase por renglón, mismo peso. Victor, 1-dic-2026 15:45: «Cobra seguro no se entiende» → torneo de `frase`:
 * ganó el titular de dos frases (8.0 contra 7.17 del campeón, publicado por mandato sin margen); pagos vive en su
 * pestaña «Tus pagos seguros».
 */
export const HERO_FRASES = ['Te encuentran.', 'Les contestas primero.'] as const;

/**
 * Orden del pitch en la portada (skill pitch-omona, Victor 30-nov-2026: «es el
 * santo grial… así nos debemos de vender»): tensión del cliente → dato propio →
 * h1 (el resultado) → zoom out (HERO_DESC) → verlo (el verificador de embudo).
 * El eyebrow ya no se pinta en la página: solo queda en la imagen al compartir.
 */
export const HERO_TENSION = 'Si no te encuentran o nadie contesta, tu cliente le compra a otro.';

/**
 * Cifra propia: `comercial/medicion_embudo_us_hispanos.json` (26-nov-2026),
 * canal_texto_inmediato = 67 de 593 (11.3 %) → 88.7 % sin forma de escribir al instante.
 */
export const HERO_DATO = {
  texto: 'De 593 negocios hispanos en EE. UU., 9 de cada 10 no tienen en su página principal cómo escribirles al momento.',
  fuente: { href: '/blog/recepcionista-bilingue-ia-negocios-latinos', label: 'Cómo lo medimos, nov. 2026' },
};

/** Zoom out: qué es Omona en una línea (el eje: procesos comerciales operados por agentes) + la cifra de Victor. */
export const HERO_DESC =
  'Te ayudamos a salir en Google y un programa contesta a tu cliente por WhatsApp, día y noche, en español e inglés. También a que ChatGPT te mencione. Son programas que trabajan solos: más de 30 agentes en operación diaria.';

/** `promesa` repite la frase del h1; `nombre` es el producto; `linea` es el titular de su franja. */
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
    linea: 'Tu cliente recibe respuesta en el primer minuto, en español o inglés.',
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

/** Liga chica bajo el campo del héroe: baja al método. */
export const HERO_LIGA = { href: '#metodo', label: 'Cómo funciona' };

export const SECCIONES = {
  pestanas: 'Un agente para cada parte de tu venta.',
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

/** Rótulo de la franja: «Te encuentran · Posicionamiento SEO + GEO». */
export function rotuloProducto(id: ProductoId) {
  const p = producto(id);
  return `${p.promesa} · ${p.nombre}`;
}

/** Texto alternativo de la imagen compartida, armado con lo mismo que se dibuja. */
export const ALT_IMAGEN = `Omona: ${HERO_FRASES.join(' ')} ${PRODUCTOS.map((p) => p.nombre).join(', ')}.`;

/**
 * Versión de la imagen compartida: va en su URL (`/opengraph-image/<versión>`).
 * WhatsApp, LinkedIn y X guardan la imagen por URL; si la URL no cambia, siguen
 * enseñando la vieja. Cambia con el texto de arriba y con cada despliegue
 * (el commit), así que también se renueva cuando solo cambia el dibujo.
 */
export function versionImagen(): string {
  const base = JSON.stringify([HERO_EYEBROW, HERO_FRASES, PRODUCTOS, process.env.VERCEL_GIT_COMMIT_SHA ?? '']);
  let h = 0x811c9dc5; // FNV-1a de 32 bits: sin dependencias, igual en Node y en edge
  for (let i = 0; i < base.length; i++) {
    h ^= base.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

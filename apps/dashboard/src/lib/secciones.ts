/**
 * Las secciones y las páginas de la portada, en una sola lista: la leen el menú (`Menu.tsx`) y el directorio (`Paginas.tsx`).
 * Página pública nueva = un renglón aquí, en el grupo de lo que la persona busca, con el nombre que la página ya tiene.
 *
 * Fuera a propósito: /cursos/biblioteca (noindex, material del curso), /seguridad/autorizacion/confirmar (paso que llega por correo),
 * el panel con contraseña y las versiones en inglés, que llevan su menú (`seccionesEn.ts`) y se abren desde su página en español.
 */
export type Pagina = { href: string; label: string; linea?: string; precio?: string; id?: string; /** Es un ancla de la portada: va en el menú y no en su directorio. */ soloMenu?: boolean };
export type Grupo = { titulo: string; paginas: Pagina[] };

/** Las secciones de /servicios, en el orden en que salen al bajar. */
export const SECCIONES_SERVICIOS: Pagina[] = [
  { href: '#ventas', label: 'Ventas' },
  { href: '#datos', label: 'Datos' },
  { href: '#marketing', label: 'Marketing' },
];

/** Las anclas que la portada tuvo hasta el 27-dic-2026 y la página donde está hoy cada sección. */
export const MUDADAS: Record<string, string> = {
  ventas: '/servicios#ventas',
  datos: '/servicios#datos',
  marketing: '/servicios#marketing',
  ciberseguridad: '/soc-2-iso-27001',
  mapa: '/datos/mapa',
  'en-vivo': '/datos/en-vivo',
};

/** Las páginas que el encabezado lleva a la vista. */
export const DIRECTAS: Pagina[] = [
  { href: '/servicios', label: 'Más servicios' },
  { href: '/datos/en-vivo', label: 'Globo en vivo' },
  { href: '/datos', label: 'Datos MX' },
  { href: '/blog', label: 'Blog' },
];

export const GRUPOS: Grupo[] = [
  {
    titulo: 'Seguridad',
    paginas: [
      { href: '/pentesting', label: 'Pentesting', linea: 'Qué es, cómo se hace y qué recibes.' },
      { href: '/cuanto-cuesta-un-pentest', label: 'Cuánto cuesta un pentest', linea: 'Rangos en México y qué mueve el precio.' },
      { href: '/ejemplo-reporte-pentest', label: 'Ejemplo de reporte de pentest', linea: 'Con plantilla para descargar.', precio: 'Gratis' },
      { href: '/seguridad', label: 'Ciberseguridad', linea: 'Qué cubrimos, en cuatro pasos.' },
      { href: '/#pasos', label: 'Qué hacemos', soloMenu: true },
      { href: '/seguridad/autorizacion', label: 'Autoriza una revisión', linea: 'De tu dominio, en línea y con tu firma.' },
      { href: '/seguridad-tienda-en-linea', label: 'Alarma de tu tienda en línea', precio: 'Gratis' },
      { href: '/verificador-dmarc-spf', label: 'Revisión de SPF y DMARC', precio: 'Gratis' },
      { href: '/verificador-registro-spf', label: 'Registro SPF', precio: 'Gratis' },
      { href: '/verificador-cabeceras-seguridad', label: 'Cabeceras de seguridad', precio: 'Gratis' },
      { href: '/kit-anti-desvio-pagos', label: 'Kit anti-desvío de pagos', linea: 'Que no te desvíen un pago con un correo falso.', precio: 'USD 199 una vez' },
    ],
  },
  {
    titulo: 'Más servicios',
    paginas: [
      { href: '/servicios#ventas', label: 'Ventas', id: 'ventas' },
      { href: '/servicios#datos', label: 'Datos', id: 'datos' },
      { href: '/servicios#marketing', label: 'Marketing', id: 'marketing' },
      { href: '/soc-2-iso-27001', label: 'SOC 2 e ISO 27001', id: 'ciberseguridad' },
    ],
  },
  {
    titulo: 'Agentes',
    paginas: [
      { href: '/comercial-ia', label: 'Agentes de IA bilingües', linea: 'Tu WhatsApp contesta en menos de un minuto.' },
      { href: '/implementar-inteligencia-artificial-en-tu-negocio', label: 'Implementar IA en tu negocio', linea: 'Por dónde empezar.' },
      { href: '/comercial-ia/contratistas', label: 'Recepcionista para contratistas', linea: 'Contesta mientras estás en otra obra.' },
      { href: '/comercial-ia/seguros-e-impuestos', label: 'Recepcionista para seguros e impuestos', linea: 'Atiende al que llama y al que tienes enfrente.' },
      { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento', linea: 'Para que no te dejen en visto.' },
      { href: '/agente-ficha-google', label: 'Agente de tu ficha', linea: 'Contesta cada reseña en el idioma del cliente.' },
      { href: '/agente-recordatorio-de-pago', label: 'Agente de cobranza', linea: 'Te dice a quién cobrarle hoy, con el mensaje listo.' },
      { href: '/agente-de-anuncios', label: 'Agente de anuncios', linea: 'Te dice en qué se fue el dinero y te deja cada cambio listo.' },
      { href: '/plan-de-marketing', label: 'Agente de marketing y contenido', linea: 'Cada lunes, tus publicaciones listas para tu visto bueno.' },
      { href: '/agente-contratos-mantenimiento', label: 'Agente de planes de mantenimiento', linea: 'Te avisa cada visita y cada renovación.' },
      { href: '/agente-contratos-de-limpieza', label: 'Agente de contratos de limpieza', linea: 'Cada lunes, las licitaciones que sí te convienen.' },
      { href: '/agente-documentos-taxes', label: 'Agente de documentos para taxes', linea: 'Te dice qué papel le falta a cada cliente.' },
      { href: '/#planes', label: 'Ver los planes', linea: 'Incluyen a los agentes, desde USD 250 al mes.' },
    ],
  },
  {
    titulo: 'Herramientas gratis',
    paginas: [
      { href: '/#verificador', label: 'Revisa mi negocio gratis', soloMenu: true },
      { href: '/verificador-visibilidad-ia', label: '¿Te encuentran?', linea: 'Lo que Google y ChatGPT ven de tu sitio.' },
      { href: '/verificador-embudo-bilingue', label: '¿Te pueden escribir?', linea: 'Revisa si te pueden escribir al momento.' },
      { href: '/generador-saludo-buzon-de-voz', label: 'Saludo de buzón', linea: 'Tu buzón saluda en los dos idiomas.' },
      { href: '/mensaje-confirmacion-cita', label: 'Recordatorio de cita', linea: 'Para que tus clientes sí lleguen.' },
    ],
  },
  {
    titulo: 'Google y Yelp',
    paginas: [
      { href: '/verificacion-google-mi-negocio', label: 'Verificación en Google', linea: 'El video que Google te pide, sin adivinar.', precio: 'USD 39 una vez' },
      { href: '/perfil-google-suspendido', label: 'Perfil suspendido', linea: 'La carta para pedirle a Google que te regrese tu ficha, en español e inglés.', precio: 'USD 49 una vez' },
      { href: '/cambiar-direccion-negocio-google', label: 'Cambio de dirección en Google', linea: 'Plan para mudarte o cambiar de nombre en Google.', precio: 'USD 49 una vez' },
      { href: '/quitar-resena-falsa-google', label: 'Reseña falsa en Google', linea: 'El reporte y la apelación, listos para mandarlos tú.', precio: 'USD 49 una vez' },
      { href: '/quitar-resena-yelp', label: 'Reseña falsa en Yelp', linea: 'El texto del reporte, listo para mandarlo tú.', precio: 'USD 49 una vez' },
      { href: '/kit-fichas-bing-apple-yelp', label: 'Kit de fichas en Bing, Apple y Yelp', linea: 'Para que ChatGPT también te encuentre.', precio: 'USD 79 una vez' },
    ],
  },
  {
    titulo: 'Kits y servicios',
    paginas: [
      { href: '/posicionamiento-en-ia', label: 'Posicionamiento en IA y Google', linea: 'Para que ChatGPT recomiende tu negocio.' },
      { href: '/kit-visibilidad-ia', label: 'Kit de visibilidad en IA', linea: 'Los archivos corregidos de tu sitio.', precio: 'USD 149 una vez' },
      { href: '/kit-seo-contratistas', label: 'Kit de SEO para contratistas', linea: 'Tus páginas por servicio y ciudad, para aparecer en Google, en dos idiomas.', precio: 'USD 149 una vez' },
      { href: '/kit-whatsapp-business', label: 'Kit de WhatsApp Business', linea: 'Tu WhatsApp listo en dos idiomas, con link y QR.', precio: 'USD 49 una vez' },
      { href: '/informe-de-anuncios', label: 'Informe de tus anuncios', linea: 'Qué parte de tus anuncios no trajo clientes.', precio: 'USD 79 una vez' },
      { href: '/bookkeeping-en-espanol', label: 'Contabilidad mensual en español', linea: 'Cada mes sabes cuánto entró, salió y te quedó.', precio: 'USD 250 al mes' },
    ],
  },
  {
    titulo: 'Datos MX',
    paginas: [
      { href: '/datos', label: 'Directorio de empresas', linea: 'Busca por nombre o RFC en fuentes oficiales.', id: 'empresas' },
      { href: '/datos/mapa', label: 'Mapa por municipio', linea: 'Busca el tuyo por nombre.', id: 'mapa' },
      { href: '/datos/en-vivo', label: 'Globo en vivo', linea: 'Barcos, sismos, cámaras, sombras y satélite.', id: 'en-vivo' },
      { href: '/datos#mapa-mx', label: 'Mapa de México', linea: 'Por estado y giro.', id: 'mapa-mx' },
      { href: '/datos/fuentes', label: 'Directorio de fuentes oficiales' },
      { href: '/plantas-volkswagen-silao-puebla', label: 'Volkswagen: aperturas en Silao y Puebla' },
      { href: '/showroom', label: 'Showroom', linea: 'A qué hoteles vender primero.' },
    ],
  },
  {
    titulo: 'Casos y cursos',
    paginas: [
      { href: '/casos', label: 'Casos' },
      { href: '/casos/superleads', label: 'Caso SuperLeads', linea: '45 agentes en ventas, dirigidos por una persona.' },
      { href: '/cursos', label: 'Curso de agentes de IA', linea: 'En español, por niveles.' },
      { href: '/cursos/nivel-0', label: 'Nivel 0, en video', precio: 'Gratis' },
      { href: '/cursos/prompts', label: 'Prompts para agentes de IA', linea: 'Listos para copiar y pegar.', precio: 'Gratis' },
    ],
  },
  {
    titulo: 'Quién está detrás',
    paginas: [
      { href: '/conocimiento', label: 'Base de conocimiento', linea: 'Lo que sé y cómo trabajo, en corto.' },
      { href: '/open-source', label: 'Open source', linea: 'Aportes a los agentes que uso en producción.' },
      { href: '/now', label: 'Ahora', linea: 'Qué estoy haciendo, actualizado a diario.' },
      { href: '/about', label: 'Victor Gallo (EN)' },
      { href: '/#todo', label: 'Todo lo que ya funciona', soloMenu: true },
    ],
  },
];

/** Las notas que abren el blog en la portada; su título sale de la nota. */
export const NOTAS_PORTADA = [
  'quien-le-vende-al-gobierno-mexico',
  'como-saber-si-chatgpt-recomienda-tu-negocio',
  'mensajes-de-seguimiento-a-clientes',
  'ciberseguridad-para-pymes-mexico-guia',
];

/** Lo legal, al final y en chico. */
export const LEGALES: Pagina[] = [
  { href: '/privacidad', label: 'Privacidad' },
  { href: '/terminos', label: 'Términos' },
  { href: '/datos/avisos', label: 'Avisos y correcciones' },
];

/**
 * Los dibujos del vidrio líquido (`components/site/vidrioLiquido.ts`): mismo material, otras líneas. La portada tiene la suya y cada
 * familia de páginas otra, para que se reconozca la casa sin ser la misma imagen. Están revisadas a ojo en compu y celular;
 * `scripts/fondos.mjs` las dibuja todas en una hoja y saca las imágenes fijas de `public/portada/fondos`.
 */
export type Cinta = {
  /** Lugar a lo ancho (0 = el centro, ±1 = las esquinas), vaivén, fase y medio ancho. */
  pasa: [number, number, number, number];
  /** Giro en radianes contra la diagonal, ritmo de la curva, peso de la onda corta y arco. */
  forma?: [number, number, number, number];
};
export type Composicion = {
  /** Hasta cinco, de la más cercana a la más lejana. */
  cintas: Cinta[];
  /** Los dos focos azules, en medias pantallas: x, y, x, y. */
  focos: [number, number, number, number];
  /** Giro de la caja de luz: acompaña a las cintas cuando se apartan mucho de la diagonal, o su filo se apagaría. */
  luz?: number;
  /** Grados de las líneas contra el piso, iguales en compu y en celular (90 = a plomo). Sin esto siguen la diagonal de la pantalla. */
  inclina?: number;
  /** Las cintas bajan serpenteando por una página entera (`FondoLargo`). */
  largo?: boolean;
  /** Las cintas bajan por la otra diagonal. */
  espejo?: boolean;
  /** La entrada de la portada sigue más abajo de la primera pantalla. */
  sigue?: boolean;
  /** Brillo máximo detrás de un texto: .13 deja 5:1 al texto blanco; .05, también al tenue. */
  tope: number;
};

export const PORTADA: Composicion = {
  cintas: [{ pasa: [-0.8, 0.1, 0.4, 0.1] }, { pasa: [0.58, 0.13, 2.1, 0.12] }, { pasa: [0.8, 0.12, 5.6, 0.15] }, { pasa: [-1, 0.1, 3.3, 0.16] }, { pasa: [0.98, 0.11, 0.9, 0.2] }],
  focos: [-1.1, -1.1, 1.1, 1.1], sigue: true, tope: 0.13,
};

/** El número es el de la hoja que revisa diseño: no se reordenan, las nuevas van al final. */
export const COMPOSICIONES: Composicion[] = [
  // 1 · Varillas: salen juntas de la esquina de arriba a la izquierda y se abren hacia la derecha; una responde abajo a la izquierda.
  { cintas: [{ pasa: [-0.04, 0.06, 1.2, 0.08], forma: [1.16, 0.9, 0.3, 0] }, { pasa: [-0.3, 0.07, 3.6, 0.12], forma: [0.98, 0.9, 0.3, 0] }, { pasa: [-0.6, 0.06, 0.2, 0.15], forma: [0.8, 0.8, 0.3, 0] }, { pasa: [0.94, 0.08, 4.8, 0.13], forma: [1.3, 1.1, 0.3, 0] }], focos: [1.1, -0.5, -0.9, 1.2], luz: 0.85, tope: 0.05 },
  // 2 · Ladera: un haz ancho que baja de la derecha hacia el centro, bien inclinado; otra sola corta la esquina de arriba a la izquierda.
  { cintas: [{ pasa: [0.3, 0.04, 0.6, 0.1], forma: [0.05, 0.8, 0.3, 0.03] }, { pasa: [0.52, 0.04, 1.4, 0.15], forma: [0, 0.8, 0.3, 0.03] }, { pasa: [0.86, 0.04, 2.6, 0.2], forma: [-0.05, 0.8, 0.3, 0.02] }, { pasa: [-0.92, 0.04, 1.8, 0.12], forma: [0, 1, 0.3, 0] }], focos: [1.15, 0.2, -1.2, 0.9], inclina: 60, luz: -0.5, tope: 0.05 },
  // 3 · Contraria: bajan de izquierda a derecha; mandan las de arriba a la derecha y una responde abajo a la izquierda.
  { cintas: [{ pasa: [-0.44, 0.09, 2.7, 0.08], forma: [0.16, 1.1, 0.3, 0] }, { pasa: [-0.66, 0.1, 0.6, 0.15], forma: [0.1, 0.9, 0.4, 0] }, { pasa: [-0.98, 0.1, 4.2, 0.17], forma: [0.05, 0.8, 0.4, 0] }, { pasa: [0.9, 0.11, 5.1, 0.16], forma: [0.3, 1, 0.3, 0] }], focos: [-1.1, -1.1, 1.2, 0.9], espejo: true, luz: 0.1, tope: 0.05 },
  // 4 · Cauce: tres pegadas que cruzan por abajo y una sola arriba a la derecha.
  { cintas: [{ pasa: [0.5, 0.1, 0.3, 0.07], forma: [0.34, 1.3, 0.2, 0] }, { pasa: [0.66, 0.1, 0.7, 0.1], forma: [0.34, 1.3, 0.2, 0] }, { pasa: [0.88, 0.1, 1.1, 0.16], forma: [0.34, 1.3, 0.2, 0] }, { pasa: [-0.9, 0.06, 5.2, 0.12], forma: [1.15, 0.9, 0.3, 0] }], focos: [-0.2, 1.25, 1.1, -1.2], luz: 0.2, tope: 0.05 },
  // 5 · Cruce: dos familias que se atraviesan a la derecha.
  { cintas: [{ pasa: [0.56, 0.08, 2.2, 0.1], forma: [-0.7, 0.9, 0.3, 0] }, { pasa: [0.4, 0.1, 4.4, 0.13], forma: [0.62, 0.9, 0.4, 0] }, { pasa: [0.92, 0.08, 0.9, 0.17], forma: [-0.55, 0.8, 0.3, 0] }, { pasa: [-0.9, 0.08, 3.1, 0.12], forma: [1.2, 1, 0.3, 0] }], focos: [1.1, 0.6, -0.8, -1.3], luz: -0.15, tope: 0.05 },
  // 6 · Orilla: caen casi a plomo por la derecha.
  { cintas: [{ pasa: [0.56, 0.06, 3.4, 0.08], forma: [-0.78, 1.1, 0.3, 0] }, { pasa: [0.74, 0.07, 0.8, 0.12], forma: [-0.72, 1, 0.3, 0] }, { pasa: [0.95, 0.07, 5, 0.17], forma: [-0.66, 0.9, 0.3, 0] }, { pasa: [-0.98, 0.06, 2, 0.1], forma: [-0.7, 0.9, 0.3, 0] }], focos: [1.2, -0.8, 1, 1.1], luz: -0.6, tope: 0.05 },
  // 7 · Horizonte: acostadas, arriba una y abajo tres.
  { cintas: [{ pasa: [-0.84, 0.07, 4.1, 0.09], forma: [0.72, 1, 0.3, 0] }, { pasa: [0.6, 0.08, 1.6, 0.11], forma: [0.66, 1.1, 0.3, 0] }, { pasa: [0.82, 0.08, 5.4, 0.14], forma: [0.76, 0.9, 0.3, 0] }, { pasa: [1, 0.08, 3, 0.2], forma: [0.7, 0.8, 0.3, 0] }], focos: [0.7, -1.3, -0.6, 1.3], luz: 0.45, tope: 0.05 },
  // 8 · Ola: una ancha que sube, se dobla y baja a media altura, con dos delgadas que la siguen.
  { cintas: [{ pasa: [0.2, 0.17, 2.6, 0.045], forma: [0.42, 1.25, 0.1, 0] }, { pasa: [0.44, 0.19, 2.4, 0.15], forma: [0.42, 1.25, 0.1, 0] }, { pasa: [0.76, 0.17, 2.1, 0.07], forma: [0.42, 1.25, 0.1, 0] }, { pasa: [-1, 0.12, 5.6, 0.13], forma: [0.4, 1.1, 0.1, 0] }], focos: [1.2, 0.2, -0.5, 1.3], luz: 0.2, tope: 0.05 },
  // 9 · Hilos: cinco delgadas y separadas que bajan inclinadas por la otra diagonal, casi todas a la derecha.
  { cintas: [{ pasa: [-0.12, 0.04, 1, 0.035], forma: [0.03, 1.2, 0.3, 0] }, { pasa: [-0.34, 0.04, 4, 0.05], forma: [-0.03, 1.1, 0.3, 0] }, { pasa: [-0.52, 0.04, 2.2, 0.06], forma: [0.05, 1.1, 0.3, 0] }, { pasa: [-0.8, 0.04, 5.5, 0.085], forma: [-0.05, 1, 0.3, 0] }, { pasa: [0.9, 0.04, 0.5, 0.1], forma: [0, 1, 0.3, 0] }], focos: [-1.1, -0.4, 1, 1.2], espejo: true, inclina: 60, luz: -0.5, tope: 0.05 },
  // 10 · Guirnalda: una cuelga del borde de arriba y otra sube desde el de abajo, sin tocarse.
  { cintas: [{ pasa: [-0.42, 0.05, 0.9, 0.09], forma: [0.68, 0.8, 0.3, -0.42] }, { pasa: [-0.74, 0.05, 1.5, 0.15], forma: [0.68, 0.8, 0.3, -0.36] }, { pasa: [0.62, 0.05, 3.2, 0.08], forma: [0.6, 0.8, 0.3, 0.34] }, { pasa: [0.92, 0.06, 4.1, 0.17], forma: [0.6, 0.8, 0.3, 0.28] }], focos: [0.3, -1.3, -0.2, 1.3], luz: 0.4, tope: 0.05 },
];

/**
 * La lista del blog: cinco cintas que bajan serpenteando desde el encabezado hasta el lema, detrás de las notas. Va aparte de la hoja
 * numerada porque de cuántas hay ahí sale la de cada nota. Ningún tramo se acuesta: el vaivén nunca pasa de 45 grados.
 */
export const LISTA: Composicion = {
  cintas: [{ pasa: [0.42, 0.36, 0.5, 0.1], forma: [0, 0.86, 0.14, 0] }, { pasa: [-0.3, 0.38, 3.3, 0.14], forma: [0.05, 0.8, 0.12, 0] }, { pasa: [0.7, 0.3, 4.6, 0.17], forma: [-0.06, 0.95, 0.12, 0] }, { pasa: [-0.86, 0.26, 1.5, 0.12], forma: [0.04, 1.1, 0.12, 0] }, { pasa: [0.1, 0.34, 2.2, 0.2], forma: [0, 0.7, 0.14, 0] }],
  focos: [0, 0, 0, 0], inclina: 90, largo: true, tope: 0.05,
};

/** Datos MX: cada familia lleva la suya. Lo más específico va primero. */
const FAMILIAS: [rutas: RegExp, n: number][] = [
  [/^\/datos\/en-vivo\/sombra/, 8],
  [/^\/datos\/en-vivo\/antes-y-despues/, 3],
  [/^\/datos\/en-vivo/, 2],
  [/^\/datos\/mapa/, 6],
  [/^\/datos\/listas/, 9],
  [/^\/datos\/fuentes/, 1],
  [/^\/datos\/empresa/, 5],
  [/^\/datos/, 4],
];
/**
 * El resto del sitio, página por página. Repartidas para que no repitan las que van juntas en el menú, una página y su versión en el otro
 * idioma, ni una página y la que cuelga de ella; la 3 y la 9 se parecen y tampoco van juntas. Página nueva = su ruta en el renglón de una composición que sus vecinas no lleven.
 */
const PAGINAS: [n: number, rutas: string][] = [
  [1, '/agente-documentos-taxes /agente-recordatorio-de-pago /en/commercial-ai/insurance-agencies /en/google-my-business-verification /en/open-source /en/security-headers-checker /en/small-business-marketing-plan /kit-anti-desvio-pagos /privacidad'],
  [2, '/agente-seguimiento-whatsapp /conocimiento /en/ai-seo-agency /en/security/authorization /en/speed-to-lead-checker /en/tax-organizer-agent /kit-seo-contratistas /verificacion-google-mi-negocio /verificador-cabeceras-seguridad'],
  [3, '/blog /cambiar-direccion-negocio-google /casos/superleads /cursos/biblioteca /en/ai-visibility-checker /en/data /en/roofing-seo-kit /generador-saludo-buzon-de-voz /kit-whatsapp-business'],
  [4, '/comercial-ia/seguros-e-impuestos /cursos/prompts /en/appointment-reminder-template /en/case-studies /en/change-business-address-on-google /en/dmarc-spf-checker /en/google-ads-audit /en/invoice-reminder-agent /kit-fichas-bing-apple-yelp /posicionamiento-en-ia'],
  [5, '/agente-ficha-google /casos /en/commercial-ai /en/security/authorization/confirm /en/voicemail-greeting-generator /en/whatsapp-business-kit /mensaje-confirmacion-cita /seguridad/autorizacion/confirmar /terminos'],
  [6, '/agente-contratos-mantenimiento /bookkeeping-en-espanol /en/ai-marketing-agent /en/bing-places-listing-kit /en/case-studies/superleads /en/volkswagen-plants-silao-puebla /en/wire-fraud-protection-kit /quitar-resena-yelp /seguridad'],
  [7, '/about /agente-de-anuncios /cursos/nivel-0 /en/ai-visibility-fix-kit /en/ecommerce-security /en/how-to-remove-yelp-review /en/quote-follow-up-agent /implementar-inteligencia-artificial-en-tu-negocio /perfil-google-suspendido /verificador-registro-spf'],
  [8, '/agente-contratos-de-limpieza /comercial-ia /cursos /en/google-my-business-management /en/monthly-bookkeeping-services /en/security /en/suspended-google-business-profile /informe-de-anuncios /verificador-dmarc-spf /verificador-embudo-bilingue'],
  [9, '/comercial-ia/contratistas /en/ai-implementation-services /en/how-to-remove-google-reviews /en/hvac-maintenance-agreement /en/knowledge /en/spf-record-checker /open-source /seguridad-tienda-en-linea /showroom'],
  [10, '/en/commercial-ai/contractors /en/how-to-get-cleaning-contracts /en/showroom /kit-visibilidad-ia /now /plan-de-marketing /plantas-volkswagen-silao-puebla /quitar-resena-falsa-google /seguridad/autorizacion /verificador-visibilidad-ia'],
];
const TABLA = new Map(PAGINAS.flatMap(([n, rutas]) => rutas.split(' ').map((r) => [r, n] as const)));

/** Un número fijo por dirección. */
const huella = (ruta: string) => { let h = 2166136261; for (const c of ruta) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const limpia = (ruta: string) => ruta.replace(/(.)\/+$/, '$1');

/** La que lleva una ruta. Una que nadie apuntó también recibe siempre la misma. */
export const composicionDe = (ruta: string) => TABLA.get(limpia(ruta)) ?? FAMILIAS.find(([r]) => r.test(ruta))?.[1] ?? (huella(limpia(ruta)) % COMPOSICIONES.length) + 1;

/** Las notas del blog, de la más vieja a la más nueva: dan la vuelta a las diez de tres en tres, así que dos seguidas nunca se parecen. */
export const fondoDeNota = (lugar: number) => ((Math.max(lugar, 0) * 3) % COMPOSICIONES.length) + 1;

/** Un corrimiento chico y fijo según la dirección: dos páginas de la misma familia no salen calcadas, y la misma sale siempre igual. */
export function conAjuste(n: number | Composicion, ruta: string): Composicion {
  const h = huella(ruta.replace(/\/+$/, ''));
  const de = (i: number) => (((h >>> (i * 8)) & 255) / 255) * 2 - 1;
  const c = typeof n === 'number' ? COMPOSICIONES[n - 1] : n;
  return {
    ...c,
    cintas: c.cintas.map(({ pasa: [x, y, fase, medio], forma: [giro, ritmo, corta, arco] = [0, 1, 0.38, 0] }) => ({
      pasa: [x + de(0) * 0.05, y, fase + de(1) * 0.45, medio], forma: [giro + de(2) * 0.05, ritmo, corta, arco],
    })),
  };
}

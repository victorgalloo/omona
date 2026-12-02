import { metadatosImagen, ogPortada } from '@/lib/og';

/**
 * Imagen al compartir /implementar-inteligencia-artificial-en-tu-negocio: la tarjeta de la portada (fondo `BANDA`),
 * dibujada con lib/portada.ts y con la versión en la URL. Se actualiza sola; no lleva texto propio.
 */
export const generateImageMetadata = metadatosImagen;

export default function Image() {
  return ogPortada();
}

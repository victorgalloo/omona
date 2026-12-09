import { metadatosImagen, ogPortada } from '@/lib/og';

/** Imagen al compartir: la tarjeta de la portada, con la versión en la URL (no lleva texto propio). */
export const generateImageMetadata = metadatosImagen;

export default function Image() {
  return ogPortada();
}

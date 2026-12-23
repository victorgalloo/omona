import { ogCard, OG_SIZE } from '@/lib/og';
import { TITULAR_EQUIPO, PRODUCTO, versionImagen } from '@/lib/portada';

export function generateImageMetadata() {
  return [{ id: versionImagen(), alt: `${TITULAR_EQUIPO} ${PRODUCTO}`, size: OG_SIZE, contentType: 'image/png' }];
}

export default function Image() {
  return ogCard({ eyebrow: 'Ventas · Arquitectura e Ingeniería de Datos · Marketing', title: TITULAR_EQUIPO, footer: PRODUCTO });
}

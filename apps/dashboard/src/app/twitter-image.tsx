import { ogCard, OG_SIZE } from '@/lib/og';
import { TITULAR_EQUIPO, PRODUCTO, versionImagen } from '@/lib/portada';

export function generateImageMetadata() {
  return [{ id: versionImagen(), alt: `${TITULAR_EQUIPO} ${PRODUCTO}`, size: OG_SIZE, contentType: 'image/png' }];
}

export default function Image() {
  return ogCard({ eyebrow: 'Ventas · Infraestructura de datos · Marketing', title: TITULAR_EQUIPO.replace('tus datos y tu marca', 'tus\u00a0datos y\u00a0tu\u00a0marca'), footer: PRODUCTO });
}

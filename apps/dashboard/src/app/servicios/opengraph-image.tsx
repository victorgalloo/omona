import { ogCard, OG_SIZE } from '@/lib/og';
import { SERVICIOS_DESC, TITULAR_EQUIPO, versionImagen } from '@/lib/portada';

export function generateImageMetadata() {
  return [{ id: versionImagen(), alt: SERVICIOS_DESC, size: OG_SIZE, contentType: 'image/png' }];
}

export default function Image() {
  return ogCard({ eyebrow: 'Más servicios', title: TITULAR_EQUIPO });
}

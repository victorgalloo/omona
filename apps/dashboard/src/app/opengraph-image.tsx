import { ogCard, OG_SIZE } from '@/lib/og';
import { PORTADA_DESC, TAMBIEN, TITULAR_SEG, versionImagen } from '@/lib/portada';

export function generateImageMetadata() {
  return [{ id: versionImagen(), alt: PORTADA_DESC, size: OG_SIZE, contentType: 'image/png' }];
}

export default function Image() {
  return ogCard({ eyebrow: 'Ciberseguridad · Ventas · Datos · Marketing', title: TITULAR_SEG.join(' ').replace(/(te|SOC|ISO|e) /g, '$1\u00a0'), footer: TAMBIEN });
}

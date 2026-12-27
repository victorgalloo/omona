import { ogCard, OG_SIZE } from '@/lib/og';
import { NORMAS_DESC, TITULAR_SEG, versionImagen } from '@/lib/portada';

export function generateImageMetadata() {
  return [{ id: versionImagen(), alt: NORMAS_DESC, size: OG_SIZE, contentType: 'image/png' }];
}

export default function Image() {
  return ogCard({ eyebrow: 'Ciberseguridad', title: TITULAR_SEG.replace(/(SOC|ISO|e) /g, '$1\u00a0') });
}

import { ogCard, OG_SIZE } from '@/lib/og';
import { PENTEST } from '@/lib/pentest';
import { PORTADA_DESC, versionImagen } from '@/lib/portada';

export function generateImageMetadata() {
  return [{ id: versionImagen(), alt: PORTADA_DESC, size: OG_SIZE, contentType: 'image/png' }];
}

export default function Image() {
  return ogCard({ eyebrow: PENTEST.pregunta, title: PENTEST.titular.join(' ') });
}

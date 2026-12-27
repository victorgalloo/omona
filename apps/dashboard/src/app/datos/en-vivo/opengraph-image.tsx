import { metadatosImagen, ogCard } from '@/lib/og';

export const generateImageMetadata = metadatosImagen;
export default function Image() {
  return ogCard({ eyebrow: 'Datos MX · En vivo', title: 'El mundo, en este momento', footer: 'Aviones, barcos y sismos en un globo · omona.tech' });
}

import { metadatosImagen, ogCard } from '@/lib/og';

export const generateImageMetadata = metadatosImagen;
export default function Image() {
  return ogCard({ eyebrow: 'Datos MX · Guanajuato', title: 'Así está tu municipio', footer: 'Negocios, empleo, remesas, pobreza y más, con fuente y fecha · omona.tech' });
}

import { metadatosImagen, ogCard } from '@/lib/og';
import { ESTADOS } from '@/lib/mapaMunicipalDatos';

/** Una imagen por estado: la comparten su página y la de cada uno de sus municipios. */
export const generateImageMetadata = metadatosImagen;
export default function Image({ params: p }: { params: { estado: string } }) {
  return ogCard({ eyebrow: `Datos MX · ${ESTADOS[p.estado]?.estado.n ?? 'México'}`, title: 'Así está tu municipio', footer: 'Negocios, empleo, remesas, pobreza y más, con fuente y fecha · omona.tech' });
}

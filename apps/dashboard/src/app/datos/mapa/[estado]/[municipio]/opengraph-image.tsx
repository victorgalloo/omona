import { metadatosImagen, ogCard } from '@/lib/og';
import { nombreCompleto } from '@/lib/mapaMunicipal';
import { ESTADOS } from '@/lib/mapaMunicipalDatos';

export const generateImageMetadata = metadatosImagen;
export default function Image({ params: p }: { params: { estado: string; municipio: string } }) {
  const d = ESTADOS[p.estado], m = d?.municipios.find((x) => x.s === p.municipio);
  return ogCard({ eyebrow: 'Datos MX · así está tu municipio', title: d && m ? nombreCompleto(d, m) : 'Así está tu municipio', footer: 'Negocios, empleo, remesas, pobreza y más, con fuente y fecha · omona.tech' });
}

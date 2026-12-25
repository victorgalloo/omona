import { MapaPagina, mapaMetadata } from '@/components/site/MapaPagina';
import { ESTADOS } from '@/lib/mapaMunicipalDatos';

export const dynamic = 'force-static';
export const metadata = mapaMetadata(ESTADOS.guanajuato);

export default function Page() {
  return <MapaPagina d={ESTADOS.guanajuato} />;
}

import { AgenteAnunciosPage, agenteAnunciosMetadata } from '@/components/site/AgenteAnuncios';

export const dynamic = 'force-static';
export const metadata = agenteAnunciosMetadata('es');

export default function Page() {
  return <AgenteAnunciosPage lang="es" />;
}

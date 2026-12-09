import { InformeAnunciosPage, informeAnunciosMetadata } from '@/components/site/InformeAnuncios';

export const dynamic = 'force-static';
export const metadata = informeAnunciosMetadata('es');

export default function Page() {
  return <InformeAnunciosPage lang="es" />;
}

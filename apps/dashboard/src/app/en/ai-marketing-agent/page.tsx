import { AgenteAnunciosPage, agenteAnunciosMetadata } from '@/components/site/AgenteAnuncios';

export const dynamic = 'force-static';
export const metadata = agenteAnunciosMetadata('en');

export default function Page() {
  return <AgenteAnunciosPage lang="en" />;
}

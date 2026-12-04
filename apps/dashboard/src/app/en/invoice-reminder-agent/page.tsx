import { AgenteCobranzaPage, agenteCobranzaMetadata } from '@/components/site/AgenteCobranza';

export const dynamic = 'force-static';
export const metadata = agenteCobranzaMetadata('en');

export default function Page() {
  return <AgenteCobranzaPage lang="en" />;
}

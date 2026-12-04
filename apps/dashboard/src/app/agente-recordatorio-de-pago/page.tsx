import { AgenteCobranzaPage, agenteCobranzaMetadata } from '@/components/site/AgenteCobranza';

export const dynamic = 'force-static';
export const metadata = agenteCobranzaMetadata('es');

export default function Page() {
  return <AgenteCobranzaPage lang="es" />;
}

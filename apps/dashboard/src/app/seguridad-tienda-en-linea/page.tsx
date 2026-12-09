import { VigilanciaTiendaPage, vigilanciaTiendaMetadata } from '@/components/site/VigilanciaTienda';

export const dynamic = 'force-static';
export const metadata = vigilanciaTiendaMetadata('es');

export default function Page() {
  return <VigilanciaTiendaPage lang="es" />;
}

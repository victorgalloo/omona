import { AgenteMantenimientoPage, agenteMantenimientoMetadata } from '@/components/site/AgenteMantenimiento';

export const dynamic = 'force-static';
export const metadata = agenteMantenimientoMetadata('es');

export default function Page() {
  return <AgenteMantenimientoPage lang="es" />;
}

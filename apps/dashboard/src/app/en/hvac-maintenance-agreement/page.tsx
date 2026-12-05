import { AgenteMantenimientoPage, agenteMantenimientoMetadata } from '@/components/site/AgenteMantenimiento';

export const dynamic = 'force-static';
export const metadata = agenteMantenimientoMetadata('en');

export default function Page() {
  return <AgenteMantenimientoPage lang="en" />;
}

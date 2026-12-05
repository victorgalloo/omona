import { CambioDireccionPage, cambioDireccionMetadata } from '@/components/site/CambioDireccion';

export const dynamic = 'force-static';
export const metadata = cambioDireccionMetadata('es');

export default function Page() {
  return <CambioDireccionPage lang="es" />;
}

import { PerfilSuspendidoPage, perfilSuspendidoMetadata } from '@/components/site/PerfilSuspendido';

export const dynamic = 'force-static';
export const metadata = perfilSuspendidoMetadata('es');

export default function Page() {
  return <PerfilSuspendidoPage lang="es" />;
}

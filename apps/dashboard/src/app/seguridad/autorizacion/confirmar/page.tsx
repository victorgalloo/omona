import { ConfirmarPage, confirmarMetadata } from '@/components/site/Autorizacion';

export const dynamic = 'force-static';
export const metadata = confirmarMetadata('es');

export default function Page() {
  return <ConfirmarPage lang="es" />;
}

import { AutorizacionPage, autorizacionMetadata } from '@/components/site/Autorizacion';

export const dynamic = 'force-static';
export const metadata = autorizacionMetadata('es');

export default function Page() {
  return <AutorizacionPage lang="es" />;
}

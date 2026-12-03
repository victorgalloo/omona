import { VerificacionGooglePage, verificacionGoogleMetadata } from '@/components/site/VerificacionGoogle';

export const dynamic = 'force-static';
export const metadata = verificacionGoogleMetadata('es');

export default function Page() {
  return <VerificacionGooglePage lang="es" />;
}

import { ResenaGooglePage, resenaGoogleMetadata } from '@/components/site/ResenaGoogle';

export const dynamic = 'force-static';
export const metadata = resenaGoogleMetadata('es');

export default function Page() {
  return <ResenaGooglePage lang="es" />;
}

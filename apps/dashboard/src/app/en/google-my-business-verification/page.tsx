import { VerificacionGooglePage, verificacionGoogleMetadata } from '@/components/site/VerificacionGoogle';

export const dynamic = 'force-static';
export const metadata = verificacionGoogleMetadata('en');

export default function Page() {
  return <VerificacionGooglePage lang="en" />;
}

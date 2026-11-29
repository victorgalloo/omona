import { VerificadorSpfPage, verificadorSpfMetadata } from '@/components/site/VerificadorSpf';

export const dynamic = 'force-static';
export const metadata = verificadorSpfMetadata('en');

export default function Page() {
  return <VerificadorSpfPage lang="en" />;
}

import { SaludoBuzonPage, saludoBuzonMetadata } from '@/components/site/SaludoBuzon';

export const dynamic = 'force-static';
export const metadata = saludoBuzonMetadata('en');

export default function Page() {
  return <SaludoBuzonPage lang="en" />;
}

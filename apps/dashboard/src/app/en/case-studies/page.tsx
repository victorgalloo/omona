import { CasosIndicePage, casosIndiceMetadata } from '@/components/site/CasoSuperLeads';

export const dynamic = 'force-static';
export const metadata = casosIndiceMetadata('en');

export default function Page() {
  return <CasosIndicePage lang="en" />;
}

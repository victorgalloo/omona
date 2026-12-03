import { CasoSuperLeadsPage, casoMetadata } from '@/components/site/CasoSuperLeads';

export const dynamic = 'force-static';
export const metadata = casoMetadata('en');

export default function Page() {
  return <CasoSuperLeadsPage lang="en" />;
}

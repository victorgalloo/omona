import { PlanMarketingPage, planMarketingMetadata } from '@/components/site/PlanMarketing';

export const dynamic = 'force-static';
export const metadata = planMarketingMetadata('es');

export default function Page() {
  return <PlanMarketingPage lang="es" />;
}

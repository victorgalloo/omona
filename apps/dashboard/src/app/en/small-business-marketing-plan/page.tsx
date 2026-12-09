import { PlanMarketingPage, planMarketingMetadata } from '@/components/site/PlanMarketing';

export const dynamic = 'force-static';
export const metadata = planMarketingMetadata('en');

export default function Page() {
  return <PlanMarketingPage lang="en" />;
}

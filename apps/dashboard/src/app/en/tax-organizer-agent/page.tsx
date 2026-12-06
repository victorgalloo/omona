import { AgenteTaxesPage, agenteTaxesMetadata } from '@/components/site/AgenteTaxes';

export const dynamic = 'force-static';
export const metadata = agenteTaxesMetadata('en');

export default function Page() {
  return <AgenteTaxesPage lang="en" />;
}

import { AgenteTaxesPage, agenteTaxesMetadata } from '@/components/site/AgenteTaxes';

export const dynamic = 'force-static';
export const metadata = agenteTaxesMetadata('es');

export default function Page() {
  return <AgenteTaxesPage lang="es" />;
}

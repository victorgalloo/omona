import { AgenteLimpiezaPage, agenteLimpiezaMetadata } from '@/components/site/AgenteLimpieza';

export const dynamic = 'force-static';
export const metadata = agenteLimpiezaMetadata('en');

export default function Page() {
  return <AgenteLimpiezaPage lang="en" />;
}

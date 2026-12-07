import { AgenteLimpiezaPage, agenteLimpiezaMetadata } from '@/components/site/AgenteLimpieza';

export const dynamic = 'force-static';
export const metadata = agenteLimpiezaMetadata('es');

export default function Page() {
  return <AgenteLimpiezaPage lang="es" />;
}

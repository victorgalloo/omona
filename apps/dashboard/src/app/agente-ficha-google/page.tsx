import { AgenteFichaPage, agenteFichaMetadata } from '@/components/site/AgenteFicha';

export const dynamic = 'force-static';
export const metadata = agenteFichaMetadata('es');

export default function Page() {
  return <AgenteFichaPage lang="es" />;
}

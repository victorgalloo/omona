import { AgentesPage, agentesMetadata } from '@/components/site/Agentes';

export const dynamic = 'force-static';
export const metadata = agentesMetadata('es');

export default function Page() {
  return <AgentesPage lang="es" />;
}

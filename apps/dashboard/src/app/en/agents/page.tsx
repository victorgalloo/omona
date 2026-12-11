import { AgentesPage, agentesMetadata } from '@/components/site/Agentes';

export const dynamic = 'force-static';
export const metadata = agentesMetadata('en');

export default function Page() {
  return <AgentesPage lang="en" />;
}

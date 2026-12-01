import { AgenteSeguimientoPage, agenteSeguimientoMetadata } from '@/components/site/AgenteSeguimiento';

export const dynamic = 'force-static';
export const metadata = agenteSeguimientoMetadata('en');

export default function Page() {
  return <AgenteSeguimientoPage lang="en" />;
}

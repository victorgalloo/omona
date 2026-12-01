import { AgenteSeguimientoPage, agenteSeguimientoMetadata } from '@/components/site/AgenteSeguimiento';

export const dynamic = 'force-static';
export const metadata = agenteSeguimientoMetadata('es');

export default function Page() {
  return <AgenteSeguimientoPage lang="es" />;
}

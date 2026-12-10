import { DESCRIPCION_SERVIDOR, HERRAMIENTAS, OPENAPI_URL, SERVER_CARD_URL, SKILL_NOMBRE, SKILL_URL } from '@/lib/agentes';
import { BASE } from '@/lib/entidad';

/**
 * Manifiesto ARD / AI Catalog (`/.well-known/ai-catalog.json`): lista el servidor MCP, la
 * descripción OpenAPI y la habilidad de los verificadores. Todo lo listado existe y responde.
 */
export const dynamic = 'force-static';

const CONSULTAS = HERRAMIENTAS.flatMap((h) => h.consultas.slice(0, 2));

export function GET() {
  const catalogo = {
    specVersion: '1.0',
    host: { displayName: 'Omona', identifier: 'did:web:omona.tech', url: BASE },
    entries: [
      {
        identifier: 'urn:air:omona.tech:mcp:checkers',
        displayName: 'Omona free checkers (MCP server)',
        description: DESCRIPCION_SERVIDOR,
        type: 'application/mcp-server-card+json',
        url: SERVER_CARD_URL,
        representativeQueries: CONSULTAS.slice(0, 5),
      },
      {
        identifier: 'urn:air:omona.tech:api:checkers',
        displayName: 'Omona free checkers (HTTP API, OpenAPI 3.1)',
        description: DESCRIPCION_SERVIDOR,
        type: 'application/vnd.oai.openapi+json',
        url: OPENAPI_URL,
        representativeQueries: CONSULTAS.slice(1, 5),
      },
      {
        identifier: `urn:air:omona.tech:skill:${SKILL_NOMBRE}`,
        displayName: 'How to use the Omona free checkers (Agent Skill)',
        description: 'Agent Skill (SKILL.md) that explains when and how to call the three checkers over MCP or HTTP, their limits and how to read the results.',
        type: 'text/markdown',
        url: SKILL_URL,
        representativeQueries: ['how do I check an SPF record with an MCP tool', 'free API to grade security headers', 'check if AI crawlers can read my website'],
      },
    ],
  };
  return new Response(JSON.stringify(catalogo, null, 2), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
  });
}

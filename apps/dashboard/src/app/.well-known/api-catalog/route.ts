import { MCP_URL, OPENAPI_URL, SERVER_CARD_URL, SKILL_URL } from '@/lib/agentes';
import { BASE } from '@/lib/entidad';

/**
 * Catálogo de API (RFC 9727): `application/linkset+json` (RFC 9264) con la API pública de los
 * verificadores (descrita en /openapi.json) y el servidor MCP (descrito en su ficha).
 */
export const dynamic = 'force-static';

const TIPO = 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"';
const LINK = `<${BASE}/.well-known/api-catalog>; rel="api-catalog"`;

function catalogo() {
  return {
    linkset: [
      {
        anchor: `${BASE}/api/`,
        'service-desc': [{ href: OPENAPI_URL, type: 'application/vnd.oai.openapi+json' }],
        'service-doc': [{ href: SKILL_URL, type: 'text/markdown' }],
      },
      {
        anchor: MCP_URL,
        'service-desc': [{ href: SERVER_CARD_URL, type: 'application/mcp-server-card+json' }],
        'service-doc': [{ href: SKILL_URL, type: 'text/markdown' }],
      },
    ],
  };
}

export function GET() {
  return new Response(JSON.stringify(catalogo(), null, 2), {
    headers: { 'Content-Type': TIPO, Link: LINK, 'Access-Control-Allow-Origin': '*' },
  });
}

export function HEAD() {
  return new Response(null, { headers: { 'Content-Type': TIPO, Link: LINK, 'Access-Control-Allow-Origin': '*' } });
}

import { MCP_URL, OPENAPI_URL, SERVER_CARD_URL } from '@/lib/agentes';
import { oir } from '@/lib/oido';

/**
 * `/.well-known/agent-card.json`: aquí buscan su tarjeta los agentes A2A (Agent2Agent). Omona no habla A2A (no hay
 * `message/send` que atender) y publicar una tarjeta que promete un punto que no existe sería mentir.
 * Se contesta 404 con a dónde ir (MCP y OpenAPI) y el oído anota quién preguntó: si llegan muchos,
 * es la señal para abrir un punto A2A de verdad (11-dic-2026).
 */
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  await oir(req, { canal: 'descubrimiento', metodo: 'GET', herramienta: '/.well-known/agent-card.json', resultado: 'no-existe', error: 'a2a-sin-tarjeta' });
  return Response.json(
    {
      error: 'No A2A agent card here: Omona does not speak A2A yet. Use the MCP server or the HTTP API. · Omona aún no habla A2A: usa el servidor MCP o la API.',
      mcp: MCP_URL,
      server_card: SERVER_CARD_URL,
      openapi: OPENAPI_URL,
    },
    { status: 404, headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } },
  );
}

import { fichaServidor } from '@/lib/agentes';
import { oir } from '@/lib/oido';

/**
 * `/.well-known/mcp.json`: la ruta de la primera propuesta de fichas de servidor MCP (SEP-1649). La
 * vigente es `/.well-known/mcp/server-card.json` (SEP-2127), pero hay clientes y registros que todavía
 * piden esta: se sirve la misma ficha y el oído anota quién la pidió (11-dic-2026).
 */
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  await oir(req, { canal: 'descubrimiento', metodo: 'GET', herramienta: '/.well-known/mcp.json', resultado: 'ok' });
  return new Response(JSON.stringify(fichaServidor(), null, 2), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=300' },
  });
}

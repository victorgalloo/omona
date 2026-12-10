import { fichaServidor } from '@/lib/agentes';

/** Ficha del servidor MCP en la ubicación que reserva SEP-2127 (`<url del servidor>/server-card`). */
export const dynamic = 'force-dynamic';

export function GET(req: Request) {
  const pide = (req.headers.get('accept') || '').includes('application/mcp-server-card+json');
  return new Response(JSON.stringify(fichaServidor(), null, 2), {
    headers: {
      'Content-Type': pide ? 'application/mcp-server-card+json' : 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
      Vary: 'Accept',
    },
  });
}

import { fichaServidor } from '@/lib/agentes';

/** Ficha del servidor MCP en la ruta conocida que leen los verificadores de preparación para agentes. */
export const dynamic = 'force-static';

export function GET() {
  return new Response(JSON.stringify(fichaServidor(), null, 2), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
  });
}

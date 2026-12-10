import { POST as cabeceras } from '@/app/api/cabeceras/route';
import { POST as spf } from '@/app/api/spf/route';
import { POST as visibilidad } from '@/app/api/visibilidad/route';
import { DESCRIPCION_SERVIDOR, HERRAMIENTAS, SERVIDOR, SKILL_URL, VERSIONES_MCP, herramientasMcp } from '@/lib/agentes';
import { BASE } from '@/lib/entidad';
import { cabecerasIp, frenar } from '@/lib/freno';

/**
 * Servidor MCP de omona.tech (10-dic-2026): Streamable HTTP, sin estado y de solo lectura.
 * Métodos: initialize, notifications/*, ping, tools/list y tools/call. Cada herramienta llama
 * al MISMO manejador POST de su verificador en `app/api/` (misma lógica, mismo freno por IP),
 * así que no hay dos versiones del cálculo. Sin sesiones, sin SSE, sin escribir nada; no toca
 * `/api/interes` ni la analítica del navegador (`tool_use`/`generate_lead` solo los dispara
 * el envoltorio de `fetch` en la página).
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const MANEJADOR: Record<string, (req: Request) => Promise<Response>> = {
  check_spf_record: spf,
  check_security_headers: cabeceras,
  check_ai_visibility: visibilidad,
};

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, Mcp-Protocol-Version',
};

type Id = string | number | null;
type Mensaje = { jsonrpc?: string; id?: Id; method?: string; params?: Record<string, unknown> };

const ok = (id: Id, result: unknown) => ({ jsonrpc: '2.0', id, result });
const fallo = (id: Id, code: number, message: string) => ({ jsonrpc: '2.0', id, error: { code, message } });

async function llamar(req: Request, nombre: string, args: Record<string, unknown>) {
  const h = MANEJADOR[nombre];
  if (!h) return null;
  const domain = typeof args.domain === 'string' ? args.domain : '';
  const lang = args.lang === 'es' ? 'es' : 'en';
  const def = HERRAMIENTAS.find((x) => x.nombre === nombre)!;
  const interna = new Request(`${BASE}${def.ruta}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...cabecerasIp(req) },
    body: JSON.stringify({ dominio: domain, lang }),
  });
  const r = await h(interna);
  const datos = (await r.json().catch(() => ({ error: `HTTP ${r.status}` }))) as Record<string, unknown>;
  if (!r.ok || datos.error) {
    return { content: [{ type: 'text', text: String(datos.error ?? `HTTP ${r.status}`) }], isError: true };
  }
  const { markdown, ...resto } = datos;
  return {
    content: [{ type: 'text', text: typeof markdown === 'string' ? markdown : JSON.stringify(resto) }],
    structuredContent: resto,
    isError: false,
  };
}

async function atender(req: Request, m: Mensaje): Promise<object | null> {
  const id = m.id ?? null;
  const esNotificacion = m.id === undefined;
  if (!m || m.jsonrpc !== '2.0' || typeof m.method !== 'string') return fallo(id, -32600, 'Invalid Request');
  if (esNotificacion) return null; // notifications/initialized, notifications/cancelled…
  const p = m.params ?? {};
  switch (m.method) {
    case 'initialize': {
      const pedida = typeof p.protocolVersion === 'string' ? p.protocolVersion : '';
      return ok(id, {
        protocolVersion: VERSIONES_MCP.includes(pedida) ? pedida : VERSIONES_MCP[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: SERVIDOR.name, title: SERVIDOR.title, version: SERVIDOR.version, websiteUrl: BASE },
        instructions: `${DESCRIPCION_SERVIDOR} Usage guide: ${SKILL_URL}. Rate limit: 20 calls per minute per IP for each tool.`,
      });
    }
    case 'ping':
      return ok(id, {});
    case 'tools/list':
      return ok(id, { tools: herramientasMcp() });
    case 'tools/call': {
      const nombre = typeof p.name === 'string' ? p.name : '';
      const args = (p.arguments && typeof p.arguments === 'object' ? p.arguments : {}) as Record<string, unknown>;
      if (!MANEJADOR[nombre]) return fallo(id, -32602, `Unknown tool: ${nombre}`);
      if (typeof args.domain !== 'string' || !args.domain.trim()) return fallo(id, -32602, 'Missing required argument: domain');
      try {
        return ok(id, await llamar(req, nombre, args));
      } catch (e) {
        return ok(id, { content: [{ type: 'text', text: String((e as Error)?.message || e) }], isError: true });
      }
    }
    case 'resources/list':
      return ok(id, { resources: [] });
    case 'prompts/list':
      return ok(id, { prompts: [] });
    default:
      return fallo(id, -32601, `Method not found: ${m.method}`);
  }
}

export async function POST(req: Request) {
  const frenado = frenar(req, 'mcp', 60);
  if (frenado) return new Response(frenado.body, { status: 429, headers: { ...CORS, 'Content-Type': 'application/json', 'Retry-After': frenado.headers.get('Retry-After') ?? '60' } });
  let cuerpo: unknown;
  try {
    cuerpo = await req.json();
  } catch {
    return Response.json(fallo(null, -32700, 'Parse error'), { status: 400, headers: CORS });
  }
  if (Array.isArray(cuerpo)) {
    if (!cuerpo.length || cuerpo.length > 10) return Response.json(fallo(null, -32600, 'Invalid Request'), { status: 400, headers: CORS });
    const res = (await Promise.all(cuerpo.map((m) => atender(req, m as Mensaje)))).filter(Boolean);
    return res.length ? Response.json(res, { headers: CORS }) : new Response(null, { status: 202, headers: CORS });
  }
  const res = await atender(req, cuerpo as Mensaje);
  return res ? Response.json(res, { headers: CORS }) : new Response(null, { status: 202, headers: CORS });
}

/** Sin flujo SSE: el transporte permite responder 405 al GET. */
export function GET() {
  return new Response(JSON.stringify({ error: 'This MCP endpoint accepts JSON-RPC over POST (Streamable HTTP, stateless, no SSE stream). Server card: https://omona.tech/mcp/server-card' }), {
    status: 405,
    headers: { ...CORS, Allow: 'POST, OPTIONS', 'Content-Type': 'application/json' },
  });
}

/** Sin sesiones: no hay nada que cerrar. */
export function DELETE() {
  return new Response(null, { status: 405, headers: { ...CORS, Allow: 'POST, OPTIONS' } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

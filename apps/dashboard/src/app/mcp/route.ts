import { POST as cabeceras } from '@/app/api/cabeceras/route';
import { POST as spf } from '@/app/api/spf/route';
import { POST as suplantacion } from '@/app/api/suplantacion/route';
import { POST as visibilidad } from '@/app/api/visibilidad/route';
import { AGENTES_URL, DESCRIPCION_SERVIDOR, HERRAMIENTAS, SERVIDOR, SKILL_URL, VERSIONES_MCP, herramientasMcp } from '@/lib/agentes';
import { dominioDe, esEducacion } from '@/lib/candados';
import { decidir, textoDecision } from '@/lib/decision';
import { BASE } from '@/lib/entidad';
import { cabecerasIp, frenar } from '@/lib/freno';
import { oir, type EventoAgente } from '@/lib/oido';

/**
 * Servidor MCP de omona.tech (10-dic-2026): Streamable HTTP, sin estado y de solo lectura.
 * Métodos: initialize, notifications/*, ping, tools/list y tools/call. Cada herramienta llama
 * al MISMO manejador POST de su verificador en `app/api/` (misma lógica, mismo freno por IP),
 * así que no hay dos versiones del cálculo. Sin sesiones, sin SSE, sin escribir nada; no toca
 * `/api/interes` ni la analítica del navegador (`tool_use`/`generate_lead` solo los dispara
 * el envoltorio de `fetch` en la página).
 *
 * 11-dic-2026 (puerta para agentes): acepta `domain` o `dominio`; por omisión contesta CORTO para que el
 * agente decida (lib/decision.ts: veredicto, 3 hallazgos, qué hacer, liga humana) y `detail: "full"`
 * devuelve el informe entero; rechaza educación también fuera de `.edu` (lib/candados.ts); cuarta
 * herramienta `check_email_spoofing`; y cada mensaje deja un evento en el oído (lib/oido.ts) con la
 * herramienta, el cliente declarado y el fallo, sin IP ni dominio completo.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const MANEJADOR: Record<string, (req: Request) => Promise<Response>> = {
  check_spf_record: spf,
  check_security_headers: cabeceras,
  check_ai_visibility: visibilidad,
  check_email_spoofing: suplantacion,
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

type Llamada = { resultado: object; evento: Omit<EventoAgente, 'canal' | 'metodo'> };

async function llamar(req: Request, nombre: string, args: Record<string, unknown>): Promise<Llamada> {
  const h = MANEJADOR[nombre];
  const lang = args.lang === 'es' ? 'es' : 'en';
  const L = (es: string, en: string) => (lang === 'es' ? es : en);
  const crudo = typeof args.domain === 'string' && args.domain.trim() ? args.domain : typeof args.dominio === 'string' ? args.dominio : '';
  const domain = dominioDe(crudo);
  const argumentos = Object.keys(args).slice(0, 8);
  const err = (text: string, error: string, resultado: EventoAgente['resultado'] = 'rechazado'): Llamada => ({
    resultado: { content: [{ type: 'text', text }], isError: true },
    evento: { herramienta: nombre, resultado, error, dominio: domain, argumentos },
  });
  if (!domain) return err(L('Falta el dominio: manda `domain` o `dominio` (ej. empresa.mx; también vale una URL o un correo).', 'Missing domain: send `domain` or `dominio` (e.g. example.com; a URL or an email address also works).'), crudo ? 'dominio-invalido' : 'argumento-faltante');
  if (esEducacion(domain)) return err(L('Omona no revisa dominios de educación, gobierno ni internos.', 'Omona does not check education, government or internal domains.'), 'excluido-educacion');
  const def = HERRAMIENTAS.find((x) => x.nombre === nombre)!;
  const interna = new Request(`${BASE}${def.ruta}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-omona-canal': 'mcp', ...cabecerasIp(req) },
    body: JSON.stringify({ dominio: domain, lang }),
  });
  const t0 = Date.now();
  const r = await h(interna);
  const ms = Date.now() - t0;
  const datos = (await r.json().catch(() => ({ error: `HTTP ${r.status}` }))) as Record<string, unknown>;
  if (!r.ok || datos.error) {
    const res = err(String(datos.error ?? `HTTP ${r.status}`), `http-${r.status}`, r.status === 429 ? 'frenado' : r.status >= 500 ? 'error' : 'rechazado');
    res.evento.ms = ms;
    return res;
  }
  const { markdown, ...resto } = datos;
  // `ref=agente`: la persona que llega desde la respuesta de un agente se puede contar (hipótesis H4).
  const decision = decidir(nombre, resto, lang, `${def.pagina[lang]}?ref=agente`);
  const completo = args.detail === 'full';
  return {
    resultado: {
      content: [{ type: 'text', text: completo && typeof markdown === 'string' ? markdown : textoDecision(decision, lang) }],
      structuredContent: completo ? { decision, report: resto } : decision,
      isError: false,
    },
    evento: { herramienta: nombre, resultado: 'ok', veredicto: decision.verdict, dominio: domain, ms, argumentos },
  };
}

type Respuesta = { cuerpo: object | null; evento: EventoAgente };

async function atender(req: Request, m: Mensaje): Promise<Respuesta> {
  const id = m?.id ?? null;
  const metodo = typeof m?.method === 'string' ? m.method.slice(0, 60) : '?';
  const ev = (resultado: EventoAgente['resultado'], extra: Partial<EventoAgente> = {}): EventoAgente => ({ canal: 'mcp', metodo, resultado, ...extra });
  if (!m || m.jsonrpc !== '2.0' || typeof m.method !== 'string') return { cuerpo: fallo(id, -32600, 'Invalid Request'), evento: ev('rechazado', { error: 'jsonrpc-invalido' }) };
  if (m.id === undefined) return { cuerpo: null, evento: ev('ok') }; // notifications/initialized, notifications/cancelled…
  const p = m.params ?? {};
  switch (m.method) {
    case 'initialize': {
      const pedida = typeof p.protocolVersion === 'string' ? p.protocolVersion : '';
      const ci = (p.clientInfo && typeof p.clientInfo === 'object' ? p.clientInfo : {}) as Record<string, unknown>;
      const cliente = `${String(ci.name ?? '?').slice(0, 60)}/${String(ci.version ?? '?').slice(0, 30)}`;
      return {
        cuerpo: ok(id, {
          protocolVersion: VERSIONES_MCP.includes(pedida) ? pedida : VERSIONES_MCP[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: SERVIDOR.name, title: SERVIDOR.title, version: SERVIDOR.version, websiteUrl: BASE },
          instructions: `${DESCRIPCION_SERVIDOR} Usage guide: ${SKILL_URL}. Setup for Claude, ChatGPT and Cursor: ${AGENTES_URL.en}. Rate limit: 20 calls per minute per IP for each tool.`,
        }),
        evento: ev('ok', { clienteDeclarado: cliente, argumentos: pedida ? [`protocolVersion=${pedida.slice(0, 20)}`] : undefined }),
      };
    }
    case 'ping':
      return { cuerpo: ok(id, {}), evento: ev('ok') };
    case 'tools/list':
      return { cuerpo: ok(id, { tools: herramientasMcp() }), evento: ev('ok') };
    case 'tools/call': {
      const nombre = typeof p.name === 'string' ? p.name : '';
      const args = (p.arguments && typeof p.arguments === 'object' ? p.arguments : {}) as Record<string, unknown>;
      if (!MANEJADOR[nombre]) return { cuerpo: fallo(id, -32602, `Unknown tool: ${nombre}. Tools: ${Object.keys(MANEJADOR).join(', ')}`), evento: ev('no-existe', { herramienta: nombre.slice(0, 80), error: 'herramienta-desconocida' }) };
      try {
        const r = await llamar(req, nombre, args);
        return { cuerpo: ok(id, r.resultado), evento: { canal: 'mcp', metodo, ...r.evento } };
      } catch (e) {
        return { cuerpo: ok(id, { content: [{ type: 'text', text: String((e as Error)?.message || e) }], isError: true }), evento: ev('error', { herramienta: nombre, error: 'excepcion' }) };
      }
    }
    case 'resources/list':
      return { cuerpo: ok(id, { resources: [] }), evento: ev('ok') };
    case 'prompts/list':
      return { cuerpo: ok(id, { prompts: [] }), evento: ev('ok') };
    default:
      return { cuerpo: fallo(id, -32601, `Method not found: ${m.method}`), evento: ev('no-existe', { error: 'metodo-desconocido' }) };
  }
}

export async function POST(req: Request) {
  const frenado = frenar(req, 'mcp', 60);
  if (frenado) {
    await oir(req, { canal: 'mcp', metodo: 'POST', resultado: 'frenado', error: 'http-429' });
    return new Response(frenado.body, { status: 429, headers: { ...CORS, 'Content-Type': 'application/json', 'Retry-After': frenado.headers.get('Retry-After') ?? '60' } });
  }
  let cuerpo: unknown;
  try {
    cuerpo = await req.json();
  } catch {
    await oir(req, { canal: 'mcp', metodo: 'POST', resultado: 'rechazado', error: 'json-invalido' });
    return Response.json(fallo(null, -32700, 'Parse error'), { status: 400, headers: CORS });
  }
  if (Array.isArray(cuerpo)) {
    if (!cuerpo.length || cuerpo.length > 10) {
      await oir(req, { canal: 'mcp', metodo: 'batch', resultado: 'rechazado', error: 'lote-invalido' });
      return Response.json(fallo(null, -32600, 'Invalid Request'), { status: 400, headers: CORS });
    }
    const rs = await Promise.all(cuerpo.map((m) => atender(req, m as Mensaje)));
    await Promise.all(rs.map((r) => oir(req, r.evento)));
    const res = rs.map((r) => r.cuerpo).filter(Boolean);
    return res.length ? Response.json(res, { headers: CORS }) : new Response(null, { status: 202, headers: CORS });
  }
  const r = await atender(req, cuerpo as Mensaje);
  await oir(req, r.evento);
  return r.cuerpo ? Response.json(r.cuerpo, { headers: CORS }) : new Response(null, { status: 202, headers: CORS });
}

/** Sin flujo SSE: el transporte permite responder 405 al GET. */
export async function GET(req: Request) {
  // Un cliente que abre el flujo SSE (transporte viejo o Streamable HTTP con GET) cae aquí: el oído lo anota.
  await oir(req, { canal: 'mcp', metodo: 'GET', resultado: 'no-existe', error: 'http-405-sse' });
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

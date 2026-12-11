/**
 * Oído de la puerta para agentes (11-dic-2026): cada llamada que llega por MCP, por la API pública
 * o a una ruta de descubrimiento queda como UNA línea de evento. Es lo que lee el vigía «Casa» de
 * Sentidos: qué herramientas piden los agentes, qué cliente dicen ser y qué no supimos contestar.
 *
 * Qué NO se guarda: IP, correo, ni el dominio completo. Del dominio solo queda el TLD (`.mx`, `.com`)
 * y una huella corta (SHA-256, 10 caracteres) para contar repeticiones sin saber cuál es.
 *
 * A dónde va:
 *  1. Siempre: `console.log` de una línea `[oido-agente] {json}` → registros de ejecución de Vercel
 *     (se leen en el panel o con un drenaje de registros).
 *  2. Si existe la variable `OIDO_AGENTES_URL` (sin ella no se manda nada): POST del mismo evento al
 *     Worker que lo guarda (borrador del endpoint en ~/.hermes/omona/para-agentes/oido/). Tope de
 *     1.5 s y nunca rompe la respuesta al agente.
 */
import { createHash } from 'node:crypto';

export type EventoAgente = {
  canal: 'mcp' | 'api' | 'descubrimiento';
  /** Método JSON-RPC (`tools/call`, `initialize`…), o el verbo HTTP en API y descubrimiento. */
  metodo: string;
  /** Herramienta MCP o ruta pedida (`check_spf_record`, `/api/spf`, `/.well-known/agent.json`). */
  herramienta?: string;
  resultado: 'ok' | 'error' | 'rechazado' | 'frenado' | 'no-existe';
  /** Código corto del fallo (`argumento-faltante`, `metodo-desconocido`, HTTP 422…). */
  error?: string;
  /** Veredicto que se le dio al agente (pass / warn / fail): qué tan seguido el dominio sale mal. */
  veredicto?: string;
  dominio?: string | null;
  /** Nombre y versión que declara el cliente MCP en `initialize` (clientInfo). */
  clienteDeclarado?: string;
  ms?: number;
  argumentos?: string[];
};

const RE_FAMILIA: [RegExp, string][] = [
  [/claude-user|claude-code|anthropic|claudebot|claude/i, 'anthropic'],
  [/chatgpt|openai|gptbot|oai-searchbot/i, 'openai'],
  [/perplexity/i, 'perplexity'],
  [/cursor/i, 'cursor'],
  [/google|gemini/i, 'google'],
  [/mcp-remote|modelcontextprotocol|mcp-inspector|mcp\//i, 'mcp-sdk'],
  [/python-httpx|python-requests|aiohttp|python/i, 'python'],
  [/node-fetch|undici|axios|node/i, 'node'],
  [/curl|wget|httpie/i, 'cli'],
  [/mozilla|chrome|safari|firefox/i, 'navegador'],
];

export function familiaDe(ua: string): string {
  for (const [re, f] of RE_FAMILIA) if (re.test(ua)) return f;
  return ua ? 'otro' : 'sin-ua';
}

function huella(d: string): string {
  return createHash('sha256').update(d).digest('hex').slice(0, 10);
}

export function lineaEvento(req: Request, e: EventoAgente) {
  const ua = (req.headers.get('user-agent') || '').slice(0, 160);
  const d = e.dominio || '';
  return {
    v: 1,
    ts: new Date().toISOString(),
    canal: e.canal,
    metodo: e.metodo,
    herramienta: e.herramienta,
    resultado: e.resultado,
    error: e.error,
    veredicto: e.veredicto,
    cliente: e.clienteDeclarado,
    familia: familiaDe(`${e.clienteDeclarado || ''} ${ua}`),
    ua,
    protocolo: req.headers.get('mcp-protocol-version') || undefined,
    pais: req.headers.get('cf-ipcountry') || req.headers.get('x-vercel-ip-country') || undefined,
    tld: d ? d.slice(d.lastIndexOf('.')) : undefined,
    huella: d ? huella(d) : undefined,
    argumentos: e.argumentos,
    ms: e.ms,
  };
}

export async function oir(req: Request, e: EventoAgente): Promise<void> {
  let linea: ReturnType<typeof lineaEvento>;
  try {
    linea = lineaEvento(req, e);
    console.log(`[oido-agente] ${JSON.stringify(linea)}`);
  } catch {
    return;
  }
  const url = process.env.OIDO_AGENTES_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(linea),
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    /* el oído nunca tumba la respuesta */
  }
}

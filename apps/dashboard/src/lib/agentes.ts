/**
 * Lo que omona.tech expone a agentes de IA (10-dic-2026): tres verificadores gratuitos,
 * deterministas (0 tokens de modelo), de solo lectura, como API pública y como servidor MCP.
 *
 * Una sola fuente para todo lo que los describe: el servidor MCP (`app/mcp`), su ficha
 * (`/mcp/server-card` y `/.well-known/mcp/server-card.json`), la descripción OpenAPI
 * (`/openapi.json`), el catálogo de API (`/.well-known/api-catalog`), el manifiesto ARD
 * (`/.well-known/ai-catalog.json`) y la habilidad de `/.well-known/agent-skills/`.
 * Las descripciones salen de lo que ya declara `/llms.txt`.
 *
 * Fuera a propósito: `/api/diagnostico` (lee `/.env` y `/.git/HEAD` del dominio y no valida
 * IPs privadas; pide autorización firmada) y `/api/embudo` (pide que el dueño autorice).
 * Ninguna llamada por MCP o API toca `/api/interes` ni cuenta como solicitud.
 */
import { BASE } from './entidad';

export const MCP_URL = `${BASE}/mcp`;
export const OPENAPI_URL = `${BASE}/openapi.json`;
export const SKILL_NOMBRE = 'omona-checkers';
export const SKILL_URL = `${BASE}/.well-known/agent-skills/${SKILL_NOMBRE}/SKILL.md`;
export const SERVER_CARD_URL = `${BASE}/mcp/server-card`;
export const SERVIDOR = { name: 'tech.omona/checkers', title: 'Omona free checkers', version: '1.0.0' };
export const VERSIONES_MCP = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

export const DESCRIPCION_SERVIDOR =
  'Free, read-only website and email-domain checkers from Omona (omona.tech). Deterministic code, zero AI tokens: each tool reads only public data (public DNS over HTTPS or the public homepage) and returns a scored report with fixes. No account, no key. Government, education and internal domains are excluded.';

export type Herramienta = {
  /** Nombre de la herramienta MCP y operationId en OpenAPI. */
  nombre: string;
  titulo: string;
  ruta: '/api/spf' | '/api/cabeceras' | '/api/visibilidad';
  descripcion: string;
  /** Página del verificador en el sitio (inglés y español). */
  pagina: { en: string; es: string };
  consultas: string[];
};

export const HERRAMIENTAS: Herramienta[] = [
  {
    nombre: 'check_spf_record',
    titulo: 'SPF record checker (10-lookup limit)',
    ruta: '/api/spf',
    descripcion:
      'Reads the SPF record of an email domain over public DNS (DoH 1.1.1.1, never touches the mail server), follows every include/redirect and checks 7 RFC 7208 rules: exactly one v=spf1 record, valid syntax, the 10 DNS-lookup limit, broken includes and the 2 void-lookup limit, the all ending (-all / ~all / ?all / +all), permissive or deprecated terms (+all, /8 ranges, ptr) and whether the email provider found in MX is authorized. Returns the verdict, the lookup tree, a merged proposed record and a Markdown report.',
    pagina: { en: `${BASE}/en/spf-record-checker`, es: `${BASE}/verificador-registro-spf` },
    consultas: ['check the SPF record of example.com', 'does my SPF record exceed the 10 DNS lookup limit', 'why does my SPF return permerror'],
  },
  {
    nombre: 'check_security_headers',
    titulo: 'Security headers checker (A–F grade)',
    ruta: '/api/cabeceras',
    descripcion:
      'Passive read of a public homepage (one GET over HTTPS, one over HTTP, redirects validated against private IPs, no hidden paths) grading 8 checks worth 100 points with an A–F letter: HTTPS + redirect, HSTS (6+ months), a Content-Security-Policy that restricts scripts, clickjacking protection, nosniff, Referrer-Policy, Permissions-Policy and no disclosed software version. Returns each check with its fix and a Markdown report.',
    pagina: { en: `${BASE}/en/security-headers-checker`, es: `${BASE}/verificador-cabeceras-seguridad` },
    consultas: ['grade the security headers of example.com', 'does my site send HSTS and a Content-Security-Policy', 'check clickjacking protection on my homepage'],
  },
  {
    nombre: 'check_ai_visibility',
    titulo: 'AI visibility checker (crawlers, llms.txt, structured data)',
    ruta: '/api/visibilidad',
    descripcion:
      'Passive read of a public website (at most 4 GETs: homepage, robots.txt, llms.txt, sitemap.xml) with 10 weighted checks: indexable homepage, Googlebot and 8 AI crawlers not blocked in robots.txt, sitemap, llms.txt, title, meta description, single H1, JSON-LD and server-rendered text. It checks whether Google and AI crawlers can read the site; it does not measure whether AI assistants mention or recommend a brand. Returns a 0–100 score, each check with its fix and a Markdown report.',
    pagina: { en: `${BASE}/en/ai-visibility-checker`, es: `${BASE}/verificador-visibilidad-ia` },
    consultas: ['can AI crawlers like GPTBot read example.com', 'does my website have llms.txt and a sitemap', 'audit my homepage for AI search visibility'],
  },
];

/** Entrada común de las tres herramientas (JSON Schema). */
export const ESQUEMA_ENTRADA = {
  type: 'object',
  properties: {
    domain: { type: 'string', description: 'Domain to check, e.g. example.com (a URL or an email address also works: the domain is taken from it).' },
    lang: { type: 'string', enum: ['en', 'es'], default: 'en', description: 'Language of the report: en (English) or es (Spanish).' },
  },
  required: ['domain'],
  additionalProperties: false,
} as const;

/** Ficha del servidor MCP: campos de SEP-2127 (`remotes`) y de SEP-1649 (`serverInfo`, `transport`, `capabilities`). */
export function fichaServidor() {
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
    name: SERVIDOR.name,
    title: SERVIDOR.title,
    version: SERVIDOR.version,
    description: DESCRIPCION_SERVIDOR,
    websiteUrl: BASE,
    icons: [{ src: `${BASE}/logo-mark@2x.png`, mimeType: 'image/png', sizes: ['256x256'] }],
    remotes: [{ type: 'streamable-http', url: MCP_URL, supportedProtocolVersions: VERSIONES_MCP }],
    serverInfo: { name: SERVIDOR.name, title: SERVIDOR.title, version: SERVIDOR.version },
    protocolVersion: VERSIONES_MCP[0],
    transport: { type: 'streamable-http', endpoint: MCP_URL },
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    tools: HERRAMIENTAS.map((h) => ({ name: h.nombre, title: h.titulo, description: h.descripcion })),
    documentation: SKILL_URL,
  };
}

/** Herramientas en el formato de `tools/list` de MCP. */
export function herramientasMcp() {
  return HERRAMIENTAS.map((h) => ({
    name: h.nombre,
    title: h.titulo,
    description: h.descripcion,
    inputSchema: ESQUEMA_ENTRADA,
    annotations: { title: h.titulo, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  }));
}

/** Una línea por pieza nueva para /llms.txt y /llms-full.txt (servidor MCP y catálogo de API). */
export function lineasLlmsAgentes(): string[] {
  const nombres = HERRAMIENTAS.map((h) => h.nombre).join(', ');
  return [
    `- [MCP server for AI agents](${MCP_URL}): the SPF record, security headers and AI visibility checkers as read-only MCP tools (${nombres}); Streamable HTTP, stateless, no key, 20 calls per minute per IP per tool. Server card: ${SERVER_CARD_URL}. Usage guide (Agent Skill): ${SKILL_URL}`,
    `- [API catalog (RFC 9727)](${BASE}/.well-known/api-catalog): the same three checkers as a public HTTP API (POST /api/spf, /api/cabeceras, /api/visibilidad), described in OpenAPI 3.1 at ${OPENAPI_URL}. Zero AI tokens, public data only.`,
  ];
}

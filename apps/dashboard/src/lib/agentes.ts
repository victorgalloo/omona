/**
 * Lo que omona.tech expone a agentes de IA (10-dic-2026; cuarto verificador y respuesta corta el 11-dic): verificadores gratuitos,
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
export const SERVIDOR = { name: 'tech.omona/checkers', title: 'Omona free checkers', version: '1.1.0' };
export const AGENTES_URL = { es: `${BASE}/agentes`, en: `${BASE}/en/agents` };
export const VERSIONES_MCP = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

export const DESCRIPCION_SERVIDOR =
  'Free, read-only website and email-domain checkers from Omona (omona.tech), so an agent can decide whether a domain, an email sender or a website is safe before using it. Deterministic code, zero AI tokens: each tool reads only public data (public DNS over HTTPS or the public homepage) and returns a short verdict (pass / warn / fail), up to 3 findings, the next step and a link for the human; detail="full" returns the whole report. No account, no key. Government, education and internal domains are excluded. ES: verificadores gratuitos de solo lectura de Omona; aceptan `dominio` o `domain` y responden en español con lang="es".';

export type Herramienta = {
  /** Nombre de la herramienta MCP y operationId en OpenAPI. */
  nombre: string;
  titulo: string;
  ruta: '/api/spf' | '/api/cabeceras' | '/api/visibilidad' | '/api/suplantacion';
  descripcion: string;
  /** Una línea en español (se agrega a la descripción para agentes que piensan en español). */
  descripcionEs: string;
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
    descripcionEs: 'Revisa el registro SPF de un dominio de correo por DNS público: las 7 reglas del RFC 7208, el tope de 10 consultas y si el proveedor de correo está autorizado.',
    pagina: { en: `${BASE}/en/spf-record-checker`, es: `${BASE}/verificador-registro-spf` },
    consultas: ['check the SPF record of example.com', 'does my SPF record exceed the 10 DNS lookup limit', 'why does my SPF return permerror'],
  },
  {
    nombre: 'check_security_headers',
    titulo: 'Security headers checker (A–F grade)',
    ruta: '/api/cabeceras',
    descripcion:
      'Passive read of a public homepage (one GET over HTTPS, one over HTTP, redirects validated against private IPs, no hidden paths) grading 8 checks worth 100 points with an A–F letter: HTTPS + redirect, HSTS (6+ months), a Content-Security-Policy that restricts scripts, clickjacking protection, nosniff, Referrer-Policy, Permissions-Policy and no disclosed software version. Returns each check with its fix and a Markdown report.',
    descripcionEs: 'Califica de A a F las cabeceras de seguridad de una portada pública (HTTPS, HSTS, CSP, clickjacking, nosniff…) con una sola lectura pasiva.',
    pagina: { en: `${BASE}/en/security-headers-checker`, es: `${BASE}/verificador-cabeceras-seguridad` },
    consultas: ['grade the security headers of example.com', 'does my site send HSTS and a Content-Security-Policy', 'check clickjacking protection on my homepage'],
  },
  {
    nombre: 'check_ai_visibility',
    titulo: 'AI visibility checker (crawlers, llms.txt, structured data)',
    ruta: '/api/visibilidad',
    descripcion:
      'Passive read of a public website (at most 4 GETs: homepage, robots.txt, llms.txt, sitemap.xml) with 10 weighted checks: indexable homepage, Googlebot and 8 AI crawlers not blocked in robots.txt, sitemap, llms.txt, title, meta description, single H1, JSON-LD and server-rendered text. It checks whether Google and AI crawlers can read the site; it does not measure whether AI assistants mention or recommend a brand. Returns a 0–100 score, each check with its fix and a Markdown report.',
    descripcionEs: 'Revisa si Google y los rastreadores de IA pueden leer un sitio (robots.txt, llms.txt, sitemap, datos estructurados); no mide si un asistente recomienda la marca.',
    pagina: { en: `${BASE}/en/ai-visibility-checker`, es: `${BASE}/verificador-visibilidad-ia` },
    consultas: ['can AI crawlers like GPTBot read example.com', 'does my website have llms.txt and a sitemap', 'audit my homepage for AI search visibility'],
  },  {
    nombre: 'check_email_spoofing',
    titulo: 'Email spoofing check (DMARC + SPF)',
    ruta: '/api/suplantacion',
    descripcion:
      'Answers one question before an agent trusts an email sender or a payment request: can mail be forged in this domain’s name? Reads only public DNS over HTTPS (MX, the full SPF tree and the DMARC record at _dmarc), never touches the mail server and sends nothing. Verdict: protected (DMARC p=reject at 100 %), partial (quarantine, pct<100 or a weak SPF) or spoofable (no DMARC or p=none). It does not judge a single message (that needs its headers).',
    descripcionEs: '¿Se puede mandar correo falso a nombre de este dominio? Lee solo DNS público (MX, SPF y DMARC) y responde protegido, parcial o suplantable; sirve para decidir antes de confiar en un remitente o en una solicitud de pago.',
    pagina: { en: `${BASE}/en/dmarc-spf-checker`, es: `${BASE}/verificador-dmarc-spf` },
    consultas: ['can someone spoof email from example.com', 'is this invoice email domain protected by DMARC', 'should I trust an email that claims to come from example.com'],
  },
];

/**
 * Entrada común de las herramientas (JSON Schema). `domain` y `dominio` valen igual: un agente en inglés
 * y uno en español no deben tropezar con el nombre del campo. Sin `required` a propósito (uno de los dos
 * basta); el servidor contesta un error bilingüe si no llega ninguno.
 */
export const ESQUEMA_ENTRADA = {
  type: 'object',
  properties: {
    domain: { type: 'string', description: 'Domain to check, e.g. example.com (a URL or an email address also works: the domain is taken from it). Required unless `dominio` is sent.' },
    dominio: { type: 'string', description: 'Lo mismo que `domain`, en español: el dominio a revisar (ej. empresa.mx; también vale una URL o un correo).' },
    lang: { type: 'string', enum: ['en', 'es'], default: 'en', description: 'Language of the answer: en (English) or es (Spanish).' },
    detail: { type: 'string', enum: ['short', 'full'], default: 'short', description: 'short = verdict, up to 3 findings, next step and link (default); full = the whole report in Markdown plus every check.' },
  },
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
    tools: HERRAMIENTAS.map((h) => ({ name: h.nombre, title: h.titulo, description: `${h.descripcion} ES: ${h.descripcionEs}` })),
    documentation: SKILL_URL,
    connectGuide: AGENTES_URL,
  };
}

/** Herramientas en el formato de `tools/list` de MCP. */
export function herramientasMcp() {
  return HERRAMIENTAS.map((h) => ({
    name: h.nombre,
    title: h.titulo,
    description: `${h.descripcion} ES: ${h.descripcionEs}`,
    inputSchema: ESQUEMA_ENTRADA,
    annotations: { title: h.titulo, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  }));
}

/** Una línea por pieza nueva para /llms.txt y /llms-full.txt (servidor MCP, catálogo de API y guía de conexión). */
export function lineasLlmsAgentes(): string[] {
  const nombres = HERRAMIENTAS.map((h) => h.nombre).join(', ');
  const rutas = HERRAMIENTAS.map((h) => h.ruta).join(', ');
  return [
    `- [MCP server for AI agents](${MCP_URL}): ${HERRAMIENTAS.length} read-only MCP tools (${nombres}) so an agent can decide whether a domain, an email sender or a website is safe before using it. Short answer by default (verdict pass/warn/fail, up to 3 findings, next step, link for the human); detail="full" for the whole report. Accepts \`domain\` or \`dominio\`, answers in English or Spanish (lang). Streamable HTTP, stateless, no key, 20 calls per minute per IP per tool. Server card: ${SERVER_CARD_URL}. Usage guide (Agent Skill): ${SKILL_URL}`,
    `- [Connect Omona to Claude, ChatGPT or Cursor](${AGENTES_URL.en}) (Spanish: ${AGENTES_URL.es}): copy-paste setup for each client and what each tool answers.`,
    `- [API catalog (RFC 9727)](${BASE}/.well-known/api-catalog): the same checkers as a public HTTP API (POST ${rutas}; body {"domain": "example.com"} or {"dominio": "example.com"}), described in OpenAPI 3.1 at ${OPENAPI_URL}. Zero AI tokens, public data only.`,
  ];
}

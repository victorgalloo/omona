import { ESQUEMA_ENTRADA, HERRAMIENTAS, MCP_URL, SKILL_URL } from '@/lib/agentes';
import { BASE } from '@/lib/entidad';

/**
 * Descripción OpenAPI 3.1 de la API pública de los verificadores (10-dic-2026). Sale de
 * `lib/agentes.ts`, la misma fuente que el servidor MCP. Las rutas reciben `dominio` (el nombre
 * que usan los formularios del sitio) o `domain` (11-dic-2026, lib/puertaApi.ts).
 */
export const dynamic = 'force-static';

const error = {
  description: 'Error with a human-readable message (in the requested language).',
  content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
};

function documento() {
  const paths: Record<string, unknown> = {};
  for (const h of HERRAMIENTAS) {
    paths[h.ruta] = {
      post: {
        operationId: h.nombre,
        summary: h.titulo,
        description: `${h.descripcion} ES: ${h.descripcionEs} Web page: ${h.pagina.en} (Spanish: ${h.pagina.es}).`,
        tags: ['checkers'],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Entrada' } } },
        },
        responses: {
          '200': {
            description: 'Report. Every check comes with its status and fix; `markdown` is the same report as a downloadable Markdown document.',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Reporte' } } },
          },
          '400': error,
          '422': { ...error, description: 'The domain does not resolve, does not answer, or answered with an anti-bot challenge.' },
          '429': { ...error, description: 'Rate limit: 20 calls per minute per IP for each checker. See the Retry-After header.' },
          '500': error,
        },
      },
    };
  }
  return {
    openapi: '3.1.0',
    info: {
      title: 'Omona free checkers API',
      version: '1.1.0',
      description:
        'Free, read-only checkers from Omona (omona.tech): deterministic code, zero AI tokens, public data only (public DNS over HTTPS or the public homepage). No account and no key. Government, education and internal domains are rejected. The same checkers are available as MCP tools (short pass/warn/fail answers for agents) at ' +
        MCP_URL +
        '. Usage guide for agents: ' +
        SKILL_URL +
        '. Body: {"domain": "example.com"} or {"dominio": "empresa.mx"}.',
      contact: { name: 'Omona', url: BASE, email: 'victor@omona.tech' },
    },
    externalDocs: { description: 'Agent skill: how to use these checkers', url: SKILL_URL },
    servers: [{ url: BASE }],
    tags: [{ name: 'checkers', description: 'Read-only website and email-domain checkers.' }],
    paths,
    components: {
      schemas: {
        Entrada: {
          type: 'object',
          description: 'Send `domain` or `dominio` (same meaning). Envía `domain` o `dominio`.',
          properties: {
            domain: { type: 'string', description: ESQUEMA_ENTRADA.properties.domain.description, example: 'example.com' },
            dominio: { type: 'string', description: ESQUEMA_ENTRADA.properties.dominio.description, example: 'empresa.mx' },
            lang: ESQUEMA_ENTRADA.properties.lang,
          },
          anyOf: [{ required: ['domain'] }, { required: ['dominio'] }],
        },
        Reporte: {
          type: 'object',
          properties: {
            ok: { type: 'boolean', const: true },
            dominio: { type: 'string', description: 'Normalized domain that was checked.' },
            fecha: { type: 'string', format: 'date', description: 'Date of the check (UTC).' },
            puntaje: { type: 'integer', minimum: 0, maximum: 100, description: 'Score out of 100 (security headers and AI visibility checkers).' },
            letra: { type: 'string', enum: ['A', 'B', 'C', 'D', 'F'], description: 'Letter grade (security headers checker).' },
            veredicto: { type: 'string', description: 'Overall verdict (SPF checker: valido, debil, roto, sin-spf; email spoofing: protegido, parcial, suplantable).' },
            controles: {
              type: 'array',
              description:
                'One entry per check. SPF and security headers: `estado` (ok, aviso = warning, brecha = gap, na) and `recomendacion` (fix). AI visibility: `pasa` (passes), `peso` (points), `hallazgo` (finding) and `arreglo` (fix).',
              items: { type: 'object', additionalProperties: true },
            },
            markdown: { type: 'string', description: 'The full report as Markdown.' },
          },
          required: ['ok', 'dominio', 'fecha', 'markdown'],
          additionalProperties: true,
        },
        Error: {
          type: 'object',
          properties: { error: { type: 'string' } },
          required: ['error'],
        },
      },
    },
  };
}

export function GET() {
  return new Response(JSON.stringify(documento(), null, 2), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
  });
}

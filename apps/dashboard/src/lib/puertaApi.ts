import { NextResponse } from 'next/server';
import { dominioDe, esEducacion } from './candados';
import { MCP_URL, OPENAPI_URL } from './agentes';
import { oir } from './oido';

/**
 * Envoltorio de la API pública de los verificadores (11-dic-2026, puerta para agentes).
 *
 * - Acepta `domain` además de `dominio` (antes `{"domain":…}` daba 400 en español y un agente en
 *   inglés tropezaba ahí).
 * - Rechaza educación fuera de `.edu` (lib/candados.ts) antes de llamar al verificador.
 * - Anota en el oído (lib/oido.ts) cada llamada que NO sale del propio sitio (los formularios mandan
 *   `Sec-Fetch-Site: same-origin`) ni del servidor MCP (que ya anota la suya y marca `x-omona-canal`).
 * - Un GET (lo primero que prueba muchos agentes) contesta 405 con cómo se usa, y también se anota.
 */
type Manejador = (req: Request) => Promise<Response>;

const desdeSitio = (req: Request) => req.headers.get('sec-fetch-site') === 'same-origin' || Boolean(req.headers.get('x-omona-canal'));

export function conOido(ruta: string, h: Manejador): Manejador {
  return async function POST(req: Request): Promise<Response> {
    const texto = await req.text();
    let body: Record<string, unknown> | null = null;
    try {
      const j = JSON.parse(texto);
      if (j && typeof j === 'object' && !Array.isArray(j)) body = j as Record<string, unknown>;
    } catch {
      /* el verificador contesta el 400 */
    }
    const crudo = body ? (typeof body.dominio === 'string' && body.dominio.trim() ? body.dominio : body.domain) : undefined;
    const d = dominioDe(crudo);
    const interno = desdeSitio(req);
    const anotar = (status: number, ms?: number) =>
      interno
        ? Promise.resolve()
        : oir(req, {
            canal: 'api',
            metodo: 'POST',
            herramienta: ruta,
            resultado: status < 300 ? 'ok' : status === 429 ? 'frenado' : status >= 500 ? 'error' : 'rechazado',
            error: status < 300 ? undefined : `http-${status}${body ? '' : '-sin-json'}${body && !crudo ? '-sin-dominio' : ''}`,
            dominio: d,
            ms,
            argumentos: body ? Object.keys(body).slice(0, 8) : undefined,
          });
    if (d && esEducacion(d)) {
      await anotar(400);
      const en = body?.lang !== 'es';
      return NextResponse.json(
        { error: en ? 'Omona does not check education, government or internal domains.' : 'Omona no revisa dominios de educación, gobierno ni internos.' },
        { status: 400 },
      );
    }
    const cabeceras = new Headers(req.headers);
    cabeceras.delete('content-length');
    const nuevo = new Request(req.url, {
      method: 'POST',
      headers: cabeceras,
      body: body ? JSON.stringify({ ...body, dominio: crudo }) : texto,
    });
    const t0 = Date.now();
    const r = await h(nuevo);
    await anotar(r.status, Date.now() - t0);
    return r;
  };
}

/** GET a una ruta de verificador: 405 con instrucciones (en inglés y español) en vez del 405 vacío de Next. */
export function ayudaGet(ruta: string) {
  return async function GET(req: Request): Promise<Response> {
    if (!desdeSitio(req)) await oir(req, { canal: 'api', metodo: 'GET', herramienta: ruta, resultado: 'no-existe', error: 'http-405' });
    return NextResponse.json(
      {
        error: `Use POST ${ruta} with a JSON body {"domain": "example.com", "lang": "en"} · Usa POST con {"dominio": "empresa.mx", "lang": "es"}.`,
        openapi: OPENAPI_URL,
        mcp: MCP_URL,
      },
      { status: 405, headers: { Allow: 'POST' } },
    );
  };
}
